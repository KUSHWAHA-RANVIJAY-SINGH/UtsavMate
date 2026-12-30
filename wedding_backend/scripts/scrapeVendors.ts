import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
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
         primaryType?: string;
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
         primaryType?: string;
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
                           'Caterers in Ara Bihar',
                           'Catering Service in Arrah Bihar',
                           'Halwai in Ara Bihar',
                           'Wedding Catering Ara Bihar',
                           'Shaadi Caterers Ara',
                           'Event Catering Bhojpur',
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
                           'Candid Wedding Studio in Ara Bihar',
                           'Wedding Studio in Bhojpur Bihar',
                  ],
                  placeholderImage: '/images/indian-wedding-hero.jpg',
         },
         {
                  category: 'Makeup Artist',
                  queries: [
                           'Bridal Makeup Artist in Ara Bihar',
                           'Beauty Parlour Bridal in Ara Bhojpur Bihar',
                           'Makeup Artist Ara Bhojpur Bihar',
                  ],
                  placeholderImage: '/images/vendor-placeholder.svg',
         },
         {
                  category: 'Band / DJ / Orchestra',
                  queries: [
                           'DJ Sound in Ara Bihar',
                           'Band Baja in Arrah Bihar',
                           'Brass Band in Arrah',
                           'Orchestra in Ara Bhojpur',
                           'Ghodi Baggi in Arrah',
                           'Wedding DJ Band in Ara Bihar',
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

// Strictly Bhojpur district areas (excluding Bihta, which is Patna district 801103)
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
         'Udwantnagar',
         'Charpokhari',
         'Sahar',
         'Agiaon',
         'Barhara',
         'Garhani',
         'Behea',
         'Bahiro',
         'Chandawa',
         'Nawada',
         'Anaith',
         'Katira',
         'Majhauwan',
];

const BHOJPUR_LOCATION_REGEX = new RegExp(
         `\\b(${KNOWN_BHOJPUR_AREAS.join('|')}|bhojpur|802[123]\\d{2})\\b`,
         'i'
);

const NON_BHOJPUR_CITY_ENDING_REGEX =
         /(?:,\s*|\b)(buxar|patna|bihta|danapur|sasaram|rohtas|ballia|chhapra|saran|vaishali|gaya|siwan|kaimur|bhabua|muzaffarpur|darbhanga|bhagalpur|nalanda|nawada)\s*,?\s*bihar\b/i;

const DUMMY_PHONES = new Set([
         '9876543210',
         '9876543211',
         '9999988888',
         '9000000000',
         '8000000000',
         '7000000000',
         '6000000000',
         '6789012345',
         '7890123456',
         '8901234567',
]);

const ALWAYS_EXCLUDED_KEYWORD_REGEX =
         /\b(tiffin|dhaba|mess|bakery|salon for men|men'?s salon|gents parlou?r|men'?s parlou?r|general store)\b/i;

const ACADEMY_KEYWORD_REGEX = /\b(academy|classes|coaching|institute|training|school)\b/i;

const BRIDAL_MAKEUP_PRIMARY_REGEX =
         /\b(bridal|makeup|makeover|beauty parlou?r|beauty salon|cosmetic studio)\b/i;

const PURE_EDUCATION_TYPE_REGEX =
         /\b(school|training|coaching|institute|college|education|class)\b/i;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const randomDelay = (minMs = 1400, maxMs = 2800) =>
         sleep(minMs + Math.floor(Math.random() * (maxMs - minMs)));

export function normalizeBusinessName(name: string): string {
         return (name || '')
                  .toLowerCase()
                  .replace(/[^a-z0-9]/g, '');
}

export function normalizeIndianPhone(raw?: string | null): string | null {
         if (!raw) return null;
         const digits = raw.replace(/\D/g, '');

         let candidate = digits;
         if (candidate.startsWith('91') && candidate.length === 12) {
                  candidate = candidate.slice(2);
         } else if (candidate.startsWith('0') && candidate.length === 11) {
                  candidate = candidate.slice(1);
         }

         // Valid 10-digit Indian mobile number (exclude landlines starting with < 6 and dummy numbers)
         if (!/^[6-9]\d{9}$/.test(candidate)) {
                  return null;
         }
         if (/^(\d)\1{9}$/.test(candidate) || DUMMY_PHONES.has(candidate)) {
                  return null;
         }
         return candidate;
}

export function isValidAraBhojpurAddress(address: string): boolean {
         if (!address || !address.trim()) return false;
         if (!BHOJPUR_LOCATION_REGEX.test(address)) return false;
         if (NON_BHOJPUR_CITY_ENDING_REGEX.test(address)) return false;

         // If a 6-digit Indian PIN code is present, at least one must be in Bhojpur range 8021xx–8023xx
         const pins = address.match(/\b[1-9]\d{5}\b/g);
         if (pins && pins.length > 0) {
                  const hasBhojpurPin = pins.some((pin) => /^802[123]\d{2}$/.test(pin));
                  if (!hasBhojpurPin) return false;
         }
         return true;
}

export function isExcludedNonWeddingBusiness(
         name: string,
         category: string,
         primaryType = ''
): boolean {
         const combined = `${name} ${primaryType}`.trim();
         if (ALWAYS_EXCLUDED_KEYWORD_REGEX.test(combined)) {
                  return true;
         }

         if (ACADEMY_KEYWORD_REGEX.test(name) || PURE_EDUCATION_TYPE_REGEX.test(primaryType)) {
                  // Allow Makeup Artist listings containing "academy/classes" only if bridal makeup service is primary
                  if (category === 'Makeup Artist') {
                           const hasBridalSignal = BRIDAL_MAKEUP_PRIMARY_REGEX.test(name) || BRIDAL_MAKEUP_PRIMARY_REGEX.test(primaryType);
                           const isPureEducationPrimary = primaryType.length > 0 && PURE_EDUCATION_TYPE_REGEX.test(primaryType) && !BRIDAL_MAKEUP_PRIMARY_REGEX.test(primaryType);
                           const looksPureAcademyOnly = /\b(academy|classes|institute|training|school)\b/i.test(name) && !/\b(parlou?r|salon|bridal|makeover|studio|artist)\b/i.test(name);
                           if (hasBridalSignal && !isPureEducationPrimary && !looksPureAcademyOnly) {
                                    return false;
                           }
                  }
                  return true;
         }

         return false;
}

export function inferBhojpurArea(address: string, query: string): string {
         const combined = `${address} ${query}`;
         for (const area of KNOWN_BHOJPUR_AREAS) {
                  if (new RegExp(`\\b${area}\\b`, 'i').test(combined)) {
                           return area === 'Arrah' ? 'Ara' : area === 'Behea' ? 'Bihiya' : area;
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
         let outArg = '';
         const mergeExisting = args.includes('--merge');

         for (const arg of args) {
                  if (arg.startsWith('--categories=')) {
                           categoriesArg = arg.slice('--categories='.length);
                  } else if (arg.startsWith('--limit=')) {
                           limitPerQuery = Math.max(1, Number(arg.slice('--limit='.length)) || 18);
                  } else if (arg.startsWith('--min-rating=')) {
                           minRating = Number(arg.slice('--min-rating='.length)) || 4.0;
                  } else if (arg.startsWith('--min-reviews=')) {
                           minReviews = Number(arg.slice('--min-reviews='.length)) || 5;
                  } else if (arg.startsWith('--out=')) {
                           outArg = arg.slice('--out='.length);
                  }
         }

         const requestedOrder = categoriesArg
                  .split(',')
                  .map((s) => s.trim().toLowerCase())
                  .filter(Boolean);

         const selectedConfigs =
                  categoriesArg.toLowerCase() === 'all'
                           ? CATEGORY_CONFIGS
                           : requestedOrder
                                      .map((catName) =>
                                               CATEGORY_CONFIGS.find((cfg) => cfg.category.toLowerCase() === catName)
                                      )
                                      .filter((cfg): cfg is CategoryConfig => Boolean(cfg));

         return { selectedConfigs, limitPerQuery, minRating, minReviews, mergeExisting, outArg };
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
                                    const detailUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(place.place_id)}&fields=name,formatted_address,formatted_phone_number,international_phone_number,rating,user_ratings_total,url,types&key=${encodeURIComponent(apiKey)}`;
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
                                                      types?: string[];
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
                                             primaryType: (detail.types || []).join(' ').replace(/_/g, ' '),
                                    });
                                    await sleep(150);
                           }
                  }
         }

         return rawResults;
}

async function dismissGoogleConsent(page: Page): Promise<void> {
         if (!/consent\.google\.com/i.test(page.url())) return;
         const btn = page
                  .locator('button[aria-label*="Reject all" i], button[aria-label*="Accept all" i], form button:has-text("Reject all"), form button:has-text("Accept all")')
                  .first();
         if ((await btn.count()) > 0) {
                  await btn.click().catch(() => {});
                  await page.waitForLoadState('domcontentloaded', { timeout: 20000 }).catch(() => {});
                  await randomDelay(1800, 2600);
         }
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
         const visitedPlaceUrls = new Set<string>();

         try {
                  for (const cfg of configs) {
                           for (const query of cfg.queries) {
                                    console.log(`🔎 [Playwright] Searching Google Maps: "${query}"`);
                                    const searchUrl = `https://www.google.com/maps/search/${encodeURIComponent(query)}?hl=en`;
                                    await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
                                    await randomDelay(2200, 3500);
                                    await dismissGoogleConsent(page);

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

                                    const newPlaceUrls = Array.from(placeUrls).filter((u) => !visitedPlaceUrls.has(u));
                                    console.log(`   Found ${placeUrls.size} place links (${newPlaceUrls.length} new), extracting details...`);

                                    for (const placeUrl of newPlaceUrls) {
                                             visitedPlaceUrls.add(placeUrl);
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

                                                               const categoryBtn = document.querySelector('button[jsaction*="category"], button.DkEaL');
                                                               const primaryType = categoryBtn?.textContent?.trim() || '';

                                                               return {
                                                                        name,
                                                                        rating,
                                                                        reviewCount,
                                                                        address,
                                                                        rawPhone: rawPhone.trim(),
                                                                        primaryType,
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
                                                               primaryType: details.primaryType,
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

async function loadExistingMongoVendors(): Promise<{
         phones: Set<string>;
         names: Set<string>;
         loaded: boolean;
}> {
         const phones = new Set<string>();
         const names = new Set<string>();
         if (!process.env.MONGO_URI) {
                  console.log('⚠️  MONGO_URI not set; skipping MongoDB deduplication in scrapeVendors.ts');
                  return { phones, names, loaded: false };
         }

         // eslint-disable-next-line @typescript-eslint/no-require-imports
         const Vendor = require('../models/Vendor');
         await mongoose.connect(process.env.MONGO_URI);
         try {
                  const docs = await Vendor.find({}).select('phone businessName').lean();
                  for (const doc of docs) {
                           const normPhone = normalizeIndianPhone(String(doc.phone || ''));
                           if (normPhone) phones.add(normPhone);
                           if (doc.phone) phones.add(String(doc.phone).trim());
                           const normName = normalizeBusinessName(String(doc.businessName || ''));
                           if (normName) names.add(normName);
                  }
                  console.log(`🔎 Loaded ${docs.length} existing MongoDB vendor(s) for deduplication (phone & normalized name)`);
                  return { phones, names, loaded: true };
         } finally {
                  await mongoose.disconnect();
         }
}

function cleanAndDeduplicate(
         rawListings: RawListing[],
         minRating: number,
         minReviews: number,
         existingDbPhones: Set<string>,
         existingDbNames: Set<string>
) {
         const stats = {
                  totalScraped: rawListings.length,
                  rejectedLowQuality: 0,
                  rejectedExcludedKeyword: 0,
                  rejectedInvalidPhone: 0,
                  rejectedOutsideArea: 0,
                  rejectedDuplicate: 0,
                  rejectedDbDuplicate: 0,
                  kept: 0,
         };

         const seenPhones = new Set<string>();
         const seenNames = new Set<string>();
         const cleanRecords: CleanVendorRecord[] = [];

         for (const item of rawListings) {
                  if (isExcludedNonWeddingBusiness(item.name, item.category, item.primaryType || '')) {
                           stats.rejectedExcludedKeyword++;
                           continue;
                  }

                  if (item.rating < minRating || item.reviewCount < minReviews) {
                           stats.rejectedLowQuality++;
                           continue;
                  }

                  // Strictly keep Ara / Bhojpur / Bhojpur PIN (8021xx-8023xx) listings
                  if (!isValidAraBhojpurAddress(item.address)) {
                           stats.rejectedOutsideArea++;
                           continue;
                  }

                  const normalizedPhone = normalizeIndianPhone(item.rawPhone);
                  if (!normalizedPhone) {
                           stats.rejectedInvalidPhone++;
                           continue;
                  }

                  const normName = normalizeBusinessName(item.name);
                  if (existingDbPhones.has(normalizedPhone) || (normName && existingDbNames.has(normName))) {
                           stats.rejectedDbDuplicate++;
                           continue;
                  }

                  if (seenPhones.has(normalizedPhone) || (normName && seenNames.has(normName))) {
                           stats.rejectedDuplicate++;
                           continue;
                  }

                  seenPhones.add(normalizedPhone);
                  if (normName) seenNames.add(normName);

                  cleanRecords.push({
                           name: item.name,
                           category: item.category,
                           area: item.area,
                           address: item.address,
                           phone: normalizedPhone,
                           rating: Number(item.rating.toFixed(1)),
                           reviewCount: item.reviewCount,
                           googleMapsUrl: item.googleMapsUrl,
                           placeholderImage: item.placeholderImage,
                           needsPhotos: true,
                           sourceQuery: item.sourceQuery,
                           ...(item.primaryType ? { primaryType: item.primaryType } : {}),
                  });
         }

         stats.kept = cleanRecords.length;
         return { cleanRecords, stats };
}

async function main() {
         const { selectedConfigs, limitPerQuery, minRating, minReviews, mergeExisting, outArg } = parseCliArgs();

         if (selectedConfigs.length === 0) {
                  console.error('❌ No matching categories found.');
                  process.exit(1);
         }

         console.log('🚀 Starting UtsavMate Vendor Discovery Pipeline');
         console.log(`   Categories: ${selectedConfigs.map((c) => c.category).join(', ')}`);
         console.log(`   Filters: rating >= ${minRating}, reviewCount >= ${minReviews}, valid 10-digit Indian phone, strict Ara/Bhojpur PIN 8021xx-8023xx`);

         const { phones: existingDbPhones, names: existingDbNames } = await loadExistingMongoVendors();

         const placesKey = process.env.GOOGLE_PLACES_API_KEY;
         const rawListings = placesKey
                  ? await scrapeWithGooglePlacesApi(placesKey, selectedConfigs, limitPerQuery)
                  : await scrapeWithPlaywright(selectedConfigs, limitPerQuery);

         const { cleanRecords: newRecords, stats } = cleanAndDeduplicate(
                  rawListings,
                  minRating,
                  minReviews,
                  existingDbPhones,
                  existingDbNames
         );

         const repoRoot = path.resolve(__dirname, '../..');
         const dataDir = path.join(repoRoot, 'data');
         fs.mkdirSync(dataDir, { recursive: true });

         const jsonPath = outArg
                  ? path.resolve(repoRoot, outArg)
                  : path.join(dataDir, 'vendors_ready.json');
         const csvPath = jsonPath.replace(/\.json$/i, '.csv');

         let cleanRecords = newRecords;
         if (mergeExisting && fs.existsSync(jsonPath)) {
                  const existing: CleanVendorRecord[] = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
                  const mergedMap = new Map<string, CleanVendorRecord>();
                  const mergedNames = new Set<string>();
                  for (const rec of existing) {
                           mergedMap.set(rec.phone, rec);
                           mergedNames.add(normalizeBusinessName(rec.name));
                  }
                  for (const rec of newRecords) {
                           const nn = normalizeBusinessName(rec.name);
                           if (!mergedMap.has(rec.phone) && !mergedNames.has(nn)) {
                                    mergedMap.set(rec.phone, rec);
                                    mergedNames.add(nn);
                           }
                  }
                  cleanRecords = Array.from(mergedMap.values());
         }

         // Sort highest rated & most reviewed first
         cleanRecords.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);

         fs.mkdirSync(path.dirname(jsonPath), { recursive: true });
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
         console.log(`   Total raw listings inspected   : ${stats.totalScraped}`);
         console.log(`   Skipped (excluded keywords)    : ${stats.rejectedExcludedKeyword}`);
         console.log(`   Skipped (rating < ${minRating} or reviews < ${minReviews}) : ${stats.rejectedLowQuality}`);
         console.log(`   Skipped (outside Ara/Bhojpur)  : ${stats.rejectedOutsideArea}`);
         console.log(`   Skipped (invalid/dummy phone)  : ${stats.rejectedInvalidPhone}`);
         console.log(`   Skipped (already in MongoDB)   : ${stats.rejectedDbDuplicate}`);
         console.log(`   Skipped (batch duplicates)     : ${stats.rejectedDuplicate}`);
         console.log(`   ✅ New ready from this run     : ${stats.kept}`);
         console.log(`   📦 Total saved in output       : ${cleanRecords.length}`);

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
