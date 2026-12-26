'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { subtotal, discountFor, shippingFor, total } = require('../src/cart');

const items = [
  { price: 2000, quantity: 1 },
  { price: 1500, quantity: 2 },
];

test('subtotal multiplies price by quantity', () => {
  assert.equal(subtotal(items), 5000);
});

test('discount is rounded to the nearest cent', () => {
  assert.equal(discountFor(5000, 10), 500);
  assert.equal(discountFor(333, 10), 33);
});

test('shipping is free at the threshold', () => {
  assert.equal(shippingFor(5000), 0);
  assert.equal(shippingFor(4999), 499);
});

test('total applies the discount before the shipping threshold', () => {
  assert.equal(total(items, { percentOff: 10 }), 4999);
  assert.equal(total([{ price: 5200, quantity: 1 }], { percentOff: 10 }), 4680 + 499);
});
