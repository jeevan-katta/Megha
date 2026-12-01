import { createHash } from 'node:crypto';
import {
  leadSchema,
  leadPatchSchema,
  leadNoteSchema,
  leadFollowUpSchema,
  leadQuerySchema,
  leadTransitions,
} from '@megha/validation';
import type { Actor } from '../../middleware/authenticate.middleware';
import { DomainError } from '../../shared/errors/domain-error';
import { Entity } from '../records/record.model';
import { Machine } from '../machines/machine.model';
import { Product } from '../products/product.model';
import { User } from '../users/user.model';
import { nextNumber } from '../counters/counter.service';
import { audit } from '../audit/audit.service';

export async function submitLead(input: unknown, ownerId?: string) {
  const v = leadSchema.parse(input);
  const { idempotencyKey, ...payload } = v;
  const leadKey = createHash('sha256').update(idempotencyKey).digest('hex');
  const leadHash = createHash('sha256')
    .update(JSON.stringify({ ...payload, ownerId: ownerId ?? null }))
    .digest('hex');
  const existing = await Entity.findOne({ leadKey }).select('number leadHash').lean();
  if (existing) {
    if (existing.leadHash !== leadHash)
      throw new DomainError(
        'IDEMPOTENCY_CONFLICT',
        'This request key was used for different information. Start a new enquiry.',
        409,
      );
    return { number: existing.number };
  }
  const [machine, product, variant] = await Promise.all([
    v.machineId ? Machine.findOne({ _id: v.machineId, active: true }).select('name').lean() : null,
    v.productId ? Product.findOne({ _id: v.productId, active: true }).select('name').lean() : null,
    v.variantId
      ? Entity.findOne({ _id: v.variantId, kind: 'machine-models', status: 'ACTIVE' })
          .select('title data.machineId')
          .lean()
      : null,
  ]);
  if (
    (v.machineId && !machine) ||
    (v.productId && !product) ||
    (v.variantId && (!variant || !v.machineId || String(variant.data?.machineId) !== v.machineId))
  )
    throw new DomainError(
      'INVALID_CONTEXT',
      'The selected machine, variant or product is not available. Refresh and try again.',
    );
  const kind = v.type === 'SERVICE' ? 'service-requests' : 'enquiries';
  const now = new Date();
  const record = {
    kind,
    leadKey,
    leadHash,
    number: await nextNumber('MEGHA-LEAD'),
    ownerId,
    name: v.name,
    email: v.email.toLowerCase(),
    phone: v.phone,
    title: machine?.name || product?.name || v.interest || v.type.replaceAll('_', ' '),
    description: v.message,
    status: 'NEW',
    history: [{ status: 'SUBMITTED', at: now }],
    data: {
      ...payload,
      isLead: true,
      leadStatus: 'NEW',
      priority: 'NORMAL',
      consentedAt: now,
      consentVersion: 'corporate-enquiry-v1',
      machine: machine?.name,
      product: product?.name,
      timeline: [{ action: 'RECEIVED', at: now, note: 'Request received through the website.' }],
    },
  };
  try {
    const saved = await Entity.create(record);
    return { number: saved.number };
  } catch (error) {
    if ((error as { code?: number }).code !== 11000) throw error;
    const duplicate = await Entity.findOne({ leadKey }).select('number leadHash').lean();
    if (!duplicate || duplicate.leadHash !== leadHash)
      throw new DomainError(
        'IDEMPOTENCY_CONFLICT',
        'A different request already used this request key.',
        409,
      );
    return { number: duplicate.number };
  }
}

function access(user: Actor) {
  if (!['SUPER_ADMIN', 'ADMIN', 'SALES', 'SERVICE_MANAGER'].includes(user.role))
    throw new DomainError('FORBIDDEN', 'Lead access requires sales or service permission.', 403);
  return {
    'data.isLead': true,
    ...(user.role === 'SALES'
      ? { kind: 'enquiries' }
      : user.role === 'SERVICE_MANAGER'
        ? { kind: 'service-requests' }
        : {}),
  };
}
export async function listLeads(user: Actor, input: unknown) {
  const v = leadQuerySchema.parse(input),
    base = access(user);
  const tabs: Record<string, object> = {
    new: { 'data.leadStatus': 'NEW' },
    'follow-up': {
      'data.nextFollowUpAt': { $lte: new Date() },
      'data.leadStatus': { $nin: ['CONVERTED', 'LOST', 'CLOSED'] },
    },
    quoted: { status: { $in: ['QUOTE_SENT', 'NEGOTIATION', 'ACCEPTED', 'CONVERTED'] } },
    converted: { 'data.leadStatus': 'CONVERTED' },
    closed: { 'data.leadStatus': { $in: ['CLOSED', 'LOST'] } },
  };
  const where = {
    ...base,
    ...tabs[v.tab],
    ...(v.status ? { 'data.leadStatus': v.status } : {}),
    ...(v.assignedTo ? { 'data.assignedTo': v.assignedTo } : {}),
    ...(v.from || v.to
      ? {
          createdAt: {
            ...(v.from ? { $gte: new Date(v.from) } : {}),
            ...(v.to ? { $lte: new Date(v.to) } : {}),
          },
        }
      : {}),
    ...(v.q
      ? {
          $or: ['number', 'name', 'email', 'phone', 'title', 'data.company', 'data.sourcePage'].map(
            (key) => ({
              [key]: { $regex: v.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' },
            }),
          ),
        }
      : {}),
  };
  const [items, total, fresh, due, quotes] = await Promise.all([
    Entity.find(where)
      .select('-leadHash -leadKey -data.timeline -data.message -description')
      .sort({ createdAt: -1, _id: -1 })
      .skip((v.page - 1) * v.limit)
      .limit(v.limit)
      .lean(),
    Entity.countDocuments(where),
    Entity.countDocuments({ ...base, 'data.leadStatus': 'NEW' }),
    Entity.countDocuments({ ...base, ...tabs['follow-up'] }),
    Entity.countDocuments({ ...base, 'data.leadStatus': 'QUOTE_REQUIRED' }),
  ]);
  return {
    items,
    total,
    page: v.page,
    pages: Math.max(1, Math.ceil(total / v.limit)),
    counts: { new: fresh, due, quotes },
  };
}
async function document(user: Actor, id: string) {
  const record = await Entity.findOne({ _id: id, ...access(user) });
  if (!record) throw new DomainError('NOT_FOUND', 'Lead not found.', 404);
  return record;
}
export async function leadDetail(user: Actor, id: string) {
  const r = (await document(user, id)).toObject();
  const { leadKey: _key, leadHash: _hash, ...publicStaff } = r;
  return publicStaff;
}
export async function assignees(user: Actor) {
  access(user);
  return User.find({
    active: true,
    role: {
      $in: [
        'SUPER_ADMIN',
        'ADMIN',
        ...(user.role === 'SALES'
          ? ['SALES']
          : user.role === 'SERVICE_MANAGER'
            ? ['SERVICE_MANAGER']
            : ['SALES', 'SERVICE_MANAGER']),
      ],
    },
  })
    .select('name role')
    .sort({ name: 1 })
    .lean();
}

export async function updateLead(user: Actor, id: string, action: string, input: unknown) {
  const v =
    action === 'note'
      ? leadNoteSchema.parse(input)
      : action === 'follow-up'
        ? leadFollowUpSchema.parse(input)
        : leadPatchSchema.parse(input);
  const record = await document(user, id);
  if (record.__v !== v.version)
    throw new DomainError('UPDATE_CONFLICT', 'This lead changed. Refresh and retry.', 409);
  let note = '';
  if ('note' in v) note = v.note;
  if ('at' in v && typeof v.at === 'string') {
    if (new Date(v.at) <= new Date())
      throw new DomainError('INVALID_DATE', 'Choose a future follow-up date.');
    record.data = { ...record.data, nextFollowUpAt: new Date(v.at) };
  }
  if ('assignedTo' in v && v.assignedTo !== undefined) {
    const roles =
      record.kind === 'service-requests'
        ? ['SUPER_ADMIN', 'ADMIN', 'SERVICE_MANAGER']
        : ['SUPER_ADMIN', 'ADMIN', 'SALES'];
    const staff = v.assignedTo
      ? await User.findOne({ _id: v.assignedTo, active: true, role: { $in: roles } })
          .select('name')
          .lean()
      : null;
    if (v.assignedTo && !staff)
      throw new DomainError(
        'INVALID_ASSIGNEE',
        'Choose an active staff member with the correct role.',
      );
    record.data = { ...record.data, assignedTo: v.assignedTo, assignedName: staff?.name || '' };
  }
  if ('priority' in v && v.priority) record.data = { ...record.data, priority: v.priority };
  if ('status' in v && v.status && v.status !== record.data?.leadStatus) {
    const current = record.data?.leadStatus || 'NEW';
    if (!leadTransitions[current]?.includes(v.status))
      throw new DomainError('INVALID_TRANSITION', 'This lead status change is not allowed.', 409);
    if (
      record.kind === 'service-requests' &&
      ['QUOTE_REQUIRED', 'QUOTED', 'CONVERTED'].includes(v.status)
    )
      throw new DomainError(
        'SERVICE_WORKFLOW',
        'Manage service progress in Service Requests.',
        409,
      );
    if (v.status === 'CONVERTED' && !['ACCEPTED', 'CONVERTED'].includes(record.status || ''))
      throw new DomainError(
        'QUOTE_ACCEPTANCE_REQUIRED',
        'Record quote acceptance in the enquiry workflow before marking converted.',
        409,
      );
    record.data = { ...record.data, leadStatus: v.status };
    note = note || `Status changed from ${current} to ${v.status}.`;
  }
  if (action === 'create-quote') {
    if (record.kind !== 'enquiries')
      throw new DomainError('SERVICE_WORKFLOW', 'Use Service Requests for this enquiry.', 409);
    if (!['QUALIFIED', 'QUOTE_REQUIRED', 'QUOTED', 'FOLLOW_UP'].includes(record.data?.leadStatus))
      throw new DomainError('QUALIFY_FIRST', 'Qualify this lead before preparing a quote.', 409);
    if (record.status === 'NEW') record.status = 'CONTACTED';
    record.data = { ...record.data, leadStatus: 'QUOTE_REQUIRED', quoteRequested: true };
    note = 'Quotation requested. Continue in the existing enquiry quotation editor.';
  }
  record.data = {
    ...record.data,
    timeline: [
      ...(record.data?.timeline || []),
      {
        action,
        at: new Date(),
        actorId: user._id,
        note: note || 'Assignment or priority updated.',
      },
    ],
  };
  record.markModified('data');
  await record.save();
  await audit(user._id, action.toUpperCase(), 'leads', id);
  return leadDetail(user, id);
}
