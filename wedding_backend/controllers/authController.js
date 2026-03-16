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
                  const { ownerName, email, password, whatsapp, businessName, category, block, address, price, pricingType, primaryVehicleName, vehicleType, vegPlatePrice, nonVegPlatePrice } = req.body;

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
                           location: { block, village: address, district: "Bhojpur" },
                           pricingStartingAt: price,
                           pricingType: pricingType || "Fixed",
                           primaryVehicleName: primaryVehicleName || "",
                           vehicleType: vehicleType || "Others",
                           vegPlatePrice: Number(vegPlatePrice) || 0,
                           nonVegPlatePrice: Number(nonVegPlatePrice) || 0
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

const changePassword = async (req, res) => {
	try {
		const { vendorId, currentPassword, newPassword } = req.body;

		const vendor = await Vendor.findById(vendorId);
		if (!vendor) {
			return res.status(404).json({ message: 'Vendor not found' });
		}

		// Verify current password
		const isMatch = await bcrypt.compare(currentPassword, vendor.password);
		if (!isMatch) {
			return res.status(400).json({ message: 'Incorrect current password' });
		}

		// Hash new password
		const salt = await bcrypt.genSalt(10);
		vendor.password = await bcrypt.hash(newPassword, salt);
		await vendor.save();

		res.json({ message: 'Password updated successfully' });
	} catch (error) {
		console.error("Change password error:", error);
		res.status(500).json({ message: 'Server error', error: error.message });
	}
};

const adminResetPassword = async (req, res) => {
	try {
		const { vendorId, newPassword } = req.body;

		const vendor = await Vendor.findById(vendorId);
		if (!vendor) {
			return res.status(404).json({ message: 'Vendor not found' });
		}

		// Hash new password
		const salt = await bcrypt.genSalt(10);
		vendor.password = await bcrypt.hash(newPassword, salt);
		await vendor.save();

		res.json({ message: 'Vendor password reset successfully' });
	} catch (error) {
		console.error("Admin reset password error:", error);
		res.status(500).json({ message: 'Server error', error: error.message });
	}
};

module.exports = { registerVendor, loginVendor, googleLogin, changePassword, adminResetPassword };
