import { pageMetadata } from '@/lib/seo';
import { MachineDetail } from '@/features/corporate/detail-pages';
import { families } from '@/features/corporate/content';
import { serverContent, serverCatalogue } from '@/lib/server-api';
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [cms, catalogue] = await Promise.all([
    serverContent('machine-category', slug),
    serverCatalogue(),
  ]);
  const family = families.find((i) => i.slug === slug);
  const item = family || catalogue?.machines.find((i) => i.slug === slug);
  if (!item) return { robots: { index: false }, title: 'Machine details' };
  return pageMetadata(
    '/machines/' + slug,
    (family && cms?.title) || item.name,
    (family && cms?.description) || item.description,
    item.image,
  );
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <MachineDetail slug={slug} />;
}
