import { pageMetadata } from '@/lib/seo';
import { Information } from '@/features/content/information-page';
export const metadata = pageMetadata(
  '/faq',
  'Laundry Equipment and Spare Parts FAQs',
  'Find answers about machine selection, compatible spare parts, service requests and ordering from Megha Laundry Equipment.',
);
export default function Page() {
  return <Information />;
}
