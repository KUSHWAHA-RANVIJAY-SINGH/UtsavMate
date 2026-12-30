import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Load CommonJS Vendor model
// eslint-disable-next-line @typescript-eslint/no-require-imports
const Vendor = require('../models/Vendor');

interface VendorImageAsset {
         secure_url: string;
         public_id: string;
}

interface ReadyVendorInput {
         name: string;
         category: string;
         area: string;
         address: string;
         phone: string;
         rating: number;
         reviewCount: number;
         googleMapsUrl: string;
         placeholderImage?: string;
         images?: VendorImageAsset[];
         needsPhotos?: boolean;
}

const VALID_CATEGORIES = new Set<string>(Vendor.SERVICE_CATEGORIES || []);

function buildDefaultDescription(item: ReadyVendorInput): string {
         return `${item.name} provides trusted ${item.category} services in ${item.area}, Bhojpur, Bihar. Contact directly via UtsavMate for wedding availability, packages, and custom quotes.`;
}

function parseFlags() {
         const args = process.argv.slice(2);
         const isLive = args.includes('--live') || args.includes('--no-dry-run');
         const fileArg = args.find((a) => a.startsWith('--file='))?.split('=')[1];
         return {
                  dryRun: !isLive,
                  inputPath: fileArg
                           ? path.resolve(process.cwd(), fileArg)
                           : path.resolve(__dirname, '../../data/vendors_ready.json'),
         };
}

export function normalizeBusinessName(name: string): string {
         return (name || '')
                  .toLowerCase()
                  .replace(/[^a-z0-9]/g, '');
}

async function main() {
         const { dryRun, inputPath } = parseFlags();

         if (!fs.existsSync(inputPath)) {
                  console.error(`❌ Input file not found: ${inputPath}`);
                  console.error('   Run "npm run scrape:vendors" first to generate data/vendors_ready.json.');
                  process.exit(1);
         }

         if (!process.env.MONGO_URI) {
                  console.error('❌ MONGO_URI is not set in wedding_backend/.env');
                  process.exit(1);
         }

         const records: ReadyVendorInput[] = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
         console.log(`📦 Loaded ${records.length} vendor records from ${inputPath}`);
         console.log(`🛡️  Mode: ${dryRun ? 'DRY RUN (no database writes)' : 'LIVE INSERT (writing to MongoDB)'}`);

         await mongoose.connect(process.env.MONGO_URI);
         console.log('✅ Connected to MongoDB');

         let wouldInsert = 0;
         let inserted = 0;
         let skippedDuplicate = 0;
         let skippedInvalid = 0;

         const existingVendors = await Vendor.find({}).select('_id businessName phone').lean();
         const dbPhoneMap = new Map<string, string>();
         const dbNameMap = new Map<string, string>();
         for (const v of existingVendors) {
                  if (v.phone) dbPhoneMap.set(String(v.phone).trim(), v.businessName || '');
                  const normName = normalizeBusinessName(v.businessName || '');
                  if (normName) dbNameMap.set(normName, v.businessName || '');
         }
         console.log(`🔎 Loaded ${existingVendors.length} existing vendor(s) from MongoDB for phone & name deduplication`);

         const seenPhonesInFile = new Set<string>();
         const seenNamesInFile = new Set<string>();

         try {
                  for (const item of records) {
                           if (!item.name || !item.phone || !VALID_CATEGORIES.has(item.category)) {
                                    console.warn(`⚠️  Skipping invalid record: ${item.name || 'Unnamed'} (${item.category})`);
                                    skippedInvalid++;
                                    continue;
                           }

                           const normName = normalizeBusinessName(item.name);
                           if (seenPhonesInFile.has(item.phone) || (normName && seenNamesInFile.has(normName))) {
                                    console.log(`⏭️  Duplicate in file skipped: ${item.name} (${item.phone})`);
                                    skippedDuplicate++;
                                    continue;
                           }
                           seenPhonesInFile.add(item.phone);
                           if (normName) seenNamesInFile.add(normName);

                           // Check existing DB records by phone AND normalized business name before inserting
                           const matchedByPhone = dbPhoneMap.get(item.phone);
                           if (matchedByPhone !== undefined) {
                                    console.log(`⏭️  Duplicate phone skipped: ${item.name} (${item.phone}) -> matches "${matchedByPhone}"`);
                                    skippedDuplicate++;
                                    continue;
                           }
                           const matchedByName = normName ? dbNameMap.get(normName) : undefined;
                           if (matchedByName !== undefined) {
                                    console.log(`⏭️  Duplicate name skipped: ${item.name} (${item.phone}) -> matches "${matchedByName}"`);
                                    skippedDuplicate++;
                                    continue;
                           }

                           if (dryRun) {
                                    const imgCount = item.images?.length || 0;
                                    console.log(`🧪 [DRY RUN] Would insert: ${item.name} | ${item.category} | ${item.phone} | ★${item.rating} (${item.reviewCount}) | Images: ${imgCount}`);
                                    wouldInsert++;
                                    continue;
                           }

                           const randomPassword = crypto.randomBytes(16).toString('hex');
                           const salt = await bcrypt.genSalt(10);
                           const hashedPassword = await bcrypt.hash(randomPassword, salt);

                           const hasRealImages = Array.isArray(item.images) && item.images.length > 0;
                           const portfolioImages = hasRealImages
                                    ? item.images!.map((img) => img.secure_url)
                                    : [item.placeholderImage || '/images/vendor-placeholder.svg'];
                           const portfolioImageAssets = hasRealImages
                                    ? item.images!.map((img) => ({ url: img.secure_url, publicId: img.public_id }))
                                    : [];

                           const vendorDoc = new Vendor({
                                    businessName: item.name.trim(),
                                    ownerName: `${item.name.trim()} Team`,
                                    phone: item.phone,
                                    password: hashedPassword,
                                    email: `${item.phone}@utsavmate.in`,
                                    serviceCategory: item.category,
                                    location: {
                                             village: item.area || 'Ara',
                                             block: item.area || 'Ara',
                                             district: 'Bhojpur',
                                             state: 'Bihar',
                                    },
                                    address: item.address || `${item.area || 'Ara'}, Bhojpur, Bihar`,
                                    description: buildDefaultDescription(item),
                                    portfolioImages,
                                    portfolioImageAssets,
                                    isVerified: false,
                                    isPremium: false,
                                    rating: Number(item.rating) || 0,
                                    reviewCount: Number(item.reviewCount) || 0,
                                    pricingStartingAt: 0,
                                    role: 'vendor',
                                    needsPhotos: !hasRealImages,
                                    source: 'bulk_import',
                                    isClaimed: false,
                                    googleMapsUrl: item.googleMapsUrl || '',
                           });

                           await vendorDoc.save();
                           console.log(`✅ Inserted: ${vendorDoc.businessName} (${vendorDoc.slug})`);
                           inserted++;
                  }

                  console.log('\n📊 Bulk Import Summary:');
                  console.log(`   Total records in file : ${records.length}`);
                  console.log(`   Skipped (invalid)     : ${skippedInvalid}`);
                  console.log(`   Skipped (duplicates)  : ${skippedDuplicate}`);
                  if (dryRun) {
                           console.log(`   🧪 Would insert       : ${wouldInsert}`);
                           console.log('\nRun with "--live" to perform actual MongoDB insertion.');
                  } else {
                           console.log(`   ✅ Inserted           : ${inserted}`);
                  }
         } finally {
                  await mongoose.disconnect();
         }
}

main().catch((err) => {
         console.error('❌ Import failed:', err.message);
         process.exit(1);
});
