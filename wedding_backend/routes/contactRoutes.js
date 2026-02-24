const express = require('express');
const router = express.Router();
const {
         createMessage,
         getAllMessages,
         updateMessageStatus,
         deleteMessage
} = require('../controllers/contactController');

// Admin routes
router.get('/all', getAllMessages);
router.patch('/:id/status', updateMessageStatus);
router.delete('/:id', deleteMessage);

// Public route for submitting the form
router.post('/', createMessage);

module.exports = router;
