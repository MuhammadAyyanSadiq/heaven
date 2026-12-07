import { ExamSession, PastPaper, Qualification } from '../types/cambridge';

export interface OLevelTopicSpec {
  id: string;
  qualification: Qualification;
  subject: string;
  syllabusCode: string;
  chapterNumber: string;
  topicName: string;
  paperFocus: string;
  keyConcepts: string[];
}

export interface PaperComponentSpec {
  paperNumber: string;
  titleSuffix: string;
  variants: string[];
  durationMinutes: number;
  totalMarks: number;
  topicsCovered: string[];
}

export interface SubjectMasterSpec {
  subject: string;
  qualification: Qualification;
  syllabusCode: string;
  board: 'Cambridge Assessment International Education (CAIE)';
  years: number[];
  sessions: ExamSession[];
  components: PaperComponentSpec[];
  topics: Array<{
    chapterNumber: string;
    topicName: string;
    paperFocus: string;
    keyConcepts: string[];
  }>;
}

const YEARS_2012_2025 = [2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012];
const SESSIONS_O_LEVEL: ExamSession[] = ['May/June', 'Oct/Nov'];
const SESSIONS_IGCSE: ExamSession[] = ['Feb/March', 'May/June', 'Oct/Nov'];

// Shared official syllabus topic lists for twin O Level / IGCSE syllabuses
const TOPICS_MATH = [
  { chapterNumber: '01', topicName: 'Number, Fractions, Percentages, Ratio & Bounds', paperFocus: 'All Papers', keyConcepts: ['HCF & LCM', 'Reverse percentages', 'Compound interest', 'Upper & lower bounds'] },
  { chapterNumber: '02', topicName: 'Standard Form, Indices & Surds', paperFocus: 'All Papers', keyConcepts: ['Laws of indices', 'Fractional & negative powers', 'Scientific notation arithmetic'] },
  { chapterNumber: '03', topicName: 'Algebraic Manipulation, Fractions & Formulae', paperFocus: 'All Papers', keyConcepts: ['Expansion & factorisation', 'Algebraic fractions', 'Changing the subject'] },
  { chapterNumber: '04', topicName: 'Linear, Simultaneous & Quadratic Equations', paperFocus: 'All Papers', keyConcepts: ['Completing the square', 'Quadratic formula', 'Simultaneous equations'] },
  { chapterNumber: '05', topicName: 'Inequalities & Linear Programming Regions', paperFocus: 'All Papers', keyConcepts: ['Number line inequalities', 'Shading regions', 'Integer solutions'] },
  { chapterNumber: '06', topicName: 'Sequences & Patterns', paperFocus: 'All Papers', keyConcepts: ['nth term linear, quadratic & cubic', 'Geometric sequences'] },
  { chapterNumber: '07', topicName: 'Functions, Graph Sketching & Kinematics Graphs', paperFocus: 'Paper 2 / Paper 4', keyConcepts: ['f(x) notation', 'Inverse & composite functions', 'Distance-time & speed-time graphs'] },
  { chapterNumber: '08', topicName: 'Coordinate Geometry', paperFocus: 'All Papers', keyConcepts: ['Gradient & y=mx+c', 'Midpoint & length', 'Parallel & perpendicular lines'] },
  { chapterNumber: '09', topicName: 'Geometry, Polygons, Similarity & Circle Theorems', paperFocus: 'All Papers', keyConcepts: ['Parallel lines', 'Interior/exterior angles', 'Circle theorems & tangents', 'Congruence'] },
  { chapterNumber: '10', topicName: 'Mensuration (Arcs, Sectors, Cones, Spheres & Frustums)', paperFocus: 'All Papers', keyConcepts: ['Arc length & sector area', 'Cones, spheres, pyramids', 'Similar solids volume ratio'] },
  { chapterNumber: '11', topicName: 'Trigonometry & Bearings (2D & 3D)', paperFocus: 'Paper 2 / Paper 4', keyConcepts: ['SOHCAHTOA', 'Sine & Cosine rules', 'Area = ½ab sin C', 'Bearings & 3D angles'] },
  { chapterNumber: '12', topicName: 'Vectors & Transformations', paperFocus: 'All Papers', keyConcepts: ['Column vectors', 'Vector proofs', 'Reflection, rotation, translation, enlargement'] },
  { chapterNumber: '13', topicName: 'Sets, Venn Diagrams & Probability', paperFocus: 'All Papers', keyConcepts: ['Set notation', 'Tree diagrams', 'Conditional probability'] },
  { chapterNumber: '14', topicName: 'Statistics, Histograms & Cumulative Frequency', paperFocus: 'All Papers', keyConcepts: ['Mean, median, mode', 'Frequency density', 'Quartiles & IQR'] },
];

const TOPICS_ADD_MATH = [
  { chapterNumber: '01', topicName: 'Functions (Domain, Range, Composite & Inverse)', paperFocus: 'Paper 1 & 2', keyConcepts: ['One-to-one functions', 'Domain/range restrictions', 'Graph of f⁻¹(x)'] },
  { chapterNumber: '02', topicName: 'Quadratic Functions & Discriminant', paperFocus: 'Paper 1 & 2', keyConcepts: ['b² - 4ac conditions', 'Completing the square', 'Quadratic inequalities'] },
  { chapterNumber: '03', topicName: 'Equations, Inequalities & Modulus Graphs', paperFocus: 'Paper 1 & 2', keyConcepts: ['|f(x)| sketching', 'Solving modulus equations'] },
  { chapterNumber: '04', topicName: 'Indices & Surds', paperFocus: 'Paper 1 & 2', keyConcepts: ['Rationalising denominators', 'Surd equations'] },
  { chapterNumber: '05', topicName: 'Factors & Remainder Theorem of Polynomials', paperFocus: 'Paper 1 & 2', keyConcepts: ['Cubic factorisation', 'Remainder theorem', 'Polynomial division'] },
  { chapterNumber: '06', topicName: 'Simultaneous Equations (Linear & Non-Linear)', paperFocus: 'Paper 1 & 2', keyConcepts: ['Line-curve intersections', 'Tangent condition'] },
  { chapterNumber: '07', topicName: 'Logarithmic & Exponential Functions', paperFocus: 'Paper 1 & 2', keyConcepts: ['Laws of logs', 'Change of base', 'e^x & ln x equations'] },
  { chapterNumber: '08', topicName: 'Straight Line Graphs (Linear Law)', paperFocus: 'Paper 2', keyConcepts: ['Transforming curves to Y = mX + c', 'Finding constants from gradient & intercept'] },
  { chapterNumber: '09', topicName: 'Circular Measure (Radians, Arc & Sector)', paperFocus: 'Paper 1 & 2', keyConcepts: ['s = rθ', 'A = ½r²θ', 'Segment area'] },
  { chapterNumber: '10', topicName: 'Trigonometric Identities & Equations', paperFocus: 'Paper 1 & 2', keyConcepts: ['sec, cosec, cot', 'Pythagorean identities', 'Solving in radians & degrees'] },
  { chapterNumber: '11', topicName: 'Permutations & Combinations', paperFocus: 'Paper 1 & 2', keyConcepts: ['nPr & nCr', 'Restricted arrangements', 'Selection problems'] },
  { chapterNumber: '12', topicName: 'Series, Binomial Theorem, AP & GP', paperFocus: 'Paper 2', keyConcepts: ['Binomial expansion', 'Arithmetic & Geometric progressions', 'Sum to infinity'] },
  { chapterNumber: '13', topicName: 'Vectors in Two Dimensions & Relative Velocity', paperFocus: 'Paper 2', keyConcepts: ['Unit vectors', 'Position vectors', 'Relative velocity triangles'] },
  { chapterNumber: '14', topicName: 'Differentiation, Integration & Kinematics', paperFocus: 'Paper 1 & 2', keyConcepts: ['Product/Quotient/Chain rules', 'Connected rates', 'Area under curve', 'v = ds/dt, a = dv/dt'] },
];

const TOPICS_PHYSICS = [
  { chapterNumber: '01', topicName: 'Physical Quantities, Units & Measurement', paperFocus: 'Theory & Practical/ATP', keyConcepts: ['Scalars & vectors', 'Vernier calipers & micrometer', 'Pendulum period'] },
  { chapterNumber: '02', topicName: 'Kinematics & Motion Graphs', paperFocus: 'MCQ & Theory', keyConcepts: ['Speed-time & distance-time graphs', 'Uniform acceleration', 'Terminal velocity'] },
  { chapterNumber: '03', topicName: 'Dynamics, Newton’s Laws & Circular Motion', paperFocus: 'MCQ & Theory', keyConcepts: ['F = ma', 'Centripetal force', 'Hooke’s law'] },
  { chapterNumber: '04', topicName: 'Mass, Weight, Density & Turning Effects', paperFocus: 'MCQ & Theory', keyConcepts: ['Moments & equilibrium', 'Centre of gravity', 'Density measurements'] },
  { chapterNumber: '05', topicName: 'Momentum & Impulse', paperFocus: 'MCQ & Theory', keyConcepts: ['p = mv', 'Conservation of momentum', 'Impulse = FΔt'] },
  { chapterNumber: '06', topicName: 'Work, Energy, Power & Pressure', paperFocus: 'MCQ & Theory', keyConcepts: ['KE & GPE conservation', 'Efficiency', 'Liquid pressure p = ρgh & manometers'] },
  { chapterNumber: '07', topicName: 'Kinetic Particle Model of Matter', paperFocus: 'MCQ & Theory', keyConcepts: ['Brownian motion', 'Boyle’s law pV = constant', 'Evaporation cooling'] },
  { chapterNumber: '08', topicName: 'Thermal Properties & Specific Heat Capacity', paperFocus: 'MCQ & Theory', keyConcepts: ['Q = mcΔT', 'Thermal expansion', 'Melting & boiling curves'] },
  { chapterNumber: '09', topicName: 'Transfer of Thermal Energy', paperFocus: 'MCQ & Theory', keyConcepts: ['Conduction', 'Convection', 'Infrared radiation & emitters'] },
  { chapterNumber: '10', topicName: 'General Wave Properties', paperFocus: 'MCQ & Theory', keyConcepts: ['v = fλ', 'Transverse vs longitudinal', 'Reflection, refraction & diffraction'] },
  { chapterNumber: '11', topicName: 'Light, Refraction, Lenses & EM Spectrum', paperFocus: 'All Papers', keyConcepts: ['Snell’s law', 'Total internal reflection', 'Ray diagrams for converging lenses'] },
  { chapterNumber: '12', topicName: 'Sound Waves & Ultrasound', paperFocus: 'MCQ & Theory', keyConcepts: ['Echoes', 'Pitch & loudness', 'CRO traces'] },
  { chapterNumber: '13', topicName: 'Magnetism & Static Electricity', paperFocus: 'MCQ & Theory', keyConcepts: ['Magnetic fields', 'Induced charge', 'Electric field lines'] },
  { chapterNumber: '14', topicName: 'Current Electricity, Resistance & D.C. Circuits', paperFocus: 'All Papers', keyConcepts: ['V = IR', 'Thermistors & LDRs', 'Potential dividers', 'Series & parallel rules'] },
  { chapterNumber: '15', topicName: 'Practical Electricity & Safety', paperFocus: 'MCQ & Theory', keyConcepts: ['P = IV', 'E = IVt & kWh', 'Fuses, earthing & double insulation'] },
  { chapterNumber: '16', topicName: 'Electromagnetism, Motors & Transformers', paperFocus: 'MCQ & Theory', keyConcepts: ['Fleming’s left-hand rule', 'Electromagnetic induction', 'Transformers Vp/Vs = Np/Ns'] },
  { chapterNumber: '17', topicName: 'Nuclear Physics & Radioactivity', paperFocus: 'MCQ & Theory', keyConcepts: ['Alpha, beta, gamma', 'Nuclear equations', 'Half-life & background radiation'] },
  { chapterNumber: '18', topicName: 'Space Physics (Solar System, Stars & Cosmology)', paperFocus: 'MCQ & Theory', keyConcepts: ['Orbital speed', 'Life cycle of stars', 'Redshift & Big Bang'] },
  { chapterNumber: '19', topicName: 'Experimental Design & Alternative to Practical', paperFocus: 'Practical / ATP', keyConcepts: ['Parallax avoidance', 'Line of best fit', 'Percentage difference limits'] },
];

const TOPICS_CHEMISTRY = [
  { chapterNumber: '01', topicName: 'States of Matter & Diffusion', paperFocus: 'MCQ & Theory', keyConcepts: ['Kinetic particle theory', 'Heating/cooling curves', 'Gas diffusion rates'] },
  { chapterNumber: '02', topicName: 'Atomic Structure, Isotopes & Chemical Bonding', paperFocus: 'MCQ & Theory', keyConcepts: ['Ionic, covalent, metallic', 'Dot-and-cross diagrams', 'Diamond, graphite & SiO₂'] },
  { chapterNumber: '03', topicName: 'Stoichiometry, Moles & Titrations', paperFocus: 'All Papers', keyConcepts: ['Empirical formula', 'n = cV', '24 dm³ gas volume', 'Percentage yield & purity'] },
  { chapterNumber: '04', topicName: 'Electrochemistry & Hydrogen-Oxygen Fuel Cells', paperFocus: 'MCQ & Theory', keyConcepts: ['Electrolytic half-equations', 'Concentrated vs dilute NaCl', 'Electroplating'] },
  { chapterNumber: '05', topicName: 'Chemical Energetics (Enthalpy & Bond Energies)', paperFocus: 'MCQ & Theory', keyConcepts: ['Exothermic vs endothermic', 'Reaction pathway diagrams', 'ΔH from bond energies'] },
  { chapterNumber: '06', topicName: 'Rate of Reaction & Redox Reactions', paperFocus: 'All Papers', keyConcepts: ['Collision theory', 'Catalysts & surface area', 'Oxidation numbers & redox agents'] },
  { chapterNumber: '07', topicName: 'Reversible Reactions, Haber & Contact Processes', paperFocus: 'MCQ & Theory', keyConcepts: ['Le Chatelier’s principle', 'Compromise T & P conditions'] },
  { chapterNumber: '08', topicName: 'Acids, Bases, Oxides & Salt Preparation', paperFocus: 'All Papers', keyConcepts: ['Proton donors/acceptors', 'Amphoteric oxides', 'Titration vs precipitation vs excess solid'] },
  { chapterNumber: '09', topicName: 'The Periodic Table (Groups I, VII & Transition)', paperFocus: 'MCQ & Theory', keyConcepts: ['Alkali metal trends', 'Halogen displacement', 'Transition metal properties'] },
  { chapterNumber: '10', topicName: 'Metals, Extraction & Corrosion Protection', paperFocus: 'MCQ & Theory', keyConcepts: ['Reactivity series', 'Blast furnace iron extraction', 'Aluminium electrolysis & galvanising'] },
  { chapterNumber: '11', topicName: 'Chemistry of the Environment (Water & Air)', paperFocus: 'MCQ & Theory', keyConcepts: ['Water treatment', 'Greenhouse gases', 'Catalytic converters & acid rain'] },
  { chapterNumber: '12', topicName: 'Organic Chemistry & Polymers', paperFocus: 'MCQ & Theory', keyConcepts: ['Alkanes, alkenes, alcohols, carboxylic acids', 'Esterification', 'Addition & condensation polymers'] },
  { chapterNumber: '13', topicName: 'Experimental Techniques & Qualitative Analysis', paperFocus: 'Practical / ATP', keyConcepts: ['Chromatography Rf', 'Distillation & crystallisation', 'Cation, anion & gas identification'] },
];

const TOPICS_BIOLOGY = [
  { chapterNumber: '01', topicName: 'Cell Structure, Specialisation & Magnification', paperFocus: 'All Papers', keyConcepts: ['Organelles & functions', 'Magnification = image/actual', 'Specialised cells'] },
  { chapterNumber: '02', topicName: 'Classification & Dichotomous Keys', paperFocus: 'MCQ & Theory', keyConcepts: ['Five kingdoms', 'Vertebrates & arthropods', 'Binomial naming'] },
  { chapterNumber: '03', topicName: 'Diffusion, Osmosis & Active Transport', paperFocus: 'All Papers', keyConcepts: ['Water potential gradient', 'Plasmolysis & turgor', 'Active carrier proteins'] },
  { chapterNumber: '04', topicName: 'Biological Molecules & Food Tests', paperFocus: 'All Papers', keyConcepts: ['Benedict’s, Biuret, Ethanol, Iodine tests', 'DNA double helix'] },
  { chapterNumber: '05', topicName: 'Enzymes & Denaturation', paperFocus: 'All Papers', keyConcepts: ['Active site complementarity', 'Temperature & pH graphs'] },
  { chapterNumber: '06', topicName: 'Plant Nutrition & Photosynthesis', paperFocus: 'MCQ & Theory', keyConcepts: ['Limiting factors', 'Leaf cross-section', 'Nitrate & magnesium deficiency'] },
  { chapterNumber: '07', topicName: 'Transport in Flowering Plants (Xylem & Phloem)', paperFocus: 'All Papers', keyConcepts: ['Transpiration stream', 'Potometer experiments', 'Translocation'] },
  { chapterNumber: '08', topicName: 'Human Nutrition & Digestion', paperFocus: 'MCQ & Theory', keyConcepts: ['Alimentary canal enzymes', 'Bile emulsification', 'Villi absorption'] },
  { chapterNumber: '09', topicName: 'Human Gas Exchange & Respiration', paperFocus: 'MCQ & Theory', keyConcepts: ['Alveoli adaptations', 'Breathing mechanics', 'Aerobic vs anaerobic & oxygen debt'] },
  { chapterNumber: '10', topicName: 'Transport in Humans (Heart, Vessels & Blood)', paperFocus: 'MCQ & Theory', keyConcepts: ['Double circulation', 'Cardiac cycle', 'Phagocytes, lymphocytes & clotting'] },
  { chapterNumber: '11', topicName: 'Disease, Immunity & Vaccination', paperFocus: 'MCQ & Theory', keyConcepts: ['Pathogen transmission', 'Active vs passive immunity', 'Antibiotic resistance'] },
  { chapterNumber: '12', topicName: 'Excretion & Homeostasis', paperFocus: 'MCQ & Theory', keyConcepts: ['Nephron ultrafiltration & reabsorption', 'Insulin/glucagon', 'Thermoregulation'] },
  { chapterNumber: '13', topicName: 'Coordination, Nervous System & Eye', paperFocus: 'MCQ & Theory', keyConcepts: ['Reflex arc & synapse', 'Accommodation & pupil reflex', 'Auxin tropisms'] },
  { chapterNumber: '14', topicName: 'Reproduction in Plants & Humans', paperFocus: 'MCQ & Theory', keyConcepts: ['Insect vs wind pollination', 'Menstrual cycle hormones', 'Placenta'] },
  { chapterNumber: '15', topicName: 'Inheritance, Genetics & Natural Selection', paperFocus: 'MCQ & Theory', keyConcepts: ['Mitosis vs meiosis', 'Monohybrid & codominance crosses', 'Natural selection'] },
  { chapterNumber: '16', topicName: 'Biotechnology, Genetic Modification & Ecology', paperFocus: 'MCQ & Theory', keyConcepts: ['Insulin genetic engineering', 'Carbon & nitrogen cycles', 'Eutrophication'] },
];

const TOPICS_CS = [
  { chapterNumber: '01', topicName: 'Data Representation (Binary, Hex, Two’s Complement & Media)', paperFocus: 'Paper 1', keyConcepts: ['Overflow', 'Logical shifts', 'Sound & bitmap file sizes', 'Lossless vs lossy compression'] },
  { chapterNumber: '02', topicName: 'Data Transmission, Error Detection & Encryption', paperFocus: 'Paper 1', keyConcepts: ['Packet switching', 'Parity, checksum & ARQ', 'Symmetric vs asymmetric encryption'] },
  { chapterNumber: '03', topicName: 'Computer Architecture & Hardware', paperFocus: 'Paper 1', keyConcepts: ['Fetch-Execute cycle & registers', 'Sensors & actuators', 'Primary vs secondary storage', 'MAC & IP addresses'] },
  { chapterNumber: '04', topicName: 'Software, Interrupts & Translators', paperFocus: 'Paper 1', keyConcepts: ['OS functions', 'Interrupts', 'Compiler vs interpreter', 'IDEs'] },
  { chapterNumber: '05', topicName: 'The Internet, Cyber Security & Blockchain', paperFocus: 'Paper 1', keyConcepts: ['HTTP/HTTPS & DNS', 'Cookies', 'Malware, phishing & firewalls'] },
  { chapterNumber: '06', topicName: 'Automated & Emerging Technologies (AI & Robotics)', paperFocus: 'Paper 1', keyConcepts: ['Microprocessor feedback loops', 'Expert systems & machine learning'] },
  { chapterNumber: '07', topicName: 'Algorithm Design, Flowcharts & Trace Tables', paperFocus: 'Paper 2', keyConcepts: ['Linear search & bubble sort', 'Validation & verification', 'Dry-run trace tables'] },
  { chapterNumber: '08', topicName: 'Programming & Cambridge Pseudocode (15-Mark Scenario)', paperFocus: 'Paper 2', keyConcepts: ['1D/2D arrays', 'Procedures & functions', 'File handling'] },
  { chapterNumber: '09', topicName: 'Databases & SQL Queries', paperFocus: 'Paper 2', keyConcepts: ['Primary keys & data types', 'SELECT, FROM, WHERE, ORDER BY, SUM, COUNT'] },
  { chapterNumber: '10', topicName: 'Boolean Logic Gates & Truth Tables', paperFocus: 'Paper 2', keyConcepts: ['NOT, AND, OR, NAND, NOR, XOR', 'Logic circuit diagrams & expressions'] },
];

const TOPICS_ECONOMICS = [
  { chapterNumber: '01', topicName: 'The Basic Economic Problem & PPC', paperFocus: 'Paper 1 & 2', keyConcepts: ['Scarcity', 'Factors of production', 'Opportunity cost', 'PPC shifts'] },
  { chapterNumber: '02', topicName: 'Demand, Supply, Elasticity & Market Failure', paperFocus: 'Paper 1 & 2', keyConcepts: ['PED & PES', 'Externalities & merit/demerit goods', 'Subsidies & indirect taxes'] },
  { chapterNumber: '03', topicName: 'Microeconomic Decision Makers (Money, Labour & Firms)', paperFocus: 'Paper 1 & 2', keyConcepts: ['Commercial vs central banks', 'Trade unions', 'Economies of scale', 'Monopoly vs competition'] },
  { chapterNumber: '04', topicName: 'Government & the Macroeconomy', paperFocus: 'Paper 1 & 2', keyConcepts: ['Fiscal, monetary & supply-side policies', 'Inflation (CPI)', 'Unemployment & GDP growth'] },
  { chapterNumber: '05', topicName: 'Economic Development & Living Standards', paperFocus: 'Paper 1 & 2', keyConcepts: ['HDI', 'Absolute vs relative poverty', 'Population pyramids'] },
  { chapterNumber: '06', topicName: 'International Trade, Exchange Rates & Balance of Payments', paperFocus: 'Paper 1 & 2', keyConcepts: ['Specialisation', 'Tariffs & quotas', 'Floating exchange rates', 'Current account'] },
];

const TOPICS_BUSINESS = [
  { chapterNumber: '01', topicName: 'Understanding Business Activity & Ownership', paperFocus: 'Paper 1 & 2', keyConcepts: ['Added value', 'Sole traders, partnerships, Ltd, plc', 'Stakeholders'] },
  { chapterNumber: '02', topicName: 'People in Business, Motivation & Structure', paperFocus: 'Paper 1 & 2', keyConcepts: ['Maslow, Taylor, Herzberg', 'Span of control', 'Recruitment & training'] },
  { chapterNumber: '03', topicName: 'Marketing Research & Marketing Mix (4Ps)', paperFocus: 'Paper 1 & 2', keyConcepts: ['Market segmentation', 'Product life cycle', 'Pricing strategies & promotion'] },
  { chapterNumber: '04', topicName: 'Operations Management & Quality Control', paperFocus: 'Paper 1 & 2', keyConcepts: ['Job, batch, flow production', 'Lean production & JIT', 'Break-even charts'] },
  { chapterNumber: '05', topicName: 'Financial Information, Cash Flow & Ratios', paperFocus: 'Paper 1 & 2', keyConcepts: ['Sources of finance', 'Cash-flow forecasts', 'Income statement & ROCE/Liquidity'] },
  { chapterNumber: '06', topicName: 'External Influences, Ethics & Globalisation', paperFocus: 'Paper 1 & 2', keyConcepts: ['Interest/tax/exchange rates', 'Multinationals', 'Sustainability'] },
];

const TOPICS_ACCOUNTING = [
  { chapterNumber: '01', topicName: 'Fundamentals & Double-Entry Bookkeeping', paperFocus: 'Paper 1 & 2', keyConcepts: ['Accounting equation', 'Debits & credits', 'Ledgers'] },
  { chapterNumber: '02', topicName: 'Books of Prime Entry & Cash Books', paperFocus: 'Paper 1 & 2', keyConcepts: ['3-column cash book', 'Petty cash imprest', 'Sales/purchases journals'] },
  { chapterNumber: '03', topicName: 'Verification, Bank Reconciliation & Control Accounts', paperFocus: 'Paper 1 & 2', keyConcepts: ['Errors not affecting trial balance', 'Suspense account', 'Sales/Purchases ledger control'] },
  { chapterNumber: '04', topicName: 'Accruals, Prepayments, Depreciation & Irrecoverable Debts', paperFocus: 'Paper 1 & 2', keyConcepts: ['Straight-line & reducing balance', 'Provision for doubtful debts', 'Year-end adjustments'] },
  { chapterNumber: '05', topicName: 'Financial Statements (Sole Traders, Partnerships, Ltd & Clubs)', paperFocus: 'Paper 2', keyConcepts: ['Income statement', 'Statement of financial position', 'Appropriation & manufacturing accounts'] },
  { chapterNumber: '06', topicName: 'Incomplete Records, Accounting Ratios & Principles', paperFocus: 'Paper 1 & 2', keyConcepts: ['Mark-up & margin', 'ROCE, liquid ratio, inventory turnover', 'Prudence, accruals & consistency'] },
];

const TOPICS_PAK_STUDIES = [
  { chapterNumber: '01', topicName: 'Decline of the Mughals & Religious Reformers (1707–1857)', paperFocus: 'Paper 1', keyConcepts: ['Shah Waliullah, Syed Ahmad Barelvi, Haji Shariatullah', 'East India Company'] },
  { chapterNumber: '02', topicName: 'War of Independence 1857 & Sir Syed Ahmad Khan', paperFocus: 'Paper 1', keyConcepts: ['Causes & failure of 1857', 'Aligarh Movement', 'Two-Nation Theory'] },
  { chapterNumber: '03', topicName: 'Pakistan Movement (1905–1947)', paperFocus: 'Paper 1', keyConcepts: ['Partition of Bengal, Simla Deputation, Lucknow Pact', 'Khilafat Movement, 14 Points, 1940 Resolution, 3rd June Plan'] },
  { chapterNumber: '04', topicName: 'Early Problems & Constitutional History (1947–1999)', paperFocus: 'Paper 1', keyConcepts: ['Refugee & Kashmir crises', '1956, 1962, 1973 Constitutions', 'Foreign relations'] },
  { chapterNumber: '05', topicName: 'Topography, Climate & Water Resources of Pakistan', paperFocus: 'Paper 2', keyConcepts: ['Northern Mountains, Indus Plain, Balochistan Plateau', 'Monsoons & Western Depressions', 'Dams, barrages & karez'] },
  { chapterNumber: '06', topicName: 'Agriculture, Livestock & Forests', paperFocus: 'Paper 2', keyConcepts: ['Kharif vs Rabi crops', 'Waterlogging & salinity', 'Sustainable forestry'] },
  { chapterNumber: '07', topicName: 'Mineral, Power Resources, Industry, Transport & Population', paperFocus: 'Paper 2', keyConcepts: ['HEP vs thermal vs solar', 'Cotton textile, steel, sugar industries', 'CPEC, ports & population pyramids'] },
];

const TOPICS_ISLAMIYAT = [
  { chapterNumber: '01', topicName: 'Quranic Passages (1–15): Allah in Himself, Creation & Messengers', paperFocus: 'Paper 1', keyConcepts: ['Ayat al-Kursi, Surah Al-An’am, Al-Ikhlas, Al-Fatihah', 'Part (a) theme & Part (b) relevance'] },
  { chapterNumber: '02', topicName: 'History, Revelation & Compilation of the Holy Quran', paperFocus: 'Paper 1', keyConcepts: ['First revelation', 'Compilation under Hazrat Abu Bakr & Hazrat Uthman (RA)', 'Sources of Islamic Law'] },
  { chapterNumber: '03', topicName: 'Life & Importance of Prophet Muhammad (PBUH) — Makkan & Madinan Periods', paperFocus: 'Paper 1', keyConcepts: ['Persecutions, Migration to Abyssinia & Madina', 'Battles of Badr, Uhud, Trench', 'Treaty of Hudaybiyyah & Conquest of Makka'] },
  { chapterNumber: '04', topicName: 'The First Islamic Community (Wives, Ten Blessed Companions, Scribes)', paperFocus: 'Paper 1', keyConcepts: ['Mothers of the Faithful', 'Ashara Mubasharah', 'Emigrants & Helpers'] },
  { chapterNumber: '05', topicName: 'Hadiths (1–20) & History/Authentication of Hadith', paperFocus: 'Paper 2', keyConcepts: ['Isnad & Matn', 'Sihah Sittah', 'Individual & communal conduct'] },
  { chapterNumber: '06', topicName: 'The Rightly Guided Caliphs (Khulafa-e-Rashideen)', paperFocus: 'Paper 2', keyConcepts: ['Hazrat Abu Bakr, Umar, Uthman & Ali (RA)', 'Administration & challenges'] },
  { chapterNumber: '07', topicName: 'Articles of Faith & Pillars of Islam', paperFocus: 'Paper 2', keyConcepts: ['Tawhid, Angels, Books, Prophets, Day of Judgement, Predestination', 'Shahadah, Salat, Sawm, Zakat, Hajj'] },
];

const TOPICS_GEOGRAPHY = [
  { chapterNumber: '01', topicName: 'Population Dynamics, Migration & Urbanisation', paperFocus: 'Paper 1', keyConcepts: ['Demographic Transition Model', 'Push/pull migration', 'Urban sprawl'] },
  { chapterNumber: '02', topicName: 'Plate Tectonics, Rivers, Coasts & Weather', paperFocus: 'Paper 1', keyConcepts: ['Earthquakes & volcanoes', 'Meanders, deltas & coastal erosion', 'Tropical rainforests & deserts'] },
  { chapterNumber: '03', topicName: 'Development, Food Production, Industry & Energy', paperFocus: 'Paper 1', keyConcepts: ['NICs & TNCs', 'Tourism & sustainable development'] },
  { chapterNumber: '04', topicName: 'Map Skills & Geographical Investigations', paperFocus: 'Paper 2 & 4', keyConcepts: ['Contour interpretation', 'Bearings & scale', 'Fieldwork hypotheses'] },
];

const TOPICS_COMBINED_SCIENCE = [
  { chapterNumber: '01', topicName: 'Combined Physics (Motion, Energy, Waves & Circuits)', paperFocus: 'All Papers', keyConcepts: ['Force & energy', 'Refraction', 'Ohm’s law & domestic safety'] },
  { chapterNumber: '02', topicName: 'Combined Chemistry (Bonding, Moles, Metals & Organics)', paperFocus: 'All Papers', keyConcepts: ['Periodic trends', 'Neutralisation', 'Alkanes & alkenes'] },
  { chapterNumber: '03', topicName: 'Combined Biology (Cells, Enzymes, Transport & Inheritance)', paperFocus: 'All Papers', keyConcepts: ['Osmosis', 'Photosynthesis', 'Human circulation & genetics'] },
];

const TOPICS_SOCIOLOGY = [
  { chapterNumber: '01', topicName: 'Theory & Sociological Research Methods', paperFocus: 'Paper 1', keyConcepts: ['Positivism vs interpretivism', 'Questionnaires, interviews & observation'] },
  { chapterNumber: '02', topicName: 'Culture, Identity, Socialisation & Inequality', paperFocus: 'Paper 1', keyConcepts: ['Functionalism, Marxism, Feminism', 'Class, gender & ethnicity'] },
  { chapterNumber: '03', topicName: 'Family, Education, Crime & Media', paperFocus: 'Paper 2', keyConcepts: ['Nuclear vs extended families', 'Meritocracy & hidden curriculum', 'Labelling theory'] },
];

const TOPICS_ENV_MGMT = [
  { chapterNumber: '01', topicName: 'Rocks, Minerals & Energy Resources', paperFocus: 'Paper 1 & 2', keyConcepts: ['Mining impacts & restoration', 'Fossil fuels vs renewables'] },
  { chapterNumber: '02', topicName: 'Agriculture, Soil Erosion & Water Management', paperFocus: 'Paper 1 & 2', keyConcepts: ['Sustainable farming', 'Eutrophication & desalination'] },
  { chapterNumber: '03', topicName: 'Oceans, Fisheries, Atmosphere & Human Population', paperFocus: 'Paper 1 & 2', keyConcepts: ['El Niño & overfishing', 'Ozone depletion & climate change'] },
];

const TOPICS_LITERATURE = [
  { chapterNumber: '01', topicName: 'Poetry Analysis (Form, Imagery, Tone & Stanza Structure)', paperFocus: 'Paper 1', keyConcepts: ['Metaphor, simile, caesura, enjambment', 'Critical appreciation'] },
  { chapterNumber: '02', topicName: 'Prose Analysis (Characterisation, Setting & Narrative Voice)', paperFocus: 'Paper 1', keyConcepts: ['Close textual quotation', 'Themes & authorial intention'] },
  { chapterNumber: '03', topicName: 'Drama (Stagecraft, Dramatic Irony & Conflict)', paperFocus: 'Paper 2', keyConcepts: ['Audience impact', 'Dialogue & tragedy/comedy structure'] },
  { chapterNumber: '04', topicName: 'Unseen Literary Commentary', paperFocus: 'Paper 2 / 3', keyConcepts: ['Annotating unseen prose & poetry', 'Structured analytical paragraphs'] },
];

const TOPICS_HISTORY = [
  { chapterNumber: '01', topicName: 'The Peace Treaties of 1919–23 & The League of Nations', paperFocus: 'Paper 1', keyConcepts: ['Treaty of Versailles', 'Manchuria & Abyssinia crises'] },
  { chapterNumber: '02', topicName: 'Collapse of International Peace & Causes of WWII', paperFocus: 'Paper 1', keyConcepts: ['Hitler’s foreign policy', 'Appeasement & Nazi-Soviet Pact'] },
  { chapterNumber: '03', topicName: 'The Cold War (1945–1991), Korea, Cuba & Vietnam', paperFocus: 'Paper 1 & 2', keyConcepts: ['Containment & Marshall Plan', 'Cuban Missile Crisis', 'Berlin Wall & USSR collapse'] },
  { chapterNumber: '04', topicName: 'Depth Studies & Source Evaluation (Paper 2)', paperFocus: 'Paper 2 & 4', keyConcepts: ['Utility & reliability of historical sources', 'Cross-referencing sources'] },
];

const TOPICS_GLOBAL_PERSPECTIVES = [
  { chapterNumber: '01', topicName: 'Evaluating Claims, Evidence, Bias & Vested Interest', paperFocus: 'Written Paper', keyConcepts: ['Primary vs secondary sources', 'Correlation vs causation'] },
  { chapterNumber: '02', topicName: 'Global, National & Local Perspectives Analysis', paperFocus: 'Written Paper', keyConcepts: ['Demographic change, climate, migration & technology', 'Evaluating courses of action'] },
  { chapterNumber: '03', topicName: 'Individual Research Report & Team Action Project', paperFocus: 'Coursework', keyConcepts: ['Research question framing', 'Reflective evaluation'] },
];

const TOPICS_FOOD_NUTRITION = [
  { chapterNumber: '01', topicName: 'Nutrients, Dietary Reference Values & Energy Balance', paperFocus: 'Paper 1', keyConcepts: ['Proteins, lipids, carbohydrates', 'Vitamins & minerals deficiency diseases'] },
  { chapterNumber: '02', topicName: 'Digestion, Food Groups & Meal Planning for Special Groups', paperFocus: 'Paper 1', keyConcepts: ['Dietary needs across life stages', 'Vegetarians & coeliac requirements'] },
  { chapterNumber: '03', topicName: 'Food Science, Cooking Methods, Preservation & Hygiene', paperFocus: 'Paper 1 & 2', keyConcepts: ['Heat transfer & gelatinisation', 'HACCP & food spoilage'] },
];

const TOPICS_TRAVEL_TOURISM = [
  { chapterNumber: '01', topicName: 'Key Concepts of Travel, Tourism & Global Destinations', paperFocus: 'Paper 1', keyConcepts: ['Inbound/outbound tourism', 'Seasonality & tourist motivation'] },
  { chapterNumber: '02', topicName: 'Managing Destinations, Sustainable Tourism & Impacts', paperFocus: 'Paper 1 & 2', keyConcepts: ['Economic, sociocultural & environmental impacts', 'Ecotourism'] },
  { chapterNumber: '03', topicName: 'Customer Service, Marketing & Promotion in Tourism', paperFocus: 'Paper 2', keyConcepts: ['SWOT/PEST analysis', 'Marketing mix in hospitality'] },
];

const TOPICS_DESIGN_TECH = [
  { chapterNumber: '01', topicName: 'Design Process, Ergonomics, Aesthetics & Sustainability', paperFocus: 'Paper 1', keyConcepts: ['Design briefs & specifications', '6 Rs of sustainability', 'Anthropometrics'] },
  { chapterNumber: '02', topicName: 'Materials (Timber, Metals, Polymers) & Manufacturing Processes', paperFocus: 'Paper 3', keyConcepts: ['CAD/CAM', 'Joining, forming & finishing'] },
  { chapterNumber: '03', topicName: 'Structures, Mechanisms & Electronic Control Systems', paperFocus: 'Paper 3 / 4', keyConcepts: ['Gears, pulleys, levers', 'Logic circuits, 555 timers & op-amps'] },
];

const TOPICS_AGRICULTURE = [
  { chapterNumber: '01', topicName: 'Soil Science, Fertility, Erosion & Water Conservation', paperFocus: 'Paper 1', keyConcepts: ['Soil pH & profiles', 'NPK fertilisers', 'Irrigation & drainage'] },
  { chapterNumber: '02', topicName: 'Crop Production, Photosynthesis, Pests & Weed Control', paperFocus: 'Paper 1', keyConcepts: ['Crop rotation', 'Biological vs chemical pest control'] },
  { chapterNumber: '03', topicName: 'Livestock Anatomy, Nutrition, Health & Farm Economics', paperFocus: 'Paper 1', keyConcepts: ['Ruminant vs non-ruminant digestion', 'Selective breeding & record keeping'] },
];

export const O_LEVEL_MASTER_CATALOGUE: SubjectMasterSpec[] = [
  {
    subject: 'Mathematics',
    qualification: 'O Level',
    syllabusCode: '4024',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Non-Calculator)', variants: ['11', '12', '13'], durationMinutes: 120, totalMarks: 80, topicsCovered: ['Number & Arithmetic', 'Standard Form & Estimation', 'Algebraic Manipulation', 'Indices & Inequalities', 'Geometry & Angle Properties', 'Transformations & Matrices', 'Probability & Statistics'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Structured)', variants: ['21', '22', '23'], durationMinutes: 150, totalMarks: 100, topicsCovered: ['Quadratic Equations & Graphs', 'Coordinate Geometry', 'Trigonometry & Bearings', 'Mensuration & Volume', 'Vectors in Two Dimensions', 'Functions & Kinematics Graphs', 'Cumulative Frequency & Histograms'] },
    ],
    topics: TOPICS_MATH,
  },
  {
    subject: 'Additional Mathematics',
    qualification: 'O Level',
    syllabusCode: '4037',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1', variants: ['11', '12'], durationMinutes: 120, totalMarks: 80, topicsCovered: ['Functions', 'Quadratic Functions', 'Polynomials', 'Circular Measure', 'Trigonometry', 'Differentiation'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2', variants: ['21', '22'], durationMinutes: 120, totalMarks: 80, topicsCovered: ['Logarithmic & Exponential Functions', 'Straight Line Graphs', 'Permutations & Combinations', 'Binomial Series', 'Vectors', 'Integration & Kinematics'] },
    ],
    topics: TOPICS_ADD_MATH,
  },
  {
    subject: 'Statistics',
    qualification: 'O Level',
    syllabusCode: '4040',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1', variants: ['12'], durationMinutes: 135, totalMarks: 100, topicsCovered: ['Data Collection & Sampling', 'Diagrams & Dispersion', 'Weighted Index Numbers', 'Standardised Rates'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2', variants: ['22'], durationMinutes: 135, totalMarks: 100, topicsCovered: ['Probability & Expectations', 'Linear Interpolation', 'Linear Scaling', 'Time Series & Moving Averages'] },
    ],
    topics: [
      { chapterNumber: '01', topicName: 'Sampling Methods & Statistical Diagrams', paperFocus: 'Paper 1', keyConcepts: ['Random, systematic & stratified sampling', 'Stem-and-leaf & histograms'] },
      { chapterNumber: '02', topicName: 'Averages, Standard Deviation & Scaling', paperFocus: 'Paper 1 & 2', keyConcepts: ['Grouped variance', 'Linear transformation of mean & SD'] },
      { chapterNumber: '03', topicName: 'Weighted Index Numbers & Crude/Standardised Rates', paperFocus: 'Paper 1', keyConcepts: ['Cost of living index', 'Standardised death rates'] },
      { chapterNumber: '04', topicName: 'Probability, Expectation & Time Series', paperFocus: 'Paper 2', keyConcepts: ['Mutually exclusive & independent events', 'Moving averages & seasonal variation'] },
    ],
  },
  {
    subject: 'Physics',
    qualification: 'O Level',
    syllabusCode: '5054',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Multiple Choice)', variants: ['11', '12'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Mechanics', 'Thermal Physics', 'Waves & Optics', 'Electricity & Magnetism', 'Nuclear & Space Physics'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Theory)', variants: ['21', '22'], durationMinutes: 105, totalMarks: 80, topicsCovered: ['Kinematics & Forces', 'Momentum & Energy', 'Thermal Capacity & Latent Heat', 'Refraction & Lenses', 'DC Circuits & Potential Dividers', 'Electromagnetism & Half-Life'] },
      { paperNumber: 'Paper 3', titleSuffix: 'Paper 3 (Practical Test)', variants: ['31', '32'], durationMinutes: 90, totalMarks: 40, topicsCovered: ['Experimental Measurement', 'Graph Plotting & Gradients', 'Optics & Circuit Practicals'] },
      { paperNumber: 'Paper 4', titleSuffix: 'Paper 4 (Alternative to Practical)', variants: ['41', '42'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Experimental Precautions', 'Parallax & Zero Error', 'Line of Best Fit', 'Percentage Uncertainty'] },
    ],
    topics: TOPICS_PHYSICS,
  },
  {
    subject: 'Chemistry',
    qualification: 'O Level',
    syllabusCode: '5070',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Multiple Choice)', variants: ['11', '12'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Atomic Structure & Bonding', 'Stoichiometry', 'Energetics & Rates', 'Periodic Table & Metals', 'Organic Chemistry'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Theory)', variants: ['21', '22'], durationMinutes: 105, totalMarks: 80, topicsCovered: ['Titration & Mole Calculations', 'Electrolysis', 'Haber & Contact Processes', 'Acids, Bases & Salts', 'Polymers & Esters'] },
      { paperNumber: 'Paper 3', titleSuffix: 'Paper 3 (Practical Test)', variants: ['31', '32'], durationMinutes: 90, totalMarks: 40, topicsCovered: ['Titration Practicals', 'Qualitative Ion Analysis', 'Rates & Thermochemistry Practicals'] },
      { paperNumber: 'Paper 4', titleSuffix: 'Paper 4 (Alternative to Practical)', variants: ['41', '42'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Burette & Pipette Readings', 'Gas Collection & Purity', 'Cation/Anion/Gas Tests'] },
    ],
    topics: TOPICS_CHEMISTRY,
  },
  {
    subject: 'Biology',
    qualification: 'O Level',
    syllabusCode: '5090',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Multiple Choice)', variants: ['11', '12'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Cells & Transport', 'Enzymes & Nutrition', 'Respiration & Coordination', 'Genetics & Ecology'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Theory)', variants: ['21', '22'], durationMinutes: 105, totalMarks: 80, topicsCovered: ['Enzyme Kinetics', 'Transpiration & Translocation', 'Human Heart & Kidney', 'Inheritance & Biotechnology'] },
      { paperNumber: 'Paper 3', titleSuffix: 'Paper 3 (Practical Test)', variants: ['31', '32'], durationMinutes: 90, totalMarks: 40, topicsCovered: ['Food Tests', 'Microscopy & Magnification', 'Osmosis & Enzyme Investigations'] },
      { paperNumber: 'Paper 4', titleSuffix: 'Paper 4 (Alternative to Practical)', variants: ['41', '42'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Biological Drawings', 'Magnification Calculations', 'Experimental Controls & Variables'] },
    ],
    topics: TOPICS_BIOLOGY,
  },
  {
    subject: 'Combined Science',
    qualification: 'O Level',
    syllabusCode: '5129',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Multiple Choice)', variants: ['11', '12'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Integrated Physics, Chemistry & Biology Core'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Theory)', variants: ['21', '22'], durationMinutes: 105, totalMarks: 100, topicsCovered: ['Mechanics & Electricity', 'Stoichiometry & Acids', 'Cells, Digestion & Ecology'] },
    ],
    topics: TOPICS_COMBINED_SCIENCE,
  },
  {
    subject: 'Computer Science',
    qualification: 'O Level',
    syllabusCode: '2210',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Computer Systems)', variants: ['11', '12'], durationMinutes: 105, totalMarks: 75, topicsCovered: ['Data Representation', 'Data Transmission', 'Hardware & Architecture', 'Software & OS', 'Internet & Cyber Security', 'Automated Systems'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Algorithms, Programming & Logic)', variants: ['21', '22'], durationMinutes: 105, totalMarks: 75, topicsCovered: ['Algorithm Design & Flowcharts', 'Trace Tables', 'Pseudocode Programming', 'Databases & SQL', 'Boolean Logic Gates'] },
    ],
    topics: TOPICS_CS,
  },
  {
    subject: 'Economics',
    qualification: 'O Level',
    syllabusCode: '2281',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Multiple Choice)', variants: ['11', '12'], durationMinutes: 45, totalMarks: 30, topicsCovered: ['Basic Economic Problem', 'Demand & Supply', 'Elasticity', 'Macroeconomic Policy', 'International Trade'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Structured Questions)', variants: ['21', '22'], durationMinutes: 135, totalMarks: 90, topicsCovered: ['Data Response', 'PED / PES & Revenue', 'Market Failure', 'Inflation & Unemployment', 'Exchange Rates & Balance of Payments'] },
    ],
    topics: TOPICS_ECONOMICS,
  },
  {
    subject: 'Business Studies',
    qualification: 'O Level',
    syllabusCode: '7115',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Short Answer & Data Response)', variants: ['11', '12'], durationMinutes: 90, totalMarks: 80, topicsCovered: ['Business Activity', 'Motivation & Management', 'Marketing Mix', 'Break-Even & Cash Flow'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Case Study)', variants: ['21', '22'], durationMinutes: 90, totalMarks: 80, topicsCovered: ['Applied Case Recommendations', 'Financial Ratios', 'Operations & Quality', 'External Influences'] },
    ],
    topics: TOPICS_BUSINESS,
  },
  {
    subject: 'Accounting',
    qualification: 'O Level',
    syllabusCode: '7707',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Multiple Choice)', variants: ['11', '12'], durationMinutes: 75, totalMarks: 35, topicsCovered: ['Double Entry', 'Trial Balance & Errors', 'Control Accounts', 'Accounting Ratios & Principles'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Structured Written Paper)', variants: ['21', '22'], durationMinutes: 105, totalMarks: 100, topicsCovered: ['Books of Prime Entry', 'Bank Reconciliation', 'Depreciation & Accruals', 'Sole Trader, Partnership & Ltd Statements'] },
    ],
    topics: TOPICS_ACCOUNTING,
  },
  {
    subject: 'Commerce',
    qualification: 'O Level',
    syllabusCode: '7100',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Multiple Choice)', variants: ['11', '12'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Production & Trade', 'Retail & Wholesale', 'Banking & Insurance'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Written)', variants: ['21', '22'], durationMinutes: 120, totalMarks: 80, topicsCovered: ['E-commerce', 'International Trade', 'Logistics, Warehousing & Advertising'] },
    ],
    topics: [
      { chapterNumber: '01', topicName: 'Production, Home Trade & Retail Distribution', paperFocus: 'Paper 1 & 2', keyConcepts: ['Chain of distribution', 'Supermarkets, e-commerce & wholesalers'] },
      { chapterNumber: '02', topicName: 'International Trade, Banking & Insurance', paperFocus: 'Paper 1 & 2', keyConcepts: ['Customs & free trade', 'Payment methods', 'Indemnity & insurable interest'] },
      { chapterNumber: '03', topicName: 'Transport, Warehousing, Communication & Advertising', paperFocus: 'Paper 1 & 2', keyConcepts: ['Containerisation', 'Bonded warehouses', 'Consumer protection'] },
    ],
  },
  {
    subject: 'English Language',
    qualification: 'O Level',
    syllabusCode: '1123',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Reading)', variants: ['11', '12'], durationMinutes: 120, totalMarks: 50, topicsCovered: ['Comprehension (Explicit & Implicit)', 'Own Words Paraphrasing', 'Writer’s Effect / Language Use', 'Summary Writing'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Writing)', variants: ['21', '22'], durationMinutes: 120, totalMarks: 50, topicsCovered: ['Directed Writing (Letter, Report, Speech, Article)', 'Descriptive Composition', 'Narrative Composition'] },
    ],
    topics: [
      { chapterNumber: '01', topicName: 'Reading Comprehension & Own-Words Paraphrasing', paperFocus: 'Paper 1', keyConcepts: ['Inference', 'Literal vs implicit meaning', 'Avoiding text lifting'] },
      { chapterNumber: '02', topicName: 'Use of Language & Writer’s Effect', paperFocus: 'Paper 1', keyConcepts: ['Short phrase quotation', 'Imagery & tone analysis', 'Reader impact'] },
      { chapterNumber: '03', topicName: 'Summary Writing & Concise Synthesis', paperFocus: 'Paper 1', keyConcepts: ['15 content points', '150-word limit precision', 'Cohesive linking'] },
      { chapterNumber: '04', topicName: 'Directed Writing (Formal Letters, Reports, Speeches & Articles)', paperFocus: 'Paper 2', keyConcepts: ['Audience, purpose, register', 'Evaluating reading stimuli'] },
      { chapterNumber: '05', topicName: 'Descriptive & Narrative Composition', paperFocus: 'Paper 2', keyConcepts: ['Sensory imagery', 'Pacing & tension', 'Accurate punctuation & range'] },
    ],
  },
  {
    subject: 'Literature in English',
    qualification: 'O Level',
    syllabusCode: '2010',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Poetry & Prose)', variants: ['12', '13'], durationMinutes: 90, totalMarks: 50, topicsCovered: ['Set Poetry', 'Set Prose Novels & Short Stories'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Drama)', variants: ['22', '23'], durationMinutes: 90, totalMarks: 50, topicsCovered: ['Set Drama Plays', 'Passage-Based & Discursive Essays'] },
    ],
    topics: TOPICS_LITERATURE,
  },
  {
    subject: 'Pakistan Studies',
    qualification: 'O Level',
    syllabusCode: '2059',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (History & Culture of Pakistan)', variants: ['01', '11', '12'], durationMinutes: 90, totalMarks: 75, topicsCovered: ['Religious Reformers & Mughal Decline', '1857–1905 Awakening', 'Pakistan Movement 1905–1947', 'Nationhood 1947–1999'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Environment of Pakistan)', variants: ['02', '21', '22'], durationMinutes: 90, totalMarks: 75, topicsCovered: ['Topography & Climate', 'Water & Agriculture', 'Minerals & Power', 'Industry, Trade & Population'] },
    ],
    topics: TOPICS_PAK_STUDIES,
  },
  {
    subject: 'Islamiyat',
    qualification: 'O Level',
    syllabusCode: '2058',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1', variants: ['11', '12'], durationMinutes: 90, totalMarks: 50, topicsCovered: ['Major Themes of the Quran', 'History & Importance of Quran', 'Life of Prophet Muhammad (PBUH)', 'First Islamic Community'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2', variants: ['21', '22'], durationMinutes: 90, totalMarks: 50, topicsCovered: ['Major Teachings of Hadiths', 'History & Importance of Hadith', 'Four Rightly Guided Caliphs', 'Articles of Faith & Pillars'] },
    ],
    topics: TOPICS_ISLAMIYAT,
  },
  {
    subject: 'Urdu',
    qualification: 'O Level',
    syllabusCode: '3248',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Reading & Writing — Second Language)', variants: ['01', '12'], durationMinutes: 120, totalMarks: 50, topicsCovered: ['Comprehension', 'Note-Making & Summary', 'Extended Writing'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Languages & Translation — Second Language)', variants: ['02', '22'], durationMinutes: 105, totalMarks: 50, topicsCovered: ['Sentence Transformation', 'Cloze Passage', 'English-to-Urdu Translation', 'Essay Writing'] },
    ],
    topics: [
      { chapterNumber: '01', topicName: 'Reading Comprehension & Multiple-Choice Matching (3248 / 3247)', paperFocus: 'Paper 1', keyConcepts: ['Inference in Urdu prose', 'Precise textual evidence'] },
      { chapterNumber: '02', topicName: 'Note-Making & Urdu Summary Writing', paperFocus: 'Paper 1', keyConcepts: ['Structured bullet points', 'Concise formal Urdu synthesis'] },
      { chapterNumber: '03', topicName: 'English-to-Urdu Translation & Idiomatic Accuracy', paperFocus: 'Paper 2', keyConcepts: ['Tense agreement', 'Natural Urdu syntax', 'Avoiding literalism'] },
      { chapterNumber: '04', topicName: 'Directed, Discursive & Literary Urdu Composition (3247 / 3248)', paperFocus: 'Paper 1 & 2', keyConcepts: ['Formal letters, reports, articles', 'Classical prose & poetry appreciation (3247)'] },
    ],
  },
  {
    subject: 'Urdu (First Language)',
    qualification: 'O Level',
    syllabusCode: '3247',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Reading & Directed Writing)', variants: ['01'], durationMinutes: 105, totalMarks: 50, topicsCovered: ['Summary & Comparison', 'Directed Writing'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Texts & Extended Writing)', variants: ['02'], durationMinutes: 120, totalMarks: 50, topicsCovered: ['Unseen Prose/Poetry', 'Set Literary Texts'] },
    ],
    topics: [
      { chapterNumber: '01', topicName: 'Two-Passage Comparison & Synthesis (3247)', paperFocus: 'Paper 1', keyConcepts: ['Selecting points across texts', 'Directed response register'] },
      { chapterNumber: '02', topicName: 'Classical & Modern Urdu Literature (Nazm, Ghazal, Afsana)', paperFocus: 'Paper 2', keyConcepts: ['Literary devices & imagery', 'Thematic essay structure'] },
    ],
  },
  {
    subject: 'Geography',
    qualification: 'O Level',
    syllabusCode: '2217',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Geographical Themes)', variants: ['11', '12'], durationMinutes: 105, totalMarks: 75, topicsCovered: ['Population & Settlement', 'Natural Environment', 'Economic Development'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Geographical Skills)', variants: ['21', '22'], durationMinutes: 90, totalMarks: 60, topicsCovered: ['Topographic Maps', '4- & 6-Figure Grid References', 'Cross-Sections & Fieldwork'] },
    ],
    topics: TOPICS_GEOGRAPHY,
  },
  {
    subject: 'History',
    qualification: 'O Level',
    syllabusCode: '2147',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Structured Questions)', variants: ['11', '12'], durationMinutes: 120, totalMarks: 60, topicsCovered: ['1919–1939 Peace & Collapse', 'Cold War 1945–1991', 'Depth Studies'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Source-Based Document Questions)', variants: ['21', '22'], durationMinutes: 105, totalMarks: 40, topicsCovered: ['Historical Source Evaluation', 'Inference, Purpose & Reliability'] },
    ],
    topics: TOPICS_HISTORY,
  },
  {
    subject: 'Sociology',
    qualification: 'O Level',
    syllabusCode: '2251',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Theory & Methods / Culture / Inequality)', variants: ['11', '12'], durationMinutes: 120, totalMarks: 80, topicsCovered: ['Research Methods', 'Socialisation & Identity', 'Social Inequality'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Family, Education, Crime & Media)', variants: ['21', '22'], durationMinutes: 105, totalMarks: 70, topicsCovered: ['Family Diversity', 'Educational Achievement', 'Crime & Deviance', 'Mass Media'] },
    ],
    topics: TOPICS_SOCIOLOGY,
  },
  {
    subject: 'Global Perspectives',
    qualification: 'O Level',
    syllabusCode: '2069',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Written Examination)', variants: ['11', '12'], durationMinutes: 85, totalMarks: 70, topicsCovered: ['Evaluating Claims & Evidence', 'Global vs Local Perspectives', 'Course of Action'] },
    ],
    topics: TOPICS_GLOBAL_PERSPECTIVES,
  },
  {
    subject: 'Environmental Management',
    qualification: 'O Level',
    syllabusCode: '5014',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Theory)', variants: ['11', '12'], durationMinutes: 105, totalMarks: 80, topicsCovered: ['Rocks & Minerals', 'Energy & Environment', 'Agriculture & Water', 'Oceans & Atmosphere'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Management in Context)', variants: ['21', '22'], durationMinutes: 105, totalMarks: 80, topicsCovered: ['Case Study Environmental Management', 'Sampling & Data Analysis'] },
    ],
    topics: TOPICS_ENV_MGMT,
  },
  {
    subject: 'Food & Nutrition',
    qualification: 'O Level',
    syllabusCode: '6065',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Theory)', variants: ['11', '12'], durationMinutes: 120, totalMarks: 100, topicsCovered: ['Nutrients & Digestion', 'Meal Planning', 'Food Science & Safety'] },
    ],
    topics: TOPICS_FOOD_NUTRITION,
  },
  {
    subject: 'Travel & Tourism',
    qualification: 'O Level',
    syllabusCode: '7096',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Core Paper)', variants: ['11', '12'], durationMinutes: 120, totalMarks: 100, topicsCovered: ['Tourism Industry', 'Destination Features', 'Customer Care'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Managing & Marketing Destinations)', variants: ['21', '22'], durationMinutes: 120, totalMarks: 100, topicsCovered: ['Destination Marketing', 'Sustainable Planning'] },
    ],
    topics: TOPICS_TRAVEL_TOURISM,
  },
  {
    subject: 'Design & Technology',
    qualification: 'O Level',
    syllabusCode: '6043',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Design)', variants: ['12'], durationMinutes: 75, totalMarks: 50, topicsCovered: ['Design Thinking', 'Graphic Communication', 'Specification'] },
      { paperNumber: 'Paper 3', titleSuffix: 'Paper 3 (Resistant Materials)', variants: ['32'], durationMinutes: 60, totalMarks: 50, topicsCovered: ['Materials & Manufacturing', 'Joining & CAD/CAM'] },
    ],
    topics: TOPICS_DESIGN_TECH,
  },
  {
    subject: 'Agriculture',
    qualification: 'O Level',
    syllabusCode: '5038',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Theory)', variants: ['12'], durationMinutes: 105, totalMarks: 100, topicsCovered: ['Soil Science', 'Crop Production', 'Livestock & Farm Management'] },
    ],
    topics: TOPICS_AGRICULTURE,
  },
  {
    subject: 'Marine Science',
    qualification: 'O Level',
    syllabusCode: '5180',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Structured)', variants: ['01'], durationMinutes: 90, totalMarks: 80, topicsCovered: ['Oceanography', 'Marine Ecosystems', 'Coral Reefs & Fisheries'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Data-Handling & Practical Skills)', variants: ['02'], durationMinutes: 75, totalMarks: 60, topicsCovered: ['Experimental Design', 'Salinity, Dissolved Oxygen & Data Analysis'] },
    ],
    topics: [
      { chapterNumber: '01', topicName: 'Oceanography, Tides, Currents & Marine Chemistry', paperFocus: 'Paper 1', keyConcepts: ['Salinity, thermocline & upwelling', 'El Niño Southern Oscillation'] },
      { chapterNumber: '02', topicName: 'Marine Ecosystems, Coral Reefs & Sustainable Fisheries', paperFocus: 'Paper 1 & 2', keyConcepts: ['Trophic energetics', 'Coral bleaching & aquaculture'] },
    ],
  },
];

// Complete Cambridge IGCSE Master Matrix (2015-2025, F/M + M/J + O/N)
export const IGCSE_MASTER_CATALOGUE: SubjectMasterSpec[] = [
  {
    subject: 'Mathematics',
    qualification: 'IGCSE',
    syllabusCode: '0580',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1 (Core)', titleSuffix: 'Paper 1 (Core)', variants: ['11', '12', '13'], durationMinutes: 60, totalMarks: 56, topicsCovered: ['Core Number & Percentages', 'Basic Algebra', 'Mensuration & Angles', 'Probability'] },
      { paperNumber: 'Paper 2 (Extended)', titleSuffix: 'Paper 2 (Extended)', variants: ['21', '22', '23'], durationMinutes: 90, totalMarks: 70, topicsCovered: ['Indices & Surds', 'Functions & Inequalities', 'Circle Theorems', 'Vectors & Differentiation'] },
      { paperNumber: 'Paper 3 (Core)', titleSuffix: 'Paper 3 (Core Structured)', variants: ['31', '32', '33'], durationMinutes: 120, totalMarks: 104, topicsCovered: ['Core Graphs & Ratio', 'Transformations', 'Trigonometry', 'Statistics'] },
      { paperNumber: 'Paper 4 (Extended)', titleSuffix: 'Paper 4 (Extended Structured)', variants: ['41', '42', '43'], durationMinutes: 150, totalMarks: 130, topicsCovered: ['Quadratics & Differentiation', '3D Trigonometry & Bearings', 'Histograms & Cumulative Frequency', 'Transformations & Vectors'] },
    ],
    topics: TOPICS_MATH,
  },
  {
    subject: 'Additional Mathematics',
    qualification: 'IGCSE',
    syllabusCode: '0606',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1', variants: ['11', '12', '13'], durationMinutes: 120, totalMarks: 80, topicsCovered: ['Functions', 'Quadratics', 'Polynomials', 'Circular Measure', 'Differentiation'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2', variants: ['21', '22', '23'], durationMinutes: 120, totalMarks: 80, topicsCovered: ['Logs & Exponentials', 'Linear Law', 'Permutations & Binomial', 'Vectors & Kinematics'] },
    ],
    topics: TOPICS_ADD_MATH,
  },
  {
    subject: 'Physics',
    qualification: 'IGCSE',
    syllabusCode: '0625',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1 (Core MCQ)', titleSuffix: 'Paper 1 (Multiple Choice Core)', variants: ['11', '12', '13'], durationMinutes: 45, totalMarks: 40, topicsCovered: ['Core Mechanics', 'Thermal Physics', 'Waves & Optics', 'Electricity & Radioactivity'] },
      { paperNumber: 'Paper 2 (Ext MCQ)', titleSuffix: 'Paper 2 (Multiple Choice Extended)', variants: ['21', '22', '23'], durationMinutes: 45, totalMarks: 40, topicsCovered: ['Mechanics', 'Thermal Physics', 'Waves & Light', 'Electricity & Nuclear'] },
      { paperNumber: 'Paper 3 (Core)', titleSuffix: 'Paper 3 (Theory Core)', variants: ['31', '32', '33'], durationMinutes: 75, totalMarks: 80, topicsCovered: ['Motion & Forces', 'Energy & Thermal Transfer', 'Waves & Ray Diagrams', 'Series/Parallel Circuits'] },
      { paperNumber: 'Paper 4 (Extended)', titleSuffix: 'Paper 4 (Theory Extended)', variants: ['41', '42', '43'], durationMinutes: 75, totalMarks: 80, topicsCovered: ['Momentum & Forces', 'Specific Heat Capacity', 'Lenses & EM Spectrum', 'Potential Dividers & Transformers', 'Space Physics'] },
      { paperNumber: 'Paper 5 (Practical)', titleSuffix: 'Paper 5 (Practical Test)', variants: ['51', '52', '53'], durationMinutes: 75, totalMarks: 40, topicsCovered: ['Pendulum & Moments Lab', 'Optics Pin Tracing', 'Circuit Resistance Practical'] },
      { paperNumber: 'Paper 6 (ATP)', titleSuffix: 'Paper 6 (Alternative to Practical)', variants: ['61', '62', '63'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Experimental Precautions', 'Graph Gradients', 'Optics & Circuit Planning'] },
    ],
    topics: TOPICS_PHYSICS,
  },
  {
    subject: 'Chemistry',
    qualification: 'IGCSE',
    syllabusCode: '0620',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1 (Core MCQ)', titleSuffix: 'Paper 1 (Multiple Choice Core)', variants: ['11', '12', '13'], durationMinutes: 45, totalMarks: 40, topicsCovered: ['Particles & Separation', 'Periodic Table', 'Acids & Alkalis', 'Air, Water & Fuels'] },
      { paperNumber: 'Paper 2 (Ext MCQ)', titleSuffix: 'Paper 2 (Multiple Choice Extended)', variants: ['21', '22', '23'], durationMinutes: 45, totalMarks: 40, topicsCovered: ['Atomic Structure', 'Stoichiometry', 'Electrochemistry', 'Periodic Trends', 'Organic Chemistry'] },
      { paperNumber: 'Paper 3 (Core)', titleSuffix: 'Paper 3 (Theory Core)', variants: ['31', '32', '33'], durationMinutes: 75, totalMarks: 80, topicsCovered: ['Bonding & Structure', 'Acids, Bases & Salts', 'Metals & Reactivity', 'Organic Fuels'] },
      { paperNumber: 'Paper 4 (Extended)', titleSuffix: 'Paper 4 (Theory Extended)', variants: ['41', '42', '43'], durationMinutes: 75, totalMarks: 80, topicsCovered: ['Moles & Titrations', 'Energetics & Equilibria', 'Acids & Salts', 'Metals & Polymers'] },
      { paperNumber: 'Paper 5 (Practical)', titleSuffix: 'Paper 5 (Practical Test)', variants: ['51', '52', '53'], durationMinutes: 75, totalMarks: 40, topicsCovered: ['Volumetric Titration', 'Rate Experiments', 'Qualitative Ion Identification'] },
      { paperNumber: 'Paper 6 (ATP)', titleSuffix: 'Paper 6 (Alternative to Practical)', variants: ['61', '62', '63'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Chromatography & Titration', 'Qualitative Cation/Anion Tests', 'Rate Investigation Design'] },
    ],
    topics: TOPICS_CHEMISTRY,
  },
  {
    subject: 'Biology',
    qualification: 'IGCSE',
    syllabusCode: '0610',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1 (Core MCQ)', titleSuffix: 'Paper 1 (Multiple Choice Core)', variants: ['11', '12', '13'], durationMinutes: 45, totalMarks: 40, topicsCovered: ['Classification & Cells', 'Nutrition & Enzymes', 'Gas Exchange', 'Reproduction & Ecology'] },
      { paperNumber: 'Paper 2 (Ext MCQ)', titleSuffix: 'Paper 2 (Multiple Choice Extended)', variants: ['21', '22', '23'], durationMinutes: 45, totalMarks: 40, topicsCovered: ['Cells & Osmosis', 'Enzymes & Digestion', 'Circulation & Immunity', 'Genetics & Ecology'] },
      { paperNumber: 'Paper 3 (Core)', titleSuffix: 'Paper 3 (Theory Core)', variants: ['31', '32', '33'], durationMinutes: 75, totalMarks: 80, topicsCovered: ['Diffusion & Osmosis', 'Photosynthesis & Diet', 'Human Heart', 'Food Webs & Inheritance'] },
      { paperNumber: 'Paper 4 (Extended)', titleSuffix: 'Paper 4 (Theory Extended)', variants: ['41', '42', '43'], durationMinutes: 75, totalMarks: 80, topicsCovered: ['Enzyme Kinetics', 'Transpiration & Photosynthesis', 'Kidney & Nervous Control', 'Inheritance & Biotechnology'] },
      { paperNumber: 'Paper 5 (Practical)', titleSuffix: 'Paper 5 (Practical Test)', variants: ['51', '52', '53'], durationMinutes: 75, totalMarks: 40, topicsCovered: ['Food Tests & Osmosis', 'Enzyme Lab Investigation', 'Specimen Drawing & Magnification'] },
      { paperNumber: 'Paper 6 (ATP)', titleSuffix: 'Paper 6 (Alternative to Practical)', variants: ['61', '62', '63'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Food Tests', 'Biological Drawings & Magnification', 'Variables & Controls'] },
    ],
    topics: TOPICS_BIOLOGY,
  },
  {
    subject: 'Combined Science',
    qualification: 'IGCSE',
    syllabusCode: '0653',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1 (Core MCQ)', titleSuffix: 'Paper 1 (Multiple Choice Core)', variants: ['11', '12', '13'], durationMinutes: 45, totalMarks: 40, topicsCovered: ['Integrated Physics, Chemistry & Biology Core'] },
      { paperNumber: 'Paper 2 (Ext MCQ)', titleSuffix: 'Paper 2 (Multiple Choice Extended)', variants: ['21', '22', '23'], durationMinutes: 45, totalMarks: 40, topicsCovered: ['Integrated Physics, Chemistry & Biology'] },
      { paperNumber: 'Paper 3 (Core)', titleSuffix: 'Paper 3 (Theory Core)', variants: ['31', '32', '33'], durationMinutes: 75, totalMarks: 80, topicsCovered: ['Motion & Electricity', 'Atomic Bonding & Acids', 'Cells & Respiration'] },
      { paperNumber: 'Paper 4 (Extended)', titleSuffix: 'Paper 4 (Theory Extended)', variants: ['41', '42', '43'], durationMinutes: 75, totalMarks: 80, topicsCovered: ['Forces & Circuits', 'Bonding & Acids', 'Cells, Respiration & Ecology'] },
      { paperNumber: 'Paper 6 (ATP)', titleSuffix: 'Paper 6 (Alternative to Practical)', variants: ['61', '62', '63'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Integrated Lab Techniques'] },
    ],
    topics: TOPICS_COMBINED_SCIENCE,
  },
  {
    subject: 'Computer Science',
    qualification: 'IGCSE',
    syllabusCode: '0478',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Computer Systems)', variants: ['11', '12', '13'], durationMinutes: 105, totalMarks: 75, topicsCovered: ['Data Representation', 'Data Transmission', 'Hardware & Architecture', 'Cyber Security', 'Automated Systems'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Algorithms, Programming & Logic)', variants: ['21', '22', '23'], durationMinutes: 105, totalMarks: 75, topicsCovered: ['Flowcharts & Trace Tables', '15-Mark Pseudocode Scenario', 'SQL Databases', 'Boolean Logic Gates'] },
    ],
    topics: TOPICS_CS,
  },
  {
    subject: 'ICT',
    qualification: 'IGCSE',
    syllabusCode: '0417',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Theory)', variants: ['11', '12', '13'], durationMinutes: 90, totalMarks: 80, topicsCovered: ['Hardware & Storage', 'Networks & eSafety', 'System Life Cycle', 'ICT Effects & Applications'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Document Production, Databases & Presentations)', variants: ['21', '22'], durationMinutes: 135, totalMarks: 70, topicsCovered: ['Word Processing & Mail Merge', 'Relational Databases & Reports', 'Presentations'] },
      { paperNumber: 'Paper 3', titleSuffix: 'Paper 3 (Spreadsheets & Website Authoring)', variants: ['31', '32'], durationMinutes: 135, totalMarks: 70, topicsCovered: ['VLOOKUP/INDEX/IF Formulas', 'HTML & CSS Website Authoring'] },
    ],
    topics: [
      { chapterNumber: '01', topicName: 'Types & Components of Computer Systems, Input/Output & Storage', paperFocus: 'Paper 1', keyConcepts: ['RAM vs ROM', 'CLI vs GUI', 'Magnetic, optical & SSD media'] },
      { chapterNumber: '02', topicName: 'Networks, Internet Security & Effects of Using IT', paperFocus: 'Paper 1', keyConcepts: ['Routers, switches & Wi-Fi', 'Phishing, SSL, 2FA', 'Health & employment impacts'] },
      { chapterNumber: '03', topicName: 'Systems Life Cycle, Verification & File Management', paperFocus: 'Paper 1', keyConcepts: ['Direct, parallel, pilot, phased changeover', 'Validation vs verification'] },
      { chapterNumber: '04', topicName: 'Document Production, Mail Merge & Relational Databases', paperFocus: 'Paper 2', keyConcepts: ['Primary & foreign keys', 'Calculated fields & queries'] },
      { chapterNumber: '05', topicName: 'Spreadsheets (VLOOKUP, XLOOKUP, COUNTIF) & HTML/CSS Web Authoring', paperFocus: 'Paper 3', keyConcepts: ['Absolute vs relative referencing', 'External stylesheets & semantic HTML'] },
    ],
  },
  {
    subject: 'Economics',
    qualification: 'IGCSE',
    syllabusCode: '0455',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Multiple Choice)', variants: ['11', '12', '13'], durationMinutes: 45, totalMarks: 30, topicsCovered: ['Scarcity & PPC', 'Demand, Supply & PED', 'Macroeconomic Policy', 'Exchange Rates'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Structured Questions)', variants: ['21', '22', '23'], durationMinutes: 135, totalMarks: 90, topicsCovered: ['Data Response', 'Market Failure', 'Fiscal/Monetary Policy', 'International Trade'] },
    ],
    topics: TOPICS_ECONOMICS,
  },
  {
    subject: 'Business Studies',
    qualification: 'IGCSE',
    syllabusCode: '0450',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Short Answer & Data Response)', variants: ['11', '12', '13'], durationMinutes: 90, totalMarks: 80, topicsCovered: ['Ownership & Objectives', 'Motivation', 'Marketing Mix', 'Break-Even & Cash Flow'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Case Study)', variants: ['21', '22', '23'], durationMinutes: 90, totalMarks: 80, topicsCovered: ['Case Recommendations', 'Financial Ratios', 'Operations & Globalisation'] },
    ],
    topics: TOPICS_BUSINESS,
  },
  {
    subject: 'Accounting',
    qualification: 'IGCSE',
    syllabusCode: '0452',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Multiple Choice)', variants: ['11', '12', '13'], durationMinutes: 75, totalMarks: 35, topicsCovered: ['Double Entry', 'Trial Balance', 'Control Accounts', 'Accounting Principles'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Structured Written)', variants: ['21', '22', '23'], durationMinutes: 105, totalMarks: 100, topicsCovered: ['Bank Reconciliation', 'Depreciation & Accruals', 'Financial Statements & Ratios'] },
    ],
    topics: TOPICS_ACCOUNTING,
  },
  {
    subject: 'English Language',
    qualification: 'IGCSE',
    syllabusCode: '0500',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Reading — First Language English)', variants: ['11', '12', '13'], durationMinutes: 120, totalMarks: 80, topicsCovered: ['Comprehension & Summary', 'Writer’s Effect', 'Extended Response to Reading'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Directed Writing & Composition)', variants: ['21', '22', '23'], durationMinutes: 120, totalMarks: 80, topicsCovered: ['Discursive/Persuasive Directed Writing', 'Descriptive & Narrative Composition'] },
    ],
    topics: [
      { chapterNumber: '01', topicName: 'Comprehension & 120-Word Summary Synthesis (0500)', paperFocus: 'Paper 1', keyConcepts: ['Explicit/implicit meanings', 'Concise own-words synthesis'] },
      { chapterNumber: '02', topicName: 'Writer’s Effect & Language Analysis', paperFocus: 'Paper 1', keyConcepts: ['Selecting powerful imagery', 'Explaining connotations & tone'] },
      { chapterNumber: '03', topicName: 'Extended Response (VARPF Transformation)', paperFocus: 'Paper 1', keyConcepts: ['Voice, audience, register, purpose, format', 'Developing implicit ideas'] },
      { chapterNumber: '04', topicName: 'Directed Writing & Composition (0500)', paperFocus: 'Paper 2', keyConcepts: ['Evaluating argument texts', 'Narrative & descriptive craft'] },
    ],
  },
  {
    subject: 'English as a Second Language',
    qualification: 'IGCSE',
    syllabusCode: '0510',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1 (Reading & Writing)', titleSuffix: 'Paper 1 (Reading & Writing)', variants: ['11', '12', '13'], durationMinutes: 120, totalMarks: 60, topicsCovered: ['Information Transfer', 'Note-Taking & Summary', 'Email, Article, Report & Review Writing'] },
      { paperNumber: 'Paper 2 (Listening)', titleSuffix: 'Paper 2 (Listening)', variants: ['21', '22', '23'], durationMinutes: 50, totalMarks: 40, topicsCovered: ['Short Extracts', 'Gap-Fill', 'Speaker Matching & Interviews'] },
    ],
    topics: [
      { chapterNumber: '01', topicName: 'Reading Comprehension, Multiple Matching & Note-Making', paperFocus: 'Paper 1', keyConcepts: ['Skimming & scanning', 'Strict bullet-point synthesis'] },
      { chapterNumber: '02', topicName: '100-Word Summary & Extended Writing (Email/Article/Report)', paperFocus: 'Paper 1', keyConcepts: ['Register & tone control', 'Cohesive devices'] },
    ],
  },
  {
    subject: 'Literature in English',
    qualification: 'IGCSE',
    syllabusCode: '0475',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Poetry & Prose)', variants: ['11', '12', '13'], durationMinutes: 90, totalMarks: 50, topicsCovered: ['Set Poetry', 'Set Prose'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Drama)', variants: ['21', '22'], durationMinutes: 90, totalMarks: 50, topicsCovered: ['Set Drama Plays'] },
      { paperNumber: 'Paper 3', titleSuffix: 'Paper 3 (Drama Open Text)', variants: ['31', '32'], durationMinutes: 45, totalMarks: 25, topicsCovered: ['Open-Text Drama Extract & Essay'] },
    ],
    topics: TOPICS_LITERATURE,
  },
  {
    subject: 'Pakistan Studies',
    qualification: 'IGCSE',
    syllabusCode: '0448',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (History & Culture of Pakistan)', variants: ['01'], durationMinutes: 90, totalMarks: 75, topicsCovered: ['Reformers & Mughals', '1857–1947 Freedom Struggle', 'Nationhood 1947–1999'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Environment of Pakistan)', variants: ['02'], durationMinutes: 90, totalMarks: 75, topicsCovered: ['Landforms & Climate', 'Water & Agriculture', 'Power, Industry & Trade'] },
    ],
    topics: TOPICS_PAK_STUDIES,
  },
  {
    subject: 'Islamiyat',
    qualification: 'IGCSE',
    syllabusCode: '0493',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1', variants: ['11', '12'], durationMinutes: 90, totalMarks: 50, topicsCovered: ['Quranic Passages', 'Compilation of Quran', 'Life of Prophet (PBUH)', 'First Islamic Community'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2', variants: ['21', '22'], durationMinutes: 90, totalMarks: 50, topicsCovered: ['Hadiths (1–20)', 'Rightly Guided Caliphs', 'Articles & Pillars'] },
    ],
    topics: TOPICS_ISLAMIYAT,
  },
  {
    subject: 'Urdu',
    qualification: 'IGCSE',
    syllabusCode: '0539',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Reading & Writing — Urdu as a Second Language)', variants: ['01'], durationMinutes: 120, totalMarks: 60, topicsCovered: ['Comprehension', 'Note-Making & Summary', 'Extended Writing & Translation'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Listening)', variants: ['02'], durationMinutes: 45, totalMarks: 30, topicsCovered: ['Listening Comprehension'] },
    ],
    topics: [
      { chapterNumber: '01', topicName: 'Urdu Reading, Note-Making & Summary (0539)', paperFocus: 'Paper 1', keyConcepts: ['Comprehension precision', 'Summary point selection'] },
      { chapterNumber: '02', topicName: 'English-to-Urdu Translation & Composition (0539)', paperFocus: 'Paper 1', keyConcepts: ['Idiomatic translation', 'Formal & discursive writing'] },
    ],
  },
  {
    subject: 'Geography',
    qualification: 'IGCSE',
    syllabusCode: '0460',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Geographical Themes)', variants: ['11', '12', '13'], durationMinutes: 105, totalMarks: 75, topicsCovered: ['Population & Settlement', 'Natural Environment', 'Economic Development'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Geographical Skills)', variants: ['21', '22', '23'], durationMinutes: 90, totalMarks: 60, topicsCovered: ['Topographic Map Interpretation', 'Cross-Sections & Graphs'] },
      { paperNumber: 'Paper 4', titleSuffix: 'Paper 4 (Alternative to Coursework)', variants: ['41', '42', '43'], durationMinutes: 90, totalMarks: 60, topicsCovered: ['Fieldwork Hypotheses', 'Data Collection & Analysis'] },
    ],
    topics: TOPICS_GEOGRAPHY,
  },
  {
    subject: 'History',
    qualification: 'IGCSE',
    syllabusCode: '0470',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Structured Questions)', variants: ['11', '12', '13'], durationMinutes: 120, totalMarks: 60, topicsCovered: ['Peace Treaties & League', 'Collapse of Peace', 'Cold War', 'Depth Studies'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Source-Based Document Questions)', variants: ['21', '22', '23'], durationMinutes: 105, totalMarks: 40, topicsCovered: ['Source Evaluation', 'Cross-Referencing & Purpose'] },
      { paperNumber: 'Paper 4', titleSuffix: 'Paper 4 (Alternative to Coursework)', variants: ['41', '42', '43'], durationMinutes: 60, totalMarks: 40, topicsCovered: ['Depth Study Extended Essay'] },
    ],
    topics: TOPICS_HISTORY,
  },
  {
    subject: 'Sociology',
    qualification: 'IGCSE',
    syllabusCode: '0495',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Research Methods, Culture & Inequality)', variants: ['11', '12'], durationMinutes: 120, totalMarks: 80, topicsCovered: ['Research Methods', 'Socialisation', 'Inequality'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Family, Education, Crime & Media)', variants: ['21', '22'], durationMinutes: 105, totalMarks: 70, topicsCovered: ['Family', 'Education', 'Crime & Media'] },
    ],
    topics: TOPICS_SOCIOLOGY,
  },
  {
    subject: 'Global Perspectives',
    qualification: 'IGCSE',
    syllabusCode: '0457',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Written Examination)', variants: ['11', '12', '13'], durationMinutes: 85, totalMarks: 70, topicsCovered: ['Evaluating Claims & Bias', 'Global Perspectives', 'Action Plans'] },
    ],
    topics: TOPICS_GLOBAL_PERSPECTIVES,
  },
  {
    subject: 'Environmental Management',
    qualification: 'IGCSE',
    syllabusCode: '0680',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Theory)', variants: ['11', '12', '13'], durationMinutes: 105, totalMarks: 80, topicsCovered: ['Rocks & Energy', 'Agriculture & Water', 'Oceans & Atmosphere'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Management in Context)', variants: ['21', '22', '23'], durationMinutes: 105, totalMarks: 80, topicsCovered: ['Environmental Case Studies', 'Sampling & Data Analysis'] },
    ],
    topics: TOPICS_ENV_MGMT,
  },
  {
    subject: 'Food & Nutrition',
    qualification: 'IGCSE',
    syllabusCode: '0648',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Theory)', variants: ['11', '12'], durationMinutes: 120, totalMarks: 100, topicsCovered: ['Nutrients & Digestion', 'Meal Planning', 'Food Science & Hygiene'] },
    ],
    topics: TOPICS_FOOD_NUTRITION,
  },
  {
    subject: 'Travel & Tourism',
    qualification: 'IGCSE',
    syllabusCode: '0471',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Core Paper)', variants: ['11', '12'], durationMinutes: 120, totalMarks: 100, topicsCovered: ['Global Destinations', 'Customer Care'] },
      { paperNumber: 'Paper 2', titleSuffix: 'Paper 2 (Managing Destinations)', variants: ['21', '22'], durationMinutes: 120, totalMarks: 100, topicsCovered: ['Destination Marketing', 'Sustainable Tourism'] },
    ],
    topics: TOPICS_TRAVEL_TOURISM,
  },
  {
    subject: 'Design & Technology',
    qualification: 'IGCSE',
    syllabusCode: '0445',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_IGCSE,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Product Design)', variants: ['11', '12', '13'], durationMinutes: 75, totalMarks: 50, topicsCovered: ['Design Process', 'Ergonomics & Specifications'] },
      { paperNumber: 'Paper 3', titleSuffix: 'Paper 3 (Resistant Materials)', variants: ['31', '32'], durationMinutes: 60, totalMarks: 50, topicsCovered: ['Materials & Manufacturing'] },
      { paperNumber: 'Paper 4', titleSuffix: 'Paper 4 (Systems & Control)', variants: ['41', '42'], durationMinutes: 60, totalMarks: 50, topicsCovered: ['Structures, Mechanisms & Electronics'] },
    ],
    topics: TOPICS_DESIGN_TECH,
  },
  {
    subject: 'Agriculture',
    qualification: 'IGCSE',
    syllabusCode: '0600',
    board: 'Cambridge Assessment International Education (CAIE)',
    years: YEARS_2012_2025,
    sessions: SESSIONS_O_LEVEL,
    components: [
      { paperNumber: 'Paper 1', titleSuffix: 'Paper 1 (Theory)', variants: ['12'], durationMinutes: 105, totalMarks: 100, topicsCovered: ['Soil Science', 'Crop Production', 'Livestock & Farm Economics'] },
    ],
    topics: TOPICS_AGRICULTURE,
  },
];

export const CAMBRIDGE_MASTER_CATALOGUE: SubjectMasterSpec[] = [
  ...O_LEVEL_MASTER_CATALOGUE,
  ...IGCSE_MASTER_CATALOGUE,
];

export interface CataloguePaperEntry {
  id: string;
  paperCode: string;
  qualification: Qualification;
  board: string;
  subject: string;
  syllabusCode: string;
  year: number;
  session: ExamSession;
  paperNumber: string;
  variant: string;
  title: string;
  durationMinutes: number;
  totalMarks: number;
  topicsCovered: string[];
  curatedPaper?: PastPaper;
}

export function buildCompletePaperCatalogue(existingPapers: PastPaper[]): CataloguePaperEntry[] {
  const byCode = new Map<string, PastPaper>();
  for (const p of existingPapers) {
    byCode.set(p.paperCode.toUpperCase(), p);
  }

  const entries: CataloguePaperEntry[] = [];
  const seenCodes = new Set<string>();

  for (const p of existingPapers) {
    const code = p.paperCode.toUpperCase();
    seenCodes.add(code);
    entries.push({
      id: p.id,
      paperCode: p.paperCode,
      qualification: p.qualification,
      board: p.board,
      subject: p.subject,
      syllabusCode: p.syllabusCode,
      year: p.year,
      session: p.session,
      paperNumber: p.paperNumber,
      variant: p.variant,
      title: p.title,
      durationMinutes: p.durationMinutes,
      totalMarks: p.totalMarks,
      topicsCovered: Array.from(new Set(p.questions.map((q) => q.topic))),
      curatedPaper: p,
    });
  }

  for (const spec of CAMBRIDGE_MASTER_CATALOGUE) {
    for (const year of spec.years) {
      for (const session of spec.sessions) {
        const sessCode =
          session === 'May/June' ? 'M/J' : session === 'Oct/Nov' ? 'O/N' : 'F/M';
        const yrShort = String(year).slice(-2);

        for (const comp of spec.components) {
          for (const variant of comp.variants) {
            // Feb/March only runs Zone 2 (variant ending in 2) for IGCSE
            if (session === 'Feb/March' && !variant.endsWith('2')) continue;

            const paperCode = `${spec.syllabusCode}/${variant}/${sessCode}/${yrShort}`;
            if (seenCodes.has(paperCode.toUpperCase())) continue;
            seenCodes.add(paperCode.toUpperCase());

            entries.push({
              id: `cat-${spec.qualification === 'O Level' ? 'ol' : 'ig'}-${spec.syllabusCode}-${variant}-${sessCode.replace('/', '')}-${yrShort}`,
              paperCode,
              qualification: spec.qualification,
              board: spec.board,
              subject: spec.subject,
              syllabusCode: spec.syllabusCode,
              year,
              session,
              paperNumber: comp.paperNumber,
              variant,
              title: `${spec.subject} — ${comp.titleSuffix}`,
              durationMinutes: comp.durationMinutes,
              totalMarks: comp.totalMarks,
              topicsCovered: comp.topicsCovered,
              curatedPaper: byCode.get(paperCode.toUpperCase()),
            });
          }
        }
      }
    }
  }

  return entries;
}

export function getAllOLevelTopics(
  qualificationFilter: 'All' | Qualification = 'All'
): OLevelTopicSpec[] {
  const topics: OLevelTopicSpec[] = [];
  const list =
    qualificationFilter === 'All'
      ? CAMBRIDGE_MASTER_CATALOGUE
      : CAMBRIDGE_MASTER_CATALOGUE.filter((s) => s.qualification === qualificationFilter);

  for (const spec of list) {
    for (const t of spec.topics) {
      topics.push({
        id: `top-${spec.qualification === 'O Level' ? 'ol' : 'ig'}-${spec.syllabusCode}-${t.chapterNumber}`,
        qualification: spec.qualification,
        subject: spec.subject,
        syllabusCode: spec.syllabusCode,
        chapterNumber: t.chapterNumber,
        topicName: t.topicName,
        paperFocus: t.paperFocus,
        keyConcepts: t.keyConcepts,
      });
    }
  }
  return topics;
}
