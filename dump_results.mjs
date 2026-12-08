import { classifyTitle } from './src/utils/ccClassifier.js';
import { ALL_TEST_CASES } from './test_cases_all.mjs';
import fs from 'fs';

const results = [];
for (const tc of ALL_TEST_CASES) {
  const result = classifyTitle(tc.title);
  const actual = result?.classNumber || 'NULL';
  const isMatch = actual === tc.expected;
  results.push({
    id: tc.id,
    title: tc.title,
    expected: tc.expected,
    actual,
    isMatch,
    status: result?.status,
    reason: result?.statusReason
  });
}

fs.writeFileSync('benchmark_results.json', JSON.stringify(results, null, 2));
console.log('Saved benchmark_results.json');
