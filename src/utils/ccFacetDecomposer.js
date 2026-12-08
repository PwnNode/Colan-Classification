// CC 6th Edition Universal Facet Decomposer
// Decomposes any Colon Classification number into its constituent PMEST facets
// according to Dr. S. R. Ranganathan's Part 1 rules and Part 2 schedules.

import { L1_TERMS } from '../data/ccL1Database.js';

// Index L1 terms by number & schedule for fast lookup
const L1_BY_NUMBER = new Map();
for (const t of L1_TERMS) {
  const key = `${t.schedule || ''}_${t.number}`;
  if (!L1_BY_NUMBER.has(key)) L1_BY_NUMBER.set(key, t);
  if (!L1_BY_NUMBER.has(t.number)) L1_BY_NUMBER.set(t.number, t);
}

// Known Main Classes
const MC_MAP = {
  'z': { en: 'Generalise', hi: 'सामान्य', page: '2.4' },
  '1': { en: 'Universe of Knowledge', hi: 'ज्ञान जगत', page: '2.4' },
  '2': { en: 'Library Science', hi: 'पुस्तकालय विज्ञान', page: '2.28' },
  '22': { en: 'Public Library System', hi: 'सार्वजनिक पुस्तकालय प्रणाली', page: '2.28' },
  'B': { en: 'Mathematics', hi: 'गणित', page: '2.32' },
  'B1': { en: 'Arithmetic', hi: 'अंकगणित', page: '2.32' },
  'B2': { en: 'Algebra', hi: 'बीजगणित', page: '2.32' },
  'B23': { en: 'Theory of Equations / Matrices', hi: 'समीकरण सिद्धांत / आव्यूह', page: '2.32' },
  'B28': { en: 'Statistics', hi: 'सांख्यिकी', page: '2.32' },
  'B281': { en: 'Probability', hi: 'प्रायिकता', page: '2.32' },
  'B3': { en: 'Analysis / Calculus', hi: 'कलन शास्त्र', page: '2.33' },
  'B33': { en: 'Differential Equations', hi: 'अवकल समीकरण', page: '2.33' },
  'B6': { en: 'Geometry', hi: 'ज्यामिति', page: '2.34' },
  'B64': { en: 'N-Dimensional Geometry', hi: 'एन-विमीय ज्यामिति', page: '2.34' },
  'C': { en: 'Physics', hi: 'भौतिक विज्ञान', page: '2.37' },
  'C1': { en: 'Mechanics', hi: 'यांत्रिकी', page: '2.37' },
  'C2': { en: 'Properties of Matter', hi: 'पदार्थ के गुण', page: '2.37' },
  'C25': { en: 'Fluid Mechanics / Hydrodynamics', hi: 'तरल यांत्रिकी', page: '2.37' },
  'C3': { en: 'Sound', hi: 'ध्वनि', page: '2.38' },
  'C4': { en: 'Heat', hi: 'ऊष्मा', page: '2.38' },
  'C5': { en: 'Light (Optics)', hi: 'प्रकाशिकी', page: '2.39' },
  'C6': { en: 'Electricity', hi: 'विद्युत', page: '2.39' },
  'C7': { en: 'Magnetism', hi: 'चुंबकत्व', page: '2.40' },
  'C93': { en: 'Nuclear Physics', hi: 'नाभिकीय भौतिकी', page: '2.41' },
  'D': { en: 'Engineering', hi: 'अभियान्त्रिकी', page: '2.43' },
  'D1': { en: 'Civil Engineering', hi: 'सिविल इंजीनियरिंग', page: '2.43' },
  'D2': { en: 'Irrigation Engineering', hi: 'सिंचाई इंजीनियरिंग', page: '2.43' },
  'D3': { en: 'Mining Engineering', hi: 'खनन इंजीनियरिंग', page: '2.44' },
  'D411': { en: 'Highway (Road) Engineering', hi: 'सड़क इंजीनियरिंग', page: '2.44' },
  'D415': { en: 'Railway Engineering / Bridges', hi: 'रेलवे इंजीनियरिंग / पुल', page: '2.44' },
  'D5133': { en: 'Automobile Engineering', hi: 'ऑटोमोबाइल इंजीनियरिंग', page: '2.45' },
  'D53': { en: 'Aeronautical Engineering / Aircraft', hi: 'वैमानिकी इंजीनियरिंग', page: '2.45' },
  'D66': { en: 'Electrical Engineering', hi: 'विद्युत इंजीनियरिंग', page: '2.45' },
  'D85': { en: 'Sanitary Engineering / Water Supply', hi: 'जल आपूर्ति इंजीनियरिंग', page: '2.46' },
  'D854': { en: 'Waste Disposal / Sewage', hi: 'अपशिष्ट निपटान', page: '2.46' },
  'E': { en: 'Chemistry', hi: 'रसायन विज्ञान', page: '2.48' },
  'E1': { en: 'Inorganic Chemistry', hi: 'अकार्बनिक रसायन', page: '2.48' },
  'E2': { en: 'Physical Chemistry', hi: 'भौतिक रसायन', page: '2.49' },
  'E3': { en: 'Analytical Chemistry', hi: 'विश्लेषणात्मक रसायन', page: '2.49' },
  'E6': { en: 'Organic Chemistry', hi: 'कार्बनिक रसायन', page: '2.50' },
  'E64': { en: 'Alcohols', hi: 'अल्कोहल', page: '2.50' },
  'E9G': { en: 'Polymer Chemistry', hi: 'बहुलक रसायन', page: '2.51' },
  'F': { en: 'Technology / Chemical Technology', hi: 'प्रौद्योगिकी', page: '2.54' },
  'F55': { en: 'Glass Technology', hi: 'कांच प्रौद्योगिकी', page: '2.54' },
  'F82': { en: 'Steel Technology / Metallurgy', hi: 'इस्पात धातु कर्म', page: '2.55' },
  'G': { en: 'Biology', hi: 'जीव विज्ञान', page: '2.57' },
  'H': { en: 'Geology', hi: 'भूविज्ञान', page: '2.62' },
  'I': { en: 'Botany', hi: 'वनस्पति विज्ञान', page: '2.66' },
  'J': { en: 'Agriculture', hi: 'कृषि विज्ञान', page: '2.72' },
  'J311': { en: 'Sugarcane', hi: 'गन्ना', page: '2.73' },
  'J371': { en: 'Apples', hi: 'सेब', page: '2.73' },
  'J381': { en: 'Rice', hi: 'चावल / धान', page: '2.73' },
  'J382': { en: 'Wheat', hi: 'गेहूं', page: '2.73' },
  'J6': { en: 'Medicinal Plants', hi: 'औषधीय पौधे', page: '2.74' },
  'J781': { en: 'Cotton', hi: 'कपास', page: '2.74' },
  'K': { en: 'Zoology', hi: 'प्राणी विज्ञान', page: '2.79' },
  'KX311': { en: 'Dairy Farming / Cattle', hi: 'दुग्ध पालन / पशुपालन', page: '2.84' },
  'KX332': { en: 'Poultry Farming', hi: 'मुर्गी पालन', page: '2.84' },
  'L': { en: 'Medicine', hi: 'चिकित्सा विज्ञान', page: '2.86' },
  'LA': { en: 'Ayurveda', hi: 'आयुर्वेद', page: '2.94' },
  'LB': { en: 'Siddha', hi: 'सिद्ध चिकित्सा', page: '2.94' },
  'LC': { en: 'Unani', hi: 'यूनानी चिकित्सा', page: '2.94' },
  'LL': { en: 'Homeopathy', hi: 'होम्योपैथी', page: '2.94' },
  'M': { en: 'Useful Arts', hi: 'उपयोगी कलाएं', page: '2.96' },
  'M4': { en: 'Journalism', hi: 'पत्रकारिता', page: '2.96' },
  'M71': { en: 'Textile Engineering (Cotton)', hi: 'वस्त्र उद्योग', page: '2.96' },
  'MK34': { en: 'Veterinary Medicine (Dogs)', hi: 'पशु चिकित्सा (कुत्ता)', page: '2.96' },
  'N': { en: 'Fine Arts', hi: 'ललित कलाएं', page: '2.97' },
  'NA': { en: 'Architecture', hi: 'वास्तुकला / भवन निर्माण', page: '2.97' },
  'ND': { en: 'Sculpture', hi: 'मूर्तिकला', page: '2.98' },
  'NQ': { en: 'Painting', hi: 'चित्रकला', page: '2.99' },
  'NR': { en: 'Music', hi: 'संगीत', page: '2.100' },
  'O': { en: 'Literature', hi: 'साहित्य', page: '2.102' },
  'O111': { en: 'English Literature', hi: 'अंग्रेज़ी साहित्य', page: '2.102' },
  'O122': { en: 'French Literature', hi: 'फ़्रेंच साहित्य', page: '2.102' },
  'O13': { en: 'Greek Literature', hi: 'यूनानी साहित्य', page: '2.102' },
  'O142': { en: 'Russian Literature', hi: 'रूसी साहित्य', page: '2.102' },
  'O15': { en: 'Sanskrit Literature', hi: 'संस्कृत साहित्य', page: '2.102' },
  'O152': { en: 'Hindi Literature', hi: 'हिन्दी साहित्य', page: '2.102' },
  'O155': { en: 'Marathi Literature', hi: 'मराठी साहित्य', page: '2.102' },
  'O157': { en: 'Bengali Literature', hi: 'बंगाली साहित्य', page: '2.102' },
  'O164': { en: 'Urdu Literature', hi: 'उर्दू साहित्य', page: '2.102' },
  'O31': { en: 'Tamil Literature', hi: 'तमिल साहित्य', page: '2.102' },
  'P': { en: 'Linguistics', hi: 'भाषा विज्ञान', page: '2.105' },
  'P111': { en: 'English Linguistics', hi: 'अंग्रेज़ी भाषा विज्ञान', page: '2.105' },
  'P152': { en: 'Hindi Linguistics', hi: 'हिन्दी भाषा विज्ञान', page: '2.105' },
  'Q': { en: 'Religion', hi: 'धर्म', page: '2.107' },
  'Q1': { en: 'Vedic Religion', hi: 'वैदिक धर्म', page: '2.107' },
  'Q2': { en: 'Hinduism', hi: 'हिन्दू धर्म', page: '2.107' },
  'Q3': { en: 'Jainism', hi: 'जैन धर्म', page: '2.108' },
  'Q4': { en: 'Buddhism', hi: 'बौद्ध धर्म', page: '2.108' },
  'Q5': { en: 'Judaism', hi: 'यहूदी धर्म', page: '2.108' },
  'Q6': { en: 'Christianity', hi: 'ईसाई धर्म', page: '2.108' },
  'Q7': { en: 'Islam', hi: 'इस्लाम', page: '2.109' },
  'R': { en: 'Philosophy', hi: 'दर्शनशास्त्र', page: '2.110' },
  'R1': { en: 'Logic', hi: 'तर्कशास्त्र', page: '2.110' },
  'R2': { en: 'Epistemology', hi: 'ज्ञानमीमांसा', page: '2.110' },
  'R39': { en: 'Existentialism', hi: 'अस्तित्ववाद', page: '2.110' },
  'R4': { en: 'Ethics', hi: 'नीतिशास्त्र', page: '2.111' },
  'R63': { en: 'Yoga Philosophy', hi: 'योग दर्शन', page: '2.111' },
  'R65': { en: 'Vedanta', hi: 'वेदान्त', page: '2.111' },
  'R66': { en: 'Advaita Vedanta', hi: 'अद्वैत वेदान्त', page: '2.111' },
  'S': { en: 'Psychology', hi: 'मनोविज्ञान', page: '2.113' },
  'S1': { en: 'Child Psychology', hi: 'बाल मनोविज्ञान', page: '2.113' },
  'S2': { en: 'Adolescent Psychology', hi: 'किशोर मनोविज्ञान', page: '2.113' },
  'S6': { en: 'Abnormal Psychology', hi: 'असामान्य मनोविज्ञान', page: '2.113' },
  'T': { en: 'Education', hi: 'शिक्षा शास्त्र', page: '2.116' },
  'T15': { en: 'Elementary Education', hi: 'प्राथमिक शिक्षा', page: '2.116' },
  'T2': { en: 'Secondary Education', hi: 'माध्यमिक शिक्षा', page: '2.116' },
  'T3': { en: 'Adult Education', hi: 'प्रौढ़ शिक्षा', page: '2.116' },
  'T4': { en: 'University Education', hi: 'विश्वविद्यालय / उच्च शिक्षा', page: '2.116' },
  'U': { en: 'Geography', hi: 'भूगोल', page: '2.118' },
  'U2': { en: 'Physical Geography', hi: 'भौतिक भूगोल', page: '2.118' },
  'U28': { en: 'Meteorology / Rainfall', hi: 'मौसम विज्ञान / वर्षा', page: '2.118' },
  'V': { en: 'History', hi: 'इतिहास', page: '2.120' },
  'W': { en: 'Political Science', hi: 'राजनीति विज्ञान', page: '2.122' },
  'X': { en: 'Economics', hi: 'अर्थशास्त्र', page: '2.124' },
  'X61': { en: 'Money / Monetary Policy', hi: 'मुद्रा नीति', page: '2.124' },
  'X62': { en: 'Banking', hi: 'बैंकिंग', page: '2.124' },
  'X7': { en: 'Public Finance', hi: 'लोक वित्त', page: '2.125' },
  'X72': { en: 'Corporation Tax', hi: 'निगम कर', page: '2.125' },
  'Y': { en: 'Sociology', hi: 'समाजशास्त्र', page: '2.126' },
  'Y11': { en: 'Child Sociology / Labour', hi: 'बाल समाज / बाल श्रम', page: '2.126' },
  'Y12': { en: 'Family Planning', hi: 'परिवार नियोजन', page: '2.126' },
  'Y15': { en: 'Women in Society', hi: 'समाज में महिलाएं', page: '2.126' },
  'Y31': { en: 'Rural Sociology', hi: 'ग्रामीण समाजशास्त्र', page: '2.126' },
  'Z': { en: 'Law', hi: 'विधि / कानून', page: '2.128' },
  'Z1': { en: 'International Law', hi: 'अन्तर्राष्ट्रीय विधि', page: '2.128' }
};

// Common Space Isolates
const SPACE_MAP = {
  '1': { en: 'World', hi: 'विश्व', page: '2.8' },
  '4': { en: 'Asia', hi: 'एशिया', page: '2.9' },
  '41': { en: 'China', hi: 'चीन', page: '2.9' },
  '42': { en: 'Japan', hi: 'जापान', page: '2.9' },
  '43': { en: 'Pakistan', hi: 'पाकिस्तान', page: '2.10' },
  '44': { en: 'India', hi: 'भारत', page: '2.10' },
  '4411': { en: 'Tamil Nadu (Madras)', hi: 'तमिलनाडु', page: '2.11' },
  '4412': { en: 'Kerala', hi: 'केरल', page: '2.11' },
  '4413': { en: 'Karnataka (Mysore)', hi: 'कर्नाटक', page: '2.11' },
  '4415': { en: 'Andhra Pradesh', hi: 'आंध्र प्रदेश', page: '2.11' },
  '4431': { en: 'Maharashtra (Bombay)', hi: 'महाराष्ट्र', page: '2.11' },
  '4436': { en: 'Gujarat', hi: 'गुजरात', page: '2.11' },
  '4445': { en: 'Rajasthan', hi: 'राजस्थान', page: '2.11' },
  '4452': { en: 'Uttar Pradesh (UP)', hi: 'उत्तर प्रदेश', page: '2.12' },
  '4455': { en: 'Madhya Pradesh (MP)', hi: 'मध्य प्रदेश', page: '2.12' },
  '4462': { en: 'Bihar', hi: 'बिहार', page: '2.12' },
  '4475': { en: 'West Bengal', hi: 'पश्चिम बंगाल', page: '2.12' },
  '4481': { en: 'Punjab', hi: 'पंजाब', page: '2.12' },
  '4482': { en: 'Delhi', hi: 'दिल्ली', page: '2.12' },
  '4485': { en: 'Kashmir (Jammu & Kashmir)', hi: 'कश्मीर', page: '2.12' },
  '495': { en: 'Burma (Myanmar)', hi: 'म्यांमार (बर्मा)', page: '2.13' },
  '497': { en: 'Sri Lanka (Ceylon)', hi: 'श्रीलंका', page: '2.13' },
  '5': { en: 'Europe', hi: 'यूरोप', page: '2.13' },
  '53': { en: 'France', hi: 'फ़्रांस', page: '2.14' },
  '54': { en: 'Germany', hi: 'जर्मनी', page: '2.14' },
  '55': { en: 'Italy', hi: 'इटली', page: '2.14' },
  '56': { en: 'Great Britain / UK', hi: 'ग्रेट ब्रिटेन / यूके', page: '2.15' },
  '57': { en: 'Russia / USSR', hi: 'रूस / सोवियत संघ', page: '2.15' },
  '59': { en: 'Switzerland', hi: 'स्विट्ज़रलैंड', page: '2.15' },
  '7': { en: 'America', hi: 'अमेरिका', page: '2.16' },
  '71': { en: 'Canada', hi: 'कनाडा', page: '2.16' },
  '72': { en: 'Mexico', hi: 'मेक्सिको', page: '2.16' },
  '73': { en: 'United States (USA)', hi: 'संयुक्त राज्य अमेरिका', page: '2.16' },
  '8': { en: 'Australia', hi: 'ऑस्ट्रेलिया', page: '2.17' }
};

// Common Isolates (Part 2, p. 2.5)
const CI_MAP = {
  'a': { en: 'Bibliography', hi: 'ग्रंथसूची', page: '2.5' },
  'c': { en: 'Concordance', hi: 'शब्दानुक्रमणी', page: '2.5' },
  'd': { en: 'Table / Formulas', hi: 'सारणी / सूत्र', page: '2.5' },
  'f': { en: 'Atlas / Map', hi: 'मानचित्रावली / एटलस', page: '2.5' },
  'k': { en: 'Encyclopedia / Dictionary', hi: 'विश्वकोश / शब्दकोश', page: '2.5' },
  'm': { en: 'Periodical / Journal', hi: 'पत्रिका / सामयिकी', page: '2.5' },
  'n': { en: 'Directory / Serial', hi: 'निर्देशिका', page: '2.5' },
  'p': { en: 'Conference Proceedings', hi: 'सम्मेलन कार्यवाही', page: '2.5' },
  'r': { en: 'Administration Report', hi: 'प्रशासनिक प्रतिवेदन', page: '2.5' },
  's': { en: 'Statistics / Numerical Data', hi: 'सांख्यिकीय आंकड़े', page: '2.5' },
  't': { en: 'Commission Report', hi: 'आयोग रिपोर्ट', page: '2.5' },
  'v': { en: 'History', hi: 'इतिहास', page: '2.5' },
  'w': { en: 'Biography', hi: 'जीवनी', page: '2.5' },
  'x': { en: 'Collected Works / Selections', hi: 'संग्रहित कृतियाँ', page: '2.5' },
  'y': { en: 'Case Study / Investigation', hi: 'मामला अध्ययन / अन्वेषण', page: '2.5' }
};

// Medicine Organs [P]
const MED_P_MAP = {
  '185': { en: 'Eye', hi: 'आँख / नेत्र', page: '2.86' },
  '214': { en: 'Teeth / Dental', hi: 'दांत', page: '2.86' },
  '32': { en: 'Heart', hi: 'हृदय / दिल', page: '2.86' },
  '35': { en: 'Blood / Vascular System', hi: 'रक्त / रक्त परिसंचरण', page: '2.86' },
  '45': { en: 'Lungs / Respiratory System', hi: 'फेफड़े / श्वसन तंत्र', page: '2.86' },
  '72': { en: 'Brain / Nervous System', hi: 'मस्तिष्क / तंत्रिका तंत्र', page: '2.86' },
  '87': { en: 'Skin', hi: 'त्वचा / चमड़ी', page: '2.86' },
  '9C': { en: 'Child / Pediatrics', hi: 'बाल चिकित्सा', page: '2.86' },
  '9F': { en: 'Female / Gynecology', hi: 'स्त्री रोग विज्ञान', page: '2.86' }
};

// Energy [E] & [2E]
const ENERGY_MAP = {
  ':1': { en: 'Morphology / Structure', hi: 'आकारिकी / संरचना', page: '2.87' },
  ':2': { en: 'Anatomy', hi: 'शारीरिक रचना / शरीर रचना', page: '2.87' },
  ':3': { en: 'Physiology', hi: 'शरीर क्रिया विज्ञान', page: '2.87' },
  ':4': { en: 'Diseases / Pathology', hi: 'रोग / बीमारी / विकृति विज्ञान', page: '2.87' },
  ':5': { en: 'Public Health / Hygiene / Prevention', hi: 'जन स्वास्थ्य / रोकथाम', page: '2.87' },
  ':6': { en: 'Therapeutics / Treatment', hi: 'इलाज / उपचार / चिकित्सा', page: '2.88' },
  ':7': { en: 'Surgery / Operations', hi: 'शल्य चिकित्सा / सर्जरी', page: '2.88' }
};

// Pathology 2P Isolates
const PATH_2P_MAP = {
  '21': { en: 'Tuberculosis (TB)', hi: 'तपेदिक / क्षयरोग / टीबी', page: '2.87' },
  '23': { en: 'Malaria', hi: 'मलेरिया', page: '2.87' },
  '241': { en: 'Cholera', hi: 'हैजा', page: '2.87' },
  '4': { en: 'Cancer / Tumour / Neoplasm', hi: 'कैंसर / ट्यूमर', page: '2.87' },
  '421': { en: 'Tuberculosis', hi: 'तपेदिक / क्षयरोग', page: '2.87' },
  '423': { en: 'Viral Diseases', hi: 'विषाणु जनित रोग', page: '2.87' },
  '4251': { en: 'Malaria', hi: 'मलेरिया', page: '2.87' },
  '426': { en: 'Hypertension / Blood Pressure', hi: 'रक्तचाप / उच्च रक्तचाप', page: '2.87' },
  '453': { en: 'Asthma', hi: 'दमा / अस्थमा', page: '2.87' },
  '46': { en: 'Diabetes', hi: 'मधुमेह / शुगर', page: '2.87' },
  '472': { en: 'Cancer / Malignancy', hi: 'कैंसर', page: '2.87' }
};

// Therapeutics 2E Isolates
const TREAT_2E_MAP = {
  ':6': { en: 'Treatment / Therapeutics', hi: 'इलाज / उपचार', page: '2.88' },
  ':61': { en: 'Nursing in Hospitals', hi: 'अस्पताल परिचर्या / नर्सिंग', page: '2.88' },
  ':6253': { en: 'Radiotherapy / X-Ray Treatment', hi: 'एक्स-रे / विकिरण चिकित्सा', page: '2.88' },
  ':66': { en: 'First Aid', hi: 'प्राथमिक चिकित्सा', page: '2.88' }
};

// Discipline-Specific Energy [E] & [2E] Maps from CC 6th Edition schedules
const DISCIPLINE_ENERGY_MAPS = {
  'T': {
    ':1': { en: 'Pre-Admission / Admission', hi: 'प्रवेश / नामांकन', page: '2.116' },
    ':2': { en: 'Curriculum / Syllabus', hi: 'पाठ्यक्रम / पाठ्यचर्या', page: '2.116' },
    ':3': { en: 'Teaching Technique / Pedagogy', hi: 'शिक्षण विधि / अध्यापन', page: '2.116' },
    ':4': { en: 'Discipline / Code of Conduct', hi: 'अनुशासन', page: '2.116' },
    ':5': { en: 'Evaluation / Examination', hi: 'परीक्षा / मूल्यांकन', page: '2.116' },
    ':6': { en: 'Physical Education / Sports', hi: 'शारीरिक शिक्षा', page: '2.116' },
    ':7': { en: 'Student Life / Student Activities', hi: 'छात्र जीवन', page: '2.116' },
    ':8': { en: 'School Management / Administration', hi: 'विद्यालय प्रशासन / प्रबंधन', page: '2.116' }
  },
  'D': {
    ':1': { en: 'Specification / Surveying', hi: 'सर्वेक्षण / विनिर्देश', page: '2.43' },
    ':2': { en: 'Strength of Materials / Testing', hi: 'पदार्थ सामर्थ्य / परीक्षण', page: '2.43' },
    ':3': { en: 'Construction / Work', hi: 'निर्माण कार्य', page: '2.43' },
    ':4': { en: 'Design / Calculation', hi: 'अभिकल्पन / डिजाइन', page: '2.43' },
    ':7': { en: 'Maintenance / Repair', hi: 'रखाव / मरम्मत', page: '2.43' },
    ':8': { en: 'Engineering Management', hi: 'अभियान्त्रिकी प्रबंधन', page: '2.43' }
  },
  'J': {
    ':1': { en: 'Soil Management', hi: 'मृदा प्रबंधन', page: '2.72' },
    ':2': { en: 'Manuring / Fertilizers', hi: 'खाद एवं उर्वरक', page: '2.72' },
    ':3': { en: 'Sowing / Planting', hi: 'बुवाई / रोपाई', page: '2.72' },
    ':4': { en: 'Diseases & Pests / Plant Pathology', hi: 'पादप रोग एवं कीट', page: '2.72' },
    ':5': { en: 'Harvesting / Reaping', hi: 'कटाई', page: '2.72' },
    ':6': { en: 'Yield / Storage', hi: 'उपज / भंडारण', page: '2.72' },
    ':7': { en: 'Breeding / Selection', hi: 'प्रजनन / नस्ल सुधार', page: '2.72' },
    ':9': { en: 'Agricultural Marketing', hi: 'कृषि विपणन', page: '2.72' }
  },
  '2': {
    ':1': { en: 'Book Selection', hi: 'पुस्तक चयन', page: '2.28' },
    ':2': { en: 'Library Organization', hi: 'पुस्तकालय संगठन', page: '2.28' },
    ':3': { en: 'Library Function', hi: 'पुस्तकालय कार्य', page: '2.28' },
    ':4': { en: 'Library Cooperation / Inter-Library Loan', hi: 'पुस्तकालय सहयोग', page: '2.28' },
    ':5': { en: 'Technical Processing', hi: 'तकनीकी प्रक्रिया', page: '2.28' },
    ':51': { en: 'Classification', hi: 'वर्गीकरण', page: '2.28' },
    ':55': { en: 'Cataloguing', hi: 'सूचीकरण', page: '2.28' },
    ':6': { en: 'Circulation / Lending Service', hi: 'आदान-प्रदान / परिसंचरण', page: '2.28' },
    ':7': { en: 'Reference Service', hi: 'संदर्भ सेवा', page: '2.28' },
    ':8': { en: 'Library Administration / Management', hi: 'पुस्तकालय प्रशासन', page: '2.28' }
  },
  'X': {
    ':1': { en: 'Production', hi: 'उत्पादन', page: '2.124' },
    ':2': { en: 'Consumption', hi: 'उपभोग', page: '2.124' },
    ':3': { en: 'Distribution', hi: 'वितरण', page: '2.124' },
    ':4': { en: 'Transport Economics', hi: 'परिवहन अर्थशास्त्र', page: '2.124' },
    ':5': { en: 'Commerce / Trade', hi: 'व्यापार एवं वाणिज्य', page: '2.124' },
    ':6': { en: 'Financing / Banking / Money', hi: 'वित्त एवं मुद्रा', page: '2.124' },
    ':7': { en: 'Public Finance / Taxation', hi: 'लोक वित्त एवं कराधान', page: '2.125' },
    ':8': { en: 'Management / Business Administration', hi: 'व्यावसायिक प्रबंधन', page: '2.125' },
    ':9': { en: 'Labour / Industrial Relations', hi: 'श्रम एवं रोजगार', page: '2.125' }
  },
  'Y': {
    ':1': { en: 'Physical Characteristics', hi: 'शारीरिक विशेषताएं', page: '2.126' },
    ':2': { en: 'Demography / Population', hi: 'जनसांख्यिकी / जनसंख्या', page: '2.126' },
    ':3': { en: 'Social Activities / Culture', hi: 'सामाजिक गतिविधियां', page: '2.126' },
    ':4': { en: 'Social Pathology / Problems', hi: 'सामाजिक विकृति / समस्याएं', page: '2.126' },
    ':434': { en: 'Prostitution', hi: 'वेश्यावृत्ति', page: '2.126' },
    ':44': { en: 'Crime / Criminology', hi: 'अपराध / अपराधशास्त्र', page: '2.126' },
    ':45': { en: 'Juvenile Delinquency', hi: 'बाल अपराध', page: '2.126' },
    ':7': { en: 'Social Reform / Rehabilitation', hi: 'सामाजिक सुधार एवं पुनर्वास', page: '2.127' }
  },
  'E': {
    ':1': { en: 'Preparation / Generation', hi: 'निर्माण / तैयारी', page: '2.48' },
    ':2': { en: 'Physical Chemistry / Properties', hi: 'भौतिक गुणधर्म', page: '2.49' },
    ':3': { en: 'Analytical Chemistry / Qualitative Analysis', hi: 'गुणात्मक विश्लेषण', page: '2.49' },
    ':33': { en: 'Quantitative Analysis', hi: 'मात्रात्मक विश्लेषण', page: '2.49' },
    ':4': { en: 'Synthesis', hi: 'संश्लेषण', page: '2.50' },
    ':5': { en: 'Extraction / Purification', hi: 'निष्कर्षण एवं शुद्धिकरण', page: '2.50' }
  },
  'V': {
    ':1': { en: 'Source Material / Epigraphy', hi: 'ऐतिहासिक स्रोत / अभिलेख', page: '2.120' },
    ':2': { en: 'Constitutional History', hi: 'संवैधानिक इतिहास', page: '2.120' },
    ':3': { en: 'Foreign Policy / Diplomatic History', hi: 'विदेश नीति / राजनयिक इतिहास', page: '2.120' },
    ':4': { en: 'Civil Administration', hi: 'नागरिक प्रशासन', page: '2.120' },
    ':5': { en: 'Military History', hi: 'सैन्य इतिहास', page: '2.120' }
  },
  'W': {
    ':1': { en: 'Form of State', hi: 'राज्य का स्वरूप', page: '2.122' },
    ':2': { en: 'Constitution / Constitutional Law', hi: 'संविधान', page: '2.122' },
    ':3': { en: 'Executive', hi: 'कार्यपालिका', page: '2.122' },
    ':4': { en: 'Legislature', hi: 'व्यवस्थापिका / संसद', page: '2.122' },
    ':5': { en: 'Judiciary', hi: 'न्यायपालिका', page: '2.122' },
    ':6': { en: 'Political Parties', hi: 'राजनीतिक दल', page: '2.122' },
    ':8': { en: 'Public Administration', hi: 'लोक प्रशासन', page: '2.122' }
  }
};

/**
 * Universal Decomposer: takes a class number and produces an array of facet pill objects:
 * [ { type: 'MC', code: 'L', value: 'Medicine (चिकित्सा)', book_page: '2.86' }, ... ]
 */
export function decomposeClassNumber(classNumber, rawTitle = '') {
  if (!classNumber || typeof classNumber !== 'string') return [];
  const pills = [];

  // 1. Phase Relation Check (e.g. B0bD, V0gU, C0cE)
  const prMatch = classNumber.match(/^([A-Z0-9:]+)0([a-g])([A-Z0-9:]+)$/);
  if (prMatch) {
    const p1Code = prMatch[1];
    const relCode = prMatch[2];
    const p2Code = prMatch[3];

    const relNames = {
      'a': { en: 'General Relation (0a)', hi: 'सामान्य सम्बन्ध', page: '1.57' },
      'b': { en: 'Bias Relation (0b)', hi: 'प्रयोजनार्थ सम्बन्ध / के लिए', page: '1.57' },
      'c': { en: 'Comparison (0c)', hi: 'तुलना सम्बन्ध', page: '1.58' },
      'd': { en: 'Difference (0d)', hi: 'अन्तर सम्बन्ध', page: '1.58' },
      'g': { en: 'Influencing Relation (0g)', hi: 'प्रभाव सम्बन्ध', page: '1.58' }
    };

    const p1Info = MC_MAP[p1Code] || { en: p1Code, hi: p1Code, page: 'Schedule' };
    const p2Info = MC_MAP[p2Code] || { en: p2Code, hi: p2Code, page: 'Schedule' };
    const relInfo = relNames[relCode] || { en: `Relation (0${relCode})`, hi: 'सम्बन्ध', page: '1.57' };

    pills.push({
      type: 'MC',
      code: p1Code,
      value: `${p1Info.en} (${p1Info.hi})`,
      name: 'Primary Subject Class',
      book_page: p1Info.page
    });
    pills.push({
      type: 'PR',
      code: `0${relCode}`,
      value: `${relInfo.en} (${relInfo.hi})`,
      name: 'Phase Connecting Digit & Relation',
      book_page: relInfo.page
    });
    pills.push({
      type: 'MC',
      code: p2Code,
      value: `${p2Info.en} (${p2Info.hi})`,
      name: 'Secondary Subject Class',
      book_page: p2Info.page
    });
    return pills;
  }

  // 2. Literature Work (e.g. O111,2J64,51)
  if (classNumber.startsWith('O')) {
    pills.push({
      type: 'MC',
      code: 'O',
      value: 'Literature (साहित्य)',
      name: 'Basic Class',
      book_page: '2.102'
    });

    const litParts = classNumber.substring(1);
    // Language digits (e.g. 111, 15, 152, 157, 142, 122, 13, 31, 164)
    const langMatch = litParts.match(/^(\d{2,3})/);
    let rem = litParts;
    if (langMatch) {
      const langCode = langMatch[1];
      const langNames = {
        '111': 'English (अंग्रेज़ी)',
        '122': 'French (फ़्रेंच)',
        '13': 'Greek (यूनानी / ग्रीक)',
        '142': 'Russian (रूसी)',
        '15': 'Sanskrit (संस्कृत)',
        '152': 'Hindi (हिन्दी)',
        '155': 'Marathi (मराठी)',
        '157': 'Bengali (बंगाली)',
        '164': 'Urdu (उर्दू)',
        '31': 'Tamil (तमिल)'
      };
      pills.push({
        type: 'P',
        code: langCode,
        value: `${langNames[langCode] || langCode} [Language]`,
        name: 'Language Facet [P]',
        book_page: '2.26'
      });
      rem = rem.substring(langCode.length);
    }

    // Form facet: ,1 Poetry, ,2 Drama, ,3 Fiction
    const formMatch = rem.match(/^,([1-7])/);
    if (formMatch) {
      const formCode = formMatch[1];
      const formNames = {
        '1': 'Poetry (कविता / पद्य)',
        '2': 'Drama (नाटक)',
        '3': 'Fiction (उपन्यास / गल्प)',
        '4': 'Essays (निबंध)',
        '6': 'Letters (पत्र)'
      };
      pills.push({
        type: '2P',
        code: `,${formCode}`,
        value: `${formNames[formCode] || formCode} [Form]`,
        name: 'Form Facet [P2]',
        book_page: '2.102'
      });
      rem = rem.substring(formMatch[0].length);
    }

    // Author epoch (e.g. J64, K08, L70, L75, M12, M28, M40, M61, M80, M88, N)
    const epochMatch = rem.match(/^([A-P]\d{0,2})/);
    if (epochMatch) {
      const epochCode = epochMatch[1];
      pills.push({
        type: '3P',
        code: epochCode,
        value: `Author Epoch: ${epochCode}`,
        name: 'Author Chronological Isolate [P3]',
        book_page: '1.91'
      });
      rem = rem.substring(epochMatch[0].length);
    }

    // Work number: ,51, ,52, ,53, ,1
    const workMatch = rem.match(/^,(\d+)/);
    if (workMatch) {
      const workCode = workMatch[1];
      pills.push({
        type: '4P',
        code: `,${workCode}`,
        value: `Work Number: ${workCode}`,
        name: 'Work Facet [P4]',
        book_page: '1.92'
      });
    }

    return pills;
  }

  // 3. General Compound PMEST Class Numbers
  // Extract Time facet (') if present
  let base = classNumber;
  let timeStr = null;
  const timeIdx = base.indexOf("'");
  if (timeIdx !== -1) {
    timeStr = base.substring(timeIdx);
    base = base.substring(0, timeIdx);
  }

  // Extract Space facet (.) if present
  let spaceStr = null;
  const spaceIdx = base.indexOf(".");
  if (spaceIdx !== -1) {
    spaceStr = base.substring(spaceIdx);
    base = base.substring(0, spaceIdx);
  }

  // Extract Main Class (1 to 5 chars at start before [:,;.] or lowercase CI)
  // Check multi-letter main classes like NA, ND, NQ, NR, LA, LB, LC, LL, KX311, D5133, B28, B33, etc.
  let mcCode = '';
  // Try longest matching prefix in MC_MAP
  const sortedMCs = Object.keys(MC_MAP).sort((a, b) => b.length - a.length);
  for (const mc of sortedMCs) {
    if (base.startsWith(mc)) {
      mcCode = mc;
      break;
    }
  }

  if (!mcCode) {
    // Default to first letter/digit
    const m = base.match(/^([A-Z0-9]+)/);
    mcCode = m ? m[1] : base[0];
  }

  const mcInfo = MC_MAP[mcCode] || { en: mcCode, hi: mcCode, page: 'Schedule' };
  pills.push({
    type: 'MC',
    code: mcCode,
    value: `${mcInfo.en} (${mcInfo.hi})`,
    name: 'Basic Class (मुख्य वर्ग)',
    book_page: mcInfo.page
  });

  let remainder = base.substring(mcCode.length);

  // Check Common Isolates (small letter attached directly e.g. Bv, Bk, Ck, E6m, Gv, Uf)
  const ciMatch = remainder.match(/^([a-z])(.*)$/);
  if (ciMatch) {
    const ciLetter = ciMatch[1];
    const ciInfo = CI_MAP[ciLetter] || { en: ciLetter, hi: ciLetter, page: '2.5' };
    pills.push({
      type: 'CI',
      code: ciLetter,
      value: `${ciInfo.en} (${ciInfo.hi})`,
      name: 'Common Isolate (सामान्य एकल)',
      book_page: ciInfo.page
    });
    remainder = ciMatch[2];
  }

  // Check Organ / Personality / Country before colon
  if (remainder && !remainder.startsWith(':') && !remainder.startsWith(';') && !remainder.startsWith(',')) {
    const pVal = remainder.match(/^([0-9A-Z]+)/);
    if (pVal) {
      const pCode = pVal[1];
      let pInfo = null;
      if (mcCode.startsWith('Z') || mcCode.startsWith('V') || mcCode.startsWith('W') || mcCode.startsWith('X') || mcCode.startsWith('Y')) {
        // In Law, History, Political Science, Economics, Space acts as Personality or direct host
        if (SPACE_MAP[pCode]) {
          pInfo = {
            en: `${SPACE_MAP[pCode].en} [Country / Region]`,
            hi: `${SPACE_MAP[pCode].hi} [देश / क्षेत्र]`,
            page: SPACE_MAP[pCode].page
          };
        }
      }
      if (!pInfo) {
        pInfo = MED_P_MAP[pCode] || { en: `Isolate ${pCode}`, hi: `एकल ${pCode}`, page: mcInfo.page };
      }

      pills.push({
        type: 'P',
        code: pCode,
        value: `${pInfo.en} (${pInfo.hi})`,
        name: 'Personality Facet [P]',
        book_page: pInfo.page
      });
      remainder = remainder.substring(pCode.length);
    }
  }

  // Parse segments with indicators :, ;, ,
  const segRegex = /([:;,])([0-9A-Za-z]+)/g;
  let match;
  let energyRound = 1;
  while ((match = segRegex.exec(remainder)) !== null) {
    const indicator = match[1];
    const val = match[2];

    if (indicator === ':') {
      const eKey = `:${val}`;
      const mcLetter = mcCode[0];
      const discMap = DISCIPLINE_ENERGY_MAPS[mcLetter] || DISCIPLINE_ENERGY_MAPS[mcCode];

      let eInfo = null;
      if (discMap) {
        eInfo = discMap[eKey] || discMap[`:${val[0]}`];
      }

      if (!eInfo) {
        const l1Key = `${mcCode}_${val}`;
        const l1Candidate = L1_BY_NUMBER.get(l1Key) || L1_BY_NUMBER.get(val);
        if (l1Candidate && (l1Candidate.slot === '[E]' || l1Candidate.slot === '[2E]')) {
          eInfo = { en: l1Candidate.term_en, hi: l1Candidate.term_hi, page: l1Candidate.book_page || mcInfo.page };
        }
      }

      if (!eInfo) {
        if (energyRound === 1) {
          eInfo = ENERGY_MAP[eKey] || ENERGY_MAP[`:${val[0]}`] || { en: `Energy :${val}`, hi: `ऊर्जा :${val}`, page: mcInfo.page };
        } else {
          eInfo = TREAT_2E_MAP[eKey] || TREAT_2E_MAP[`:${val[0]}`] || { en: `Therapeutics / Process :${val}`, hi: `प्रक्रिया :${val}`, page: mcInfo.page };
        }
      }

      if (energyRound === 1) {
        pills.push({
          type: 'E',
          code: `:${val}`,
          value: `${eInfo.en} (${eInfo.hi})`,
          name: 'Energy Facet [E]',
          book_page: eInfo.page
        });
        energyRound++;
      } else {
        pills.push({
          type: '2E',
          code: `:${val}`,
          value: `${eInfo.en} (${eInfo.hi})`,
          name: 'Second Round Energy [2E]',
          book_page: eInfo.page
        });
      }
    } else if (indicator === ',') {
      // Personality round 2 [2P] or branch of law
      let label = val;
      if (mcCode.startsWith('Z')) {
        const lawBranches = {
          '1': 'International Law (अन्तर्राष्ट्रीय विधि)',
          '2': 'Constitutional Law (संवैधानिक विधि)',
          '3': 'Contract Law (अनुबंध विधि)',
          '5': 'Criminal Law (आपराधिक विधि)',
          '51': 'Penal Code (दंड संहिता)',
          '8': 'Election Law (निर्वाचन विधि)'
        };
        label = lawBranches[val] || `Branch ${val}`;
      }
      pills.push({
        type: '2P',
        code: `,${val}`,
        value: label,
        name: 'Second Personality [2P]',
        book_page: mcInfo.page
      });
    } else if (indicator === ';') {
      pills.push({
        type: 'M',
        code: `;${val}`,
        value: `Matter / Substance (${val})`,
        name: 'Matter Facet [M]',
        book_page: mcInfo.page
      });
    }
  }

  // If there was an Energy isolate that contains [2P] inside like L:4251 (Malaria) or L:421 (TB)
  // Let's check if the Energy pill has compound digits like :4251
  for (let i = 0; i < pills.length; i++) {
    const p = pills[i];
    if (p.type === 'E' && p.code.startsWith(':4') && p.code.length > 2) {
      const sub = p.code.substring(2); // e.g. "251" or "21"
      const pathInfo = PATH_2P_MAP[sub] || PATH_2P_MAP[p.code.substring(1)] || { en: 'Pathology', hi: 'विकृति विज्ञान', page: '2.87' };
      // Split into :4 (Diseases) and [2P] sub (e.g. 21 TB, 251 Malaria)
      p.code = ':4';
      p.value = 'Diseases / Pathology (रोग / बीमारी)';
      pills.splice(i + 1, 0, {
        type: '2P',
        code: sub,
        value: `${pathInfo.en} (${pathInfo.hi})`,
        name: 'Second Personality [2P]',
        book_page: pathInfo.page
      });
      break;
    }
  }

  // Space Facet (.)
  if (spaceStr) {
    const sDigits = spaceStr.substring(1);
    const sInfo = SPACE_MAP[sDigits] || { en: `Space ${sDigits}`, hi: `स्थान ${sDigits}`, page: '2.8' };
    pills.push({
      type: 'S',
      code: `.${sDigits}`,
      value: `${sInfo.en} (${sInfo.hi})`,
      name: 'Space Facet [S] (स्थान पक्ष)',
      book_page: sInfo.page
    });
  }

  // Time Facet (')
  if (timeStr) {
    const tDigits = timeStr.substring(1);
    let timeLabel = `Time ${tDigits}`;
    if (tDigits.startsWith('P')) {
      timeLabel = `21st Century (20${tDigits.substring(1) || '00s'})`;
    } else if (tDigits.startsWith('N')) {
      timeLabel = `20th Century (19${tDigits.substring(1) || '00s'})`;
    } else if (tDigits.startsWith('M')) {
      timeLabel = `19th Century (18${tDigits.substring(1) || '00s'})`;
    } else if (tDigits.startsWith('L')) {
      timeLabel = `18th Century (17${tDigits.substring(1) || '00s'})`;
    }
    pills.push({
      type: 'T',
      code: `'${tDigits}`,
      value: timeLabel,
      name: 'Time Facet [T] (काल पक्ष)',
      book_page: '2.7'
    });
  }

  return pills;
}
