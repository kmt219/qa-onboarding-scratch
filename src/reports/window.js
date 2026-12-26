'use strict';

const DAY_MS = 24 * 60 * 60 * 1000;

function startOfDay(date) {
  const d = new Date(date);
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

function daysBetween(start, end) {
  return Math.floor((startOfDay(end) - startOfDay(start)) / DAY_MS);
}

// Half-open window: start is included, end is not.
function inWindow(timestamp, start, end) {
  const t = new Date(timestamp).getTime();
  return t >= startOfDay(start).getTime() && t < startOfDay(end).getTime();
}

function eachDay(start, end) {
  const days = [];
  const cursor = startOfDay(start);
  const last = startOfDay(end);
  while (cursor < last) {
    days.push(new Date(cursor).toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return days;
}

module.exports = { DAY_MS, startOfDay, daysBetween, inWindow, eachDay };
