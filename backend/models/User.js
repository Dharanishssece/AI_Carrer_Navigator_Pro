const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, default: 'Student' },
  email: { type: String, default: '' },
  dreamCompany: { type: String, required: true },
  expectedSalary: { type: Number, required: true },
  skills: [{ type: String }],
  studyHours: { type: Number, default: 4 },
  interestLevel: { type: Number, default: 5 },
  assessmentResults: { type: Map, of: Object, default: {} },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
