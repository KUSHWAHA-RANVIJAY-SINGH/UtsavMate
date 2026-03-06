const mongoose = require('mongoose');
require('dotenv').config();
const Vendor = require('./models/Vendor');

const MONGO_URI = process.env.MONGO_URI;

async function migrate() {
         console.log('Starting safe slug migration...');
         try {
                  await mongoose.connect(MONGO_URI);
                  console.log('Connected to MongoDB');

                  const vendors = await Vendor.find({
                           $or: [
                                    { slug: { $exists: false } },
                                    { slug: "" },
                                    { slug: null }
                           ]
                  });

                  console.log(`Found ${vendors.length} vendors needing slugs`);

                  for (const vendor of vendors) {
                           // Trigger slug generation logic in pre-save hook
                           vendor.markModified('businessName');
                           // Save without validation to avoid enum errors with legacy data
                           await vendor.save({ validateBeforeSave: false });
                           console.log(`✅ Success: ${vendor.businessName} -> ${vendor.slug}`);
                  }

                  console.log('✨ Migration completed successfully');
                  process.exit(0);
         } catch (error) {
                  console.error('❌ Migration failed:', error);
                  process.exit(1);
         }
}

migrate();
