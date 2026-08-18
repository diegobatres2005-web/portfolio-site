# Resume Portfolio — Server & SQL Injection Demo

This repository contains a small portfolio/resume website built with HTML, CSS, Node.js (Express) and MySQL. The project demonstrates how to set up a server, connect to a database, and intentionally shows a vulnerable login endpoint to teach SQL injection and defensive practices.

Highlights
- A simple static front-end served from `views/index.html` and `public/`
- An Express server in `server.js` that exposes endpoints for creating users and logging in
- A MySQL database connection in `db.js`
- A deliberately vulnerable login endpoint (for educational purposes) to demonstrate SQL injection

Security focus — SQL injection
- The project includes two approaches to handling user authentication:
  - Secure: parameterized queries (prepared statements) are used when creating users.
  - Vulnerable: the login endpoint concatenates user input directly into an SQL string, allowing SQL injection. This is intentional for learning and testing.

What I learned
- How servers and databases interact via the MySQL protocol (socket vs TCP)
- How JSON POST requests are parsed and handled by Express
- How SQL injection works and how a simple payload (e.g. `' OR 1=1 -- `) can bypass authentication if inputs are not parameterized
- Practical debugging: reading MySQL server logs, checking sockets (`/tmp/mysql.sock`), and resolving auth-plugin issues (e.g. `caching_sha2_password` vs `mysql_native_password`)

Quick setup (local)
1. Install Node.js and MySQL (MySQL Community Server).
2. From project root, install dependencies:
```bash
npm install
```
3. Create the database and table (use MySQL Workbench or mysql client). Example SQL:
```sql
CREATE DATABASE IF NOT EXISTS resume;
USE resume;
CREATE TABLE IF NOT EXISTS sql_injection (
  id INT AUTO_INCREMENT PRIMARY KEY,
  `user` VARCHAR(255),
  `password` VARCHAR(255)
);
```
4. Create a local DB user that the app will use (recommended) and ensure it uses `mysql_native_password`:
```sql
-- using the MySQL client or Workbench as root
CREATE USER 'dev'@'localhost' IDENTIFIED WITH mysql_native_password BY 'devpass';
GRANT ALL PRIVILEGES ON resume.* TO 'dev'@'localhost';
FLUSH PRIVILEGES;
```
5. Edit `db.js` if needed to match your socket/host and credentials (socketPath: `/tmp/mysql.sock` or host: `127.0.0.1`).
6. Start the app:
```bash
node server.js
# or with nodemon:
nodemon server.js
```

Testing the SQL injection demo
- Create an account via the `/api` endpoint (the site includes a form at `/sql.html`).
- Login via the vulnerable endpoint with a payload such as:
  `' OR 1=1 -- `
  This demonstrates how concatenating user input into SQL can bypass authentication.

Mitigations and notes
- Never concatenate untrusted input into SQL. Use parameterized queries / prepared statements (the app includes examples of secure inserts).
- Use a dedicated DB user with minimal privileges in production.
- Do not commit secrets (DB passwords) to public repositories — use environment variables (`.env`) or secret management.

Disclaimer
This repository intentionally includes insecure code for educational purposes only. Do not run this code in production or expose it to the internet. Use the examples to learn how to find and fix vulnerabilities.

Video walkthrough
- A step-by-step video walkthrough that this README is based on: https://www.youtube.com/watch?v=Lm1ik9LMkpo
