const cloudinary = require('cloudinary').v2;

const ALLOWED_FOLDERS = new Set(['utsavmate/vendors', 'utsavmate/banners']);

cloudinary.config({
         cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'dtjycgfh4',
         api_key: process.env.CLOUDINARY_API_KEY || '942137823685865',
         api_secret: process.env.CLOUDINARY_API_SECRET,
         secure: true,
});

/**
 * Resolve a safe Cloudinary folder name (defaults to 'utsavmate/vendors').
 */
const resolveFolder = (folder) => {
         if (!folder || typeof folder !== 'string') return 'utsavmate/vendors';
         const normalized = folder.trim().replace(/^\/+|\/+$/g, '');
         if (ALLOWED_FOLDERS.has(normalized) || /^utsavmate\/vendors\/[a-z0-9-]+$/i.test(normalized)) {
                  return normalized;
         }
         return 'utsavmate/vendors';
};

/**
 * Extract Cloudinary public_id from a Cloudinary delivery URL when publicId wasn't stored.
 */
const extractPublicIdFromUrl = (url) => {
         if (!url || typeof url !== 'string') return null;
         if (!url.includes('res.cloudinary.com')) return null;

         try {
                  const parsed = new URL(url);
                  // Match /image/upload/(optional transforms/)(optional v1234/)<public_id>.<ext>
                  const uploadMarker = '/upload/';
                  const idx = parsed.pathname.indexOf(uploadMarker);
                  if (idx === -1) return null;

                  let remainder = parsed.pathname.slice(idx + uploadMarker.length);
                  // Strip optional transformation segment(s) before version or folder
                  const segments = remainder.split('/').filter(Boolean);
                  const versionIdx = segments.findIndex((seg) => /^v\d+$/.test(seg));
                  const publicSegments = versionIdx !== -1 ? segments.slice(versionIdx + 1) : segments;
                  if (publicSegments.length === 0) return null;

                  const joined = publicSegments.join('/');
                  return joined.replace(/\.[^/.]+$/, '');
         } catch {
                  return null;
         }
};

/**
 * Upload an image buffer to Cloudinary using upload_stream with automatic optimization.
 * @param {Buffer} buffer
 * @param {{ folder?: string, publicId?: string }} options
 * @returns {Promise<{ secure_url: string, public_id: string, width?: number, height?: number, format?: string }>}
 */
const uploadImageBuffer = (buffer, options = {}) => {
         if (!process.env.CLOUDINARY_API_SECRET) {
                  return Promise.reject(new Error('CLOUDINARY_API_SECRET is not configured in environment'));
         }

         const folder = resolveFolder(options.folder);

         return new Promise((resolve, reject) => {
                  const stream = cloudinary.uploader.upload_stream(
                           {
                                    folder,
                                    resource_type: 'image',
                                    fetch_format: 'auto',
                                    quality: 'auto',
                                    transformation: [{ width: 1920, height: 1080, crop: 'limit' }],
                                    ...(options.publicId ? { public_id: options.publicId } : {}),
                           },
                           (error, result) => {
                                    if (error) return reject(error);
                                    const optimizedUrl = cloudinary.url(result.public_id, {
                                             resource_type: 'image',
                                             fetch_format: 'auto',
                                             quality: 'auto',
                                             secure: true,
                                    });
                                    resolve({
                                             secure_url: optimizedUrl || result.secure_url,
                                             public_id: result.public_id,
                                             width: result.width,
                                             height: result.height,
                                             format: result.format,
                                    });
                           }
                  );

                  stream.end(buffer);
         });
};

/**
 * Delete an image from Cloudinary by public_id (or fallback URL).
 */
const deleteImageFromCloudinary = async (publicIdOrUrl) => {
         try {
                  if (!publicIdOrUrl || !process.env.CLOUDINARY_API_SECRET) return null;

                  const publicId = publicIdOrUrl.startsWith('http')
                           ? extractPublicIdFromUrl(publicIdOrUrl)
                           : publicIdOrUrl;

                  if (!publicId) return null;

                  return await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
         } catch (error) {
                  console.error('Cloudinary Delete Error:', error.message);
                  return null;
         }
};

module.exports = {
         cloudinary,
         uploadImageBuffer,
         deleteImageFromCloudinary,
         extractPublicIdFromUrl,
         resolveFolder,
};
