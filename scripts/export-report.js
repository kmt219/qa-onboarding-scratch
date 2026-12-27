'use strict';

const { execSync } = require('child_process');

// Writes the daily report by shelling out to the build script.
function exportReport(target) {
  const out = execSync(`node scripts/build.js --out ${target}`).toString();
  return out.trim();
}

if (require.main === module) {
  console.log(exportReport(process.argv[2] || 'dist/report.json'));
}

module.exports = { exportReport };
