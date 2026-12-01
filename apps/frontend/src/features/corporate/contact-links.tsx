import { ArrowUpRight, MapPin, Phone, Mail } from 'lucide-react';
import { company, officeAddress } from './company';
import s from './corporate.module.css';

export function ContactLinks({ compact = false }: { compact?: boolean }) {
  const channels = (
    <>
      <a href={'tel:' + company.telephone}>
        <Phone size={16} />
        {company.phone}
      </a>
      <a href={'mailto:' + company.email}>
        <Mail size={16} />
        {company.email}
      </a>
    </>
  );
  const profiles = (
    <div className={s.socialLinks}>
      {company.profiles.map((p) => (
        <a href={p.url} key={p.name} target="_blank" rel="noreferrer">
          {p.name}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  );
  if (compact)
    return (
      <div className={s.channels}>
        {channels}
        {profiles}
      </div>
    );
  return (
    <section className={s.section} aria-labelledby="contact-directory">
      <h2 id="contact-directory">Speak with Megha</h2>
      <div className={s.contactGrid}>
        <article>
          <Phone />
          <h3>Sales &amp; enquiries</h3>
          <p>
            For machine selection, spare parts or an existing enquiry, call our team or send a
            message by email.
          </p>
          <div className={s.channels}>
            {channels}
            <a href={'tel:' + company.salesTelephone}>Sales {company.salesPhone}</a>
            <a href={'mailto:' + company.alternateEmail}>{company.alternateEmail}</a>
            <a href={'tel:' + company.officeTelephone}>Office {company.officePhone}</a>
          </div>
        </article>
        <article>
          <MapPin />
          <h3>Corporate office</h3>
          <address>{officeAddress}, India</address>
          <a
            className={s.textLink}
            href={
              'https://www.google.com/maps/search/?api=1&query=' +
              encodeURIComponent(company.name + ', ' + officeAddress)
            }
            target="_blank"
            rel="noreferrer"
          >
            Get directions <ArrowUpRight size={16} />
          </a>
          <h4>Manufacturing site</h4>
          <address>{company.factory}</address>
          <p>Contact the office to arrange a visit.</p>
        </article>
        <article>
          <ArrowUpRight />
          <h3>See our equipment</h3>
          <p>Watch Megha machines in operation and follow the team for equipment updates.</p>
          {profiles}
          <a className={s.textLink} href={company.video} target="_blank" rel="noreferrer">
            Watch a machine demonstration <ArrowUpRight size={16} />
          </a>
        </article>
      </div>
    </section>
  );
}
