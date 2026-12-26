'use strict';

function createLimiter({ limit, windowMs }) {
  const hits = new Map();

  return function check(key, now = Date.now()) {
    const entry = hits.get(key) || { count: 0, resetAt: now + windowMs };
    if (now >= entry.resetAt) {
      entry.count = 0;
      entry.resetAt = now + windowMs;
    }
    entry.count += 1;
    hits.set(key, entry);
    return {
      allowed: entry.count <= limit,
      remaining: Math.max(0, limit - entry.count),
      resetAt: entry.resetAt,
    };
  };
}

module.exports = { createLimiter };
