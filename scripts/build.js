'use strict';

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const entry = path.join(root, 'src', 'index.js');

if (!fs.existsSync(entry)) {
  console.error('build: missing entry point', entry);
  process.exit(1);
}

const files = fs.readdirSync(path.join(root, 'src')).filter((f) => f.endsWith('.js'));
const out = { builtAt: new Date().toISOString(), entry: 'src/index.js', modules: files.sort() };

fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'build.json'), JSON.stringify(out, null, 2));
console.log('build ok:', files.length, 'modules');
