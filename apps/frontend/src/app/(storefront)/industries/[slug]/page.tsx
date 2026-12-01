import { pageMetadata } from '@/lib/seo';
import { IndustriesPage } from '@/features/corporate/detail-pages';
import { industries } from '@/features/corporate/content';
import { serverContent } from '@/lib/server-api';
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = industries.find((i) => i.slug === slug);
  if (!item) return { robots: { index: false }, title: 'Laundry industries' };
  const cms = await serverContent('industry', slug);
  return pageMetadata(
    '/industries/' + slug,
    cms?.title || item.name + ' laundry solutions',
    cms?.description || item.intro,
    item.image,
  );
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <IndustriesPage slug={slug} />;
}
