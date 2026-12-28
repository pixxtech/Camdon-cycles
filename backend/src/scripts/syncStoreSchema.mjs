// Copy the shop's structured data (the BikeStore JSON-LD block in <dir>/index.html) into every
// other prerendered .html page under <dir>, replacing their older copy of that block.
// Nothing else in the pages changes, and no database is needed.
//   node src/scripts/syncStoreSchema.mjs <website folder>        (dry run: only counts)
//   node src/scripts/syncStoreSchema.mjs <website folder> --write
import fs from 'node:fs';
import path from 'node:path';

const STORE_BLOCK = /<script type="application\/ld\+json">(?:(?!<\/script>)[\s\S])*?"BikeStore"(?:(?!<\/script>)[\s\S])*?<\/script>/;

const dir = path.resolve(process.argv[2] || '');
const write = process.argv.includes('--write');
const index = path.join(dir, 'index.html');
if (!process.argv[2] || !fs.existsSync(index)) {
  console.error('Usage: node src/scripts/syncStoreSchema.mjs <website folder containing index.html> [--write]');
  process.exit(1);
}
const block = (fs.readFileSync(index, 'utf8').match(STORE_BLOCK) || [])[0];
if (!block) { console.error('No BikeStore block in index.html'); process.exit(1); }

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) return ['node_modules', '.git'].includes(e.name) ? [] : walk(p);
  return e.name.endsWith('.html') && p !== index ? [p] : [];
});

let changed = 0, same = 0, without = 0;
for (const f of walk(dir)) {
  const s = fs.readFileSync(f, 'utf8');
  const m = s.match(STORE_BLOCK);
  if (!m) { without += 1; continue; }
  if (m[0] === block) { same += 1; continue; }
  changed += 1;
  if (write) fs.writeFileSync(f, s.replace(STORE_BLOCK, () => block));
}
console.log(`${write ? 'Updated' : 'Would update'} ${changed} page(s); already current ${same}; without a store block ${without}.`);
