import { notFound } from 'next/navigation';
import { PageTitle } from '@/components/layout/page-title';
import { ButtonLink } from '@/components/ui/button-link';
import { resourceGuides } from '@/features/content/resource-guides';
import { serverContent } from '@/lib/server-api';
import { pageMetadata } from '@/lib/seo';
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = resourceGuides.find((g) => g.slug === slug);
  const cms = await serverContent('resource', slug);
  if (!guide && !cms) return { title: 'Resource', robots: { index: false } };
  return pageMetadata(
    '/resources/' + slug,
    cms?.title || guide!.title,
    cms?.description || guide!.summary,
    guide ? '/assets/article-' + slug + '.webp' : undefined,
  );
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const guide = resourceGuides.find((g) => g.slug === slug);
  const cms = await serverContent('resource', slug);
  if (!guide && !cms) notFound();
  return (
    <article className="container page">
      <PageTitle title={cms?.title || guide!.title} />
      <div className="panel prose">
        {cms ? (
          <p style={{ whiteSpace: 'pre-wrap' }}>{cms.description}</p>
        ) : (
          <>
            <p>{guide!.summary}</p>
            {guide!.paragraphs.map(([title, body]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            ))}
          </>
        )}
        {guide && <ButtonLink href={guide.path}>{guide.cta}</ButtonLink>}
      </div>
    </article>
  );
}
