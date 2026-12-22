# Deploy SkillPath with Supabase & Vercel

## 1. Set up Supabase (Database)
1. Create a new project in [Supabase](https://supabase.com/dashboard).
2. Open **SQL Editor** -> **New query**, paste the contents of `supabase/schema.sql`, and click **Run**.
   - This creates the `users` and `user_data` tables, the `updated_at` trigger, and enables Row Level Security (only your backend server connects to the database).
3. Go to **Project Settings** -> **Database** (or click **Connect** at the top of the dashboard) and copy the **Transaction pooler** (port `6543`) connection string.
   - Replace `[YOUR-PASSWORD]` with your database password.
   - Append `?sslmode=require` if it is not already present.

## 2. Push your code to GitHub
1. Push this repository to a GitHub repo (do **not** commit `.env`).

## 3. Deploy to Vercel
1. Go to [Vercel](https://vercel.com/new) and import your GitHub repository.
2. Vercel automatically reads `vercel.json`:
   - Build command: `npm run build:vercel` (copies only public frontend assets into `dist/`).
   - Output directory: `dist` (keeps `server/`, `supabase/`, `tools/`, and config files private).
   - API routes (`/api/*`) run through `api/index.js`.
3. Under **Settings** -> **Environment Variables**, add:
   - `DATABASE_URL` = your Supabase pooler connection string (Vercel's official Supabase integration also works automatically via `POSTGRES_URL`).
   - `JWT_SECRET` = a random 32+ character string (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).
   - `GEMINI_API_KEY` = your Gemini API key (required for live Tamil & Sinhala translation).
   - *(Optional, recommended for Supabase poolers)* `DATABASE_SSL_CA` = contents of `prod-ca-2021.crt` from Supabase **Database Settings -> SSL Configuration** (if you see a `SELF_SIGNED_CERT_IN_CHAIN` error and don't set `DATABASE_SSL_CA`, you can instead set `DATABASE_SSL_REJECT_UNAUTHORIZED=false`).
4. Click **Deploy**.

## Changed / Added Files
- `supabase/schema.sql` — PostgreSQL tables, index, `updated_at` trigger, and RLS for Supabase.
- `server/db.js` — Connects to Supabase PostgreSQL via `DATABASE_URL` / `POSTGRES_URL` (falls back to in-memory locally).
- `server/server.js` — Serverless-ready Express export, lazy DB init, same-origin cookie protection, and private-path blocking.
- `api/index.js` — Vercel serverless entry point for `/api/*`.
- `scripts/build-static.js` — Copies only public frontend files into `dist/` during Vercel builds.
- `vercel.json` & `.vercelignore` — Vercel build, routing, security headers, and upload exclusions.
- `package.json` — Added `pg` dependency and `build:vercel` script.
- `.env.example` — Environment variable placeholders (no secrets).

## Notes
- When `DATABASE_URL` / `POSTGRES_URL` is not set (for example, local preview), the server automatically falls back to an in-memory database so you can still test the UI.
- Set `JWT_SECRET` before going live so user sessions stay valid across serverless cold starts.
- All database queries run strictly on the server over parameterized SQL, and no database credentials are sent to the browser.
