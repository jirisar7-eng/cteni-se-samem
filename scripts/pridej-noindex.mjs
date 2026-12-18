// Po expo export vlozi do dist/index.html meta robots noindex,nofollow
// (alfa se nema indexovat). Idempotentni.
import { readFileSync, writeFileSync } from 'node:fs';

const cesta = new URL('../dist/index.html', import.meta.url);
let html = readFileSync(cesta, 'utf8');
const meta = '<meta name="robots" content="noindex,nofollow" />';
if (!html.includes('name="robots"')) {
  html = html.replace('</head>', `${meta}</head>`);
  writeFileSync(cesta, html);
  console.log('noindex vlozen do dist/index.html');
} else {
  console.log('noindex uz v dist/index.html je');
}
