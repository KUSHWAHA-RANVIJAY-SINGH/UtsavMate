// routes/vendors.js – Express Router for vendor endpoints
const express = require('express');
const router = express.Router();
const multer = require('multer');
const {
         getAllVendors,
         getFilters,
         getCategoryCounts,
         getVendorById,
         createVendor,
         createVendorAdmin,
         updateVendor,
         updateVendorAdmin,
         deleteVendor,
         softDeleteVendor,
         restoreVendor,
} = require('../controllers/vendorController');
const { protect, requireAdmin, requireSelfOrAdmin } = require('../middleware/authMiddleware');

// Multer setup for admin updates (memory storage for Cloudinary upload)
const storage = multer.memoryStorage();
const upload = multer({
         storage: storage,
         limits: { fileSize: 15 * 1024 * 1024 }, // 15MB per image
         fileFilter: (req, file, cb) => {
                  if (file.mimetype && file.mimetype.startsWith('image/')) {
                           cb(null, true);
                  } else {
                           cb(new Error('Invalid file type, only images are allowed!'), false);
                  }
         },
});

// Public read endpoints
router.route('/filters').get(getFilters);
router.route('/category-counts').get(getCategoryCounts);
router.route('/').get(getAllVendors).post(protect, requireAdmin, createVendor);

// Admin vendor management
router.route('/admin-create').post(protect, requireAdmin, createVendorAdmin);
router.route('/:id/admin-update').put(protect, requireAdmin, upload.array('portfolioImages', 10), updateVendorAdmin);

// Single vendor read/update/delete
router
         .route('/:id')
         .get(getVendorById)
         .put(protect, requireSelfOrAdmin((req) => req.params.id), updateVendor)
         .delete(protect, requireAdmin, deleteVendor);

router.route('/:id/archive').patch(protect, requireAdmin, softDeleteVendor);
router.route('/:id/restore').patch(protect, requireAdmin, restoreVendor);

module.exports = router;
