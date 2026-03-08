require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json()); // JSON middleware

// GET employees
app.get("/emp", (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    if (err) {
      res.status(500).json({ error: "Database error" });
    } else {
      res.json(result);
    }
  });
});

// POST employee
app.post("/emp", (req, res) => {
  const { name, email, department } = req.body;

  const sql =
    "INSERT INTO students (name, email, department) VALUES (?, ?, ?)";

  db.query(sql, [name, email, department], (err, result) => {
    if (err) {
      res.status(500).json({ error: "Insert failed" });
    } else {
      res.json({ message: "Employee added successfully" });
    }
  });
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});