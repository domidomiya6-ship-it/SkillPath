# SkillPath — Career Discovery & Guidance Project

A career discovery and learning guidance web application designed for IT undergraduates. SkillPath helps students discover their skills, explore suitable IT career paths, access learning roadmaps, and practise through projects and assignments.

**Technology Stack:** HTML, CSS, JavaScript, Node.js, Express.js, and MySQL/MariaDB.

---

## Project Information

- **Project Name:** SkillPath
- **Course Code:** TICT3153 – Software Engineering
- **Project Type:** Individual Project for ICT Expo 5.0
- **Student Name:** Domiya Mayilalakan
- **Registration Number:** 2022ICTS149
- **Department:** Information and Communication Technology (ICT)
- **Faculty:** Faculty of Technology
- **University:** University of Vavuniya

## Live Demo

**Website**: https://skillpath-production-192676ab.up.railway.app?utm_source=chatgpt.com

## Source Code

**GitHub Repository**: https://github.com/domidomiya6-ship-it/SkillPath?utm_source=chatgpt.com

---

## What Is Included

- **Frontend:** HTML, CSS, and JavaScript pages, including Login, Registration, Profile, Dashboard, Find My Skills, My Career Matches, Learn Roadmap, and Practice Projects.
- **Find My Skills:** Includes Part A – Start Here, five skill discovery methods, and an IT Knowledge Check.
- **My Career Matches:** Provides career recommendations based on students' interests, skills, and responses.
- **Learn Roadmap:** Provides learning roadmaps to guide students towards their selected IT career paths.
- **Practice Projects:** Provides practical projects and assignments to support skill development.

### Backend (`server/`)

- `server/server.js` — Express API for registration, login, logout, profile/data synchronisation, and account management.
- `server/db.js` — MySQL/MariaDB connection pool and database initialisation.
- `server/schema.sql` — Database schema, including the `users` and `user_data` tables.

### Data (`data/`)

Contains career guides, guided questions, knowledge check questions, roadmaps, and assignment content.

### Tools (`tools/`)

Contains existing Node.js verification scripts and optional Playwright browser scripts.

### Configuration

Includes `package.json`, `package-lock.json`, `.gitignore`, `.env.example`, and `README_BACKEND.md`.

**Files excluded intentionally:** `node_modules/`, the actual `.env` file, backup folders, and temporary/test cache files.

---

## Windows Installation and Startup Instructions

### Requirements

- **Node.js** (LTS recommended): https://nodejs.org/
- **XAMPP** (with MySQL): https://www.apachefriends.org/
- **Visual Studio Code** (optional)

### Step 1: Extract the ZIP File

1. Right-click `SkillPath_Final_No_ForgotPassword.zip`.
2. Select **Extract All...**.
3. Extract the project into a folder, for example:

   `C:\Projects\SkillPath`

### Step 2: Start MySQL in XAMPP

1. Open the XAMPP Control Panel.
2. Click **Start** next to MySQL.
3. Apache is not required unless you want to use phpMyAdmin.

### Step 3: Install Dependencies

Open PowerShell or Command Prompt and navigate to the `skill_path` folder.

```powershell
cd C:\Projects\SkillPath\skill_path
npm install
```

This installs the required Node.js packages, including Express, mysql2, bcryptjs, jsonwebtoken, cookie-parser, and dotenv.

### Step 4: Configure the Environment File

1. Copy `.env.example` to a new file named `.env` in the same `skill_path` folder.

```powershell
Copy-Item .env.example .env
```

2. Open `.env` in a text editor and configure the database and server settings.

```env
# MySQL / MariaDB (XAMPP defaults shown)
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=skillpath

# Express server
PORT=3000
JWT_SECRET=replace-with-a-long-random-secret
```

**Important:** The `.env` file contains local configuration and secret information. Do not upload your actual `.env` file to GitHub. Only upload `.env.example`.

### Step 5: Start the Server

In the same terminal, inside the `skill_path` folder, run:

```powershell
npm start
```

The server should display:

```text
Skill Path is running: http://localhost:3000
```

Open the following address in your browser:

http://localhost:3000

**Note:** Do not open the HTML files directly by double-clicking them. Run the application through the Node.js server.

---

## Running Existing Verification Scripts

The project includes the following verification scripts.

Run them from the `skill_path` folder:

```powershell
node tools/check-evaluation.js
node tools/check-data.js
node tools/check-roadmap.js
node tools/check-assignments.js
node tools/check-career-roadmaps.js
node tools/check-learn.js
```

These scripts are provided to check different project data and functionality. Their successful execution should be confirmed when running them.

---

## Project Links

- **Live Website:** https://skillpath-production-192676ab.up.railway.app
- **GitHub Repository:** https://github.com/domidomiya6-ship-it/SkillPath

---

## Project Purpose

SkillPath aims to help IT undergraduates understand their skills, identify suitable IT career opportunities, and follow structured learning paths. It brings career discovery, guidance, and practical learning resources together in one web application.
