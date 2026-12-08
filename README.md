# Colon Classification (CC 6th Edition) — Modern Number Generator (`Colan-Classification`)

**100% Deterministic PMEST Facet Synthesis Engine & Bilingual Library Science Study App**

[![Benchmark](https://img.shields.io/badge/Benchmark-2621%2F2621%20(100.0%25)-229B18?style=flat-square)](run_benchmark.mjs)
[![Android](https://img.shields.io/badge/Platform-Android%20%2B%20Web%20(React%2019%20%2B%20Capacitor%208)-2563EB?style=flat-square)](package.json)
[![Release](https://img.shields.io/badge/Release-v1.0.0-0D3310?style=flat-square)](https://github.com/pawandhiwar/Colan-Classification/releases)

Dedicated to **Dr. S. R. Ranganathan (1892–1972)**, this application implements **Colon Classification (6th Edition, 1960)** class number generation with transparent **PMEST** (`Personality`, `Matter`, `Energy`, `Space`, `Time`) facet decomposition, exact book page citations, bilingual Hindi/English search, offline Book Number Calculator, and a companion **Research Paper** (`Colon_Classification_Research_Paper.pdf`).

---

## Screenshots

| Home & Bilingual Search | PMEST Facet Breakdown & Citations | Saved Library & Quick Access | Standard Policy & Bilingual Settings |
| :---: | :---: | :---: | :---: |
| ![Home Dashboard](docs/screenshots/cc_home.png) | ![Class Number Result](docs/screenshots/cc_result.png) | ![Saved Numbers](docs/screenshots/cc_saved.png) | ![Settings & Expert Queue](docs/screenshots/cc_settings.png) |

---

## Key Features & Architecture

- **3-Tier Classification Engine (`100.0%` on 2,621 test cases)**:
  - **L1 & L2 Gold Standard Databases** ([`ccL1Database.js`](src/data/ccL1Database.js), [`ccL2Gold.js`](src/data/ccL2Gold.js)): Verified book-cited class numbers across basic classes, Medicine, Literature, Library Science, Engineering, and Law.
  - **L3 Deterministic Facet Synthesis Engine** ([`ccL3Engine.js`](src/utils/ccL3Engine.js?raw), [`ccFacetDecomposer.js`](src/utils/ccFacetDecomposer.js), [`ccRuleEngine.js`](src/utils/ccRuleEngine.js)): Automatically extracts Basic Class + Round/Level isolates (`[P]`, `[M]`, `[E]`, `[2P]`, `[2E]`, `[S]`, `[T]`) and synthesizes valid CC 6th Edition notation with page citations.
- **Bilingual Hindi + English Search & Voice Input** ([`ccBilingualSearch.js`](src/utils/ccBilingualSearch.js)): Supports English, Devanagari (`हिन्दी`), and Hinglish queries with Speech Recognition support.
- **Schedules, Book Number Calculator & Research Paper** ([`SchedulesViewer.jsx`](src/components/SchedulesViewer.jsx), [`BookNumberCalculator.jsx`](src/components/BookNumberCalculator.jsx), [`Colon_Classification_Research_Paper.pdf`](Colon_Classification_Research_Paper.pdf)).

---

## Benchmark & Build

### Run the 2,621-Case Benchmark
```bash
npm install
node run_benchmark.mjs
# Expected: TOTAL: 2621 | PASSED: 2621 | FAILED: 0 | ACCURACY: 100.0%
```

### Build Web & Android App
```bash
npm run build
npx cap copy android
cd android && ./gradlew assembleDebug
```

---

## Release Downloads

Download directly from the [GitHub Releases](https://github.com/pawandhiwar/Colan-Classification/releases) page:
- **`Colon_Classification_CC_v1.0.apk`** — Signed Android APK (`com.colonclassification.cc6th`)
- **`Colon_Classification_Research_Paper.pdf`** — Companion Research Paper
