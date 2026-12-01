import { pageMetadata } from '@/lib/seo';
import { RequestPage } from '@/features/enquiries/request-page';
export const metadata = pageMetadata(
  '/bulk-quote',
  'Request a Bulk Spare Parts Quotation',
  'Share quantities and part requirements for your laundry operation and request a consolidated quotation from the Megha sales team.',
);
export default function Page() {
  return <RequestPage />;
}
