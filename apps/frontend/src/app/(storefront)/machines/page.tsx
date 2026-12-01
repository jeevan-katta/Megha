import { pageMetadata } from '@/lib/seo';
import { MachinesOverview } from '@/features/corporate/detail-pages';
export const metadata = pageMetadata(
  '/machines',
  'Commercial Washing, Drying and Finishing Machines',
  'Compare washing, extraction, drying, dry cleaning, ironing, steam and folding equipment. View available machine specifications and request a quotation.',
);
export default function Page() {
  return <MachinesOverview />;
}
