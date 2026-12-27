// Usage: node scripts/check-redirects.mjs http://localhost:8787
import { readFileSync } from 'node:fs';

const base = process.argv[2];
const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf8'));
const get = (path) => fetch(new URL(path, base), { redirect: 'manual' });
const fill = (path) => path.replace(/:\w+\*?/, 'anything');

const failures = [];
async function check({ source, destination, statusCode }) {
  const res = await get(fill(source));
  await res.arrayBuffer();
  const location = res.headers.get('location');
  const target = location && new URL(location, base).pathname;
  if (res.status !== statusCode || target !== fill(destination)) {
    failures.push(`${source}: got ${res.status} ${target}, want ${statusCode} ${fill(destination)}`);
  }
  if (!destination.includes(':')) {
    const page = await get(destination);
    await page.arrayBuffer();
    if (page.status !== 200) failures.push(`${source}: destination ${destination} returns ${page.status}`);
  }
}

for (let i = 0; i < redirects.length; i += 8) {
  await Promise.all(redirects.slice(i, i + 8).map(check));
}
console.log(`${redirects.length} redirects checked, ${failures.length} failures`);
failures.forEach((f) => console.log('FAIL', f));
process.exitCode = failures.length ? 1 : 0;
