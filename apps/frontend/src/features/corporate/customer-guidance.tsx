import Link from 'next/link';
import Image from 'next/image';
import { companyDocuments, libraryPath } from './company-documents';
import d from './documents.module.css';
import { ArrowUpRight } from 'lucide-react';
import type { BuyerGuide } from './buyer-guides';
import { LeadButton } from './lead-form';
import s from './corporate.module.css';
import g from './guidance.module.css';

export function CustomerGuide({ guide }: { guide: BuyerGuide }) {
  return (
    <section className={g.guide} aria-labelledby="buyer-guide">
      <div>
        <h2 id="buyer-guide">{guide.heading}</h2>
        <p>{guide.intro}</p>
      </div>
      <dl>
        {guide.notes.map(([term, description]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function CompanyCredentials({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className={g.credentials} aria-labelledby="credentials">
      <h2 id="credentials">
        {detailed ? 'Our milestones and quality credentials' : 'Megha milestones & certification'}
      </h2>
      <dl>
        <div>
          <dt>2004</dt>
          <dd>
            Megha traces its beginnings to a group of engineers in Hyderabad working on equipment
            for professional laundries.
          </dd>
        </div>
        <div>
          <dt>Udyam registration</dt>
          <dd>
            Megha Laundry Equipment’s Udyam certificate records its registration on 5 May 2021.
            {detailed &&
              ' The document identifies the enterprise in Secunderabad, Telangana, for buyers matching supplier records.'}
          </dd>
        </div>
        <div>
          <dt>ISO 9001:2015</dt>
          <dd>
            The published quality management certificate was issued on 30 May 2022 and lists an
            expiry of 29 May 2025.
            {detailed &&
              ' Its scope included industrial laundry and garment-finishing machinery, spare parts and annual maintenance services.'}
          </dd>
        </div>
      </dl>
      <div className={d.cards}>
        {companyDocuments.map((item) => (
          <Link className={d.card} href={libraryPath + '/' + item.slug} key={item.slug}>
            <Image src={item.cover} alt="" width={72} height={100} />
            <span>
              <strong>{item.title}</strong>
              <small>
                {item.facts.length ? 'View certificate scan' : 'Read the 12-page brochure'} &rarr;
              </small>
            </span>
          </Link>
        ))}
      </div>
      {detailed ? (
        <div className={g.evidence}>
          <h3>Documents for procurement</h3>
          <p>
            Tell us the legal entity, manufacturing site and documents your purchasing team needs to
            check. Ask for the issuing body, certificate number, covered activities and validity
            dates so you can match the documentation to your project.
          </p>
          <div className={s.actions}>
            <LeadButton
              context={{
                type: 'CONSULTATION',
                interest: 'Quality certification and procurement documents',
              }}
            >
              Request certification documents
            </LeadButton>
          </div>
        </div>
      ) : (
        <Link className={s.textLink} href="/about#credentials">
          Explore our history and credentials <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      )}
    </section>
  );
}
