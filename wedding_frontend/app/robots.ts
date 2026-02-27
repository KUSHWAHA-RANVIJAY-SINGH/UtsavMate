import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
         return {
                  rules: {
                           userAgent: '*',
                           allow: '/',
                           disallow: ['/admin/', '/debug/'], // Prevent crawling of internal routes if any exist in the future
                  },
                  sitemap: 'https://utsavmate.in/sitemap.xml',
         };
}
