'use strict';

const ROLES = ['viewer', 'editor', 'admin'];

function hasRole(user, role) {
  if (!user || !user.role) return false;
  if (ROLES.indexOf(role) === -1) return false;
  return ROLES.indexOf(user.role) >= ROLES.indexOf(role);
}

function canReadDocument(user, doc) {
  if (!user || !doc) return false;
  if (doc.visibility === 'public') return true;
  if (hasRole(user, 'admin')) return true;
  if (doc.ownerId === user.id) return true;
  return Array.isArray(doc.collaboratorIds) && doc.collaboratorIds.includes(user.id);
}

function canEditDocument(user, doc) {
  if (!user || !doc) return false;
  if (hasRole(user, 'admin')) return true;
  if (!hasRole(user, 'editor')) return false;
  if (doc.ownerId === user.id) return true;
  return Array.isArray(doc.collaboratorIds) && doc.collaboratorIds.includes(user.id);
}

function canDeleteDocument(user, doc) {
  if (!user || !doc) return false;
  if (hasRole(user, 'admin')) return true;
  return doc.ownerId === user.id;
}

module.exports = { ROLES, hasRole, canReadDocument, canEditDocument, canDeleteDocument };
