const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  mode: { type: String, required: true },
  tag: { type: String, default: '' },
  attendees: { type: Number, default: 0 },
  registeredUsers: { type: [mongoose.Schema.Types.ObjectId], ref: 'User', default: [] }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);