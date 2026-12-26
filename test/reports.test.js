'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { inWindow, eachDay, daysBetween } = require('../src/reports/window');
const { groupByDay, averageOrderValue, topCustomers, buildReport } = require('../src/reports/aggregates');
const { toCsv, reportToCsv } = require('../src/reports/csv');

const orders = [
  { customerId: 'c1', createdAt: '2026-12-01T10:00:00Z', total: 1000 },
  { customerId: 'c1', createdAt: '2026-12-01T18:00:00Z', total: 2500 },
  { customerId: 'c2', createdAt: '2026-12-02T09:00:00Z', total: 700 },
];

test('window is half open', () => {
  assert.equal(inWindow('2026-12-01T10:00:00Z', '2026-12-01', '2026-12-02'), true);
  assert.equal(inWindow('2026-12-02T00:00:00Z', '2026-12-01', '2026-12-02'), false);
});

test('eachDay lists every day in the range', () => {
  assert.deepEqual(eachDay('2026-12-01', '2026-12-04'), ['2026-12-01', '2026-12-02', '2026-12-03']);
});

test('daysBetween counts whole days', () => {
  assert.equal(daysBetween('2026-12-01T23:00:00Z', '2026-12-03T01:00:00Z'), 2);
});

test('groupByDay groups orders by utc day', () => {
  const groups = groupByDay(orders);
  assert.equal(groups.get('2026-12-01').length, 2);
});

test('average order value is rounded', () => {
  assert.equal(averageOrderValue(orders), 1400);
  assert.equal(averageOrderValue([]), 0);
});

test('top customers are sorted by revenue', () => {
  assert.deepEqual(topCustomers(orders).map((c) => c.customerId), ['c1', 'c2']);
});

test('report sums the orders inside the window', () => {
  const report = buildReport(orders, '2026-12-01', new Date('2026-12-02T12:00:00Z'));
  assert.equal(report.orders, 3);
  assert.equal(report.revenue, 4200);
});

test('csv has a header and one row per day', () => {
  const csv = reportToCsv({ days: [{ day: '2026-12-01', revenue: 3500, orders: 2 }] });
  assert.equal(csv.split('\n')[0], 'day,revenue,orders');
  assert.equal(csv.split('\n').length, 2);
});
