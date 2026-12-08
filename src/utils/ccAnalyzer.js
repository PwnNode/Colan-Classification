// Colon Classification (CC 6th Edition)
// Module 3: Semantic Analyzer
// Selects Basic Class (Main Class) and assigns matched terms to Facet slots
// Outputs ONLY L1 Term IDs, NEVER raw digits!

import { L1_TERMS, L1_MAP } from '../data/ccL1Database.js';

export function analyzeBasicClass(matches, rawTitle) {
  const mcVotes = new Map();

  for (const match of matches) {
    const mc = match.term.main_class;
    if (mc) {
      const current = mcVotes.get(mc) || 0;
      // MC rows carry highest weight; specific organ/energy rows carry high weight
      const weight = match.term.schedule === 'MC' ? 10 : 3;
      mcVotes.set(mc, current + weight);
    }
  }

  // Domain disambiguation rules (title-level keyword analysis)
  const lower = rawTitle.toLowerCase();
  const devanagari = rawTitle;
  
  // Rule 1: Constitutional Law → Z, not W
  if (/constitution|constitutional|samvidhan|संविधान|संवैधानिक|fundamental rights|मूल अधिकार/.test(lower) || 
      /constitution|constitutional|samvidhan|संविधान|संवैधानिक/.test(devanagari)) {
    mcVotes.set('Z', (mcVotes.get('Z') || 0) + 20);
    if (mcVotes.has('W')) mcVotes.set('W', mcVotes.get('W') - 15);
  }
  
  // Rule 2: Engineering domain keywords
  if (/pollution control|sanitary engineering|power plant|thermal power|power station|hydroelectric|विद्युत संयंत्र|ऊष्मा संयंत्र/.test(lower) ||
      /pollution control|sanitary engineering|power plant|thermal power/.test(lower)) {
    mcVotes.set('D', (mcVotes.get('D') || 0) + 20);
    // Suppress Botany (I), Medicine (L) for pollution/engineering contexts
    if (mcVotes.has('I')) mcVotes.set('I', mcVotes.get('I') - 10);
  }
  
  // Rule 3: Library Science
  if (/\blibrary\b|pustakalaya|पुस्तकालय|cataloguing|classification system|granthalaya/.test(lower) ||
      /पुस्तकालय/.test(devanagari)) {
    mcVotes.set('2', (mcVotes.get('2') || 0) + 20);
  }
  
  // Rule 4: "engineering" keyword in title boosts D
  if (/\bengineering\b|अभियांत्रिकी|इंजीनियरिंग/.test(lower) || /इंजीनियरिंग|अभियांत्रिकी/.test(devanagari)) {
    mcVotes.set('D', (mcVotes.get('D') || 0) + 15);
  }

  // Rule 5: Literature indicators
  if (/sahitya|साहित्य|literary|poetry collection|poem|novel|play|drama|fiction/.test(lower) && 
      !/political|science|technology|engineering/.test(lower)) {
    mcVotes.set('O', (mcVotes.get('O') || 0) + 15);
  }

  // Rule 6: Law indicators  
  if (/\blaw\b|\blegal\b|kanoon|कानून|विधि|nyaya|न्याय|criminal law|civil law|ipc|crpc|भारतीय दंड/.test(lower)) {
    mcVotes.set('Z', (mcVotes.get('Z') || 0) + 15);
  }

  // Rule 7: Agriculture indicators - crop/plant names should go to J, not L (Medicine)
  if (/\bwheat\b|\brice\b|\bpaddy\b|\bcotton\b|\bcrop\b|\bfarming\b|\bsoil\b|\bmanure\b|\bfertili[sz]er\b|\bhorticulture\b|\bforestry\b|गेहूं|चावल|धान|कपास|फसल|खेती|कृषि|krishi|kheti|fasal|gehun|chawal/.test(lower)) {
    mcVotes.set('J', (mcVotes.get('J') || 0) + 25);
    // Suppress Medicine for crop disease contexts
    if (mcVotes.has('L')) mcVotes.set('L', mcVotes.get('L') - 15);
  }

  // Rule 8: Botany indicators
  if (/\bplant morphology\b|\bplant physiology\b|\bplant taxonomy\b|\bflora\b|vanaspati|वनस्पति/.test(lower)) {
    mcVotes.set('I', (mcVotes.get('I') || 0) + 20);
  }

  if (mcVotes.size === 0) {
    // Check if raw title mentions any Main Class directly
    const lowerTitle = rawTitle.toLowerCase();
    for (const term of L1_TERMS.filter((t) => t.schedule === 'MC')) {
      if (lowerTitle.includes(term.term_en.toLowerCase()) || lowerTitle.includes(term.term_hi?.toLowerCase())) {
        return { mainClassTerm: term, ambiguity: false };
      }
    }
    return { mainClassTerm: null, ambiguity: false };
  }

  // Find top voted Main Class
  let topMC = null;
  let topVotes = -1;
  const candidates = [];

  for (const [mc, votes] of mcVotes.entries()) {
    if (votes > topVotes) {
      topVotes = votes;
      topMC = mc;
    }
    candidates.push({ mc, votes });
  }

  // Check for tie or close ambiguity
  const closeCandidates = candidates.filter((c) => c.votes >= topVotes * 0.8 && c.mc !== topMC);
  const isAmbiguous = closeCandidates.length > 0;

  const mcRow = L1_TERMS.find((t) => t.schedule === 'MC' && t.main_class === topMC);
  return {
    mainClassTerm: mcRow || null,
    ambiguity: isAmbiguous,
    competingClasses: isAmbiguous ? [topMC, ...closeCandidates.map((c) => c.mc)] : []
  };
}

/**
 * Assigns matched L1 terms into facet slots based on the Basic Class schedule
 */
export function assignFacetSlots(matches, mainClassTerm) {
  const assignments = [];
  const assignedSlots = new Set();
  const unassignedMatches = [];

  const mcCode = mainClassTerm ? mainClassTerm.main_class : null;

  for (const m of matches) {
    const term = m.term;

    // Common Isolate
    if (term.schedule === 'ACI' || term.schedule === 'PCI') {
      assignments.push({ slot: term.schedule, termId: term.id, term, phrase: m.matchedPhrase });
      continue;
    }

    // Space Isolate [S]
    if (term.schedule === '[S]') {
      assignments.push({ slot: '[S]', termId: term.id, term, phrase: m.matchedPhrase });
      assignedSlots.add('[S]');
      continue;
    }

    // Time Isolate [T]
    if (term.schedule === '[T]') {
      assignments.push({ slot: '[T]', termId: term.id, term, phrase: m.matchedPhrase });
      assignedSlots.add('[T]');
      continue;
    }

    // Main Class itself
    if (term.schedule === 'MC') {
      continue;
    }

    // Class-specific facet slots
    if (term.main_class === mcCode) {
      const slot = term.schedule; // e.g. '[P]', '[E]', '[2P]', '[2E]'
      assignments.push({ slot, termId: term.id, term, phrase: m.matchedPhrase });
      assignedSlots.add(slot);
    } else {
      unassignedMatches.push(m);
    }
  }

  return { assignments, unassignedMatches };
}
