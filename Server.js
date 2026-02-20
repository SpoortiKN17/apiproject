const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

/* CREATE */
app.post('/students', (req, res) => {
  const { name, department, email } = req.body;
  const sql = "INSERT INTO students (name, department, email) VALUES (?, ?, ?)";

  db.query(sql, [name, department, email], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student Added Successfully" });
  });
});

/* READ */
app.get('/students', (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

/* UPDATE */
app.put('/students/:id', (req, res) => {
  const { name, department, email } = req.body;
  const { id } = req.params;

  const sql = "UPDATE students SET name=?, department=?, email=? WHERE id=?";
  db.query(sql, [name, department, email, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student Updated" });
  });
});

/* DELETE */
app.delete('/students/:id', (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM students WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student Deleted" });
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});



/* ===================== TEACHER CRUD ===================== */

/* CREATE Teacher */
app.post('/teachers', (req, res) => {
  const { first_name, email, phone } = req.body;
  const sql = "INSERT INTO teachers (first_name, email, phone) VALUES (?, ?, ?)";

  db.query(sql, [first_name, email, phone], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Teacher Added Successfully" });
  });
});

/* READ Teachers */
app.get('/teachers', (req, res) => {
  db.query("SELECT * FROM teachers", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

/* UPDATE Teacher */
app.put('/teachers/:id', (req, res) => {
  const { first_name, email, phone } = req.body;
  const { id } = req.params;

  const sql = "UPDATE teachers SET first_name=?, email=?, phone=? WHERE teacher_id=?";
  
  db.query(sql, [first_name, email, phone, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Teacher Updated Successfully" });
  });
});

/* DELETE Teacher */
app.delete('/teachers/:id', (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM teachers WHERE teacher_id=?", [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Teacher Deleted Successfully" });
  });
});
