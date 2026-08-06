const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema({
  name: { type: String, required: true },
  grad: { type: String, required: true },
  role: { type: String, default: '' },
  company: { type: String, default: '' },
  location: { type: String, default: '' },
  tags: { type: [String], default: [] },
  initials: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Alumni', alumniSchema);