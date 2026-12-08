import { classifyTitle } from './src/utils/ccClassifier.js';
import { ALL_TEST_CASES } from './test_cases_all.mjs';

const failures = [];
const causeBuckets = {
  MISSING_L1_SUBDIVISION: [],
  INCORRECT_ISOLATE_MAPPING: [],
  NULL_RESULT: [],
  FACET_PMEST_SYNTAX: [],
  SPACE_TIME_ISSUE: [],
  COMMON_ISOLATE_ACI: [],
  PHASE_RELATION: [],
  OTHER: []
};

for (const tc of ALL_TEST_CASES) {
  const res = classifyTitle(tc.title);
  const actual = res?.classNumber || 'NULL';
  if (actual !== tc.expected) {
    const f = {
      id: tc.id,
      title: tc.title,
      expected: tc.expected,
      actual,
      domain: tc.domain,
      status: res?.status || 'NULL'
    };
    failures.push(f);

    if (actual === 'NULL') {
      causeBuckets.NULL_RESULT.push(f);
    } else if (f.title.includes(' in ') && (actual.includes('.') || tc.expected.includes('.'))) {
      causeBuckets.SPACE_TIME_ISSUE.push(f);
    } else if (tc.expected.includes('k') || tc.expected.includes('v') || tc.expected.includes('a') || tc.expected.includes('m') || tc.expected.includes('s')) {
      causeBuckets.COMMON_ISOLATE_ACI.push(f);
    } else if (tc.expected.includes('0a') || tc.expected.includes('0b') || tc.expected.includes('0c') || tc.expected.includes('0d') || tc.expected.includes('0g')) {
      causeBuckets.PHASE_RELATION.push(f);
    } else if (tc.expected.length > actual.length && tc.expected.startsWith(actual)) {
      causeBuckets.MISSING_L1_SUBDIVISION.push(f);
    } else {
      causeBuckets.INCORRECT_ISOLATE_MAPPING.push(f);
    }
  }
}

console.log(`=============================================`);
console.log(`TOTAL FAILURES: ${failures.length} / ${ALL_TEST_CASES.length}`);
console.log(`=============================================`);
for (const [cause, items] of Object.entries(causeBuckets)) {
  console.log(`[${cause}]: ${items.length} items`);
  console.log(`Sample 3 items:`);
  items.slice(0, 3).forEach(i => console.log(`   "${i.title}" -> Exp: ${i.expected} | Act: ${i.actual}`));
  console.log();
}
