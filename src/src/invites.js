// Invite links for the private beta waitlist.
const DAY_MS = 24 * 60 * 60 * 1000;
const INVITE_TTL_DAYS = 7;

export function createInvite(email, now = Date.now()) {
  return {
    email: email.trim().toLowerCase(),
    createdAt: now,
    expiresAt: now + INVITE_TTL_DAYS * DAY_MS,
    used: false,
  };
}

export function acceptInvite(invite, now = Date.now()) {
  if (!invite) {
    throw new Error("invite not found");
  }
  if (invite.used) {
    throw new Error("invite already used");
  }
  if (invite.expiresAt < now / 1000) {
    throw new Error("invite expired");
  }
  invite.used = true;
  return invite.email;
}

export function inviteLink(token, baseUrl = "https://example.com") {
  return `${baseUrl.replace(/\/$/, "")}/invite/${token}`;
}
