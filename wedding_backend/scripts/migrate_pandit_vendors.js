require('dotenv').config();
const mongoose = require('mongoose');
const Vendor = require('../models/Vendor');

async function migratePanditVendors() {
         try {
                  console.log('Connecting to database...');
                  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/utsav_mate', {
                           useNewUrlParser: true,
                           useUnifiedTopology: true
                  });
                  console.log('Connected to MongoDB.');

                  const panditVendors = await Vendor.find({ serviceCategory: 'Pandit & Ritual Services' });
                  console.log(`Found ${panditVendors.length} Pandit & Ritual Services vendors to migrate.`);

                  for (const vendor of panditVendors) {
                           console.log(`Migrating vendor: ${vendor.businessName} (${vendor._id})`);

                           vendor.featuresAndAmenities = {};

                           if (!vendor.experience) vendor.experience = 5;
                           if (!vendor.languages || vendor.languages.length === 0) vendor.languages = ['Hindi', 'Sanskrit'];
                           if (!vendor.rituals || vendor.rituals.length === 0) vendor.rituals = ['Wedding Puja (Vivah)', 'Griha Pravesh (House Warming)', 'Satyanarayan Katha'];
                           if (!vendor.vedShakha) vendor.vedShakha = 'None';
                           if (!vendor.availability) vendor.availability = 'Flexible';
                           if (!vendor.serviceArea || vendor.serviceArea.length === 0) vendor.serviceArea = ['Ara City'];
                           if (!vendor.samagriArrangement) vendor.samagriArrangement = 'Family needs to arrange';
                           if (!vendor.feeStructure) {
                                    vendor.feeStructure = {
                                             startingPrice: vendor.pricingStartingAt || 1100,
                                             weddingPujaRange: '',
                                             grihaPraveshRange: '',
                                             otherRituals: ''
                                    };
                           }

                           if (!vendor.feeStructure.startingPrice && vendor.pricingStartingAt) {
                                    vendor.feeStructure.startingPrice = vendor.pricingStartingAt;
                           } else if (vendor.feeStructure.startingPrice && !vendor.pricingStartingAt) {
                                    vendor.pricingStartingAt = vendor.feeStructure.startingPrice;
                           }

                           await vendor.save();
                           console.log(`Successfully migrated ${vendor.businessName}`);
                  }

                  console.log('Migration completed successfully.');
         } catch (error) {
                  console.error('Migration failed:', error);
         } finally {
                  await mongoose.disconnect();
                  console.log('Disconnected from database.');
         }
}

migratePanditVendors();
