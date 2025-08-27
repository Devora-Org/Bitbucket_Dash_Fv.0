const express = require('express');
const router = express.Router();
const DailyLog = require('../models/DailyLog');

// POST daily log
router.post('/log', async (req, res) => {
  try {
    const newLog = new DailyLog(req.body);
    await newLog.save();
    res.status(201).json({ success: true, message: 'Log submitted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error submitting log', error: err.message });
  }
});

// Optional: GET logs for a trainee
router.get('/log/:traineeId', async (req, res) => {
  try {
    const logs = await DailyLog.find({ traineeId: req.params.traineeId }).sort({ createdAt: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching logs', error: err.message });
  }
});

module.exports = router;
