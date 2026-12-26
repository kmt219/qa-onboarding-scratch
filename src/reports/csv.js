'use strict';

const COLUMNS = ['day', 'revenue', 'orders'];

function rowFor(entry) {
  return COLUMNS.map((column) => String(entry[column])).join(',');
}

function toCsv(rows, columns = COLUMNS) {
  const header = columns.join(',');
  const body = rows.map((row) => columns.map((column) => String(row[column])).join(','));
  return [header, ...body].join('\n');
}

function reportToCsv(report) {
  return toCsv(report.days.map((entry) => ({ day: entry.day, revenue: entry.revenue, orders: entry.orders })));
}

function customersToCsv(customers) {
  const header = 'customerId,revenue,orders';
  const body = customers.map((customer) => [customer.customerId, customer.revenue, customer.orders].join(','));
  return [header, ...body].join('\n');
}

module.exports = { COLUMNS, rowFor, toCsv, reportToCsv, customersToCsv };
