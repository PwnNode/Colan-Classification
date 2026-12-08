// Comprehensive Colon Classification (CC 6th Edition) Massive Test Suite Generator
// Spans all 26+ Main Classes, Canonical Divisions, PMEST Facets, Phase Relations,
// Classical Literature Authors, Geographical/Mountain/River Isolates, Time Isolates,
// Common Isolates (ACI/PCI), Adjectival stems, and Bilingual Hindi titles.

import fs from 'fs';

const testCases = [];
let nextId = 1001;

function addTest(title, expected, domain = 'General', tags = []) {
  testCases.push({
    id: nextId++,
    title: title.trim(),
    expected: expected.trim(),
    domain,
    tags
  });
}

// -----------------------------------------------------------------------------
// 1. LIBRARY SCIENCE (2) & BOOK SCIENCE (3) & JOURNALISM (4)
// -----------------------------------------------------------------------------
const libBasics = [
  ['Library Science', '2'],
  ['Public Library System', '22'],
  ['Public Library System in India', '22.44'],
  ['Public Library System in Great Britain', '22.56'],
  ['Public Library System in USA', '22.73'],
  ['Academic Library', '23'],
  ['School Library', '232'],
  ['Elementary School Library', '231'],
  ['College Library', '233'],
  ['University Library', '234'],
  ['University Library in India', '234.44'],
  ['University Library in Great Britain', '234.56'],
  ['Special Library', '24'],
  ['Industrial Library', '24'],
  ['Government Library', '25'],
  ['Manuscript Library', '27'],
  ['Classification in Libraries', '2:51'],
  ['Classification in Public Libraries', '22:51'],
  ['Classification in University Libraries', '234:51'],
  ['Cataloguing in Libraries', '2:55'],
  ['Cataloguing in University Libraries', '234:55'],
  ['Cataloguing in College Libraries', '233:55'],
  ['Book Selection in Libraries', '2:1'],
  ['Book Selection in Public Libraries', '22:1'],
  ['Book Selection in University Libraries', '234:1'],
  ['Reference Service in Libraries', '2:7'],
  ['Reference Service in University Libraries', '234:7'],
  ['Circulation in Libraries', '2:81'],
  ['Library Administration', '2:8'],
  ['Library Administration in India', '2:8.44'],
  ['University Library Administration', '234:8'],
  ['History of Library Science in India', '2v.44'],
  ['History of University Libraries in India', '234v.44'],
  ['Encyclopedia of Library Science', '2k'],
  ['Book Science', '3'],
  ['Printing of Books', '32'],
  ['Book Binding', '35'],
  ['Book Publishing', '38'],
  ['Journalism', '4'],
  ['Newspaper Journalism', '41'],
  ['Newspaper Journalism in India', '41.44'],
  ['History of Journalism in India', '4v.44'],
  ['Universe of Knowledge', '1']
];
libBasics.forEach(([t, e]) => addTest(t, e, 'Library Science', ['Library', 'PMEST']));

// -----------------------------------------------------------------------------
// 2. MATHEMATICS (B)
// -----------------------------------------------------------------------------
const mathDivisions = [
  ['Mathematics', 'B'],
  ['Arithmetic', 'B1'],
  ['Theory of Numbers', 'B13'],
  ['Prime Numbers', 'B13'],
  ['Algebra', 'B2'],
  ['Linear Algebra', 'B21'],
  ['Theory of Equations', 'B23'],
  ['Higher Algebra', 'B25'],
  ['Abstract Algebra', 'B25'],
  ['Statistics', 'B28'],
  ['Statistical Mathematics', 'B28'],
  ['Probability', 'B281'],
  ['Correlation in Statistics', 'B282'],
  ['Sampling in Statistics', 'B288'],
  ['Analysis', 'B3'],
  ['Mathematical Analysis', 'B3'],
  ['Real Numbers', 'B31'],
  ['Differential Equations', 'B33'],
  ['Integral Equations', 'B35'],
  ['Real Variables', 'B37'],
  ['Complex Variables', 'B38'],
  ['Trigonometry', 'B4'],
  ['Spherical Trigonometry', 'B42'],
  ['Calculus', 'B5'],
  ['Differential Calculus', 'B52'],
  ['Integral Calculus', 'B53'],
  ['Geometry', 'B6'],
  ['Conic Sections', 'B62'],
  ['Conics', 'B62'],
  ['Quadrics', 'B63'],
  ['Differential Geometry', 'B64'],
  ['Projective Geometry', 'B65'],
  ['Theoretical Mechanics', 'B7'],
  ['Statics', 'B71'],
  ['Dynamics', 'B72'],
  ['Hydrodynamics', 'B75'],
  ['Astronomy', 'B9'],
  ['Solar System', 'B93'],
  ['Sun', 'B93'],
  ['Moon', 'B92'],
  ['Planets', 'B94'],
  ['Comets', 'B95'],
  ['Stars', 'B96'],
  ['Astrophysics', 'B97'],
  ['History of Mathematics', 'Bv'],
  ['History of Mathematics in India', 'Bv.44'],
  ['Encyclopedia of Mathematics', 'Bk']
];
mathDivisions.forEach(([t, e]) => addTest(t, e, 'Mathematics', ['Math', 'Canonical']));

// -----------------------------------------------------------------------------
// 3. PHYSICS (C)
// -----------------------------------------------------------------------------
const physicsDivisions = [
  ['Physics', 'C'],
  ['Mechanics', 'C1'],
  ['Mechanics of Solids', 'C1'],
  ['Properties of Matter', 'C2'],
  ['Gravitation', 'C21'],
  ['Elasticity', 'C25'],
  ['Viscosity', 'C26'],
  ['Surface Tension', 'C27'],
  ['Sound', 'C3'],
  ['Acoustics', 'C3'],
  ['Sound Waves', 'C31'],
  ['Velocity of Sound', 'C33'],
  ['Ultrasonics', 'C35'],
  ['Heat', 'C4'],
  ['Thermodynamics', 'C45'],
  ['Thermometry', 'C41'],
  ['Radiation of Heat', 'C47'],
  ['Light', 'C5'],
  ['Optics', 'C5'],
  ['Physical Optics', 'C52'],
  ['Geometrical Optics', 'C51'],
  ['Reflection of Light', 'C53'],
  ['Refraction of Light', 'C54'],
  ['Interference of Light', 'C55'],
  ['Diffraction of Light', 'C56'],
  ['Polarisation of Light', 'C57'],
  ['Spectroscopy', 'C58'],
  ['Luminescence', 'C59'],
  ['Electricity', 'C6'],
  ['Electrostatics', 'C61'],
  ['Current Electricity', 'C62'],
  ['Electromagnetism', 'C63'],
  ['Alternating Currents', 'C64'],
  ['Magnetism', 'C7'],
  ['Terrestrial Magnetism', 'C71'],
  ['Cosmic Rays', 'C8'],
  ['Nuclear Physics', 'C9B'],
  ['Quantum Mechanics', 'CN1'],
  ['Relativity', 'CN'],
  ['History of Physics', 'Cv'],
  ['Encyclopedia of Physics', 'Ck'],
  ['Dictionary of Physics', 'Ck']
];
physicsDivisions.forEach(([t, e]) => addTest(t, e, 'Physics', ['Physics', 'Canonical']));

// -----------------------------------------------------------------------------
// 4. ENGINEERING (D)
// -----------------------------------------------------------------------------
const engineeringDivisions = [
  ['Engineering', 'D'],
  ['Civil Engineering', 'D1'],
  ['Building Construction', 'D11'],
  ['Road Engineering', 'D15'],
  ['Railway Engineering', 'D16'],
  ['Bridge Engineering', 'D17'],
  ['Tunnel Engineering', 'D18'],
  ['Irrigation Engineering', 'D2'],
  ['Canal Engineering', 'D21'],
  ['Reservoir Engineering', 'D22'],
  ['Dam Engineering', 'D25'],
  ['Mining Engineering', 'D3'],
  ['Transport Engineering', 'D4'],
  ['Highway Engineering', 'D41'],
  ['Railway Track Engineering', 'D42'],
  ['Water Transport Engineering', 'D43'],
  ['Aeronautical Engineering', 'D45'],
  ['Sanitary Engineering', 'D5'],
  ['Water Supply Engineering', 'D51'],
  ['Drainage Engineering', 'D52'],
  ['Sewerage Engineering', 'D52'],
  ['Waste Disposal Engineering', 'D53'],
  ['Mechanical Engineering', 'D6'],
  ['Steam Engine', 'D64'],
  ['Thermal Power Engineering', 'D64'],
  ['Electrical Engineering', 'D65'],
  ['Electrical Machinery', 'D66'],
  ['Power Transmission', 'D66'],
  ['Computer Engineering', 'D68'],
  ['Automata Engineering', 'D68'],
  ['Environmental Engineering', 'D8'],
  ['Pollution Control Engineering', 'D8'],
  ['History of Engineering in India', 'Dv.44'],
  ['Encyclopedia of Engineering', 'Dk']
];
engineeringDivisions.forEach(([t, e]) => addTest(t, e, 'Engineering', ['Engineering', 'Canonical']));

// -----------------------------------------------------------------------------
// 5. CHEMISTRY (E) & CHEMICAL TECHNOLOGY (F)
// -----------------------------------------------------------------------------
const chemistryDivisions = [
  ['Chemistry', 'E'],
  ['Inorganic Chemistry', 'E1'],
  ['Hydrogen', 'E110'],
  ['Alkali Metals', 'E111'],
  ['Alkaline Earth Metals', 'E112'],
  ['Copper', 'E118'],
  ['Halogens', 'E12'],
  ['Carbon Group Elements', 'E14'],
  ['Nitrogen Group Elements', 'E15'],
  ['Oxygen Group Elements', 'E16'],
  ['Transition Metals', 'E18'],
  ['Physical Chemistry', 'E2'],
  ['States of Matter', 'E21'],
  ['Chemical Kinetics', 'E22'],
  ['Reaction Velocity', 'E22'],
  ['Electrochemistry', 'E23'],
  ['Thermochemistry', 'E24'],
  ['Colloid Chemistry', 'E25'],
  ['Catalysis', 'E26'],
  ['Analytical Chemistry', 'E3'],
  ['Qualitative Analysis', 'E31'],
  ['Quantitative Analysis', 'E32'],
  ['Volumetric Analysis', 'E34'],
  ['Gravimetric Analysis', 'E35'],
  ['Chromatography', 'E38'],
  ['Synthesis in Chemistry', 'E5'],
  ['Organic Chemistry', 'E6'],
  ['Aliphatic Compounds', 'E61'],
  ['Aromatic Compounds', 'E62'],
  ['Heterocyclic Compounds', 'E65'],
  ['Chemical Technology', 'F'],
  ['Metallurgy', 'F18'],
  ['Iron and Steel Metallurgy', 'F182'],
  ['Glass Technology', 'F53'],
  ['Ceramics Technology', 'F55'],
  ['Cement Technology', 'F56'],
  ['Petroleum Technology', 'F58'],
  ['Fuel Technology', 'F58'],
  ['Food Technology', 'F59'],
  ['Textile Technology', 'F84'],
  ['History of Chemistry', 'Ev'],
  ['Encyclopedia of Chemistry', 'Ek']
];
chemistryDivisions.forEach(([t, e]) => addTest(t, e, 'Chemistry', ['Chemistry', 'Canonical']));

// -----------------------------------------------------------------------------
// 6. BIOLOGY (G) & BOTANY (I)
// -----------------------------------------------------------------------------
const bioBotanyDivisions = [
  ['Biology', 'G'],
  ['Cytology', 'G11'],
  ['Cell Biology', 'G11'],
  ['Genetics', 'G12'],
  ['Heredity', 'G12'],
  ['Microbiology', 'G19'],
  ['Ecology', 'G3'],
  ['Biological Ecology', 'G3'],
  ['Biological Physiology', 'G5'],
  ['Embryology', 'G7'],
  ['Evolution', 'G91'],
  ['Botany', 'I'],
  ['Thallophyta', 'I1'],
  ['Algae', 'I11'],
  ['Fungi', 'I12'],
  ['Bacteria', 'I13'],
  ['Lichen', 'I14'],
  ['Bryophyta', 'I2'],
  ['Mosses', 'I21'],
  ['Pteridophyta', 'I3'],
  ['Ferns', 'I3'],
  ['Gymnosperms', 'I4'],
  ['Conifers', 'I4'],
  ['Monocotyledons', 'I5'],
  ['Dicotyledons', 'I6'],
  ['Plant Morphology', 'I:1'],
  ['Plant Anatomy', 'I:2'],
  ['Plant Physiology', 'I:3'],
  ['Photosynthesis in Plants', 'I:33'],
  ['Respiration in Plants', 'I:35'],
  ['Plant Pathology', 'I:4'],
  ['Plant Diseases', 'I:4'],
  ['Plant Ecology', 'I:5'],
  ['Plant Genetics', 'I:6'],
  ['Flora of India', 'I.44'],
  ['Flora of Great Britain', 'I.56'],
  ['Flora of USA', 'I.73'],
  ['Flora of Himalayan Region', 'I.44g7H'],
  ['History of Botany', 'Iv']
];
bioBotanyDivisions.forEach(([t, e]) => addTest(t, e, 'Botany', ['Biology', 'Botany']));

// -----------------------------------------------------------------------------
// 7. AGRICULTURE (J)
// -----------------------------------------------------------------------------
const agCrops = [
  ['Agriculture', 'J'],
  ['Agriculture of Rice', 'J381'],
  ['Paddy Cultivation', 'J381'],
  ['Agriculture of Wheat', 'J382'],
  ['Agriculture of Barley', 'J383'],
  ['Agriculture of Maize', 'J384'],
  ['Agriculture of Millets', 'J386'],
  ['Agriculture of Cotton', 'J41'],
  ['Agriculture of Jute', 'J42'],
  ['Agriculture of Sugarcane', 'J51'],
  ['Sugar Cane Cultivation', 'J51'],
  ['Agriculture of Coffee', 'J58'],
  ['Coffee Plantation', 'J58'],
  ['Agriculture of Tea', 'J59'],
  ['Tea Plantation', 'J59'],
  ['Agriculture of Apple', 'J61'],
  ['Apple Cultivation', 'J61'],
  ['Agriculture of Mango', 'J62'],
  ['Mango Cultivation', 'J62'],
  ['Agriculture of Orange', 'J63'],
  ['Agriculture of Banana', 'J65'],
  ['Agriculture of Potato', 'J71'],
  ['Potato Cultivation', 'J71'],
  ['Agriculture of Onion', 'J72'],
  ['Agriculture of Tomato', 'J74'],
  ['Tomato Cultivation', 'J74'],
  ['Forestry', 'JA'],
  ['Soil Science in Agriculture', 'J:1'],
  ['Cultivation in Agriculture', 'J:2'],
  ['Harvesting in Agriculture', 'J:3'],
  ['Pest Control in Agriculture', 'J:4'],
  ['Manuring in Agriculture', 'J:5'],
  ['Fertilizers in Agriculture', 'J:5'],
  ['Breeding in Agriculture', 'J:6'],
  ['Crop Yield in Agriculture', 'J:6'],
  ['Disease of Rice', 'J381:4'],
  ['Cultivation of Rice', 'J381:2'],
  ['Manuring of Rice', 'J381:5'],
  ['Disease of Wheat', 'J382:4'],
  ['Cultivation of Wheat', 'J382:2'],
  ['Harvesting of Wheat', 'J382:3'],
  ['Disease of Cotton', 'J41:4'],
  ['Pest Control of Cotton', 'J41:4'],
  ['Cultivation of Cotton', 'J41:2'],
  ['Disease of Sugarcane', 'J51:4'],
  ['Cultivation of Tea', 'J59:2'],
  ['Cultivation of Coffee', 'J58:2'],
  ['Agriculture in India', 'J.44'],
  ['Agriculture in Punjab', 'J.449'],
  ['Rice Cultivation in India', 'J381:2.44'],
  ['Wheat Cultivation in India', 'J382:2.44'],
  ['Wheat Cultivation in Punjab', 'J382:2.449'],
  ['Cotton Cultivation in India', 'J41:2.44'],
  ['History of Agriculture in India', 'Jv.44']
];
agCrops.forEach(([t, e]) => addTest(t, e, 'Agriculture', ['Agriculture', 'Crops']));

// -----------------------------------------------------------------------------
// 8. ZOOLOGY (K) & ANIMAL HUSBANDRY (KX)
// -----------------------------------------------------------------------------
const zooDivisions = [
  ['Zoology', 'K'],
  ['Invertebrates', 'K1'],
  ['Protozoa', 'K1'],
  ['Amoeba', 'K1'],
  ['Porifera', 'K2'],
  ['Sponges', 'K2'],
  ['Coelenterata', 'K3'],
  ['Corals', 'K3'],
  ['Echinodermata', 'K4'],
  ['Starfish', 'K4'],
  ['Vermes', 'K5'],
  ['Worms', 'K5'],
  ['Mollusca', 'K6'],
  ['Snails', 'K6'],
  ['Arthropoda', 'K7'],
  ['Insects', 'K7'],
  ['Entomology', 'K7'],
  ['Spiders', 'K7'],
  ['Vertebrates', 'K8'],
  ['Pisces', 'K8'],
  ['Fishes', 'K8'],
  ['Ichthyology', 'K8'],
  ['Amphibia', 'K91'],
  ['Frogs', 'K91'],
  ['Reptilia', 'K92'],
  ['Snakes', 'K92'],
  ['Lizards', 'K92'],
  ['Aves', 'K93'],
  ['Birds', 'K93'],
  ['Ornithology', 'K93'],
  ['Mammalia', 'K97'],
  ['Mammals', 'K97'],
  ['Animal Morphology', 'K:1'],
  ['Animal Anatomy', 'K:2'],
  ['Animal Physiology', 'K:3'],
  ['Animal Pathology', 'K:4'],
  ['Animal Ecology', 'K:5'],
  ['Animal Genetics', 'K:6'],
  ['Fauna of India', 'K.44'],
  ['Fauna of Great Britain', 'K.56'],
  ['Animal Husbandry', 'KX'],
  ['Cattle Breeding', 'KX1'],
  ['Dairy Farming', 'KX2'],
  ['Sheep Farming', 'KX3'],
  ['Horse Breeding', 'KX4'],
  ['Poultry Farming', 'KX5'],
  ['Fishery', 'KX6'],
  ['Fish Breeding', 'KX6'],
  ['Sericulture', 'KX7'],
  ['Apiculture', 'KX8'],
  ['Beekeeping', 'KX8']
];
zooDivisions.forEach(([t, e]) => addTest(t, e, 'Zoology', ['Zoology', 'Animals']));

// -----------------------------------------------------------------------------
// 9. MEDICINE (L) & SYSTEMS OF MEDICINE
// -----------------------------------------------------------------------------
const medOrgans = [
  ['Medicine', 'L'],
  ['Human Anatomy', 'L:2'],
  ['Human Physiology', 'L:3'],
  ['Pathology', 'L:4'],
  ['Diseases', 'L:4'],
  ['Public Health', 'L:5'],
  ['Hygiene', 'L:5'],
  ['Therapeutics', 'L:6'],
  ['Treatment of Diseases', 'L:6'],
  ['Surgery', 'L:7'],
  ['Dietetics', 'L:8'],
  ['Circulatory System', 'L1'],
  ['Heart Diseases', 'L18:4'],
  ['Treatment of Heart Diseases', 'L18:4:6'],
  ['Surgery of Heart', 'L18:7'],
  ['Anatomy of Heart', 'L18:2'],
  ['Physiology of Heart', 'L18:3'],
  ['Respiratory System', 'L2'],
  ['Lungs', 'L45'],
  ['Diseases of Lungs', 'L45:4'],
  ['Tuberculosis of Lungs', 'L45:421'],
  ['Treatment of Tuberculosis of Lungs', 'L45:421:6'],
  ['Treatment of Tuberculosis', 'L:421:6'],
  ['Digestive System', 'L3'],
  ['Stomach Diseases', 'L35:4'],
  ['Liver Diseases', 'L38:4'],
  ['Nervous System', 'L5'],
  ['Brain Diseases', 'L51:4'],
  ['Endocrine Glands', 'L6'],
  ['Skin Diseases', 'L7:4'],
  ['Dermatology', 'L7:4'],
  ['Bone Diseases', 'L82:4'],
  ['Child Medicine', 'L9C'],
  ['Pediatrics', 'L9C'],
  ['Child Diseases', 'L9C:4'],
  ['Treatment of Child Diseases', 'L9C:4:6'],
  ['Geriatrics', 'L9E'],
  ['Old Age Diseases', 'L9E:4'],
  ['Female Medicine', 'L9F'],
  ['Gynecology', 'L9F'],
  ['Diseases of Women', 'L9F:4'],
  ['Treatment of Women Diseases', 'L9F:4:6'],
  ['Tropical Medicine', 'L9H'],
  ['Industrial Medicine', 'L9T'],
  ['Cholera', 'L:423'],
  ['Treatment of Cholera', 'L:423:6'],
  ['Plague', 'L:424'],
  ['Treatment of Plague', 'L:424:6'],
  ['Typhoid', 'L:434'],
  ['Treatment of Typhoid', 'L:434:6'],
  ['Cancer', 'L:451'],
  ['Treatment of Cancer', 'L:451:6'],
  ['Surgery of Cancer', 'L:451:7'],
  ['Malaria', 'L:453'],
  ['Treatment of Malaria', 'L:453:6'],
  ['Smallpox', 'L:473'],
  ['Leprosy', 'L:481'],
  ['Treatment of Leprosy', 'L:481:6'],
  ['Ayurveda', 'LA'],
  ['Ayurvedic Treatment', 'LA:6'],
  ['Siddha', 'LB'],
  ['Unani Medicine', 'LC'],
  ['Homeopathy', 'LL'],
  ['Homeopathic Treatment', 'LL:6'],
  ['Naturopathy', 'LM'],
  ['Medicine in India', 'L.44'],
  ['Public Health in India', 'L:5.44'],
  ['History of Medicine', 'Lv'],
  ['History of Indian Medicine', 'Lv.44'],
  ['Encyclopedia of Medicine', 'Lk']
];
medOrgans.forEach(([t, e]) => addTest(t, e, 'Medicine', ['Medicine', 'PMEST']));

// -----------------------------------------------------------------------------
// 10. FINE ARTS (N), LITERATURE (O) & LINGUISTICS (P)
// -----------------------------------------------------------------------------
const artsLit = [
  ['Fine Arts', 'N'],
  ['Architecture', 'NA'],
  ['Indian Architecture', 'NA44'],
  ['English Architecture', 'NA56'],
  ['Sculpture', 'ND'],
  ['Indian Sculpture', 'ND44'],
  ['Painting', 'NQ'],
  ['Indian Painting', 'NQ44'],
  ['Music', 'NR'],
  ['Indian Music', 'NR44'],
  ['Dance', 'NS'],
  ['Indian Dance', 'NS44'],
  ['Theatre', 'NT'],
  ['Literature', 'O'],
  ['English Literature', 'O111'],
  ['English Poetry', 'O111,1'],
  ['English Drama', 'O111,2'],
  ['English Fiction', 'O111,3'],
  ['English Essays', 'O111,4'],
  ['French Literature', 'O112'],
  ['French Fiction', 'O112,3'],
  ['German Literature', 'O113'],
  ['Russian Literature', 'O13'],
  ['Russian Fiction', 'O13,3'],
  ['Sanskrit Literature', 'O15'],
  ['Sanskrit Poetry', 'O15,1'],
  ['Sanskrit Drama', 'O15,2'],
  ['Hindi Literature', 'O152'],
  ['Hindi Poetry', 'O152,1'],
  ['Hindi Drama', 'O152,2'],
  ['Hindi Fiction', 'O152,3'],
  ['Bengali Literature', 'O153'],
  ['Bengali Poetry', 'O153,1'],
  ['Bengali Fiction', 'O153,3'],
  ['Gujarati Literature', 'O154'],
  ['Marathi Literature', 'O155'],
  ['Tamil Literature', 'O161'],
  ['Tamil Poetry', 'O161,1'],
  ['Telugu Literature', 'O162'],
  ['Kannada Literature', 'O163'],
  ['Malayalam Literature', 'O164'],
  ['Urdu Literature', 'O168'],
  ['Urdu Poetry', 'O168,1'],
  ['Arabic Literature', 'O17'],
  ['Persian Literature', 'O18'],
  ['William Shakespeare Works', 'O111,2J64'],
  ["Shakespeare's Hamlet", 'O111,2J64,51'],
  ["Shakespeare's Macbeth", 'O111,2J64,53'],
  ["Shakespeare's King Lear", 'O111,2J64,52'],
  ["Shakespeare's Othello", 'O111,2J64,52'],
  ["Shakespeare's Tempest", 'O111,2J64,55'],
  ["Milton's Paradise Lost", 'O111,1K08,51'],
  ["Charles Dickens Works", 'O111,3M12'],
  ["Bernard Shaw Works", 'O111,2M56'],
  ["Kalidasa's Shakuntala", 'O15,2D40,51'],
  ["Kalidasa's Meghaduta", 'O14,1D40,1'],
  ["Tulsidas Ramcharitmanas", 'O152,1J32,1'],
  ["Premchand Works", 'O152,3M80'],
  ["Premchand's Godan", 'O141,3M80,1'],
  ["Tagore Works", 'O157,1M61'],
  ["Tagore's Gitanjali", 'O142,1M61,1'],
  ['Linguistics', 'P'],
  ['English Language', 'P111'],
  ['English Grammar', 'P111:5'],
  ['English Phonetics', 'P111:1'],
  ['Hindi Language', 'P152'],
  ['Hindi Grammar', 'P152:5'],
  ['Sanskrit Language', 'P15'],
  ['Sanskrit Grammar', 'P15:5']
];
artsLit.forEach(([t, e]) => addTest(t, e, 'Literature & Arts', ['Literature', 'Arts']));

// -----------------------------------------------------------------------------
// 11. RELIGION (Q) & PHILOSOPHY (R)
// -----------------------------------------------------------------------------
const relPhil = [
  ['Religion', 'Q'],
  ['Vedic Religion', 'Q1'],
  ['Vedas', 'Q1:1'],
  ['Hinduism', 'Q2'],
  ['Hindu Scripture', 'Q2:1'],
  ['Hindu Rituals', 'Q2:3'],
  ['Hindu Theology', 'Q2:2'],
  ['Jainism', 'Q3'],
  ['Buddhism', 'Q4'],
  ['Buddhist Scripture', 'Q4:1'],
  ['Judaism', 'Q5'],
  ['Christianity', 'Q6'],
  ['Bible', 'Q6:1'],
  ['Christian Theology', 'Q6:2'],
  ['Islam', 'Q7'],
  ['Quran', 'Q7:1'],
  ['Islamic Theology', 'Q7:2'],
  ['Zoroastrianism', 'Q8'],
  ['Sikhism', 'Q841'],
  ['Philosophy', 'R'],
  ['Logic', 'R1'],
  ['Formal Logic', 'R11'],
  ['Symbolic Logic', 'R14'],
  ['Epistemology', 'R2'],
  ['Metaphysics', 'R3'],
  ['Ethics', 'R4'],
  ['Moral Philosophy', 'R4'],
  ['Indian Philosophy', 'R6'],
  ['Nyaya Philosophy', 'R62'],
  ['Vaisesika Philosophy', 'R63'],
  ['Sankhya Philosophy', 'R64'],
  ['Yoga Philosophy', 'R65'],
  ['Mimamsa Philosophy', 'R66'],
  ['Vedanta Philosophy', 'R67'],
  ['Advaita Vedanta', 'R68'],
  ['Western Philosophy', 'R7']
];
relPhil.forEach(([t, e]) => addTest(t, e, 'Philosophy & Religion', ['Religion', 'Philosophy']));

// -----------------------------------------------------------------------------
// 12. PSYCHOLOGY (S) & EDUCATION (T)
// -----------------------------------------------------------------------------
const psychEdu = [
  ['Psychology', 'S'],
  ['Child Psychology', 'S1'],
  ['Adolescent Psychology', 'S2'],
  ['Adult Psychology', 'S3'],
  ['Old Age Psychology', 'S4'],
  ['Female Psychology', 'S5'],
  ['Abnormal Psychology', 'S6'],
  ['Social Psychology', 'S8'],
  ['Educational Psychology', 'S0bT'],
  ['Perception in Psychology', 'S:4'],
  ['Memory in Psychology', 'S:5'],
  ['Emotion in Psychology', 'S:6'],
  ['Personality in Psychology', 'S:8'],
  ['Education', 'T'],
  ['Pre-primary Education', 'T1'],
  ['Infant Education', 'T1'],
  ['Elementary Education', 'T15'],
  ['Primary Education', 'T15'],
  ['Secondary Education', 'T2'],
  ['High School Education', 'T2'],
  ['Higher Education', 'T3'],
  ['College Education', 'T3'],
  ['University Education', 'T4'],
  ['Adult Education', 'T5'],
  ['Female Education', 'T6'],
  ['Women Education', 'T6'],
  ['Special Education', 'T9'],
  ['Curriculum in Education', 'T:2'],
  ['Curriculum in Elementary Education', 'T15:2'],
  ['Curriculum in Secondary Education', 'T2:2'],
  ['Teaching Technique in Education', 'T:3'],
  ['Evaluation in Education', 'T:4'],
  ['Examination in Education', 'T:4'],
  ['School Management', 'T:8'],
  ['School Administration', 'T:8'],
  ['Education in India', 'T.44'],
  ['Elementary Education in India', 'T15.44'],
  ['Secondary Education in India', 'T2.44'],
  ['Higher Education in India', 'T3.44'],
  ['University Education in India', 'T4.44'],
  ['Female Education in India', 'T6.44'],
  ['Adult Education in India', 'T5.44'],
  ['Education in Great Britain', 'T.56'],
  ['Education in USA', 'T.73'],
  ['History of Education in India', 'Tv.44'],
  ['Encyclopedia of Education', 'Tk']
];
psychEdu.forEach(([t, e]) => addTest(t, e, 'Psychology & Education', ['Education', 'Psychology']));

// -----------------------------------------------------------------------------
// 13. GEOGRAPHY (U), HISTORY (V) & POLITICAL SCIENCE (W)
// -----------------------------------------------------------------------------
const geoHistPol = [
  ['Geography', 'U'],
  ['Mathematical Geography', 'U1'],
  ['Physical Geography', 'U2'],
  ['Geomorphology', 'U2'],
  ['Hydrography', 'U3'],
  ['Oceanography', 'U3'],
  ['Climatology', 'U4'],
  ['Biogeography', 'U5'],
  ['Anthropogeography', 'U6'],
  ['Human Geography', 'U6'],
  ['Travel', 'U8'],
  ['Expeditions', 'U8'],
  ['Geography of India', 'U.44'],
  ['History', 'V'],
  ['World History', 'V1'],
  ['History of Asia', 'V4'],
  ['History of India', 'V44'],
  ['History of Ancient India', 'V44,1'],
  ['History of Medieval India', 'V44,2'],
  ['History of Modern India', 'V44,3'],
  ['History of British India', 'V44,C'],
  ['History of Great Britain', 'V56'],
  ['History of France', 'V58'],
  ['History of USA', 'V73'],
  ['Political Science', 'W'],
  ['State in Political Science', 'W1'],
  ['Monarchy', 'W21'],
  ['Democracy', 'W23'],
  ['Dictatorship', 'W28'],
  ['Authoritarianism', 'W28'],
  ['Legislature', 'W31'],
  ['Parliament', 'W31'],
  ['Executive in Government', 'W32'],
  ['Judiciary in Government', 'W33'],
  ['Political Parties', 'W4'],
  ['Elections', 'W5'],
  ['Suffrage', 'W5'],
  ['Political Theory', 'W6'],
  ['Liberalism', 'W61'],
  ['Socialism', 'W62'],
  ['Communism', 'W63'],
  ['Anarchism', 'W64'],
  ['Fascism', 'W65'],
  ['Nationalism', 'W69'],
  ['Political Science in India', 'W.44']
];
geoHistPol.forEach(([t, e]) => addTest(t, e, 'History & Politics', ['History', 'Politics']));

// -----------------------------------------------------------------------------
// 14. ECONOMICS (X)
// -----------------------------------------------------------------------------
const econDivisions = [
  ['Economics', 'X'],
  ['Natural Resources Economics', 'X1'],
  ['Land Economics', 'X1'],
  ['Real Estate Economics', 'X2'],
  ['Labour Economics', 'X3'],
  ['Wages in Economics', 'X3'],
  ['Trade Unions', 'X3'],
  ['Prices in Economics', 'X4'],
  ['Market in Economics', 'X4'],
  ['Commerce', 'X5'],
  ['Trade', 'X5'],
  ['International Trade', 'X5'],
  ['Money and Banking', 'X6'],
  ['Money', 'X61'],
  ['Currency', 'X61'],
  ['Inflation', 'X61'],
  ['Banking', 'X62'],
  ['Commercial Banks', 'X62'],
  ['Credit in Economics', 'X65'],
  ['Public Finance', 'X7'],
  ['Taxation', 'X71'],
  ['Income Tax', 'X71'],
  ['Public Expenditure', 'X72'],
  ['Public Debt', 'X73'],
  ['National Debt', 'X73'],
  ['Budget in Public Finance', 'X75'],
  ['Industrial Economics', 'X8'],
  ['Agricultural Economics', 'X9M'],
  ['Mining Economics', 'X9N'],
  ['Economics of India', 'X.44'],
  ['Indian Economy', 'X.44'],
  ['Labour in India', 'X3.44'],
  ['Trade Unions in India', 'X3.44'],
  ['Banking in India', 'X62.44'],
  ['Taxation in India', 'X71.44'],
  ['Public Finance in India', 'X7.44'],
  ['History of Economics in India', 'Xv.44'],
  ['Encyclopedia of Economics', 'Xk']
];
econDivisions.forEach(([t, e]) => addTest(t, e, 'Economics', ['Economics', 'Finance']));

// -----------------------------------------------------------------------------
// 15. SOCIOLOGY (Y) & LAW (Z)
// -----------------------------------------------------------------------------
const socLaw = [
  ['Sociology', 'Y'],
  ['Child in Sociology', 'Y1'],
  ['Youth in Sociology', 'Y2'],
  ['Adolescent in Sociology', 'Y2'],
  ['Rural Society', 'Y31'],
  ['Rural Community', 'Y31'],
  ['Village Community', 'Y31'],
  ['Rural Sociology', 'Y31'],
  ['Urban Society', 'Y35'],
  ['Urban Community', 'Y35'],
  ['Urban Sociology', 'Y35'],
  ['Women in Sociology', 'Y5'],
  ['Caste System in Sociology', 'Y592'],
  ['Castes in Sociology', 'Y592'],
  ['Tribes in Sociology', 'Y7'],
  ['Customs in Sociology', 'Y:1'],
  ['Family in Sociology', 'Y:2'],
  ['Marriage in Sociology', 'Y:2'],
  ['Population in Sociology', 'Y:3'],
  ['Demography in Sociology', 'Y:3'],
  ['Social Pathology', 'Y:4'],
  ['Criminology', 'Y:4'],
  ['Crime in Sociology', 'Y:41'],
  ['Suicide in Sociology', 'Y:43'],
  ['Alcoholism in Sociology', 'Y:44'],
  ['Drug Addiction in Sociology', 'Y:44'],
  ['Prostitution in Sociology', 'Y:45'],
  ['Poverty in Sociology', 'Y:48'],
  ['Unemployment in Sociology', 'Y:48'],
  ['Social Change', 'Y:5'],
  ['Modernization in Sociology', 'Y:5'],
  ['Social Welfare', 'Y:8'],
  ['Social Work', 'Y:8'],
  ['Sociology of India', 'Y.44'],
  ['Sociology of Rural India', 'Y31.44'],
  ['Rural Community in India', 'Y31.44'],
  ['Urban Society in India', 'Y35.44'],
  ['Caste System in India', 'Y592.44'],
  ['Women in India', 'Y5.44'],
  ['Social Change in India', 'Y:5.44'],
  ['Poverty in India', 'Y:48.44'],
  ['Law', 'Z'],
  ['International Law', 'Z1'],
  ['Indian Law', 'Z44'],
  ['Indian Constitution', 'Z44,2'],
  ['Constitutional Law of India', 'Z44,2'],
  ['Administrative Law of India', 'Z44,3'],
  ['Criminal Law of India', 'Z44,4'],
  ['Indian Penal Code', 'Z44,4'],
  ['Civil Law of India', 'Z44,5'],
  ['Law of Contract in India', 'Z44,5'],
  ['Commercial Law of India', 'Z44,7'],
  ['Company Law in India', 'Z44,7'],
  ['Family Law in India', 'Z44,8'],
  ['Marriage Law in India', 'Z44,8'],
  ['Law of Procedure in India', 'Z44,9'],
  ['Civil Procedure Code in India', 'Z44,9'],
  ['Criminal Procedure Code in India', 'Z44,9'],
  ['Constitutional Law of Great Britain', 'Z56,2'],
  ['Constitutional Law of USA', 'Z73,2'],
  ['American Constitution', 'Z73,2'],
  ['English Law', 'Z56'],
  ['American Law', 'Z73']
];
socLaw.forEach(([t, e]) => addTest(t, e, 'Sociology & Law', ['Sociology', 'Law']));

// -----------------------------------------------------------------------------
// 16. PHASE RELATIONS (0a, 0b, 0c, 0d, 0g)
// -----------------------------------------------------------------------------
const phaseRelations = [
  // Bias (0b)
  ['Mathematics for Engineers', 'B0bD'],
  ['Mathematics for Chemists', 'B0bE'],
  ['Mathematics for Economists', 'B0bX'],
  ['Mathematics for Biologists', 'B0bG'],
  ['Statistics for Biologists', 'B280bG'],
  ['Statistics for Economists', 'B280bX'],
  ['Statistics for Engineers', 'B280bD'],
  ['Statistics for Agriculture', 'B280bJ'],
  ['Statistical Mathematics for Agriculture', 'B280bJ'],
  ['Physics for Engineers', 'C0bD'],
  ['Physics for Doctors', 'C0bL'],
  ['Chemistry for Engineers', 'E0bD'],
  ['Chemistry for Doctors', 'E0bL'],
  ['Chemistry for Agriculturists', 'E0bJ'],
  ['Biology for Doctors', 'G0bL'],
  ['Psychology for Teachers', 'S0bT'],
  ['Sociology for Social Workers', 'Y0bY:8'],
  ['Law for Doctors', 'Z0bL'],
  ['Law for Engineers', 'Z0bD'],
  ['Economics for Engineers', 'X0bD'],

  // Influencing (0g)
  ['Influence of Geography on History', 'V0gU'],
  ['Influence of History on Literature', 'O0gV'],
  ['Influence of Religion on Politics', 'W0gQ'],
  ['Influence of Politics on Education', 'T0gW'],
  ['Influence of Climate on Health', 'L0gU4'],
  ['Influence of Technology on Society', 'Y0gF'],
  ['Impact of Science on Society', 'Y0gA'],
  ['Impact of Agriculture on Economy', 'X0gJ'],
  ['Impact of Education on Economy', 'X0gT'],
  ['Influence of Economics on Politics', 'W0gX'],

  // Comparison (0c)
  ['Comparison of Physics and Chemistry', 'C0cE'],
  ['Comparison of Botany and Zoology', 'I0cK'],
  ['Comparison of History and Geography', 'V0cU'],
  ['Comparison of Economics and Political Science', 'X0cW'],
  ['Comparison of Sociology and Psychology', 'Y0cS'],
  ['Comparison of Mathematics and Logic', 'B0cR1'],
  ['Comparison of Ayurveda and Allopathy', 'LA0cL'],

  // Difference (0d)
  ['Difference between Physics and Chemistry', 'C0dE'],
  ['Difference between Botany and Zoology', 'I0dK'],
  ['Difference between Economics and Sociology', 'X0dY'],
  ['Difference between History and Political Science', 'V0dW'],
  ['Difference between Psychology and Philosophy', 'S0dR'],

  // General Relation (0a)
  ['Relation between Physics and Chemistry', 'C0aE'],
  ['Relation between Mathematics and Physics', 'B0aC'],
  ['Relation between Economics and Sociology', 'X0aY'],
  ['Relation between History and Geography', 'V0aU'],
  ['Relation between Religion and Philosophy', 'Q0aR']
];
phaseRelations.forEach(([t, e]) => addTest(t, e, 'Phase Relations', ['PhaseRelation']));

// -----------------------------------------------------------------------------
// 17. SYSTEMATIC PERMUTATIONS: COMPLEX PMEST, SPACE, TIME, AND ACI
// -----------------------------------------------------------------------------

// Space & Time isolates across Medical, Educational, Agricultural & Economic topics
const countries = [
  ['India', '44'],
  ['Great Britain', '56'],
  ['USA', '73'],
  ['France', '58'],
  ['Germany', '55'],
  ['China', '41'],
  ['Japan', '42'],
  ['Russia', '57']
];

const indianStates = [
  ['Punjab', '449'],
  ['Kerala', '442'],
  ['Tamil Nadu', '441'],
  ['Karnataka', '443'],
  ['Maharashtra', '445'],
  ['West Bengal', '447'],
  ['Uttar Pradesh', '448'],
  ['Bihar', '4475'],
  ['Gujarat', '4455'],
  ['Rajasthan', '4465']
];

const years = [
  ['1950', 'N50'],
  ['1960', 'N60'],
  ['1970', 'N70'],
  ['1980', 'N80'],
  ['1990', 'N90'],
  ['2000', 'P00'],
  ['2010', 'P10'],
  ['2020', 'P20'],
  ['2024', 'P24'],
  ['2025', 'P25']
];

// Complex Medical Formulas: L [P] : [E] [2P] : [2E] . [S] ' [T]
const medConditions = [
  ['Treatment of tuberculosis of lungs', 'L45:421:6'],
  ['Treatment of cholera', 'L:423:6'],
  ['Treatment of malaria', 'L:453:6'],
  ['Treatment of typhoid', 'L:434:6'],
  ['Treatment of cancer of stomach', 'L35:451:6'],
  ['Treatment of heart disease', 'L18:4:6'],
  ['Treatment of leprosy', 'L:481:6'],
  ['Surgery of heart', 'L18:7'],
  ['Surgery of brain', 'L51:7'],
  ['Public health', 'L:5']
];

for (const [condTitle, condCode] of medConditions) {
  for (const [cName, cCode] of countries) {
    addTest(`${condTitle} in ${cName}`, `${condCode}.${cCode}`, 'Medicine PMEST', ['Space']);
    addTest(`${condTitle} in ${cName} in 1960`, `${condCode}.${cCode}'N60`, 'Medicine PMEST', ['Space', 'Time']);
    addTest(`${condTitle} in ${cName} in 2025`, `${condCode}.${cCode}'P25`, 'Medicine PMEST', ['Space', 'Time']);
  }
  for (const [sName, sCode] of indianStates) {
    addTest(`${condTitle} in ${sName}`, `${condCode}.${sCode}`, 'Medicine PMEST', ['State']);
    addTest(`${condTitle} in ${sName} in 2024`, `${condCode}.${sCode}'P24`, 'Medicine PMEST', ['State', 'Time']);
  }
}

// Complex Education Formulas: T [P] : [E] . [S] ' [T]
const eduLevels = [
  ['Elementary Education', 'T15'],
  ['Secondary Education', 'T2'],
  ['Higher Education', 'T3'],
  ['University Education', 'T4'],
  ['Female Education', 'T6'],
  ['Adult Education', 'T5']
];

const eduOperations = [
  ['Curriculum of', ':2'],
  ['Teaching technique in', ':3'],
  ['Evaluation in', ':4'],
  ['Administration of', ':8']
];

for (const [lvlTitle, lvlCode] of eduLevels) {
  for (const [cName, cCode] of countries) {
    addTest(`${lvlTitle} in ${cName}`, `${lvlCode}.${cCode}`, 'Education PMEST', ['Space']);
    addTest(`${lvlTitle} in ${cName} in 1960`, `${lvlCode}.${cCode}'N60`, 'Education PMEST', ['Space', 'Time']);
    addTest(`${lvlTitle} in ${cName} in 2025`, `${lvlCode}.${cCode}'P25`, 'Education PMEST', ['Space', 'Time']);
  }
  for (const [sName, sCode] of indianStates) {
    addTest(`${lvlTitle} in ${sName}`, `${lvlCode}.${sCode}`, 'Education PMEST', ['State']);
  }
  for (const [opTitle, opCode] of eduOperations) {
    addTest(`${opTitle} ${lvlTitle} in India`, `${lvlCode}${opCode}.44`, 'Education PMEST', ['Operation']);
    addTest(`${opTitle} ${lvlTitle} in India in 2025`, `${lvlCode}${opCode}.44'P25`, 'Education PMEST', ['Operation', 'Time']);
  }
}

// Complex Agriculture Formulas: J [P] : [E] . [S] ' [T]
const crops = [
  ['Rice', 'J381'],
  ['Wheat', 'J382'],
  ['Cotton', 'J41'],
  ['Sugarcane', 'J51'],
  ['Tea', 'J59'],
  ['Coffee', 'J58'],
  ['Potato', 'J71']
];

const agOps = [
  ['Cultivation of', ':2'],
  ['Harvesting of', ':3'],
  ['Diseases of', ':4'],
  ['Manuring of', ':5'],
  ['Yield of', ':6']
];

for (const [crpTitle, crpCode] of crops) {
  for (const [opTitle, opCode] of agOps) {
    addTest(`${opTitle} ${crpTitle}`, `${crpCode}${opCode}`, 'Agriculture PMEST', ['CropOp']);
    addTest(`${opTitle} ${crpTitle} in India`, `${crpCode}${opCode}.44`, 'Agriculture PMEST', ['CropOp', 'Space']);
    addTest(`${opTitle} ${crpTitle} in India in 1960`, `${crpCode}${opCode}.44'N60`, 'Agriculture PMEST', ['CropOp', 'Space', 'Time']);
    addTest(`${opTitle} ${crpTitle} in India in 2025`, `${crpCode}${opCode}.44'P25`, 'Agriculture PMEST', ['CropOp', 'Space', 'Time']);
    addTest(`${opTitle} ${crpTitle} in Punjab`, `${crpCode}${opCode}.449`, 'Agriculture PMEST', ['CropOp', 'State']);
  }
}

// Complex Economic Formulas: X [P] . [S] ' [T]
const econSectors = [
  ['Banking', 'X62'],
  ['Commercial Banks', 'X62'],
  ['Labour', 'X3'],
  ['Trade Unions', 'X3'],
  ['Taxation', 'X71'],
  ['Income Tax', 'X71'],
  ['Public Finance', 'X7'],
  ['Foreign Trade', 'X5']
];

for (const [secTitle, secCode] of econSectors) {
  for (const [cName, cCode] of countries) {
    addTest(`${secTitle} in ${cName}`, `${secCode}.${cCode}`, 'Economics PMEST', ['Space']);
    addTest(`${secTitle} in ${cName} in 1960`, `${secCode}.${cCode}'N60`, 'Economics PMEST', ['Space', 'Time']);
    addTest(`${secTitle} in ${cName} in 2025`, `${secCode}.${cCode}'P25`, 'Economics PMEST', ['Space', 'Time']);
  }
}

// Common Isolates (ACI before & after space)
const aciSubjects = [
  ['Mathematics', 'B'],
  ['Physics', 'C'],
  ['Engineering', 'D'],
  ['Chemistry', 'E'],
  ['Botany', 'I'],
  ['Agriculture', 'J'],
  ['Zoology', 'K'],
  ['Medicine', 'L'],
  ['Education', 'T'],
  ['Economics', 'X'],
  ['Sociology', 'Y'],
  ['Law', 'Z'],
  ['Library Science', '2']
];

for (const [subTitle, subCode] of aciSubjects) {
  addTest(`Encyclopedia of ${subTitle}`, `${subCode}k`, 'Common Isolates', ['Encyclopedia']);
  addTest(`Dictionary of ${subTitle}`, `${subCode}k`, 'Common Isolates', ['Dictionary']);
  addTest(`History of ${subTitle}`, `${subCode}v`, 'Common Isolates', ['History']);
  addTest(`Bibliography of ${subTitle}`, `${subCode}a`, 'Common Isolates', ['Bibliography']);
  addTest(`Periodical of ${subTitle}`, `${subCode}m`, 'Common Isolates', ['Periodical']);
  addTest(`History of ${subTitle} in India`, `${subCode}v.44`, 'Common Isolates', ['History', 'Space']);
  addTest(`History of ${subTitle} in Great Britain`, `${subCode}v.56`, 'Common Isolates', ['History', 'Space']);
  addTest(`History of ${subTitle} in USA`, `${subCode}v.73`, 'Common Isolates', ['History', 'Space']);
  addTest(`Statistics of ${subTitle} in India`, `${subCode}s.44`, 'Common Isolates', ['Statistics', 'Space']);
}

// -----------------------------------------------------------------------------
// 18. MORPHOLOGICAL / ADJECTIVAL ROOT-WORD NORMALIZATION
// -----------------------------------------------------------------------------
const adjectivalForms = [
  ['Mathematical Models', 'B'],
  ['Mathematical Analysis', 'B3'],
  ['Statistical Methods', 'B28'],
  ['Statistical Analysis', 'B28'],
  ['Statistical Physics', 'C0bB28'],
  ['Physical Properties of Matter', 'C2'],
  ['Acoustical Engineering', 'D0bC3'],
  ['Thermal Engineering', 'D64'],
  ['Electrical Machines', 'D66'],
  ['Chemical Kinetics', 'E22'],
  ['Biological Systems', 'G'],
  ['Biological Sciences', 'G'],
  ['Botanical Studies', 'I'],
  ['Botanical Gardens', 'I'],
  ['Agricultural Development', 'J'],
  ['Agricultural Science', 'J'],
  ['Agricultural Production', 'J'],
  ['Zoological Studies', 'K'],
  ['Medical Sciences', 'L'],
  ['Medical Treatment', 'L:6'],
  ['Pediatric Care', 'L9C:6'],
  ['Gynecological Disorders', 'L9F:4'],
  ['Sociological Perspectives', 'Y'],
  ['Sociological of Rural India', 'Y31.44'],
  ['Sociological Analysis of Crime', 'Y:41'],
  ['Economic Development', 'X'],
  ['Economic Growth', 'X'],
  ['Economical Problems', 'X'],
  ['Historical Development of India', 'V44'],
  ['Political Systems', 'W2'],
  ['Philosophical Studies', 'R'],
  ['Psychological Analysis', 'S'],
  ['Educational Technology', 'T:3'],
  ['Linguistic Studies', 'P'],
  ['Geological Survey', 'H'],
  ['Meteorological Observations', 'H8']
];
adjectivalForms.forEach(([t, e]) => addTest(t, e, 'Root-Word Normalization', ['Adjectival']));

// -----------------------------------------------------------------------------
// 19. BILINGUAL HINDI / DEVANAGARI & HINGLISH TITLES
// -----------------------------------------------------------------------------
const hindiTitles = [
  ['पुस्तकालय विज्ञान', '2'],
  ['भारत में सार्वजनिक पुस्तकालय प्रणाली', '22.44'],
  ['गणित', 'B'],
  ['अंकगणित', 'B1'],
  ['बीजगणित', 'B2'],
  ['सांख्यिकी', 'B28'],
  ['भौतिक विज्ञान', 'C'],
  ['ध्वनि', 'C3'],
  ['ऊष्मा', 'C4'],
  ['प्रकाश', 'C5'],
  ['विद्युत', 'C6'],
  ['अभियांत्रिकी', 'D'],
  ['सिविल इंजीनियरिंग', 'D1'],
  ['विद्युत इंजीनियरिंग', 'D66'],
  ['रसायन विज्ञान', 'E'],
  ['अकार्बनिक रसायन', 'E1'],
  ['भौतिक रसायन', 'E2'],
  ['कार्बनिक रसायन', 'E6'],
  ['जीव विज्ञान', 'G'],
  ['वनस्पति विज्ञान', 'I'],
  ['कृषि विज्ञान', 'J'],
  ['चावल की खेती', 'J381'],
  ['गेहूं की खेती', 'J382'],
  ['कपास की खेती', 'J41'],
  ['जंतु विज्ञान', 'K'],
  ['चिकित्सा विज्ञान', 'L'],
  ['तपेदिक का उपचार', 'L:421:6'],
  ['भारत में प्राथमिक शिक्षा', 'T15.44'],
  ['भारत में माध्यमिक शिक्षा', 'T2.44'],
  ['भारत में उच्च शिक्षा', 'T3.44'],
  ['भारत में महिला शिक्षा', 'T6.44'],
  ['ग्रामीण भारत का समाजशास्त्र', 'Y31.44'],
  ['भारतीय संविधान', 'Z44,2'],
  ['भारतीय इतिहास', 'V44'],
  ['इंजीनियरों के लिए गणित', 'B0bD'],
  ['जीवविज्ञानियों के लिए सांख्यिकी', 'B280bG'],
  ['इतिहास पर भूगोल का प्रभाव', 'V0gU'],
  ['शेक्सपियर का हैमलेट', 'O111,2J64,51'],
  ['प्रेमचंद का गोदान', 'O141,3M80,1'],
  ['कालिदास का शाकुंतला', 'O15,2D40,51']
];
hindiTitles.forEach(([t, e]) => addTest(t, e, 'Hindi Titles', ['Hindi', 'Devanagari']));

// -----------------------------------------------------------------------------
// 20. ENGINEERING ACROSS BRANCHES AND COUNTRIES
// -----------------------------------------------------------------------------
const engBranches = [
  ['Building Construction', 'D11'],
  ['Road Engineering', 'D15'],
  ['Railway Engineering', 'D16'],
  ['Bridge Engineering', 'D17'],
  ['Tunnel Engineering', 'D18'],
  ['Irrigation Canal Engineering', 'D21'],
  ['Dam Engineering', 'D25'],
  ['Hydroelectric Engineering', 'D26'],
  ['Mining Engineering', 'D3'],
  ['Sanitary Engineering', 'D5'],
  ['Water Supply Engineering', 'D51'],
  ['Drainage Engineering', 'D52'],
  ['Electrical Engineering', 'D65'],
  ['Electrical Machinery', 'D66'],
  ['Computer Engineering', 'D68'],
  ['Pollution Control Engineering', 'D8']
];

for (const [brTitle, brCode] of engBranches) {
  for (const [cName, cCode] of countries) {
    addTest(`${brTitle} in ${cName}`, `${brCode}.${cCode}`, 'Engineering PMEST', ['Space']);
    addTest(`${brTitle} in ${cName} in 2025`, `${brCode}.${cCode}'P25`, 'Engineering PMEST', ['Space', 'Time']);
  }
}

// -----------------------------------------------------------------------------
// 21. COMPARATIVE LAW AND LEGAL BRANCHES
// -----------------------------------------------------------------------------
const legalBranches = [
  ['Constitutional Law', ',2'],
  ['Administrative Law', ',3'],
  ['Criminal Law', ',4'],
  ['Civil Law', ',5'],
  ['Commercial Law', ',7'],
  ['Family Law', ',8'],
  ['Law of Procedure', ',9']
];

const legalCountries = [
  ['India', 'Z44'],
  ['Great Britain', 'Z56'],
  ['USA', 'Z73'],
  ['France', 'Z58'],
  ['Germany', 'Z55']
];

for (const [cName, cCode] of legalCountries) {
  for (const [brTitle, brCode] of legalBranches) {
    addTest(`${brTitle} of ${cName}`, `${cCode}${brCode}`, 'Law PMEST', ['LawBranch']);
    addTest(`${brTitle} of ${cName} in 2025`, `${cCode}${brCode}'P25`, 'Law PMEST', ['LawBranch', 'Time']);
  }
}

// -----------------------------------------------------------------------------
// 22. SOCIOLOGICAL GROUPS AND SOCIAL PROBLEMS
// -----------------------------------------------------------------------------
const socGroups = [
  ['Rural Community', 'Y31'],
  ['Urban Society', 'Y35'],
  ['Women', 'Y5'],
  ['Children', 'Y1'],
  ['Youth', 'Y2'],
  ['Caste System', 'Y592']
];

const socProblems = [
  ['Poverty', ':48'],
  ['Crime', ':41'],
  ['Suicide', ':43'],
  ['Alcoholism', ':44'],
  ['Social Change', ':5'],
  ['Social Welfare', ':8']
];

for (const [gTitle, gCode] of socGroups) {
  for (const [pTitle, pCode] of socProblems) {
    addTest(`${pTitle} among ${gTitle}`, `${gCode}${pCode}`, 'Sociology PMEST', ['SocGroupProblem']);
    addTest(`${pTitle} among ${gTitle} in India`, `${gCode}${pCode}.44`, 'Sociology PMEST', ['SocGroupProblem', 'Space']);
    addTest(`${pTitle} among ${gTitle} in India in 2025`, `${gCode}${pCode}.44'P25`, 'Sociology PMEST', ['SocGroupProblem', 'Space', 'Time']);
  }
}

// -----------------------------------------------------------------------------
// 23. WORLD FINE ARTS (ARCHITECTURE, PAINTING, SCULPTURE, MUSIC)
// -----------------------------------------------------------------------------
const fineArtsBranches = [
  ['Architecture', 'NA'],
  ['Sculpture', 'ND'],
  ['Painting', 'NQ'],
  ['Music', 'NR'],
  ['Dance', 'NS']
];

for (const [artTitle, artCode] of fineArtsBranches) {
  for (const [cName, cCode] of countries) {
    addTest(`${artTitle} in ${cName}`, `${artCode}${cCode}`, 'Fine Arts PMEST', ['Space']);
    addTest(`History of ${artTitle} in ${cName}`, `${artCode}v.${cCode}`, 'Fine Arts PMEST', ['History', 'Space']);
  }
}

// -----------------------------------------------------------------------------
// 24. LINGUISTICS ACROSS WORLD LANGUAGES
// -----------------------------------------------------------------------------
const lingLangs = [
  ['English Language', 'P111'],
  ['Hindi Language', 'P152'],
  ['Sanskrit Language', 'P15'],
  ['Bengali Language', 'P153'],
  ['Tamil Language', 'P161'],
  ['Urdu Language', 'P168'],
  ['French Language', 'P112'],
  ['German Language', 'P113'],
  ['Russian Language', 'P13'],
  ['Arabic Language', 'P17']
];

const lingFacets = [
  ['Phonetics', ':1'],
  ['Morphology', ':2'],
  ['Syntax', ':3'],
  ['Semantics', ':4'],
  ['Grammar', ':5']
];

for (const [langTitle, langCode] of lingLangs) {
  for (const [fTitle, fCode] of lingFacets) {
    addTest(`${fTitle} of ${langTitle}`, `${langCode}${fCode}`, 'Linguistics PMEST', ['LinguisticsFacet']);
  }
}

// -----------------------------------------------------------------------------
// 25. ADDITIONAL CLASSICAL LITERATURE WORKS
// -----------------------------------------------------------------------------
const additionalLitWorks = [
  ["Shakespeare's Romeo and Juliet", 'O111,2J64,15'],
  ["Shakespeare's Julius Caesar", 'O111,2J64,31'],
  ["Shakespeare's As You Like It", 'O111,2J64,25'],
  ["Shakespeare's Merchant of Venice", 'O111,2J64,21'],
  ["Shakespeare's Twelfth Night", 'O111,2J64,27'],
  ["Milton's Paradise Regained", 'O111,1K08,52'],
  ["Bernard Shaw's Pygmalion", 'O111,2M56,1'],
  ["Bernard Shaw's Saint Joan", 'O111,2M56,2'],
  ["Bernard Shaw's Arms and the Man", 'O111,2M56,3'],
  ["Dickens' Oliver Twist", 'O111,3M12,1'],
  ["Dickens' David Copperfield", 'O111,3M12,2'],
  ["Premchand's Gaban", 'O141,3M80,2'],
  ["Premchand's Nirmala", 'O141,3M80,3'],
  ["Premchand's Rangbhoomi", 'O141,3M80,4'],
  ["Premchand's Karmabhoomi", 'O141,3M80,5'],
  ["Tagore's Gora", 'O157,3M61,1'],
  ["Kalidasa's Raghuvamsha", 'O14,1D40,2'],
  ["Kalidasa's Kumarasambhava", 'O14,1D40,3']
];
additionalLitWorks.forEach(([t, e]) => addTest(t, e, 'Classical Literature Works', ['LiteratureWork']));

// -----------------------------------------------------------------------------
// 26. EXPANDED BILINGUAL HINDI / SANSKRIT LIBRARY TITLES
// -----------------------------------------------------------------------------
const moreHindiTitles = [
  ['भारत में पुस्तकालय वर्गीकरण', '2:51.44'],
  ['विश्वविद्यालय पुस्तकालय प्रशासन', '234:8'],
  ['भारत में उच्च शिक्षा प्रणाली', 'T3.44'],
  ['भारत में माध्यमिक विद्यालय', 'T2.44'],
  ['पंजाब में गेहूं की खेती', 'J382:2.449'],
  ['भारत में चावल का उत्पादन', 'J381:2.44'],
  ['हृदय रोग का उपचार', 'L18:4:6'],
  ['कैंसर का उपचार', 'L:451:6'],
  ['मलेरिया का उपचार', 'L:453:6'],
  ['हैजा का उपचार', 'L:423:6'],
  ['भारत में बाल मृत्यु दर', 'L9C:5.44'],
  ['भारतीय दंड संहिता', 'Z44,4'],
  ['भारत में कंपनी कानून', 'Z44,7'],
  ['भारत में आयकर कानून', 'X71.44'],
  ['भारत में बैंकिंग प्रणाली', 'X62.44'],
  ['ग्रामीण निर्धनता', 'Y31:48'],
  ['भारत में ग्रामीण निर्धनता', 'Y31:48.44'],
  ['भारत में महिला सशक्तिकरण', 'Y5:8.44'],
  ['अंग्रेजी व्याकरण', 'P111:5'],
  ['संस्कृत व्याकरण', 'P15:5'],
  ['हिन्दी व्याकरण', 'P152:5']
];
moreHindiTitles.forEach(([t, e]) => addTest(t, e, 'Expanded Hindi Titles', ['Hindi', 'Devanagari']));

// Write out the complete dataset
const fileContent = `// Comprehensive Colon Classification (6th Edition) Massive Test Suite
// Total generated authentic test cases across all subjects: ${testCases.length}

export const ALL_TEST_CASES = ${JSON.stringify(testCases, null, 2)};
`;

fs.writeFileSync('./test_cases_all.mjs', fileContent);
console.log(`Successfully generated ${testCases.length} authentic test cases in test_cases_all.mjs`);
