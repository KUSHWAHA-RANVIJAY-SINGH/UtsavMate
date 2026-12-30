import path from 'path';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

// eslint-disable-next-line @typescript-eslint/no-require-imports
const Vendor = require('../models/Vendor');

interface VendorDoc {
         _id: mongoose.Types.ObjectId;
         businessName?: string;
         serviceCategory?: string;
         location?: {
                  village?: string;
                  block?: string;
                  district?: string;
                  state?: string;
         };
         address?: string;
         description?: string;
         portfolioImages?: string[];
         portfolioImageAssets?: Array<{ url: string; publicId: string }>;
         needsPhotos?: boolean;
         isActive?: boolean;
         isDeleted?: boolean;
         phone?: string;
         createdAt?: Date;
}

const DEAD_S3_REGEX = /amazonaws\.com/i;

function normalizeBusinessName(name?: string): string {
         return (name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function normalizePollutedBlock(rawBlock?: string): string | null {
         const block = (rawBlock || '').trim();
         if (!block) return null;

         if (/^ara\s+sadar$/i.test(block)) return 'Ara';
         if (/mp\s+bagh.*ara.*802301/i.test(block)) return 'Ara';
         if (/daulatpur.*chatarsainpur.*802313/i.test(block)) return 'Ara';

         // Generic fallback for full address accidentally placed inside location.block
         if (block.includes(',') && /\b(ara|arrah|8023\d{2})\b/i.test(block)) {
                  return 'Ara';
         }
         return null;
}

function hasRealImage(urls: string[]): boolean {
         return urls.some(
                  (u) => typeof u === 'string' && /^https?:\/\//i.test(u.trim()) && !DEAD_S3_REGEX.test(u)
         );
}

async function main() {
         const isLive = process.argv.includes('--live');
         const dryRun = !isLive;

         if (!process.env.MONGO_URI) {
                  console.error('❌ MONGO_URI is not set in wedding_backend/.env');
                  process.exit(1);
         }

         console.log(`🛡️  Mode: ${dryRun ? 'DRY RUN (no database writes)' : 'LIVE UPDATE (writing to MongoDB)'}`);
         await mongoose.connect(process.env.MONGO_URI);
         console.log('✅ Connected to MongoDB\n');

         try {
                  const activeVendors = (await Vendor.find({ isDeleted: { $ne: true } })
                           .sort({ createdAt: 1 })
                           .lean()) as VendorDoc[];

                  console.log(`📦 Inspecting ${activeVendors.length} non-deleted vendor document(s)...\n`);

                  const plannedUpdates: Array<{
                           id: mongoose.Types.ObjectId;
                           businessName: string;
                           reasons: string[];
                           $set: Record<string, unknown>;
                  }> = [];

                  // 1. Polluted location.block normalization + 2. Dead S3 URL stripping
                  for (const vendor of activeVendors) {
                           const $set: Record<string, unknown> = {};
                           const reasons: string[] = [];

                           const oldBlock = vendor.location?.block || '';
                           const normalizedBlock = normalizePollutedBlock(oldBlock);
                           if (normalizedBlock && normalizedBlock !== oldBlock) {
                                    $set['location.block'] = normalizedBlock;
                                    reasons.push(`location.block: "${oldBlock}" -> "${normalizedBlock}"`);

                                    if (!vendor.address && oldBlock.includes(',')) {
                                             $set.address = oldBlock;
                                             reasons.push(`address: preserved "${oldBlock}"`);
                                    }
                           }

                           const origImages = Array.isArray(vendor.portfolioImages) ? vendor.portfolioImages : [];
                           const deadUrls = origImages.filter((u) => typeof u === 'string' && DEAD_S3_REGEX.test(u));
                           if (deadUrls.length > 0) {
                                    const cleanedImages = origImages.filter((u) => typeof u === 'string' && !DEAD_S3_REGEX.test(u));
                                    $set.portfolioImages = cleanedImages;
                                    reasons.push(`portfolioImages: removed ${deadUrls.length} dead amazonaws.com URL(s)`);

                                    if (Array.isArray(vendor.portfolioImageAssets) && vendor.portfolioImageAssets.length > 0) {
                                             const cleanedAssets = vendor.portfolioImageAssets.filter(
                                                      (a) => a && typeof a.url === 'string' && !DEAD_S3_REGEX.test(a.url)
                                             );
                                             $set.portfolioImageAssets = cleanedAssets;
                                    }

                                    if (!hasRealImage(cleanedImages)) {
                                             $set.needsPhotos = true;
                                             reasons.push('needsPhotos: false/unset -> true');
                                    }
                           }

                           if (Object.keys($set).length > 0) {
                                    plannedUpdates.push({
                                             id: vendor._id,
                                             businessName: vendor.businessName || 'Unnamed',
                                             reasons,
                                             $set,
                                    });
                           }
                  }

                  // 3. Detect duplicate empty "TRANSPORT SERVICES" documents
                  const transportDocs = activeVendors.filter(
                           (v) => normalizeBusinessName(v.businessName) === 'transportservices'
                  );

                  const softDeleteTargets: Array<{
                           id: mongoose.Types.ObjectId;
                           businessName: string;
                           phone: string;
                           reason: string;
                  }> = [];

                  if (transportDocs.length > 1) {
                           // Keep the richest document (real photos > longer description > earliest createdAt)
                           const ranked = [...transportDocs].sort((a, b) => {
                                    const aImgs = (a.portfolioImages || []).filter((u) => !DEAD_S3_REGEX.test(u)).length;
                                    const bImgs = (b.portfolioImages || []).filter((u) => !DEAD_S3_REGEX.test(u)).length;
                                    if (bImgs !== aImgs) return bImgs - aImgs;
                                    const aDesc = (a.description || '').trim().length;
                                    const bDesc = (b.description || '').trim().length;
                                    if (bDesc !== aDesc) return bDesc - aDesc;
                                    const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
                                    const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
                                    return aTime - bTime;
                           });

                           const keeper = ranked[0];
                           console.log(
                                    `🚗 Duplicate check ("TRANSPORT SERVICES"): found ${transportDocs.length} docs; keeping _id=${keeper._id} (phone=${keeper.phone || 'N/A'}, imgs=${(keeper.portfolioImages || []).length}, descLen=${(keeper.description || '').trim().length})`
                           );

                           for (const dup of ranked.slice(1)) {
                                    const dupNonDeadImgs = (dup.portfolioImages || []).filter((u) => !DEAD_S3_REGEX.test(u)).length;
                                    const dupDescLen = (dup.description || '').trim().length;
                                    if (dupNonDeadImgs === 0 && dupDescLen <= 20) {
                                             softDeleteTargets.push({
                                                      id: dup._id,
                                                      businessName: dup.businessName || 'TRANSPORT SERVICES',
                                                      phone: dup.phone || 'N/A',
                                                      reason: `duplicate empty "${dup.businessName}" (imgs=${dupNonDeadImgs}, descLen=${dupDescLen})`,
                                             });
                                    }
                           }
                           console.log('');
                  }

                  console.log(`=== 1. Location & Dead-S3 Updates (${plannedUpdates.length}) ===`);
                  for (const u of plannedUpdates) {
                           console.log(`  • ${u.businessName} (${u.id})`);
                           for (const r of u.reasons) {
                                    console.log(`      - ${r}`);
                           }
                  }

                  console.log(`\n=== 2. Duplicate Soft-Deletes (${softDeleteTargets.length}) ===`);
                  for (const d of softDeleteTargets) {
                           console.log(`  • ${d.businessName} (${d.id}, phone=${d.phone}) -> isDeleted: true, isActive: false`);
                           console.log(`      - ${d.reason}`);
                  }

                  if (dryRun) {
                           console.log('\n🧪 DRY RUN complete — 0 documents modified.');
                           console.log('   Re-run with "--live" to apply these changes to MongoDB.');
                           return;
                  }

                  let updatedCount = 0;
                  for (const u of plannedUpdates) {
                           await Vendor.updateOne({ _id: u.id }, { $set: u.$set });
                           updatedCount++;
                  }

                  let archivedCount = 0;
                  for (const d of softDeleteTargets) {
                           await Vendor.updateOne(
                                    { _id: d.id },
                                    { $set: { isDeleted: true, isActive: false } }
                           );
                           archivedCount++;
                  }

                  console.log(`\n✅ LIVE cleanup complete: ${updatedCount} vendor(s) updated, ${archivedCount} duplicate(s) soft-deleted.`);
         } finally {
                  await mongoose.disconnect();
         }
}

main().catch((err) => {
         console.error('❌ Cleanup failed:', err.message);
         process.exit(1);
});
