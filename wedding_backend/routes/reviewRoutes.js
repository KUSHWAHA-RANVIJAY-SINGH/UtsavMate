const express = require('express');
const router = express.Router();
const { createReview, getVendorReviews, getAllReviews, updateReviewStatus, deleteReview } = require('../controllers/reviewController');

// Review Routes
router.post('/', createReview);
router.get('/all', getAllReviews); // Admin route
router.get('/vendor/:vendorId', getVendorReviews);
router.patch('/:id/status', updateReviewStatus); // Admin route
router.delete('/:id', deleteReview); // Admin route

module.exports = router;
