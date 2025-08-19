const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

// Connect to DB
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

// Save contact form
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  db.query(
    "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
    [name, email, message],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ success: true, id: result.insertId });
    }
  );
});

app.listen(5000, () => console.log("Backend running on port 5000 🚀"));
