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

// Multer setup for admin updates (memory storage for sharp processing)
const storage = multer.memoryStorage();
const upload = multer({
         storage: storage,
         limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
});

// GET  /api/vendors/filters - get unique filters
router.route('/filters').get(getFilters);

// GET  /api/vendors/category-counts - get verified vendor counts per category
router.route('/category-counts').get(getCategoryCounts);

// GET  /api/vendors         – list (with filters & pagination)
// POST /api/vendors         – create
router.route('/').get(getAllVendors).post(createVendor);

// POST /api/vendors/admin-create
router.route('/admin-create').post(createVendorAdmin);

// Admin specific update (multipart/gallery)
// PUT /api/vendors/:id/admin-update
router.route('/:id/admin-update').put(upload.array('portfolioImages', 10), updateVendorAdmin);

// GET    /api/vendors/:id   – single vendor
// PUT    /api/vendors/:id   – update
// DELETE /api/vendors/:id   – delete
router.route('/:id').get(getVendorById).put(updateVendor).delete(deleteVendor);

// PATCH  /api/vendors/:id/archive - soft delete
router.route('/:id/archive').patch(softDeleteVendor);

// PATCH  /api/vendors/:id/restore - restore soft deleted vendor
router.route('/:id/restore').patch(restoreVendor);

module.exports = router;
