const express = require('express');
const router = express.Router();
const { registerVendor, loginVendor, googleLogin, changePassword, adminResetPassword } = require('../controllers/authController');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const { createRateLimiter } = require('../middleware/rateLimit');

const authLimiter = createRateLimiter({
         windowMs: 15 * 60 * 1000,
         max: 30,
         message: 'Too many authentication attempts, please try again shortly.'
});

router.post('/signup', authLimiter, registerVendor);
router.post('/login', authLimiter, loginVendor);
router.post('/google', authLimiter, googleLogin);
router.patch('/change-password', protect, changePassword);
router.patch('/admin/reset-password', protect, requireAdmin, adminResetPassword);

module.exports = router;
