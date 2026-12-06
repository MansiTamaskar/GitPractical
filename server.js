const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.static(__dirname));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Mansi@22",
    database: "budget_buddy"
});

db.connect(function(err) {
    if (err) {
        console.log(err);
    } else {
        console.log("MySQL Connected Successfully!");
    }
});

app.listen(3000, function() {
    console.log("Server running on port 3000");
});