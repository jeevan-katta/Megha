import { pageMetadata } from '@/lib/seo';
import { CompanyPage } from '@/features/corporate/detail-pages';
export const metadata = pageMetadata(
  '/support',
  'Laundry Machine Technical Support and Spare Parts Help',
  'Identify a spare part, request a machine manual, follow an order or get technical assistance for your commercial laundry equipment.',
);
export default function Page() {
  return <CompanyPage kind="support" />;
}
