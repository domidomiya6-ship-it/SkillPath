# Skill Path - how to run the front end + back end + database

## Requirements
- Node.js (installed)
- XAMPP with MySQL (installed)
- VS Code (optional, recommended)

## Steps
1. Open XAMPP Control Panel and click **Start** next to **MySQL** (Apache is not needed).
2. Open the `skill_path` folder in VS Code (File > Open Folder).
3. Open the terminal in VS Code (Terminal > New Terminal) and run:
       npm install
4. Check the `.env` file. XAMPP default is already set (user `root`, empty password).
5. Start the project:
       npm start
   You should see: `Skill Path is running: http://localhost:3000`
   The database `skillpath` and its tables are created automatically.
6. Open **http://localhost:3000** in the browser (do NOT double-click the html files).
7. Register a new student, log in, use the website.
8. View the saved data: http://localhost/phpmyadmin > database `skillpath` > tables `users`, `user_data`.

## Folder structure
- `*.html, *.css, *.js, data/`  : front end
- `sync.js`                     : saves everything a student does to the database
- `server/server.js`            : Express API (register, login, logout, save data, delete account)
- `server/db.js`                : MySQL connection (mysql2)
- `server/schema.sql`           : table definitions
- `.env`                        : settings and secret key
