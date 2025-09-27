import express from "express";
import cors from "cors";
import { pool } from "./db.js";

const app = express();
app.use(express.json());
app.use(cors());

// Get all students
app.get("/details", async (req, res) => {
  try {
    const [data] = await pool.query("SELECT * FROM students");
    res.json(data);
  } catch (err) {
    console.error("Error fetching details:", err);
    res.status(500).send("Failed to fetch student data");
  }
});

// Submit new student
app.post("/submit", async (req, res) => {
  const { name, email, address, phone, comments } = req.body;
  try {
    const query = `INSERT INTO students (name, email, address, phone, comments) VALUES (?, ?, ?, ?, ?)`;
    const values = [name, email, address, phone, comments];
    await pool.query(query, values);
    res.status(200).send("Form data saved");
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to save form data");
  }
});

// ✅ Update student
app.put("/update/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, address, phone, comments } = req.body;
  try {
    const update = `UPDATE students SET name = ?, email = ?, address = ?, phone = ?, comments = ? WHERE id = ?`;
    const values = [name, email, address, phone, comments, id];
    const [result] = await pool.query(update, values);
    console.log("Received ID for update:", id);
    res.status(200).send("Student updated successfully");
  } catch (err) {
    console.error("Error updating student:", err);
    res.status(500).send("Failed to update student");
  }
});

// ✅ Delete student
app.delete("/delete/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const query = "DELETE FROM students WHERE id = ?";
    const [result] = await pool.query(query, [id]);
    res.status(200).send("Student deleted successfully");
  } catch (err) {
    console.error("Error deleting student:", err);
    res.status(500).send("Failed to delete student");
  }
});

app.listen(3000, () => {
  console.log("Server listening on port 3000");
});
