const mongoose = require('mongoose');
const Vendor = require('../models/Vendor');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!MONGO_URI) {
         console.error('Missing MONGO_URI in environment variables');
         process.exit(1);
}

async function runMigration() {
         try {
                  console.log('Connecting to MongoDB...');
                  await mongoose.connect(MONGO_URI);
                  console.log('Connected to MongoDB.');

                  console.log('Finding existing Wedding Cards & Printing vendors...');
                  const vendors = await Vendor.find({ serviceCategory: 'Wedding Cards & Printing' });

                  console.log(`Found ${vendors.length} vendors to migrate.`);

                  for (const vendor of vendors) {
                           console.log(`Migrating vendor: ${vendor.businessName} (${vendor._id})`);

                           // Default values if empty
                           if (!vendor.cardTypesOffered || vendor.cardTypesOffered.length === 0) {
                                    vendor.cardTypesOffered = ['both'];
                           } else {
                                    // Map old capitalized enums to new lowercase ones if needed
                                    vendor.cardTypesOffered = vendor.cardTypesOffered.map(t => {
                                             if (t === 'Printed') return 'printed';
                                             if (t === 'Digital') return 'digital';
                                             if (t === 'Both') return 'both';
                                             return t;
                                    });
                           }

                           // Map old additionalServices if needed
                           if (vendor.additionalServices && vendor.additionalServices.length > 0) {
                                    vendor.additionalServices = vendor.additionalServices.map(s => {
                                             if (s === 'Envelope') return 'Envelope Printing';
                                             if (s === 'Shipping') return 'Shipping Available';
                                             return s;
                                    });
                           }

                           // Clear featuresAndAmenities
                           vendor.featuresAndAmenities = new Map();

                           // Mark modified because we are modifying nested objects/maps
                           vendor.markModified('featuresAndAmenities');
                           vendor.markModified('cardTypesOffered');
                           vendor.markModified('additionalServices');

                           await vendor.save();
                           console.log(`Successfully migrated ${vendor.businessName}`);
                  }

                  console.log('Migration completed completely.');
                  process.exit(0);
         } catch (error) {
                  console.error('Migration failed:', error);
                  process.exit(1);
         }
}

runMigration();
