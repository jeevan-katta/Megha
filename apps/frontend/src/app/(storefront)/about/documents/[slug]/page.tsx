import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Download } from 'lucide-react';
import { companyDocuments, libraryPath } from '@/features/corporate/company-documents';
import { DocumentReader } from '@/features/corporate/document-reader';
import { LeadButton } from '@/features/corporate/lead-form';
import { pageMetadata } from '@/lib/seo';
import { StructuredData } from '@/components/structured-data';
import { siteUrl } from '@/lib/server-api';
import d from '@/features/corporate/documents.module.css';
import s from '@/features/corporate/corporate.module.css';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return companyDocuments.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const document = companyDocuments.find((item) => item.slug === slug);
  if (!document) notFound();
  return pageMetadata(
    libraryPath + '/' + slug,
    document.title,
    document.description,
    document.cover,
  );
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const document = companyDocuments.find((item) => item.slug === slug);
  if (!document) notFound();
  return (
    <article className={d.document}>
      <StructuredData
        value={{
          '@type': 'DigitalDocument',
          name: document.title,
          description: document.description,
          url: siteUrl + libraryPath + '/' + slug,
          inLanguage: 'en',
          encoding: {
            '@type': 'MediaObject',
            contentUrl: siteUrl + document.file,
            encodingFormat: document.file.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg',
          },
        }}
      />
      <nav aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/about#credentials">About Megha</Link> / Documents
      </nav>
      <h1>{document.title}</h1>
      <p className={d.intro}>{document.description}</p>
      <div className={d.columns}>
        <DocumentReader key={slug} document={document} />
        <aside className={d.side}>
          <h2>{document.facts.length ? 'Document details' : 'Equipment and spare parts'}</h2>
          {document.facts.length ? (
            <dl>
              {document.facts.map(([term, text]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p>
              Pages 2–7 cover equipment selection. Pages 8–11 illustrate spare parts and industrial
              irons. For a quotation, tell us the equipment, load or part number you are interested
              in.
            </p>
          )}
          <a className={d.download} href={document.file} download>
            <Download size={18} />
            {document.file.endsWith('.pdf')
              ? 'Download full brochure (PDF)'
              : 'Download certificate scan (JPG)'}
          </a>
          <div className={s.actions}>
            <LeadButton
              context={
                document.facts.length
                  ? {
                      type: 'CONSULTATION',
                      interest: document.title + ' – current procurement documents',
                    }
                  : { type: 'MACHINE_QUOTE', interest: 'Equipment catalogue enquiry' }
              }
            >
              {document.facts.length ? 'Request current documents' : 'Ask about equipment'}
            </LeadButton>
          </div>
          <h2>More from Megha</h2>
          {companyDocuments
            .filter((item) => item.slug !== slug)
            .map((item) => (
              <Link key={item.slug} href={libraryPath + '/' + item.slug}>
                {item.title}
              </Link>
            ))}
        </aside>
      </div>
    </article>
  );
}
