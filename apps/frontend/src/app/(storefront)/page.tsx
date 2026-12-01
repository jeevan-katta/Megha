import { pageMetadata } from '@/lib/seo';
import { CorporateHome } from '@/features/corporate/home-page';
export const metadata = pageMetadata(
  '/',
  'Industrial Laundry Equipment Manufacturer in Hyderabad',
  'Explore commercial washers, tumble dryers, flatwork ironers and industrial laundry services from Megha. Discuss a new laundry or request a machine quotation.',
);
export default function Page() {
  return <CorporateHome />;
}
