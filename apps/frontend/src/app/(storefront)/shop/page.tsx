import { pageMetadata } from '@/lib/seo';
import { Home } from '@/features/home/home-page';
export const metadata = pageMetadata(
  '/shop',
  'Shop Industrial Laundry Spare Parts and Equipment',
  'Shop spare parts for commercial washers, dryers, hydro extractors and finishing equipment. Browse categories, check model compatibility and order online.',
);
export default function Page() {
  return <Home />;
}
