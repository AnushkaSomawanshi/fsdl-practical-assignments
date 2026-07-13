// Q-29: Student Record Management System
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Local MongoDB Setup
// Ensure mongod service is running locally on port 27017
mongoose.connect('mongodb://127.0.0.1:27017/studentRecordDB')
  .then(() => console.log('Connected to Local MongoDB (studentRecordDB)'))
  .catch(err => console.error('MongoDB connection error:', err));

// Schema and Model
const studentSchema = new mongoose.Schema({
  name: String,
  rollNo: String,
  branch: String
});

const Student = mongoose.model('Student', studentSchema);

// ---- API Routes ----

// 1. Retrieve all student records
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch student records.' });
  }
});

// 2. Store new student record
app.post('/api/students', async (req, res) => {
  try {
    const { name, rollNo, branch } = req.body;

    // Create new document
    const newStudent = new Student({ name, rollNo, branch });

    // Save to local MongoDB
    await newStudent.save();

    res.json({ message: 'Student added successfully!' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add student.' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(` Student Record Server running at http://localhost:${PORT}`);
});
