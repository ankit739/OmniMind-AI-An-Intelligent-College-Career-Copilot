const express = require('express');
const router = express.Router();
const StudySet = require('../models/StudySet');

// Get all study sets
router.get('/', async (req, res) => {
  try {
    const studySets = await StudySet.find().sort({ createdAt: -1 });
    res.json(studySets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new study set
router.post('/', async (req, res) => {
  const { title, topic, flashcards } = req.body;
  try {
    const newStudySet = new StudySet({ title, topic, flashcards });
    const savedStudySet = await newStudySet.save();
    res.status(201).json(savedStudySet);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
