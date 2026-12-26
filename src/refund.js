'use strict';

function refundAmount(order, units) {
  if (!Number.isInteger(units) || units <= 0) {
    throw new RangeError('units must be a positive integer');
  }
  if (units > order.quantity) {
    throw new RangeError('cannot refund more units than were ordered');
  }
  const unitPrice = order.total / order.quantity;
  return Math.round(unitPrice * units);
}

function refundableUnits(order, alreadyRefunded = 0) {
  return Math.max(0, order.quantity - alreadyRefunded);
}

module.exports = { refundAmount, refundableUnits };
