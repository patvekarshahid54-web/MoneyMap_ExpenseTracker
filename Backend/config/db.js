const mysql = require("mysql2");
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: process.env.DB_PASSWORD,
    database: "Moneymap"
});

db.connect((err) =>{
    if(err) {
        console.log("Database connection failed: ", err.message);
        return;
    }

    console.log("Mysql Connected Successfully!");
});

module.exports = db;