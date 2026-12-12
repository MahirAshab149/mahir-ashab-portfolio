import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactPayload } from './contactValidation';

test('accepts valid contact submission and trims whitespace', () => {
  const result = validateContactPayload({
    name: '  Amina Rahman  ',
    email: 'amina@example.com',
    subject: 'Collaboration Inquiry',
    message: 'Hello Syed Mahir, I would love to discuss your IRIDSS architecture.',
    website: '',
  });

  assert.equal(result.ok, true);
  if (result.ok && !result.honeypot) {
    assert.equal(result.data.name, 'Amina Rahman');
    assert.equal(result.data.email, 'amina@example.com');
  }
});

test('flags honeypot submissions without exposing error', () => {
  const result = validateContactPayload({
    name: 'Bot',
    email: 'bot@spam.example',
    subject: 'Buy now',
    message: 'Automated spam message content here.',
    website: 'https://spam.example',
  });

  assert.deepEqual(result, { ok: true, honeypot: true });
});

test('rejects invalid email and short fields with field-level errors', () => {
  const result = validateContactPayload({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });

  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.fieldErrors.name);
    assert.ok(result.fieldErrors.email);
    assert.ok(result.fieldErrors.subject);
    assert.ok(result.fieldErrors.message);
  }
});
