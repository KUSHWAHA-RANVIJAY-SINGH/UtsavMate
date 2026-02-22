// controllers/vendorController.js – CRUD operations for Vendors
const Vendor = require('../models/Vendor');

// @desc  Get all vendors (with optional filters)
// @route GET /api/vendors
const getAllVendors = async (req, res) => {
         try {
                  const { serviceCategory, block, category, location, isPremium, search, page = 1, limit = 12 } = req.query;

                  const filter = {};
                  // Support both old and new query parameters for category
                  const filterCategory = category || serviceCategory;
                  if (filterCategory) filter.serviceCategory = filterCategory;

                  // Support both old and new query parameters for location
                  const filterLocation = location || block;
                  if (filterLocation) filter['location.block'] = new RegExp(filterLocation, 'i');

                  if (isPremium !== undefined) filter.isPremium = isPremium === 'true';
                  if (search) filter.$text = { $search: search };
                  if (req.query.ids) {
                           const idsArray = req.query.ids.split(',');
                           filter._id = { $in: idsArray };
                  }

                  const skip = (Number(page) - 1) * Number(limit);

                  const [vendors, total] = await Promise.all([
                           Vendor.find(filter).sort({ isPremium: -1, createdAt: -1 }).skip(skip).limit(Number(limit)),
                           Vendor.countDocuments(filter),
                  ]);

                  res.json({ vendors, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to fetch vendors', error: error.message });
         }
};

// @desc  Get unique categories and locations for filters
// @route GET /api/vendors/filters
const getFilters = async (req, res) => {
         try {
                  const [categories, locations] = await Promise.all([
                           Vendor.distinct('serviceCategory', { isVerified: true }),
                           Vendor.distinct('location.block', { isVerified: true })
                  ]);

                  // Filter out any null or empty strings
                  const validCategories = categories.filter(c => c && c.trim() !== '');
                  const validLocations = locations.filter(l => l && l.trim() !== '');

                  res.json({
                           categories: validCategories,
                           locations: validLocations
                  });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to fetch filters', error: error.message });
         }
};

// @desc  Get single vendor by ID
// @route GET /api/vendors/:id
const getVendorById = async (req, res) => {
         try {
                  const vendor = await Vendor.findById(req.params.id);
                  if (!vendor) return res.status(404).json({ message: 'Vendor not found' });
                  res.json(vendor);
         } catch (error) {
                  res.status(500).json({ message: 'Failed to fetch vendor', error: error.message });
         }
};

// @desc  Create a new vendor
// @route POST /api/vendors
const createVendor = async (req, res) => {
         try {
                  const vendor = await Vendor.create(req.body);
                  res.status(201).json(vendor);
         } catch (error) {
                  res.status(400).json({ message: 'Failed to create vendor', error: error.message });
         }
};

// @desc  Update vendor
// @route PUT /api/vendors/:id
const updateVendor = async (req, res) => {
         try {
                  const vendor = await Vendor.findByIdAndUpdate(req.params.id, req.body, {
                           new: true,
                           runValidators: true,
                  });
                  if (!vendor) return res.status(404).json({ message: 'Vendor not found' });
                  res.json(vendor);
         } catch (error) {
                  res.status(400).json({ message: 'Failed to update vendor', error: error.message });
         }
};

// @desc  Delete vendor
// @route DELETE /api/vendors/:id
const deleteVendor = async (req, res) => {
         try {
                  const vendor = await Vendor.findByIdAndDelete(req.params.id);
                  if (!vendor) return res.status(404).json({ message: 'Vendor not found' });
                  res.json({ message: 'Vendor deleted successfully' });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to delete vendor', error: error.message });
         }
};

module.exports = { getAllVendors, getFilters, getVendorById, createVendor, updateVendor, deleteVendor };
