'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { createInvite, isExpired, acceptInvite, INVITE_TTL_MS } = require('../src/invite');

test('invites expire after the ttl', () => {
  const now = 1_700_000_000_000;
  const invite = createInvite('sam@example.com', now);
  assert.equal(isExpired(invite, now + INVITE_TTL_MS - 1), false);
  assert.equal(isExpired(invite, now + INVITE_TTL_MS), true);
});

test('an invite can only be accepted once', () => {
  const invite = createInvite('sam@example.com');
  acceptInvite(invite);
  assert.throws(() => acceptInvite(invite));
});
