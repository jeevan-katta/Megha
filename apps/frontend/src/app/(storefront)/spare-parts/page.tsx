import { pageMetadata } from '@/lib/seo';
import { CatalogueBoundary } from '@/components/layout/catalogue-boundary';
import { CataloguePage } from '@/features/catalogue/catalogue-page';
export const metadata = pageMetadata(
  '/spare-parts',
  'Industrial Laundry Spare Parts',
  'Find replacement valves, belts, switches, elements and mechanical parts for industrial laundry equipment. Search by name, category or part number.',
);
export default function Page() {
  return (
    <CatalogueBoundary>
      <CataloguePage />
    </CatalogueBoundary>
  );
}
