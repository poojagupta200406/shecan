require('dotenv').config();
const express    = require('express');
const mongoose   = require('mongoose');
const cors       = require('cors');
const Submission = require('./models/Submission');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── MIDDLEWARE ───────────────────────────────────────────
app.use(cors());                        // allow frontend to call this server
app.use(express.json());                // parse incoming JSON
app.use(express.static('../frontend')); // serve the HTML file directly

// ─── CONNECT TO MONGODB ───────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅  Connected to MongoDB'))
  .catch((err) => console.error('❌  MongoDB connection error:', err));

// ─── ROUTES ──────────────────────────────────────────────

// POST /api/submit  →  save a new form submission
app.post('/api/submit', async (req, res) => {
  const { name, email, message } = req.body;

  // --- server-side validation ---
  if (!name || name.trim() === '') {
    return res.status(400).json({ success: false, error: 'Name is required.' });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'A valid email is required.' });
  }
  if (!message || message.trim() === '') {
    return res.status(400).json({ success: false, error: 'Message is required.' });
  }

  try {
    const submission = new Submission({ name, email, message });
    await submission.save();

    res.status(201).json({
      success: true,
      message: 'Form Submitted Successfully'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server error. Please try again.' });
  }
});

// GET /api/submissions  →  simple admin view — list all submissions
app.get('/api/submissions', async (req, res) => {
  try {
    const submissions = await Submission.find().sort({ submittedAt: -1 });
    res.json({ success: true, count: submissions.length, data: submissions });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error.' });
  }
});

// DELETE /api/submissions/:id  →  delete one submission
app.delete('/api/submissions/:id', async (req, res) => {
  try {
    await Submission.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Submission deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error.' });
  }
});

// ─── START SERVER ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀  Server running at http://localhost:${PORT}`);
});
