// Cloudflare ignores vercel.json: run `node scripts/redirects.mjs` after changing its redirects.
import { readFileSync, writeFileSync } from 'node:fs';

const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf8'));

const lines = redirects.map(({ source, destination, statusCode }) =>
  [source.replace(':path*', '*'), destination.replace(':path*', ':splat'), statusCode].join(' ')
);
const isPattern = (line) => /[*:]/.test(line);
const sorted = [...lines.filter((l) => !isPattern(l)), ...lines.filter(isPattern)];

writeFileSync('public/_redirects', sorted.join('\n') + '\n');
writeFileSync(
  'public/_headers',
  ['/_astro/*', '/fonts/*']
    .map((path) => `${path}\n  Cache-Control: public, max-age=31536000, immutable\n`)
    .join('\n')
);
console.log(`${sorted.length} redirects written`);
