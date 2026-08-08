const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

const User = require('./models/User');
const Alumni = require('./models/Alumni');

const PORT = process.env.PORT || 3000;
const app = express();
const Job = require('./models/Job');
const Event = require('./models/Event');
const Mentor = require('./models/Mentor');
const Announcement = require('./models/Announcement');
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
    res.status(201).json({ success: true, user: { id: newUser._id, fullName: newUser.fullName, email: newUser.email, batch: newUser.batch } });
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
    res.status(200).json({ success: true, user: { id: user._id, fullName: user.fullName, email: user.email, batch: user.batch } });
  } catch (err) {
    res.status(400).json({ success: false, message: 'Invalid data' });
  }
});

app.get('/api/me', async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace('Bearer ', '');
  try {
    const user = await User.findById(token);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    res.status(200).json({ success: true, user: { id: user._id, fullName: user.fullName, email: user.email, batch: user.batch } });
  } catch {
    res.status(401).json({ success: false, message: 'Unauthorized' });
  }
});

app.get('/api/users/:id', async (req, res) => {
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
app.put('/api/users/:id', async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace('Bearer ', '');
  if (token !== req.params.id) {
    return res.status(403).json({ success: false, message: 'Not allowed to edit this profile' });
  }
  try {
    const { fullName, batch, bio, skills, experience, currentRole, currentCompany } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { fullName, batch, bio, skills, experience, currentRole, currentCompany },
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
app.get('/api/events', async (req, res) => {
  try {
    const eventsList = await Event.find({});
    res.status(200).json({ success: true, events: eventsList });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch events' });
  }
});
app.post('/api/events/:id/register', async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const userId = authHeader.replace('Bearer ', '');
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    if (!event.registeredUsers.includes(userId)) {
      event.registeredUsers.push(userId);
      event.attendees = event.registeredUsers.length;
      await event.save();
    }
    res.status(200).json({ success: true, registered: true });
  } catch {
    res.status(400).json({ success: false, message: 'Could not register' });
  }
});

app.get('/api/users/:id/events-attended-count', async (req, res) => {
  try {
    const count = await Event.countDocuments({ registeredUsers: req.params.id });
    res.status(200).json({ success: true, count });
  } catch {
    res.status(400).json({ success: false, message: 'Could not fetch count' });
  }
});
app.get('/api/mentors', async (req, res) => {
  try {
    const mentorsList = await Mentor.find({});
    res.status(200).json({ success: true, mentors: mentorsList });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch mentors' });
  }
});
app.post('/api/mentors/:id/request', async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const userId = authHeader.replace('Bearer ', '');
  try {
    const mentor = await Mentor.findById(req.params.id);
    if (!mentor) return res.status(404).json({ success: false, message: 'Mentor not found' });

    if (!mentor.requestedBy.includes(userId)) {
      mentor.requestedBy.push(userId);
      await mentor.save();
    }
    res.status(200).json({ success: true, requested: true });
  }  catch (err) {
    console.error('Mentor request error:', err);
    res.status(400).json({ success: false, message: 'Could not send request' });
  }
});

app.get('/api/users/:id/mentorships', async (req, res) => {
  try {
    const mentors = await Mentor.find({ requestedBy: req.params.id });
    res.status(200).json({ success: true, mentors, count: mentors.length });
  } catch {
    res.status(400).json({ success: false, message: 'Could not fetch mentorships' });
  }
});
app.post('/api/alumni/:id/connect', async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const userId = authHeader.replace('Bearer ', '');
  try {
    const alumnus = await Alumni.findById(req.params.id);
    if (!alumnus) return res.status(404).json({ success: false, message: 'Alumni not found' });

    if (!alumnus.connectedBy.includes(userId)) {
      alumnus.connectedBy.push(userId);
      await alumnus.save();
    }
    res.status(200).json({ success: true, connected: true });
  } catch {
    res.status(400).json({ success: false, message: 'Could not connect' });
  }
});

app.get('/api/users/:id/connections', async (req, res) => {
  try {
    const count = await Alumni.countDocuments({ connectedBy: req.params.id });
    res.status(200).json({ success: true, count });
  } catch {
    res.status(400).json({ success: false, message: 'Could not fetch connections' });
  }
});

app.post('/api/jobs/:id/apply', async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const userId = authHeader.replace('Bearer ', '');
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });

    if (!job.appliedBy.includes(userId)) {
      job.appliedBy.push(userId);
      await job.save();
    }
    res.status(200).json({ success: true, applied: true });
  } catch {
    res.status(400).json({ success: false, message: 'Could not apply' });
  }
});

app.get('/api/users/:id/job-matches', async (req, res) => {
  try {
    const count = await Job.countDocuments({ appliedBy: req.params.id });
    res.status(200).json({ success: true, count });
  } catch {
    res.status(400).json({ success: false, message: 'Could not fetch job matches' });
  }
});

app.get('/api/announcements', async (req, res) => {
  try {
    const announcementsList = await Announcement.find({});
    res.status(200).json({ success: true, announcements: announcementsList });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch announcements' });
  }
});
app.post('/api/chat', async (req, res) => {
  try {
    const userMessage = req.body.message || '';
    if (!userMessage.trim()) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    const systemContext = `You are a helpful assistant for Alumni Connect, a platform that helps alumni network, find mentors, discover job opportunities, and attend events. Keep answers concise and friendly. Only answer questions related to mentors, jobs, events, alumni networking, or the platform itself. If asked something unrelated, politely redirect.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            { role: 'user', parts: [{ text: `${systemContext}\n\nUser: ${userMessage}` }] }
          ]
        })
      }
    );

    const data = await response.json();
   
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't come up with a response right now.";

    res.status(200).json({ success: true, reply });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ success: false, message: 'Failed to get response from AI' });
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