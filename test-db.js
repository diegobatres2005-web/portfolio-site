const mysql = require("mysql2");

console.log("Attempting connection...");

var db = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    database: "resume",
    user: "root",
    password: "resume",
    connectTimeout: 5000
});

db.connect((err) => {
    if (err) {
        console.error("DB connect error:", err);
        process.exit(1);
    } else {
        console.log("Connected to MySQL!");
        process.exit(0);
    }
});