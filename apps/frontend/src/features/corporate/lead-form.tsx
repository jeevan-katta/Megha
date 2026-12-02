'use client';
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type FormEvent,
} from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import Link from 'next/link';
import { api } from '@/lib/api-client';
import { leadSchema } from '@megha/validation';
import s from './corporate.module.css';
import { usePathname } from 'next/navigation';
import { isCorporatePath } from './content';
export type LeadContext = {
  type?: 'MACHINE_QUOTE' | 'SPARE_PART' | 'CONSULTATION' | 'SERVICE' | 'TECHNICAL_SUPPORT';
  interest?: string;
  machineId?: string;
  productId?: string;
  variantId?: string;
  sourceCta?: string;
};
const Context = createContext<(value: LeadContext) => void>(() => {});
const LeadDialogOpen = createContext(false);
export function useLeadDialogOpen() {
  return useContext(LeadDialogOpen);
}
export function LeadButton({
  children,
  context = {},
  secondary = false,
}: {
  children: ReactNode;
  context?: LeadContext;
  secondary?: boolean;
}) {
  const open = useContext(Context);
  return (
    <button
      className={secondary ? s.secondary : s.button}
      onClick={() => open({ ...context, sourceCta: context.sourceCta || String(children) })}
    >
      {children}
      <ArrowUpRight size={18} />
    </button>
  );
}
export function LeadProvider({ children }: { children: ReactNode }) {
  const [context, setContext] = useState<LeadContext | null>(null);
  const dialog = useRef<HTMLDialogElement>(null),
    trigger = useRef<HTMLElement | null>(null),
    key = useRef('');
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [reference, setReference] = useState('');
  const welcomePending = useRef(false);
  const pathname = usePathname();
  const corporate = isCorporatePath(pathname);
  useEffect(() => {
    if (!corporate) {
      setContext(null);
      return;
    }
    welcomePending.current = true;
    let timer: number | undefined;
    let lastScroll = -Infinity;
    const activity = new AbortController();
    document.addEventListener(
      'scroll',
      () => {
        lastScroll = performance.now();
      },
      {
        capture: true,
        passive: true,
        signal: activity.signal,
      },
    );
    function showWhenSettled() {
      if (welcomePending.current) {
        const remaining = 650 - (performance.now() - lastScroll);
        if (remaining > 0) {
          timer = window.setTimeout(showWhenSettled, remaining);
          return;
        }
        open({ sourceCta: 'Corporate welcome form' });
      }
      activity.abort();
    }
    const schedule = () => {
      timer = window.setTimeout(showWhenSettled, 1500);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      welcomePending.current = false;
      activity.abort();
      window.clearTimeout(timer);
      window.removeEventListener('load', schedule);
    };
  }, [corporate]);
  useEffect(() => {
    if (!context) return;
    const d = dialog.current;
    d?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      d?.close();
      document.body.style.overflow = overflow;
      trigger.current?.focus({ preventScroll: true });
    };
  }, [context]);
  function open(value: LeadContext) {
    welcomePending.current = false;
    trigger.current = document.activeElement as HTMLElement;
    key.current = crypto.randomUUID();
    setError('');
    setReference('');
    setContext(value);
  }
  function close() {
    if (!busy) setContext(null);
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !context) return;
    setError('');
    const f = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = leadSchema.safeParse({
      ...context,
      ...f,
      sourceCta: context.sourceCta || 'Contact an expert',
      idempotencyKey: key.current,
      sourcePage: location.pathname,
      sourceUrl: location.origin + location.pathname,
      consent: f.consent === 'on',
    });
    if (!parsed.success) {
      setError(parsed.error.issues.map((i) => i.message).join(' '));
      return;
    }
    setBusy(true);
    try {
      const result = await api<{ number: string }>('/leads', parsed.data);
      setReference(result.number);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Context.Provider value={open}>
      <LeadDialogOpen.Provider value={Boolean(context)}>{children}</LeadDialogOpen.Provider>
      <dialog
        ref={dialog}
        className={s.dialog}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target !== dialog.current) return;
          const bounds = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < bounds.left ||
            e.clientX > bounds.right ||
            e.clientY < bounds.top ||
            e.clientY > bounds.bottom
          )
            close();
        }}
        aria-labelledby="lead-heading"
      >
        <button className={s.close} onClick={close} disabled={busy} aria-label="Close enquiry">
          <X />
        </button>
        {reference ? (
          <div className={s.success}>
            <CheckCircle2 size={48} />
            <p className={s.eyebrow}>ENQUIRY RECEIVED</p>
            <h2 id="lead-heading">Thank you for your enquiry.</h2>
            <p>
              Thank you. Our team will review your requirements and contact you using the details
              provided.
            </p>
            <strong>{reference}</strong>
            <p>Keep this reference for your records.</p>
            <button className={s.button} onClick={close}>
              Done
            </button>
          </div>
        ) : (
          <>
            <p className={s.eyebrow}>Laundry enquiry</p>
            <h2 id="lead-heading">Tell us what you need.</h2>
            <p>
              {context?.interest || 'A little detail helps us connect you with the right team.'}
            </p>
            <form key={context ? key.current : 'closed'} className={s.leadForm} onSubmit={submit}>
              <div className={s.formGrid}>
                <label>
                  Full name *
                  <input name="name" autoComplete="name" required minLength={2} maxLength={120} />
                </label>
                <label>
                  Company
                  <input name="company" autoComplete="organization" maxLength={200} />
                </label>
                <label>
                  Phone
                  <input name="phone" type="tel" autoComplete="tel" maxLength={20} />
                </label>
                <label>
                  Email
                  <input name="email" type="email" autoComplete="email" maxLength={254} />
                </label>
                <label>
                  Enquiry type *
                  <select name="type" defaultValue={context?.type || 'CONSULTATION'} required>
                    <option value="CONSULTATION">Consultation</option>
                    <option value="MACHINE_QUOTE">Machine quotation</option>
                    <option value="SPARE_PART">Spare parts</option>
                    <option value="SERVICE">Service</option>
                    <option value="TECHNICAL_SUPPORT">Technical support</option>
                  </select>
                </label>
                <label>
                  Preferred contact
                  <select name="preferredContact">
                    <option value="ANY">Phone or email</option>
                    <option value="PHONE">Phone</option>
                    <option value="EMAIL">Email</option>
                    <option value="WHATSAPP">WhatsApp</option>
                  </select>
                </label>
              </div>
              <small>Please provide at least one contact method: phone or email.</small>
              <label>
                Your requirements *
                <textarea
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={4}
                  placeholder="Tell us about your equipment, daily load, site or service needs."
                />
              </label>
              <details open={context?.type === 'CONSULTATION'}>
                <summary>Project location, daily load and timing</summary>
                <div className={s.formGrid}>
                  <label>
                    City
                    <input name="city" autoComplete="address-level2" maxLength={100} />
                  </label>
                  <label>
                    State
                    <input name="state" autoComplete="address-level1" maxLength={100} />
                  </label>
                  <label>
                    Capacity / daily load
                    <input
                      name="capacityInterest"
                      placeholder="e.g. 300 kg per day"
                      maxLength={150}
                    />
                  </label>
                  <label>
                    Expected timeframe
                    <input
                      name="timeframe"
                      placeholder="e.g. Opening in three months"
                      maxLength={150}
                    />
                  </label>
                </div>
              </details>
              <label className={s.consent}>
                <input name="consent" type="checkbox" required />{' '}
                <span>
                  I agree to be contacted about this enquiry and have read the{' '}
                  <Link href="/policies/privacy" target="_blank">
                    privacy policy
                  </Link>
                  . *
                </span>
              </label>
              {error && (
                <p role="alert" className={s.error}>
                  {error}
                </p>
              )}
              <button className={s.button} disabled={busy}>
                {busy ? 'Sending enquiry…' : 'Send enquiry'}
                <ArrowUpRight size={18} />
              </button>
              <small>
                For part photographs, use <Link href="/find-my-spare">Find My Spare</Link>.
              </small>
            </form>
          </>
        )}
      </dialog>
    </Context.Provider>
  );
}
