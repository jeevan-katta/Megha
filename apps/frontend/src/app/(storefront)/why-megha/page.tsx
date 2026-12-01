import { pageMetadata } from '@/lib/seo';
import { CompanyPage } from '@/features/corporate/detail-pages';
export const metadata = pageMetadata(
  '/why-megha',
  'Why Choose Megha for Your Commercial Laundry',
  'See how Megha helps compare equipment options, plan installation, identify spare parts and organise service for your commercial laundry.',
);
export default function Page() {
  return <CompanyPage kind="why-megha" />;
}
