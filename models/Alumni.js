const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema({
  name: { type: String, required: true },
  grad: { type: String, default: '' },
  role: { type: String, default: '' },
  company: { type: String, default: '' },
  location: { type: String, default: '' },
  tags: { type: [String], default: [] },
  initials: { type: String, default: '' },
  connectedBy: { type: [mongoose.Schema.Types.ObjectId], ref: 'User', default: [] }
}, { timestamps: true });

module.exports = mongoose.model('Alumni', alumniSchema);