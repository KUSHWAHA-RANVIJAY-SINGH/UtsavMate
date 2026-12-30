const mongoose = require('mongoose');
const Review = require('../models/Review');
const Vendor = require('../models/Vendor');

const recalculateVendorRating = async (vendorId) => {
         const vendor = await Vendor.findById(vendorId);
         if (!vendor) return;

         const stats = await Review.aggregate([
                  { $match: { vendorId: new mongoose.Types.ObjectId(vendorId), isApproved: true } },
                  { $group: { _id: null, avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
         ]);

         if (stats.length > 0 && stats[0].count > 0) {
                  vendor.rating = Number(stats[0].avgRating.toFixed(1));
                  vendor.reviewCount = stats[0].count;
                  await vendor.save();
         } else if (vendor.source !== 'bulk_import') {
                  vendor.rating = 0;
                  vendor.reviewCount = 0;
                  await vendor.save();
         }
};

// @desc    Create a new review
// @route   POST /api/reviews
// @access  Public (from customer frontend)
const createReview = async (req, res) => {
         try {
                  const { vendorId, customerName, customerEmail, rating, comment } = req.body;

                  if (!mongoose.Types.ObjectId.isValid(vendorId)) {
                           return res.status(400).json({ message: 'Invalid vendorId' });
                  }

                  // Check if active non-deleted vendor exists
                  const vendor = await Vendor.findOne({
                           _id: vendorId,
                           isDeleted: { $ne: true },
                           isActive: { $ne: false },
                  });
                  if (!vendor) {
                           return res.status(404).json({ message: 'Vendor not found' });
                  }

                  const review = await Review.create({
                           vendorId,
                           customerName,
                           customerEmail,
                           rating,
                           comment,
                           isApproved: false // Explicitly set to false, though default handles it
                  });

                  const safeReview = review.toObject();
                  delete safeReview.customerEmail;

                  res.status(201).json({
                           message: 'Review submitted successfully. Pending admin approval.',
                           review: safeReview
                  });
         } catch (error) {
                  console.error("Create review error:", error);
                  res.status(500).json({ message: 'Server error', error: error.message });
         }
};

// @desc    Get all APPROVED reviews for a specific vendor
// @route   GET /api/reviews/vendor/:vendorId
// @access  Public
const getVendorReviews = async (req, res) => {
         try {
                  const { vendorId } = req.params;
                  if (!mongoose.Types.ObjectId.isValid(vendorId)) {
                           return res.status(400).json({ message: 'Invalid vendorId' });
                  }

                  const reviews = await Review.find({
                           vendorId,
                           isApproved: true
                  })
                           .select('-customerEmail')
                           .sort({ createdAt: -1 });

                  res.json(reviews);
         } catch (error) {
                  console.error("Get vendor reviews error:", error);
                  res.status(500).json({ message: 'Server error', error: error.message });
         }
};

// @desc    Get all reviews (Admin only)
// @route   GET /api/reviews/all
// @access  Private (Admin)
const getAllReviews = async (req, res) => {
         try {
                  const reviews = await Review.find()
                           .populate('vendorId', 'businessName serviceCategory')
                           .sort({ createdAt: -1 });
                  res.status(200).json(reviews);
         } catch (error) {
                  console.error("Error fetching all reviews:", error);
                  res.status(500).json({ message: 'Server Error fetching all reviews' });
         }
};

// @desc    Update review status (Approve/Reject)
// @route   PATCH /api/reviews/:id/status
// @access  Private (Admin)
const updateReviewStatus = async (req, res) => {
         try {
                  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
                           return res.status(400).json({ message: 'Invalid review ID' });
                  }
                  const { isApproved } = req.body;
                  const review = await Review.findByIdAndUpdate(
                           req.params.id,
                           { isApproved: Boolean(isApproved) },
                           { new: true }
                  );
                  if (!review) return res.status(404).json({ message: 'Review not found' });

                  await recalculateVendorRating(review.vendorId);

                  res.status(200).json({ message: `Review ${isApproved ? 'approved' : 'rejected'} successfully`, review });
         } catch (error) {
                  console.error("Error updating review status:", error);
                  res.status(500).json({ message: 'Server error updating review status' });
         }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private (Admin)
const deleteReview = async (req, res) => {
         try {
                  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
                           return res.status(400).json({ message: 'Invalid review ID' });
                  }
                  const review = await Review.findByIdAndDelete(req.params.id);
                  if (!review) return res.status(404).json({ message: 'Review not found' });

                  await recalculateVendorRating(review.vendorId);

                  res.status(200).json({ message: 'Review deleted successfully' });
         } catch (error) {
                  console.error("Error deleting review:", error);
                  res.status(500).json({ message: 'Server error deleting review' });
         }
};

module.exports = {
         createReview,
         getVendorReviews,
         getAllReviews,
         updateReviewStatus,
         deleteReview
};
