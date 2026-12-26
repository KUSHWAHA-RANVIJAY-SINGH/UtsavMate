const jwt = require('jsonwebtoken');
const Vendor = require('../models/Vendor');

/**
 * Verify JWT bearer token and attach req.user ({ _id, role }).
 */
const protect = async (req, res, next) => {
         try {
                  const authHeader = req.headers.authorization || '';
                  if (!authHeader.startsWith('Bearer ')) {
                           return res.status(401).json({ message: 'Not authorized, missing token' });
                  }

                  const token = authHeader.slice(7).trim();
                  if (!token) {
                           return res.status(401).json({ message: 'Not authorized, empty token' });
                  }

                  if (!process.env.JWT_SECRET) {
                           return res.status(500).json({ message: 'Server auth configuration error' });
                  }

                  const decoded = jwt.verify(token, process.env.JWT_SECRET);

                  if (decoded.role === 'admin' && decoded.id === 'admin') {
                           req.user = { _id: 'admin', id: 'admin', role: 'admin' };
                           return next();
                  }

                  const vendor = await Vendor.findById(decoded.id).select('-password');
                  if (!vendor || vendor.isDeleted) {
                           return res.status(401).json({ message: 'Not authorized, account not found' });
                  }

                  req.user = vendor;
                  return next();
         } catch (error) {
                  return res.status(401).json({ message: 'Not authorized, invalid or expired token' });
         }
};

/**
 * Require admin role (must run after protect).
 */
const requireAdmin = (req, res, next) => {
         if (!req.user || req.user.role !== 'admin') {
                  return res.status(403).json({ message: 'Forbidden: Admin access required' });
         }
         return next();
};

/**
 * Require admin role or ownership matching getOwnerId(req).
 */
const requireSelfOrAdmin = (getOwnerId) => (req, res, next) => {
         if (!req.user) {
                  return res.status(401).json({ message: 'Not authorized' });
         }
         if (req.user.role === 'admin') {
                  return next();
         }
         const ownerId = getOwnerId(req);
         if (ownerId && String(req.user._id) === String(ownerId)) {
                  return next();
         }
         return res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
};

module.exports = { protect, requireAdmin, requireSelfOrAdmin };
