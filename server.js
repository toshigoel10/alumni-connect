const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const User = require('./models/User');
const Alumni = require('./models/Alumni');
const jwt = require('jsonwebtoken');
const verifyToken = require('./middleware/auth');

const PORT = process.env.PORT || 3000;
const app = express();
const Job = require('./models/Job');

// Parses incoming JSON request bodies automatically (replaces your old req.on('data', ...) code)
app.use(express.json());

// Serves every file in your project folder automatically (index.html, style.css, script.js, app/dashboard.html, etc.)
app.use(express.static(__dirname));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// ---------- AUTH ROUTES ----------

app.post('/api/register', async (req, res) => {
  try {
    const data = req.body;
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'User already exists' });
    }
    const hashedPassword = await bcrypt.hash(data.password || '', 10);
    const newUser = await User.create({
      fullName: data.fullName || '',
      email: data.email,
      password: hashedPassword,
      batch: data.batch || ''
    });
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ success: true, token, user: { id: newUser._id, fullName: newUser.fullName, email: newUser.email, batch: newUser.batch } });
  } catch (err) {
    res.status(400).json({ success: false, message: 'Invalid data' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const data = req.body;
    const user = await User.findOne({ email: data.email });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const passwordMatches = await bcrypt.compare(data.password || '', user.password);
    if (!passwordMatches) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(200).json({ success: true, token, user: { id: user._id, fullName: user.fullName, email: user.email, batch: user.batch } });
  } catch (err) {
    res.status(400).json({ success: false, message: 'Invalid data' });
  }
});

app.get('/api/me', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(401).json({ success: false, message: 'Unauthorized' });
    res.status(200).json({ success: true, user });
  } catch {
    res.status(401).json({ success: false, message: 'Unauthorized' });
  }
});

app.get('/api/users/:id', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.status(200).json({ success: true, user });
  } catch {
    res.status(400).json({ success: false, message: 'Invalid user id' });
  }
});

app.put('/api/users/:id', verifyToken, async (req, res) => {
  if (req.userId !== req.params.id) {
    return res.status(403).json({ success: false, message: 'Not allowed to edit this profile' });
  }
  try {
    const { fullName, batch, bio, skills } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { fullName, batch, bio, skills },
      { new: true, runValidators: true }
    ).select('-password');
    if (!updated) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.status(200).json({ success: true, user: updated });
  } catch {
    res.status(400).json({ success: false, message: 'Invalid data' });
  }
});
// ---------- DATA ROUTES ----------

app.get('/api/alumni', async (req, res) => {
  try {
    const alumniList = await Alumni.find({});
    res.status(200).json({ success: true, alumni: alumniList });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch alumni' });
  }
});
app.get('/api/jobs', async (req, res) => {
  try {
    const jobsList = await Job.find({});
    res.status(200).json({ success: true, jobs: jobsList });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch jobs' });
  }
});

// ---------- FALLBACK ----------
// Any unmatched route that isn't an API call gets sent the homepage
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});