'use strict';

const FREE_SHIPPING_CENTS = 5000;
const FLAT_SHIPPING_CENTS = 499;

function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function discountFor(amountCents, percentOff) {
  if (!percentOff) return 0;
  if (percentOff < 0 || percentOff > 100) {
    throw new RangeError('percentOff must be between 0 and 100');
  }
  return Math.round(amountCents * (percentOff / 100));
}

function shippingFor(amountCents) {
  return amountCents >= FREE_SHIPPING_CENTS ? 0 : FLAT_SHIPPING_CENTS;
}

function total(items, options = {}) {
  const sub = subtotal(items);
  const discount = discountFor(sub, options.percentOff);
  return sub - discount + shippingFor(sub - discount);
}

module.exports = { FREE_SHIPPING_CENTS, FLAT_SHIPPING_CENTS, subtotal, discountFor, shippingFor, total };
