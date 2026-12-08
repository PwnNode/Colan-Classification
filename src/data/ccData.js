// Colon Classification (CC 6th Edition) Data & Schedules
// Based on S. R. Ranganathan: Colon Classification: Basic Classification (6th Edition)

export const MAIN_CLASSES = [
  { code: 'z', name: 'Generalia', category: 'General', formula: 'z [P] . [S] \' [T]', icon: 'Archive' },
  { code: '1', name: 'Universe of Knowledge', category: 'General', formula: '1 [P] : [E]', icon: 'Brain' },
  { code: '2', name: 'Library Science', category: 'Humanities & Social', formula: '2 [P] : [E] [2P]', icon: 'Library' },
  { code: '3', name: 'Book Science', category: 'General', formula: '3 [P] : [E]', icon: 'Book' },
  { code: '4', name: 'Journalism', category: 'Social Sciences', formula: '4 [P] : [E]', icon: 'Newspaper' },
  { code: 'A', name: 'Natural Sciences', category: 'Natural Sciences', formula: 'A [P] : [E]', icon: 'Atom' },
  { code: 'B', name: 'Mathematics', category: 'Natural Sciences', formula: 'B [P] : [E]', icon: 'Calculator' },
  { code: 'C', name: 'Physics', category: 'Natural Sciences', formula: 'C [P] : [E]', icon: 'Zap' },
  { code: 'D', name: 'Engineering', category: 'Natural Sciences', formula: 'D [P] , [P2] : [E] [2P]', icon: 'Wrench' },
  { code: 'E', name: 'Chemistry', category: 'Natural Sciences', formula: 'E [P] : [E] [2P]', icon: 'FlaskConical' },
  { code: 'F', name: 'Technology', category: 'Natural Sciences', formula: 'F [P] : [E] [2P]', icon: 'Cpu' },
  { code: 'G', name: 'Biology', category: 'Biological Sciences', formula: 'G [P] : [E] [2P]', icon: 'Dna' },
  { code: 'H', name: 'Geology', category: 'Biological Sciences', formula: 'H [P] : [E] [2P]', icon: 'Mountain' },
  { code: 'I', name: 'Botany', category: 'Biological Sciences', formula: 'I [P] : [E] [2P]', icon: 'Sprout' },
  { code: 'J', name: 'Agriculture', category: 'Biological Sciences', formula: 'J [P] : [E] [2P] : [2E] [3P]', icon: 'Wheat' },
  { code: 'K', name: 'Zoology', category: 'Biological Sciences', formula: 'K [P] : [E] [2P]', icon: 'Bug' },
  { code: 'L', name: 'Medicine', category: 'Biological Sciences', formula: 'L [P] : [E] [2P] : [2E] [3P]', icon: 'Stethoscope' },
  { code: 'M', name: 'Useful Arts', category: 'Humanities', formula: 'M [P] : [E]', icon: 'Palette' },
  { code: 'Δ', name: 'Spiritual Experience & Mysticism', category: 'Humanities', formula: 'Δ [P] : [E]', icon: 'Sparkles' },
  { code: 'N', name: 'Fine Arts', category: 'Humanities', formula: 'N [P] , [P2] : [E]', icon: 'Brush' },
  { code: 'O', name: 'Literature', category: 'Humanities', formula: 'O [P] , [P2] [P3] , [P4]', icon: 'BookOpen' },
  { code: 'P', name: 'Linguistics', category: 'Humanities', formula: 'P [P] : [E] [2P]', icon: 'Languages' },
  { code: 'Q', name: 'Religion', category: 'Humanities', formula: 'Q [P] : [E]', icon: 'Sun' },
  { code: 'R', name: 'Philosophy', category: 'Humanities', formula: 'R [P] : [E]', icon: 'Compass' },
  { code: 'S', name: 'Psychology', category: 'Social Sciences', formula: 'S [P] : [E] [2P]', icon: 'Eye' },
  { code: 'T', name: 'Education', category: 'Social Sciences', formula: 'T [P] : [E] [2P] , [2P2]', icon: 'GraduationCap' },
  { code: 'U', name: 'Geography', category: 'Social Sciences', formula: 'U [P] . [S] \' [T]', icon: 'Globe' },
  { code: 'V', name: 'History', category: 'Social Sciences', formula: 'V [P] , [P2] : [E] \' [T]', icon: 'Landmark' },
  { code: 'W', name: 'Political Science', category: 'Social Sciences', formula: 'W [P] : [E] [2P]', icon: 'Shield' },
  { code: 'X', name: 'Economics', category: 'Social Sciences', formula: 'X [P] : [E] [2P]', icon: 'TrendingUp' },
  { code: 'Y', name: 'Sociology', category: 'Social Sciences', formula: 'Y [P] : [E] [2P]', icon: 'Users' },
  { code: 'Z', name: 'Law', category: 'Social Sciences', formula: 'Z [P] , [P2] , [P3] , [P4]', icon: 'Scale' }
];

export const SPACE_ISOLATES = [
  { code: '1', name: 'World / Earth' },
  { code: '4', name: 'Asia' },
  { code: '41', name: 'China' },
  { code: '42', name: 'Japan' },
  { code: '43', name: 'South East Asia' },
  { code: '44', name: 'India' },
  { code: '441', name: 'Tamil Nadu / Madras' },
  { code: '442', name: 'Kerala' },
  { code: '443', name: 'Maharashtra / Bombay' },
  { code: '444', name: 'Gujarat' },
  { code: '445', name: 'Uttar Pradesh' },
  { code: '446', name: 'West Bengal / Bengal' },
  { code: '447', name: 'Bihar' },
  { code: '448', name: 'Punjab' },
  { code: '449', name: 'Delhi' },
  { code: '44Q', name: 'Pakistan' },
  { code: '44V', name: 'Sri Lanka / Ceylon' },
  { code: '45', name: 'Iran / Persia' },
  { code: '46', name: 'Arabia / Middle East' },
  { code: '5', name: 'Europe' },
  { code: '51', name: 'Greece' },
  { code: '52', name: 'Italy' },
  { code: '53', name: 'France' },
  { code: '55', name: 'Germany' },
  { code: '56', name: 'Great Britain / UK / England' },
  { code: '561', name: 'England' },
  { code: '562', name: 'Wales' },
  { code: '563', name: 'Scotland' },
  { code: '564', name: 'Ireland' },
  { code: '58', name: 'Russia / USSR' },
  { code: '6', name: 'Africa' },
  { code: '61', name: 'Egypt' },
  { code: '63', name: 'South Africa' },
  { code: '7', name: 'Americas' },
  { code: '71', name: 'Canada' },
  { code: '72', name: 'Mexico' },
  { code: '73', name: 'United States of America (USA)' },
  { code: '8', name: 'Australia' },
  { code: '81', name: 'New Zealand' }
];

export const TIME_EPOCHS = [
  { code: 'B', label: '9999 to 1000 BC', range: 'BC' },
  { code: 'C', label: '999 to 1 BC', range: 'Late BC' },
  { code: 'D', label: '1 to 999 AD', range: 'Early AD' },
  { code: 'E', label: '1000 to 1099 AD', range: '11th Century' },
  { code: 'F', label: '1100 to 1199 AD', range: '12th Century' },
  { code: 'G', label: '1200 to 1299 AD', range: '13th Century' },
  { code: 'H', label: '1300 to 1399 AD', range: '14th Century' },
  { code: 'I', label: '1400 to 1499 AD', range: '15th Century' },
  { code: 'J', label: '1500 to 1599 AD', range: '16th Century' },
  { code: 'K', label: '1600 to 1699 AD', range: '17th Century' },
  { code: 'L', label: '1700 to 1799 AD', range: '18th Century' },
  { code: 'M', label: '1800 to 1899 AD', range: '19th Century' },
  { code: 'N', label: '1900 to 1999 AD', range: '20th Century' },
  { code: 'P', label: '2000 to 2099 AD', range: '21st Century' }
];

export const COMMON_ISOLATES = [
  { code: 'a', name: 'Bibliography', type: 'ACI', desc: 'List of books, citations, or references' },
  { code: 'c', name: 'Concordance', type: 'ACI', desc: 'Alphabetical index of principal words' },
  { code: 'd', name: 'Table / Formulas', type: 'ACI', desc: 'Mathematical or scientific numerical tables' },
  { code: 'k', name: 'Cyclopaedia / Dictionary', type: 'ACI', desc: 'Encyclopaedia, lexicon, terminology dictionary' },
  { code: 'm', name: 'Periodical / Journal', type: 'ACI', desc: 'Serials, magazines, journals, annuals' },
  { code: 'p', name: 'Conference / Proceedings', type: 'ACI', desc: 'Congress, symposium, seminar deliberations' },
  { code: 'v', name: 'History', type: 'ACI', desc: 'Historical development or historical account' },
  { code: 'w', name: 'Biography', type: 'ACI', desc: 'Life story, memoirs, autobiographies' },
  { code: 'y', name: 'Directory / Yearbook', type: 'ACI', desc: 'Address book, yearbook, organizational register' },
  { code: 'y7', name: 'Case Study', type: 'ACI', desc: 'Empirical or case investigation' },
  { code: 'f', name: 'Investigation / Research', type: 'PCI (Energy)', desc: 'Research methodology or laboratory investigation' },
  { code: 'g', name: 'Criticism / Evaluation', type: 'PCI (Energy)', desc: 'Critical commentary or review' },
  { code: 'b', name: 'Profession', type: 'PCI (Personality)', desc: 'Professional association, status, or ethics' },
  { code: 'd', name: 'Institution / Society', type: 'PCI (Personality)', desc: 'Learned society, institute, council' }
];

// Rich curated topics from Ranganathan's Colon Classification 6th Edition
export const TOPIC_CARDS = [
  {
    id: 'pmest',
    title: 'Five Fundamental Categories (PMEST)',
    hindiTitle: 'पंच मूल श्रेणियां (PMEST)',
    badge: 'Core Foundation',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    summary: 'Ranganathan postulated that every isolate in the universe of knowledge can be manifested into five fundamental categories: Personality, Matter, Energy, Space, and Time.',
    content: `
### The Five Fundamental Categories (PMEST)
According to Dr. S. R. Ranganathan, any subject or isolate idea is a manifestation of one or more of five fundamental categories:

1. **[P] Personality (व्यक्तित्व)**:
   - **Connecting Symbol**: Comma \`,\` (Omitted before first [P] facet immediately following the Main Class).
   - **Nature**: The most concrete category, yet hardest to recognize directly (identified by Method of Residues). It represents the core subject entity, e.g., Religion, Educand, Organ, Community.
   - **Example**: In Medicine (\`L\`), Organs like Heart (\`32\`), Lungs (\`45\`); in Education (\`T\`), Primary Educand (\`2\`), University (\`4\`).

2. **[M] Matter (द्रव्य)**:
   - **Connecting Symbol**: Semi-colon \`;\`
   - **Nature**: Manifests as material or property of an entity.
   - **Example**: Gold, Timber, Paper, Iron, physical substance.

3. **[E] Energy (ऊर्जा)**:
   - **Connecting Symbol**: Colon \`:\`
   - **Nature**: Manifests as action, process, problem, operation, function, or disease.
   - **Example**: Teaching (\`:3\`), Disease (\`:4\`), Treatment (\`:6\`), Trade (\`:5\`), Circulation (\`:7\`).

4. **[S] Space (स्थान)**:
   - **Connecting Symbol**: Dot / Period \`.\`
   - **Nature**: Geographical division, continent, country, state, or physical feature (ocean, mountain, valley).
   - **Example**: India (\`.44\`), Great Britain (\`.56\`), USA (\`.73\`).

5. **[T] Time (काल)**:
   - **Connecting Symbol**: Single inverted comma \`'\` *(Note: In CC 6th Ed reprint 1963, Ranganathan amended the time indicator from \`.\` to \`'\` to eliminate ambiguity with Space!)*
   - **Nature**: Chronological period, century, decade, year, or season.
   - **Example**: 1950s (\`'N5\`), 1960 (\`'N60\`), 2024 (\`'P24\`).

#### Decreasing Concreteness
The sequence of PMEST follows the principle of **Decreasing Concreteness**:
\`[P] > [M] > [E] > [S] > [T]\`
Personality is the most concrete, while Time is the most abstract.
    `
  },
  {
    id: 'steps',
    title: '8 Steps in Practical Classification',
    hindiTitle: 'वर्गीकरण के 8 चरण (Step 0 to Step 7)',
    badge: 'Methodology',
    badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    summary: 'Rule 0261: Ranganathan’s scientific algorithm to transform any book title from natural language into a synthesised colon classification number.',
    content: `
### Ranganathan's 8 Steps of Classification (Rule 0261)
Ranganathan divided the process of translating a book title into a Call Number into 8 rigorous steps across three planes of work:

1. **Step 0: Raw Title (कच्चा शीर्षक)**
   - The title exactly as it appears on the title page of the book.
   - *Example*: "Treatment of tuberculosis of lungs in India brought up to 1950s".

2. **Step 1: Full Title (पूर्ण शीर्षक)**
   - The raw title expanded by supplying any missing or implied basic subject and facet ideas.
   - *Example*: "Treatment of tuberculosis disease of lungs of human body in medicine in India brought up to 1950s".

3. **Step 2: Kernel Title (कर्नेल शीर्षक)**
   - The full title stripped of all auxiliary, grammatical, and puff words; leaving only the substantive kernel terms.
   - *Example*: "Treatment. Tuberculosis. Lungs. Medicine. India. 1950s."

4. **Step 3: Analysed Title (विश्लेषित शीर्षक)**
   - Each kernel term is analyzed and tagged with its fundamental category (Main Class, P, M, E, 2P, S, T).
   - *Example*: "Medicine (Basic Subject) , Lungs [P] : Tuberculosis [E] : Treatment [2E] . India [S] ' 1950s [T]".

5. **Step 4: Transformed Title (रूपांतरित शीर्षक)**
   - Kernel terms rearranged according to the facet formula of the Basic Class and citation order (PMEST).
   - *Example*: "Medicine (BS) , Lungs [P] : Tuberculosis [E cum 2P] : Treatment [2E] . India [S] ' 1950s [T]".

6. **Step 5: Standard Title (मानकीकृत शीर्षक)**
   - Each kernel term is replaced by its standard isolate term as found in the CC Schedules.
   - *Example*: "Medicine , Lungs : Disease (Infection, Tuberculosis) : Therapeutics . India ' 1950s".

7. **Step 6: Facet Numbers (पक्ष क्रमांक)**
   - Each standard term is translated into its respective CC isolate number from the schedules.
   - *Example*: Medicine = \`L\`, Lungs = \`45\`, Tuberculosis = \`421\`, Therapeutics = \`6\`, India = \`44\`, 1950s = \`N5\`.

8. **Step 7: Synthesised Class Number (संश्लेषित वर्ग संख्या)**
   - The isolate numbers are joined together using the prescribed connecting symbols.
   - *Result*: \`L45:421:6.44'N5\`
    `
  },
  {
    id: 'common_isolates',
    title: 'Common Isolates: ACI & PCI',
    hindiTitle: 'सामान्य एकल (Common Isolates)',
    badge: 'Schedules',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    summary: 'Isolates that can be attached to virtually any host class without changing its fundamental nature: Anteriorising (ACI) and Posteriorising (PCI).',
    content: `
### Common Isolates (Part 1, Chap 2 & Part 2, Chap 2)
A Common Isolate is an isolate idea that can be attached to several host classes.

#### 1. Anteriorising Common Isolates (ACI) (अग्रगामी सामान्य एकल)
- **Special Quality**: Requires **NO connecting symbol** when attached to a host class.
- **Filing Order**: By ordinal value, lower case letters (\`a-z\`) precede capital letters (\`A-Z\`) and digits, so documents with ACI shelve *ahead* of the general books on that subject!
- **Types of ACI**:
  - **Applicable before Space**:
    - \`a\` : Bibliography (e.g. \`B a\` = Bibliography of Mathematics)
    - \`c\` : Concordance
    - \`d\` : Tables, formulas
    - \`k\` : Cyclopaedia / Dictionary (e.g. \`2 k\` = Encyclopaedia of Library Science)
    - \`m\` : Periodical / Journal (e.g. \`L m\` = Medical Journal)
    - \`p\` : Conference Proceedings (e.g. \`T p\` = Educational Conference)
    - \`v\` : History (e.g. \`B v\` = History of Mathematics)
    - \`w\` : Biography (e.g. \`C w\` = Biography of Physicists)
  - **Applicable after Space**:
    - \`s\` : Statistics
    - \`v\` : History in that specific territory (e.g. \`2.44'v\` = History of Libraries in India)
  - **Applicable after Time**:
    - \`r\` : Administrative report
    - \`t4\` : Survey report

#### 2. Posteriorising Common Isolates (PCI) (पश्चगामी सामान्य एकल)
- **Special Quality**: Must be preceded by appropriate connecting symbol (\`:\` for Energy, \`,\` for Personality).
- **Energy PCI**:
  - \`:f\` : Investigation / Research
  - \`:g\` : Criticism / Evaluation
  - \`:p\` : Conference deliberations
- **Personality PCI**:
  - \`,b\` : Profession
  - \`,d\` : Learned institution, society, academy
  - \`,e\` : Laboratory
  - \`,g\` : Committee / Commission
    `
  },
  {
    id: 'space_time',
    title: 'Space & Time Isolates',
    hindiTitle: 'स्थान और काल एकल (Space & Time)',
    badge: 'Geographic & Chrono',
    badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    summary: 'Rules and tables for geographic divisions (.) and chronological epochs (\') in CC 6th Edition.',
    content: `
### Space Isolates (Part 2, Chap 4)
Space isolates are preceded by the connecting symbol dot \`.\`.

- **Major Divisions**:
  - \`1\` : World / Global
  - \`4\` : Asia (\`41\` China, \`42\` Japan, \`44\` India, \`45\` Iran, \`46\` Arabia)
  - \`5\` : Europe (\`53\` France, \`55\` Germany, \`56\` Great Britain, \`58\` Russia)
  - \`6\` : Africa (\`61\` Egypt, \`63\` South Africa)
  - \`7\` : Americas (\`71\` Canada, \`73\` USA)
  - \`8\` : Australia & Oceania

- **Administrative Divisions of India (\`44\`)**:
  - \`441\` : Madras / Tamil Nadu
  - \`442\` : Kerala
  - \`443\` : Bombay / Maharashtra
  - \`444\` : Gujarat
  - \`445\` : Uttar Pradesh
  - \`446\` : Bengal
  - \`447\` : Bihar
  - \`448\` : Punjab
  - \`449\` : Delhi

---

### Time Isolates (Part 2, Chap 3)
Time isolates are preceded by the single inverted comma \`'\`.

- **Chronological Epoch Letters**:
  - \`B\` : 9999 to 1000 BC
  - \`C\` : 999 to 1 BC
  - \`D\` : 1 to 999 AD
  - \`E\` to \`L\` : Centuries from 1000 to 1799 AD
  - \`M\` : 1800 to 1899 AD (19th Century)
  - \`N\` : 1900 to 1999 AD (20th Century)
  - \`P\` : 2000 to 2099 AD (21st Century)

- **Decade & Year Notation**:
  - In CC, adding digits after the century letter represents specific decades and years:
    - \`N5\` = 1950s decade
    - \`N58\` = Year 1958
    - \`N60\` = Year 1960
    - \`P24\` = Year 2024
    - \`N60<-N50\` = 1950 to 1960 (Time range)
    `
  },
  {
    id: 'devices',
    title: 'Classification Devices in CC',
    hindiTitle: 'वर्गीकरण की युक्तियां (Devices)',
    badge: 'Formulas & Devices',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    summary: 'Ranganathan created ingenious devices to make the classification scheme fully freely faceted and hospitality-rich without bloating schedules.',
    content: `
### The 6 Vital Devices in Colon Classification
Dr. Ranganathan designed specific devices to generate isolate numbers automatically:

1. **Chronological Device (CD)**:
   - Uses the epoch/year of birth, inception, or publication to individualize an isolate.
   - *Example*: In Literature \`O\`, English dramatist Shakespeare born in 1564 gets \`J64\` (\`O111,2J64\`). Rabindranath Tagore born in 1861 gets \`M61\` (\`O157,1M61\`).

2. **Geographical Device (GD)**:
   - Uses the space isolate number of a country or region to individualize subjects.
   - *Example*: In History \`V\`, \`V44\` is History of India; \`V56\` is History of Great Britain.

3. **Subject Device (SD)**:
   - Uses the class number of another subject enclosed in round brackets \`( )\` to specify a facet.
   - *Example*: In Education \`T\`, teaching of Mathematics is \`T:3(B)\`. Medical Library is \`24(L)\`. Agriculture Library is \`24(J)\`.

4. **Alphabetical Device (AD)**:
   - Uses the first letter or letters of the international or common name of the entity.
   - *Example*: In Agriculture \`J\`, specific varieties or cultivars like Basmati Rice \`J381B\`.

5. **Mnemonic Device (MD)**:
   - Uses digits that possess semantic mnemonic associations throughout CC (e.g. digit \`1\` often stands for Unity, God, World; digit \`2\` stands for Anatomy, Structure, Constitution; digit \`3\` stands for Function, Physiology; digit \`4\` stands for Disease, Pathology, Fault).

6. **Superimposition Device (SID)**:
   - Connects two isolates in the same facet using a hyphen \`-\`.
   - *Example*: In Medicine, Dermatology of Children is \`L82-9C\`.
    `
  },
  {
    id: 'book_number',
    title: 'Ranganathan’s Book Number Formula',
    hindiTitle: 'ग्रंथ संख्या सूत्र (Book Number Formula)',
    badge: 'Call Number',
    badgeColor: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
    summary: 'Call Number = Class Number + Book Number + Collection Number. The complete 8-element formula for Book Numbers.',
    content: `
### Ranganathan's Book Number Formula (Part 1, Chap 03)
While the **Class Number** groups books on the same subject together, the **Book Number** individualizes books within the same class number.

\`\`\`
[L] [F] [Y] [A] . [V] - [S] ; [C] : [g]
\`\`\`

#### Facets of Book Number:
1. **[L] Language**:
   - Language of the book (taken from Linguistic Schedule). Omitted if in the favoured language of the library.
2. **[F] Form**:
   - Physical or literary form (e.g. \`p1\` lecture, \`f\` atlas, \`a6\` synopsis). Omitted if ordinary prose book.
3. **[Y] Year of Publication**:
   - Uses the Chronological Schedule (e.g. \`N60\` for 1960, \`P24\` for 2024).
4. **[A] Accession / Discriminator Number**:
   - If two books in the same class number are published in the same year, 1, 2, 3... is appended to [Y].
5. **.[V] Volume Number**:
   - For multi-volume sets (preceded by dot \`.\`), e.g. \`.1\`, \`.2\`.
6. **-[S] Supplement Number**:
   - For supplements to a volume (preceded by hyphen \`-\`), e.g. \`-1\`.
7. **;[C] Copy Number**:
   - For duplicate copies of the same book (preceded by semicolon \`;\`), e.g. \`;1\`, \`;2\`.
8. **:[g] Commentary Number**:
   - For commentaries or critical evaluations of the parent work (preceded by colon \`:\`).
    `
  },
  {
    id: 'canons',
    title: 'Canons & Principles of Facet Sequence',
    hindiTitle: 'पक्ष अनुक्रम के सिद्धांत (Facet Principles)',
    badge: 'Theory',
    badgeColor: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30',
    summary: 'The classic principles that dictate the exact sequence of facets in CC: Wall-Picture, Whole-Organ, Cow-Calf, and Actand-Action.',
    content: `
### Fundamental Principles for Facet Sequence
To determine which facet must precede another, Ranganathan formulated elegant, universal principles:

1. **Wall-Picture Principle (भित्ति-चित्र सिद्धांत)**:
   - "Just as a picture cannot exist without the wall on which it is drawn, the concept B cannot be conceived without concept A." Therefore, A must precede B.
   - *Example*: Disease cannot exist without the Organ. Therefore, Organ [P] precedes Disease [E]. Treatment cannot exist without Disease; therefore Disease precedes Treatment.

2. **Whole-Organ Principle (अंग-अंगी सिद्धांत)**:
   - The whole entity must be placed before its parts or organs.
   - *Example*: Human Body (\`L\`) comes before Digestive System (\`L2\`), which comes before Stomach (\`L24\`).

3. **Cow-Calf Principle (गो-वत्स सिद्धांत)**:
   - When a cow is sold, the calf naturally follows the cow. Similarly, if two concepts are inseparably linked and belong to the same cluster, they must be kept together in the same round.
   - *Example*: In Law (\`Z\`), the property and owner go together in determining jurisdiction.

4. **Actand-Action-Actor Principle (कर्म-क्रिया-कर्ता सिद्धांत)**:
   - Actand (the recipient of action) comes first, followed by Action (the verb/operation), followed by Actor (the person performing the action).
   - *Example*: In Education, the Pupil/Educand (Actand) precedes Teaching/Method (Action), which precedes Teacher (Actor).
    `
  },
  {
    id: 'classics',
    title: 'Classics & Sacred Books (Part 3)',
    hindiTitle: 'शास्त्र एवं क्लासिक्स अनुसूची (Part 3)',
    badge: 'Special Schedules',
    badgeColor: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    summary: 'Part 3 of Colon Classification contains specialized schedules for Indian Classics, Vedas, Upanishads, Darshanas, Puranas, and Epics.',
    content: `
### Classics & Sacred Scriptures Schedule (Part 3)
Colon Classification gives unrivaled depth to classical literature and ancient philosophical systems:

- **Indian Philosophy (\`R6\`)**:
  - \`R61\` : Nyaya (Gautama)
  - \`R62\` : Vaisheshika (Kanada)
  - \`R63\` : Sankhya (Kapila)
  - \`R64\` : Yoga (Patanjali)
  - \`R65\` : Purva Mimamsa (Jaimini)
  - \`R65,6\` : Advaita Vedanta (Shankaracharya)
  - \`R66\` : Vishishtadvaita Vedanta (Ramanujacharya)
  - \`R67\` : Dvaita Vedanta (Madhvacharya)

- **Hindu Sacred Books (\`Q1\` & \`Q2\`)**:
  - \`Q11\` : Rigveda
  - \`Q12\` : Yajurveda
  - \`Q13\` : Samaveda
  - \`Q14\` : Atharvaveda
  - \`Q121\` : Brahmanas
  - \`Q122\` : Aranyakas
  - \`Q123\` : Upanishads (e.g. Isha, Kena, Katha, Mundaka)
  - \`Q21\` : Bhagavad Gita (\`R65,6\` or \`Q24\`)
  - \`Q22\` : Ramayana (Valmiki)
  - \`Q23\` : Mahabharata (Vyasa)
  - \`Q24\` : Puranas (Vishnu Purana, Bhagavata Purana)

- **Buddhism & Jainism**:
  - \`Q31\` : Digambara Jain texts
  - \`Q32\` : Svetambara Jain Agamas
  - \`Q41\` : Buddhist Tripitaka (Vinaya, Sutta, Abhidhamma)
    `
  }
];

// Sample practical queries for one-click testing (Bilingual English & Hindi)
export const SAMPLE_QUERIES = [
  {
    title: 'महिलाओं की बीमारी का इलाज',
    expected: 'L9F:4:6',
    desc: 'Medicine: Female Body [P] + Disease [E] + Treatment [2E]'
  },
  {
    title: 'भारत में बच्चों की शिक्षा',
    expected: 'T1.44',
    desc: 'Education: Children [P] + India [S]'
  },
  {
    title: 'विश्वविद्यालय पुस्तकालय में पत्रिकाओं का सूचीकरण',
    expected: '234;46:51',
    desc: 'Library: University [P] + Periodicals [M] + Cataloguing [E]'
  },
  {
    title: '20वीं सदी में भारत में गेहूं के रोगों की रोकथाम',
    expected: "J382:4:6.44'N",
    desc: 'Agriculture: Wheat [P] + Disease [E] + Control [2E] + India [S] + 20th C [T]'
  },
  {
    title: 'भारतीय संविधान और कानून',
    expected: 'V44,2:2',
    desc: 'History/State: India [P] + Executive/Constitution [P2] + Problem [E]'
  },
  {
    title: 'शेक्सपियर के नाटक',
    expected: 'O111,2J64',
    desc: 'Literature: English [P] + Drama [P2] + Shakespeare [P3]'
  },
  {
    title: 'Treatment of tuberculosis of lungs in India in 1960',
    expected: "L45:421:6.44'N60",
    desc: 'Medicine: Organ (Lungs) + Disease (TB) + Treatment + Space (India) + Time (1960)'
  },
  {
    title: 'Teaching of mathematics in secondary schools in India',
    expected: 'T2:3(B).44',
    desc: 'Education: Secondary School [P] + Teaching Method [E] with Subject Device [2P] + India [S]'
  },
  {
    title: 'Classification of books in university libraries in Great Britain',
    expected: '234:55.56',
    desc: 'Library Science: University Library [P] + Classification [E] + Great Britain [S]'
  },
  {
    title: 'Foreign trade policy of India brought up to 1970',
    expected: "X:54.44'N70",
    desc: 'Economics: Foreign Trade [E] + India [S] + 1970 [T]'
  },
  {
    title: 'Diseases of rice crops in India',
    expected: 'J381:4.44',
    desc: 'Agriculture: Rice [P] + Disease [E] + India [S]'
  },
  {
    title: 'History of mathematics in Great Britain',
    expected: 'B.56\'v',
    desc: 'Mathematics: Great Britain [S] + History ACI [v]'
  }
];
