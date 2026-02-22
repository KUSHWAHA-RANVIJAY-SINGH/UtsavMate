const express = require('express');
const router = express.Router();
const multer = require('multer');
const multerS3 = require('multer-s3');
const { S3Client } = require('@aws-sdk/client-s3');

// Configure AWS S3
const s3 = new S3Client({
         region: process.env.AWS_REGION,
         credentials: {
                  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
                  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
         }
});

// Configure Multer for S3
const upload = multer({
         storage: multerS3({
                  s3: s3,
                  bucket: process.env.AWS_BUCKET_NAME,
                  contentType: multerS3.AUTO_CONTENT_TYPE,
                  metadata: function (req, file, cb) {
                           cb(null, { fieldName: file.fieldname });
                  },
                  key: function (req, file, cb) {
                           const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
                           cb(null, 'vendor-uploads/' + uniqueSuffix + '-' + file.originalname);
                  }
         }),
         limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit (adjust as needed for video)
         fileFilter: (req, file, cb) => {
                  if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
                           cb(null, true);
                  } else {
                           cb(new Error('Invalid file type, only images and videos are allowed!'), false);
                  }
         }
});

// Upload Endpoint
router.post('/', upload.single('file'), (req, res) => {
         if (!req.file) {
                  return res.status(400).json({ error: 'No file uploaded' });
         }
         // Return the S3 URL
         res.json({
                  message: 'File uploaded successfully',
                  location: req.file.location, // S3 URL
                  key: req.file.key
         });
});

module.exports = router;
