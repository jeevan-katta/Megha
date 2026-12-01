import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { leadSchema, contentSchema } from '@megha/validation';
import { permitted } from '@megha/constants';
const valid = () => ({
  idempotencyKey: randomUUID(),
  name: 'Test Customer',
  email: 'test@example.com',
  type: 'CONSULTATION',
  message: 'We need a laundry equipment consultation.',
  consent: true,
  sourcePage: '/',
  sourceUrl: 'https://example.com/',
  sourceCta: 'Welcome form',
});
test('a corporate lead needs contact details and explicit consent', () => {
  assert.ok(leadSchema.safeParse(valid()).success);
  assert.equal(leadSchema.safeParse({ ...valid(), email: '' }).success, false);
  assert.equal(leadSchema.safeParse({ ...valid(), consent: false }).success, false);
  assert.ok(leadSchema.safeParse({ ...valid(), email: '', phone: '9876543210' }).success);
  assert.equal(
    leadSchema.safeParse({ ...valid(), email: '', phone: '9876543210', preferredContact: 'EMAIL' })
      .success,
    false,
  );
});
test('lead source and record references are validated', () => {
  assert.equal(leadSchema.safeParse({ ...valid(), machineId: 'made-up-model' }).success, false);
  assert.equal(
    leadSchema.safeParse({ ...valid(), sourceUrl: 'javascript:alert(1)' }).success,
    false,
  );
  assert.equal(leadSchema.safeParse({ ...valid(), website: 'bot' }).success, false);
});
test('corporate publication requires provenance', () => {
  const value = {
    title: 'About Megha',
    description: 'Approved introduction.',
    status: 'PUBLISHED',
    data: { slug: 'about', section: 'corporate' },
  };
  assert.equal(contentSchema.safeParse(value).success, false);
  assert.ok(
    contentSchema.safeParse({
      ...value,
      data: { ...value.data, source: 'Approved company brief', lastVerifiedAt: '2026-11-07' },
    }).success,
  );
  assert.ok(contentSchema.safeParse({ ...value, status: 'DRAFT' }).success);
});
test('lead permissions follow sales and service responsibilities', () => {
  for (const role of ['SUPER_ADMIN', 'ADMIN', 'SALES', 'SERVICE_MANAGER'])
    assert.ok(permitted(role, 'leads'));
  for (const role of ['CUSTOMER', 'TECHNICIAN', 'INVENTORY_MANAGER'])
    assert.equal(permitted(role, 'leads'), false);
});
