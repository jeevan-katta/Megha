import { Router } from 'express';
import { z } from 'zod';
import { Entity } from '../records/record.model';
const section = z.enum([
  'resource',
  'faq',
  'policy',
  'banner',
  'corporate',
  'machine-category',
  'industry',
  'service',
]);
const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(150);
export const contentRoutes = Router();
contentRoutes.get('/published-paths', async (_req, res) => {
  const records = await Entity.find({
    kind: 'content',
    status: 'PUBLISHED',
    'data.section': { $in: ['resource', 'policy'] },
  })
    .select('data.section data.slug -_id')
    .lean();
  const paths = records.flatMap((record) => {
    const parsed = slug.safeParse(record.data?.slug);
    return parsed.success ? [{ section: record.data.section, slug: parsed.data }] : [];
  });
  res.json({ data: paths });
});
contentRoutes.get('/:section/:slug', async (req, res) => {
  const record = await Entity.findOne({
    kind: 'content',
    status: 'PUBLISHED',
    'data.section': section.parse(req.params.section),
    'data.slug': slug.parse(req.params.slug),
  })
    .select('title description')
    .lean();
  res.json({ data: record });
});
