import { siteConfig } from './constants';

export interface FaqAction {
         label: string;
         href: string;
         external?: boolean;
         variant?: 'gold' | 'whatsapp' | 'outline';
}

export interface FaqMatch {
         id: string;
         reply: string;
         actions?: FaqAction[];
}

export interface QuickChip {
         label: string;
         mode: 'local' | 'ai';
}

export const QUICK_CHIPS: QuickChip[] = [
         { label: 'Marriage Halls in Ara', mode: 'local' },
         { label: 'Caterers & Decorators', mode: 'local' },
         { label: 'How to book a vendor?', mode: 'local' },
         { label: 'Register as a Vendor', mode: 'local' },
         { label: 'Contact / WhatsApp', mode: 'local' },
         { label: 'Wedding Budget Estimate', mode: 'ai' },
];

const FAQ_ENTRIES: Array<{
         id: string;
         exactChip?: string;
         keywords: RegExp;
         excludeIfComplex?: RegExp;
         reply: string;
         actions: FaqAction[];
}> = [
         {
                  id: 'marriage-halls',
                  exactChip: 'marriage halls in ara',
                  keywords: /\b(marriage hall|banquet|lawn|vatika|vivah bhawan|venue|hall in ara)\b/i,
                  excludeIfComplex: /\b(budget|cost|kitna|price|lakh|compare|checklist|plan|guests?)\b/i,
                  reply:
                           'Ara aur Bhojpur ke verified Marriage Halls & Lawns aap yahan dekh sakte hain — capacity, parking, rooms aur per-plate / venue rent pricing ke saath:',
                  actions: [
                           {
                                    label: 'Browse Marriage Halls in Ara →',
                                    href: '/vendors?serviceCategory=Marriage%20Hall%20%2F%20Lawn',
                                    variant: 'gold',
                           },
                  ],
         },
         {
                  id: 'caterers-decorators',
                  exactChip: 'caterers & decorators',
                  keywords: /\b(cater|catering|halwai|decorator|decoration|mandap|stage|florist|food stall)\b/i,
                  excludeIfComplex: /\b(budget|menu|per plate|cost|kitna|lakh|checklist|plan)\b/i,
                  reply:
                           'Aap Ara & Bhojpur ke top verified Caterers aur Wedding Decorators directly categories mein explore kar sakte hain:',
                  actions: [
                           {
                                    label: 'Explore Caterers →',
                                    href: '/vendors?serviceCategory=Catering',
                                    variant: 'gold',
                           },
                           {
                                    label: 'Explore Decorators →',
                                    href: '/vendors?serviceCategory=Decoration',
                                    variant: 'outline',
                           },
                  ],
         },
         {
                  id: 'how-to-book',
                  exactChip: 'how to book a vendor?',
                  keywords: /\b(how to book|book a vendor|booking process|kaise book|book kaise|quote kaise)\b/i,
                  reply:
                           'UtsavMate par vendor book karna 3 easy steps mein hota hai:\n\n1. **Browse & Compare:** Apni category aur block (Ara, Koilwar, Piro, Jagdishpur, etc.) choose karke portfolios aur starting price dekhein.\n2. **Send Free Enquiry:** Vendor profile par "WhatsApp" / "Request Availability" click karein ya "Plan Wedding" form bharein.\n3. **Confirm Directly:** Verified vendor ya hamare Ara local desk se best quote finalize karein!',
                  actions: [
                           {
                                    label: 'Get Free Quotes →',
                                    href: '/plan-wedding',
                                    variant: 'gold',
                           },
                           {
                                    label: 'Browse All Vendors',
                                    href: '/vendors',
                                    variant: 'outline',
                           },
                  ],
         },
         {
                  id: 'register-vendor',
                  exactChip: 'register as a vendor',
                  keywords: /\b(register as a vendor|vendor signup|vendor login|join utsavmate|list my business|apna business|vendor registration)\b/i,
                  reply:
                           'Agar aap Ara/Bhojpur mein wedding service provide karte hain, to UtsavMate Vendor Portal par free register karein aur verified leads paayein:',
                  actions: [
                           {
                                    label: 'Vendor Signup →',
                                    href: `${siteConfig.vendorPortalUrl}/signup`,
                                    external: true,
                                    variant: 'gold',
                           },
                           {
                                    label: 'Vendor Login',
                                    href: `${siteConfig.vendorPortalUrl}/login`,
                                    external: true,
                                    variant: 'outline',
                           },
                  ],
         },
         {
                  id: 'contact-whatsapp',
                  exactChip: 'contact / whatsapp',
                  keywords: /\b(contact|whatsapp|phone number|call|helpline|support|talk to human|talk on whatsapp|customer care)\b/i,
                  reply: `Aap hamari Ara & Bhojpur wedding support team se seedha WhatsApp ya call (${siteConfig.supportPhoneDisplay}) par baat kar sakte hain:`,
                  actions: [
                           {
                                    label: 'Chat on WhatsApp',
                                    href: `${siteConfig.whatsappLink}?text=${encodeURIComponent('Hi UtsavMate, I need help planning a wedding in Ara/Bhojpur.')}`,
                                    external: true,
                                    variant: 'whatsapp',
                           },
                           {
                                    label: `Call ${siteConfig.supportPhoneDisplay}`,
                                    href: `tel:${siteConfig.supportPhone}`,
                                    external: true,
                                    variant: 'outline',
                           },
                  ],
         },
];

/**
 * Match simple FAQ queries and quick-reply chips locally (0 Gemini API calls).
 * Returns null for custom/complex queries so they route to Layer 2 (/api/assistant).
 */
export function matchLocalFaqReply(rawInput: string): FaqMatch | null {
         const normalized = rawInput.trim().toLowerCase();
         if (!normalized) return null;

         // 1. Exact quick-chip match always resolves locally when configured
         const exactMatch = FAQ_ENTRIES.find((entry) => entry.exactChip === normalized);
         if (exactMatch) {
                  return {
                           id: exactMatch.id,
                           reply: exactMatch.reply,
                           actions: exactMatch.actions,
                  };
         }

         // 2. Keyword match for simple queries (skip if user asks a complex planning/budget question)
         for (const entry of FAQ_ENTRIES) {
                  if (entry.keywords.test(normalized)) {
                           if (entry.excludeIfComplex && entry.excludeIfComplex.test(normalized)) {
                                    return null;
                           }
                           // Only match short/simple intent queries locally; longer custom prompts go to Gemini
                           if (normalized.split(/\s+/).length <= 8) {
                                    return {
                                             id: entry.id,
                                             reply: entry.reply,
                                             actions: entry.actions,
                                    };
                           }
                  }
         }

         return null;
}
