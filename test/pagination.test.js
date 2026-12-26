'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { offsetFor, pageCount, paginate } = require('../src/pagination');

test('offsets are 1-based', () => {
  assert.equal(offsetFor(1, 20), 0);
  assert.equal(offsetFor(3, 20), 40);
});

test('rejects invalid pages', () => {
  assert.throws(() => offsetFor(0), RangeError);
  assert.throws(() => offsetFor(1.5), RangeError);
});

test('page count rounds up', () => {
  assert.equal(pageCount(0), 0);
  assert.equal(pageCount(41, 20), 3);
});

test('paginate returns the requested slice', () => {
  const items = Array.from({ length: 45 }, (_, i) => i);
  assert.deepEqual(paginate(items, 1, 20).length, 20);
  assert.deepEqual(paginate(items, 3, 20), [40, 41, 42, 43, 44]);
});
