import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { chromium, Page } from 'playwright';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { uploadImageBuffer } = require('../utils/cloudinary');

interface VendorImageAsset {
         secure_url: string;
         public_id: string;
}

interface ReadyVendorRecord {
         name: string;
         category: string;
         area: string;
         address: string;
         phone: string;
         rating: number;
         reviewCount: number;
         googleMapsUrl: string;
         placeholderImage: string;
         images?: VendorImageAsset[];
         needsPhotos: boolean;
         sourceQuery: string;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const randomDelay = (minMs = 1200, maxMs = 2200) =>
         sleep(minMs + Math.floor(Math.random() * (maxMs - minMs)));

function toVendorSlug(name: string, area: string): string {
         return `${name}-${area || 'bhojpur'}`
                  .toLowerCase()
                  .replace(/[^a-z0-9]/g, '-')
                  .replace(/-+/g, '-')
                  .replace(/^-|-$/g, '')
                  .slice(0, 60);
}

function escapeCsvCell(value: string | number | boolean): string {
         const str = String(value ?? '');
         if (/[",\n\r]/.test(str)) {
                  return `"${str.replace(/"/g, '""')}"`;
         }
         return str;
}

async function detectBlockedPage(page: Page): Promise<boolean> {
         const url = page.url();
         if (/google\.com\/sorry/i.test(url)) return true;
         const bodyText = await page.locator('body').innerText().catch(() => '');
         return /unusual traffic from your computer|i'm not a robot|verify you are human/i.test(bodyText);
}

function normalizeGooglePhotoUrl(rawUrl: string): string {
         // Upgrade small thumbnail size parameters (=w...-h... or =s...) to crisp 1200px image
         return rawUrl.replace(/=w\d+-h\d+[^&"'\s]*/i, '=w1200-h900-k-no').replace(/=s\d+[^&"'\s]*/i, '=s1200');
}

async function extractTopPhotoUrls(page: Page, maxPhotos = 2): Promise<string[]> {
         const urls = new Set<string>();

         const collectFromDom = async () => {
                  const found = await page.evaluate(() => {
                           const candidates: string[] = [];
                           const imgs = Array.from(document.querySelectorAll('img'));
                           for (const img of imgs) {
                                    const src = img.currentSrc || img.src || '';
                                    if (!src || !/^https:\/\/lh\d+\.googleusercontent\.com\//i.test(src)) continue;
                                    // Skip tiny user avatars, icons, and streetview tiles
                                    if (/\/a\/|\/a-\/|default_user|streetviewpixels/i.test(src)) continue;
                                    const rect = img.getBoundingClientRect();
                                    if (rect.width >= 80 && rect.height >= 60) {
                                             candidates.push(src);
                                    }
                           }
                           // Also inspect hero header photo buttons / background images
                           const bgNodes = Array.from(document.querySelectorAll('button[jsaction*="heroHeaderImage"] img, div[role="img"]'));
                           for (const node of bgNodes) {
                                    if (node instanceof HTMLImageElement && node.src && /googleusercontent\.com/i.test(node.src)) {
                                             candidates.push(node.src);
                                    }
                           }
                           return candidates;
                  });
                  for (const u of found) {
                           urls.add(normalizeGooglePhotoUrl(u));
                           if (urls.size >= maxPhotos) break;
                  }
         };

         await collectFromDom();

         // If fewer than maxPhotos found on main place card, click into Photos gallery briefly
         if (urls.size < maxPhotos) {
                  const photoTrigger = page.locator('button[jsaction*="heroHeaderImage"], button[aria-label*="Photo"]').first();
                  if ((await photoTrigger.count()) > 0) {
                           await photoTrigger.click().catch(() => {});
                           await randomDelay(1400, 2200);
                           await collectFromDom();
                  }
         }

         return Array.from(urls).slice(0, maxPhotos);
}

async function downloadImageBuffer(url: string): Promise<Buffer | null> {
         try {
                  const res = await fetch(url, {
                           headers: {
                                    'User-Agent':
                                             'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
                           },
                  });
                  if (!res.ok) return null;
                  const contentType = res.headers.get('content-type') || '';
                  if (!contentType.startsWith('image/')) return null;
                  const arrBuf = await res.arrayBuffer();
                  const buf = Buffer.from(arrBuf);
                  if (buf.length < 4096) return null; // Skip broken/tiny 1px icons
                  return buf;
         } catch {
                  return null;
         }
}

async function main() {
         if (!process.env.CLOUDINARY_API_SECRET) {
                  console.error('❌ CLOUDINARY_API_SECRET is not set in wedding_backend/.env');
                  process.exit(1);
         }

         const args = process.argv.slice(2);
         const fileArg = args.find((a) => a.startsWith('--file='))?.split('=')[1];
         const repoRoot = path.resolve(__dirname, '../..');
         const jsonPath = fileArg
                  ? path.resolve(process.cwd(), fileArg)
                  : path.join(repoRoot, 'data', 'vendors_ready.json');
         const csvPath = fileArg
                  ? jsonPath.replace(/\.json$/i, '.csv')
                  : path.join(repoRoot, 'data', 'vendors_ready.csv');

         if (!fs.existsSync(jsonPath)) {
                  console.error(`❌ Not found: ${jsonPath}`);
                  process.exit(1);
         }

         const records: ReadyVendorRecord[] = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
         console.log(`📸 Fetching & uploading top 1-2 photos to Cloudinary for ${records.length} vendors...`);

         const executablePath = fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined;
         const browser = await chromium.launch({
                  headless: true,
                  executablePath,
                  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled'],
         });

         const context = await browser.newContext({
                  locale: 'en-IN',
                  viewport: { width: 1366, height: 900 },
                  userAgent:
                           'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
         });
         const page = await context.newPage();

         let totalUploaded = 0;
         let vendorsWithPhotos = 0;

         try {
                  for (let i = 0; i < records.length; i++) {
                           const rec = records[i];
                           // Skip if already uploaded to Cloudinary in a prior run
                           if (rec.images && rec.images.length > 0) {
                                    vendorsWithPhotos++;
                                    continue;
                           }

                           if (!rec.googleMapsUrl) {
                                    rec.needsPhotos = true;
                                    continue;
                           }

                           console.log(`[${i + 1}/${records.length}] ${rec.name} (${rec.category})...`);
                           try {
                                    await page.goto(rec.googleMapsUrl, { waitUntil: 'domcontentloaded', timeout: 35000 });
                                    await randomDelay(1400, 2300);

                                    if (/consent\.google\.com/i.test(page.url())) {
                                             const btn = page
                                                      .locator('button[aria-label*="Reject all" i], button[aria-label*="Accept all" i], form button:has-text("Reject all"), form button:has-text("Accept all")')
                                                      .first();
                                             if ((await btn.count()) > 0) {
                                                      await btn.click().catch(() => {});
                                                      await page.waitForLoadState('domcontentloaded', { timeout: 20000 }).catch(() => {});
                                                      await randomDelay(1400, 2200);
                                             }
                                    }

                                    if (await detectBlockedPage(page)) {
                                             throw new Error('Blocked by Google anti-bot/CAPTCHA gate. Stopping immediately.');
                                    }

                                    const photoUrls = await extractTopPhotoUrls(page, 2);
                                    const slug = toVendorSlug(rec.name, rec.area);
                                    const folder = `utsavmate/vendors/${slug}`;
                                    const uploadedAssets: VendorImageAsset[] = [];

                                    for (const photoUrl of photoUrls) {
                                             const buf = await downloadImageBuffer(photoUrl);
                                             if (!buf) continue;
                                             const uploaded = await uploadImageBuffer(buf, { folder });
                                             uploadedAssets.push({
                                                      secure_url: uploaded.secure_url,
                                                      public_id: uploaded.public_id,
                                             });
                                             totalUploaded++;
                                    }

                                    if (uploadedAssets.length > 0) {
                                             rec.images = uploadedAssets;
                                             rec.needsPhotos = false;
                                             vendorsWithPhotos++;
                                             console.log(`   ✅ Uploaded ${uploadedAssets.length} image(s) -> ${folder}`);
                                    } else {
                                             rec.images = [];
                                             rec.needsPhotos = true;
                                             console.log(`   ⚠️  No photos found; keeping placeholder (${rec.placeholderImage})`);
                                    }
                           } catch (err) {
                                    const msg = err instanceof Error ? err.message : String(err);
                                    if (/Blocked by Google/i.test(msg)) throw err;
                                    console.warn(`   ⚠️  Failed for ${rec.name}: ${msg}`);
                                    rec.images = rec.images || [];
                                    rec.needsPhotos = rec.images.length === 0;
                           }
                  }
         } finally {
                  await browser.close();
         }

         fs.writeFileSync(jsonPath, JSON.stringify(records, null, 2));

         const headers = [
                  'name',
                  'category',
                  'area',
                  'address',
                  'phone',
                  'rating',
                  'reviewCount',
                  'imageCount',
                  'placeholderImage',
                  'needsPhotos',
                  'googleMapsUrl',
         ];
         const csvLines = [
                  headers.join(','),
                  ...records.map((row) =>
                           [
                                    escapeCsvCell(row.name),
                                    escapeCsvCell(row.category),
                                    escapeCsvCell(row.area),
                                    escapeCsvCell(row.address),
                                    escapeCsvCell(row.phone),
                                    escapeCsvCell(row.rating),
                                    escapeCsvCell(row.reviewCount),
                                    escapeCsvCell(row.images?.length || 0),
                                    escapeCsvCell(row.placeholderImage),
                                    escapeCsvCell(row.needsPhotos),
                                    escapeCsvCell(row.googleMapsUrl),
                           ].join(',')
                  ),
         ];
         fs.writeFileSync(csvPath, csvLines.join('\n') + '\n');

         console.log('\n📊 Cloudinary Image Sync Summary:');
         console.log(`   Vendors processed      : ${records.length}`);
         console.log(`   Vendors with photos    : ${vendorsWithPhotos}`);
         console.log(`   Total images uploaded  : ${totalUploaded}`);
         console.log(`   Fallback placeholders  : ${records.length - vendorsWithPhotos}`);
}

main().catch((err) => {
         console.error('❌ Image fetch failed:', err.message);
         process.exit(1);
});
