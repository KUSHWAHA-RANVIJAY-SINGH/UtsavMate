// routes/leads.js – Express Router for lead endpoints
const express = require('express');
const router = express.Router();
const { createLead, getLeadsByVendor, updateLeadStatus, updateLead, getAllLeads, deleteLead } = require('../controllers/leadController');

// GET  /api/leads/all           - all leads for admin dashboard
router.get('/all', getAllLeads);

// GET  /api/leads?vendorId=...  – leads for a vendor
// POST /api/leads               – customer submits a quote request
router.route('/').get(getLeadsByVendor).post(createLead);

// PATCH /api/leads/:id/status   – vendor accepts or declines
router.patch('/:id/status', updateLeadStatus);

// PATCH /api/leads/:id          – admin updates full lead details (ledger)
router.patch('/:id', updateLead);

// DELETE /api/leads/:id         – admin deletes a lead
router.delete('/:id', deleteLead);

module.exports = router;
