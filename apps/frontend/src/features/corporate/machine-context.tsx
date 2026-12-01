import { serverMachineContext } from '@/lib/server-api';
import { LeadButton } from './lead-form';
import Link from 'next/link';
import s from './corporate.module.css';
export async function MachineContext({ slug, machineId }: { slug: string; machineId: string }) {
  const context = await serverMachineContext(slug);
  if (!context?.variants.length && !context?.products.length) return null;
  return (
    <section className={`${s.section} ${s.lightSection}`}>
      {!!context?.variants.length && (
        <>
          <p className={s.eyebrow}>CATALOGUE MODELS</p>
          <h2>Discuss your configuration.</h2>
          <div className={s.infoGrid} style={{ marginTop: 35 }}>
            {context.variants.map((v) => (
              <article key={v._id}>
                <h3>{v.title}</h3>
                <p>Model: {v.data.modelNumber}</p>
                <p>{v.description}</p>
                <div className={s.actions}>
                  <LeadButton
                    context={{
                      type: 'MACHINE_QUOTE',
                      machineId,
                      variantId: v._id,
                      interest: v.title,
                    }}
                  >
                    Enquire about this model
                  </LeadButton>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
      {!!context?.products.length && (
        <div style={{ marginTop: 40 }}>
          <h3>Compatible spare parts</h3>
          <p>Match the exact model and part number before ordering.</p>
          <ul className={s.list}>
            {context.products.map((p) => (
              <li key={p._id}>
                <Link href={'/product/' + p.slug}>
                  {p.name}
                  {p.partNumber ? ' — ' + p.partNumber : ''}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
