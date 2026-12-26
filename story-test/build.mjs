// Joins src/*.js (in filename order) into one self-contained index.html.
// No dependencies. Run: node build.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const js = readdirSync('src').filter(f => f.endsWith('.js')).sort()
  .map(f => `\n// ===== src/${f} =====\n` + readFileSync('src/' + f, 'utf8')).join('');
writeFileSync('index.html', readFileSync('src/page.html', 'utf8').replace('/*GAME*/', () => js));
console.log('index.html', Math.round(js.length / 1024) + ' KB of code');
