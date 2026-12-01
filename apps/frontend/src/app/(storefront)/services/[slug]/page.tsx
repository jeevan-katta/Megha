import { pageMetadata } from '@/lib/seo';
import { ServicesPage } from '@/features/corporate/detail-pages';
import { corporateServices } from '@/features/corporate/content';
import { serverContent, serverCatalogue } from '@/lib/server-api';
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [cms, catalogue] = await Promise.all([serverContent('service', slug), serverCatalogue()]);
  const item =
    corporateServices.find((i) => i.slug === slug) ||
    catalogue?.services.find((i) => i.slug === slug);
  if (!item) return { robots: { index: false }, title: 'Service details' };
  return pageMetadata(
    '/services/' + slug,
    cms?.title || item.name,
    cms?.description || item.description,
    item.image,
  );
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServicesPage slug={slug} />;
}
