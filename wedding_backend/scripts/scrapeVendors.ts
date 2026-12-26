import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { chromium, Page } from 'playwright';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

interface CategoryConfig {
         category: string;
         queries: string[];
         placeholderImage: string;
}

export interface VendorImageAsset {
         secure_url: string;
         public_id: string;
}

export interface CleanVendorRecord {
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

interface RawListing {
         name: string;
         category: string;
         area: string;
         address: string;
         rawPhone: string;
         rating: number;
         reviewCount: number;
         googleMapsUrl: string;
         placeholderImage: string;
         sourceQuery: string;
}

const CATEGORY_CONFIGS: CategoryConfig[] = [
         {
                  category: 'Decoration',
                  queries: [
                           'Wedding Decorator in Ara Bihar',
                           'Wedding Decorator in Bhojpur Bihar',
                           'Tent and Flower Decorator in Ara Bihar',
                  ],
                  placeholderImage: '/images/indian-wedding-2.jpg',
         },
         {
                  category: 'Catering',
                  queries: [
                           'Wedding Catering Ara Bihar',
                           'Shaadi Caterers Ara',
                           'Event Catering Bhojpur',
                           'Halwai Wedding Catering Ara Bihar',
                  ],
                  placeholderImage: '/images/vendor-placeholder.svg',
         },
         {
                  category: 'Marriage Hall / Lawn',
                  queries: [
                           'Marriage Hall Lawn in Ara Bihar',
                           'Banquet Hall in Bhojpur Bihar',
                  ],
                  placeholderImage: '/images/indian-wedding-2.jpg',
         },
         {
                  category: 'Photography & Video',
                  queries: [
                           'Wedding Photographer in Ara Bihar',
                           'Wedding Studio in Bhojpur Bihar',
                  ],
                  placeholderImage: '/images/indian-wedding-hero.jpg',
         },
         {
                  category: 'Makeup Artist',
                  queries: [
                           'Bridal Makeup Artist in Ara Bihar',
                           'Beauty Parlour Bridal in Ara Bhojpur Bihar',
                  ],
                  placeholderImage: '/images/vendor-placeholder.svg',
         },
         {
                  category: 'Band / DJ / Orchestra',
                  queries: [
                           'Wedding DJ Band in Ara Bihar',
                           'DJ Orchestra in Bhojpur Bihar',
                  ],
                  placeholderImage: '/images/vendor-placeholder.svg',
         },
         {
                  category: 'Car & Vehicle Rent',
                  queries: [
                           'Wedding Car Rental in Ara Bihar',
                           'Car Rental in Bhojpur Bihar',
                  ],
                  placeholderImage: '/images/vendor-placeholder.svg',
         },
];

const KNOWN_BHOJPUR_AREAS = [
         'Ara',
         'Arrah',
         'Koilwar',
         'Piro',
         'Jagdishpur',
         'Shahpur',
         'Sandesh',
         'Bihiya',
         'Tarari',
         'Bihta',
         'Udwantnagar',
         'Charpokhari',
         'Sahar',
         'Agiaon',
         'Barhara',
         'Garhani',
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const randomDelay = (minMs = 1400, maxMs = 2800) =>
         sleep(minMs + Math.floor(Math.random() * (maxMs - minMs)));

export function normalizeIndianPhone(raw?: string | null): string | null {
         if (!raw) return null;
         const digits = raw.replace(/\D/g, '');

         let candidate = digits;
         if (candidate.startsWith('91') && candidate.length === 12) {
                  candidate = candidate.slice(2);
         } else if (candidate.startsWith('0') && candidate.length === 11) {
                  candidate = candidate.slice(1);
         }

         // Valid 10-digit Indian mobile number (exclude landlines starting with < 6 unless valid mobile)
         if (/^[6-9]\d{9}$/.test(candidate)) {
                  return candidate;
         }
         return null;
}

export function inferBhojpurArea(address: string, query: string): string {
         const combined = `${address} ${query}`;
         for (const area of KNOWN_BHOJPUR_AREAS) {
                  if (new RegExp(`\\b${area}\\b`, 'i').test(combined)) {
                           return area === 'Arrah' ? 'Ara' : area;
                  }
         }
         return 'Ara';
}

function escapeCsvCell(value: string | number | boolean): string {
         const str = String(value ?? '');
         if (/[",\n\r]/.test(str)) {
                  return `"${str.replace(/"/g, '""')}"`;
         }
         return str;
}

function parseCliArgs() {
         const args = process.argv.slice(2);
         let categoriesArg = 'Decoration,Catering';
         let limitPerQuery = 18;
         let minRating = 4.0;
         let minReviews = 5;
         const mergeExisting = args.includes('--merge');

         for (const arg of args) {
                  if (arg.startsWith('--categories=')) {
                           categoriesArg = arg.split('=')[1];
                  } else if (arg.startsWith('--limit=')) {
                           limitPerQuery = Math.max(1, Number(arg.split('=')[1]) || 18);
                  } else if (arg.startsWith('--min-rating=')) {
                           minRating = Number(arg.split('=')[1]) || 4.0;
                  } else if (arg.startsWith('--min-reviews=')) {
                           minReviews = Number(arg.split('=')[1]) || 5;
                  }
         }

         const selectedConfigs =
                  categoriesArg.toLowerCase() === 'all'
                           ? CATEGORY_CONFIGS
                           : CATEGORY_CONFIGS.filter((cfg) =>
                                      categoriesArg
                                               .split(',')
                                               .map((s) => s.trim().toLowerCase())
                                               .includes(cfg.category.toLowerCase())
                             );

         return { selectedConfigs, limitPerQuery, minRating, minReviews, mergeExisting };
}

async function detectBlockedPage(page: Page): Promise<boolean> {
         const url = page.url();
         if (/google\.com\/sorry|consent\.google/i.test(url)) {
                  const title = await page.title().catch(() => '');
                  if (/sorry|captcha|unusual traffic/i.test(title) || /sorry/i.test(url)) {
                           return true;
                  }
         }
         const bodyText = await page
                  .locator('body')
                  .innerText()
                  .catch(() => '');
         return /unusual traffic from your computer|i'm not a robot|verify you are human/i.test(bodyText);
}

async function scrapeWithGooglePlacesApi(
         apiKey: string,
         configs: CategoryConfig[],
         limitPerQuery: number
): Promise<RawListing[]> {
         const rawResults: RawListing[] = [];

         for (const cfg of configs) {
                  for (const query of cfg.queries) {
                           console.log(`🔎 [Places API] Searching: "${query}"`);
                           const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query)}&key=${encodeURIComponent(apiKey)}`;
                           const res = await fetch(searchUrl);
                           const data = (await res.json()) as {
                                    status: string;
                                    results?: Array<{
                                             place_id: string;
                                             name: string;
                                             formatted_address?: string;
                                             rating?: number;
                                             user_ratings_total?: number;
                                    }>;
                           };

                           const places = (data.results || []).slice(0, limitPerQuery);
                           for (const place of places) {
                                    const detailUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(place.place_id)}&fields=name,formatted_address,formatted_phone_number,international_phone_number,rating,user_ratings_total,url&key=${encodeURIComponent(apiKey)}`;
                                    const dRes = await fetch(detailUrl);
                                    const dData = (await dRes.json()) as {
                                             result?: {
                                                      name?: string;
                                                      formatted_address?: string;
                                                      formatted_phone_number?: string;
                                                      international_phone_number?: string;
                                                      rating?: number;
                                                      user_ratings_total?: number;
                                                      url?: string;
                                             };
                                    };
                                    const detail = dData.result;
                                    if (!detail) continue;

                                    const address = detail.formatted_address || place.formatted_address || '';
                                    rawResults.push({
                                             name: (detail.name || place.name || '').trim(),
                                             category: cfg.category,
                                             area: inferBhojpurArea(address, query),
                                             address,
                                             rawPhone: detail.international_phone_number || detail.formatted_phone_number || '',
                                             rating: Number(detail.rating ?? place.rating ?? 0),
                                             reviewCount: Number(detail.user_ratings_total ?? place.user_ratings_total ?? 0),
                                             googleMapsUrl: detail.url || `https://www.google.com/maps/place/?q=place_id:${place.place_id}`,
                                             placeholderImage: cfg.placeholderImage,
                                             sourceQuery: query,
                                    });
                                    await sleep(150);
                           }
                  }
         }

         return rawResults;
}

async function scrapeWithPlaywright(
         configs: CategoryConfig[],
         limitPerQuery: number
): Promise<RawListing[]> {
         const executablePath = fs.existsSync('/usr/bin/google-chrome')
                  ? '/usr/bin/google-chrome'
                  : undefined;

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
         const rawResults: RawListing[] = [];

         try {
                  for (const cfg of configs) {
                           for (const query of cfg.queries) {
                                    console.log(`🔎 [Playwright] Searching Google Maps: "${query}"`);
                                    const searchUrl = `https://www.google.com/maps/search/${encodeURIComponent(query)}?hl=en`;
                                    await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
                                    await randomDelay(2200, 3500);

                                    if (await detectBlockedPage(page)) {
                                             throw new Error('Blocked by Google anti-bot/CAPTCHA gate. Stopping immediately.');
                                    }

                                    // Scroll the results feed to load up to limitPerQuery place links
                                    const feedLocator = page.locator('div[role="feed"]');
                                    const feedExists = (await feedLocator.count()) > 0;

                                    const placeUrls = new Set<string>();
                                    let scrollAttempts = 0;

                                    while (placeUrls.size < limitPerQuery && scrollAttempts < 8) {
                                             const hrefs = await page
                                                      .locator('a[href*="/maps/place/"]')
                                                      .evaluateAll((els) =>
                                                               els.map((el) => (el as HTMLAnchorElement).href).filter(Boolean)
                                                      );
                                             for (const href of hrefs) {
                                                      const cleanUrl = href.split('?')[0];
                                                      placeUrls.add(cleanUrl);
                                                      if (placeUrls.size >= limitPerQuery) break;
                                             }

                                             if (placeUrls.size >= limitPerQuery || !feedExists) break;

                                             await feedLocator.evaluate((el) => {
                                                      el.scrollBy(0, 1200);
                                             }).catch(() => {});
                                             await randomDelay(1400, 2200);
                                             scrollAttempts++;
                                    }

                                    console.log(`   Found ${placeUrls.size} place links, extracting details...`);

                                    for (const placeUrl of placeUrls) {
                                             try {
                                                      await page.goto(placeUrl, { waitUntil: 'domcontentloaded', timeout: 35000 });
                                                      await randomDelay(1200, 2200);

                                                      if (await detectBlockedPage(page)) {
                                                               throw new Error('Blocked by Google anti-bot/CAPTCHA gate.');
                                                      }

                                                      const details = await page.evaluate(() => {
                                                               const nameEl = document.querySelector('h1.DUwDvf, h1');
                                                               const name = nameEl?.textContent?.trim() || '';

                                                               let rating = 0;
                                                               let reviewCount = 0;

                                                               // Extract rating and review count from summary header
                                                               const ratingSpan = document.querySelector('div.F7nice span[aria-hidden="true"]');
                                                               if (ratingSpan?.textContent) {
                                                                        const r = parseFloat(ratingSpan.textContent.trim());
                                                                        if (!Number.isNaN(r)) rating = r;
                                                               }

                                                               const reviewsEl = document.querySelector('div.F7nice span[aria-label*="review"]');
                                                               if (reviewsEl) {
                                                                        const aria = reviewsEl.getAttribute('aria-label') || '';
                                                                        const m = aria.match(/([\d,]+)\s+review/i);
                                                                        if (m) reviewCount = parseInt(m[1].replace(/,/g, ''), 10);
                                                               }
                                                               if (!reviewCount) {
                                                                        const parenEl = Array.from(document.querySelectorAll('div.F7nice span')).find((s) =>
                                                                                 /^\([\d,]+\)$/.test((s.textContent || '').trim())
                                                                        );
                                                                        if (parenEl?.textContent) {
                                                                                 reviewCount = parseInt(parenEl.textContent.replace(/[^\d]/g, ''), 10) || 0;
                                                                        }
                                                               }

                                                               const addressBtn = document.querySelector('button[data-item-id="address"]');
                                                               const rawAddr =
                                                                        addressBtn?.getAttribute('aria-label')?.replace(/^Address:\s*/i, '') ||
                                                                        addressBtn?.textContent ||
                                                                        '';
                                                               const address = rawAddr.trim();

                                                               const phoneBtn = document.querySelector('button[data-item-id^="phone:tel:"]');
                                                               const dataId = phoneBtn?.getAttribute('data-item-id') || '';
                                                               const rawPhone =
                                                                        dataId.replace(/^phone:tel:/i, '') ||
                                                                        phoneBtn?.getAttribute('aria-label')?.replace(/^Phone:\s*/i, '') ||
                                                                        phoneBtn?.textContent ||
                                                                        '';

                                                               return {
                                                                        name,
                                                                        rating,
                                                                        reviewCount,
                                                                        address,
                                                                        rawPhone: rawPhone.trim(),
                                                               };
                                                      });

                                                      if (!details.name) continue;

                                                      rawResults.push({
                                                               name: details.name,
                                                               category: cfg.category,
                                                               area: inferBhojpurArea(details.address, query),
                                                               address: details.address,
                                                               rawPhone: details.rawPhone,
                                                               rating: details.rating,
                                                               reviewCount: details.reviewCount,
                                                               googleMapsUrl: placeUrl,
                                                               placeholderImage: cfg.placeholderImage,
                                                               sourceQuery: query,
                                                      });
                                             } catch (itemErr) {
                                                      const msg = itemErr instanceof Error ? itemErr.message : String(itemErr);
                                                      if (/Blocked by Google/i.test(msg)) throw itemErr;
                                                      console.warn(`   ⚠️ Skipped place due to error: ${msg}`);
                                             }
                                    }
                           }
                  }
         } finally {
                  await browser.close();
         }

         return rawResults;
}

function cleanAndDeduplicate(
         rawListings: RawListing[],
         minRating: number,
         minReviews: number
) {
         const stats = {
                  totalScraped: rawListings.length,
                  rejectedLowQuality: 0,
                  rejectedExcludedKeyword: 0,
                  rejectedInvalidPhone: 0,
                  rejectedOutsideArea: 0,
                  rejectedDuplicate: 0,
                  kept: 0,
         };

         const seenPhones = new Set<string>();
         const seenNameArea = new Set<string>();
         const cleanRecords: CleanVendorRecord[] = [];

         for (const item of rawListings) {
                  if (item.category === 'Catering' && /\b(tiffin|mess|dhaba)\b/i.test(item.name)) {
                           stats.rejectedExcludedKeyword++;
                           continue;
                  }

                  if (item.rating < minRating || item.reviewCount < minReviews) {
                           stats.rejectedLowQuality++;
                           continue;
                  }

                  // Strictly keep Ara / Bhojpur / Bhojpur PIN (8021xx-8023xx) listings
                  if (item.address && !/\b(ara|arrah|bhojpur|koilwar|piro|jagdishpur|shahpur|sandesh|bihiya|tarari|udwantnagar|charpokhari|sahar|agiaon|barhara|garhani|802[123]\d{2})\b/i.test(item.address)) {
                           stats.rejectedOutsideArea++;
                           continue;
                  }

                  const normalizedPhone = normalizeIndianPhone(item.rawPhone);
                  if (!normalizedPhone) {
                           stats.rejectedInvalidPhone++;
                           continue;
                  }

                  const nameAreaKey = `${item.name.toLowerCase().replace(/[^a-z0-9]/g, '')}::${item.area.toLowerCase()}`;
                  if (seenPhones.has(normalizedPhone) || seenNameArea.has(nameAreaKey)) {
                           stats.rejectedDuplicate++;
                           continue;
                  }

                  seenPhones.add(normalizedPhone);
                  seenNameArea.add(nameAreaKey);

                  cleanRecords.push({
                           name: item.name,
                           category: item.category,
                           area: item.area,
                           address: item.address || `${item.area}, Bhojpur, Bihar`,
                           phone: normalizedPhone,
                           rating: Number(item.rating.toFixed(1)),
                           reviewCount: item.reviewCount,
                           googleMapsUrl: item.googleMapsUrl,
                           placeholderImage: item.placeholderImage,
                           needsPhotos: true,
                           sourceQuery: item.sourceQuery,
                  });
         }

         stats.kept = cleanRecords.length;
         return { cleanRecords, stats };
}

async function main() {
         const { selectedConfigs, limitPerQuery, minRating, minReviews, mergeExisting } = parseCliArgs();

         if (selectedConfigs.length === 0) {
                  console.error('❌ No matching categories found.');
                  process.exit(1);
         }

         console.log('🚀 Starting UtsavMate Vendor Discovery Pipeline');
         console.log(`   Categories: ${selectedConfigs.map((c) => c.category).join(', ')}`);
         console.log(`   Filters: rating >= ${minRating}, reviewCount >= ${minReviews}, valid 10-digit Indian phone`);

         const placesKey = process.env.GOOGLE_PLACES_API_KEY;
         const rawListings = placesKey
                  ? await scrapeWithGooglePlacesApi(placesKey, selectedConfigs, limitPerQuery)
                  : await scrapeWithPlaywright(selectedConfigs, limitPerQuery);

         const { cleanRecords: newRecords, stats } = cleanAndDeduplicate(rawListings, minRating, minReviews);

         const repoRoot = path.resolve(__dirname, '../..');
         const dataDir = path.join(repoRoot, 'data');
         fs.mkdirSync(dataDir, { recursive: true });

         const jsonPath = path.join(dataDir, 'vendors_ready.json');
         const csvPath = path.join(dataDir, 'vendors_ready.csv');

         let cleanRecords = newRecords;
         if (mergeExisting && fs.existsSync(jsonPath)) {
                  const existing: CleanVendorRecord[] = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
                  const mergedMap = new Map<string, CleanVendorRecord>();
                  for (const rec of existing) {
                           mergedMap.set(rec.phone, rec);
                  }
                  for (const rec of newRecords) {
                           if (!mergedMap.has(rec.phone)) {
                                    mergedMap.set(rec.phone, rec);
                           }
                  }
                  cleanRecords = Array.from(mergedMap.values());
         }

         // Sort highest rated & most reviewed first
         cleanRecords.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);

         fs.writeFileSync(jsonPath, JSON.stringify(cleanRecords, null, 2));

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
                  ...cleanRecords.map((row) =>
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

         console.log('\n📊 Discovery & Cleaning Summary:');
         console.log(`   Total raw listings inspected : ${stats.totalScraped}`);
         console.log(`   Skipped (tiffin/mess/dhaba)    : ${stats.rejectedExcludedKeyword}`);
         console.log(`   Skipped (rating < ${minRating} or reviews < ${minReviews}) : ${stats.rejectedLowQuality}`);
         console.log(`   Skipped (outside Ara/Bhojpur)  : ${stats.rejectedOutsideArea}`);
         console.log(`   Skipped (no valid 10-digit phone): ${stats.rejectedInvalidPhone}`);
         console.log(`   Skipped (duplicates)           : ${stats.rejectedDuplicate}`);
         console.log(`   ✅ New ready from this run     : ${stats.kept}`);
         console.log(`   📦 Total in vendors_ready      : ${cleanRecords.length}`);

         const byCat: Record<string, number> = {};
         for (const rec of cleanRecords) {
                  byCat[rec.category] = (byCat[rec.category] || 0) + 1;
         }
         console.log('   By Category:', byCat);
         console.log(`\n📁 Saved JSON: ${jsonPath}`);
         console.log(`📁 Saved CSV : ${csvPath}`);
}

main().catch((err) => {
         console.error('❌ Scraper failed:', err.message);
         process.exit(1);
});
