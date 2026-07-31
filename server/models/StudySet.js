const mongoose = require('mongoose');

const flashcardSchema = new mongoose.Schema({
  question: String,
  answer: String
});

const studySetSchema = new mongoose.Schema({
  title: { type: String, required: true },
  topic: { type: String, required: true },
  flashcards: [flashcardSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('StudySet', studySetSchema);
