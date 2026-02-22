const express = require('express');
const router = express.Router();
const { registerVendor, loginVendor, googleLogin } = require('../controllers/authController');

router.post('/signup', registerVendor);
router.post('/login', loginVendor);
router.post('/google', googleLogin);

module.exports = router;
