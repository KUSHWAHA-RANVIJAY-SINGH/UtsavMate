const express = require('express');
const { createCardRequest } = require('../controllers/cardRequestController');

const router = express.Router();

router.post('/', createCardRequest);

module.exports = router;
