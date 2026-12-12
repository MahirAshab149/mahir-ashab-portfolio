import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizePathname, resolveRoute } from './routing';

const SLUGS = ['iridss', 'tuitionmate'] as const;

test('normalizes root and trailing slashes cleanly', () => {
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/projects/iridss/'), '/projects/iridss');
  assert.equal(normalizePathname('/projects/iridss?ref=hero#top'), '/projects/iridss');
});

test('resolves home, valid project slugs, and unknown routes', () => {
  assert.deepEqual(resolveRoute('/', SLUGS), { view: 'home' });
  assert.deepEqual(resolveRoute('/projects/iridss', SLUGS), {
    view: 'project',
    slug: 'iridss',
  });
  assert.deepEqual(resolveRoute('/projects/tuitionmate/', SLUGS), {
    view: 'project',
    slug: 'tuitionmate',
  });
  assert.deepEqual(resolveRoute('/projects/unknown', SLUGS), {
    view: 'not-found',
    path: '/projects/unknown',
  });
  assert.deepEqual(resolveRoute('/does-not-exist', SLUGS), {
    view: 'not-found',
    path: '/does-not-exist',
  });
});
