import { classifyTitle } from './src/utils/ccClassifier.js';

const tests = [
  // Literature & Classical Works
  ["Shakespeare's Hamlet", "O111,2J64,51"],
  ["Shakespeare's Macbeth", "O111,2J64,53"],
  ["Shakespeare's King Lear", "O111,2J64,52"],
  ["Shakespeare's Othello", "O111,2J64,52"],
  ["Milton's Paradise Lost", "O111,1K08,51"],
  ["Premchand's Godan", "O141,3M80,1"],
  ["Kalidasa's Shakuntala", "O15,2D40,51"],
  ["Kalidasa's Meghaduta", "O14,1D40,1"],
  ["Tagore's Gitanjali", "O142,1M61,1"],

  // Phase Relations
  ['Mathematics for Engineers', 'B0bD'],
  ['Statistical Mathematics for Agriculture', 'B280bJ'],
  ['Influence of Geography on History', 'V0gU'],
  ['Comparison of Physics and Chemistry', 'C0cE'],

  // Mathematics & Physics
  ['History of Mathematics', 'Bv'],
  ['Arithmetic', 'B1'],
  ['Algebra', 'B2'],
  ['Differential Equations', 'B33'],
  ['Geometry', 'B6'],
  ['Physics', 'C'],
  ['Mechanics', 'C1'],
  ['Sound', 'C3'],
  ['Heat', 'C4'],
  ['Light', 'C5'],
  ['Optics', 'C5'],
  ['Electricity', 'C6'],
  ['Engineering', 'D'],
  ['Civil Engineering', 'D1'],
  ['Indian Constitution', 'Z44,2'],
  ['Treatment of tuberculosis of lungs in India in 1960', "L45:421:6.44'N60"],
  ['Treatment of tuberculosis of lungs in India in 2025', "L45:421:6.44'P25"]
];

let ok = 0;
for (const [title, expected] of tests) {
  const r = classifyTitle(title);
  const pass = r?.classNumber === expected;
  if (pass) ok++;
  console.log((pass ? '✅' : '❌'), title.padEnd(52), '=>', (r?.classNumber || 'NULL').padEnd(16), '[' + (r?.status || 'FAIL') + ']', (pass ? '' : '(EXPECTED: ' + expected + ')'));
}
console.log('\nTotal passed:', ok, '/', tests.length);
