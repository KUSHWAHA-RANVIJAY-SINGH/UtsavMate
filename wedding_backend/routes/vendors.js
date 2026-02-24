// routes/vendors.js – Express Router for vendor endpoints
const express = require('express');
const router = express.Router();
const {
         getAllVendors,
         getFilters,
         getVendorById,
         createVendor,
         updateVendor,
         deleteVendor,
         softDeleteVendor,
         restoreVendor,
} = require('../controllers/vendorController');

// GET  /api/vendors/filters - get unique filters
router.route('/filters').get(getFilters);

// GET  /api/vendors         – list (with filters & pagination)
// POST /api/vendors         – create
router.route('/').get(getAllVendors).post(createVendor);

// GET    /api/vendors/:id   – single vendor
// PUT    /api/vendors/:id   – update
// DELETE /api/vendors/:id   – delete
router.route('/:id').get(getVendorById).put(updateVendor).delete(deleteVendor);

// PATCH  /api/vendors/:id/archive - soft delete
router.route('/:id/archive').patch(softDeleteVendor);

// PATCH  /api/vendors/:id/restore - restore soft deleted vendor
router.route('/:id/restore').patch(restoreVendor);

module.exports = router;
