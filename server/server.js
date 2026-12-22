
// Skill Path server: serves the website AND the /api back end from one address.
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
const path = require("path");
const express = require("express");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const db = require("./db");
const translator = require("./translate");

/* ---------- required environment configuration ---------- */
const PORT = Number(process.env.PORT) || 3000;
const RAW_SECRET = String(process.env.JWT_SECRET || "").trim();
const COOKIE = "skillpath_token";
const IS_PROD = process.env.NODE_ENV === "production";

let SECRET = RAW_SECRET;
if (!SECRET || SECRET.length < 32 || SECRET === "replace-with-a-long-random-secret" || SECRET === "replace-with-your-own-secret-at-least-32-characters") {
  SECRET = crypto.randomBytes(32).toString("hex");
  console.warn("[SkillPath] JWT_SECRET not set in environment — generated an ephemeral runtime secret.");
}

function getCookieOpts(req) {
  const explicitSecure = process.env.COOKIE_SECURE !== undefined && String(process.env.COOKIE_SECURE).trim() !== ""
    ? /^(true|1)$/i.test(String(process.env.COOKIE_SECURE).trim())
    : undefined;
  const headers = (req && req.headers) || {};
  const host = String(headers["x-forwarded-host"] || headers.host || "").split(",")[0].trim().toLowerCase();
  const isLocalhost = /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(host);
  const proto = String(headers["x-forwarded-proto"] || "").split(",")[0].trim().toLowerCase();
  const forwarded = String(headers.forwarded || "").toLowerCase();
  const cfVisitor = String(headers["cf-visitor"] || "").toLowerCase();
  const origin = String(headers.origin || "").toLowerCase();
  const referer = String(headers.referer || "").toLowerCase();
  const appUrlHttps = /^https:\/\//i.test(String(process.env.APP_URL || "").trim());

  const isHttps = Boolean(
    (req && req.secure) ||
    proto === "https" ||
    /proto\s*=\s*https\b/.test(forwarded) ||
    cfVisitor.includes('"scheme":"https"') ||
    origin.startsWith("https://") ||
    referer.startsWith("https://") ||
    (!isLocalhost && (
      /\.run\.app$|\.vercel\.app$/i.test(host) ||
      Boolean(process.env.VERCEL) ||
      appUrlHttps
    ))
  );
  const secure = explicitSecure !== undefined ? explicitSecure : (isHttps || (IS_PROD && !req));
  return {
    httpOnly: true,
    sameSite: secure ? "none" : "lax",
    secure,
    partitioned: secure ? true : undefined,
    path: "/"
  };
}

function parseTrustProxy(raw) {
  const v = String(raw || "").trim();
  if (!v) {
    return process.env.VERCEL ? 1 : false;
  }
  if (v.toLowerCase() === "false" || v === "0") return false;
  if (/^\d+$/.test(v)) return Number(v);

  if (v.toLowerCase() === "true") {
    console.warn("TRUST_PROXY=true trusts all upstream proxies. Prefer an explicit hop count (e.g. 1) or proxy IP/CIDR.");
    return false;
  }

  return v.split(",").map(s => s.trim()).filter(Boolean);
}

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", parseTrustProxy(process.env.TRUST_PROXY));

// Basic HTTP security headers (omit X-Frame-Options: DENY so AI Studio preview iframe works)
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

app.use(express.json({ limit: "5mb" }));
app.use(cookieParser());

/* ---------- bounded in-memory rate limiter ---------- */
function createRateLimiter({ windowMs, maxRequests, maxEntries = 5000 }) {
  const buckets = new Map();

  function prune(now) {
    if (buckets.size < maxEntries) return;

    for (const [k, stamps] of buckets.entries()) {
      const fresh = stamps.filter(ts => now - ts < windowMs);
      if (!fresh.length) buckets.delete(k);
      else buckets.set(k, fresh);
    }
  }

  return function limit(req, res, next) {
    const now = Date.now();
    prune(now);

    const key = String(req.ip || "unknown");
    const recent = (buckets.get(key) || []).filter(ts => now - ts < windowMs);

    if (recent.length >= maxRequests) {
      const retryAfter = Math.max(1, Math.ceil((windowMs - (now - recent[0])) / 1000));
      res.setHeader("Retry-After", String(retryAfter));
      return res.status(429).json({
        error: "Too many attempts. Please wait a few minutes and try again."
      });
    }

    recent.push(now);
    buckets.set(key, recent);
    next();
  };
}

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 20
});

const registerLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 10
});

const translateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 90
});

/* ---------- validation ---------- */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME = /^[A-Za-z][A-Za-z .'\-]*$/;
const SID = /^[A-Za-z0-9][A-Za-z0-9\/\-]{2,19}$/;
const t = v => String(v == null ? "" : v).trim();

function validateRegistration(b) {
  const e = {};
  const fullName = t(b.fullName);
  const studentId = t(b.studentId);
  const email = t(b.email);
  const university = t(b.university);
  const degree = t(b.degree);
  const academicYear = t(b.academicYear);
  const p = typeof b.password === "string" ? b.password : "";

  if (fullName.length < 3 || fullName.length > 100 || !NAME.test(fullName)) {
    e.fullName = "Enter a valid full name.";
  }

  if (!SID.test(studentId)) {
    e.studentId = "Enter a valid student ID.";
  }

  if (email.length > 150 || !EMAIL.test(email)) {
    e.email = "Enter a valid email address.";
  }

  if (university.length < 3 || university.length > 150) {
    e.university = "Enter the university name.";
  }

  if (!degree || degree.length > 100) {
    e.degree = "Select a degree programme.";
  }

  if (!academicYear || academicYear.length > 20) {
    e.academicYear = "Select an academic year.";
  }

  if (p.length < 8 || !/[A-Za-z]/.test(p) || !/\d/.test(p)) {
    e.password = "Password needs 8+ characters with a letter and a number.";
  } else if (p.length > 128) {
    e.password = "Password must be 128 characters or fewer.";
  }

  return e;
}

/* ---------- auth helpers ---------- */
function setLoginCookie(req, res, userId) {
  const token = jwt.sign(
    { id: userId },
    SECRET,
    { expiresIn: "7d", algorithm: "HS256" }
  );

  res.cookie(COOKIE, token, {
    ...getCookieOpts(req),
    maxAge: 7 * 24 * 3600 * 1000
  });
}

function requireLogin(req, res, next) {
  try {
    const raw = req.cookies && req.cookies[COOKIE];

    if (!raw || typeof raw !== "string") {
      return res.status(401).json({ error: "Please log in." });
    }

    const payload = jwt.verify(raw, SECRET, {
      algorithms: ["HS256"]
    });

    if (!payload || !Number.isInteger(payload.id) || payload.id <= 0) {
      return res.status(401).json({ error: "Please log in." });
    }

    req.userId = payload.id;
    next();

  } catch (e) {
    res.status(401).json({ error: "Please log in." });
  }
}

function verifySameOrigin(req, res, next) {
  if (req.headers["x-requested-with"]) return next();
  const origin = req.headers.origin;
  if (!origin) return next();

  const forwardedHost = String(req.headers["x-forwarded-host"] || "").split(",")[0].trim().toLowerCase();
  const host = String(forwardedHost || req.headers.host || "").trim().toLowerCase();
  try {
    const originHost = new URL(origin).host.toLowerCase();
    if (host && originHost === host) return next();
  } catch {
    // Reject malformed Origin header
  }
  return res.status(403).json({ error: "Invalid request origin." });
}

let dbInitPromise = null;
function ensureDb(req, res, next) {
  if (!dbInitPromise) {
    dbInitPromise = db.init().catch(err => {
      dbInitPromise = null;
      throw err;
    });
  }
  dbInitPromise.then(() => next()).catch(err => {
    logErr("DB init error:", err);
    res.status(503).json({ error: "Database is temporarily unavailable." });
  });
}

const profileOf = u => ({
  fullName: u.full_name,
  studentId: u.student_id,
  email: u.email,
  phone: u.phone,
  university: u.university,
  degree: u.degree,
  academicYear: u.academic_year,
  skills: [],
  interests: []
});

const PROFILE_KEY = "skillpath-sample-profile";

const okKey = k =>
  /^skillpath[-:][A-Za-z0-9_.:-]{1,80}$/.test(k) &&
  k !== "skillpath-theme" &&
  k !== "skillpath-lang" &&
  k !== "skillpath-preview-local-session" &&
  !k.startsWith("skillpath-i18n-cache-") &&
  k !== "skillpath-remember-email";

const logErr = (label, err) =>
  console.error(label, err && (err.code || err.message || "Unknown error"));

function dbErrorMessage(err) {
  const code = String((err && err.code) || "");
  if (code === "42P01") {
    return "Database tables are missing. Run supabase/schema.sql in your Supabase SQL Editor.";
  }
  if (code === "28P01") {
    return "Database authentication failed. Check the password in your DATABASE_URL.";
  }
  if (code === "SELF_SIGNED_CERT_IN_CHAIN" || code === "DEPTH_ZERO_SELF_SIGNED_CERT" || code === "UNABLE_TO_VERIFY_LEAF_SIGNATURE") {
    return "Database SSL certificate error. Set DATABASE_SSL_CA or DATABASE_SSL_REJECT_UNAUTHORIZED=false in Vercel.";
  }
  if (code === "ENOTFOUND" || code === "ECONNREFUSED" || code === "ENETUNREACH" || code === "ETIMEDOUT") {
    return "Could not connect to the database. Use the Supabase Transaction Pooler URL (port 6543) in DATABASE_URL.";
  }
  return "Server error. Please try again.";
}

/* ---------- duplicate database error helper ---------- */
function duplicateField(err) {
  const info = String(
    (err && (err.constraint || err.sqlMessage || err.message)) || ""
  ).toLowerCase();

  if (info.includes("student_id")) return "studentId";
  if (info.includes("email")) return "email";

  return null;
}

function duplicateResponse(res, field) {
  if (field === "studentId") {
    return res.status(409).json({
      error: "This Student ID is already registered.",
      errors: {
        studentId: "Student ID already registered."
      }
    });
  }

  if (field === "email") {
    return res.status(409).json({
      error: "This email is already registered. Try logging in.",
      errors: {
        email: "Email already registered."
      }
    });
  }

  return res.status(409).json({
    error: "This student account already exists."
  });
}

/* ---------- API ---------- */

// Full-page translation into Tamil or Sinhala (server-side Gemini API + cache)
app.post("/api/translate", translateLimiter, async (req, res) => {
  const checked = translator.validateTranslateRequest(req.body);
  if (checked.error) {
    return res.status(400).json({ error: checked.error });
  }
  if (checked.texts.length === 0) {
    return res.json({ translations: [] });
  }
  try {
    const translations = await translator.translateBatch(checked.targetLang, checked.texts);
    return res.json({ translations });
  } catch (err) {
    logErr("Translate error:", err);
    const status = err && err.status === 503 ? 503 : 502;
    return res.status(status).json({
      error: status === 503
        ? "Translation service is not configured on the server."
        : "Translation service is temporarily unavailable."
    });
  }
});

// Ensure database layer is lazily initialized for /api routes (including Vercel serverless cold starts)
app.use("/api", ensureDb);

function isPreviewDemoAllowed() {
  return db.mode === "memory" && !process.env.VERCEL && !IS_PROD;
}

// Tell the login page whether preview demo sign-in is available (only in local/preview memory mode)
app.get("/api/auth-mode", (req, res) => {
  res.json({ demoEnabled: isPreviewDemoAllowed() });
});

// One-click preview demo sign-in (strictly disabled on Vercel, production, and whenever Supabase/Postgres is connected)
app.post("/api/demo-login", verifySameOrigin, loginLimiter, async (req, res) => {
  if (!isPreviewDemoAllowed()) {
    return res.status(403).json({ error: "Demo login is disabled in this environment." });
  }
  try {
    const demoEmail = "demo@skillpath.local";
    let [rows] = await db.pool.query(
      "SELECT id, password_hash FROM users WHERE email = ?",
      [demoEmail]
    );
    let userId;
    if (!rows.length) {
      const randomPass = crypto.randomBytes(32).toString("hex");
      const hash = await bcrypt.hash(randomPass, 10);
      const demoUser = {
        full_name: "Demo Student",
        student_id: "DEMO001",
        email: demoEmail,
        phone: "",
        university: "University of Vavuniya",
        degree: "BSc in Information Technology",
        academic_year: "Year 3"
      };
      const [r] = await db.pool.query(
        "INSERT INTO users (full_name, student_id, email, university, degree, academic_year, password_hash) VALUES (?,?,?,?,?,?,?)",
        [
          demoUser.full_name,
          demoUser.student_id,
          demoUser.email,
          demoUser.university,
          demoUser.degree,
          demoUser.academic_year,
          hash
        ]
      );
      userId = r.insertId;
      await db.pool.query(
        "INSERT INTO user_data (user_id, data_key, data_value) VALUES (?,?,?)",
        [userId, PROFILE_KEY, JSON.stringify(profileOf(demoUser))]
      );
    } else {
      userId = rows[0].id;
    }

    setLoginCookie(req, res, userId);

    const [data] = await db.pool.query(
      "SELECT data_key, data_value FROM user_data WHERE user_id = ?",
      [userId]
    );
    const store = {};
    data.forEach(d => {
      store[d.data_key] = d.data_value;
    });
    return res.json({ ok: true, store });
  } catch (err) {
    logErr("Demo login error:", err);
    return res.status(500).json({ error: "Could not start preview session." });
  }
});

// Register
app.post("/api/register", registerLimiter, async (req, res) => {
  try {
    const b = req.body || {};
    const errors = validateRegistration(b);

    if (Object.keys(errors).length) {
      return res.status(400).json({
        error: "Please fix the highlighted fields.",
        errors
      });
    }

    const email = t(b.email).toLowerCase();

    const [exists] = await db.pool.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (exists.length) {
      return res.status(409).json({
        error: "This email is already registered. Try logging in.",
        errors: { email: "Email already registered." }
      });
    }

    const hash = await bcrypt.hash(String(b.password), 10);

    const [r] = await db.pool.query(
      "INSERT INTO users (full_name, student_id, email, university, degree, academic_year, password_hash) VALUES (?,?,?,?,?,?,?)",
      [
        t(b.fullName),
        t(b.studentId),
        email,
        t(b.university),
        t(b.degree),
        t(b.academicYear),
        hash
      ]
    );

    const user = {
      full_name: t(b.fullName),
      student_id: t(b.studentId),
      email,
      phone: "",
      university: t(b.university),
      degree: t(b.degree),
      academic_year: t(b.academicYear)
    };

    await db.pool.query(
      "INSERT INTO user_data (user_id, data_key, data_value) VALUES (?,?,?)",
      [r.insertId, PROFILE_KEY, JSON.stringify(profileOf(user))]
    );

    res.status(201).json({ ok: true });

  } catch (err) {
    if (err && err.code === "ER_DUP_ENTRY") {
      return duplicateResponse(res, duplicateField(err));
    }

    logErr("Register error:", err);
    res.status(500).json({
      error: dbErrorMessage(err)
    });
  }
});

// Login
app.post("/api/login", loginLimiter, async (req, res) => {
  try {
    const email = t(req.body && req.body.email).toLowerCase();

    const password =
      typeof (req.body && req.body.password) === "string"
        ? req.body.password
        : "";

    if (!email || !password || password.length > 1024) {
      return res.status(401).json({
        error: "Incorrect email or password."
      });
    }

    const [rows] = await db.pool.query(
      "SELECT id, password_hash FROM users WHERE email = ?",
      [email]
    );

    const ok =
      rows.length &&
      await bcrypt.compare(password, rows[0].password_hash);

    if (!ok) {
      return res.status(401).json({
        error: isPreviewDemoAllowed()
          ? "Incorrect email or password. Accounts in preview reset when the server restarts—create an account or use Try Preview Demo."
          : "Incorrect email or password."
      });
    }

    setLoginCookie(req, res, rows[0].id);

    const [data] = await db.pool.query(
      "SELECT data_key, data_value FROM user_data WHERE user_id = ?",
      [rows[0].id]
    );

    const store = {};

    data.forEach(d => {
      store[d.data_key] = d.data_value;
    });

    res.json({ ok: true, store });

  } catch (err) {
    logErr("Login error:", err);
    res.status(500).json({
      error: dbErrorMessage(err)
    });
  }
});

// Logout
app.post("/api/logout", verifySameOrigin, (req, res) => {
  res.clearCookie(COOKIE, getCookieOpts(req));
  res.json({ ok: true });
});

// Who am I?
app.get("/api/me", requireLogin, async (req, res) => {
  try {
    const [rows] = await db.pool.query(
      "SELECT id, full_name, student_id, email, phone, university, degree, academic_year FROM users WHERE id = ?",
      [req.userId]
    );

    if (!rows.length) {
      return res.status(401).json({
        error: "Please log in."
      });
    }

    res.json(profileOf(rows[0]));

  } catch (err) {
    logErr("Me error:", err);
    res.status(500).json({
      error: dbErrorMessage(err)
    });
  }
});

// Save / update student data
app.put("/api/data/:key", verifySameOrigin, requireLogin, async (req, res) => {
  const key = req.params.key;

  if (!okKey(key)) {
    return res.status(400).json({ error: "Bad key." });
  }

  if (!req.body || req.body.value === undefined) {
    return res.status(400).json({ error: "Missing value." });
  }

  const value =
    typeof req.body.value === "string"
      ? req.body.value
      : JSON.stringify(req.body.value);

  if (typeof value !== "string") {
    return res.status(400).json({ error: "Invalid value." });
  }

  // Profile update: validate and save both records in one transaction.
  if (key === PROFILE_KEY) {
    let profile;

    try {
      profile = JSON.parse(value);
    } catch (err) {
      return res.status(400).json({
        error: "Invalid profile data."
      });
    }

    if (!profile || typeof profile !== "object" || Array.isArray(profile)) {
      return res.status(400).json({
        error: "Invalid profile data."
      });
    }

    const fullName = t(profile.fullName);
    const studentId = t(profile.studentId);
    const email = t(profile.email).toLowerCase();
    const phone = t(profile.phone);
    const university = t(profile.university);
    const degree = t(profile.degree);
    const academicYear = t(profile.academicYear);

    const errors = {};

    if (fullName.length < 3 || fullName.length > 100 || !NAME.test(fullName)) {
      errors.fullName = "Enter a valid full name.";
    }

    if (!SID.test(studentId)) {
      errors.studentId = "Enter a valid student ID.";
    }

    if (email.length > 150 || !EMAIL.test(email)) {
      errors.email = "Enter a valid email address.";
    }

    if (phone.length > 25) {
      errors.phone = "Phone number is too long.";
    }

    if (university.length < 3 || university.length > 150) {
      errors.university = "Enter the university name.";
    }

    if (!degree || degree.length > 100) {
      errors.degree = "Select a degree programme.";
    }

    if (!academicYear || academicYear.length > 20) {
      errors.academicYear = "Select an academic year.";
    }

    if (Object.keys(errors).length) {
      return res.status(400).json({
        error: "Please check your profile details.",
        errors
      });
    }

    let connection;

    try {
      connection = await db.pool.getConnection();
      await connection.beginTransaction();

      await connection.query(
        "UPDATE users SET full_name=?, student_id=?, email=?, phone=?, university=?, degree=?, academic_year=? WHERE id=?",
        [
          fullName,
          studentId,
          email,
          phone,
          university,
          degree,
          academicYear,
          req.userId
        ]
      );

      await connection.query(
        "INSERT INTO user_data (user_id, data_key, data_value) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data_value = VALUES(data_value)",
        [req.userId, key, value]
      );

      await connection.commit();

      return res.json({ ok: true });

    } catch (err) {
      if (connection) {
        try {
          await connection.rollback();
        } catch (rollbackError) {
          logErr("Profile rollback error:", rollbackError);
        }
      }

      if (err && err.code === "ER_DUP_ENTRY") {
        return duplicateResponse(res, duplicateField(err));
      }

      logErr("Profile update error:", err);

      return res.status(500).json({
        error: "Could not update your profile. Please try again."
      });

    } finally {
      if (connection) connection.release();
    }
  }

  // Other student data
  try {
    await db.pool.query(
      "INSERT INTO user_data (user_id, data_key, data_value) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data_value = VALUES(data_value)",
      [req.userId, key, value]
    );

    res.json({ ok: true });

  } catch (err) {
    logErr("Save data error:", err);
    res.status(500).json({
      error: dbErrorMessage(err)
    });
  }
});

// Delete one piece of student data
app.delete("/api/data/:key", verifySameOrigin, requireLogin, async (req, res) => {
  try {
    if (!okKey(req.params.key)) {
      return res.status(400).json({ error: "Bad key." });
    }

    await db.pool.query(
      "DELETE FROM user_data WHERE user_id = ? AND data_key = ?",
      [req.userId, req.params.key]
    );

    res.json({ ok: true });

  } catch (err) {
    logErr("Delete data error:", err);
    res.status(500).json({
      error: dbErrorMessage(err)
    });
  }
});

// Delete my account and all my data
app.delete("/api/account", verifySameOrigin, requireLogin, async (req, res) => {
  try {
    await db.pool.query(
      "DELETE FROM users WHERE id = ?",
      [req.userId]
    );

    res.clearCookie(COOKIE, getCookieOpts(req));
    res.json({ ok: true });

  } catch (err) {
    logErr("Delete account error:", err);
    res.status(500).json({
      error: dbErrorMessage(err)
    });
  }
});

/* ---------- website files ---------- */
const SITE = path.join(__dirname, "..");

app.use(
  ["/server", "/supabase", "/api", "/scripts", "/node_modules", "/package.json", "/package-lock.json", "/bun.lock", "/vercel.json", "/tools", "/metadata.json"],
  (req, res) => res.status(404).end()
);

app.use((req, res, next) => {
  if (/(\.sql|\.test\.js|\.md)$/i.test(req.path)) {
    return res.status(404).end();
  }
  next();
});

app.use(express.static(SITE, {
  index: "index.html",
  dotfiles: "deny"
}));

// Clean JSON errors
app.use((err, req, res, next) => {
  if (err && err.type === "entity.too.large") {
    return res.status(413).json({
      error: "Request is too large."
    });
  }

  if (err && err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "Invalid JSON request."
    });
  }

  logErr("Unhandled error:", err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(500).json({
    error: "Server error. Please try again."
  });
});

/* ---------- start server when run directly (skip on Vercel serverless import) ---------- */
if (require.main === module) {
  db.init()
    .then(() => {
      app.listen(PORT, "0.0.0.0", () => {
        console.log(`Skill Path is running: http://localhost:${PORT}`);
      });
    })
    .catch(err => {
      console.error(
        "\nCould not initialize the database.\n" +
        "- Check DATABASE_URL / POSTGRES_URL in your environment variables.\n"
      );

      logErr("DB init error:", err);
      process.exit(1);
    });
}

module.exports = app;
