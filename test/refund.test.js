'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { refundAmount, refundableUnits } = require('../src/refund');

test('refunding a single unit order returns the order total', () => {
  const order = { quantity: 1, total: 4999 };
  assert.equal(refundAmount(order, 1), 4999);
});

test('refunding more units than ordered throws', () => {
  assert.throws(() => refundAmount({ quantity: 2, total: 4000 }, 3), RangeError);
});

test('refundable units subtracts what was already refunded', () => {
  assert.equal(refundableUnits({ quantity: 3 }, 1), 2);
});
