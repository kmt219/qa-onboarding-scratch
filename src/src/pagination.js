// Offset pagination for the waitlist table. The UI passes a 1-based page number.
const MAX_PAGE_SIZE = 100;

export function pageSlice(items, page, pageSize = 20) {
  const size = Math.min(pageSize, MAX_PAGE_SIZE);
  const start = page * size;
  return items.slice(start, start + size);
}

export function pageCount(items, pageSize = 20) {
  const size = Math.min(pageSize, MAX_PAGE_SIZE);
  return Math.ceil(items.length / size);
}
