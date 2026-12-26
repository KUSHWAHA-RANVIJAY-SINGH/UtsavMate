const Vendor = require('../models/Vendor');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendWelcomeEmail } = require('../utils/emailService');

const FIREBASE_PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'functionwala-6a31a';
const FIREBASE_CERTS_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedCerts = null;
let certsExpiresAt = 0;

const getFirebasePublicCerts = async () => {
         const now = Date.now();
         if (cachedCerts && now < certsExpiresAt) {
                  return cachedCerts;
         }

         const response = await fetch(FIREBASE_CERTS_URL);
         if (!response.ok) {
                  throw new Error('Failed to fetch Firebase public certificates');
         }

         const cacheControl = response.headers.get('cache-control') || '';
         const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
         const maxAgeMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600 * 1000;

         cachedCerts = await response.json();
         certsExpiresAt = now + maxAgeMs;
         return cachedCerts;
};

const verifyFirebaseIdToken = async (idToken) => {
         const decodedComplete = jwt.decode(idToken, { complete: true });
         if (!decodedComplete || !decodedComplete.header || !decodedComplete.header.kid) {
                  throw new Error('Malformed Firebase ID token');
         }

         const certs = await getFirebasePublicCerts();
         const cert = certs[decodedComplete.header.kid];
         if (!cert) {
                  throw new Error('Unknown Firebase signing key');
         }

         const payload = jwt.verify(idToken, cert, {
                  algorithms: ['RS256'],
                  audience: FIREBASE_PROJECT_ID,
                  issuer: `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`,
         });

         if (!payload.sub || !payload.email) {
                  throw new Error('Firebase token missing subject or email');
         }

         return payload;
};

// Generate JWT Token with id and role
const generateToken = (id, role = 'vendor') => {
         if (!process.env.JWT_SECRET) {
                  throw new Error('JWT_SECRET environment variable is not configured');
         }
         return jwt.sign({ id, role }, process.env.JWT_SECRET, {
                  expiresIn: '30d',
         });
};

// @desc    Register a new vendor
// @route   POST /api/auth/signup
const registerVendor = async (req, res) => {
         try {
                  const {
                           ownerName,
                           email,
                           password,
                           whatsapp,
                           businessName,
                           category,
                           block,
                           address,
                           price,
                           pricingType,
                           primaryVehicleName,
                           vehicleType,
                           vegPlatePrice,
                           nonVegPlatePrice
                  } = req.body;

                  if (!ownerName || !email || !password || !whatsapp || !businessName || !category) {
                           return res.status(400).json({ message: 'Please provide all required fields' });
                  }

                  const vendorExists = await Vendor.findOne({ $or: [{ email: email.toLowerCase().trim() }, { phone: whatsapp }] });
                  if (vendorExists) {
                           return res.status(400).json({ message: 'Vendor with this email or phone already exists' });
                  }

                  const salt = await bcrypt.genSalt(10);
                  const hashedPassword = await bcrypt.hash(password, salt);

                  const vendor = await Vendor.create({
                           ownerName,
                           email,
                           password: hashedPassword,
                           phone: whatsapp,
                           businessName,
                           serviceCategory: category,
                           location: { block, village: address, district: 'Bhojpur' },
                           pricingStartingAt: price,
                           pricingType: pricingType || 'Fixed',
                           primaryVehicleName: primaryVehicleName || '',
                           vehicleType: vehicleType || 'Others',
                           vegPlatePrice: Number(vegPlatePrice) || 0,
                           nonVegPlatePrice: Number(nonVegPlatePrice) || 0
                  });

                  if (vendor) {
                           sendWelcomeEmail({
                                    email: vendor.email,
                                    ownerName: vendor.ownerName,
                                    businessName: vendor.businessName
                           });

                           res.status(201).json({
                                    _id: vendor.id,
                                    ownerName: vendor.ownerName,
                                    email: vendor.email,
                                    businessName: vendor.businessName,
                                    role: vendor.role,
                                    token: generateToken(vendor.id, vendor.role),
                           });
                  } else {
                           res.status(400).json({ message: 'Invalid vendor data' });
                  }
         } catch (error) {
                  console.error('Signup error:', error);
                  res.status(500).json({ message: 'Server error' });
         }
};

// @desc    Authenticate vendor or admin & get token
// @route   POST /api/auth/login
const loginVendor = async (req, res) => {
         try {
                  const { email, password } = req.body;
                  if (!email || !password) {
                           return res.status(400).json({ message: 'Email and password are required' });
                  }

                  const configuredAdminEmail = process.env.ADMIN_EMAIL;
                  const configuredAdminPassword = process.env.ADMIN_PASSWORD;
                  if (
                           configuredAdminEmail &&
                           configuredAdminPassword &&
                           email.trim().toLowerCase() === configuredAdminEmail.trim().toLowerCase() &&
                           password === configuredAdminPassword
                  ) {
                           return res.json({
                                    _id: 'admin',
                                    ownerName: 'Admin',
                                    email: configuredAdminEmail,
                                    role: 'admin',
                                    token: generateToken('admin', 'admin'),
                           });
                  }

                  const vendor = await Vendor.findOne({ email: email.trim().toLowerCase(), isDeleted: { $ne: true } });

                  if (vendor && (await bcrypt.compare(password, vendor.password))) {
                           return res.json({
                                    _id: vendor.id,
                                    ownerName: vendor.ownerName,
                                    email: vendor.email,
                                    businessName: vendor.businessName,
                                    role: vendor.role,
                                    token: generateToken(vendor.id, vendor.role),
                           });
                  }

                  return res.status(401).json({ message: 'Invalid email or password' });
         } catch (error) {
                  console.error('Login error:', error);
                  res.status(500).json({ message: 'Server error' });
         }
};

// @desc    Authenticate vendor via verified Firebase Google ID token
// @route   POST /api/auth/google
const googleLogin = async (req, res) => {
         try {
                  const { idToken } = req.body;
                  if (!idToken) {
                           return res.status(401).json({ message: 'Firebase ID token is required' });
                  }

                  const payload = await verifyFirebaseIdToken(idToken);
                  const verifiedEmail = payload.email.toLowerCase().trim();
                  const verifiedName = payload.name || req.body.ownerName || 'Vendor';

                  const vendor = await Vendor.findOne({ email: verifiedEmail, isDeleted: { $ne: true } });

                  if (vendor) {
                           return res.json({
                                    _id: vendor.id,
                                    ownerName: vendor.ownerName,
                                    email: vendor.email,
                                    businessName: vendor.businessName,
                                    role: vendor.role,
                                    token: generateToken(vendor.id, vendor.role),
                           });
                  }

                  return res.status(200).json({
                           needsSignup: true,
                           email: verifiedEmail,
                           ownerName: verifiedName
                  });
         } catch (error) {
                  console.error('Google Login error:', error);
                  res.status(401).json({ message: 'Invalid Google authentication token' });
         }
};

const changePassword = async (req, res) => {
         try {
                  const { vendorId, currentPassword, newPassword } = req.body;
                  const targetVendorId = vendorId || req.user._id;

                  if (req.user.role !== 'admin' && String(req.user._id) !== String(targetVendorId)) {
                           return res.status(403).json({ message: 'Forbidden: Cannot change password for another account' });
                  }

                  if (!currentPassword || !newPassword || newPassword.length < 6) {
                           return res.status(400).json({ message: 'Current password and a new password (min 6 chars) are required' });
                  }

                  const vendor = await Vendor.findById(targetVendorId);
                  if (!vendor) {
                           return res.status(404).json({ message: 'Vendor not found' });
                  }

                  const isMatch = await bcrypt.compare(currentPassword, vendor.password);
                  if (!isMatch) {
                           return res.status(400).json({ message: 'Incorrect current password' });
                  }

                  const salt = await bcrypt.genSalt(10);
                  vendor.password = await bcrypt.hash(newPassword, salt);
                  await vendor.save();

                  res.json({ message: 'Password updated successfully' });
         } catch (error) {
                  console.error('Change password error:', error);
                  res.status(500).json({ message: 'Server error' });
         }
};

const adminResetPassword = async (req, res) => {
         try {
                  const { vendorId, newPassword } = req.body;
                  if (!vendorId || !newPassword || newPassword.length < 6) {
                           return res.status(400).json({ message: 'vendorId and newPassword (min 6 chars) are required' });
                  }

                  const vendor = await Vendor.findById(vendorId);
                  if (!vendor) {
                           return res.status(404).json({ message: 'Vendor not found' });
                  }

                  const salt = await bcrypt.genSalt(10);
                  vendor.password = await bcrypt.hash(newPassword, salt);
                  await vendor.save();

                  res.json({ message: 'Vendor password reset successfully' });
         } catch (error) {
                  console.error('Admin reset password error:', error);
                  res.status(500).json({ message: 'Server error' });
         }
};

module.exports = { registerVendor, loginVendor, googleLogin, changePassword, adminResetPassword };
