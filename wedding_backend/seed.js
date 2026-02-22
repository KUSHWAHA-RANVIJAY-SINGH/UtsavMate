const mongoose = require('mongoose');
require('dotenv').config();

async function seedVerifiedVendor() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB');
    
    const vendorSchema = new mongoose.Schema({
        businessName: String,
        isVerified: Boolean,
        reviews: Array
    }, { strict: false }); 
    const Vendor = mongoose.model('Vendor', vendorSchema, 'vendors');

    let vendor = await Vendor.findOne({ businessName: 'kushwaha dj' });
    if (!vendor) {
        vendor = await Vendor.findOne();
    }
    
    if (vendor) {
      vendor.isVerified = true;
      vendor.reviews = [
        {
          authorName: 'Ramesh Singh',
          rating: 5,
          comment: 'Bohot badhiya service thi! Time par aaye the aur kaam ek number tha.',
          createdAt: new Date()
        },
        {
           authorName: 'Sneha Verma',
           rating: 4,
           comment: 'Good experience overall. Highly recommended for weddings in Ara.',
           createdAt: new Date()
        }
      ];
      await vendor.save();
      console.log('Successfully updated vendor: ' + vendor.businessName);
    } else {
      console.log('No vendor found to update.');
    }
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

seedVerifiedVendor();
