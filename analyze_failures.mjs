import fs from 'fs';
const results = JSON.parse(fs.readFileSync('benchmark_results.json', 'utf8'));

const failed = results.filter(r => !r.isMatch);
console.log(`Total Failed: ${failed.length} / ${results.length}\n`);

// Group failures by Main Class of expected
const byClass = {};
for (const f of failed) {
  const mc = f.expected[0];
  byClass[mc] = byClass[mc] || [];
  byClass[mc].push(f);
}

for (const [mc, items] of Object.entries(byClass)) {
  console.log(`=== Main Class ${mc} (${items.length} failures) ===`);
  items.slice(0, 10).forEach(i => {
    console.log(`  [#${i.id}] "${i.title}" -> Expected: ${i.expected} | Actual: ${i.actual}`);
  });
  console.log();
}
