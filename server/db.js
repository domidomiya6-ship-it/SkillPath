// Database layer for SkillPath.
// - Uses Supabase / PostgreSQL (via `pg`) when DATABASE_URL, POSTGRES_URL, or
//   POSTGRES_URL_NON_POOLING is set in the environment.
// - Falls back to an in-memory mock database for local/preview testing when no
//   Postgres URL is configured.
// Keeps the same init() and pool interface expected by server/server.js.

const { Pool } = require("pg");

let nextUserId = 1;
let users = [];
let userData = new Map(); // key: `${userId}\0${dataKey}` -> { user_id, data_key, data_value }

let pool = null;
let pgPool = null;
let mode = "none"; // "postgres" | "memory" | "none"

function getConnectionString(env = process.env) {
  const candidates = [
    env.DATABASE_URL,
    env.POSTGRES_URL,
    env.POSTGRES_URL_NON_POOLING,
    env.SUPABASE_DB_URL
  ];
  for (const raw of candidates) {
    const val = String(raw || "").trim().replace(/^['"]|['"]$/g, "").trim();
    if (val) return val;
  }
  return "";
}

function getSslConfig(connectionString, env = process.env) {
  const explicitReject = String(env.DATABASE_SSL_REJECT_UNAUTHORIZED || "").trim().toLowerCase();
  const rawCa = String(env.DATABASE_SSL_CA || "").trim();
  const ca = rawCa ? rawCa.replace(/\\n/g, "\n") : "";
  let hostname = "";
  let sslMode = "";
  try {
    const parsed = new URL(connectionString);
    hostname = parsed.hostname.toLowerCase();
    sslMode = String(parsed.searchParams.get("sslmode") || "").toLowerCase();
  } catch {
    // Fallback to safe remote TLS verification below
  }

  if (sslMode === "disable") return false;
  if ((hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1") && !sslMode && !ca) {
    return false;
  }
  if (ca) {
    return { rejectUnauthorized: true, ca };
  }
  if (explicitReject === "true" || explicitReject === "1" || sslMode === "verify-full" || sslMode === "verify-ca") {
    return { rejectUnauthorized: true };
  }
  if (sslMode === "no-verify" || explicitReject === "false" || explicitReject === "0") {
    return { rejectUnauthorized: false };
  }
  // Supabase poolers/hosts use a custom CA not present in Node's default trust store.
  // Keep TLS encryption enabled while preventing SELF_SIGNED_CERT_IN_CHAIN out of the box.
  if (hostname.endsWith(".pooler.supabase.com") || hostname.endsWith(".supabase.co")) {
    return { rejectUnauthorized: false };
  }
  return { rejectUnauthorized: true };
}

function stripSslModeParam(connectionString) {
  try {
    const parsed = new URL(connectionString);
    if (parsed.searchParams.has("sslmode")) {
      parsed.searchParams.delete("sslmode");
      return parsed.toString();
    }
  } catch {
    // Return original if unparseable
  }
  return connectionString;
}

function normalizeSql(sql) {
  return String(sql || "").replace(/\s+/g, " ").trim();
}

function toPgSql(sql) {
  let q = normalizeSql(sql);

  // Convert MySQL upsert syntax to PostgreSQL ON CONFLICT
  if (/ON DUPLICATE KEY UPDATE\s+data_value\s*=\s*VALUES\s*\(\s*data_value\s*\)/i.test(q)) {
    q = q.replace(
      /ON DUPLICATE KEY UPDATE\s+data_value\s*=\s*VALUES\s*\(\s*data_value\s*\)/i,
      "ON CONFLICT (user_id, data_key) DO UPDATE SET data_value = EXCLUDED.data_value, updated_at = NOW()"
    );
  }

  // Return inserted primary key for INSERT INTO users
  if (/^INSERT INTO users\b/i.test(q) && !/\bRETURNING\b/i.test(q)) {
    q += " RETURNING id";
  }

  // Replace positional '?' placeholders outside single-quoted strings with $1, $2, ...
  let idx = 0;
  let inSingle = false;
  let out = "";
  for (let i = 0; i < q.length; i++) {
    const ch = q[i];
    if (ch === "'") {
      out += ch;
      if (inSingle && q[i + 1] === "'") {
        out += "'";
        i++;
      } else {
        inSingle = !inSingle;
      }
      continue;
    }
    if (ch === "?" && !inSingle) {
      idx++;
      out += `$${idx}`;
    } else {
      out += ch;
    }
  }

  return out;
}

function mapPgError(err) {
  if (!err || typeof err !== "object") return err;
  if (err.code === "23505") {
    const detail = `${err.constraint || ""} ${err.detail || ""} ${err.message || ""}`.trim();
    const mapped = new Error("Duplicate database record.", { cause: err });
    mapped.code = "ER_DUP_ENTRY";
    mapped.constraint = err.constraint || "";
    mapped.sqlMessage = detail;
    return mapped;
  }
  return err;
}

function formatPgResult(sql, res) {
  const q = normalizeSql(sql);
  if (/^SELECT\b/i.test(q)) {
    const rows = (res.rows || []).map(row => {
      if (!row || typeof row !== "object") return row;
      const copy = { ...row };
      if (copy.id !== undefined && copy.id !== null) copy.id = Number(copy.id);
      if (copy.user_id !== undefined && copy.user_id !== null) copy.user_id = Number(copy.user_id);
      return copy;
    });
    return [rows];
  }
  if (/^INSERT\b/i.test(q)) {
    const insertId = res.rows && res.rows[0] && res.rows[0].id !== undefined
      ? Number(res.rows[0].id)
      : undefined;
    return [{
      insertId,
      affectedRows: res.rowCount || 0
    }];
  }
  return [{ affectedRows: res.rowCount || 0 }];
}

async function runPgQuery(client, sql, params = []) {
  try {
    const pgSql = toPgSql(sql);
    const res = await client.query(pgSql, params);
    return formatPgResult(sql, res);
  } catch (err) {
    throw mapPgError(err);
  }
}

/* ---------- in-memory fallback (preview / local dev without DATABASE_URL) ---------- */
function dupError(field) {
  const err = new Error(`Duplicate entry for key '${field}'`);
  err.code = "ER_DUP_ENTRY";
  err.sqlMessage = `Duplicate entry for key '${field}'`;
  return err;
}

function dataMapKey(userId, key) {
  return `${userId}\0${key}`;
}

function executeMemoryQuery(sql, params = []) {
  const q = normalizeSql(sql);

  if (/^SELECT id FROM users WHERE (?:LOWER\()?email\)? = \?$/i.test(q)) {
    const email = String(params[0] || "").toLowerCase();
    const rows = users.filter(u => u.email.toLowerCase() === email).map(u => ({ id: u.id }));
    return [rows];
  }

  if (/^SELECT id, password_hash FROM users WHERE (?:LOWER\()?email\)? = \?$/i.test(q)) {
    const email = String(params[0] || "").toLowerCase();
    const rows = users
      .filter(u => u.email.toLowerCase() === email)
      .map(u => ({ id: u.id, password_hash: u.password_hash }));
    return [rows];
  }

  if (/^SELECT id, full_name, student_id, email, phone, university, degree, academic_year FROM users WHERE id = \?$/i.test(q)) {
    const id = Number(params[0]);
    const rows = users
      .filter(u => u.id === id)
      .map(u => ({
        id: u.id,
        full_name: u.full_name,
        student_id: u.student_id,
        email: u.email,
        phone: u.phone,
        university: u.university,
        degree: u.degree,
        academic_year: u.academic_year
      }));
    return [rows];
  }

  if (/^INSERT INTO users\b/i.test(q)) {
    const [fullName, studentId, emailRaw, university, degree, academicYear, passwordHash] = params;
    const email = String(emailRaw || "").toLowerCase();
    const sid = String(studentId || "");

    if (users.some(u => u.email.toLowerCase() === email)) {
      throw dupError("email");
    }
    if (users.some(u => u.student_id.toLowerCase() === sid.toLowerCase())) {
      throw dupError("student_id");
    }

    const id = nextUserId++;
    users.push({
      id,
      full_name: String(fullName || ""),
      student_id: sid,
      email,
      phone: "",
      university: String(university || ""),
      degree: String(degree || ""),
      academic_year: String(academicYear || ""),
      password_hash: String(passwordHash || ""),
      created_at: new Date().toISOString()
    });
    return [{ insertId: id, affectedRows: 1 }];
  }

  if (/^UPDATE users SET\b/i.test(q)) {
    const [fullName, studentId, emailRaw, phone, university, degree, academicYear, idRaw] = params;
    const id = Number(idRaw);
    const email = String(emailRaw || "").toLowerCase();
    const sid = String(studentId || "");
    const user = users.find(u => u.id === id);
    if (!user) return [{ affectedRows: 0 }];

    if (users.some(u => u.id !== id && u.email.toLowerCase() === email)) {
      throw dupError("email");
    }
    if (users.some(u => u.id !== id && u.student_id.toLowerCase() === sid.toLowerCase())) {
      throw dupError("student_id");
    }

    user.full_name = String(fullName || "");
    user.student_id = sid;
    user.email = email;
    user.phone = String(phone || "");
    user.university = String(university || "");
    user.degree = String(degree || "");
    user.academic_year = String(academicYear || "");
    return [{ affectedRows: 1 }];
  }

  if (/^DELETE FROM users WHERE id = \?$/i.test(q)) {
    const id = Number(params[0]);
    const before = users.length;
    users = users.filter(u => u.id !== id);
    for (const [k, v] of userData.entries()) {
      if (v.user_id === id) userData.delete(k);
    }
    return [{ affectedRows: before - users.length }];
  }

  if (/^SELECT data_key, data_value FROM user_data WHERE user_id = \?$/i.test(q)) {
    const userId = Number(params[0]);
    const rows = [];
    for (const v of userData.values()) {
      if (v.user_id === userId) {
        rows.push({ data_key: v.data_key, data_value: v.data_value });
      }
    }
    return [rows];
  }

  if (/^INSERT INTO user_data\b/i.test(q)) {
    const userId = Number(params[0]);
    const dataKey = String(params[1] || "");
    const dataValue = String(params[2] ?? "");
    const mk = dataMapKey(userId, dataKey);
    const hasUpsert = /ON DUPLICATE KEY UPDATE/i.test(q);
    if (!hasUpsert && userData.has(mk)) {
      throw dupError("PRIMARY");
    }
    userData.set(mk, {
      user_id: userId,
      data_key: dataKey,
      data_value: dataValue,
      updated_at: new Date().toISOString()
    });
    return [{ affectedRows: 1 }];
  }

  if (/^DELETE FROM user_data WHERE user_id = \? AND data_key = \?$/i.test(q)) {
    const userId = Number(params[0]);
    const dataKey = String(params[1] || "");
    const deleted = userData.delete(dataMapKey(userId, dataKey));
    return [{ affectedRows: deleted ? 1 : 0 }];
  }

  console.warn("[SkillPath DB Mock] Unhandled SQL query:", q);
  return [[]];
}

function createMemoryConnection() {
  let snapshot = null;
  return {
    async beginTransaction() {
      snapshot = {
        nextUserId,
        users: users.map(u => ({ ...u })),
        userData: new Map(Array.from(userData.entries()).map(([k, v]) => [k, { ...v }]))
      };
    },
    async query(sql, params = []) {
      return executeMemoryQuery(sql, params);
    },
    async commit() {
      snapshot = null;
    },
    async rollback() {
      if (snapshot) {
        nextUserId = snapshot.nextUserId;
        users = snapshot.users;
        userData = snapshot.userData;
        snapshot = null;
      }
    },
    release() {
      snapshot = null;
    }
  };
}

function createPgConnection(client) {
  return {
    async beginTransaction() {
      await client.query("BEGIN");
    },
    async query(sql, params = []) {
      return runPgQuery(client, sql, params);
    },
    async commit() {
      await client.query("COMMIT");
    },
    async rollback() {
      await client.query("ROLLBACK");
    },
    release() {
      client.release();
    }
  };
}

function reset() {
  nextUserId = 1;
  users = [];
  userData = new Map();
}

async function init() {
  if (pool) return pool;

  const connStr = getConnectionString(process.env);
  if (connStr) {
    const ssl = getSslConfig(connStr, process.env);
    const cleanedConnStr = stripSslModeParam(connStr);
    pgPool = new Pool({
      connectionString: cleanedConnStr,
      ssl,
      max: process.env.VERCEL ? 1 : 5,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 10000
    });
    mode = "postgres";
    pool = {
      async query(sql, params = []) {
        return runPgQuery(pgPool, sql, params);
      },
      async getConnection() {
        const client = await pgPool.connect();
        return createPgConnection(client);
      }
    };
    return pool;
  }

  console.warn("[SkillPath] DATABASE_URL not set — using in-memory database fallback. Data resets when the server restarts.");
  mode = "memory";
  pool = {
    async query(sql, params = []) {
      return executeMemoryQuery(sql, params);
    },
    async getConnection() {
      return createMemoryConnection();
    }
  };
  return pool;
}

function getErrorCode(err) {
  if (!err || typeof err !== "object") return "";
  if (err.code) return String(err.code);
  if (Array.isArray(err.errors)) {
    for (const sub of err.errors) {
      if (sub && sub.code) return String(sub.code);
    }
  }
  if (err.cause && err.cause.code) return String(err.cause.code);
  return "";
}

function getErrorText(err) {
  if (!err || typeof err !== "object") return "";
  const parts = [err.message || ""];
  if (Array.isArray(err.errors)) {
    for (const sub of err.errors) {
      if (sub && sub.message) parts.push(sub.message);
    }
  }
  if (err.cause && err.cause.message) parts.push(err.cause.message);
  return parts.join(" ").toLowerCase();
}

function describeError(err) {
  const code = getErrorCode(err);
  const msg = getErrorText(err);

  if (code === "42P01") {
    return "Database tables are missing. Run supabase/schema.sql in your Supabase SQL Editor.";
  }
  if (code === "42703" || code === "23502" || code === "22001") {
    return "Database table columns do not match the app. Re-run supabase/schema.sql in your Supabase SQL Editor.";
  }
  if (code === "42501") {
    return "Database permission denied. Check your Supabase role and DATABASE_URL.";
  }
  if (code === "28P01" || code === "28000" || msg.includes("password authentication failed")) {
    return "Database authentication failed. Check the password in your DATABASE_URL.";
  }
  if (msg.includes("tenant or user not found") || code === "XX000") {
    return "Database connection error: tenant or user not found. Copy the exact Transaction Pooler URL (port 6543) from Supabase.";
  }
  if (code === "53300" || msg.includes("max clients") || msg.includes("too many clients")) {
    return "Database has too many open connections. Switch DATABASE_URL to the Supabase Transaction Pooler URL (port 6543).";
  }
  if (code === "ERR_INVALID_URL" || msg.includes("invalid url")) {
    return "DATABASE_URL is malformed. URL-encode special characters (like @, #, ?) in your database password.";
  }
  if (
    code === "SELF_SIGNED_CERT_IN_CHAIN" ||
    code === "DEPTH_ZERO_SELF_SIGNED_CERT" ||
    code === "UNABLE_TO_VERIFY_LEAF_SIGNATURE" ||
    code === "ERR_TLS_CERT_ALTNAME_INVALID"
  ) {
    return "Database SSL certificate error. Set DATABASE_SSL_CA or DATABASE_SSL_REJECT_UNAUTHORIZED=false in Vercel.";
  }
  if (
    code === "ENOTFOUND" ||
    code === "ECONNREFUSED" ||
    code === "ENETUNREACH" ||
    code === "EHOSTUNREACH" ||
    code === "EAI_AGAIN" ||
    code === "ETIMEDOUT" ||
    code === "ECONNRESET" ||
    code === "08001" ||
    code === "08006" ||
    code === "08P01" ||
    code === "57P01" ||
    msg.includes("connection terminated") ||
    msg.includes("timeout expired")
  ) {
    return "Could not connect to the database. Use the Supabase Transaction Pooler URL (port 6543) in DATABASE_URL.";
  }
  if (/^[A-Z0-9_]{2,20}$/.test(code)) {
    return `Server error (${code}). Please check your Vercel logs and DATABASE_URL.`;
  }
  return "Server error. Please try again.";
}

module.exports = {
  init,
  reset,
  getConnectionString,
  toPgSql,
  mapPgError,
  formatPgResult,
  getSslConfig,
  describeError,
  get mode() {
    return mode;
  },
  get pool() {
    if (!pool) {
      throw new Error("Database is not initialized. Call db.init() first.");
    }
    return pool;
  }
};
