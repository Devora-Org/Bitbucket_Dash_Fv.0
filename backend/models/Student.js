const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, enum: ['PM', 'QA', 'Developer', 'DevOps'], required: true }
}, { _id: false });

const studentSchema = new mongoose.Schema({
  serviceId: { type: String, required: true },
  name: { type: String, required: true },
  groupNumber: { type: String, required: true },
  username: { type: String, unique: true, sparse: true }, // made optional for google users
  password: { type: String }, // optional for google users
  token: { type: String },    // optional for google users
  workspaceName: { type: String, required: true, unique: true },
  role: { type: String, enum: ['PM', 'QA', 'Developer', 'DevOps', 'intern'], required: true },
  projectName: { type: String, required: true },
  projectStartDate: { type: Date, required: true },
  projectEndDate: { type: Date, required: true },
  teamMembers: [teamMemberSchema],
  googleId: { type: String, unique: true, sparse: true } // added for Google OAuth
});

// Export the model
module.exports = mongoose.model('Student', studentSchema);
