import { company } from './company';
import { CompanyCredentials } from './customer-guidance';
import { CorporateHero } from './corporate-hero';
import { EquipmentGallery } from './family-explorer';
import e from './editorial.module.css';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Wrench, ShoppingBag, Factory, ClipboardList, Settings2 } from 'lucide-react';
import { serverCatalogue, serverContent, siteUrl } from '@/lib/server-api';
import { industries, corporateServices, faqs } from './content';
import { LeadButton } from './lead-form';
import { MachineCards } from './page-parts';
import s from './corporate.module.css';
export async function CorporateHome() {
  const [catalogue, content] = await Promise.all([
    serverCatalogue(),
    serverContent('corporate', 'home'),
  ]);
  return (
    <div className={`${s.page} ${e.home}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Megha Laundry Equipment',
            '@id': siteUrl + '/#organization',
            url: siteUrl,
            foundingDate: '2004',
            telephone: company.telephone,
            email: company.email,
            sameAs: company.profiles.map((p) => p.url),
            address: {
              '@type': 'PostalAddress',
              streetAddress: company.street,
              addressLocality: company.city,
              addressRegion: company.state,
              postalCode: company.postalCode,
              addressCountry: 'IN',
            },
            logo: siteUrl + '/assets/logo-mark.webp',
          }).replace(/</g, '\\u003c'),
        }}
      />
      <CorporateHero title={content?.title} description={content?.description} />
      <nav className={e.shortcuts} aria-label="Choose your next step">
        {[
          { icon: Factory, label: 'Find your industry', path: '/industries' },
          { icon: ShoppingBag, label: 'Find a spare part', path: '/find-my-spare' },
          { icon: Wrench, label: 'Request service', path: '/services' },
        ].map(({ icon: Icon, label, path }) => (
          <Link key={path} href={path}>
            <Icon size={22} />
            {label}
            <ArrowUpRight size={15} />
          </Link>
        ))}
      </nav>
      <EquipmentGallery />
      <section className={e.planning} aria-labelledby="planning-title">
        <div className={e.planningInner}>
          <div className={e.planningCopy}>
            <h2 id="planning-title">Equipment planning and support</h2>
            <p>
              Tell us what you wash, how much needs to pass through on your busiest day, and how
              much space you have. We can help you choose machines, plan utility connections and
              prepare your operators before the first load.
            </p>
            <div className={s.actions}>
              <LeadButton
                context={{ type: 'CONSULTATION', interest: 'Laundry planning and installation' }}
              >
                Discuss your laundry setup
              </LeadButton>
              <Link href="/about" className={s.textLink}>
                Meet Megha <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <figure className={e.planningPhoto}>
            <Image
              src="/assets/editorial/laundry-planning.webp"
              alt="Two operators work beside commercial washing machines and a laundry trolley"
              fill
              sizes="(max-width: 700px) 90vw, (max-width: 1700px) 48vw, 770px"
            />
          </figure>
          <div className={e.planningSteps}>
            {[
              {
                icon: ClipboardList,
                title: 'Plan your laundry',
                body: 'Work out capacity, machine selection and the flow of linen through your site.',
                href: '/services/consultation-planning',
              },
              {
                icon: Settings2,
                title: 'Install and train',
                body: 'Coordinate delivery, utility checks, commissioning and operator handover.',
                href: '/services/installation-commissioning',
              },
              {
                icon: Wrench,
                title: 'Service and maintain',
                body: 'Get help with spare parts, repairs and scheduled maintenance.',
                href: '/services',
              },
            ].map(({ icon: Icon, title, body, href }) => (
              <Link href={href} className={e.planningStep} key={href}>
                <Icon size={22} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className={s.section}>
        <div className={s.sectionHead}>
          <div>
            <h2>Industries we serve</h2>
          </div>
          <Link href="/industries" className={s.textLink}>
            Explore industries <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className={`${s.industryGrid} ${e.sectors}`}>
          {industries.slice(0, 3).map((i) => (
            <Link className={s.industryCard} href={'/industries/' + i.slug} key={i.slug}>
              <div className={s.industryImage}>
                <Image
                  src={
                    (
                      {
                        'hotels-resorts': '/assets/editorial/guest-room.webp',
                        'hospitals-healthcare': '/assets/editorial/hospital-entrance.webp',
                        'commercial-laundries': '/assets/corporate-operations.webp',
                      } as Record<string, string>
                    )[i.slug] || i.image
                  }
                  alt=""
                  fill
                  sizes="(max-width: 580px) 90vw, 29vw"
                />
              </div>
              <h3>
                {i.name}
                <ArrowUpRight size={20} />
              </h3>
              <p>{i.intro}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className={s.section}>
        <div className={s.sectionHead}>
          <div>
            <h2>Featured machines</h2>
          </div>
          <Link className={s.textLink} href="/machines">
            View all machines <ArrowUpRight size={18} />
          </Link>
        </div>
        <MachineCards machines={catalogue?.machines || []} />
      </section>
      <section className={e.shiftGuide} aria-labelledby="shift-guide-title">
        <div>
          <h2 id="shift-guide-title">How much linen needs to be ready by the next shift?</h2>
          <p>
            If a hotel needs 240 kg of dry linen processed in six working hours, the laundry needs
            to average <strong>40 kg per hour</strong> through washing, drying and finishing.
            Machine capacity per load is only one part of that calculation.
          </p>
          <Link href="/services/consultation-planning" className={s.textLink}>
            Plan capacity with Megha <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <dl>
          <div>
            <dt>Weigh a typical batch</dt>
            <dd>
              Record sheets, towels and garments separately. Towels may spend longer in a dryer,
              while sheets may go on to a flatwork ironer.
            </dd>
          </div>
          <div>
            <dt>Work back from dispatch</dt>
            <dd>
              Note when clean linen must leave and when soiled linen arrives. Allow time to sort,
              load, unload, fold and pack each batch.
            </dd>
          </div>
          <div>
            <dt>Find where loads wait</dt>
            <dd>
              If wet linen queues beside the dryer, time that stage before adding another washer.
              Bring your batch weights and timings to the planning discussion.
            </dd>
          </div>
        </dl>
      </section>
      <section className={s.spares}>
        <div>
          <h2>Spare parts for your laundry</h2>
          <p>
            Browse our online spare-parts catalogue, check availability and order with your existing
            Megha account. Need help identifying a part? Start with Find My Spare.
          </p>
          <div className={s.actions}>
            <Link href="/shop" className={s.button}>
              Shop spare parts <ArrowUpRight size={18} />
            </Link>
            <Link href="/find-my-spare" className={s.secondary}>
              Find my spare <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
        <div className={e.partsPhoto}>
          <Image
            src="/assets/article-1.webp"
            alt="Laundry machine replacement belts, springs and metal fittings"
            fill
            sizes="(max-width:640px) 90vw, 45vw"
          />
        </div>
      </section>
      <section className={s.section}>
        <div className={s.sectionHead}>
          <div>
            <h2>Installation, repairs & maintenance</h2>
          </div>
          <Link href="/services" className={s.textLink}>
            All services <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className={s.serviceList}>
          {corporateServices.slice(0, 4).map((v, i) => (
            <Link className={s.serviceRow} href={'/services/' + v.slug} key={v.slug}>
              <span>0{i + 1}</span>
              <h3>{v.name}</h3>
              <p>{v.description}</p>
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      </section>
      <CompanyCredentials />
      <section className={`${s.section} ${s.lightSection}`}>
        <div className={s.faq}>
          <div>
            <h2>Frequently asked questions</h2>
            <div className={s.actions}>
              <LeadButton>Ask our team</LeadButton>
            </div>
          </div>
          <div>
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
