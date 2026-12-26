// routes/leads.js – Express Router for lead endpoints
const express = require('express');
const router = express.Router();
const { createLead, getLeadsByVendor, updateLeadStatus, updateLead, getAllLeads, deleteLead } = require('../controllers/leadController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const { createRateLimiter } = require('../middleware/rateLimit');

const leadSubmitLimiter = createRateLimiter({
         windowMs: 10 * 60 * 1000,
         max: 20,
         message: 'Too many enquiry requests. Please wait a few minutes before trying again.'
});

// GET  /api/leads/all           - all leads for admin dashboard
router.get('/all', protect, requireAdmin, getAllLeads);

// GET  /api/leads?vendorId=...  – leads for a vendor
// POST /api/leads               – customer submits a quote request
router.route('/').get(protect, getLeadsByVendor).post(leadSubmitLimiter, createLead);

// PATCH /api/leads/:id/status   – vendor accepts or declines
router.patch('/:id/status', protect, updateLeadStatus);

// PATCH /api/leads/:id          – admin updates full lead details (ledger)
router.patch('/:id', protect, requireAdmin, updateLead);

// DELETE /api/leads/:id         – admin deletes a lead
router.delete('/:id', protect, requireAdmin, deleteLead);

module.exports = router;
