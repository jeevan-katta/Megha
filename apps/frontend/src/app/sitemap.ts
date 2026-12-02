import { resourceGuides } from '@/features/content/resource-guides';
import { serverCatalogue, serverPublishedPaths, siteUrl } from '@/lib/server-api';
import type { MetadataRoute } from 'next';
import { families, industries, corporateServices } from '@/features/corporate/content';
import { companyDocuments, libraryPath } from '@/features/corporate/company-documents';

// Rebuilt hourly from the public catalogue so new products appear without a deploy.
export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [catalogue, published] = await Promise.all([serverCatalogue(), serverPublishedPaths()]);
  const pages = [
    '',
    '/shop',
    '/why-megha',
    '/support',
    '/industries',
    ...families.map((i) => '/machines/' + i.slug),
    ...industries.map((i) => '/industries/' + i.slug),
    ...corporateServices
      .filter((i) => !catalogue?.services.some((s) => s.slug === i.slug))
      .map((i) => '/services/' + i.slug),
    '/spare-parts',
    '/machines',
    '/services',
    '/find-my-spare',
    '/bulk-quote',
    '/contact',
    '/about',
    ...companyDocuments.map((item) => libraryPath + '/' + item.slug),
    '/faq',
    ...resourceGuides.map((g) => '/resources/' + g.slug),
    ...(published || []).map(
      (p) => (p.section === 'policy' ? '/policies/' : '/resources/') + p.slug,
    ),
  ];
  const entries = [
    ...pages.map((path) => ({ url: siteUrl + path })),
    ...(catalogue?.categories ?? []).map((c) => ({ url: siteUrl + '/spare-parts/' + c.slug })),
    ...(catalogue?.products ?? []).map((p) => ({ url: siteUrl + '/product/' + p.slug })),
    ...(catalogue?.machines ?? []).map((m) => ({ url: siteUrl + '/machines/' + m.slug })),
    ...(catalogue?.services ?? []).map((s) => ({ url: siteUrl + '/services/' + s.slug })),
  ];
  return Array.from(new Map(entries.map((entry) => [entry.url, entry])).values());
}
