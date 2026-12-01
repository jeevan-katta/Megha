import { pageMetadata } from '@/lib/seo';
import { RequestPage } from '@/features/enquiries/request-page';
export const metadata = pageMetadata(
  '/find-my-spare',
  'Identify a Laundry Machine Spare Part',
  'Send a photo, model number or description to get help identifying a replacement part for commercial laundry equipment.',
);
export default function Page() {
  return <RequestPage />;
}
