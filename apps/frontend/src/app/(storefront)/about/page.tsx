import { pageMetadata } from '@/lib/seo';
import { CompanyPage } from '@/features/corporate/detail-pages';
export const metadata = pageMetadata(
  '/about',
  'About Megha | Industrial Laundry Manufacturing in Hyderabad',
  'Explore the history of Megha Laundry Equipment in Hyderabad, review its Udyam and ISO 9001:2015 records, and request quality documents for your project.',
);
export default function Page() {
  return <CompanyPage kind="about" />;
}
