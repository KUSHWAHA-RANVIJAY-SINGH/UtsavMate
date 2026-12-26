const express = require('express');
const router = express.Router();
const { generateBio } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');
const { createRateLimiter } = require('../middleware/rateLimit');

const aiLimiter = createRateLimiter({
         windowMs: 10 * 60 * 1000,
         max: 20,
         message: 'Too many AI bio requests. Please wait a few minutes.'
});

// AI Routes (authenticated vendors/admins only)
router.post('/generate-bio', protect, aiLimiter, generateBio);

module.exports = router;
