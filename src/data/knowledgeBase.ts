export interface KnowledgeDocument {
  id: string;
  board: 'Cambridge Assessment International Education (CAIE)';
  qualification: 'O Level' | 'IGCSE' | 'O Level & IGCSE';
  subject: string;
  syllabusCode: string;
  syllabusYear: string;
  topic: string;
  resourceType:
    | 'Syllabus Specification'
    | 'Revision Note'
    | 'Formula & Definition Sheet'
    | 'Practical Experiment'
    | 'Examiner Technique & Common Mistakes'
    | 'Authorised Upload';
  paperComponent?: string;
  yearRef?: string;
  variantRef?: string;
  questionRef?: string;
  title: string;
  summary: string;
  content: string;
  keyDefinitions: string[];
  formulas: string[];
  commonMistakes: string[];
  verifiedSource: string;
}

export const ALL_CAMBRIDGE_SUBJECTS: Array<{
  name: string;
  oLevelCode: string;
  igcseCode: string;
  category: 'Mathematics' | 'Sciences' | 'Languages' | 'Computing' | 'Commerce' | 'Humanities';
}> = [
  { name: 'Mathematics', oLevelCode: '4024', igcseCode: '0580', category: 'Mathematics' },
  { name: 'Additional Mathematics', oLevelCode: '4037', igcseCode: '0606', category: 'Mathematics' },
  { name: 'Statistics', oLevelCode: '4040', igcseCode: '—', category: 'Mathematics' },
  { name: 'Physics', oLevelCode: '5054', igcseCode: '0625', category: 'Sciences' },
  { name: 'Chemistry', oLevelCode: '5070', igcseCode: '0620', category: 'Sciences' },
  { name: 'Biology', oLevelCode: '5090', igcseCode: '0610', category: 'Sciences' },
  { name: 'Combined Science', oLevelCode: '5129', igcseCode: '0653', category: 'Sciences' },
  { name: 'Environmental Management', oLevelCode: '5014', igcseCode: '0680', category: 'Sciences' },
  { name: 'Agriculture', oLevelCode: '5038', igcseCode: '0600', category: 'Sciences' },
  { name: 'Marine Science', oLevelCode: '5180', igcseCode: '—', category: 'Sciences' },
  { name: 'Computer Science', oLevelCode: '2210', igcseCode: '0478', category: 'Computing' },
  { name: 'ICT', oLevelCode: '—', igcseCode: '0417', category: 'Computing' },
  { name: 'English Language', oLevelCode: '1123', igcseCode: '0500', category: 'Languages' },
  { name: 'English as a Second Language', oLevelCode: '—', igcseCode: '0510', category: 'Languages' },
  { name: 'Literature in English', oLevelCode: '2010', igcseCode: '0475', category: 'Languages' },
  { name: 'Urdu', oLevelCode: '3247 / 3248', igcseCode: '0539', category: 'Languages' },
  { name: 'Accounting', oLevelCode: '7707', igcseCode: '0452', category: 'Commerce' },
  { name: 'Business Studies', oLevelCode: '7115', igcseCode: '0450', category: 'Commerce' },
  { name: 'Economics', oLevelCode: '2281', igcseCode: '0455', category: 'Commerce' },
  { name: 'Commerce', oLevelCode: '7100', igcseCode: '—', category: 'Commerce' },
  { name: 'Pakistan Studies', oLevelCode: '2059', igcseCode: '0448', category: 'Humanities' },
  { name: 'Islamiyat', oLevelCode: '2058', igcseCode: '0493', category: 'Humanities' },
  { name: 'Geography', oLevelCode: '2217', igcseCode: '0460', category: 'Humanities' },
  { name: 'History', oLevelCode: '2147', igcseCode: '0470', category: 'Humanities' },
  { name: 'Sociology', oLevelCode: '2251', igcseCode: '0495', category: 'Humanities' },
  { name: 'Global Perspectives', oLevelCode: '2069', igcseCode: '0457', category: 'Humanities' },
  { name: 'Food & Nutrition', oLevelCode: '6065', igcseCode: '0648', category: 'Sciences' },
  { name: 'Travel & Tourism', oLevelCode: '7096', igcseCode: '0471', category: 'Commerce' },
  { name: 'Design & Technology', oLevelCode: '6043', igcseCode: '0445', category: 'Computing' },
];

export const CAMBRIDGE_KNOWLEDGE_BASE: KnowledgeDocument[] = [
  {
    id: 'kb-math-4024-0580-alg',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'Mathematics',
    syllabusCode: '4024 / 0580',
    syllabusYear: '2025–2027',
    topic: 'Quadratics, Inequalities & Coordinate Geometry',
    resourceType: 'Syllabus Specification',
    paperComponent: 'Paper 1 & Paper 2 / Paper 4',
    title: 'Quadratic Equations, Turning Points & Graph Sketching',
    summary:
      'Complete syllabus objectives for solving quadratics by factorisation, completing the square, quadratic formula, and interpreting parabola vertices.',
    content:
      'Candidates must solve $ax^2 + bx + c = 0$ by factorisation, completing the square $a(x + p)^2 + q$, and the formula $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$. For turning points, completing the square gives vertex $(-p, q)$ directly; in IGCSE 0580 Extended differentiation $\\frac{dy}{dx} = 2ax + b = 0$ is also accepted. Non-exact answers must be given to 3 significant figures unless specified otherwise.',
    keyDefinitions: [
      'Discriminant $\\Delta = b^2 - 4ac$: $\\Delta > 0$ two distinct real roots; $\\Delta = 0$ repeated root; $\\Delta < 0$ no real roots.',
      'Turning point: stationary point where gradient is zero ($\\frac{dy}{dx} = 0$).',
    ],
    formulas: [
      '$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$',
      '$y = a(x - h)^2 + k \\Rightarrow \\text{Vertex } (h, k)$',
      '$m = \\frac{y_2 - y_1}{x_2 - x_1}, \\quad m_1 m_2 = -1 \\text{ (perpendicular lines)}$',
    ],
    commonMistakes: [
      'Writing $x$-values instead of $(x, y)$ coordinate pairs when asked for intercept coordinates.',
      'Rounding intermediate values too early—retain at least 4–5 significant figures until the final line.',
    ],
    verifiedSource: 'CAIE 4024 / 0580 Syllabus Learning Objective A2.10 & C3.4',
  },
  {
    id: 'kb-addmath-4037-0606-calc',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'Additional Mathematics',
    syllabusCode: '4037 / 0606',
    syllabusYear: '2025–2027',
    topic: 'Differentiation, Integration & Kinematics',
    resourceType: 'Formula & Definition Sheet',
    paperComponent: 'Paper 1 & Paper 2',
    title: 'Chain, Product, Quotient Rules & Definite Integrals',
    summary:
      'Core calculus rules, trigonometric derivatives, exponential/logarithmic calculus, and kinematics relationships between $s, v, a$.',
    content:
      'Additional Mathematics (4037 / 0606) requires radian measure for all trigonometric calculus. Candidates must distinguish between distance travelled and displacement when velocity changes sign ($v = 0$) inside an integration interval.',
    keyDefinitions: [
      'Instantaneous rest occurs when velocity $v = \\frac{ds}{dt} = 0$.',
      'Stationary point classification via second derivative: $\\frac{d^2y}{dx^2} > 0$ minimum; $\\frac{d^2y}{dx^2} < 0$ maximum.',
    ],
    formulas: [
      '$\\frac{d}{dx}(uv) = u\\frac{dv}{dx} + v\\frac{du}{dx}$',
      '$\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{v\\frac{du}{dx} - u\\frac{dv}{dx}}{v^2}$',
      '$\\frac{d}{dx}(\\sin kx) = k\\cos kx, \\quad \\frac{d}{dx}(e^{kx}) = ke^{kx}, \\quad \\frac{d}{dx}(\\ln x) = \\frac{1}{x}$',
    ],
    commonMistakes: [
      'Leaving calculator in DEGREE mode during radian differentiation/integration.',
      'Forgetting $+ c$ in indefinite integrals or forgetting to split area integrals across $x$-axis crossings.',
    ],
    verifiedSource: 'CAIE 4037 / 0606 Syllabus Section 14 Calculus',
  },
  {
    id: 'kb-phys-5054-0625-mech',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'Physics',
    syllabusCode: '5054 / 0625',
    syllabusYear: '2023–2025',
    topic: 'Forces, Momentum, Energy & DC Circuits',
    resourceType: 'Revision Note',
    paperComponent: 'Paper 2 / Paper 4 Theory & Paper 3/ATP',
    title: 'Newton’s Laws, Conservation of Momentum & Potential Dividers',
    summary:
      'Key definitions, vector laws, impulse-momentum equations, and thermistor/LDR potential divider behaviour.',
    content:
      'In Cambridge Physics, vector quantities (velocity, acceleration, force, momentum) require direction awareness. Impulse $F\\Delta t = \\Delta p = mv - mu$. In potential divider circuits with an NTC thermistor, rising temperature lowers thermistor resistance $R_T$, decreasing the share of EMF across $T$ and increasing the p.d. across the fixed series resistor.',
    keyDefinitions: [
      'Acceleration: rate of change of velocity ($a = \\frac{v - u}{t}$).',
      'Principle of conservation of momentum: total momentum before collision equals total momentum after collision provided no external resultant force acts.',
      'Electromotive force (e.m.f.): electrical work done by a source in moving a unit charge around a complete circuit ($E = \\frac{W}{Q}$).',
    ],
    formulas: [
      '$F = ma = \\frac{\\Delta p}{\\Delta t}$',
      '$E_k = \\frac{1}{2}mv^2, \\quad \\Delta E_p = mg\\Delta h$',
      '$V_{\\text{out}} = V_{\\text{in}} \\left(\\frac{R_1}{R_1 + R_2}\\right)$',
      '$n = \\frac{\\sin i}{\\sin r} = \\frac{1}{\\sin c}$',
    ],
    commonMistakes: [
      'Confusing mass (kg) with weight ($W = mg$ in N).',
      'Saying "electricity flows" instead of "charge / current flows" or omitting units in final numerical answers.',
    ],
    verifiedSource: 'CAIE 5054 / 0625 Syllabus Core & Supplement Units 1 & 4',
  },
  {
    id: 'kb-phys-practical-atp',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'Physics',
    syllabusCode: '5054 / 0625',
    syllabusYear: '2023–2025',
    topic: 'Experimental Techniques & Alternative to Practical',
    resourceType: 'Practical Experiment',
    paperComponent: 'Paper 4 (5054) / Paper 6 (0625)',
    title: 'Parallax Error, Line of Best Fit & Percentage Uncertainty Checks',
    summary:
      'Standard Cambridge ATP phrasing for accuracy precautions, reading scales, and judging whether experimental results agree within uncertainty.',
    content:
      'For ATP/Paper 6: read meniscus at eye level perpendicular to the scale to avoid parallax error. When asked if two experimental values agree within limits of experimental accuracy, compare the percentage difference ($\\frac{|v_1 - v_2|}{\\text{larger}} \\times 100\\%$) against a 10% threshold and state a clear yes/no conclusion backed by the calculation.',
    keyDefinitions: [
      'Parallax error: apparent shift in scale reading when viewed at an angle not perpendicular to the scale.',
      'Zero error: non-zero instrument reading when the true quantity measured is zero.',
    ],
    formulas: ['$\\%\\text{ difference} = \\frac{|x_1 - x_2|}{x_{\\text{avg}}} \\times 100\\%$'],
    commonMistakes: [
      'Writing "human error" in ATP questions—Cambridge examiners explicitly reject vague "human error" answers; specify parallax, reaction time, or heat loss to surroundings.',
    ],
    verifiedSource: 'CAIE 5054 Paper 4 / 0625 Paper 6 Examiner Reports',
  },
  {
    id: 'kb-chem-5070-0620-stoich',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'Chemistry',
    syllabusCode: '5070 / 0620',
    syllabusYear: '2023–2025',
    topic: 'Stoichiometry, Energetics, Electrolysis & Equilibria',
    resourceType: 'Revision Note',
    paperComponent: 'Paper 1 & Paper 2 / Paper 4',
    title: 'Mole Calculations, Le Chatelier’s Principle & Haber/Contact Processes',
    summary:
      'Essential mole equations, titration steps, ionic half-equations, and reversible equilibrium shifts.',
    content:
      'Always convert $\\text{cm}^3$ to $\\text{dm}^3$ by dividing by $1000$ before using $n = cV$. At r.t.p., $1\\text{ mol}$ of any gas occupies $24\\text{ dm}^3$. In reversible reactions, increasing pressure shifts equilibrium toward the side with fewer gaseous moles; a catalyst speeds up forward and reverse reactions equally and does NOT alter equilibrium yield.',
    keyDefinitions: [
      'Mole: amount of substance containing $6.02 \\times 10^{23}$ particles (Avogadro constant).',
      'Dynamic equilibrium: rate of forward reaction equals rate of reverse reaction, and concentrations of reactants and products remain constant in a closed system.',
    ],
    formulas: [
      '$n = \\frac{m}{M_r}$',
      '$n = c \\times V(\\text{dm}^3)$',
      '$n_{\\text{gas}} = \\frac{V(\\text{dm}^3)}{24} \\text{ at r.t.p.}$',
      '$\\%\\text{ yield} = \\frac{\\text{actual mass}}{\\text{theoretical mass}} \\times 100\\%$',
    ],
    commonMistakes: [
      'Forgetting to divide volume in $\\text{cm}^3$ by $1000$ in titration calculations.',
      'Writing that a catalyst "increases yield"—it only reduces the time to reach equilibrium.',
    ],
    verifiedSource: 'CAIE 5070 / 0620 Syllabus Topics 3, 6 & 7',
  },
  {
    id: 'kb-bio-5090-0610-enz',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'Biology',
    syllabusCode: '5090 / 0610',
    syllabusYear: '2023–2025',
    topic: 'Enzymes, Diffusion, Osmosis & Plant Transport',
    resourceType: 'Examiner Technique & Common Mistakes',
    paperComponent: 'Paper 2 / Paper 4 Theory',
    title: 'Enzyme Specificity, Denaturation & Transpiration Terminology',
    summary:
      'Exact biological phrasing rewarded by Cambridge Biology mark schemes for enzyme kinetics, osmosis, and transpiration.',
    content:
      'Enzymes are biological catalysts made of protein. Above optimum temperature, hydrogen bonds break and the active site changes shape so the substrate is no longer complementary—fewer enzyme–substrate complexes form (NEVER say enzymes are "killed"). For osmosis, always specify movement of water molecules from a region of higher water potential to lower water potential through a partially permeable membrane.',
    keyDefinitions: [
      'Transpiration: loss of water vapour from leaves by evaporation from mesophyll cell surfaces followed by diffusion through stomata.',
      'Osmosis: net movement of water molecules from a region of higher water potential (dilute solution) to a region of lower water potential (concentrated solution), through a partially permeable membrane.',
    ],
    formulas: ['$\\text{Magnification} = \\frac{\\text{image size}}{\\text{actual size}}$'],
    commonMistakes: [
      'Writing "semi-permeable" instead of "partially permeable" membrane.',
      'Writing that enzymes "die" at high temperature instead of "denature".',
    ],
    verifiedSource: 'CAIE 5090 / 0610 Syllabus Sections 3, 5 & 8',
  },
  {
    id: 'kb-cs-2210-0478',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'Computer Science',
    syllabusCode: '2210 / 0478',
    syllabusYear: '2023–2025',
    topic: 'Data Representation, Logic Gates & Pseudocode Algorithms',
    resourceType: 'Syllabus Specification',
    paperComponent: 'Paper 1 & Paper 2',
    title: 'Two’s Complement, Logic Truth Tables & Cambridge Pseudocode Standards',
    summary:
      'Binary arithmetic, overflow detection, standard logic gates (AND, OR, NOT, NAND, NOR, XOR), and 15-mark Paper 2 algorithm design.',
    content:
      'In Cambridge 2210/0478 Paper 2, pseudocode uses `<-` for assignment, `INPUT` / `OUTPUT`, `IF ... THEN ... ELSE ... ENDIF`, `FOR ... TO ... NEXT`, `WHILE ... DO ... ENDWHILE`, and `REPEAT ... UNTIL`. Arrays start at index 1 unless otherwise stated.',
    keyDefinitions: [
      'Overflow error: occurs when the result of a calculation requires more bits than the register size available (e.g. > 255 in unsigned 8-bit).',
      'Two’s complement: signed binary representation where the most significant bit has negative place value ($-128$ in 8-bit).',
    ],
    formulas: ['$\\text{File size (bits)} = \\text{width} \\times \\text{height} \\times \\text{colour depth}$'],
    commonMistakes: [
      'Using Python `=` instead of Cambridge pseudocode `<-` for assignment in Paper 2.',
      'Omitting column carry bits when asked to show binary addition working.',
    ],
    verifiedSource: 'CAIE 2210 / 0478 Syllabus 2023–2025 Pseudocode Guide',
  },
  {
    id: 'kb-econ-2281-0455',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'Economics',
    syllabusCode: '2281 / 0455',
    syllabusYear: '2023–2025',
    topic: 'Elasticity, Market Failure & Macroeconomic Policy',
    resourceType: 'Revision Note',
    paperComponent: 'Paper 2 Structured Questions',
    title: 'PED / PES Calculations, Revenue Analysis & 8-Mark Discuss Structure',
    summary:
      'Quantitative elasticity rules and two-sided evaluation structure required for Cambridge Economics 6-mark Analyse and 8-mark Discuss questions.',
    content:
      'For 8-mark "Discuss whether..." questions in Economics, award requires balanced analysis of BOTH sides (why yes + why no) plus reasoned judgement/evaluation (time period, magnitude, opportunity cost, ceteris paribus).',
    keyDefinitions: [
      'Price Elasticity of Demand (PED): responsiveness of quantity demanded to a change in price ($\\frac{\\%\\Delta Q_d}{\\%\\Delta P}$).',
      'Opportunity cost: the next best alternative forgone when making a choice.',
    ],
    formulas: [
      '$\\text{PED} = \\frac{\\%\\Delta Q_d}{\\%\\Delta P}$',
      '$\\text{Total Revenue} = P \\times Q$',
    ],
    commonMistakes: [
      'Giving only one side of an 8-mark "Discuss" question, which caps marks at level 2 (max 5/8).',
    ],
    verifiedSource: 'CAIE 2281 / 0455 Assessment Objectives AO1–AO3',
  },
  {
    id: 'kb-acc-7707-0452',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'Accounting',
    syllabusCode: '7707 / 0452',
    syllabusYear: '2023–2025',
    topic: 'Financial Statements, Ratios & Control Accounts',
    resourceType: 'Formula & Definition Sheet',
    paperComponent: 'Paper 1 & Paper 2',
    title: 'Income Statements, Statement of Financial Position & Accounting Ratios',
    summary:
      'Double-entry rules, accruals/prepayments, depreciation methods, and profitability/liquidity ratios.',
    content:
      'Cambridge Accounting requires exact formatting for Income Statements (Revenue, Cost of Sales, Gross Profit, Expenses, Profit for the Year) and Statements of Financial Position (Non-current Assets, Current Assets, Equity, Non-current & Current Liabilities). Always show workings in brackets for adjustments.',
    keyDefinitions: [
      'Prudence concept: profits and assets must not be overstated, and liabilities/losses must be provided for as soon as foreseen.',
      'Accruals (matching) concept: revenues and costs are matched to the accounting period in which they are incurred, not when cash changes hands.',
    ],
    formulas: [
      '$\\text{Gross Profit Margin} = \\frac{\\text{Gross Profit}}{\\text{Revenue}} \\times 100\\%$',
      '$\\text{Current Ratio} = \\frac{\\text{Current Assets}}{\\text{Current Liabilities}}$',
      '$\\text{Liquid (Acid Test) Ratio} = \\frac{\\text{Current Assets} - \\text{Inventory}}{\\text{Current Liabilities}}$',
    ],
    commonMistakes: [
      'Omitting dates or labels ("for the year ended..." vs "as at...") on financial statement headings.',
    ],
    verifiedSource: 'CAIE 7707 / 0452 Syllabus Layout Standards',
  },
  {
    id: 'kb-bus-7115-0450',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'Business Studies',
    syllabusCode: '7115 / 0450',
    syllabusYear: '2023–2025',
    topic: 'Business Activity, Marketing, Finance & Operations',
    resourceType: 'Examiner Technique & Common Mistakes',
    paperComponent: 'Paper 1 & Paper 2 Case Study',
    title: 'Application & Evaluation Technique (K-App-An-Ev)',
    summary:
      'How to earn full Application and Evaluation marks using business context from the case study.',
    content:
      'Cambridge Business Studies awards marks across four skills: Knowledge (K), Application (App — direct use of case-study data, product name, customer type, or figures), Analysis (An — chain of reasoning using "this leads to... therefore..."), and Evaluation (Ev — justified recommendation weighing alternatives). Generic answers without case application lose up to half the marks.',
    keyDefinitions: [
      'Break-even output: level of output where total revenue equals total costs ($\\text{Fixed Costs} / \\text{Contribution per unit}$).',
    ],
    formulas: ['$\\text{Break-even} = \\frac{\\text{Fixed Costs}}{\\text{Selling Price} - \\text{Variable Cost per unit}}$'],
    commonMistakes: [
      'Repeating generic textbook advantages without linking to the specific business in the case study.',
    ],
    verifiedSource: 'CAIE 7115 / 0450 Mark Scheme Level Descriptors',
  },
  {
    id: 'kb-eng-1123-0500',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'English Language',
    syllabusCode: '1123 / 0500',
    syllabusYear: '2024–2026',
    topic: 'Reading Comprehension, Summary & Directed Writing',
    resourceType: 'Examiner Technique & Common Mistakes',
    paperComponent: 'Paper 1 & Paper 2',
    title: 'Own Words, Writer’s Effect & Summary Precision',
    summary:
      'Techniques for Reading for Meaning, Language/Effect analysis, and Concise Summary Writing.',
    content:
      'In Summary questions, stick strictly to the word limit and combine content points cleanly in your own words without introductory filler or personal opinion. For Writer’s Effect (0500) / Use of Language (1123), quote short precise phrases, identify the word/imagery choice, state its literal meaning in context, and explain the emotional/atmospheric effect on the reader.',
    keyDefinitions: [
      'Own words requirement: paraphrasing the passage ideas without lifting key vocabulary from the text.',
    ],
    formulas: [],
    commonMistakes: [
      'Quoting long sentences instead of short impactful phrases in Writer’s Effect questions.',
    ],
    verifiedSource: 'CAIE 1123 (2024+ revised) & 0500 Examiner Guidance',
  },
  {
    id: 'kb-ict-0417',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'IGCSE',
    subject: 'ICT',
    syllabusCode: '0417',
    syllabusYear: '2023–2025',
    topic: 'Networks, Security, Spreadsheets & Databases',
    resourceType: 'Revision Note',
    paperComponent: 'Paper 1 Theory, Paper 2 & Paper 3 Practical',
    title: 'Verification vs Validation, Databases & Spreadsheet Formulae',
    summary:
      'Core theory distinctions and practical Excel/Access syntax required in IGCSE ICT.',
    content:
      'Verification checks whether data entered matches the original source (double data entry, visual check). Validation checks whether data is reasonable/sensible according to rules (range check, length check, type check, presence check, format check, check digit).',
    keyDefinitions: [
      'Verification: ensuring data has been accurately copied from one medium to another.',
      'Validation: automated check ensuring entered data is reasonable and obeys predefined rules.',
    ],
    formulas: ['`=VLOOKUP(lookup_value, table_array, col_index_num, FALSE)`'],
    commonMistakes: [
      'Giving validation examples (like range check) when asked for verification methods.',
    ],
    verifiedSource: 'CAIE 0417 Syllabus Sections 6 & 14–21',
  },
  {
    id: 'kb-pak-2059',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level',
    subject: 'Pakistan Studies',
    syllabusCode: '2059',
    syllabusYear: '2023–2025',
    topic: 'History & Culture (Paper 1) and Environment (Paper 2)',
    resourceType: 'Examiner Technique & Common Mistakes',
    paperComponent: 'Paper 1 (2059/01) & Paper 2 (2059/02)',
    title: '4-Mark, 7-Mark & 14-Mark Level-Marked Essay Architecture',
    summary:
      'Exact mark-band structure for History (2059/01) and Environment of Pakistan (2059/02).',
    content:
      'In 2059/01: 4-mark questions need 4 accurate factual statements; 7-mark questions require 3 explained reasons (Level 3); 14-mark questions require explaining the named factor AND at least 2–3 other factors with a reasoned comparative judgement in the conclusion (Level 5). In 2059/02, always support arguments with named Pakistani regions, rivers, crops, dams, or industries.',
    keyDefinitions: [
      'Level 4 (14-mark): Explaining multiple factors with cause-and-effect links.',
      'Level 5 (14-mark): Sustained comparative evaluation judging which factor was most important and why.',
    ],
    formulas: [],
    commonMistakes: [
      'Writing narrative storytelling without explaining WHY a factor led to the outcome (caps 7-mark and 14-mark answers at Level 2).',
    ],
    verifiedSource: 'CAIE 2059 Mark Scheme Generic Level Descriptors',
  },
  {
    id: 'kb-isl-2058',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level',
    subject: 'Islamiyat',
    syllabusCode: '2058',
    syllabusYear: '2023–2025',
    topic: 'Quranic Passages, Life of the Prophet (PBUH) & Hadith',
    resourceType: 'Examiner Technique & Common Mistakes',
    paperComponent: 'Paper 1 & Paper 2',
    title: 'Part (a) Descriptive Depth vs Part (b) Evaluative Significance',
    summary:
      'How Cambridge Islamiyat splits 10-mark factual knowledge (a) and 4-mark contemporary relevance/evaluation (b).',
    content:
      'In 2058 Papers 1 & 2, 10-mark part (a) questions assess accurate, comprehensive chronological detail with Quranic/Hadith quotations where appropriate. 4-mark part (b) questions require thoughtful reflection on significance, lessons, or application for Muslims today—avoid repeating part (a) narrative in part (b).',
    keyDefinitions: [
      'AO1 (Part a): Recall, select and present relevant factual knowledge accurately.',
      'AO2 (Part b): Demonstrate understanding of significance, meaning, and relevance.',
    ],
    formulas: [],
    commonMistakes: [
      'Repeating historical events in part (b) instead of explaining their moral or spiritual significance.',
    ],
    verifiedSource: 'CAIE 2058 Assessment Objectives & Mark Schemes',
  },
  {
    id: 'kb-urdu-3247-3248',
    board: 'Cambridge Assessment International Education (CAIE)',
    qualification: 'O Level & IGCSE',
    subject: 'Urdu',
    syllabusCode: '3247 / 3248 / 0539',
    syllabusYear: '2024–2026',
    topic: 'Reading, Translation, Directed Writing & Essay',
    resourceType: 'Syllabus Specification',
    paperComponent: 'Paper 1 & Paper 2',
    title: 'Urdu First & Second Language Assessment Standards',
    summary:
      'Tone, register, idiomatic accuracy, and faithful Urdu–English / English–Urdu translation principles.',
    content:
      'Cambridge Urdu (3248 Second Language & 3247 First Language) rewards natural Urdu syntax, accurate tense agreement (gender/number), appropriate formal register in letters/reports, and complete conveyance of meaning without literal word-for-word awkwardness in translation tasks.',
    keyDefinitions: [
      'Register & Tone: matching formality to audience (formal letter/report vs narrative/speech).',
    ],
    formulas: [],
    commonMistakes: [
      'Omitting key clauses during translation or mixing English loanwords unnecessarily in formal Urdu compositions.',
    ],
    verifiedSource: 'CAIE 3247 / 3248 / 0539 Syllabus Guide',
  },
];
