const express = require('express');
const router = express.Router();
const { createReview, getVendorReviews, getAllReviews, updateReviewStatus, deleteReview } = require('../controllers/reviewController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const { createRateLimiter } = require('../middleware/rateLimit');

const reviewLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 15 });

// Review Routes
router.post('/', reviewLimiter, createReview);
router.get('/all', protect, requireAdmin, getAllReviews);
router.get('/vendor/:vendorId', getVendorReviews);
router.patch('/:id/status', protect, requireAdmin, updateReviewStatus);
router.delete('/:id', protect, requireAdmin, deleteReview);

module.exports = router;
