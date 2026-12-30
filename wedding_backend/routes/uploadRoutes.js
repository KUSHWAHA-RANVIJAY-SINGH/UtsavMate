const express = require('express');
const router = express.Router();
const multer = require('multer');
const { protect } = require('../middleware/authMiddleware');
const { createRateLimiter } = require('../middleware/rateLimit');
const { uploadImageBuffer, deleteImageFromCloudinary, extractPublicIdFromUrl } = require('../utils/cloudinary');
const Vendor = require('../models/Vendor');

const uploadLimiter = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 30 });

// Configure Multer for memory storage (streamed directly to Cloudinary)
const storage = multer.memoryStorage();
const upload = multer({
         storage,
         limits: { fileSize: 15 * 1024 * 1024 }, // 15MB image limit
         fileFilter: (req, file, cb) => {
                  if (file.mimetype && file.mimetype.startsWith('image/')) {
                           cb(null, true);
                  } else {
                           cb(new Error('Invalid file type, only images are allowed!'), false);
                  }
         },
});

// Upload image endpoint (authenticated vendors/admins)
router.post('/', protect, uploadLimiter, upload.single('file'), async (req, res) => {
         if (!req.file) {
                  return res.status(400).json({ error: 'No image file uploaded' });
         }

         try {
                  const result = await uploadImageBuffer(req.file.buffer, {
                           folder: req.body?.folder,
                  });

                  res.json({
                           message: 'Image uploaded successfully',
                           location: result.secure_url,
                           secure_url: result.secure_url,
                           public_id: result.public_id,
                           key: result.public_id,
                  });
         } catch (error) {
                  console.error('Upload Error:', error);
                  res.status(500).json({ error: 'Failed to upload image', details: error.message });
         }
});

// Delete image endpoint (authenticated admins or owning vendor)
router.delete('/', protect, async (req, res) => {
         try {
                  const { publicId, url } = req.body || {};
                  const target = publicId || url;
                  if (!target || typeof target !== 'string') {
                           return res.status(400).json({ error: 'publicId or url is required' });
                  }

                  const targetPublicId = target.startsWith('http')
                           ? extractPublicIdFromUrl(target)
                           : target;

                  if (!targetPublicId) {
                           return res.status(400).json({ error: 'Invalid Cloudinary asset identifier' });
                  }

                  if (req.user.role !== 'admin') {
                           const vendor = await Vendor.findById(req.user._id)
                                    .select('portfolioImages portfolioImageAssets')
                                    .lean();
                           if (!vendor) {
                                    return res.status(403).json({ error: 'Forbidden: Vendor account not found' });
                           }

                           const ownedByAsset = (vendor.portfolioImageAssets || []).some(
                                    (asset) => asset.publicId === targetPublicId || asset.url === target
                           );
                           const ownedByUrl = (vendor.portfolioImages || []).some(
                                    (imgUrl) => imgUrl === target || extractPublicIdFromUrl(imgUrl) === targetPublicId
                           );

                           if (!ownedByAsset && !ownedByUrl) {
                                    return res.status(403).json({ error: 'Forbidden: You can only delete your own images' });
                           }
                  }

                  const result = await deleteImageFromCloudinary(targetPublicId);
                  res.json({ message: 'Image deletion processed', result });
         } catch (error) {
                  console.error('Delete Image Error:', error);
                  res.status(500).json({ error: 'Failed to delete image', details: error.message });
         }
});

module.exports = router;
