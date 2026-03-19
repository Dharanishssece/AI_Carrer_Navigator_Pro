const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  date: { type: Date, default: Date.now },
  hoursStudied: { type: Number, default: 0 },
  targetHours: { type: Number, default: 4 },
  tasksCompleted: [{ type: String }],
  weekNumber: { type: Number, default: 1 },
  notes: { type: String, default: '' }
});

module.exports = mongoose.model('Progress', ProgressSchema);
