import { AdminLeads } from '@/features/admin/admin-leads';
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AdminLeads id={id} />;
}
