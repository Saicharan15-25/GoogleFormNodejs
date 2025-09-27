const db = require('../models/db');

const submitForm = (req, res) => {
  const { name, email, address, phone, comments } = req.body;

  const query = 'INSERT INTO form_submissions (name, email, address, phone, comments) VALUES (?, ?, ?, ?, ?)';
  const values = [name, email, address, phone, comments];

  db.query(query, values, (error, results) => {
    if (error) {
      console.error('Error saving form data:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
    res.status(201).json({ message: 'Form submitted successfully', id: results.insertId });
  });
};

module.exports = { submitForm };