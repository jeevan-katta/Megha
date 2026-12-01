import { pageMetadata } from '@/lib/seo';
import { IndustriesPage } from '@/features/corporate/detail-pages';
export const metadata = pageMetadata(
  '/industries',
  'Laundry Solutions by Industry',
  'Plan laundry equipment for hotels, hospitals, garment units, hostels, dry cleaners and commercial laundries. Explore the needs of each operation.',
);
export default function Page() {
  return <IndustriesPage />;
}
