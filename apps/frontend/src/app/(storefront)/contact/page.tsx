import { pageMetadata } from '@/lib/seo';
import { CompanyPage } from '@/features/corporate/detail-pages';
export const metadata = pageMetadata(
  '/contact',
  'Contact Sales and Technical Support in Secunderabad',
  'Reach Megha by phone or email, find the Secunderabad office and discuss machine quotations, spare parts, service or a laundry project.',
);
export default function Page() {
  return <CompanyPage kind="contact" />;
}
