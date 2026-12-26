'use strict';

const crypto = require('crypto');

const INVITE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function createInvite(email, now = Date.now()) {
  if (typeof email !== 'string' || !email.includes('@')) {
    throw new TypeError('email is required');
  }
  return {
    token: crypto.randomBytes(16).toString('hex'),
    email: email.trim().toLowerCase(),
    createdAt: now,
    expiresAt: now + INVITE_TTL_MS,
    acceptedAt: null,
  };
}

function isExpired(invite, now = Date.now()) {
  return now >= invite.expiresAt;
}

function acceptInvite(invite, now = Date.now()) {
  if (invite.acceptedAt) {
    throw new Error('invite already accepted');
  }
  if (isExpired(invite, now)) {
    throw new Error('invite expired');
  }
  invite.acceptedAt = now;
  return invite;
}

module.exports = { INVITE_TTL_MS, createInvite, isExpired, acceptInvite };
