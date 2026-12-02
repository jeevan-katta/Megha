import { ContactLinks } from './contact-links';
import { StructuredData } from '@/components/structured-data';
import { CompanyCredentials, CustomerGuide } from './customer-guidance';
import {
  companyBriefs,
  companyQuestions,
  machineBriefs,
  sectorBriefs,
  serviceBriefs,
} from './buyer-guides';
import { company } from './company';
import { MachineContext } from './machine-context';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { siteUrl, serverCatalogue, serverContent } from '@/lib/server-api';
import {
  families,
  industries,
  corporateServices,
  equipmentUses,
  serviceGuides,
  sectorPlanning,
} from './content';
import { PageHero, MachineCards } from './page-parts';
import { LeadButton } from './lead-form';
import s from './corporate.module.css';

const selection = [
  'Daily linen weight, peak loads and working hours',
  'Fabric mix and required washing or finishing process',
  'Available floor space, door access and service clearance',
  'Power, water, drainage, heating and ventilation',
  'Operator requirements, maintenance access and spare parts',
];
const familyBrochurePages: Record<string, number> = {
  'washing-extraction': 2,
  drying: 3,
  'steam-utilities': 4,
  'dry-cleaning': 5,
  'ironing-finishing': 6,
  automation: 7,
};
export async function MachinesOverview() {
  const catalogue = await serverCatalogue();
  return (
    <div className={s.page}>
      <PageHero
        path={'/machines'}
        title="Industrial laundry machines"
        description="Explore a connected range of laundry solutions. Start with your process, then discuss the equipment and configuration that fit."
        eyebrow="MACHINES & SOLUTIONS"
        context={{ type: 'MACHINE_QUOTE' }}
      >
        <a className={s.secondary} href="#machine-ranges">
          Browse machine ranges
        </a>
      </PageHero>
      <section className={s.section}>
        <div className={s.sectionHead}>
          <h2 id="machine-ranges">Machine ranges</h2>
        </div>
        <div className={s.familyGrid}>
          {families.map((f) => (
            <Link className={s.familyCard} href={'/machines/' + f.slug} key={f.slug}>
              <div className={s.familyImage}>
                <Image src={f.image} alt="" fill sizes="(max-width:640px) 42vw, 28vw" />
              </div>
              <h3>{f.name}</h3>
              <p>{f.short}</p>
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      </section>
      <section className={`${s.section} ${s.lightSection}`}>
        <div className={s.sectionHead}>
          <div>
            <h2>Machine catalogue</h2>
          </div>
          <p>
            Final capacity, utilities and configuration are confirmed in your equipment quotation.
          </p>
        </div>
        <MachineCards machines={catalogue?.machines || []} />
      </section>
      <CustomerGuide guide={machineBriefs.machines} />
      <Selection />
    </div>
  );
}
function Selection() {
  return (
    <section className={s.section}>
      <div className={s.twoColumn}>
        <div>
          <h2>Choosing equipment for your laundry</h2>
          <p>
            Share your daily linen load, fabric mix and available space. These details help our team
            narrow down the machine type and capacity for your site.
          </p>
          <div className={s.actions}>
            <LeadButton context={{ type: 'CONSULTATION', interest: 'Laundry equipment selection' }}>
              Plan my laundry
            </LeadButton>
          </div>
        </div>
        <ul className={s.list}>
          {selection.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
export async function MachineDetail({ slug }: { slug: string }) {
  const [catalogue, content] = await Promise.all([
    serverCatalogue(),
    serverContent('machine-category', slug),
  ]);
  const family = families.find((f) => f.slug === slug);
  if (family) {
    const machines = (catalogue?.machines || []).filter((m) =>
      family.categories.includes(m.category),
    );
    return (
      <div className={s.page}>
        <PageHero
          path={'/machines/' + slug}
          title={content?.title || family.name}
          description={content?.description || family.description}
          eyebrow="MACHINES & SOLUTIONS"
          context={{ type: 'MACHINE_QUOTE', interest: family.name }}
        >
          <a className={s.secondary} href="#buyer-guide">
            Read the selection guide
          </a>
        </PageHero>
        <section className={s.section}>
          <div className={s.twoColumn}>
            <div>
              <p className={s.eyebrow}>EXPLORE YOUR OPTIONS</p>
              <h2>Equipment options</h2>
              <p>
                {family.short} Discuss the equipment family, your required throughput and site
                conditions before deciding on a model.
              </p>
              <ul className={s.list}>
                {family.types.map((t) => (
                  <li key={t} className={s.equipmentOption}>
                    <strong>{t}</strong>
                    <p>{equipmentUses[t]}</p>
                  </li>
                ))}
              </ul>
              <Link
                className={s.textLink}
                href={
                  '/about/documents/equipment-catalogue#page-' + familyBrochurePages[family.slug]
                }
              >
                See the equipment in our brochure <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className={`${s.detailImage} ${s.archiveImage}`}>
              <Image
                src={family.image}
                alt={family.name + ' equipment from the Megha catalogue'}
                fill
                sizes="(max-width:640px) 90vw, 45vw"
              />
            </div>
          </div>
        </section>
        <section className={`${s.section} ${s.lightSection}`}>
          <div className={s.sectionHead}>
            <h2>Available machines</h2>
          </div>
          <MachineCards machines={machines} />
          {machines.length > 1 && (
            <div className={s.notice}>
              <h3>At a glance</h3>
              <table className={s.specTable}>
                <thead>
                  <tr>
                    <th>Machine</th>
                    <th>Capacity range</th>
                  </tr>
                </thead>
                <tbody>
                  {machines.map((m) => (
                    <tr key={m._id}>
                      <td>
                        <Link href={'/machines/' + m.slug}>{m.name}</Link>
                      </td>
                      <td>{m.capacity || 'Confirm by quotation'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <small>Confirm the selected model and capacity with our team.</small>
            </div>
          )}
        </section>
        <CustomerGuide guide={machineBriefs[family.slug]} />
        <Selection />
        <Related />
      </div>
    );
  }
  const machine = catalogue?.machines.find((m) => m.slug === slug);
  if (!machine) {
    if (!catalogue)
      return (
        <div className={s.page}>
          <PageHero
            path={'/machines/' + slug}
            title="Machine information is temporarily unavailable"
            description="Please refresh shortly, or contact our team for details."
            context={{ type: 'MACHINE_QUOTE', interest: slug }}
          />
        </div>
      );
    notFound();
  }
  const machineFamily = families.find((f) => f.categories.includes(machine.category));
  const guidance: Record<string, string> = {
    'washer-extractors': equipmentUses['Washer extractors'],
    'washing-machines': equipmentUses['Front-loading washing machines'],
    'hydro-extractors': equipmentUses['Hydro extractors'],
    'tumble-dryers': equipmentUses['Tumble dryers'],
  };
  return (
    <div className={s.page}>
      <StructuredData
        value={{
          '@type': 'Product',
          name: machine.name,
          description: machine.description,
          url: siteUrl + '/machines/' + machine.slug,
          image: new URL(machine.image, siteUrl).href,
          manufacturer: { '@id': siteUrl + '/#organization' },
          additionalProperty: machine.specifications.map(({ label, value }) => ({
            '@type': 'PropertyValue',
            name: label,
            value,
          })),
        }}
      />
      <PageHero
        path={'/machines/' + slug}
        title={machine.name}
        description={machine.description}
        eyebrow="LAUNDRY EQUIPMENT"
        context={{ type: 'MACHINE_QUOTE', machineId: machine._id, interest: machine.name }}
      >
        <a className={s.secondary} href="#machine-specifications">
          View specifications
        </a>
      </PageHero>
      <section className={s.section}>
        <div className={s.twoColumn}>
          <div className={s.detailImage}>
            <Image
              src={machine.image}
              alt={machine.name}
              fill
              sizes="(max-width:640px) 90vw, 45vw"
              priority
            />
          </div>
          <div>
            <p className={s.eyebrow}>PLAN YOUR CONFIGURATION</p>
            <h2 id="machine-specifications">Application &amp; specifications</h2>
            <p>{guidance[machine.category] || machineFamily?.description}</p>
            <table className={s.specTable}>
              <tbody>
                {machine.capacity && (
                  <tr>
                    <th>Capacity range</th>
                    <td>{machine.capacity}</td>
                  </tr>
                )}
                {machine.specifications
                  .filter(
                    (v) =>
                      !(
                        machine.capacity &&
                        /capacity/i.test(v.label) &&
                        v.value === machine.capacity
                      ),
                  )
                  .map((v, i) => (
                    <tr key={i}>
                      <th>{v.label}</th>
                      <td>{v.value}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
            <p className={s.notice}>
              The quotation confirms the selected model, capacity, utilities, accessories and
              installation scope. Send your daily load and site details to start the conversation.
            </p>
            <LeadButton
              context={{ type: 'MACHINE_QUOTE', machineId: machine._id, interest: machine.name }}
            >
              Request a quotation
            </LeadButton>
          </div>
        </div>
      </section>
      <MachineContext slug={slug} machineId={machine._id} />
      <CustomerGuide
        guide={
          machineBriefs[slug] ||
          machineBriefs[machineFamily?.slug || 'machines'] ||
          machineBriefs.machines
        }
      />
      <Selection />
      <Related />
    </div>
  );
}
function Related() {
  return (
    <section className={`${s.section} ${s.lightSection}`}>
      <div className={s.infoGrid}>
        <article>
          <h3>Installation & support</h3>
          <p>Plan site readiness and support alongside your equipment.</p>
          <Link className={s.textLink} href="/services">
            Explore services <ArrowUpRight size={17} />
          </Link>
        </article>
        <article>
          <h3>Find the right spare</h3>
          <p>Confirm the machine model and part number before ordering.</p>
          <Link className={s.textLink} href="/find-my-spare">
            Find My Spare <ArrowUpRight size={17} />
          </Link>
        </article>
        <article>
          <h3>Built around your industry</h3>
          <p>Explore the operational questions that matter for your laundry.</p>
          <Link className={s.textLink} href="/industries">
            Explore industries <ArrowUpRight size={17} />
          </Link>
        </article>
      </div>
    </section>
  );
}
const sectorWorkPhotos: Record<string, string> = {
  'hotels-resorts': '/assets/corporate-linen.webp',
  'hospitals-healthcare': '/assets/editorial/laundry-planning.webp',
  'commercial-laundries': '/assets/corporate-operations.webp',
  'dry-cleaners': '/assets/editorial/megha-finishing.webp',
  'institutions-hostels': '/assets/editorial/laundry-editorial.webp',
  'garments-textiles': '/assets/editorial/garments.webp',
};
export async function IndustriesPage({ slug }: { slug?: string }) {
  const item = industries.find((i) => i.slug === slug);
  if (slug && !item) notFound();
  const content = item ? await serverContent('industry', item.slug) : null;
  return (
    <div className={s.page}>
      <PageHero
        path={slug ? '/industries/' + slug : '/industries'}
        title={content?.title || item?.name || 'Laundry by industry'}
        description={
          content?.description ||
          item?.intro ||
          'Every operation handles linen differently. Explore practical considerations for your business and plan equipment around the work it needs to do.'
        }
        photo={item?.image || '/assets/corporate-operations.webp'}
        eyebrow="INDUSTRIES WE SERVE"
        context={{ type: 'CONSULTATION', interest: item?.name || 'Industry solutions' }}
      >
        <a className={s.secondary} href="#buyer-guide">
          Read the planning guide
        </a>
      </PageHero>
      {item ? (
        <>
          <section className={s.section}>
            <div className={s.twoColumn}>
              <div>
                <p className={s.eyebrow}>UNDERSTAND THE OPERATION</p>
                <h2>Planning your laundry</h2>
                <p>{sectorPlanning[item.slug]}</p>
                <ul className={s.list}>
                  {item.needs.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
                <p>
                  We can discuss washing, drying, finishing and support as one connected process.
                  Final equipment and operating requirements are agreed for your site.
                </p>
              </div>
              <div className={s.detailImage}>
                <Image
                  src={sectorWorkPhotos[item.slug]}
                  alt=""
                  fill
                  sizes="(max-width:640px) 90vw, 45vw"
                />
              </div>
            </div>
          </section>
          <section className={`${s.section} ${s.lightSection}`}>
            <div className={s.infoGrid}>
              {[
                [
                  'Washing & extraction',
                  'washing-extraction',
                  'Compare washing and extraction arrangements with the batches that need to stay together.',
                ],
                [
                  'Drying',
                  'drying',
                  'Match the flow from the washroom to dryer space, heating and available ventilation.',
                ],
                [
                  'Ironing & finishing',
                  'ironing-finishing',
                  'Choose a finish for each piece, from wide sheets to garments needing individual pressing.',
                ],
              ].map(([n, p, description]) => (
                <article key={p}>
                  <h3>{n}</h3>
                  <p>{description}</p>
                  <Link href={'/machines/' + p} className={s.textLink}>
                    Explore equipment <ArrowUpRight size={17} />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className={s.section}>
          <div className={s.industryGrid}>
            {industries.map((i) => (
              <Link className={s.industryCard} key={i.slug} href={'/industries/' + i.slug}>
                <div className={s.industryImage}>
                  <Image src={i.image} alt="" fill sizes="(max-width:640px) 42vw, 28vw" />
                </div>
                <h3>
                  {i.name}
                  <ArrowUpRight size={19} />
                </h3>
                <p>{i.intro}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <CustomerGuide guide={sectorBriefs[item?.slug || 'industries']} />
      <Related />
    </div>
  );
}
export async function ServicesPage({ slug }: { slug?: string }) {
  const catalogue = await serverCatalogue();
  const services = [
    ...corporateServices,
    ...(catalogue?.services || [])
      .filter((service) => !corporateServices.some((item) => item.slug === service.slug))
      .map((service) => ({
        ...service,
        steps: [
          'Describe the work and the equipment involved.',
          'Share the site location and access requirements.',
          'Review the proposed scope with our team.',
        ],
      })),
  ];
  const item = services.find((i) => i.slug === slug);
  const guide = item && serviceGuides[item.slug];
  if (slug && !item) notFound();
  const content = item ? await serverContent('service', item.slug) : null;
  return (
    <div className={s.page}>
      {item && (
        <StructuredData
          value={{
            '@type': 'Service',
            name: content?.title || item.name,
            description: content?.description || item.description,
            serviceType: item.name,
            url: siteUrl + '/services/' + item.slug,
            provider: {
              '@id': siteUrl + '/#organization',
              '@type': 'Organization',
              name: company.name,
            },
          }}
        />
      )}
      <PageHero
        path={slug ? '/services/' + slug : '/services'}
        title={content?.title || item?.name || 'Service & maintenance'}
        description={
          content?.description ||
          item?.description ||
          'From installation to everyday care, keep a clear route to technical help. Tell us about your equipment, location and the support you need.'
        }
        eyebrow="SERVICES & SUPPORT"
        photo={item?.image || '/assets/corporate-service.webp'}
        context={{
          type: slug === 'consultation-planning' ? 'CONSULTATION' : 'SERVICE',
          interest: item?.name || 'Laundry equipment service',
        }}
      >
        <a className={s.secondary} href="#buyer-guide">
          {item ? 'Prepare for this service' : 'Choose a service'}
        </a>
      </PageHero>
      {item ? (
        <>
          <section className={s.section}>
            <div className={s.twoColumn}>
              <div className={s.detailImage}>
                <Image
                  src={
                    item.image === '/assets/editorial/workshop.webp'
                      ? '/assets/editorial/laundry-planning.webp'
                      : '/assets/editorial/workshop.webp'
                  }
                  alt={
                    item.image === '/assets/editorial/workshop.webp'
                      ? 'Operators beside industrial laundry equipment'
                      : 'Technical drawings laid out for a project review'
                  }
                  fill
                  sizes="(max-width:640px) 90vw, 45vw"
                />
              </div>
              <div>
                <p className={s.eyebrow}>HOW IT WORKS</p>
                <h2>{guide?.[0] || 'Arrange this service'}</h2>
                {guide && (
                  <>
                    <p>{guide[1]}</p>
                    <h3>{guide[2]}</h3>
                    <p>{guide[3]}</p>
                  </>
                )}
                <h3>How to get started</h3>
                <ul className={s.list}>
                  {item.steps.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
                <p>
                  Service availability, visit timing, charges and coverage are confirmed after the
                  team reviews your request. Any additional parts or work are agreed within the
                  service scope.
                </p>
                <div className={s.actions}>
                  <LeadButton
                    context={{
                      type: slug === 'consultation-planning' ? 'CONSULTATION' : 'SERVICE',
                      interest: item.name,
                    }}
                  >
                    Request this service
                  </LeadButton>
                </div>
              </div>
            </div>
          </section>
          <section className={`${s.section} ${s.lightSection}`}>
            <h2>Before you contact us.</h2>
            <div className={s.journey}>
              {[
                ['Identify', 'Keep the machine model and serial number ready.'],
                ['Describe', 'Share the symptom, fault code or service requirement.'],
                ['Locate', 'Provide the site address and access information.'],
                ['Review', 'Our team reviews the request and discusses the next step.'],
              ].map(([n, p], i) => (
                <div key={n}>
                  <span>0{i + 1}</span>
                  <h3>{n}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className={s.section}>
          <div className={s.sectionHead}>
            <h2>Installation, maintenance and repairs</h2>
          </div>
          <div className={s.serviceList}>
            {services.map((v) => (
              <Link key={v.slug} href={'/services/' + v.slug} className={s.serviceRow}>
                <h3>{v.name}</h3>
                <p>{v.description}</p>
                <ArrowUpRight size={20} />
              </Link>
            ))}
          </div>
        </section>
      )}
      <CustomerGuide guide={serviceBriefs[item?.slug || 'services'] || serviceBriefs.services} />
      <Related />
    </div>
  );
}
const companyPages = {
  about: {
    title: 'About Megha',
    intro:
      'Megha Laundry Equipment connects industrial machines, genuine spare parts and technical support for professional laundry operations.',
    eyebrow: 'ABOUT MEGHA',
    heading: 'Laundry equipment from Hyderabad, since 2004.',
    body: 'Megha began in 2004 with a group of engineers in Hyderabad. From the corporate office in Secunderabad and manufacturing facilities in the Hyderabad area, the business supplies machinery for commercial laundries and garment finishing. The range spans washer extractors and tumble dryers through flatwork ironers, garment presses and steam equipment.',
    items: [
      [
        'Equipment selection',
        'Explore washing, extraction, drying, dry cleaning, finishing and utility requirements as a connected workflow.',
      ],
      [
        'Spare-parts access',
        'Use the online catalogue for available parts, or share a part number and machine details for identification help.',
      ],
      [
        'Technical support',
        'Bring installation, repairs and maintenance conversations into the same platform as your equipment enquiries.',
      ],
    ],
  },
  'why-megha': {
    title: 'Why choose Megha?',
    intro:
      'Choose a partner who considers the equipment, the operation and the support you will need along the way.',
    eyebrow: 'WHY MEGHA',
    heading: 'Choose equipment for the shift you actually run.',
    body: 'A hotel may need towels back before check-in. A garment unit may need pressed pieces ready for packing at the end of a shift. We start with that deadline, trace the linen through each stage and look for the step that limits output. That gives you a practical basis for comparing machine sizes, utilities and service needs.',
    items: [
      [
        'Clarity before commitment',
        'Discuss the selected configuration and review the quotation, installation scope and utility requirements before approval.',
      ],
      [
        'A route to the right part',
        'Search by name or part number. Ask for compatibility confirmation when the correct replacement is uncertain.',
      ],
      [
        'One place to stay connected',
        'Use your account for order updates and requests, and contact the team with the reference provided for your enquiry.',
      ],
    ],
  },
  support: {
    title: 'Technical support',
    intro: 'Find a spare, request a manual, check an order or talk to the technical team.',
    eyebrow: 'SUPPORT & RESOURCES',
    heading: 'Let’s get you to the right team.',
    body: 'For machine-specific guidance, keep the model and serial number ready. For an existing order or enquiry, include the reference number so the team can locate the correct information. Manuals and technical documents are supplied after the equipment is identified.',
    items: [
      [
        'Find My Spare',
        'Send a photograph, part number and machine details to request identification assistance.',
      ],
      [
        'Machine documents',
        'Request the manual or technical information for your machine. Our team will check the model before sharing the relevant document.',
      ],
      [
        'Orders & deliveries',
        'Sign in to view your orders and their latest fulfilment information. Contact support with the order reference if you need help.',
      ],
    ],
  },
  contact: {
    title: 'Let’s talk about your laundry.',
    intro:
      'Planning a project, selecting equipment or looking for support? Tell us what you need and we will connect the conversation to the right team.',
    eyebrow: 'CONTACT MEGHA',
    heading: 'What to include in your enquiry',
    body: 'Share your business, location and requirements. For a new laundry, include the expected daily load and available space. For spare parts or service, include the machine model and the issue you are trying to solve. Your request receives a reference so you can follow up with the team.',
    items: [
      [
        'Machines & projects',
        'Discuss equipment selection, a new laundry layout or an upgrade to your existing operation.',
      ],
      [
        'Parts & identification',
        'Get help finding a part or confirming the information required before ordering.',
      ],
      [
        'Service & maintenance',
        'Request installation, repair, planned maintenance or technical guidance.',
      ],
    ],
  },
};
export async function CompanyPage({ kind }: { kind: keyof typeof companyPages }) {
  const p = companyPages[kind],
    content = await serverContent('corporate', kind);
  return (
    <div className={s.page}>
      {(kind === 'about' || kind === 'contact') && (
        <StructuredData
          value={{
            '@type': kind === 'about' ? 'AboutPage' : 'ContactPage',
            url: siteUrl + '/' + kind,
            name: content?.title || p.title,
            description: content?.description || p.intro,
            about: {
              '@type': 'Organization',
              '@id': siteUrl + '/#organization',
              name: company.name,
            },
          }}
        />
      )}
      <PageHero
        path={'/' + kind}
        title={content?.title || p.title}
        description={content?.description || p.intro}
        eyebrow={p.eyebrow}
        photo={
          {
            about: '/assets/corporate-operations.webp',
            'why-megha': '/assets/hero-machines.webp',
            support: '/assets/corporate-service.webp',
            contact: '/assets/editorial/laundry-planning.webp',
          }[kind]
        }
        context={{
          type: kind === 'support' ? 'TECHNICAL_SUPPORT' : 'CONSULTATION',
          interest: p.eyebrow,
        }}
      >
        <a
          className={s.secondary}
          href={
            kind === 'about'
              ? '#credentials'
              : kind === 'contact'
                ? '#contact-directory'
                : '#buyer-guide'
          }
        >
          {kind === 'about'
            ? 'Milestones & certification'
            : kind === 'contact'
              ? 'Contact directory'
              : kind === 'support'
                ? 'Prepare a support request'
                : 'Compare proposals'}
        </a>
      </PageHero>
      {kind === 'contact' && <ContactLinks />}
      <section className={s.section}>
        <div className={s.twoColumn}>
          <div>
            <h2>{p.heading}</h2>
            <p>{p.body}</p>
            {kind === 'about' && (
              <>
                <p>
                  In its company history, Megha credits Mr. Shankar with developing its equipment
                  business. The group’s early work included laundry chemicals and detergents. Its
                  published range also covers stain treatment for inks, oils and beverage marks.
                  Today, buyers can discuss machinery, replacement components and after-sales
                  support with the Secunderabad office.
                </p>
                <p>
                  In 2016, Megha published a film showing its equipment in operation. Watch how a
                  garment is positioned and pressed at the finishing table, then compare that
                  handling space with the room available at your own site.
                </p>
                <a className={s.textLink} href={company.video} target="_blank" rel="noreferrer">
                  See Megha machines in operation <ArrowUpRight size={17} />
                </a>
              </>
            )}
            {kind === 'why-megha' && (
              <p>
                When comparing quotations, ask for the loading capacity, heating option,
                installation responsibilities and support scope in writing. Keep the model number
                with your equipment records so your team can identify compatible parts later.
              </p>
            )}
            <div className={s.actions}>
              <LeadButton
                context={{
                  type: kind === 'support' ? 'TECHNICAL_SUPPORT' : 'CONSULTATION',
                  interest: kind === 'support' ? 'Machine manual / technical guidance' : p.eyebrow,
                }}
              >
                {kind === 'support' ? 'Request a manual' : 'Start a conversation'}
              </LeadButton>
            </div>
          </div>
          {kind === 'about' ? (
            <a className={s.filmCard} href={company.video} target="_blank" rel="noreferrer">
              <Image
                src="/assets/editorial/megha-finishing.webp"
                alt="An operator pressing a garment at a Megha finishing table"
                width={360}
                height={360}
              />
              <span>
                <span aria-hidden="true" className={s.playMark}>
                  &#9654;
                </span>
                <span>
                  Watch the demonstration<strong>Garment finishing at the press</strong>
                </span>
                <ArrowUpRight size={18} />
              </span>
            </a>
          ) : (
            <div className={s.detailImage}>
              <Image
                src={
                  kind === 'support'
                    ? '/assets/editorial/workshop.webp'
                    : '/assets/editorial/laundry-editorial.webp'
                }
                alt={
                  kind === 'support'
                    ? 'Equipment drawings on a workshop desk'
                    : 'A row of commercial washer doors'
                }
                fill
                sizes="(max-width:640px) 90vw, 45vw"
              />
            </div>
          )}
        </div>
      </section>
      {kind === 'about' && <CompanyCredentials detailed />}
      <CustomerGuide guide={companyBriefs[kind]} />
      <section className={`${s.section} ${s.lightSection}`}>
        <div className={s.infoGrid}>
          {p.items.map(([n, d], i) => (
            <article key={n}>
              <h3>{n}</h3>
              <p>{d}</p>
              {kind === 'support' ? (
                i === 0 ? (
                  <Link className={s.textLink} href="/find-my-spare">
                    Find My Spare <ArrowUpRight size={17} />
                  </Link>
                ) : i === 2 ? (
                  <Link className={s.textLink} href="/account/orders">
                    My orders <ArrowUpRight size={17} />
                  </Link>
                ) : (
                  <div className={s.actions}>
                    <LeadButton
                      context={{ type: 'TECHNICAL_SUPPORT', interest: 'Machine manual request' }}
                    >
                      Request document
                    </LeadButton>
                  </div>
                )
              ) : (
                <Link
                  className={s.textLink}
                  href={
                    i === 0
                      ? '/machines'
                      : i === 1
                        ? '/find-my-spare'
                        : kind === 'why-megha'
                          ? '/account'
                          : '/services'
                  }
                >
                  {
                    [
                      'Explore machines',
                      'Identify a spare part',
                      kind === 'why-megha' ? 'Open my account' : 'Explore services',
                    ][i]
                  }{' '}
                  <ArrowUpRight size={17} />
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>
      <section className={s.section}>
        <div className={s.faq}>
          <div>
            <p className={s.eyebrow}>GOOD TO KNOW</p>
            <h2>Before we get started.</h2>
          </div>
          <div>
            {companyQuestions[kind].map(([q, a]) => (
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
