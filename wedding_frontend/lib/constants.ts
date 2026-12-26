export interface CategoryMeta {
         name: string;
         slug: string;
         emoji: string;
         color: string;
         border: string;
         iconColor: string;
         placeholderGradient: string;
}

export const CATEGORIES: CategoryMeta[] = [
         {
                  name: 'Marriage Hall / Lawn',
                  slug: 'marriage-hall-lawn',
                  emoji: '🏛️',
                  color: 'from-blue-50 to-blue-100',
                  border: 'border-blue-100',
                  iconColor: 'text-blue-600',
                  placeholderGradient: 'from-blue-100 to-blue-200',
         },
         {
                  name: 'Car & Vehicle Rent',
                  slug: 'car-vehicle-rent',
                  emoji: '🚗',
                  color: 'from-emerald-50 to-emerald-100',
                  border: 'border-emerald-100',
                  iconColor: 'text-emerald-600',
                  placeholderGradient: 'from-emerald-100 to-emerald-200',
         },
         {
                  name: 'Decoration',
                  slug: 'decoration',
                  emoji: '🌸',
                  color: 'from-rose-50 to-rose-100',
                  border: 'border-rose-100',
                  iconColor: 'text-rose-600',
                  placeholderGradient: 'from-rose-100 to-rose-200',
         },
         {
                  name: 'Catering',
                  slug: 'catering',
                  emoji: '🍽️',
                  color: 'from-orange-50 to-orange-100',
                  border: 'border-orange-100',
                  iconColor: 'text-orange-600',
                  placeholderGradient: 'from-orange-100 to-orange-200',
         },
         {
                  name: 'Photography & Video',
                  slug: 'photography-video',
                  emoji: '📸',
                  color: 'from-sky-50 to-sky-100',
                  border: 'border-sky-100',
                  iconColor: 'text-sky-600',
                  placeholderGradient: 'from-sky-100 to-sky-200',
         },
         {
                  name: 'Band / DJ / Orchestra',
                  slug: 'band-dj-orchestra',
                  emoji: '🎺',
                  color: 'from-purple-50 to-purple-100',
                  border: 'border-purple-100',
                  iconColor: 'text-purple-600',
                  placeholderGradient: 'from-purple-100 to-purple-200',
         },
         {
                  name: 'Makeup Artist',
                  slug: 'makeup-artist',
                  emoji: '💄',
                  color: 'from-fuchsia-50 to-fuchsia-100',
                  border: 'border-fuchsia-100',
                  iconColor: 'text-fuchsia-600',
                  placeholderGradient: 'from-fuchsia-100 to-fuchsia-200',
         },
         {
                  name: 'Pandit & Ritual Services',
                  slug: 'pandit-ritual-services',
                  emoji: '🕉️',
                  color: 'from-amber-50 to-amber-100',
                  border: 'border-amber-100',
                  iconColor: 'text-amber-600',
                  placeholderGradient: 'from-amber-100 to-amber-200',
         },
         {
                  name: 'Wedding Cards & Printing',
                  slug: 'wedding-cards-printing',
                  emoji: '💌',
                  color: 'from-indigo-50 to-indigo-100',
                  border: 'border-indigo-100',
                  iconColor: 'text-indigo-600',
                  placeholderGradient: 'from-indigo-100 to-indigo-200',
         },
         {
                  name: 'Mehendi Artist',
                  slug: 'mehendi-artist',
                  emoji: '🌿',
                  color: 'from-teal-50 to-teal-100',
                  border: 'border-teal-100',
                  iconColor: 'text-teal-600',
                  placeholderGradient: 'from-teal-100 to-teal-200',
         },
         {
                  name: 'Gol-Gappa / Chaat Counter',
                  slug: 'gol-gappa-chaat-counter',
                  emoji: '🥘',
                  color: 'from-yellow-50 to-yellow-100',
                  border: 'border-yellow-100',
                  iconColor: 'text-yellow-600',
                  placeholderGradient: 'from-yellow-100 to-yellow-200',
         },
         {
                  name: 'Ice-Cream / Sweets Stall',
                  slug: 'ice-cream-sweets-stall',
                  emoji: '🍦',
                  color: 'from-pink-50 to-pink-100',
                  border: 'border-pink-100',
                  iconColor: 'text-pink-600',
                  placeholderGradient: 'from-pink-100 to-pink-200',
         },
];

export const SLUG_TO_CATEGORY: Record<string, string> = Object.fromEntries(
         CATEGORIES.map((c) => [c.slug, c.name])
);

export const CATEGORY_TO_SLUG: Record<string, string> = Object.fromEntries(
         CATEGORIES.map((c) => [c.name, c.slug])
);

export function getCategoryEmoji(category: string): string {
         const match = CATEGORIES.find((c) => c.name === category);
         if (match) return match.emoji;
         if (category === 'Marriage Hall') return '🏛️';
         if (category === 'Gol-Gappa/Chaat') return '🥘';
         if (category === 'Ice-Cream Stalls') return '🍦';
         if (category === 'Band/DJ/Orchestra') return '🎺';
         return '🎊';
}

export function getCategoryGradient(category: string): string {
         const match = CATEGORIES.find((c) => c.name === category);
         if (match) return match.placeholderGradient;
         return 'from-gray-100 to-gray-200';
}

export const BHOJPUR_BLOCKS = [
         'Ara',
         'Sandesh',
         'Shahpur',
         'Koilwar',
         'Tarari',
         'Piro',
         'Jagdishpur',
         'Bihiya',
];

export const siteConfig = {
         supportPhone: "9135173003",
         supportPhoneDisplay: "+91 91351-73003",
         whatsappLink: "https://wa.me/919135173003",
         vendorPortalUrl: "https://vendor.utsavmate.in",
         API_BASE: process.env.NEXT_PUBLIC_API_URL ||
                  (typeof window !== 'undefined' &&
                           (window.location.hostname === 'localhost' ||
                                    window.location.hostname === '127.0.0.1' ||
                                    /^192\.168\./.test(window.location.hostname) ||
                                    /^10\./.test(window.location.hostname) ||
                                    /^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$/.test(window.location.hostname))
                           ? `${window.location.protocol}//${window.location.hostname}:5000`
                           : 'https://functionwale.onrender.com'),
         weddingServices: CATEGORIES.map((c) => c.name),
};
