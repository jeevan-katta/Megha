'use client';
import { useStore } from '@/providers/store-provider';
import { Check, Factory, LayoutGrid, UserRound, Wrench, X } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Footer } from './footer';
import { Header } from './header';
import { usePathname } from 'next/navigation';
import { CorporateHeader, CorporateFooter } from '@/features/corporate/corporate-shell';
import { LeadProvider } from '@/features/corporate/lead-form';
import { isCorporatePath } from '@/features/corporate/content';
import { CorporateMotion } from '@/features/corporate/motion';
export function SiteShell({ children }: { children: ReactNode }) {
  const { toast, dismissNotice, runtime } = useStore();
  const corporate = isCorporatePath(usePathname());
  return (
    <LeadProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {corporate ? (
        <CorporateHeader />
      ) : (
        <>
          <div style={{ background: '#062234', color: 'white', padding: '7px 4%', fontSize: 11 }}>
            <Link href="/">← Megha corporate website</Link>
          </div>
          <Header />
        </>
      )}
      <main id="main">{children}</main>
      <CorporateMotion />
      {corporate ? <CorporateFooter /> : <Footer />}
      {runtime.development && (
        <div className="dev-label">
          Local development · Reference prices & sample inventory · No live charges
        </div>
      )}
      {!corporate && (
        <nav className="mobile-bottom" aria-label="Mobile navigation">
          <Link href="/shop">
            <Factory />
            Home
          </Link>
          <Link href="/spare-parts">
            <LayoutGrid />
            Categories
          </Link>
          <Link href="/services">
            <Wrench />
            Services
          </Link>
          <Link href="/account">
            <UserRound />
            Account
          </Link>
        </nav>
      )}
      {toast && (
        <div role="status" className="toast">
          <Check size={18} />
          {toast}
          <button onClick={dismissNotice} aria-label="Dismiss">
            <X size={16} />
          </button>
        </div>
      )}
    </LeadProvider>
  );
}
