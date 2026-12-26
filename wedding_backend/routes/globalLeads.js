const express = require('express');
const router = express.Router();
const GlobalLead = require('../models/GlobalLead');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const { createRateLimiter } = require('../middleware/rateLimit');

const globalLeadLimiter = createRateLimiter({
         windowMs: 10 * 60 * 1000,
         max: 15,
         message: 'Too many requests, please wait a few minutes.'
});

// @desc    Capture global lead from homepage
// @route   POST /api/global-leads
router.post('/', globalLeadLimiter, async (req, res) => {
         try {
                  const { name, phone, city, area, budget, service, services, eventDate, dateNotFixed, source, website } = req.body;

                  // Simple Honeypot Anti-Spam Check
                  if (website) {
                           return res.status(400).json({ message: 'Spam detected' });
                  }

                  // Indian Phone Validation (Double check)
                  const phoneRegex = /^[6-9][0-9]{9}$/;
                  if (!phoneRegex.test(phone)) {
                           return res.status(400).json({ message: 'Invalid Indian phone number' });
                  }

                  const normalizedServices = Array.isArray(services)
                           ? services.map((s) => String(s).trim()).filter(Boolean)
                           : [];
                  const resolvedService = (service && String(service).trim()) || normalizedServices.join(', ');

                  if (!resolvedService) {
                           return res.status(400).json({ message: 'Please select at least one service' });
                  }

                  const trimmedArea = area ? String(area).trim() : '';
                  const resolvedCity = (city && String(city).trim()) || (trimmedArea ? `${trimmedArea}, Ara/Bhojpur` : 'Ara/Bhojpur');
                  const isFlexibleDate = Boolean(dateNotFixed) || !eventDate;

                  const newLead = await GlobalLead.create({
                           name,
                           phone,
                           city: resolvedCity,
                           area: trimmedArea || undefined,
                           budget: budget ? String(budget).trim() : undefined,
                           service: resolvedService,
                           services: normalizedServices.length ? normalizedServices : [resolvedService],
                           eventDate: isFlexibleDate ? null : eventDate,
                           dateNotFixed: isFlexibleDate,
                           source: source || 'homepage_quotes_modal'
                  });

                  res.status(201).json({
                           success: true,
                           message: 'Lead captured successfully',
                           data: newLead
                  });
         } catch (error) {
                  console.error('Global Lead Error:', error);
                  res.status(400).json({
                           success: false,
                           message: error.message || 'Failed to capture lead'
                  });
         }
});

// @desc    Get all global leads for admin
// @route   GET /api/global-leads/admin-all
router.get('/admin-all', protect, requireAdmin, async (req, res) => {
         try {
                  const leads = await GlobalLead.find().sort({ createdAt: -1 });
                  res.status(200).json({
                           success: true,
                           count: leads.length,
                           leads
                  });
         } catch (error) {
                  console.error('Fetch Global Leads Error:', error);
                  res.status(500).json({
                           success: false,
                           message: 'Failed to fetch global leads'
                  });
         }
});

// @desc    Delete a global lead
// @route   DELETE /api/global-leads/:id
router.delete('/:id', protect, requireAdmin, async (req, res) => {
         try {
                  const lead = await GlobalLead.findById(req.params.id);
                  if (!lead) {
                           return res.status(404).json({ success: false, message: 'Lead not found' });
                  }
                  await lead.deleteOne();
                  res.status(200).json({ success: true, message: 'Lead deleted successfully' });
         } catch (error) {
                  console.error('Delete Global Lead Error:', error);
                  res.status(500).json({ success: false, message: 'Failed to delete lead' });
         }
});

// @desc    Update global lead status
// @route   PATCH /api/global-leads/:id/status
router.patch('/:id/status', protect, requireAdmin, async (req, res) => {
         try {
                  const { status } = req.body;
                  const allowedStatuses = ['Pending', 'Sent to Vendors', 'Vendor Accepted', 'Closed'];

                  if (!allowedStatuses.includes(status)) {
                           return res.status(400).json({ success: false, message: 'Invalid status' });
                  }

                  const lead = await GlobalLead.findByIdAndUpdate(
                           req.params.id,
                           { status },
                           { new: true, runValidators: true }
                  );

                  if (!lead) {
                           return res.status(404).json({ success: false, message: 'Lead not found' });
                  }

                  res.status(200).json({
                           success: true,
                           message: 'Status updated successfully',
                           data: lead
                  });
         } catch (error) {
                  console.error('Update Global Lead Status Error:', error);
                  res.status(500).json({ success: false, message: 'Failed to update status' });
         }
});

module.exports = router;
