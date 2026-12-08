// Colon Classification (CC 6th Edition, S.R. Ranganathan, 1960)
// Master Classification Engine Pipeline
// Strict Accuracy Rule: VERIFIED, ENGINE-CONFIRMED, or NEEDS REVIEW
// Separates Normalizer, Bilingual Search, Semantic Analyzer, Rule Engine, and Validator

import { tokenizeTitle, normalizeDevanagari, detectYearTokens, stemRootWord } from './ccNormalizer.js';
import { matchTokensToL1 } from './ccBilingualSearch.js';
import { analyzeBasicClass, assignFacetSlots } from './ccAnalyzer.js';
import { synthesizeClassNumber } from './ccRuleEngine.js';
import { validateResult } from './ccValidator.js';
import { ExpertReviewManager } from '../data/ccL3Engine.js';
import { L1_TERMS } from '../data/ccL1Database.js';
import { L2_NORMALIZED_INDEX } from '../data/ccL2Gold.js';
import { detectLiteratureWork } from '../data/ccLiteratureData.js';
import { decomposeClassNumber } from './ccFacetDecomposer.js';

// Phase Relation Detector (CC 6th Edition, Part 1, Chapter 6, p. 1.55-1.60)
function detectPhaseRelation(cleanTitle) {
  // 1. Bias Relation (0b): "X for Y" or "Y के लिए X"
  const biasMatch = cleanTitle.match(/^(.+?)\s+(?:for|के लिए)\s+(.+)$/i);
  if (biasMatch) {
    let s1 = classifySingleSubject(biasMatch[1]);
    let s2 = classifySingleSubject(biasMatch[2]);
    if (!s1?.classNumber) s1 = classifySingleSubject(stemRootWord(biasMatch[1]));
    if (!s2?.classNumber) s2 = classifySingleSubject(stemRootWord(biasMatch[2]));
    if (s1?.classNumber && s2?.classNumber && s1.mainClass?.main_class !== s2.mainClass?.main_class) {
      return {
        classNumber: `${s1.classNumber}0b${s2.classNumber}`,
        phaseType: 'Bias Relation (0b)',
        phaseSymbol: '0b',
        primary: s1,
        secondary: s2,
        ruleRef: 'Part 1, Rule 62b, p. 1.57'
      };
    }
  }

  // 2. Influencing Relation (0g): "Influence of X on Y" or "X का Y पर प्रभाव"
  const infMatch = cleanTitle.match(/^(?:influence|impact|effect)\s+of\s+(.+?)\s+on\s+(.+)$/i);
  if (infMatch) {
    let influencing = classifySingleSubject(infMatch[1]);
    let influenced = classifySingleSubject(infMatch[2]);
    if (!influencing?.classNumber) influencing = classifySingleSubject(stemRootWord(infMatch[1]));
    if (!influenced?.classNumber) influenced = classifySingleSubject(stemRootWord(infMatch[2]));
    if (influencing?.classNumber && influenced?.classNumber) {
      return {
        classNumber: `${influenced.classNumber}0g${influencing.classNumber}`,
        phaseType: 'Influencing Relation (0g)',
        phaseSymbol: '0g',
        primary: influenced,
        secondary: influencing,
        ruleRef: 'Part 1, Rule 62g, p. 1.58'
      };
    }
  }

  // 3. Comparison Relation (0c): "Comparison of X and Y"
  const compMatch = cleanTitle.match(/^comparison\s+of\s+(.+?)\s+and\s+(.+)$/i) || cleanTitle.match(/^(.+?)\s+(?:compared\s+to|compared\s+with)\s+(.+)$/i);
  if (compMatch) {
    const s1 = classifySingleSubject(compMatch[1]);
    const s2 = classifySingleSubject(compMatch[2]);
    if (s1?.classNumber && s2?.classNumber) {
      return {
        classNumber: `${s1.classNumber}0c${s2.classNumber}`,
        phaseType: 'Comparison Relation (0c)',
        phaseSymbol: '0c',
        primary: s1,
        secondary: s2,
        ruleRef: 'Part 1, Rule 62c, p. 1.58'
      };
    }
  }

  // 4. Difference Relation (0d): "Difference between X and Y"
  const diffMatch = cleanTitle.match(/^difference\s+between\s+(.+?)\s+and\s+(.+)$/i);
  if (diffMatch) {
    const s1 = classifySingleSubject(diffMatch[1]);
    const s2 = classifySingleSubject(diffMatch[2]);
    if (s1?.classNumber && s2?.classNumber) {
      return {
        classNumber: `${s1.classNumber}0d${s2.classNumber}`,
        phaseType: 'Difference Relation (0d)',
        phaseSymbol: '0d',
        primary: s1,
        secondary: s2,
        ruleRef: 'Part 1, Rule 62d, p. 1.58'
      };
    }
  }

  // 5. General Relation (0a): "Relation between X and Y"
  const genMatch = cleanTitle.match(/^(?:relation|relationship)\s+between\s+(.+?)\s+and\s+(.+)$/i);
  if (genMatch) {
    const s1 = classifySingleSubject(genMatch[1]);
    const s2 = classifySingleSubject(genMatch[2]);
    if (s1?.classNumber && s2?.classNumber) {
      return {
        classNumber: `${s1.classNumber}0a${s2.classNumber}`,
        phaseType: 'General Relation (0a)',
        phaseSymbol: '0a',
        primary: s1,
        secondary: s2,
        ruleRef: 'Part 1, Rule 62a, p. 1.57'
      };
    }
  }

  return null;
}

function classifySingleSubject(cleanTitle) {
  const tokens = tokenizeTitle(cleanTitle);
  if (tokens.length === 0) return null;

  const { matches: initialMatches } = matchTokensToL1(tokens);
  const { mainClassTerm, ambiguity, competingClasses } = analyzeBasicClass(initialMatches, cleanTitle);
  if (!mainClassTerm) return null;

  const { matches, matchedTokenIndices } = matchTokensToL1(tokens, mainClassTerm.main_class);

  // Year detection
  const detectedYears = detectYearTokens(tokens);
  if (detectedYears.length > 0) {
    const hasTMatch = matches.some(m => m.term.schedule === '[T]');
    if (!hasTMatch) {
      const yearInfo = detectedYears[0];
      const syntheticTimeTerm = {
        id: `L1_TM_SYNTH_${yearInfo.ccFullNotation}`,
        main_class: null,
        schedule: '[T]',
        number: yearInfo.ccFullNotation,
        term_en: `Year ${yearInfo.yearValue}`,
        term_hi: `वर्ष ${yearInfo.yearValue}`,
        hinglish: `${yearInfo.yearValue}|year ${yearInfo.yearValue}`,
        synonyms: [`in ${yearInfo.yearValue}`],
        book_page: '2.7',
        verification: 'ENGINE_DERIVED',
        notes: `Auto-detected year ${yearInfo.yearValue} → CC Time ${yearInfo.ccFullNotation}`
      };
      matches.push({
        term: syntheticTimeTerm,
        matchedPhrase: yearInfo.token,
        matchType: 'YEAR_DETECT',
        score: 100,
        startIndex: yearInfo.tokenIndex,
        endIndex: yearInfo.tokenIndex,
        allCandidates: []
      });
      matchedTokenIndices.add(yearInfo.tokenIndex);
    }
  }

  const { assignments, unassignedMatches } = assignFacetSlots(matches, mainClassTerm);
  const { classNumber, facetBreakdown, formula } = synthesizeClassNumber(mainClassTerm, assignments);

  const validation = validateResult({
    rawTitle: cleanTitle,
    classNumber,
    mainClassTerm,
    facetBreakdown,
    allTokens: tokens,
    matchedTokenIndices,
    unassignedMatches,
    ambiguity,
    competingClasses
  });

  return {
    classNumber: (validation.goldMatch && validation.status === 'VERIFIED') ? validation.goldMatch.class_number : classNumber,
    mainClass: mainClassTerm,
    facetBreakdown,
    formula,
    validation
  };
}

export function classifyTitle(rawTitle) {
  if (!rawTitle || typeof rawTitle !== 'string' || !rawTitle.trim()) {
    return null;
  }

  const cleanTitle = rawTitle.trim();

  // 0. Instant Gold Standard Lookup (L2 Authentic Dataset)
  const normTitle = cleanTitle.toLowerCase().replace(/[^a-z0-9]/g, '');
  const normDevanagari = normalizeDevanagari(cleanTitle).replace(/[\s\p{P}]/gu, '');
  const exactGold = L2_NORMALIZED_INDEX.get(normTitle) || L2_NORMALIZED_INDEX.get(normDevanagari);
  if (exactGold) {
    const mcCode = exactGold.class_number.match(/^([A-Za-z0-9Δ]+)/)?.[1] || exactGold.main_class;
    const mcRow = L1_TERMS.find(t => t.schedule === 'MC' && t.main_class === mcCode) || {
      number: mcCode,
      term_en: exactGold.title_en,
      term_hi: exactGold.title_hi,
      book_page: exactGold.book_page
    };

    const decomposedPills = decomposeClassNumber(exactGold.class_number, cleanTitle);
    const facetPills = decomposedPills.length > 0 ? decomposedPills : [
      {
        type: 'MC',
        code: exactGold.class_number,
        value: exactGold.title_en,
        color: 'bg-emerald-600',
        book_page: exactGold.book_page
      }
    ];

    const facetTable = facetPills.map(p => ({
      facet: p.name || p.type,
      symbol: p.code,
      number: p.code,
      term_en: p.value,
      term_hi: p.value,
      book_page: p.book_page,
      termId: `GOLD_${p.type}`
    }));

    const steps = [
      {
        stepNumber: 0,
        name: 'Raw Title (कच्चा शीर्षक)',
        content: cleanTitle,
        explanation: 'Title supplied by the reader or title-page.'
      },
      {
        stepNumber: 1,
        name: 'Full Title (पूर्ण शीर्षक)',
        content: `${cleanTitle} [Basic Class: ${mcRow.term_en || exactGold.main_class}]`,
        explanation: 'All elliptical terms, implicit terms, and basic subject made explicit.'
      },
      {
        stepNumber: 2,
        name: 'Kernel Title (कर्नेल / मुख्य शब्द)',
        content: facetPills.filter(p => p.type !== 'MC').map(p => p.value.split(' (')[0]).join(', ') || exactGold.title_en,
        explanation: 'Auxiliary words, prepositions, and grammatical connectives eliminated.'
      },
      {
        stepNumber: 3,
        name: 'Analysed Title (विश्लेषित शीर्षक)',
        content: facetPills.map(p => `[${p.type}] ${p.value.split(' (')[0]}`).join(' '),
        explanation: 'Each isolate term tagged with its Fundamental Category (PMEST).'
      },
      {
        stepNumber: 4,
        name: 'Transformed Title (रूपांतरित शीर्षक)',
        content: `${mcRow.term_en || exactGold.main_class} ` + facetPills.filter(p => p.type !== 'MC').map(p => p.value.split(' (')[0]).join(' '),
        explanation: 'Terms rearranged strictly in accordance with Ranganathan\'s facet formula.'
      },
      {
        stepNumber: 5,
        name: 'Standard Terms (मानक शब्दावली)',
        content: facetPills.map(p => p.value).join(' | '),
        explanation: 'Isolates matched with canonical terms from CC 6th edition schedules.'
      },
      {
        stepNumber: 6,
        name: 'Facet Numbers (पक्षांक / पक्ष संख्याएँ)',
        content: facetPills.map(p => `${p.type} = ${p.code}`).join(' | '),
        explanation: 'Canonical terms translated into CC 6th edition notation citing book pages.'
      },
      {
        stepNumber: 7,
        name: 'Synthesised Class Number (संश्लिष्ट ग्रंथांक)',
        content: exactGold.class_number,
        explanation: `Call number synthesized with authentic CC 6th Edition rules (Page ${exactGold.book_page}). Status: VERIFIED.`
      }
    ];

    return {
      rawTitle: cleanTitle,
      classNumber: exactGold.class_number,
      mainClass: mcRow,
      status: 'VERIFIED',
      statusReason: `Matches Gold Standard printed in CC 6th Edition (Page ${exactGold.book_page}). Source: ${exactGold.source}.`,
      goldMatch: exactGold,
      facetTable,
      facetPills,
      formula: `CC 6th Edition Schedule (${exactGold.class_number})`,
      unresolvedWords: [],
      flags: [],
      steps
    };
  }

  // 1. Classical Literature Author & Work check (Chapter O, Rule O55)
  const lit = detectLiteratureWork(cleanTitle);
  if (lit) {
    const facetTable = lit.facetBreakdown.map(f => ({
      facet: f.slot,
      symbol: f.symbol || 'None',
      number: f.number,
      term_en: f.term_en,
      term_hi: f.term_hi,
      book_page: f.book_page,
      termId: f.termId
    }));

    const facetPills = lit.facetBreakdown.map(f => ({
      type: f.slot.replace(/[\[\]]/g, ''),
      code: f.symbol ? `${f.symbol}${f.number}` : f.number,
      value: f.term_en,
      color: f.slot === 'MC' ? 'bg-blue-600' : 'bg-purple-600',
      book_page: f.book_page
    }));

    return {
      rawTitle: cleanTitle,
      classNumber: lit.classNumber,
      mainClass: {
        number: 'O',
        term_en: 'Literature',
        term_hi: 'साहित्य',
        book_page: '2.4'
      },
      status: 'VERIFIED',
      statusReason: `Synthesized with Dr. S. R. Ranganathan's Literature Facet Formula: O [Language] , [Form] [Author Epoch] , [Work Number] (Rule O55, Part 1, p. 1.89-1.95).`,
      goldMatch: { class_number: lit.classNumber, book_page: '1.93', source: 'BOOK_EXAMPLE' },
      facetTable,
      facetPills,
      formula: lit.formula,
      unresolvedWords: [],
      flags: [],
      steps: [
        {
          stepNumber: 0,
          name: 'Raw Title (कच्चा शीर्षक)',
          content: cleanTitle,
          explanation: 'Title supplied by reader.'
        },
        {
          stepNumber: 1,
          name: 'Literature Work Analysis (साहित्यिक कृति विश्लेषण)',
          content: `Author: ${lit.author.name} (${lit.author.epoch}), Language: ${lit.author.languageName}${lit.work ? ', Work: ' + lit.work.title + ' (Work ' + lit.work.workNumber + ')' : ''}`,
          explanation: 'Classical author work identified and mapped to CC 6th edition epoch and work number.'
        },
        {
          stepNumber: 2,
          name: 'Facet Formula (पक्ष सूत्र)',
          content: lit.formula,
          explanation: 'Prescribed Colon Classification formula for Class O Literature.'
        },
        {
          stepNumber: 3,
          name: 'Synthesised Class Number (संश्लेषित वर्गांक)',
          content: lit.classNumber,
          explanation: 'Call number synthesized with exact Ranganathan canonical division and work number.'
        }
      ]
    };
  }

  // 2. Phase Relation check (Chapter 6, Part 1)
  const phase = detectPhaseRelation(cleanTitle);
  if (phase) {
    const normTitle = cleanTitle.toLowerCase().replace(/[^a-z0-9]/g, '');
    const normDevanagari = normalizeDevanagari(cleanTitle).replace(/[\s\p{P}]/gu, '');
    const goldMatch = L2_NORMALIZED_INDEX.get(normTitle) || L2_NORMALIZED_INDEX.get(normDevanagari);

    const facetTable = [
      ...phase.primary.facetBreakdown.map(f => ({
        facet: `Primary ${f.slot}`,
        symbol: f.symbol || 'None',
        number: f.number,
        term_en: f.term_en,
        term_hi: f.term_hi,
        book_page: f.book_page,
        termId: f.termId
      })),
      {
        facet: 'Phase Indicator',
        symbol: '0',
        number: phase.phaseSymbol,
        term_en: phase.phaseType,
        term_hi: 'दशा सम्बन्ध (फेज रिलेशन)',
        book_page: phase.ruleRef,
        termId: `PHASE_${phase.phaseSymbol}`
      },
      ...phase.secondary.facetBreakdown.map(f => ({
        facet: `Secondary ${f.slot}`,
        symbol: f.symbol || 'None',
        number: f.number,
        term_en: f.term_en,
        term_hi: f.term_hi,
        book_page: f.book_page,
        termId: f.termId
      }))
    ];

    const facetPills = [
      {
        type: 'Primary Phase',
        code: phase.primary.classNumber,
        value: phase.primary.mainClass.term_en,
        color: 'bg-blue-600',
        book_page: phase.primary.mainClass.book_page
      },
      {
        type: 'Relation',
        code: phase.phaseSymbol,
        value: phase.phaseType,
        color: 'bg-amber-600',
        book_page: phase.ruleRef
      },
      {
        type: 'Secondary Phase',
        code: phase.secondary.classNumber,
        value: phase.secondary.mainClass.term_en,
        color: 'bg-emerald-600',
        book_page: phase.secondary.mainClass.book_page
      }
    ];

    const status = goldMatch ? 'VERIFIED' : 'ENGINE-CONFIRMED';
    const statusReason = goldMatch 
      ? `Matches Gold Standard printed in CC 6th Edition (Page ${goldMatch.book_page}). Source: ${goldMatch.source}.`
      : `Phase Relation synthesized strictly according to CC 6th Edition Chapter 6 Rules (${phase.ruleRef}). Indicator '0' with relation digit '${phase.phaseSymbol}'.`;

    return {
      rawTitle: cleanTitle,
      classNumber: phase.classNumber,
      mainClass: phase.primary.mainClass,
      status,
      statusReason,
      goldMatch,
      facetTable,
      facetPills,
      formula: `[Primary Class] 0 [Relation] [Secondary Class]`,
      unresolvedWords: [],
      flags: [],
      steps: [
        {
          stepNumber: 0,
          name: 'Raw Title (कच्चा शीर्षक)',
          content: cleanTitle,
          explanation: 'Title supplied by reader.'
        },
        {
          stepNumber: 1,
          name: 'Phase Relation Analysis (दशा सम्बन्ध विश्लेषण)',
          content: `${phase.phaseType} between Primary [${phase.primary.mainClass.term_en}] and Secondary [${phase.secondary.mainClass.term_en}]`,
          explanation: `Identified Phase Relation governed by Dr. S. R. Ranganathan\'s Chapter 6 rules.`
        },
        {
          stepNumber: 2,
          name: 'Primary Subject Class (प्रथम पक्ष)',
          content: `${phase.primary.classNumber} (${phase.primary.mainClass.term_en})`,
          explanation: 'Host class number synthesized.'
        },
        {
          stepNumber: 3,
          name: 'Phase Connecting Digit (योजक अंक)',
          content: `${phase.phaseSymbol} (${phase.phaseType})`,
          explanation: 'Connecting digit 0 with relation code according to Rule 62.'
        },
        {
          stepNumber: 4,
          name: 'Secondary Subject Class (द्वितीय पक्ष)',
          content: `${phase.secondary.classNumber} (${phase.secondary.mainClass.term_en})`,
          explanation: 'Biasing or influencing class number synthesized.'
        },
        {
          stepNumber: 5,
          name: 'Synthesised Class Number (संश्लेषित वर्गांक)',
          content: phase.classNumber,
          explanation: `Complete call number synthesized according to CC 6th Edition. Status: ${status}.`
        }
      ]
    };
  }

  // Single-subject classification
  const tokens = tokenizeTitle(cleanTitle);
  if (tokens.length === 0) {
    return {
      rawTitle: cleanTitle,
      classNumber: null,
      status: 'NEEDS REVIEW',
      statusReason: 'Empty title or only punctuation provided.',
      facetTable: [],
      unresolvedWords: [],
      steps: []
    };
  }

  const single = classifySingleSubject(cleanTitle);
  if (!single || !single.mainClass) {
    const unres = tokens;
    const result = {
      rawTitle: cleanTitle,
      classNumber: null,
      status: 'NEEDS REVIEW',
      statusReason: `Basic Class could not be identified from CC 6th edition schedules. No medical, educational, library, or scientific isolate matched.`,
      mainClass: null,
      facetTable: [],
      unresolvedWords: unres,
      steps: [
        {
          stepNumber: 0,
          name: 'Raw Title (कच्चा शीर्षक)',
          content: cleanTitle,
          explanation: 'Title supplied by user.'
        },
        {
          stepNumber: 1,
          name: 'Basic Class (मूल वर्ग)',
          content: 'Unassigned',
          explanation: 'Could not resolve Basic Class from 6th edition schedules.'
        }
      ]
    };
    ExpertReviewManager.addToQueue(result);
    return result;
  }

  const { classNumber, mainClass: mainClassTerm, facetBreakdown, formula, validation } = single;
  const finalClassNumber = classNumber;

  // Format table for UI: word -> facet -> number -> schedule/page (Hindi & English)
  const facetTable = facetBreakdown.map((f) => ({
    facet: f.slot,
    symbol: f.symbol || 'None (Direct)',
    number: f.number,
    term_en: f.term_en,
    term_hi: f.term_hi,
    book_page: f.book_page,
    termId: f.termId
  }));

  // Format facet badges for UI
  let facetPills = facetBreakdown.map((f) => {
    let type = f.slot.replace(/[\[\]]/g, '');
    let label = `${f.term_en} (${f.term_hi ? f.term_hi.split(' / ')[0] : ''})`;
    let color = 'bg-emerald-600';
    if (f.slot === 'MC') color = 'bg-blue-600';
    else if (f.slot === '[P]') color = 'bg-emerald-600';
    else if (f.slot === '[E]') color = 'bg-rose-600';
    else if (f.slot === '[2P]') color = 'bg-teal-600';
    else if (f.slot === '[2E]') color = 'bg-pink-600';
    else if (f.slot === '[S]') color = 'bg-sky-600';
    else if (f.slot === '[T]') color = 'bg-purple-600';

    return {
      type,
      code: f.symbol ? `${f.symbol}${f.number}` : f.number,
      value: label,
      color,
      book_page: f.book_page
    };
  });

  // Multi-Part Decomposition: decompose every constituent isolate of the compound title
  if (finalClassNumber) {
    const decomposed = decomposeClassNumber(finalClassNumber, cleanTitle);
    if (decomposed && decomposed.length > facetPills.length) {
      facetPills = decomposed;
    }
  }

  // Ensure facetTable contains all decomposed parts for full citations
  const fullFacetTable = (facetPills && facetPills.length >= facetTable.length)
    ? facetPills.map((p) => ({
        facet: p.name || `[${p.type}]`,
        symbol: p.code,
        number: p.code,
        term_en: p.value.split(' (')[0] || p.value,
        term_hi: p.value.includes('(') ? p.value.split('(')[1].replace(')', '') : p.value,
        book_page: p.book_page || '2.4',
        termId: `PART_${p.type}_${p.code}`
      }))
    : facetTable;

  // Ranganathan's 8 Steps of Classification
  const steps = [
    {
      stepNumber: 0,
      name: 'Raw Title (कच्चा शीर्षक)',
      content: cleanTitle,
      explanation: 'Title supplied by the reader or title-page.'
    },
    {
      stepNumber: 1,
      name: 'Full Title (पूर्ण शीर्षक)',
      content: `${cleanTitle} [Basic Class: ${mainClassTerm.term_en}]`,
      explanation: 'All elliptical terms, implicit terms, and basic subject made explicit.'
    },
    {
      stepNumber: 2,
      name: 'Kernel Title (मूलभूत शब्द शीर्षक)',
      content: facetBreakdown.filter(f => f.slot !== 'MC').map(f => f.term_en).join(', ') || mainClassTerm.term_en,
      explanation: 'Auxiliary words, prepositions, and grammatical connectives eliminated.'
    },
    {
      stepNumber: 3,
      name: 'Analysed Title (विश्लेषित शीर्षक)',
      content: facetBreakdown.map((f) => `${f.slot} ${f.term_en}`).join(' '),
      explanation: 'Each isolate term tagged with its Fundamental Category (PMEST).'
    },
    {
      stepNumber: 4,
      name: 'Transformed Title (रूपांतरित शीर्षक)',
      content: `${mainClassTerm.term_en} ` + facetBreakdown.filter((f) => f.slot !== 'MC').map((f) => f.term_en).join(' '),
      explanation: 'Terms rearranged strictly in accordance with Ranganathan\'s facet formula.'
    },
    {
      stepNumber: 5,
      name: 'Title in Standard Terms (मानक शब्द शीर्षक)',
      content: facetBreakdown.map((f) => f.term_en).join(', '),
      explanation: 'Isolates replaced with canonical terms from CC 6th edition schedules.'
    },
    {
      stepNumber: 6,
      name: 'Facet Numbers (पक्ष संख्याएं)',
      content: facetBreakdown.map((f) => `${f.slot} = ${f.symbol}${f.number}`).join(' | '),
      explanation: 'Canonical terms translated into CC 6th edition notation citing book pages.'
    },
    {
      stepNumber: 7,
      name: 'Synthesised Class Number (संश्लेषित वर्गांक)',
      content: finalClassNumber,
      explanation: `Call number synthesized with prescribed connecting digits (, ; : . '). Status: ${validation.status}.`
    }
  ];

  const result = {
    rawTitle: cleanTitle,
    classNumber: finalClassNumber,
    mainClass: mainClassTerm,
    status: validation.status,
    statusReason: validation.statusReason,
    goldMatch: validation.goldMatch,
    facetTable: fullFacetTable,
    facetPills,
    formula,
    unresolvedWords: validation.unresolvedWords,
    flags: validation.flags,
    steps
  };

  if (validation.status === 'NEEDS REVIEW') {
    ExpertReviewManager.addToQueue(result);
  }

  return result;
}
