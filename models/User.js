const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  batch: { type: String, default: '' },
  alumniId: { type: mongoose.Schema.Types.ObjectId, ref: 'Alumni', default: null },
  bio: { type: String, default: '' },
  skills: { type: [String], default: [] },
  experience: [{
    title: { type: String, default: '' },
    company: { type: String, default: '' },
    duration: { type: String, default: '' }
  }],
  currentRole: { type: String, default: '' },
  currentCompany: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);