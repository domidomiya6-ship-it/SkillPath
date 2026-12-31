const test = require("node:test");
const assert = require("node:assert/strict");
const db = require("./db");

test("in-memory db handles user CRUD, unique constraints, upsert, cascade delete, and transaction rollback", async () => {
  await db.init();
  db.reset();

  // Insert user
  const [ins] = await db.pool.query(
    "INSERT INTO users (full_name, student_id, email, university, degree, academic_year, password_hash) VALUES (?,?,?,?,?,?,?)",
    ["Alex Perera", "2022ICTS001", "alex@vau.ac.lk", "University of Vavuniya", "BICT", "3rd Year", "hashed"]
  );
  assert.equal(ins.insertId, 1);

  // Duplicate email throws ER_DUP_ENTRY
  await assert.rejects(
    () => db.pool.query(
      "INSERT INTO users (full_name, student_id, email, university, degree, academic_year, password_hash) VALUES (?,?,?,?,?,?,?)",
      ["Other", "2022ICTS002", "ALEX@vau.ac.lk", "University of Vavuniya", "BICT", "3rd Year", "hashed"]
    ),
    err => err.code === "ER_DUP_ENTRY" && err.sqlMessage.includes("email")
  );

  // Duplicate student_id throws ER_DUP_ENTRY
  await assert.rejects(
    () => db.pool.query(
      "INSERT INTO users (full_name, student_id, email, university, degree, academic_year, password_hash) VALUES (?,?,?,?,?,?,?)",
      ["Other", "2022ICTS001", "other@vau.ac.lk", "University of Vavuniya", "BICT", "3rd Year", "hashed"]
    ),
    err => err.code === "ER_DUP_ENTRY" && err.sqlMessage.includes("student_id")
  );

  // Select user (direct and LOWER(email) variants)
  const [byEmail] = await db.pool.query("SELECT id, password_hash FROM users WHERE email = ?", ["alex@vau.ac.lk"]);
  assert.equal(byEmail.length, 1);
  assert.equal(byEmail[0].id, 1);
  const [byLowerEmail] = await db.pool.query("SELECT id, password_hash FROM users WHERE LOWER(email) = ?", ["alex@vau.ac.lk"]);
  assert.equal(byLowerEmail.length, 1);
  assert.equal(byLowerEmail[0].id, 1);

  // Upsert user_data
  await db.pool.query(
    "INSERT INTO user_data (user_id, data_key, data_value) VALUES (?,?,?)",
    [1, "skillpath-sample-profile", JSON.stringify({ fullName: "Alex Perera" })]
  );
  await db.pool.query(
    "INSERT INTO user_data (user_id, data_key, data_value) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data_value = VALUES(data_value)",
    [1, "skillpath-sample-profile", JSON.stringify({ fullName: "Alex M. Perera" })]
  );
  const [dataRows] = await db.pool.query("SELECT data_key, data_value FROM user_data WHERE user_id = ?", [1]);
  assert.equal(dataRows.length, 1);
  assert.equal(JSON.parse(dataRows[0].data_value).fullName, "Alex M. Perera");

  // Transaction rollback restores state
  const conn = await db.pool.getConnection();
  await conn.beginTransaction();
  await conn.query(
    "UPDATE users SET full_name=?, student_id=?, email=?, phone=?, university=?, degree=?, academic_year=? WHERE id=?",
    ["Changed Name", "2022ICTS001", "alex@vau.ac.lk", "0771234567", "University of Vavuniya", "BICT", "4th Year", 1]
  );
  await conn.rollback();
  conn.release();

  const [afterRollback] = await db.pool.query(
    "SELECT id, full_name, student_id, email, phone, university, degree, academic_year FROM users WHERE id = ?",
    [1]
  );
  assert.equal(afterRollback[0].full_name, "Alex Perera");
  assert.equal(afterRollback[0].phone, "");

  // Delete user cascades to user_data
  await db.pool.query("DELETE FROM users WHERE id = ?", [1]);
  const [afterDeleteUsers] = await db.pool.query("SELECT id FROM users WHERE email = ?", ["alex@vau.ac.lk"]);
  const [afterDeleteData] = await db.pool.query("SELECT data_key, data_value FROM user_data WHERE user_id = ?", [1]);
  assert.equal(afterDeleteUsers.length, 0);
  assert.equal(afterDeleteData.length, 0);
});

test("toPgSql converts placeholders, inserts, and upserts cleanly", () => {
  assert.equal(
    db.toPgSql("SELECT id FROM users WHERE email = ?"),
    "SELECT id FROM users WHERE email = $1"
  );
  assert.equal(
    db.toPgSql("INSERT INTO users (full_name, email) VALUES (?,?)"),
    "INSERT INTO users (full_name, email) VALUES ($1,$2) RETURNING id"
  );
  assert.equal(
    db.toPgSql("INSERT INTO user_data (user_id, data_key, data_value) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data_value = VALUES(data_value)"),
    "INSERT INTO user_data (user_id, data_key, data_value) VALUES ($1,$2,$3) ON CONFLICT (user_id, data_key) DO UPDATE SET data_value = EXCLUDED.data_value, updated_at = NOW()"
  );
  assert.equal(
    db.toPgSql("SELECT 'what?' AS note, id FROM users WHERE id = ?"),
    "SELECT 'what?' AS note, id FROM users WHERE id = $1"
  );
});

test("getConnectionString checks DATABASE_URL then POSTGRES_URL variants and strips quotes", () => {
  assert.equal(db.getConnectionString({ DATABASE_URL: "  postgres://a  ", POSTGRES_URL: "postgres://b" }), "postgres://a");
  assert.equal(db.getConnectionString({ DATABASE_URL: "\"postgres://quoted\"" }), "postgres://quoted");
  assert.equal(db.getConnectionString({ POSTGRES_URL: "postgres://b" }), "postgres://b");
  assert.equal(db.getConnectionString({ POSTGRES_URL_NON_POOLING: "postgres://c" }), "postgres://c");
  assert.equal(db.getConnectionString({ SUPABASE_DB_URL: "postgres://d" }), "postgres://d");
  assert.equal(db.getConnectionString({}), "");
});

test("mapPgError maps 23505 unique violations to ER_DUP_ENTRY", () => {
  const mapped = db.mapPgError({ code: "23505", constraint: "users_email_key", detail: "Key (email)=(a@b.co) already exists." });
  assert.equal(mapped.code, "ER_DUP_ENTRY");
  assert.ok(mapped.sqlMessage.includes("email"));
});

test("getSslConfig handles Supabase poolers out of the box, supports DATABASE_SSL_CA, and verifies other remote hosts", () => {
  assert.equal(db.getSslConfig("postgresql://user:pass@localhost:5432/db", {}), false);
  assert.deepEqual(db.getSslConfig("postgresql://user:pass@db.example.com:5432/postgres", {}), { rejectUnauthorized: true });
  assert.deepEqual(db.getSslConfig("postgresql://user:pass@aws-0-ap-south-1.pooler.supabase.com:6543/postgres?sslmode=require", {}), { rejectUnauthorized: false });
  assert.deepEqual(
    db.getSslConfig("postgresql://user:pass@aws-0-ap-south-1.pooler.supabase.com:6543/postgres", { DATABASE_SSL_REJECT_UNAUTHORIZED: "true" }),
    { rejectUnauthorized: true }
  );
  assert.deepEqual(
    db.getSslConfig("postgresql://user:pass@aws-0-ap-south-1.pooler.supabase.com:6543/postgres", { DATABASE_SSL_CA: "line1\\nline2" }),
    { rejectUnauthorized: true, ca: "line1\nline2" }
  );
  assert.deepEqual(
    db.getSslConfig("postgresql://user:pass@aws-0-ap-south-1.pooler.supabase.com:6543/postgres?sslmode=no-verify", {}),
    { rejectUnauthorized: false }
  );
  assert.deepEqual(
    db.getSslConfig("postgresql://user:pass@db.example.com:5432/postgres", { DATABASE_SSL_REJECT_UNAUTHORIZED: "false" }),
    { rejectUnauthorized: false }
  );
});

test("build-static only allows public frontend root files", () => {
  const { isPublicRootFile } = require("../scripts/build-static");
  assert.equal(isPublicRootFile("index.html"), true);
  assert.equal(isPublicRootFile("i18n.js"), true);
  assert.equal(isPublicRootFile("style.css"), true);
  assert.equal(isPublicRootFile("i18n.test.js"), false);
  assert.equal(isPublicRootFile("package.json"), false);
  assert.equal(isPublicRootFile("metadata.json"), false);
  assert.equal(isPublicRootFile("vercel.json"), false);
  assert.equal(isPublicRootFile(".env"), false);
  assert.equal(isPublicRootFile("DEPLOY_VERCEL_SUPABASE.md"), false);
});

test("formatPgResult coerces BIGINT id and user_id strings to integers", () => {
  const [selectRows] = db.formatPgResult("SELECT id, password_hash FROM users WHERE email = ?", {
    rows: [{ id: "42", password_hash: "hash" }]
  });
  assert.equal(selectRows[0].id, 42);
  assert.equal(Number.isInteger(selectRows[0].id), true);

  const [insertMeta] = db.formatPgResult("INSERT INTO users (email) VALUES (?)", {
    rows: [{ id: "7" }],
    rowCount: 1
  });
  assert.equal(insertMeta.insertId, 7);
  assert.equal(insertMeta.affectedRows, 1);
});

test("describeError maps Supabase/Postgres errors to actionable messages without exposing secrets", () => {
  assert.ok(db.describeError({ code: "42P01" }).includes("supabase/schema.sql"));
  assert.ok(db.describeError({ code: "42703" }).includes("Re-run supabase/schema.sql"));
  assert.ok(db.describeError({ code: "28P01" }).includes("authentication failed"));
  assert.ok(db.describeError({ code: "XX000", message: "Tenant or user not found" }).includes("tenant or user not found"));
  assert.ok(db.describeError({ code: "53300", message: "MaxClientsInSessionMode" }).includes("port 6543"));
  assert.ok(db.describeError({ code: "ERR_INVALID_URL" }).includes("URL-encode"));
  assert.ok(db.describeError({ errors: [{ code: "ENETUNREACH", message: "connect ENETUNREACH" }] }).includes("port 6543"));
  assert.equal(db.describeError({ code: "CUSTOM_ERR" }), "Server error (CUSTOM_ERR). Please check your Vercel logs and DATABASE_URL.");
  assert.equal(db.describeError({ message: "postgres://secret@host/db boom" }), "Server error. Please try again.");
});
