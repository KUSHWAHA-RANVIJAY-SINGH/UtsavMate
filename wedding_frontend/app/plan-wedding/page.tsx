import type { Metadata } from 'next';
import PlanWeddingClient from './PlanWeddingClient';

export const metadata: Metadata = {
         title: 'Plan Your Wedding in Ara – Free Vendor Quotes',
         description:
                  'Get free quotes from verified wedding vendors in Ara and Bhojpur. Share your requirements and let our experts help you plan your dream wedding.',
         alternates: {
                  canonical: '/plan-wedding',
         },
};

export default function PlanWeddingPage() {
         return <PlanWeddingClient />;
}
