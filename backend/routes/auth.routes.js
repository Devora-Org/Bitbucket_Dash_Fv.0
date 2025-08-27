const express = require('express');
const router = express.Router();
const { googleLogin } = require('../controllers/auth.controller');

// Google login route for interns
router.post('/intern/google-login', googleLogin);

module.exports = router;
