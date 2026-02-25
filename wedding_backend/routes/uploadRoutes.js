const express = require('express');
const router = express.Router();
const multer = require('multer');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const sharp = require('sharp');
const path = require('path');

// Configure AWS S3
const s3 = new S3Client({
         region: process.env.AWS_REGION,
         credentials: {
                  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
                  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
         }
});

// Configure Multer for memory storage (so we can process with sharp)
const storage = multer.memoryStorage();
const upload = multer({
         storage: storage,
         limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
         fileFilter: (req, file, cb) => {
                  if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
                           cb(null, true);
                  } else {
                           cb(new Error('Invalid file type, only images and videos are allowed!'), false);
                  }
         }
});

// Upload Endpoint
router.post('/', upload.single('file'), async (req, res) => {
         if (!req.file) {
                  return res.status(400).json({ error: 'No file uploaded' });
         }

         try {
                  const isImage = req.file.mimetype.startsWith('image/');
                  let fileBuffer = req.file.buffer;
                  let mimetype = req.file.mimetype;
                  let ext = path.extname(req.file.originalname) || '';

                  // Image Compression Logic
                  if (isImage) {
                           // We skip compression for GIFs to preserve animation
                           if (mimetype !== 'image/gif') {
                                    // Compress and resize images to max 1920x1080, convert to WebP for best size/quality ratio
                                    fileBuffer = await sharp(req.file.buffer)
                                             .resize({
                                                      width: 1920,
                                                      height: 1080,
                                                      fit: 'inside', // Maintain aspect ratio, don't upscale if smaller
                                                      withoutEnlargement: true
                                             })
                                             .webp({ quality: 80 }) // 80% WebP gives excellent quality at ~10-20% of original size
                                             .toBuffer();

                                    mimetype = 'image/webp';
                                    ext = '.webp';
                           }
                  }

                  // Generate unique key
                  const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
                  const baseName = path.basename(req.file.originalname, path.extname(req.file.originalname));
                  const fileKey = 'vendor-uploads/' + uniqueSuffix + '-' + baseName + ext;

                  // Upload to S3
                  const uploadParams = {
                           Bucket: process.env.AWS_BUCKET_NAME,
                           Key: fileKey,
                           Body: fileBuffer,
                           ContentType: mimetype,
                  };

                  await s3.send(new PutObjectCommand(uploadParams));

                  // Construct public URL
                  const publicUrl = `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileKey}`;

                  res.json({
                           message: 'File uploaded successfully',
                           location: publicUrl,
                           key: fileKey
                  });

         } catch (error) {
                  console.error('Upload Error:', error);
                  res.status(500).json({ error: 'Failed to process and upload file', details: error.message });
         }
});

module.exports = router;
