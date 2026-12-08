// Colon Classification (CC 6th Edition)
// Module 2: Bilingual Search & Term Matcher
// Evaluates English, pure Devanagari Hindi, Hinglish, and domain synonyms
// Flags homonyms and cross-class ambiguities

import { L1_TERMS } from '../data/ccL1Database.js';
import { normalizeDevanagari, stemRootWord } from './ccNormalizer.js';

export function matchPhraseToL1(phrase, preferredMainClass = null) {
  if (!phrase || typeof phrase !== 'string') return [];
  const clean = phrase.trim().toLowerCase();
  const cleanNorm = normalizeDevanagari(clean);
  const isMultiWord = clean.includes(' ');

  const matches = [];

  for (const term of L1_TERMS) {
    let matched = false;
    let matchType = null;
    let baseScore = 0;

    // 1. Exact English Term Match
    const enLower = term.term_en.toLowerCase();
    const enParts = enLower.split(' / ').map((p) => p.trim());
    if (enLower === clean || enParts.includes(clean) || enLower.split(' (')[0].trim() === clean) {
      matched = true;
      matchType = 'EXACT_EN';
      baseScore = 150;
    }

    // 2. Exact Hindi Devanagari Match
    if (!matched && term.term_hi) {
      const hiList = term.term_hi.split(' / ').map((h) => normalizeDevanagari(h.trim().toLowerCase()));
      if (hiList.includes(cleanNorm)) {
        matched = true;
        matchType = 'EXACT_HI';
        baseScore = 150;
      }
    }

    // 3. Hinglish Match
    if (!matched && term.hinglish) {
      const hingList = term.hinglish.toLowerCase().split('|').map((h) => h.trim());
      if (hingList.includes(clean)) {
        matched = true;
        matchType = 'EXACT_HINGLISH';
        baseScore = 150;
      }
    }

    // 4. Exact Synonyms Match
    if (!matched && Array.isArray(term.synonyms)) {
      for (const syn of term.synonyms) {
        const sLower = syn.toLowerCase().trim();
        if (sLower === clean) {
          matched = true;
          matchType = 'SYNONYM';
          baseScore = 120;
          break;
        }
      }
    }

    // 5. Stemmed Root-Word Match (Rule 2: Master Root-Word Normalization)
    if (!matched) {
      const stemmed = stemRootWord(clean);
      if (stemmed !== clean) {
        if (enLower === stemmed || enParts.includes(stemmed) || enLower.split(' (')[0].trim() === stemmed) {
          matched = true;
          matchType = 'STEMMED_EN';
          baseScore = 130;
        } else if (Array.isArray(term.synonyms)) {
          for (const syn of term.synonyms) {
            if (syn.toLowerCase().trim() === stemmed) {
              matched = true;
              matchType = 'STEMMED_SYNONYM';
              baseScore = 110;
              break;
            }
          }
        }
      }
    }

    if (matched) {
      let finalScore = baseScore;
      if (term.main_class && term.main_class === preferredMainClass) {
        finalScore += 40;
      }
      // Specific isolates ([P], [E], etc.) are preferred over general MC when both match a specific phrase
      if (term.schedule !== 'MC') {
        finalScore += 10;
      }

      matches.push({
        term,
        matchedPhrase: phrase,
        matchType,
        score: finalScore
      });
    }
  }

  // Sort by score descending
  return matches.sort((a, b) => b.score - a.score);
}

/**
 * Searches a token list using maximal n-gram phrase matching
 */
export function matchTokensToL1(tokens, preferredMainClass = null) {
  const matches = [];
  const matchedTokenIndices = new Set();

  const maxN = Math.min(4, tokens.length);

  // Greedy longest-match-first
  for (let n = maxN; n >= 1; n--) {
    for (let i = 0; i <= tokens.length - n; i++) {
      let alreadyUsed = false;
      for (let k = i; k < i + n; k++) {
        if (matchedTokenIndices.has(k)) {
          alreadyUsed = true;
          break;
        }
      }
      if (alreadyUsed) continue;

      const phrase = tokens.slice(i, i + n).join(' ');
      const found = matchPhraseToL1(phrase, preferredMainClass);

      if (found.length > 0) {
        const best = found[0];
        matches.push({
          ...best,
          startIndex: i,
          endIndex: i + n - 1,
          allCandidates: found
        });

        for (let k = i; k < i + n; k++) {
          matchedTokenIndices.add(k);
        }
      }
    }
  }

  return { matches, matchedTokenIndices };
}
