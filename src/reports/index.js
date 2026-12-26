'use strict';

const { buildReport, topCustomers, groupByDay, averageOrderValue } = require('./aggregates');
const { reportToCsv, customersToCsv } = require('./csv');
const { inWindow, eachDay, daysBetween } = require('./window');

function summary(report) {
  const best = report.days.reduce(
    (acc, day) => (day.revenue > acc.revenue ? day : acc),
    { day: null, revenue: 0 }
  );
  return {
    range: `${report.start.slice(0, 10)} to ${report.end.slice(0, 10)}`,
    days: report.days.length,
    orders: report.orders,
    revenue: report.revenue,
    averageOrderValue: report.averageOrderValue,
    bestDay: best.day,
  };
}

function exportAll(orders, start, now = new Date()) {
  const report = buildReport(orders, start, now);
  const customers = topCustomers(orders, 10);
  return {
    report,
    summary: summary(report),
    files: {
      'report.csv': reportToCsv(report),
      'customers.csv': customersToCsv(customers),
    },
  };
}

module.exports = {
  buildReport,
  topCustomers,
  groupByDay,
  averageOrderValue,
  summary,
  exportAll,
  reportToCsv,
  customersToCsv,
  inWindow,
  eachDay,
  daysBetween,
};
