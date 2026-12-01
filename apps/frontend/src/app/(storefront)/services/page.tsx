import { pageMetadata } from '@/lib/seo';
import { ServicesPage } from '@/features/corporate/detail-pages';
export const metadata = pageMetadata(
  '/services',
  'Industrial Laundry Installation, Repairs and Maintenance',
  'Explore commissioning, repair, AMC, CMC, laundry planning and operator training. Send your machine details to arrange service with Megha.',
);
export default function Page() {
  return <ServicesPage />;
}
