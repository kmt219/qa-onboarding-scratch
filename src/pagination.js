'use strict';

const DEFAULT_PAGE_SIZE = 20;

function offsetFor(page, size = DEFAULT_PAGE_SIZE) {
  if (!Number.isInteger(page) || page < 1) {
    throw new RangeError('page must be a positive integer');
  }
  return (page - 1) * size;
}

function pageCount(total, size = DEFAULT_PAGE_SIZE) {
  if (total <= 0) return 0;
  return Math.ceil(total / size);
}

function paginate(items, page, size = DEFAULT_PAGE_SIZE) {
  const start = offsetFor(page, size);
  return items.slice(start, start + size);
}

module.exports = { DEFAULT_PAGE_SIZE, offsetFor, pageCount, paginate };
