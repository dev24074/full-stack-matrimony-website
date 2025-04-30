const express = require('express');
const { sendTokenToRegisteredNumber } = require('../controllers/authController');

const router = express.Router();

router.post('/send-token', sendTokenToRegisteredNumber);

module.exports = router;
