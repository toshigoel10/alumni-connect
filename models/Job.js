const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, default: '' },
  location: { type: String, default: '' },
  type: { type: String, default: '' },
  posted: { type: String, default: '' },
  referrer: { type: String, default: '' },
  appliedBy: { type: [mongoose.Schema.Types.ObjectId], ref: 'User', default: [] }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);