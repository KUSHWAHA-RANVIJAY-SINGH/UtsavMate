const mongoose = require('mongoose');
const Vendor = require('../models/Vendor');
const Lead = require('../models/Lead');
const Review = require('../models/Review');
const bcrypt = require('bcryptjs');
const { S3Client, PutObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const sharp = require('sharp');
const path = require('path');

// Simple In-Memory Cache for Public Routes
let cachedFilters = null;
let filtersCacheTime = 0;
let cachedCategoryCounts = null;
let categoryCountsCacheTime = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

// Configure AWS S3
const s3 = new S3Client({
         region: process.env.AWS_REGION,
         credentials: {
                  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
                  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
         }
});

// Helper to upload to S3 (reusing logic from uploadRoutes.js)
const uploadToS3 = async (file) => {
         const isImage = file.mimetype.startsWith('image/');
         let fileBuffer = file.buffer;
         let mimetype = file.mimetype;
         let ext = path.extname(file.originalname) || '';

         if (isImage && mimetype !== 'image/gif') {
                  fileBuffer = await sharp(file.buffer)
                           .resize({ width: 1920, height: 1080, fit: 'inside', withoutEnlargement: true })
                           .webp({ quality: 80 })
                           .toBuffer();
                  mimetype = 'image/webp';
                  ext = '.webp';
         }

         const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
         const baseName = path.basename(file.originalname, path.extname(file.originalname));
         const fileKey = 'vendor-uploads/' + uniqueSuffix + '-' + baseName + ext;

         const uploadParams = {
                  Bucket: process.env.AWS_BUCKET_NAME,
                  Key: fileKey,
                  Body: fileBuffer,
                  ContentType: mimetype,
         };

         await s3.send(new PutObjectCommand(uploadParams));
         return `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileKey}`;
};

// Helper to delete from S3
const deleteFromS3 = async (url) => {
         try {
                  if (!url) return;
                  const urlParts = url.split('.com/');
                  if (urlParts.length < 2) return;
                  const key = urlParts[1];

                  const deleteParams = {
                           Bucket: process.env.AWS_BUCKET_NAME,
                           Key: key,
                  };

                  await s3.send(new DeleteObjectCommand(deleteParams));
         } catch (error) {
                  console.error('S3 Delete Error:', error);
         }
};

// @desc  Get all vendors (with optional filters)
// @route GET /api/vendors
const getAllVendors = async (req, res) => {
         try {
                  const { serviceCategory, block, category, location, isPremium, search, isDeleted, page = 1, limit = 12 } = req.query;

                  const filter = {};
                  if (isDeleted === 'true') {
                           filter.isDeleted = true;
                  } else {
                           filter.isDeleted = { $ne: true };
                  }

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
                  const safeLimit = Math.min(Number(limit), 50); // Strict limit to prevent RAM issues

                  const [vendors, total] = await Promise.all([
                           Vendor.find(filter).sort({ isPremium: -1, createdAt: -1 }).skip(skip).limit(safeLimit),
                           Vendor.countDocuments(filter),
                  ]);

                  res.json({ vendors, total, page: Number(page), pages: Math.ceil(total / safeLimit) });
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
                           Vendor.distinct('serviceCategory', { isVerified: true, isDeleted: { $ne: true } }),
                           Vendor.distinct('location.block', { isVerified: true, isDeleted: { $ne: true } })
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
                  const now = Date.now();
                  if (cachedCategoryCounts && (now - categoryCountsCacheTime < CACHE_DURATION)) {
                           return res.json(cachedCategoryCounts);
                  }

                  const counts = await Vendor.aggregate([
                           { $match: { isDeleted: { $ne: true } } },
                           { $group: { _id: "$serviceCategory", count: { $sum: 1 } } }
                  ]);

                  const result = {};
                  counts.forEach(c => {
                           if (c._id) {
                                    result[c._id] = c.count;
                           }
                  });

                  cachedCategoryCounts = result;
                  categoryCountsCacheTime = now;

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
                  let query = { isDeleted: { $ne: true } };

                  // Check if the id is a valid MongoDB ObjectId
                  if (mongoose.Types.ObjectId.isValid(id)) {
                           query._id = id;
                  } else {
                           query.slug = id;
                  }

                  const vendor = await Vendor.findOne(query);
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

                  res.status(201).json({
                           success: true,
                           message: 'Vendor created and verified successfully',
                           vendor,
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

                  // Handle Image Deletion
                  const keptImages = existingGallery ? JSON.parse(existingGallery) : [];
                  const imagesToDelete = vendor.portfolioImages.filter(img => !keptImages.includes(img));

                  for (const imgUrl of imagesToDelete) {
                           await deleteFromS3(imgUrl);
                  }

                  // Handle New Image Uploads
                  let newImageUrls = [];
                  if (req.files && req.files.length > 0) {
                           const uploadPromises = req.files.map(file => uploadToS3(file));
                           newImageUrls = await Promise.all(uploadPromises);
                  }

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
                           primaryVehicleName: primaryVehicleName || "",
                           vehicleType: vehicleType || "Others",
                           vehicleDetails: typeof vehicleDetails === 'string' ? JSON.parse(vehicleDetails) : vehicleDetails,
                           hallDetails: typeof hallDetails === 'string' ? JSON.parse(hallDetails) : hallDetails,
                           vehiclePricing: typeof vehiclePricing === 'string' ? JSON.parse(vehiclePricing) : vehiclePricing,
                           vegPlatePrice: Number(vegPlatePrice) || 0,
                           nonVegPlatePrice: Number(nonVegPlatePrice) || 0,
                           // Pandit Specific Fields
                           experience: Number(experience) || 0,
                           languages: typeof languages === 'string' ? JSON.parse(languages) : languages,
                           rituals: typeof rituals === 'string' ? JSON.parse(rituals) : rituals,
                           vedShakha: vedShakha || "",
                           availability: availability || "",
                           serviceArea: typeof serviceArea === 'string' ? JSON.parse(serviceArea) : serviceArea,
                           travelCharges: travelCharges || "",
                           samagriArrangement: samagriArrangement || "",
                           feeStructure: typeof feeStructure === 'string' ? JSON.parse(feeStructure) : feeStructure,
                                                       certifications: certifications || "",
                             yearsOfExperience: Number(yearsOfExperience) || 0,
                             teamSize: teamSize || "",
                             servicesOffered: typeof servicesOffered === 'string' ? JSON.parse(servicesOffered) : servicesOffered,
                             photographyStyle: typeof photographyStyle === 'string' ? JSON.parse(photographyStyle) : photographyStyle,
                             equipment: typeof equipment === 'string' ? JSON.parse(equipment) : equipment,
                             coverageOptions: typeof coverageOptions === 'string' ? JSON.parse(coverageOptions) : coverageOptions,
                             deliverables: typeof deliverables === 'string' ? JSON.parse(deliverables) : deliverables,
                             turnaroundTime: turnaroundTime || "",
                             secondPhotographer: secondPhotographer || "Not available",
                             pricingPackages: typeof pricingPackages === 'string' ? JSON.parse(pricingPackages) : pricingPackages,
                             // Decoration Specific Fields
                             decorationTypes: typeof decorationTypes === 'string' ? JSON.parse(decorationTypes) : decorationTypes,
                             eventsCovered: typeof eventsCovered === 'string' ? JSON.parse(eventsCovered) : eventsCovered,
                             experienceYears: Number(experienceYears) || 0
                    };

                  const updatedVendor = await Vendor.findByIdAndUpdate(id, updatedData, {
                           new: true,
                           runValidators: true,
                  });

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

                  // Cascade delete associated leads and reviews
                  await Lead.deleteMany({ vendorId: req.params.id });
                  await Review.deleteMany({ vendorId: req.params.id });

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
