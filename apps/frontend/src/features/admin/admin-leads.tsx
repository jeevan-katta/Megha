'use client';
import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { Menu, ArrowLeft, ArrowRight, RefreshCw } from 'lucide-react';
import { api } from '@/lib/api-client';
import { useStore } from '@/providers/store-provider';
import { permitted } from '@megha/constants';
import { leadTransitions } from '@megha/validation';
import { Login } from '@/features/auth/login-form';
import { AdminNavigation } from './admin-navigation';
import { WorkflowForm } from './admin-workflow-form';
import type { AdminRow } from './admin-config';
import { statusLabel } from './admin-table';
import styles from './admin-leads.module.css';
type Lead = AdminRow & {
  _id: string;
  __v: number;
  number: string;
  name: string;
  email: string;
  phone: string;
  description: string;
  title: string;
  status: string;
  kind: string;
  createdAt: string;
  data: {
    type: string;
    company?: string;
    city?: string;
    state?: string;
    sourcePage: string;
    sourceCta: string;
    leadStatus: string;
    priority: string;
    assignedTo?: string;
    assignedName?: string;
    nextFollowUpAt?: string;
    preferredContact?: string;
    capacityInterest?: string;
    timeframe?: string;
    consentedAt?: string;
    quoteRequested?: boolean;
    timeline: { action: string; note: string; at: string }[];
  };
};
type List = {
  items: Lead[];
  total: number;
  page: number;
  pages: number;
  counts: { new: number; due: number; quotes: number };
};
type Staff = { _id: string; name: string; role: string };
export function AdminLeads({ id }: { id?: string }) {
  const { user, authLoading } = useStore();
  const [open, setOpen] = useState(false),
    [tab, setTab] = useState('all'),
    [q, setQ] = useState(''),
    [page, setPage] = useState(1),
    [assignment, setAssignment] = useState(''),
    [from, setFrom] = useState(''),
    [to, setTo] = useState('');
  const allowed = !!user && permitted(user.role, 'leads');
  const params = new URLSearchParams({ tab, q, page: String(page), limit: '20' });
  if (assignment) params.set('assignedTo', assignment);
  if (from) params.set('from', new Date(from + 'T00:00:00').toISOString());
  if (to) params.set('to', new Date(to + 'T23:59:59').toISOString());
  const list = useQuery({
    queryKey: ['private', user?._id, 'admin', 'leads', params.toString()],
    queryFn: ({ signal }) => api<List>('/admin/leads?' + params, undefined, undefined, signal),
    enabled: allowed && !id,
    staleTime: 20000,
  });
  const detail = useQuery({
    queryKey: ['private', user?._id, 'admin', 'leads', 'detail', id],
    queryFn: ({ signal }) => api<Lead>('/admin/leads/' + id, undefined, undefined, signal),
    enabled: allowed && !!id,
    staleTime: 15000,
  });
  const staff = useQuery({
    queryKey: ['private', user?._id, 'admin', 'leads', 'assignees'],
    queryFn: () => api<Staff[]>('/admin/leads/assignees'),
    enabled: allowed,
    staleTime: 60000,
  });
  if (authLoading)
    return (
      <div className="container page" role="status">
        Loading your account…
      </div>
    );
  if (!user)
    return (
      <div className="container page">
        <h1>Staff Administration</h1>
        <Login />
      </div>
    );
  if (!allowed)
    return (
      <div className="container page">
        <h1>Leads</h1>
        <p role="alert">Your role does not have access to leads.</p>
        <Link href="/admin">Return to administration</Link>
      </div>
    );
  return (
    <div className="adm">
      <AdminNavigation module="leads" user={user} open={open} onClose={() => setOpen(false)} />
      <div className="adm-main">
        <header className="adm-topbar">
          <button
            className="adm-icon-button adm-menu"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <span className="adm-topbar-title">Leads</span>
          <span>{user.name}</span>
        </header>
        <div className={styles.content}>
          <div className={styles.heading}>
            <div>
              <h1>{id ? 'Lead details' : 'Leads'}</h1>
              <p>Corporate enquiries, follow-ups and quotation handoffs.</p>
            </div>
            <button
              className="secondary"
              onClick={() => void (id ? detail.refetch() : list.refetch())}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
          {(list.error || detail.error) && (
            <p role="alert" className="error">
              {(list.error || detail.error)?.message}
            </p>
          )}
          {id ? (
            <>
              <Link href="/admin/leads" className={styles.back}>
                <ArrowLeft size={16} />
                All leads
              </Link>
              {detail.isLoading ? (
                <p role="status">Loading lead details…</p>
              ) : (
                detail.data && (
                  <LeadDetail
                    key={detail.data._id + ':' + detail.data.__v}
                    lead={detail.data}
                    staff={staff.data || []}
                    onSaved={() => void detail.refetch()}
                  />
                )
              )}
            </>
          ) : (
            <>
              <div className={styles.metrics}>
                <div>
                  <small>New enquiries</small>
                  <strong>{list.data?.counts.new ?? '—'}</strong>
                </div>
                <div>
                  <small>Follow-ups due</small>
                  <strong>{list.data?.counts.due ?? '—'}</strong>
                </div>
                <div>
                  <small>Quotes required</small>
                  <strong>{list.data?.counts.quotes ?? '—'}</strong>
                </div>
              </div>
              <div className={styles.tabs}>
                {['all', 'new', 'follow-up', 'quoted', 'converted', 'closed'].map((t) => (
                  <button
                    key={t}
                    className={t === tab ? styles.active : ''}
                    onClick={() => {
                      setTab(t);
                      setPage(1);
                    }}
                  >
                    {statusLabel(t.replace('-', ' '))}
                  </button>
                ))}
              </div>
              <form
                className={styles.filters}
                onSubmit={(e) => {
                  e.preventDefault();
                  setQ(String(new FormData(e.currentTarget).get('q') || ''));
                  setPage(1);
                }}
              >
                <label>
                  Search
                  <input name="q" placeholder="Name, company or reference" />
                </label>
                <label>
                  Assigned to
                  <select
                    value={assignment}
                    onChange={(e) => {
                      setAssignment(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="">All staff</option>
                    {staff.data?.map((s) => (
                      <option value={s._id} key={s._id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  From
                  <input
                    type="date"
                    value={from}
                    onChange={(e) => {
                      setFrom(e.target.value);
                      setPage(1);
                    }}
                  />
                </label>
                <label>
                  To
                  <input
                    type="date"
                    value={to}
                    onChange={(e) => {
                      setTo(e.target.value);
                      setPage(1);
                    }}
                  />
                </label>
                <button>Search</button>
              </form>
              <div className={styles.table}>
                <table>
                  <thead>
                    <tr>
                      <th>Reference / received</th>
                      <th>Customer</th>
                      <th>Interest / source</th>
                      <th>Status</th>
                      <th>Assigned</th>
                      <th>Follow-up</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.data?.items.map((l) => (
                      <tr key={l._id}>
                        <td>
                          <Link href={'/admin/leads/' + l._id}>
                            {l.number}
                            <ArrowRight size={13} />
                          </Link>
                          <small>{new Date(l.createdAt).toLocaleDateString()}</small>
                        </td>
                        <td>
                          <strong>{l.name}</strong>
                          <small>{l.data.company || l.email || l.phone}</small>
                        </td>
                        <td>
                          {l.title}
                          <small>{l.data.sourcePage}</small>
                        </td>
                        <td>
                          <span className={styles.badge}>{statusLabel(l.data.leadStatus)}</span>
                        </td>
                        <td>{l.data.assignedName || 'Unassigned'}</td>
                        <td>
                          {l.data.nextFollowUpAt
                            ? new Date(l.data.nextFollowUpAt).toLocaleString()
                            : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {list.isLoading ? (
                  <p role="status">Loading leads…</p>
                ) : (
                  !list.data?.items.length && (
                    <p>No leads match these filters. Website enquiries will appear here.</p>
                  )
                )}
              </div>
              <div className={styles.pagination}>
                <span>
                  {list.data?.total || 0} leads · Page {page} of {list.data?.pages || 1}
                </span>
                <button
                  className="secondary"
                  disabled={page <= 1}
                  onClick={() => setPage(page - 1)}
                >
                  Previous
                </button>
                <button
                  className="secondary"
                  disabled={page >= (list.data?.pages || 1)}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
function LeadDetail({
  lead: l,
  staff,
  onSaved,
}: {
  lead: Lead;
  staff: Staff[];
  onSaved: () => void;
}) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState('');
  const d = l.data;
  async function save(action: string, payload: object) {
    setError('');
    setBusy(true);
    try {
      await api(
        '/admin/leads/' + l._id + action,
        { version: l.__v, ...payload },
        action ? 'POST' : 'PATCH',
      );
      onSaved();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  function update(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    void save('', { ...f, assignedTo: f.assignedTo || null });
  }
  return (
    <>
      <div className={styles.detailGrid}>
        <section className={styles.panel}>
          <p className={styles.badge}>{l.number}</p>
          <h2>{l.title}</h2>
          <h3>{l.name}</h3>
          <p>{d.company}</p>
          <p>{[d.city, d.state].filter(Boolean).join(', ')}</p>
          <div className={styles.contacts}>
            {l.phone && <a href={'tel:' + l.phone.replace(/[^+\d]/g, '')}>Call customer</a>}
            {l.email && <a href={'mailto:' + l.email}>Email customer</a>}
            {l.phone && (
              <a
                href={'https://wa.me/' + l.phone.replace(/\D/g, '')}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            )}
          </div>
          <p className={styles.message}>{l.description}</p>
          <dl className={styles.facts}>
            {[
              ['Enquiry type', statusLabel(d.type)],
              ['Preferred contact', d.preferredContact],
              ['Capacity / load', d.capacityInterest],
              ['Timeframe', d.timeframe],
              ['Source page', d.sourcePage],
              ['Source button', d.sourceCta],
              ['Consent received', d.consentedAt ? new Date(d.consentedAt).toLocaleString() : '—'],
              ['Workflow status', statusLabel(l.status)],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v || '—'}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className={styles.panel}>
          <h2>Manage lead</h2>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <form className={styles.stack} onSubmit={update}>
            <label>
              Status
              <select name="status" defaultValue={d.leadStatus}>
                <option value={d.leadStatus}>{statusLabel(d.leadStatus)}</option>
                {(leadTransitions[d.leadStatus] || [])
                  .filter(
                    (v) =>
                      l.kind === 'enquiries' ||
                      !['QUOTE_REQUIRED', 'QUOTED', 'CONVERTED'].includes(v),
                  )
                  .map((v) => (
                    <option key={v}>{v}</option>
                  ))}
              </select>
            </label>
            <label>
              Assign to
              <select name="assignedTo" defaultValue={d.assignedTo || ''}>
                <option value="">Unassigned</option>
                {staff
                  .filter((s) =>
                    [
                      'ADMIN',
                      'SUPER_ADMIN',
                      l.kind === 'enquiries' ? 'SALES' : 'SERVICE_MANAGER',
                    ].includes(s.role),
                  )
                  .map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
              </select>
            </label>
            <label>
              Priority
              <select name="priority" defaultValue={d.priority}>
                {['LOW', 'NORMAL', 'HIGH', 'URGENT'].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <button disabled={busy}>Save changes</button>
          </form>
          <hr />
          <form
            className={styles.stack}
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              void save('/notes', { note: f.get('note') });
            }}
          >
            <label>
              Internal note
              <textarea name="note" required minLength={2} maxLength={2000} rows={3} />
            </label>
            <button className="secondary" disabled={busy}>
              Add note
            </button>
          </form>
          <hr />
          <form
            className={styles.stack}
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              void save('/follow-ups', {
                note: f.get('note'),
                at: new Date(String(f.get('at'))).toISOString(),
              });
            }}
          >
            <label>
              Follow-up date
              <input name="at" type="datetime-local" required />
            </label>
            <label>
              Follow-up note
              <input name="note" required minLength={2} maxLength={2000} />
            </label>
            <button className="secondary" disabled={busy}>
              Schedule follow-up
            </button>
          </form>
        </section>
      </div>
      <section className={styles.panel}>
        <h2>{l.kind === 'enquiries' ? 'Quotation workflow' : 'Service workflow'}</h2>
        <p>
          {l.kind === 'enquiries'
            ? 'Qualify the lead, then prepare the quotation on this same enquiry.'
            : 'Progress this request using the existing service workflow.'}
        </p>
        {l.kind === 'enquiries' && !d.quoteRequested ? (
          <button
            disabled={
              busy || !['QUALIFIED', 'QUOTE_REQUIRED', 'QUOTED', 'FOLLOW_UP'].includes(d.leadStatus)
            }
            onClick={() => void save('/create-quote', {})}
          >
            Prepare quotation
          </button>
        ) : (
          <WorkflowForm
            module={l.kind === 'enquiries' ? 'enquiries' : 'service-requests'}
            row={l}
            onSaved={onSaved}
          />
        )}
      </section>
      <section className={styles.panel}>
        <h2>Activity timeline</h2>
        {[...(d.timeline || [])].reverse().map((t, i) => (
          <div className={styles.timeline} key={i}>
            <strong>{statusLabel(t.action)}</strong>
            <small>{new Date(t.at).toLocaleString()}</small>
            <p>{t.note}</p>
          </div>
        ))}
      </section>
    </>
  );
}
