const express = require('express');
const router = express.Router();
const { generateBio } = require('../controllers/aiController');

// AI Routes
router.post('/generate-bio', generateBio);

module.exports = router;
