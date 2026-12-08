import { classifyTitle } from './src/utils/ccClassifier.js';
const r = classifyTitle("Shakespeare's Hamlet");
console.log('Result:', r?.classNumber, r?.status, r?.statusReason);
console.log('Facets:', JSON.stringify(r?.facetTable, null, 2));
