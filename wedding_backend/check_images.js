const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/wedding_platform').then(async () => {
    const Vendor = require('./models/Vendor');
    const vendors = await Vendor.find({}, 'businessName portfolioImages');
    console.log(JSON.stringify(vendors, null, 2));
    process.exit(0);
});
