'use client';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { useStore } from '@/providers/store-provider';
import { permitted } from '@megha/constants';
import Link from 'next/link';
export function LeadSummary() {
  const { user } = useStore();
  const { data } = useQuery({
    queryKey: ['private', user?._id, 'admin', 'leads', 'summary'],
    queryFn: () =>
      api<{ counts: { new: number; due: number; quotes: number } }>('/admin/leads?limit=1'),
    enabled: !!user && permitted(user.role, 'leads'),
    staleTime: 30000,
  });
  if (!data) return null;
  return (
    <section
      className="adm-card"
      style={{
        padding: '18px 22px',
        marginBottom: 20,
        display: 'flex',
        gap: 20,
        flexWrap: 'wrap',
        alignItems: 'center',
      }}
    >
      <strong>Corporate leads</strong>
      <Link href="/admin/leads">
        {data.counts.new} new · {data.counts.due} follow-ups due · {data.counts.quotes} quotes
        required →
      </Link>
    </section>
  );
}
