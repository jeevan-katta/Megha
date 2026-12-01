import { z } from 'zod';
const id = z.string().regex(/^[a-f0-9]{24}$/);
const text = (max: number) => z.string().trim().max(max).default('');
export const leadSchema = z
  .object({
    idempotencyKey: z.string().uuid(),
    name: z.string().trim().min(2).max(120),
    email: z.union([z.string().trim().email().max(254), z.literal('')]).default(''),
    phone: z
      .union([
        z
          .string()
          .trim()
          .regex(/^\+?[0-9 ()-]{8,20}$/),
        z.literal(''),
      ])
      .default(''),
    type: z.enum(['MACHINE_QUOTE', 'SPARE_PART', 'CONSULTATION', 'SERVICE', 'TECHNICAL_SUPPORT']),
    message: z.string().trim().min(10).max(5000),
    consent: z.literal(true),
    company: text(200),
    city: text(100),
    state: text(100),
    capacityInterest: text(150),
    timeframe: text(150),
    preferredContact: z.enum(['EMAIL', 'PHONE', 'WHATSAPP', 'ANY']).default('ANY'),
    machineId: id.optional(),
    variantId: id.optional(),
    productId: id.optional(),
    sourcePage: z.string().trim().max(200).startsWith('/'),
    sourceUrl: z
      .string()
      .url()
      .max(2000)
      .refine((v) => /^https?:\/\//.test(v)),
    sourceCta: z.string().trim().min(1).max(150),
    interest: text(200),
    website: z.string().max(0).optional(),
  })
  .strict()
  .superRefine((v, ctx) => {
    if (!v.email && !v.phone)
      ctx.addIssue({
        code: 'custom',
        path: ['email'],
        message: 'Enter a phone number or email address.',
      });
    if (v.preferredContact === 'EMAIL' && !v.email)
      ctx.addIssue({
        code: 'custom',
        path: ['email'],
        message: 'Email is required for email contact.',
      });
    if (['PHONE', 'WHATSAPP'].includes(v.preferredContact) && !v.phone)
      ctx.addIssue({
        code: 'custom',
        path: ['phone'],
        message: 'Phone is required for your preferred contact method.',
      });
  });
export const leadStates = [
  'NEW',
  'CONTACTED',
  'QUALIFIED',
  'QUOTE_REQUIRED',
  'QUOTED',
  'FOLLOW_UP',
  'CONVERTED',
  'LOST',
  'CLOSED',
] as const;
export const leadTransitions: Record<string, readonly string[]> = {
  NEW: ['CONTACTED', 'CLOSED'],
  CONTACTED: ['QUALIFIED', 'FOLLOW_UP', 'LOST', 'CLOSED'],
  QUALIFIED: ['QUOTE_REQUIRED', 'FOLLOW_UP', 'LOST', 'CLOSED'],
  QUOTE_REQUIRED: ['FOLLOW_UP', 'LOST', 'CLOSED'],
  QUOTED: ['FOLLOW_UP', 'CONVERTED', 'LOST', 'CLOSED'],
  FOLLOW_UP: ['CONTACTED', 'QUALIFIED', 'QUOTE_REQUIRED', 'CONVERTED', 'LOST', 'CLOSED'],
  CONVERTED: [],
  LOST: [],
  CLOSED: [],
};
export const leadPatchSchema = z
  .object({
    version: z.number().int().min(0),
    status: z.enum(leadStates).optional(),
    assignedTo: id.nullable().optional(),
    priority: z.enum(['LOW', 'NORMAL', 'HIGH', 'URGENT']).optional(),
  })
  .strict();
export const leadNoteSchema = z
  .object({ version: z.number().int().min(0), note: z.string().trim().min(2).max(2000) })
  .strict();
export const leadFollowUpSchema = leadNoteSchema.extend({ at: z.string().datetime() });
export const leadQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  q: text(100),
  status: z.enum(leadStates).optional(),
  tab: z.enum(['all', 'new', 'follow-up', 'quoted', 'converted', 'closed']).default('all'),
  assignedTo: id.optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
});
