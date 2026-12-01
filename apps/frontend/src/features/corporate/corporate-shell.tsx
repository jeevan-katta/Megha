'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { ContactLinks } from './contact-links';
import { families, industries } from './content';
import { LeadButton } from './lead-form';
import s from './corporate.module.css';
export function CorporateHeader() {
  const [menu, setMenu] = useState(false),
    [search, setSearch] = useState(false),
    [mega, setMega] = useState('');
  const path = usePathname(),
    router = useRouter();
  useEffect(() => {
    setMenu(false);
    setSearch(false);
    setMega('');
  }, [path]);
  useEffect(() => {
    if (!mega && !menu && !search) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMega('');
        setSearch(false);
        setMenu(false);
      }
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [mega, menu, search]);
  return (
    <header className={s.header}>
      <div className={s.utility}>
        <span>Industrial laundry equipment · Hyderabad, India</span>
        <Link href="/account/orders">
          Track your order <ArrowUpRight size={12} />
        </Link>
      </div>
      <div className={s.navbar}>
        <Link className={s.brand} href="/" aria-label="Megha corporate home">
          <Image
            src="/assets/logo-mark.webp"
            width={145}
            height={58}
            alt="Megha Laundry Equipment"
            priority
          />
        </Link>
        <nav className={`${s.nav} ${menu ? s.navOpen : ''}`} aria-label="Corporate navigation">
          <button
            aria-expanded={mega === 'machines'}
            onClick={() => setMega(mega === 'machines' ? '' : 'machines')}
          >
            Machines & solutions <span>⌄</span>
          </button>
          <button
            aria-expanded={mega === 'industries'}
            onClick={() => setMega(mega === 'industries' ? '' : 'industries')}
          >
            Industries <span>⌄</span>
          </button>
          <Link href="/services">Services</Link>
          <Link href="/why-megha">Why Megha</Link>
          <Link href="/support">Support</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className={s.navActions}>
          <button
            aria-label={search ? 'Close search' : 'Search spare parts'}
            aria-expanded={search}
            onClick={() => setSearch(!search)}
          >
            <Search size={21} />
          </button>
          <Link className={s.shopLink} href="/shop" aria-label="Shop spare parts">
            <ShoppingBag size={17} />
            <span>Shop spare parts</span>
            <ArrowUpRight size={16} />
          </Link>
          <button
            className={s.menuToggle}
            aria-expanded={menu}
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
            onClick={() => {
              setMenu(!menu);
              setMega('');
            }}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {mega && (
        <div className={s.mega}>
          <div>
            <p className={s.eyebrow}>EXPLORE MEGHA</p>
            <h2>
              {mega === 'machines'
                ? 'Built around your operation.'
                : 'Every industry has its own rhythm.'}
            </h2>
            <Link href={'/' + mega}>
              Explore all {mega} <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className={s.megaLinks}>
            {(mega === 'machines' ? families : industries).map((item) => (
              <Link href={'/' + mega + '/' + item.slug} key={item.slug}>
                {item.name}
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
          <button
            className={s.megaClose}
            onClick={() => setMega('')}
            aria-label="Close expanded menu"
          >
            <X />
          </button>
        </div>
      )}
      {search && (
        <form
          className={s.searchBar}
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            const q = new FormData(e.currentTarget).get('q');
            router.push('/spare-parts?q=' + encodeURIComponent(String(q || '')));
            setSearch(false);
          }}
        >
          <label htmlFor="corporate-search">Find a spare part</label>
          <input
            id="corporate-search"
            name="q"
            type="search"
            placeholder="Search by name, SKU or part number"
            required
            autoFocus
          />
          <button className={s.button}>
            Search <Search size={17} />
          </button>
        </form>
      )}
    </header>
  );
}
export function CorporateFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.footerTop}>
        <div>
          <h2>
            Let’s build a better
            <br />
            laundry operation.
          </h2>
        </div>
        <LeadButton>Contact an expert</LeadButton>
      </div>
      <div className={s.footerGrid}>
        <div>
          <Link href="/" className={s.footerBrand}>
            <Image
              src="/assets/logo-mark.webp"
              width={130}
              height={53}
              alt="Megha Laundry Equipment"
              className={s.footerLogo}
            />
          </Link>
          <p>
            Equipment. Genuine spares.
            <br />
            Support that connects it all.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/machines">Machines & solutions</Link>
          <Link href="/industries">Industries</Link>
          <Link href="/services">Service & support</Link>
          <Link href="/shop">Shop spare parts</Link>
        </div>
        <div>
          <h3>Megha</h3>
          <Link href="/about">About us</Link>
          <Link href="/why-megha">Why Megha</Link>
          <Link href="/contact">Contact us</Link>
          <Link href="/support">Help & resources</Link>
        </div>
        <div>
          <h3>Contact Megha</h3>
          <ContactLinks compact />
          <Link href="/account">My account</Link>
          <Link href="/account/orders">Track an order</Link>
          <Link href="/find-my-spare">Find My Spare</Link>
          <Link href="/bulk-quote">Bulk enquiry</Link>
        </div>
      </div>
      <div className={s.footerBottom}>
        <span>© {new Date().getFullYear()} Megha Laundry Equipment.</span>
        <div>
          <Link href="/policies/privacy">Privacy</Link>
          <Link href="/policies/terms">Terms</Link>
          <Link href="/policies/returns">Returns</Link>
        </div>
      </div>
    </footer>
  );
}
