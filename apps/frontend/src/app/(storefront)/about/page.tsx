import { pageMetadata } from '@/lib/seo';
import { CompanyPage } from '@/features/corporate/detail-pages';
export const metadata = pageMetadata(
  '/about',
  'About Megha | Industrial Laundry Manufacturing in Hyderabad',
  'Meet the Hyderabad laundry equipment manufacturer established in 2004. Explore its equipment range, manufacturing background and support for commercial laundries.',
);
export default function Page() {
  return <CompanyPage kind="about" />;
}
