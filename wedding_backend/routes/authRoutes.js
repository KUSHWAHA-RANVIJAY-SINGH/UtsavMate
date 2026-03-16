const express = require('express');
const router = express.Router();
const { registerVendor, loginVendor, googleLogin, changePassword, adminResetPassword } = require('../controllers/authController');

router.post('/signup', registerVendor);
router.post('/login', loginVendor);
router.post('/google', googleLogin);
router.patch('/change-password', changePassword);
router.patch('/admin/reset-password', adminResetPassword);

module.exports = router;
