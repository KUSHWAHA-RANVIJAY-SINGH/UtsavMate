const mongoose = require('mongoose');
const Vendor = require('../models/Vendor');
const Lead = require('../models/Lead');
const Review = require('../models/Review');
const bcrypt = require('bcryptjs');
const {
         uploadImageBuffer,
         deleteImageFromCloudinary,
         extractPublicIdFromUrl,
} = require('../utils/cloudinary');

// Simple In-Memory Cache for Public Routes
let cachedFilters = null;
let filtersCacheTime = 0;
let cachedCategoryCounts = null;
let categoryCountsCacheTime = 0;
let cachedCategoryCountsQuality = null;
let categoryCountsQualityCacheTime = 0;
const CACHE_DURATION = 60 * 1000; // 1 minute in milliseconds

const invalidateVendorCaches = () => {
         cachedFilters = null;
         filtersCacheTime = 0;
         cachedCategoryCounts = null;
         categoryCountsCacheTime = 0;
         cachedCategoryCountsQuality = null;
         categoryCountsQualityCacheTime = 0;
};

// Shared filter for storefront-ready vendors (active + description + at least 1 portfolio/placeholder image)
const buildQualityConditions = () => ({
         isActive: { $ne: false },
         'portfolioImages.0': { $exists: true },
         $expr: { $gt: [{ $strLenCP: { $ifNull: ['$description', ''] } }, 20] }
});

// Helper to resolve stored publicId for a given image URL
const findPublicIdForUrl = (vendor, url) => {
         const asset = (vendor.portfolioImageAssets || []).find((a) => a.url === url);
         return asset?.publicId || extractPublicIdFromUrl(url);
};

const escapeRegex = (str) => String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const safeJsonParse = (value, fallback) => {
         if (typeof value !== 'string') return value === undefined ? fallback : value;
         try {
                  return JSON.parse(value);
         } catch {
                  return fallback;
         }
};

const clampNonNegative = (val, fallback = 0) => {
         if (val === '' || val === null || val === undefined) return fallback;
         const num = Number(val);
         if (Number.isNaN(num)) return fallback;
         return Math.max(0, num);
};

const sanitizeVendorNumericFields = (payload) => {
         if (!payload || typeof payload !== 'object') return payload;

         if ('pricingStartingAt' in payload) payload.pricingStartingAt = clampNonNegative(payload.pricingStartingAt, 0);
         if ('vegPlatePrice' in payload) payload.vegPlatePrice = clampNonNegative(payload.vegPlatePrice, 0);
         if ('nonVegPlatePrice' in payload) payload.nonVegPlatePrice = clampNonNegative(payload.nonVegPlatePrice, 0);
         if ('experience' in payload) payload.experience = clampNonNegative(payload.experience, 0);
         if ('yearsOfExperience' in payload) payload.yearsOfExperience = clampNonNegative(payload.yearsOfExperience, 0);
         if ('experienceYears' in payload) payload.experienceYears = clampNonNegative(payload.experienceYears, 0);

         if (payload.pricingPackages && typeof payload.pricingPackages === 'object') {
                  if ('startingPrice' in payload.pricingPackages && payload.pricingPackages.startingPrice !== '') {
                           payload.pricingPackages.startingPrice = clampNonNegative(payload.pricingPackages.startingPrice, 0);
                  }
                  if (Array.isArray(payload.pricingPackages.packages)) {
                           payload.pricingPackages.packages = payload.pricingPackages.packages.map((pkg) => ({
                                    ...pkg,
                                    price: pkg.price === '' || pkg.price === undefined ? '' : clampNonNegative(pkg.price, 0),
                           }));
                  }
         }

         if (payload.feeStructure && typeof payload.feeStructure === 'object' && payload.feeStructure.startingPrice !== '' && payload.feeStructure.startingPrice !== undefined) {
                  payload.feeStructure.startingPrice = clampNonNegative(payload.feeStructure.startingPrice, 0);
         }

         if (payload.vehiclePricing && typeof payload.vehiclePricing === 'object') {
                  if (payload.vehiclePricing.localPackage) {
                           const lp = payload.vehiclePricing.localPackage;
                           if (lp.price !== '' && lp.price !== undefined) lp.price = clampNonNegative(lp.price, 0);
                           if (lp.hoursIncluded !== '' && lp.hoursIncluded !== undefined) lp.hoursIncluded = clampNonNegative(lp.hoursIncluded, 0);
                           if (lp.kmIncluded !== '' && lp.kmIncluded !== undefined) lp.kmIncluded = clampNonNegative(lp.kmIncluded, 0);
                  }
                  if (payload.vehiclePricing.outstation) {
                           const os = payload.vehiclePricing.outstation;
                           if (os.perKmRate !== '' && os.perKmRate !== undefined) os.perKmRate = clampNonNegative(os.perKmRate, 0);
                           if (os.minKmPerDay !== '' && os.minKmPerDay !== undefined) os.minKmPerDay = clampNonNegative(os.minKmPerDay, 0);
                  }
         }

         return payload;
};

// @desc  Get all vendors (with optional filters)
// @route GET /api/vendors
const getAllVendors = async (req, res) => {
         try {
                  const {
                           serviceCategory,
                           block,
                           category,
                           location,
                           isPremium,
                           search,
                           isDeleted,
                           qualityOnly,
                           sort = 'recommended',
                           page = 1,
                           limit = 12
                  } = req.query;

                  const filter = {};
                  if (isDeleted === 'true') {
                           filter.isDeleted = true;
                  } else {
                           filter.isDeleted = { $ne: true };
                           if (req.query.includeInactive !== 'true') {
                                    filter.isActive = { $ne: false };
                           }
                  }

                  // Support both old and new query parameters for category
                  const filterCategory = category || serviceCategory;
                  if (filterCategory) filter.serviceCategory = filterCategory;

                  // Support both old and new query parameters for location
                  const filterLocation = location || block;
                  if (filterLocation) filter['location.block'] = new RegExp(escapeRegex(filterLocation), 'i');

                  if (isPremium !== undefined) filter.isPremium = isPremium === 'true';
                  if (search && String(search).trim()) {
                           const tokens = String(search)
                                    .trim()
                                    .split(/\s+/)
                                    .filter(Boolean)
                                    .slice(0, 5);
                           if (tokens.length > 0) {
                                    filter.$and = tokens.map((token) => {
                                             const rx = new RegExp(escapeRegex(token), 'i');
                                             return {
                                                      $or: [
                                                               { businessName: rx },
                                                               { serviceCategory: rx },
                                                               { 'location.block': rx },
                                                               { description: rx },
                                                               { slug: rx },
                                                      ],
                                             };
                                    });
                           }
                  }
                  if (req.query.ids) {
                           const idsArray = req.query.ids.split(',').filter((id) => mongoose.Types.ObjectId.isValid(id));
                           filter._id = { $in: idsArray };
                  }
                  if (qualityOnly === 'true') {
                           Object.assign(filter, buildQualityConditions());
                  }

                  const sortMap = {
                           recommended: { hasRealPhoto: -1, isVerified: -1, isPremium: -1, rating: -1, reviewCount: -1, createdAt: -1 },
                           price_asc: { hasPrice: -1, pricingStartingAt: 1, hasRealPhoto: -1, isPremium: -1, isVerified: -1 },
                           price_desc: { pricingStartingAt: -1, isPremium: -1, isVerified: -1 },
                           rating: { hasRealPhoto: -1, rating: -1, reviewCount: -1, isPremium: -1, isVerified: -1 },
                  };
                  const sortKey = sortMap[sort] ? sort : 'recommended';
                  const sortOrder = sortMap[sortKey];

                  const parsedPage = Math.max(Number(page) || 1, 1);
                  const safeLimit = Math.min(Math.max(Number(limit) || 12, 1), 100);
                  const skip = (parsedPage - 1) * safeLimit;

                  const useAggregation = sortKey === 'recommended' || sortKey === 'rating' || sortKey === 'price_asc';

                  const [vendors, total] = await Promise.all([
                           useAggregation
                                    ? Vendor.aggregate([
                                             { $match: filter },
                                             {
                                                      $addFields: {
                                                               hasRealPhoto: {
                                                                        $cond: [
                                                                                 {
                                                                                          $gt: [
                                                                                                   {
                                                                                                            $size: {
                                                                                                                     $filter: {
                                                                                                                              input: { $ifNull: ['$portfolioImages', []] },
                                                                                                                              as: 'img',
                                                                                                                              cond: {
                                                                                                                                       $and: [
                                                                                                                                                { $eq: [{ $type: '$$img' }, 'string'] },
                                                                                                                                                { $regexMatch: { input: '$$img', regex: /^https?:\/\//i } },
                                                                                                                                                { $not: [{ $regexMatch: { input: '$$img', regex: /amazonaws\.com/i } }] }
                                                                                                                                       ]
                                                                                                                              }
                                                                                                                     }
                                                                                                            }
                                                                                                   },
                                                                                                   0
                                                                                          ]
                                                                                 },
                                                                                 1,
                                                                                 0
                                                                        ]
                                                               },
                                                               hasPrice: {
                                                                        $cond: [
                                                                                 { $gt: [{ $ifNull: ['$pricingStartingAt', 0] }, 0] },
                                                                                 1,
                                                                                 0
                                                                        ]
                                                               }
                                                      }
                                             },
                                             { $sort: sortOrder },
                                             { $skip: skip },
                                             { $limit: safeLimit },
                                             { $project: { password: 0, hasRealPhoto: 0, hasPrice: 0 } }
                                    ])
                                    : Vendor.find(filter)
                                             .select('-password')
                                             .sort(sortOrder)
                                             .skip(skip)
                                             .limit(safeLimit),
                           Vendor.countDocuments(filter),
                  ]);

                  res.json({ vendors, total, page: parsedPage, pages: Math.ceil(total / safeLimit) });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to fetch vendors', error: error.message });
         }
};

// @desc  Get unique categories and locations for filters
// @route GET /api/vendors/filters
const getFilters = async (req, res) => {
         try {
                  const now = Date.now();
                  if (cachedFilters && (now - filtersCacheTime < CACHE_DURATION)) {
                           return res.json(cachedFilters);
                  }

                  const [categories, locations] = await Promise.all([
                           Vendor.distinct('serviceCategory', { isDeleted: { $ne: true }, isActive: { $ne: false } }),
                           Vendor.distinct('location.block', { isDeleted: { $ne: true }, isActive: { $ne: false } })
                  ]);

                  // Filter out any null or empty strings
                  const validCategories = categories.filter(c => c && c.trim() !== '');
                  const validLocations = locations.filter(l => l && l.trim() !== '');

                  cachedFilters = {
                           categories: validCategories,
                           locations: validLocations
                  };
                  filtersCacheTime = now;

                  res.json(cachedFilters);
         } catch (error) {
                  res.status(500).json({ message: 'Failed to fetch filters', error: error.message });
         }
};

// @desc  Get verified vendor counts by category
// @route GET /api/vendors/category-counts
const getCategoryCounts = async (req, res) => {
         try {
                  const qualityOnly = req.query.qualityOnly === 'true';
                  const now = Date.now();
                  if (!qualityOnly && cachedCategoryCounts && (now - categoryCountsCacheTime < CACHE_DURATION)) {
                           return res.json(cachedCategoryCounts);
                  }
                  if (qualityOnly && cachedCategoryCountsQuality && (now - categoryCountsQualityCacheTime < CACHE_DURATION)) {
                           return res.json(cachedCategoryCountsQuality);
                  }

                  const matchStage = { isDeleted: { $ne: true }, isActive: { $ne: false } };
                  if (qualityOnly) {
                           Object.assign(matchStage, buildQualityConditions());
                  }

                  const counts = await Vendor.aggregate([
                           { $match: matchStage },
                           { $group: { _id: "$serviceCategory", count: { $sum: 1 } } }
                  ]);

                  const result = {};
                  counts.forEach(c => {
                           if (c._id) {
                                    result[c._id] = c.count;
                           }
                  });

                  if (qualityOnly) {
                           cachedCategoryCountsQuality = result;
                           categoryCountsQualityCacheTime = now;
                  } else {
                           cachedCategoryCounts = result;
                           categoryCountsCacheTime = now;
                  }

                  res.json(result);
         } catch (error) {
                  res.status(500).json({ message: 'Failed to get category counts', error: error.message });
         }
};

// @desc  Get single vendor by ID
// @route GET /api/vendors/:id
const getVendorById = async (req, res) => {
         try {
                  const { id } = req.params;
                  let query = {
                           isDeleted: { $ne: true },
                           isActive: { $ne: false },
                  };

                  // Check if the id is a valid MongoDB ObjectId
                  if (mongoose.Types.ObjectId.isValid(id)) {
                           query._id = id;
                  } else {
                           query.slug = id;
                  }

                  const vendor = await Vendor.findOne(query).select('-password');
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
                  invalidateVendorCaches();
                  const safeVendor = vendor.toObject();
                  delete safeVendor.password;
                  res.status(201).json(safeVendor);
         } catch (error) {
                  res.status(400).json({ message: 'Failed to create vendor', error: error.message });
         }
};

// @desc  Create a new vendor by Admin (auto-gen credentials)
// @route POST /api/vendors/admin-create
const createVendorAdmin = async (req, res) => {
         try {
                  const { businessName, ownerName, phone, serviceCategory, locationBlock, decorationTypes, eventsCovered, experienceYears } = req.body;

                  // Auto-generate credentials
                  const email = `${phone}@utsavmate.in`;

                  // Generate a random 10-character alphanumeric password
                  const generateRandomPassword = (length = 10) => {
                           const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
                           let password = "";
                           for (let i = 0; i < length; i++) {
                                    password += chars.charAt(Math.floor(Math.random() * chars.length));
                           }
                           return password;
                  };
                  const rawPassword = generateRandomPassword();

                  // Check if vendor already exists
                  const vendorExists = await Vendor.findOne({ $or: [{ email }, { phone }] });
                  if (vendorExists) {
                           return res.status(400).json({ success: false, message: 'Vendor with this email or phone already exists' });
                  }

                  // Hash password
                  const salt = await bcrypt.genSalt(10);
                  const hashedPassword = await bcrypt.hash(rawPassword, salt);

                  // Create vendor
                  const vendor = await Vendor.create({
                           businessName,
                           ownerName,
                           phone,
                           password: hashedPassword,
                           email,
                           serviceCategory,
                           location: { block: locationBlock, village: locationBlock, district: "Bhojpur", state: "Bihar" },
                           isVerified: true,
                           role: 'vendor',
                           decorationTypes: decorationTypes || [],
                           eventsCovered: eventsCovered || [],
                           experienceYears: Number(experienceYears) || 0
                  });

                  invalidateVendorCaches();
                  const safeVendor = vendor.toObject();
                  delete safeVendor.password;

                  res.status(201).json({
                           success: true,
                           message: 'Vendor created and verified successfully',
                           vendor: safeVendor,
                           generatedEmail: email,
                           rawPassword: rawPassword
                  });
         } catch (error) {
                  console.error("Admin Create Vendor Error:", error);
                  res.status(500).json({ success: false, message: 'Server error', error: error.message });
         }
};

// @desc  Update vendor
// @route PUT /api/vendors/:id
const updateVendor = async (req, res) => {
         try {
                  const updatePayload = { ...req.body };

                  // Prevent privilege escalation or password overwrite via profile update
                  delete updatePayload.password;
                  delete updatePayload.role;
                  if (!req.user || req.user.role !== 'admin') {
                           delete updatePayload.isVerified;
                           delete updatePayload.isPremium;
                           delete updatePayload.isDeleted;
                  }

                  // Clean up removed Cloudinary images and keep portfolioImageAssets in sync
                  if (Array.isArray(updatePayload.portfolioImages)) {
                           const existingVendor = await Vendor.findById(req.params.id);
                           if (existingVendor) {
                                    const nextUrls = updatePayload.portfolioImages;
                                    const removedUrls = (existingVendor.portfolioImages || []).filter(
                                             (img) => !nextUrls.includes(img)
                                    );
                                    for (const url of removedUrls) {
                                             const publicId = findPublicIdForUrl(existingVendor, url);
                                             if (publicId) await deleteImageFromCloudinary(publicId);
                                    }

                                    const existingAssets = existingVendor.portfolioImageAssets || [];
                                    const incomingAssets = Array.isArray(updatePayload.portfolioImageAssets)
                                             ? updatePayload.portfolioImageAssets
                                             : [];

                                    updatePayload.portfolioImageAssets = nextUrls
                                             .map((url) => {
                                                      const match =
                                                               incomingAssets.find((a) => a.url === url) ||
                                                               existingAssets.find((a) => a.url === url);
                                                      const publicId = match?.publicId || extractPublicIdFromUrl(url);
                                                      return publicId ? { url, publicId } : null;
                                             })
                                             .filter(Boolean);
                           }
                  }

                  sanitizeVendorNumericFields(updatePayload);

                  const vendor = await Vendor.findByIdAndUpdate(req.params.id, updatePayload, {
                           new: true,
                           runValidators: true,
                  }).select('-password');
                  if (!vendor) return res.status(404).json({ message: 'Vendor not found' });
                  invalidateVendorCaches();
                  res.json(vendor);
         } catch (error) {
                  res.status(400).json({ message: 'Failed to update vendor', error: error.message });
         }
};

// @desc  Update vendor by Admin (support multi-part/gallery/description)
// @route PATCH /api/vendors/admin/:id
const updateVendorAdmin = async (req, res) => {
         try {
                  const { id } = req.params;
                  const {
                           businessName,
                           ownerName,
                           phone,
                           serviceCategory,
                           description,
                           pricingStartingAt,
                           pricingType,
                           isPremium,
                           existingGallery, // JSON string of images to keep
                           primaryVehicleName,
                           vehicleType,
                           vehicleDetails,
                           hallDetails,
                           vegPlatePrice,
                           nonVegPlatePrice,
                           vehiclePricing,
                           experience,
                           languages,
                           rituals,
                           vedShakha,
                           availability,
                           serviceArea,
                           travelCharges,
                           samagriArrangement,
                                                       feeStructure,
                            certifications,
                            yearsOfExperience,
                            teamSize,
                            servicesOffered,
                            photographyStyle,
                            equipment,
                            coverageOptions,
                            deliverables,
                            turnaroundTime,
                            secondPhotographer,
                            pricingPackages,
                            decorationTypes,
                            eventsCovered,
                            experienceYears
                    } = req.body;

                  const vendor = await Vendor.findById(id);
                  if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

                  // Handle Image Deletion on Cloudinary (only when existingGallery is explicitly sent)
                  const parsedGallery = existingGallery !== undefined ? safeJsonParse(existingGallery, null) : null;
                  const keptImages = Array.isArray(parsedGallery)
                           ? parsedGallery
                           : (Array.isArray(vendor.portfolioImages) ? vendor.portfolioImages : []);

                  if (Array.isArray(parsedGallery)) {
                           const imagesToDelete = (vendor.portfolioImages || []).filter(img => !keptImages.includes(img));
                           for (const imgUrl of imagesToDelete) {
                                    const publicId = findPublicIdForUrl(vendor, imgUrl);
                                    if (publicId) {
                                             await deleteImageFromCloudinary(publicId);
                                    }
                           }
                  }

                  // Handle New Image Uploads to Cloudinary
                  let newAssets = [];
                  if (req.files && req.files.length > 0) {
                           const uploadPromises = req.files.map(file =>
                                    uploadImageBuffer(file.buffer, { folder: 'utsavmate/vendors' })
                           );
                           newAssets = await Promise.all(uploadPromises);
                  }

                  const keptAssets = keptImages
                           .map((url) => {
                                    const publicId = findPublicIdForUrl(vendor, url);
                                    return publicId ? { url, publicId } : null;
                           })
                           .filter(Boolean);

                  const newImageUrls = newAssets.map((a) => a.secure_url);
                  const newImageAssetEntries = newAssets.map((a) => ({
                           url: a.secure_url,
                           publicId: a.public_id,
                  }));

                  // Update Fields
                  const updatedData = {
                           businessName,
                           ownerName,
                           phone,
                           serviceCategory,
                           description,
                           pricingStartingAt: Number(pricingStartingAt) || 0,
                           pricingType: pricingType || "Fixed",
                           isPremium: isPremium === 'true',
                           portfolioImages: [...keptImages, ...newImageUrls],
                           portfolioImageAssets: [...keptAssets, ...newImageAssetEntries],
                           primaryVehicleName: primaryVehicleName || "",
                           vehicleType: vehicleType || "Others",
                           vehicleDetails: safeJsonParse(vehicleDetails, vendor.vehicleDetails),
                           hallDetails: safeJsonParse(hallDetails, vendor.hallDetails),
                           vehiclePricing: safeJsonParse(vehiclePricing, vendor.vehiclePricing),
                           vegPlatePrice: Number(vegPlatePrice) || 0,
                           nonVegPlatePrice: Number(nonVegPlatePrice) || 0,
                           // Pandit Specific Fields
                           experience: Number(experience) || 0,
                           languages: safeJsonParse(languages, vendor.languages),
                           rituals: safeJsonParse(rituals, vendor.rituals),
                           vedShakha: vedShakha || "",
                           availability: availability || "",
                           serviceArea: safeJsonParse(serviceArea, vendor.serviceArea),
                           travelCharges: travelCharges || "",
                           samagriArrangement: samagriArrangement || "",
                           feeStructure: safeJsonParse(feeStructure, vendor.feeStructure),
                                                       certifications: certifications || "",
                             yearsOfExperience: Number(yearsOfExperience) || 0,
                             teamSize: teamSize || "",
                             servicesOffered: safeJsonParse(servicesOffered, vendor.servicesOffered),
                             photographyStyle: safeJsonParse(photographyStyle, vendor.photographyStyle),
                             equipment: safeJsonParse(equipment, vendor.equipment),
                             coverageOptions: safeJsonParse(coverageOptions, vendor.coverageOptions),
                             deliverables: safeJsonParse(deliverables, vendor.deliverables),
                             turnaroundTime: turnaroundTime || "",
                             secondPhotographer: secondPhotographer || "Not available",
                             pricingPackages: safeJsonParse(pricingPackages, vendor.pricingPackages),
                             // Decoration Specific Fields
                             decorationTypes: safeJsonParse(decorationTypes, vendor.decorationTypes),
                             eventsCovered: safeJsonParse(eventsCovered, vendor.eventsCovered),
                             experienceYears: Number(experienceYears) || 0
                    };

                  sanitizeVendorNumericFields(updatedData);

                  const updatedVendor = await Vendor.findByIdAndUpdate(id, updatedData, {
                           new: true,
                           runValidators: true,
                  }).select('-password');

                  invalidateVendorCaches();
                  res.json({
                           success: true,
                           message: 'Vendor profile updated successfully',
                           vendor: updatedVendor
                  });
         } catch (error) {
                  console.error('Admin Vendor Update Error:', error);
                  res.status(400).json({ message: 'Failed to update vendor', error: error.message });
         }
};

// @desc  Delete vendor
// @route DELETE /api/vendors/:id
const deleteVendor = async (req, res) => {
         try {
                  const vendor = await Vendor.findByIdAndDelete(req.params.id);
                  if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

                  // Clean up vendor images from Cloudinary
                  for (const imgUrl of vendor.portfolioImages || []) {
                           const publicId = findPublicIdForUrl(vendor, imgUrl);
                           if (publicId) {
                                    await deleteImageFromCloudinary(publicId);
                           }
                  }

                  // Cascade delete associated leads and reviews
                  await Lead.deleteMany({ vendorId: req.params.id });
                  await Review.deleteMany({ vendorId: req.params.id });
                  invalidateVendorCaches();

                  res.json({ message: 'Vendor deleted successfully' });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to delete vendor', error: error.message });
         }
};

// @desc  Soft delete vendor
// @route PATCH /api/vendors/:id/archive
const softDeleteVendor = async (req, res) => {
         try {
                  const vendor = await Vendor.findByIdAndUpdate(
                           req.params.id,
                           { isDeleted: true },
                           { new: true }
                  );
                  if (!vendor) return res.status(404).json({ message: 'Vendor not found' });
                  invalidateVendorCaches();
                  res.json({ message: 'Vendor archived successfully' });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to archive vendor', error: error.message });
         }
};

// @desc  Restore vendor
// @route PATCH /api/vendors/:id/restore
const restoreVendor = async (req, res) => {
         try {
                  const vendor = await Vendor.findByIdAndUpdate(
                           req.params.id,
                           { isDeleted: false },
                           { new: true }
                  );
                  if (!vendor) return res.status(404).json({ message: 'Vendor not found' });
                  invalidateVendorCaches();
                  res.json({ message: 'Vendor restored successfully' });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to restore vendor', error: error.message });
         }
};

module.exports = {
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
         restoreVendor
};
