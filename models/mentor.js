const mongoose = require('mongoose');

const mentorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  expertise: { type: String, default: '' },
  match: { type: Number, default: 0 },
  initials: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Mentor', mentorSchema);