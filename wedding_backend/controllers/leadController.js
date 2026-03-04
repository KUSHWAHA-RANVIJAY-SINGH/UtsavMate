// controllers/leadController.js – Lead CRUD and status management
const Lead = require('../models/Lead');

// @desc  Create a new lead (quote request from customer)
// @route POST /api/leads
const createLead = async (req, res) => {
         try {
                  const lead = await Lead.create(req.body);
                  await lead.populate('vendorId', 'businessName ownerName phone');
                  res.status(201).json(lead);
         } catch (error) {
                  res.status(400).json({ message: 'Failed to create lead', error: error.message });
         }
};

// @desc  Get all leads for a specific vendor
// @route GET /api/leads?vendorId=...
const getLeadsByVendor = async (req, res) => {
         try {
                  const { vendorId, status } = req.query;
                  if (!vendorId) return res.status(400).json({ message: 'vendorId query param is required' });

                  const filter = { vendorId };
                  if (status) filter.status = status;

                  const leads = await Lead.find(filter)
                           .sort({ createdAt: -1 })
                           .populate('vendorId', 'businessName serviceCategory');

                  res.json(leads);
         } catch (error) {
                  res.status(500).json({ message: 'Failed to fetch leads', error: error.message });
         }
};

// @desc  Update lead status (Accept / Decline)
// @route PATCH /api/leads/:id/status
const updateLeadStatus = async (req, res) => {
         try {
                  const { status } = req.body;
                  let finalStatus = status;
                  if (status === 'Declined') finalStatus = 'Lost';

                  const allowed = ['Pending', 'Accepted', 'Negotiating', 'Closed', 'Lost'];
                  if (!allowed.includes(finalStatus)) {
                           return res.status(400).json({ message: `Status must be one of: ${allowed.join(', ')}` });
                  }

                  const lead = await Lead.findByIdAndUpdate(req.params.id, { status: finalStatus }, { new: true }).populate('vendorId', 'businessName serviceCategory');
                  if (!lead) return res.status(404).json({ message: 'Lead not found' });
                  res.json(lead);
         } catch (error) {
                  res.status(500).json({ message: 'Failed to update lead status', error: error.message });
         }
};

// @desc  Update lead details (Admin Ledger, etc)
// @route PATCH /api/leads/:id
const updateLead = async (req, res) => {
         try {
                  const lead = await Lead.findByIdAndUpdate(
                           req.params.id,
                           { $set: req.body },
                           { new: true, runValidators: true }
                  ).populate('vendorId', 'businessName serviceCategory');
                  if (!lead) return res.status(404).json({ message: 'Lead not found' });
                  res.json(lead);
         } catch (error) {
                  res.status(500).json({ message: 'Failed to update lead', error: error.message });
         }
};

// @desc  Get all leads (Admin only)
// @route GET /api/leads/all
const getAllLeads = async (req, res) => {
         try {
                  const leads = await Lead.find({})
                           .sort({ createdAt: -1 })
                           .populate('vendorId', 'businessName serviceCategory');

                  res.json(leads);
         } catch (error) {
                  res.status(500).json({ message: 'Failed to fetch all leads', error: error.message });
         }
};

// @desc  Delete a lead (Admin)
// @route DELETE /api/leads/:id
const deleteLead = async (req, res) => {
         try {
                  const lead = await Lead.findByIdAndDelete(req.params.id);
                  if (!lead) return res.status(404).json({ message: 'Lead not found' });
                  res.json({ message: 'Lead removed' });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to delete lead', error: error.message });
         }
};

module.exports = { createLead, getLeadsByVendor, updateLeadStatus, updateLead, getAllLeads, deleteLead };
