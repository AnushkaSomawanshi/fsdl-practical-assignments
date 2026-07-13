// Q-30: Event Registration System
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = 3001; // Running on 3001 to prevent conflict if Q-29 is running

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Local MongoDB Setup
// Ensure mongod service is running locally on port 27017
mongoose.connect('mongodb://127.0.0.1:27017/eventRegistrationDB')
  .then(() => console.log('Connected to Local MongoDB (eventRegistrationDB)'))
  .catch(err => console.error('MongoDB connection error:', err));

// Schema and Model
const participantSchema = new mongoose.Schema({
  name: String,
  email: String,
  eventName: String
});

const Participant = mongoose.model('Participant', participantSchema);

// ---- API Routes ----

// 1. Retrieve all registered participants
app.get('/api/participants', async (req, res) => {
  try {
    const participants = await Participant.find();
    res.json(participants);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch participants.' });
  }
});

// 2. Store new registration
app.post('/api/participants', async (req, res) => {
  try {
    const { name, email, eventName } = req.body;
    
    const newRegistration = new Participant({ name, email, eventName });
    await newRegistration.save();
    
    res.json({ message: 'Successfully registered for the event!' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process registration.' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Event Registration Server running at http://localhost:${PORT}`);
});
