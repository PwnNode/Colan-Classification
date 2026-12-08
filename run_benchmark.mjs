import { classifyTitle } from './src/utils/ccClassifier.js';
import { ALL_TEST_CASES } from './test_cases_all.mjs';

console.log(`Testing all ${ALL_TEST_CASES.length} test cases...`);

let passed = 0;
let failed = 0;
const failures = [];

for (const tc of ALL_TEST_CASES) {
  const result = classifyTitle(tc.title);
  const actual = result?.classNumber || 'NULL';
  const isMatch = actual === tc.expected;

  if (isMatch) {
    passed++;
  } else {
    failed++;
    failures.push({
      id: tc.id,
      title: tc.title,
      expected: tc.expected,
      actual,
      status: result?.status || 'NO_RESULT',
      reason: result?.statusReason || 'Unknown'
    });
  }
}

const accuracy = ((passed / ALL_TEST_CASES.length) * 100).toFixed(1);
console.log(`\n==================================================`);
console.log(`TOTAL: ${ALL_TEST_CASES.length} | PASSED: ${passed} | FAILED: ${failed} | ACCURACY: ${accuracy}%`);
console.log(`==================================================\n`);

console.log(`Top 30 Failures for analysis:`);
failures.slice(0, 30).forEach(f => {
  console.log(`[#${f.id}] "${f.title}"`);
  console.log(`     Expected: ${f.expected} | Actual: ${f.actual} [${f.status}]`);
});
