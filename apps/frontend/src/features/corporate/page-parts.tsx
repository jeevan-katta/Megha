import Image from 'next/image';
import { siteUrl } from '@/lib/server-api';
import { StructuredData } from '@/components/structured-data';
import Link from 'next/link';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import type { Machine } from '@megha/types';
import type { ReactNode } from 'react';
import { LeadButton, type LeadContext } from './lead-form';
import s from './corporate.module.css';
export function PageHero({
  title,
  path,
  description,
  eyebrow = 'MEGHA LAUNDRY EQUIPMENT',
  photo,
  context,
  children,
}: {
  title: string;
  path: string;
  description: string;
  eyebrow?: string;
  photo?: string;
  context?: LeadContext;
  children?: ReactNode;
}) {
  const sectionPath = '/' + path.split('/')[1];
  const parent =
    path !== sectionPath
      ? { path: sectionPath, label: sectionPath.slice(1).replace(/^./, (c) => c.toUpperCase()) }
      : null;
  const crumbs = [
    { path: '/', label: 'Home' },
    ...(parent ? [parent] : []),
    { path, label: title },
  ];
  return (
    <section className={s.pageHero}>
      <StructuredData
        value={{
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.label,
            item: siteUrl + c.path,
          })),
        }}
      />
      <Image
        src={
          photo ||
          (context?.type === 'SERVICE' || context?.type === 'TECHNICAL_SUPPORT'
            ? '/assets/editorial/workshop.webp'
            : '/assets/editorial/laundry-editorial.webp')
        }
        alt=""
        fill
        priority
        sizes="100vw"
      />
      <nav className={s.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <ChevronRight size={12} />
        {parent && (
          <>
            <Link href={parent.path}>{parent.label}</Link>
            <ChevronRight size={12} />
          </>
        )}
        <span aria-current="page">{title}</span>
      </nav>
      {eyebrow.toLowerCase() !== title.toLowerCase() && <p className={s.eyebrow}>{eyebrow}</p>}
      <h1>{title}</h1>
      <p>{description}</p>
      {context && (
        <div className={s.actions}>
          <LeadButton context={context}>
            {context.type === 'SERVICE'
              ? 'Request service'
              : context.type === 'MACHINE_QUOTE'
                ? 'Request a quotation'
                : 'Talk to an expert'}
          </LeadButton>
          {children}
        </div>
      )}
    </section>
  );
}
export function MachineCards({ machines }: { machines: Machine[] }) {
  return machines.length ? (
    <div className={s.machineGrid}>
      {machines.map((m) => (
        <article className={s.machineCard} key={m._id}>
          <Link className={s.machineImage} href={'/machines/' + m.slug}>
            <Image src={m.image} alt={m.name} fill sizes="(max-width:1000px) 42vw, 22vw" />
          </Link>
          <h3>
            <Link href={'/machines/' + m.slug}>{m.name}</Link>
          </h3>
          <small>Configuration by quotation</small>
          <Link href={'/machines/' + m.slug} className={s.textLink}>
            Explore machine <ArrowUpRight size={16} />
          </Link>
        </article>
      ))}
    </div>
  ) : (
    <div className={s.notice}>
      Discuss your required configuration with our team. Current models and availability will be
      confirmed in your quotation.
      <div className={s.actions}>
        <LeadButton context={{ type: 'MACHINE_QUOTE' }}>Request a quotation</LeadButton>
      </div>
    </div>
  );
}
