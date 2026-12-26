'use strict';

const { inWindow, eachDay, startOfDay } = require('./window');

function dayKey(timestamp) {
  return new Date(timestamp).toISOString().slice(0, 10);
}

function groupByDay(orders) {
  const groups = new Map();
  for (const order of orders) {
    const key = dayKey(order.createdAt);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(order);
  }
  return groups;
}

function sumRevenue(orders) {
  return orders.reduce((acc, order) => acc + order.total, 0);
}

function averageOrderValue(orders) {
  if (orders.length === 0) return 0;
  return Math.round(sumRevenue(orders) / orders.length);
}

function revenueByDay(orders, start, end) {
  const buckets = new Map();
  for (const day of eachDay(start, end)) buckets.set(day, 0);
  for (const order of orders) {
    if (!inWindow(order.createdAt, start, end)) continue;
    const key = dayKey(order.createdAt);
    if (buckets.has(key)) buckets.set(key, buckets.get(key) + order.total);
  }
  return buckets;
}

// The report covers "from start up to and including today".
function buildReport(orders, start, now = new Date()) {
  const end = new Date(startOfDay(now).getTime() + 24 * 60 * 60 * 1000);
  const rows = [];
  for (const [day, revenue] of revenueByDay(orders, start, end)) {
    rows.push({ day, revenue });
  }
  const inRange = orders.filter((order) => inWindow(order.createdAt, start, end));
  return {
    start: startOfDay(start).toISOString(),
    end: end.toISOString(),
    days: rows,
    orders: inRange.length,
    revenue: sumRevenue(inRange),
    averageOrderValue: averageOrderValue(inRange),
  };
}

function topCustomers(orders, limit = 5) {
  const totals = [];
  for (const order of orders) {
    const existing = totals.find((entry) => entry.customerId === order.customerId);
    if (existing) {
      existing.revenue += order.total;
      existing.orders += 1;
    } else {
      totals.push({ customerId: order.customerId, revenue: order.total, orders: 1 });
    }
  }
  totals.sort((a, b) => b.revenue - a.revenue);
  return totals.slice(0, limit);
}

module.exports = { dayKey, groupByDay, sumRevenue, averageOrderValue, revenueByDay, buildReport, topCustomers };
