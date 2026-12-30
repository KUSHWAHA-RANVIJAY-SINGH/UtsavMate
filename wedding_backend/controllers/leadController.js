// controllers/leadController.js – Lead CRUD and status management
const mongoose = require('mongoose');
const Lead = require('../models/Lead');
const Vendor = require('../models/Vendor');

// @desc  Create a new lead (quote request from customer)
// @route POST /api/leads
const createLead = async (req, res) => {
         try {
                  const {
                           customerName,
                           customerPhone,
                           customerEmail,
                           eventDate,
                           eventLocation,
                           ritualNeeded,
                           message,
                           vendorId,
                  } = req.body || {};

                  if (!mongoose.Types.ObjectId.isValid(vendorId)) {
                           return res.status(400).json({ message: 'Invalid vendorId' });
                  }

                  const vendorExists = await Vendor.exists({
                           _id: vendorId,
                           isDeleted: { $ne: true },
                           isActive: { $ne: false },
                  });
                  if (!vendorExists) {
                           return res.status(404).json({ message: 'Vendor not found' });
                  }

                  const lead = await Lead.create({
                           customerName,
                           customerPhone,
                           customerEmail,
                           eventDate,
                           eventLocation,
                           ritualNeeded,
                           message,
                           vendorId,
                           status: 'Pending',
                  });

                  await lead.populate('vendorId', 'businessName ownerName serviceCategory');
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
                  const targetVendorId = req.user && req.user.role !== 'admin' ? String(req.user._id) : vendorId;
                  if (!targetVendorId) return res.status(400).json({ message: 'vendorId query param is required' });

                  if (req.user && req.user.role !== 'admin' && vendorId && String(vendorId) !== String(req.user._id)) {
                           return res.status(403).json({ message: 'Forbidden: Cannot access another vendor leads' });
                  }

                  const filter = { vendorId: targetVendorId };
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
                  if (status === 'Lost' || status === 'Declined') finalStatus = 'Declined';

                  const allowed = ['Pending', 'Accepted', 'Completed', 'Declined'];
                  if (!allowed.includes(finalStatus)) {
                           return res.status(400).json({ message: `Status must be one of: ${allowed.join(', ')}` });
                  }

                  // Fetch existing lead to check current status and ownership
                  const existingLead = await Lead.findById(req.params.id);
                  if (!existingLead) return res.status(404).json({ message: 'Lead not found' });

                  if (req.user && req.user.role !== 'admin' && String(existingLead.vendorId) !== String(req.user._id)) {
                           return res.status(403).json({ message: 'Forbidden: Cannot update lead belonging to another vendor' });
                  }

                  // Logic Rule: If existing status is NOT 'Pending', block any attempt to change back to 'Pending'
                  if (existingLead.status !== 'Pending' && finalStatus === 'Pending') {
                           return res.status(400).json({ message: 'Action not allowed: Cannot revert to Pending after a lead has been unlocked.' });
                  }

                  const lead = await Lead.findByIdAndUpdate(req.params.id, { status: finalStatus }, { new: true }).populate('vendorId', 'businessName serviceCategory');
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
                  const { lastUpdatedAt } = req.query;

                  if (lastUpdatedAt) {
                           const hasUpdates = await Lead.exists({ updatedAt: { $gt: new Date(lastUpdatedAt) } });
                           if (!hasUpdates) {
                                    return res.status(200).json({ hasUpdates: false });
                           }
                  }

                  const leads = await Lead.find({})
                           .sort({ createdAt: -1 })
                           .populate('vendorId', 'businessName serviceCategory');

                  // Get the most recent updatedAt timestamp from the result
                  const latestUpdate = leads.length > 0
                           ? leads.reduce((max, lead) => (lead.updatedAt > max ? lead.updatedAt : max), leads[0].updatedAt)
                           : null;

                  res.json({
                           hasUpdates: true,
                           leads,
                           latestUpdate
                  });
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
