const express = require('express');
const router = express.Router();
const {
         createMessage,
         getAllMessages,
         updateMessageStatus,
         deleteMessage
} = require('../controllers/contactController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const { createRateLimiter } = require('../middleware/rateLimit');

const contactLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 15 });

// Admin routes
router.get('/all', protect, requireAdmin, getAllMessages);
router.patch('/:id/status', protect, requireAdmin, updateMessageStatus);
router.delete('/:id', protect, requireAdmin, deleteMessage);

// Public route for submitting the form
router.post('/', contactLimiter, createMessage);

module.exports = router;
