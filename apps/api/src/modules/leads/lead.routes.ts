import { Router } from 'express';
import { objectId } from '@megha/validation';
import { actor, authenticated, type Actor } from '../../middleware/authenticate.middleware';
import { rateLimit } from '../../middleware/rate-limit.middleware';
import * as service from './lead.service';
export const leadRoutes = Router();
leadRoutes.post('/', rateLimit('corporate-leads', 10, 15 * 60000), async (req, res) =>
  res
    .status(201)
    .json({
      data: await service.submitLead(req.body, (res.locals.user as Actor | undefined)?._id),
    }),
);
export const adminLeadRoutes = Router();
adminLeadRoutes.use(authenticated);
adminLeadRoutes.get('/', async (req, res) =>
  res.json({ data: await service.listLeads(actor(res), req.query) }),
);
adminLeadRoutes.get('/assignees', async (_req, res) =>
  res.json({ data: await service.assignees(actor(res)) }),
);
adminLeadRoutes.get('/:id', async (req, res) =>
  res.json({ data: await service.leadDetail(actor(res), objectId.parse(req.params.id)) }),
);
adminLeadRoutes.patch('/:id', async (req, res) =>
  res.json({
    data: await service.updateLead(actor(res), objectId.parse(req.params.id), 'update', req.body),
  }),
);
for (const [path, action] of [
  ['notes', 'note'],
  ['follow-ups', 'follow-up'],
  ['create-quote', 'create-quote'],
])
  adminLeadRoutes.post('/:id/' + path, async (req, res) =>
    res.json({
      data: await service.updateLead(actor(res), objectId.parse(req.params.id), action, req.body),
    }),
  );
