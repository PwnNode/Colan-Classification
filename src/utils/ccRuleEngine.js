// Colon Classification (CC 6th Edition)
// Module 4: Deterministic Rule Engine
// Implements Ranganathan's Part 1 Rules (Chapter 05 and Main Class Chapters)
// Builds notation strictly from facet formulas and prescribed connecting symbols without guesswork

export function synthesizeClassNumber(mainClassTerm, facetAssignments) {
  if (!mainClassTerm) {
    return {
      classNumber: null,
      error: 'NO_BASIC_CLASS',
      facetBreakdown: []
    };
  }

  const mc = mainClassTerm.number;
  let notation = mc;
  const breakdown = [
    {
      slot: 'MC',
      symbol: '',
      number: mc,
      term_en: mainClassTerm.term_en,
      term_hi: mainClassTerm.term_hi,
      book_page: mainClassTerm.book_page,
      termId: mainClassTerm.id
    }
  ];

  // Helper to extract first assignment for a slot
  const getSlot = (s) => facetAssignments.find((a) => a.slot === s);

  const pSlot = getSlot('[P]');
  const p2Slot = getSlot('[P2]');
  const mSlot = getSlot('[M]');
  const eSlot = getSlot('[E]');
  const p2pSlot = getSlot('[2P]');
  const e2Slot = getSlot('[2E]');
  const aciSlot = getSlot('ACI');
  const pciSlot = getSlot('PCI');
  const sSlot = getSlot('[S]');
  const tSlot = getSlot('[T]');

  // 1. [P] Personality: Directly attaches to Basic Class without comma (Rule 05501 / Chapter 05)
  if (pSlot) {
    notation += pSlot.term.number;
    breakdown.push({
      slot: '[P]',
      symbol: '',
      number: pSlot.term.number,
      term_en: pSlot.term.term_en,
      term_hi: pSlot.term.term_hi,
      book_page: pSlot.term.book_page,
      termId: pSlot.term.id
    });
  }

  // 2. [P2] Second level Personality (preceded by comma in D, N, O, V, Z)
  if (p2Slot) {
    notation += `,${p2Slot.term.number}`;
    breakdown.push({
      slot: '[P2]',
      symbol: ',',
      number: p2Slot.term.number,
      term_en: p2Slot.term.term_en,
      term_hi: p2Slot.term.term_hi,
      book_page: p2Slot.term.book_page,
      termId: p2Slot.term.id
    });
  }

  // 3. [M] Matter: Preceded by semicolon ';'
  if (mSlot) {
    notation += `;${mSlot.term.number}`;
    breakdown.push({
      slot: '[M]',
      symbol: ';',
      number: mSlot.term.number,
      term_en: mSlot.term.term_en,
      term_hi: mSlot.term.term_hi,
      book_page: mSlot.term.book_page,
      termId: mSlot.term.id
    });
  }

  // 4. [E] Energy: Preceded by colon ':'
  if (eSlot) {
    notation += `:${eSlot.term.number}`;
    breakdown.push({
      slot: '[E]',
      symbol: ':',
      number: eSlot.term.number,
      term_en: eSlot.term.term_en,
      term_hi: eSlot.term.term_hi,
      book_page: eSlot.term.book_page,
      termId: eSlot.term.id
    });

    // 5. [2P] Second round Personality: Directly follows [E] in L, T, 2 (Rule LO, TO, 20)
    if (p2pSlot) {
      notation += p2pSlot.term.number;
      breakdown.push({
        slot: '[2P]',
        symbol: '',
        number: p2pSlot.term.number,
        term_en: p2pSlot.term.term_en,
        term_hi: p2pSlot.term.term_hi,
        book_page: p2pSlot.term.book_page,
        termId: p2pSlot.term.id
      });
    }

    // 6. [2E] Second round Energy: Preceded by colon ':'
    if (e2Slot) {
      notation += `:${e2Slot.term.number}`;
      breakdown.push({
        slot: '[2E]',
        symbol: ':',
        number: e2Slot.term.number,
        term_en: e2Slot.term.term_en,
        term_hi: e2Slot.term.term_hi,
        book_page: e2Slot.term.book_page,
        termId: e2Slot.term.id
      });
    }
  } else if (p2pSlot || e2Slot) {
    // In Medicine (L), a specific disease in [2P] or Treatment in [2E] operates under Pathology [E] 4 (Rule LO, p. 1.83 / p. 1.22)
    notation += ':4';
    breakdown.push({
      slot: '[E]',
      symbol: ':',
      number: '4',
      term_en: 'Disease / Pathology (Implicit under Disease/Treatment)',
      term_hi: 'रोग / विकृति (विशिष्ट रोग अथवा उपचार के साथ अंतर्निहित)',
      book_page: '1.22',
      termId: 'L1_MED_E_4'
    });

    if (p2pSlot) {
      notation += p2pSlot.term.number;
      breakdown.push({
        slot: '[2P]',
        symbol: '',
        number: p2pSlot.term.number,
        term_en: p2pSlot.term.term_en,
        term_hi: p2pSlot.term.term_hi,
        book_page: p2pSlot.term.book_page,
        termId: p2pSlot.term.id
      });
    }

    if (e2Slot) {
      notation += `:${e2Slot.term.number}`;
      breakdown.push({
        slot: '[2E]',
        symbol: ':',
        number: e2Slot.term.number,
        term_en: e2Slot.term.term_en,
        term_hi: e2Slot.term.term_hi,
        book_page: e2Slot.term.book_page,
        termId: e2Slot.term.id
      });
    }
  }

  // 7. Posteriorising Common Isolate (PCI Energy, e.g. :f Research)
  if (pciSlot) {
    notation += `:${pciSlot.term.number}`;
    breakdown.push({
      slot: 'PCI',
      symbol: ':',
      number: pciSlot.term.number,
      term_en: pciSlot.term.term_en,
      term_hi: pciSlot.term.term_hi,
      book_page: pciSlot.term.book_page,
      termId: pciSlot.term.id
    });
  }

  // 8. Anteriorising Common Isolate (ACI before space, e.g. a, m)
  if (aciSlot) {
    notation += `${aciSlot.term.number}`;
    breakdown.push({
      slot: 'ACI',
      symbol: '',
      number: aciSlot.term.number,
      term_en: aciSlot.term.term_en,
      term_hi: aciSlot.term.term_hi,
      book_page: aciSlot.term.book_page,
      termId: aciSlot.term.id
    });
  }

  // 9. [S] Space: Preceded by dot '.'
  if (sSlot) {
    // If it is History class V, [P] is the Space isolate itself (e.g. V44)
    if (mc === 'V' && !pSlot) {
      notation = `V${sSlot.term.number}`;
      breakdown[0] = {
        slot: 'MC',
        symbol: '',
        number: 'V',
        term_en: 'History',
        term_hi: 'इतिहास',
        book_page: '2.109',
        termId: 'L1_MC_V'
      };
      breakdown.push({
        slot: '[P]',
        symbol: '',
        number: sSlot.term.number,
        term_en: sSlot.term.term_en,
        term_hi: sSlot.term.term_hi,
        book_page: sSlot.term.book_page,
        termId: sSlot.term.id
      });
    } else {
      notation += `.${sSlot.term.number}`;
      breakdown.push({
        slot: '[S]',
        symbol: '.',
        number: sSlot.term.number,
        term_en: sSlot.term.term_en,
        term_hi: sSlot.term.term_hi,
        book_page: sSlot.term.book_page,
        termId: sSlot.term.id
      });
    }
  }

  // 10. [T] Time: Preceded by inverted comma (single quote) '\''
  if (tSlot) {
    notation += `'${tSlot.term.number}`;
    breakdown.push({
      slot: '[T]',
      symbol: "'",
      number: tSlot.term.number,
      term_en: tSlot.term.term_en,
      term_hi: tSlot.term.term_hi,
      book_page: tSlot.term.book_page,
      termId: tSlot.term.id
    });
  }

  return {
    classNumber: notation,
    facetBreakdown: breakdown,
    formula: mainClassTerm.formula || `${mc} [P] : [E] [2P] : [2E] . [S] ' [T]`
  };
}
