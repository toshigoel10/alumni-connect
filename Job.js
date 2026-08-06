const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, default: '' },
  type: { type: String, default: 'Full-time' },
  posted: { type: String, default: '' },
  referrer: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);