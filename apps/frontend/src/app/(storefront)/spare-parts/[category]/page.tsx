import { pageMetadata } from '@/lib/seo';
import { serverCatalogue } from '@/lib/server-api';
import type { Metadata } from 'next';
import { CatalogueBoundary } from '@/components/layout/catalogue-boundary';
import { CataloguePage } from '@/features/catalogue/catalogue-page';
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const item = (await serverCatalogue())?.categories.find((c) => c.slug === category);
  if (!item) return { title: 'Spare parts', robots: { index: false } };
  return pageMetadata(
    '/spare-parts/' + category,
    /parts$/i.test(item.name) ? item.name : item.name + ' Spare Parts',
    'Browse ' +
      item.name +
      ' for industrial laundry equipment. Compare available parts and match the model or part number before ordering.',
    item.image,
  );
}
// Data for this page loads in the browser, so its server output holds no catalogue or customer
// data. Rendering each path once on first visit and caching it lets links fully prefetch it.
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}
export default function Page() {
  return (
    <CatalogueBoundary>
      <CataloguePage />
    </CatalogueBoundary>
  );
}
