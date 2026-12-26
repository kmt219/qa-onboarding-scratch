'use strict';

const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src');
let problems = 0;

for (const file of fs.readdirSync(srcDir)) {
  if (!file.endsWith('.js')) continue;
  const text = fs.readFileSync(path.join(srcDir, file), 'utf8');
  if (text.includes('\t')) {
    console.error(file + ': contains tab characters');
    problems++;
  }
  if (/console\.log\(/.test(text)) {
    console.error(file + ': console.log left in library code');
    problems++;
  }
}

if (problems > 0) process.exit(1);
console.log('lint ok');
