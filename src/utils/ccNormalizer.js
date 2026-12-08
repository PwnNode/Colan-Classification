// Colon Classification (CC 6th Edition)
// Module 1: Normalizer & Stop-Word Accounting
// Normalizes English, pure Hindi (Devanagari), and romanized Hindi (Hinglish)
// Every word in the title must be mapped to an L1 isolate OR accounted for as a justified stop-word.

export const STOP_WORDS = new Map([
  // English grammatical prepositions and conjunctions
  ['of', 'English preposition indicating belonging / facet relationship'],
  ['in', 'English preposition indicating location / space facet'],
  ['the', 'English definite article'],
  ['a', 'English indefinite article'],
  ['an', 'English indefinite article'],
  ['and', 'English coordinating conjunction'],
  ['for', 'English preposition of purpose'],
  ['with', 'English preposition of accompaniment'],
  ['on', 'English preposition'],
  ['at', 'English preposition'],
  ['by', 'English preposition of agency'],
  ['their', 'English possessive pronoun'],
  ['its', 'English possessive pronoun'],
  ['to', 'English directional preposition'],
  ['from', 'English source preposition'],

  // Hindi grammatical markers (Devanagari)
  ['का', 'हिन्दी सम्बन्ध कारक प्रत्यय (Genitive masculine singular)'],
  ['के', 'हिन्दी सम्बन्ध कारक प्रत्यय (Genitive masculine plural / oblique)'],
  ['की', 'हिन्दी सम्बन्ध कारक प्रत्यय (Genitive feminine)'],
  ['में', 'हिन्दी अधिकरण कारक (Locative marker / Space indicator)'],
  ['पर', 'हिन्दी अधिकरण कारक (Locative marker)'],
  ['और', 'हिन्दी संयोजक अव्यय (Conjunction)'],
  ['तथा', 'हिन्दी संयोजक अव्यय (Conjunction)'],
  ['एवं', 'हिन्दी संयोजक अव्यय (Conjunction)'],
  ['से', 'हिन्दी करण / अपादान कारक (Instrumental / Ablative marker)'],
  ['को', 'हिन्दी कर्म कारक (Accusative marker)'],
  ['द्वारा', 'हिन्दी करण कारक (Agentive marker)'],
  ['वाला', 'हिन्दी कृदन्त प्रत्यय'],
  ['वाली', 'हिन्दी कृदन्त प्रत्यय (स्त्रीलिंग)'],
  ['वाले', 'हिन्दी कृदन्त प्रत्यय (बहुवचन)'],
  ['है', 'हिन्दी सहायक क्रिया'],
  ['हैं', 'हिन्दी सहायक क्रिया (बहुवचन)'],
  ['था', 'हिन्दी भूतकालिक सहायक क्रिया'],
  ['थी', 'हिन्दी भूतकालिक सहायक क्रिया'],
  ['थे', 'हिन्दी भूतकालिक सहायक क्रिया'],

  // Hinglish grammatical markers
  ['ka', 'Hinglish genitive marker (का)'],
  ['ke', 'Hinglish genitive marker (के)'],
  ['ki', 'Hinglish genitive marker (की)'],
  ['me', 'Hinglish locative marker (में)'],
  ['mein', 'Hinglish locative marker (में)'],
  ['par', 'Hinglish locative marker (पर)'],
  ['aur', 'Hinglish conjunction (और)'],
  ['se', 'Hinglish ablative/instrumental marker (से)'],
  ['ko', 'Hinglish accusative marker (को)'],
  ['dwara', 'Hinglish agentive marker (द्वारा)'],
  ['wala', 'Hinglish adjectival suffix'],
  ['wali', 'Hinglish adjectival suffix'],
  ['wale', 'Hinglish adjectival suffix']
]);

// Master Root-Word Normalization Table (CC 6th Edition)
// Eliminates "Pending" errors on adjectival, plural, and practitioner forms
export const ROOT_WORD_MAP = new Map([
  ['sociological', 'sociology'],
  ['societies', 'society'],
  ['sociologist', 'sociology'],
  ['sociologists', 'sociology'],
  ['biological', 'biology'],
  ['biologist', 'biology'],
  ['biologists', 'biology'],
  ['statistical', 'statistics'],
  ['statistician', 'statistics'],
  ['statisticians', 'statistics'],
  ['mathematical', 'mathematics'],
  ['mathematician', 'mathematics'],
  ['mathematicians', 'mathematics'],
  ['physical', 'physics'],
  ['physicist', 'physics'],
  ['physicists', 'physics'],
  ['chemical', 'chemistry'],
  ['chemist', 'chemistry'],
  ['chemists', 'chemistry'],
  ['botanical', 'botany'],
  ['botanist', 'botany'],
  ['botanists', 'botany'],
  ['zoological', 'zoology'],
  ['zoologist', 'zoology'],
  ['zoologists', 'zoology'],
  ['medical', 'medicine'],
  ['physician', 'medicine'],
  ['physicians', 'medicine'],
  ['doctors', 'medicine'],
  ['psychological', 'psychology'],
  ['psychologist', 'psychology'],
  ['psychologists', 'psychology'],
  ['educational', 'education'],
  ['educator', 'education'],
  ['educators', 'education'],
  ['teachers', 'education'],
  ['geographical', 'geography'],
  ['geographer', 'geography'],
  ['geographers', 'geography'],
  ['historical', 'history'],
  ['historian', 'history'],
  ['historians', 'history'],
  ['political', 'political science'],
  ['politician', 'political science'],
  ['politicians', 'political science'],
  ['economic', 'economics'],
  ['economical', 'economics'],
  ['economist', 'economics'],
  ['economists', 'economics'],
  ['philosophical', 'philosophy'],
  ['philosopher', 'philosophy'],
  ['philosophers', 'philosophy'],
  ['linguistic', 'linguistics'],
  ['linguist', 'linguistics'],
  ['linguists', 'linguistics'],
  ['legal', 'law'],
  ['lawyer', 'law'],
  ['lawyers', 'law'],
  ['jurist', 'law'],
  ['jurists', 'law'],
  ['criminological', 'criminology'],
  ['criminologist', 'criminology'],
  ['criminologists', 'criminology'],
  ['agricultural', 'agriculture'],
  ['agriculturist', 'agriculture'],
  ['agriculturists', 'agriculture'],
  ['farmer', 'agriculture'],
  ['farmers', 'agriculture'],
  ['engineering', 'engineering'],
  ['engineer', 'engineering'],
  ['engineers', 'engineering']
]);

export function stemRootWord(word) {
  if (!word || typeof word !== 'string') return word;
  const lower = word.toLowerCase().trim();
  if (ROOT_WORD_MAP.has(lower)) {
    return ROOT_WORD_MAP.get(lower);
  }
  // Morphological rules
  if (lower.endsWith('logical')) {
    return lower.slice(0, -7) + 'logy';
  }
  if (lower.endsWith('ologists')) {
    return lower.slice(0, -8) + 'ology';
  }
  if (lower.endsWith('ologist')) {
    return lower.slice(0, -7) + 'ology';
  }
  if (lower.endsWith('ists') && lower.length > 5) {
    return lower.slice(0, -4) + 'y';
  }
  if (lower.endsWith('ies') && lower.length > 4) {
    return lower.slice(0, -3) + 'y';
  }
  if (lower.endsWith('es') && lower.length > 4) {
    return lower.slice(0, -2);
  }
  if (lower.endsWith('s') && !lower.endsWith('ss') && !lower.endsWith('us') && lower.length > 3) {
    return lower.slice(0, -1);
  }
  return lower;
}

/**
 * Normalizes Unicode Devanagari text (handles nuktas, chandrabindu, danda)
 */
export function normalizeDevanagari(text) {
  if (!text) return '';
  return text
    .normalize('NFC')
    .replace(/[\u0964\u0965]/g, '') // remove danda / double danda
    .replace(/\u093C/g, '') // strip nukta for fuzzy root matching
    .replace(/ँ/g, 'ं'); // unify chandrabindu and anusvara
}

/**
 * Cleans punctuation and generates token words
 */
export function tokenizeTitle(rawTitle) {
  if (!rawTitle || typeof rawTitle !== 'string') return [];
  const clean = rawTitle
    .replace(/[.,/#!$%^&*;:{}=\-_`~()?"'’‘“”]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!clean) return [];
  return clean.split(' ').filter(Boolean);
}

/**
 * Generates n-grams (from 4-grams down to 1-grams) for phrase matching
 */
export function generateNGrams(tokens) {
  const ngrams = [];
  const maxN = Math.min(4, tokens.length);

  for (let n = maxN; n >= 1; n--) {
    for (let i = 0; i <= tokens.length - n; i++) {
      const slice = tokens.slice(i, i + n);
      ngrams.push({
        phrase: slice.join(' '),
        tokens: slice,
        startIndex: i,
        endIndex: i + n - 1,
        n
      });
    }
  }

  return ngrams;
}

/**
 * Evaluates whether a word is an accounted stop-word
 */
export function isStopWord(word) {
  if (!word) return null;
  const lower = word.toLowerCase().trim();
  const reason = STOP_WORDS.get(lower) || STOP_WORDS.get(normalizeDevanagari(lower));
  return reason ? { word, isStop: true, reason } : null;
}

/**
 * Detects 4-digit years in tokens and creates synthetic [T] time entries.
 * Returns: array of { token, yearValue, ccTimeLetter, ccTimeNumber, ccFullNotation }
 */
export function detectYearTokens(tokens) {
  const results = [];
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const yearMatch = token.match(/^(\d{4})$/);
    if (yearMatch) {
      const year = parseInt(yearMatch[1], 10);
      if (year >= 1600 && year <= 2099) {
        const century = Math.floor(year / 100);
        const lastTwo = year % 100;
        // CC Time mapping: 16xx=K, 17xx=L, 18xx=M, 19xx=N, 20xx=P
        const centuryLetters = { 16: 'K', 17: 'L', 18: 'M', 19: 'N', 20: 'P' };
        const letter = centuryLetters[century];
        if (letter) {
          const ccFullNotation = lastTwo === 0 ? letter : `${letter}${lastTwo}`;
          results.push({
            tokenIndex: i,
            token,
            yearValue: year,
            ccTimeLetter: letter,
            ccTimeNumber: lastTwo,
            ccFullNotation
          });
        }
      }
    }
  }
  return results;
}
