const mongoose = require('mongoose');

const dailyLogSchema = new mongoose.Schema({
  traineeId: { type: String, required: true },
  tasksCompleted: { type: String, required: true },
  hoursWorked: { type: Number, default: 0 },
  challengesFaced: { type: String },
  plansForTomorrow: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('DailyLog', dailyLogSchema);
