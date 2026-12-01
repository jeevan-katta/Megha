import { Router } from 'express';
import { z } from 'zod';
import { Machine } from './machine.model';
import { Entity } from '../records/record.model';
import { Compatibility } from '../compatibility/compatibility.model';
import { Product } from '../products/product.model';
import { DomainError } from '../../shared/errors/domain-error';
export const machineRoutes = Router();
machineRoutes.get('/:slug/context', async (req, res) => {
  const slug = z
    .string()
    .max(150)
    .regex(/^[a-z0-9-]+$/)
    .parse(req.params.slug);
  const machine = await Machine.findOne({ slug, active: true }).select('_id').lean();
  if (!machine) throw new DomainError('NOT_FOUND', 'Machine not found.', 404);
  const variants = await Entity.find({
    kind: 'machine-models',
    status: 'ACTIVE',
    'data.machineId': String(machine._id),
  })
    .select('title description data.modelNumber data.manufacturer')
    .limit(100)
    .lean();
  const links = variants.length
    ? await Compatibility.find({
        machineModelId: { $in: variants.map((v) => String(v._id)) },
        verified: true,
      })
        .select('productId')
        .limit(200)
        .lean()
    : [];
  const products = links.length
    ? await Product.find({ _id: { $in: links.map((l) => l.productId) }, active: true })
        .select('name slug image partNumber')
        .limit(20)
        .lean()
    : [];
  res.json({ data: { variants, products } });
});
