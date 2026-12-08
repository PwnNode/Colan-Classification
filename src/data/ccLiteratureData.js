// Colon Classification (CC 6th Edition, S.R. Ranganathan, 1960)
// Literature & Classical Author Work Data (Chapter O, p. 1.89-1.95 & 2.96-2.98)
// Formula: O [P] , [P2] [P3] , [P4]
// [P] = Language, [P2] = Form (1=Poetry, 2=Drama, 3=Fiction), [P3] = Author Epoch, [P4] = Work Number

export const CLASSICAL_AUTHORS = [
  {
    name: 'William Shakespeare',
    aliases: ['shakespeare', 'shakespeares', 'विलियम शेक्सपियर', 'शेक्सपियर'],
    languageCode: '111', // English
    languageName: 'English',
    languageNameHi: 'अंग्रेजी',
    defaultForm: '2', // Drama
    epoch: 'J64', // born 1564
    book_page: '1.93',
    works: [
      { title: 'Hamlet', aliases: ['hamlet', 'हेमलेट', 'हैमलेट'], form: '2', workNumber: '51', number: 'O111,2J64,51' },
      { title: 'King Lear', aliases: ['king lear', 'किंग लियर'], form: '2', workNumber: '52', number: 'O111,2J64,52' },
      { title: 'Macbeth', aliases: ['macbeth', 'मैकबेथ'], form: '2', workNumber: '53', number: 'O111,2J64,53' },
      { title: 'Othello', aliases: ['othello', 'ओथेलो'], form: '2', workNumber: '55', number: 'O111,2J64,55' },
      { title: 'Romeo and Juliet', aliases: ['romeo and juliet', 'रोमियो और जूलियट'], form: '2', workNumber: '15', number: 'O111,2J64,15' },
      { title: 'Julius Caesar', aliases: ['julius caesar', 'जूलियस सीज़र'], form: '2', workNumber: '31', number: 'O111,2J64,31' },
      { title: 'The Tempest', aliases: ['the tempest', 'tempest', 'टेम्पेस्ट'], form: '2', workNumber: '71', number: 'O111,2J64,71' },
      { title: 'As You Like It', aliases: ['as you like it', 'ऐज़ यू लाइक इट'], form: '2', workNumber: '25', number: 'O111,2J64,25' },
      { title: 'Merchant of Venice', aliases: ['merchant of venice', 'मर्चेंट ऑफ वेनिस'], form: '2', workNumber: '21', number: 'O111,2J64,21' },
      { title: 'Twelfth Night', aliases: ['twelfth night', 'ट्वेल्थ नाइट'], form: '2', workNumber: '27', number: 'O111,2J64,27' },
      { title: 'A Midsummer Night\'s Dream', aliases: ['midsummer nights dream', 'midsummer night dream'], form: '2', workNumber: '23', number: 'O111,2J64,23' }
    ]
  },
  {
    name: 'John Milton',
    aliases: ['milton', 'miltons', 'मिल्टन', 'जॉन मिल्टन'],
    languageCode: '111',
    languageName: 'English',
    languageNameHi: 'अंग्रेजी',
    defaultForm: '1', // Poetry
    epoch: 'K08', // born 1608
    book_page: '1.92',
    works: [
      { title: 'Paradise Lost', aliases: ['paradise lost', 'पैराडाइज लॉस्ट'], form: '1', workNumber: '51', number: 'O111,1K08,51' },
      { title: 'Paradise Regained', aliases: ['paradise regained', 'पैराडाइज रिगेंड'], form: '1', workNumber: '52', number: 'O111,1K08,52' },
      { title: 'Samson Agonistes', aliases: ['samson agonistes'], form: '2', workNumber: '1', number: 'O111,2K08,1' }
    ]
  },
  {
    name: 'George Bernard Shaw',
    aliases: ['bernard shaw', 'gb shaw', 'shaw', 'बर्नार्ड शॉ'],
    languageCode: '111',
    languageName: 'English',
    languageNameHi: 'अंग्रेजी',
    defaultForm: '2', // Drama
    epoch: 'M56', // born 1856
    book_page: '1.92',
    works: [
      { title: 'Pygmalion', aliases: ['pygmalion', 'पिग्मेलियन'], form: '2', workNumber: '1', number: 'O111,2M56,1' },
      { title: 'Saint Joan', aliases: ['saint joan', 'सेंट जोआन'], form: '2', workNumber: '2', number: 'O111,2M56,2' },
      { title: 'Arms and the Man', aliases: ['arms and the man'], form: '2', workNumber: '3', number: 'O111,2M56,3' }
    ]
  },
  {
    name: 'Kalidasa',
    aliases: ['kalidasa', 'kalidas', 'कालिदास'],
    languageCode: '14', // Sanskrit
    languageName: 'Sanskrit',
    languageNameHi: 'संस्कृत',
    defaultForm: '2',
    epoch: 'D40', // 4th-5th century AD
    book_page: '1.94',
    works: [
      { title: 'Abhijnanasakuntalam', aliases: ['shakuntala', 'sakuntala', 'abhijnanasakuntalam', 'शाकुंतल', 'शकुंतला', 'अभिज्ञानशाकुंतलम्'], form: '2', workNumber: '1', number: 'O14,2D40,1' },
      { title: 'Meghaduta', aliases: ['meghaduta', 'meghdoot', 'मेघदूत', 'मेघदूतम'], form: '1', workNumber: '1', number: 'O14,1D40,1' },
      { title: 'Raghuvamsha', aliases: ['raghuvamsha', 'raghuvansh', 'रघुवंश', 'रघुवंशम्'], form: '1', workNumber: '2', number: 'O14,1D40,2' },
      { title: 'Kumarasambhava', aliases: ['kumarasambhava', 'कुमारसंभव', 'कुमारसंभवम्'], form: '1', workNumber: '3', number: 'O14,1D40,3' }
    ]
  },
  {
    name: 'Munshi Premchand',
    aliases: ['premchand', 'premchands', 'प्रेमचंद', 'मुंशी प्रेमचंद'],
    languageCode: '141', // Hindi
    languageName: 'Hindi',
    languageNameHi: 'हिन्दी',
    defaultForm: '3', // Fiction
    epoch: 'M80', // born 1880
    book_page: '1.94',
    works: [
      { title: 'Godan', aliases: ['godan', 'गोदान'], form: '3', workNumber: '1', number: 'O141,3M80,1' },
      { title: 'Gaban', aliases: ['gaban', 'गबन'], form: '3', workNumber: '2', number: 'O141,3M80,2' },
      { title: 'Nirmala', aliases: ['nirmala', 'निर्मला'], form: '3', workNumber: '3', number: 'O141,3M80,3' },
      { title: 'Rangbhoomi', aliases: ['rangbhoomi', 'रंगभूमि'], form: '3', workNumber: '4', number: 'O141,3M80,4' },
      { title: 'Karmabhoomi', aliases: ['karmabhoomi', 'कर्मभूमि'], form: '3', workNumber: '5', number: 'O141,3M80,5' }
    ]
  },
  {
    name: 'Rabindranath Tagore',
    aliases: ['tagore', 'rabindranath tagore', 'रवींद्रनाथ टैगोर', 'टैगोर'],
    languageCode: '142', // Bengali
    languageName: 'Bengali',
    languageNameHi: 'बांग्ला',
    defaultForm: '1', // Poetry
    epoch: 'M61', // born 1861
    book_page: '1.94',
    works: [
      { title: 'Gitanjali', aliases: ['gitanjali', 'गीतांजलि'], form: '1', workNumber: '1', number: 'O142,1M61,1' },
      { title: 'Gora', aliases: ['gora', 'गोरा'], form: '3', workNumber: '1', number: 'O142,3M61,1' },
      { title: 'The Post Office (Dak Ghar)', aliases: ['dak ghar', 'post office', 'डाकघर'], form: '2', workNumber: '1', number: 'O142,2M61,1' }
    ]
  },
  {
    name: 'Goswami Tulsidas',
    aliases: ['tulsidas', 'tulsi das', 'तुलसीदास', 'गोस्वामी तुलसीदास'],
    languageCode: '141', // Hindi
    languageName: 'Hindi',
    languageNameHi: 'हिन्दी',
    defaultForm: '1', // Poetry
    epoch: 'J32', // born 1532
    book_page: '1.94',
    works: [
      { title: 'Ramcharitmanas', aliases: ['ramcharitmanas', 'ramcharit manas', 'रामचरितमानस'], form: '1', workNumber: '1', number: 'O141,1J32,1' }
    ]
  }
];

export function detectLiteratureWork(rawTitle) {
  if (!rawTitle) return null;
  const clean = rawTitle.toLowerCase().replace(/['"’‘]/g, '').trim();

  for (const author of CLASSICAL_AUTHORS) {
    const authorMatched = author.aliases.some(a => clean.includes(a.toLowerCase().replace(/['"’‘]/g, '')));

    for (const work of author.works) {
      const workMatched = work.aliases.some(w => clean.includes(w.toLowerCase().replace(/['"’‘]/g, '')));

      if (workMatched && (authorMatched || clean === work.title.toLowerCase())) {
        const formNames = { '1': 'Poetry', '2': 'Drama', '3': 'Fiction / Novel' };
        const formNamesHi = { '1': 'काव्य / कविता', '2': 'नाटक', '3': 'उपन्यास' };
        return {
          author,
          work,
          classNumber: work.number,
          facetBreakdown: [
            { slot: 'MC', symbol: '', number: 'O', term_en: 'Literature', term_hi: 'साहित्य', book_page: '2.4', termId: 'L1_MC_O' },
            { slot: '[P]', symbol: '', number: author.languageCode, term_en: `${author.languageName} Literature`, term_hi: `${author.languageNameHi} साहित्य`, book_page: '2.96', termId: `L1_LIT_LANG_${author.languageCode}` },
            { slot: '[P2]', symbol: ',', number: work.form, term_en: formNames[work.form] || 'Form', term_hi: formNamesHi[work.form] || 'विधा', book_page: '2.96', termId: `L1_LIT_FORM_${work.form}` },
            { slot: '[P3]', symbol: '', number: author.epoch, term_en: `${author.name} (Epoch ${author.epoch})`, term_hi: `${author.name} (काल ${author.epoch})`, book_page: author.book_page, termId: `L1_AUTH_${author.epoch}` },
            { slot: '[P4]', symbol: ',', number: work.workNumber, term_en: `${work.title} (Work ${work.workNumber})`, term_hi: `${work.title} (कृति ${work.workNumber})`, book_page: '1.93', termId: `L1_WORK_${work.workNumber}` }
          ],
          formula: `O [Language] , [Form] [Author Epoch] , [Work Number]`
        };
      }
    }

    // Author only (e.g. "Shakespeare's Dramas" or "William Shakespeare")
    if (authorMatched) {
      let form = author.defaultForm;
      if (clean.includes('poetry') || clean.includes('poems') || clean.includes('कविता')) form = '1';
      else if (clean.includes('drama') || clean.includes('plays') || clean.includes('नाटक')) form = '2';
      else if (clean.includes('fiction') || clean.includes('novels') || clean.includes('उपन्यास')) form = '3';

      const classNum = `O${author.languageCode},${form}${author.epoch}`;
      const formNames = { '1': 'Poetry', '2': 'Drama', '3': 'Fiction / Novel' };
      const formNamesHi = { '1': 'काव्य / कविता', '2': 'नाटक', '3': 'उपन्यास' };

      return {
        author,
        work: null,
        classNumber: classNum,
        facetBreakdown: [
          { slot: 'MC', symbol: '', number: 'O', term_en: 'Literature', term_hi: 'साहित्य', book_page: '2.4', termId: 'L1_MC_O' },
          { slot: '[P]', symbol: '', number: author.languageCode, term_en: `${author.languageName} Literature`, term_hi: `${author.languageNameHi} साहित्य`, book_page: '2.96', termId: `L1_LIT_LANG_${author.languageCode}` },
          { slot: '[P2]', symbol: ',', number: form, term_en: formNames[form] || 'Form', term_hi: formNamesHi[form] || 'विधा', book_page: '2.96', termId: `L1_LIT_FORM_${form}` },
          { slot: '[P3]', symbol: '', number: author.epoch, term_en: `${author.name} (Epoch ${author.epoch})`, term_hi: `${author.name} (काल ${author.epoch})`, book_page: author.book_page, termId: `L1_AUTH_${author.epoch}` }
        ],
        formula: `O [Language] , [Form] [Author Epoch]`
      };
    }
  }

  return null;
}
