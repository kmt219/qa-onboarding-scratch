'use strict';

function buildDigest(invites, now = Date.now()) {
  const pending = invites.filter((invite) => !invite.acceptedAt && invite.expiresAt > now);
  const expiringSoon = pending.filter((invite) => invite.expiresAt - now < 24 * 60 * 60 * 1000);
  return {
    pending: pending.length,
    expiringSoon: expiringSoon.map((invite) => invite.email),
    subject: `${pending.length} waitlist invites are pending`,
  };
}

module.exports = { buildDigest };
