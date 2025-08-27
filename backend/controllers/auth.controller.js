const { OAuth2Client } = require('google-auth-library');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student'); // or User.js if that’s your intern model

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const googleLogin = async (req, res) => {
  const { token } = req.body;

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload) {
      return res.status(401).json({ error: 'Invalid Google token' });
    }

    const { email, name, sub: googleId } = payload;

    // Check if the student exists (by googleId)
    let student = await Student.findOne({ googleId });

    if (!student) {
      // Create new intern
      student = new Student({
        googleId,
        email,
        name,
        role: 'intern',
        username: email, // fallback
        password: 'google_oauth', // optional fallback
        token: '', // you can assign a dummy token or leave it out
        serviceId: 'google-auth',
        groupNumber: 'N/A',
        workspaceName: email.split('@')[0],
        projectName: 'N/A',
        projectStartDate: new Date(),
        projectEndDate: new Date(),
        teamMembers: [],
      });

      await student.save();
    }

    const jwtToken = jwt.sign(
      {
        id: student._id,
        email: student.email,
        role: student.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token: jwtToken,
      user: {
        id: student._id,
        name: student.name,
        email: student.email,
        role: student.role,
      },
    });
  } catch (error) {
    console.error('Google login error:', error);
    res.status(500).json({ error: 'Google login failed' });
  }
};

module.exports = { googleLogin };
