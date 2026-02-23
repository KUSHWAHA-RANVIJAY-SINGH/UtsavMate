const Vendor = require('../models/Vendor');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendWelcomeEmail } = require('../utils/emailService');

// Generate JWT Token
const generateToken = (id) => {
         return jwt.sign({ id }, process.env.JWT_SECRET, {
                  expiresIn: '30d',
         });
};

// @desc    Register a new vendor
// @route   POST /api/auth/signup
const registerVendor = async (req, res) => {
         try {
                  const { ownerName, email, password, whatsapp, businessName, category, block, address, price } = req.body;

                  // Check if vendor already exists
                  const vendorExists = await Vendor.findOne({ $or: [{ email }, { phone: whatsapp }] });
                  if (vendorExists) {
                           return res.status(400).json({ message: 'Vendor with this email or phone already exists' });
                  }

                  // Hash password
                  const salt = await bcrypt.genSalt(10);
                  const hashedPassword = await bcrypt.hash(password, salt);

                  // Create vendor
                  const vendor = await Vendor.create({
                           ownerName,
                           email,
                           password: hashedPassword,
                           phone: whatsapp,
                           businessName,
                           serviceCategory: category,
                           location: { block, address }, // Assuming address is part of location or separate field. Schema has location object.
                           // Adjusting to match schema:
                           // location: { block: block, village: address } // Or add address to schema? Schema has district, block, village. 
                           // address in form implies full address. Let's map it to description or add address field? 
                           // For now, let's map address to 'village' or just store it.
                           // Schema has 'location' object. Let's just use block.
                           // 'address' from form is likely full address. Schema doesn't have full address field. 
                           // Let's add 'address' to schema or map it.
                           // Let's assume 'village' stores local address for now.
                           location: { block, village: address },
                           pricingStartingAt: price,
                  });

                  if (vendor) {
                           // Send welcome email asynchronously without blocking signup response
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
                                    token: generateToken(vendor.id),
                           });
                  } else {
                           res.status(400).json({ message: 'Invalid vendor data' });
                  }
         } catch (error) {
                  console.error("Signup error:", error);
                  res.status(500).json({ message: 'Server error', error: error.message });
         }
};

// @desc    Authenticate vendor & get token
// @route   POST /api/auth/login
const loginVendor = async (req, res) => {
         try {
                  const { email, password } = req.body;

                  // Check for admin login (Hardcoded for now as per AuthContext logic, or use DB if admin exists)
                  if (email === 'admin@ranvijay.in' && password === 'RANvijay@123') { // TODO: Real admin auth
                           return res.json({
                                    _id: 'admin',
                                    ownerName: 'Admin',
                                    email: email,
                                    role: 'admin',
                                    token: 'admin-token',
                           });
                  }

                  const vendor = await Vendor.findOne({ email });

                  if (vendor && (await bcrypt.compare(password, vendor.password))) {
                           res.json({
                                    _id: vendor.id,
                                    ownerName: vendor.ownerName,
                                    email: vendor.email,
                                    businessName: vendor.businessName,
                                    role: vendor.role,
                                    token: generateToken(vendor.id),
                           });
                  } else {
                           res.status(401).json({ message: 'Invalid email or password' });
                  }
         } catch (error) {
                  console.error("Login error:", error);
                  res.status(500).json({ message: 'Server error', error: error.message });
         }
};

// @desc    Authenticate vendor via Google
// @route   POST /api/auth/google
const googleLogin = async (req, res) => {
         try {
                  const { email, ownerName } = req.body;

                  // 1. Check if the vendor already exists by email
                  const vendor = await Vendor.findOne({ email });

                  if (vendor) {
                           // Vendor exists: Log them in and return token
                           return res.json({
                                    _id: vendor.id,
                                    ownerName: vendor.ownerName,
                                    email: vendor.email,
                                    businessName: vendor.businessName,
                                    role: vendor.role,
                                    token: generateToken(vendor.id),
                           });
                  } else {
                           // Vendor DOES NOT exist: They need to complete the signup form
                           // We return a special flag so the frontend knows to redirect to /signup
                           return res.status(200).json({
                                    needsSignup: true,
                                    email,
                                    ownerName
                           });
                  }
         } catch (error) {
                  console.error("Google Login error:", error);
                  res.status(500).json({ message: 'Server error', error: error.message });
         }
};

module.exports = { registerVendor, loginVendor, googleLogin };
