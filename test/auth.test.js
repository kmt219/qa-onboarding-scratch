'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { hasRole, canReadDocument, canEditDocument, canDeleteDocument } = require('../src/auth');

const doc = { id: 'd1', ownerId: 'u1', visibility: 'private', collaboratorIds: ['u2'] };

test('role hierarchy', () => {
  assert.equal(hasRole({ role: 'admin' }, 'editor'), true);
  assert.equal(hasRole({ role: 'viewer' }, 'editor'), false);
  assert.equal(hasRole(null, 'editor'), false);
});

test('only owner and collaborators read a private document', () => {
  assert.equal(canReadDocument({ id: 'u1', role: 'viewer' }, doc), true);
  assert.equal(canReadDocument({ id: 'u2', role: 'viewer' }, doc), true);
  assert.equal(canReadDocument({ id: 'u3', role: 'viewer' }, doc), false);
});

test('an editor who does not own the document cannot edit it', () => {
  assert.equal(canEditDocument({ id: 'u3', role: 'editor' }, doc), false);
  assert.equal(canEditDocument({ id: 'u2', role: 'editor' }, doc), true);
});

test('only the owner deletes', () => {
  assert.equal(canDeleteDocument({ id: 'u2', role: 'editor' }, doc), false);
  assert.equal(canDeleteDocument({ id: 'u1', role: 'editor' }, doc), true);
});
