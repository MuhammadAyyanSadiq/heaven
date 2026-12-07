import { PastPaper } from '../types/cambridge';

export const CURATED_PAPERS_EXTRA: PastPaper[] = [
  // Mathematics 4024 Paper 1 (Non-Calculator)
  {
    id: 'olevel-4024-12-mj24',
    title: 'Mathematics Syllabus D — Paper 1 (Non-Calculator)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Mathematics',
    syllabusCode: '4024',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '4024/12/M/J/24',
    durationMinutes: 120,
    totalMarks: 16,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '4024-12-mj24-q1',
        number: '1',
        topic: 'Standard Form & Indices',
        commandWord: 'Evaluate',
        marks: 4,
        prompt:
          'Given that $p = 3.6 \\times 10^5$ and $q = 4.0 \\times 10^{-3}$, evaluate each of the following, giving your answers in standard form:\n(a) $p \\times q$\n(b) $\\frac{p}{q}$',
        subparts: [
          { label: '(a)', text: 'Calculate $p \\times q$ in standard form.', marks: 2 },
          { label: '(b)', text: 'Calculate $\\frac{p}{q}$ in standard form.', marks: 2 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 4024/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 4,
          markingPoints: [
            { part: '(a)', markCode: 'M1', answer: '$14.4 \\times 10^2$', guidance: 'Correct product of mantissas and sum of indices.' },
            { part: '(a)', markCode: 'A1', answer: '$1.44 \\times 10^3$', guidance: 'Converted cleanly to $a \\times 10^n$ with $1 \\le a < 10$.' },
            { part: '(b)', markCode: 'M1', answer: '$0.9 \\times 10^8$', guidance: 'Correct division $3.6/4.0$ and index subtraction $5 - (-3)$.' },
            { part: '(b)', markCode: 'A1', answer: '$9 \\times 10^7$', guidance: 'Exact standard form.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $1.44 \\times 10^3$ | (b) $9 \\times 10^7$',
          stepByStepWorking: [
            '(a) $(3.6 \\times 4.0) \\times 10^{5 + (-3)} = 14.4 \\times 10^2 = 1.44 \\times 10^3$.',
            '(b) $(3.6 \\div 4.0) \\times 10^{5 - (-3)} = 0.9 \\times 10^8 = 9 \\times 10^7$.',
          ],
        },
      },
      {
        id: '4024-12-mj24-q2',
        number: '2',
        topic: 'Upper & Lower Bounds',
        commandWord: 'Calculate',
        marks: 4,
        prompt:
          'A rectangular field has length $L = 85\\text{ m}$ and width $W = 42\\text{ m}$, each measured to the nearest metre. Calculate the lower bound of the perimeter and the upper bound of the area.',
        subparts: [
          { label: '(a)', text: 'Find the lower bound of the perimeter.', marks: 2 },
          { label: '(b)', text: 'Find the upper bound of the area.', marks: 2 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 4024/12/M/J/24 Specimen Scheme · Q2',
          totalMarks: 4,
          markingPoints: [
            { part: '(a)', markCode: 'B1', answer: '$L_{\\min} = 84.5$, $W_{\\min} = 41.5$', guidance: 'Half of $1\\text{ m}$ accuracy.' },
            { part: '(a)', markCode: 'A1', answer: '$252\\text{ m}$', guidance: '$2(84.5 + 41.5) = 252$.' },
            { part: '(b)', markCode: 'M1 A1', answer: '$3633.75\\text{ m}^2$', guidance: '$85.5 \\times 42.5 = 3633.75$.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $252\\text{ m}$ | (b) $3633.75\\text{ m}^2$',
          stepByStepWorking: [
            'Nearest metre bounds: $84.5 \\le L < 85.5$ and $41.5 \\le W < 42.5$.',
            '(a) Lower perimeter $= 2(84.5 + 41.5) = 252\\text{ m}$.',
            '(b) Upper area $= 85.5 \\times 42.5 = 3633.75\\text{ m}^2$.',
          ],
        },
      },
      {
        id: '4024-12-mj24-q3',
        number: '3',
        topic: 'Circle Theorems',
        commandWord: 'Find',
        marks: 4,
        prompt:
          '$A, B, C, D$ lie on a circle centre $O$. Angle $AOC = 128^\\circ$ and $AD$ is parallel to $BC$. Find:\n(a) angle $ABC$, stating your reason,\n(b) angle $ADC$,\n(c) angle $BCD$.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 4024/12/M/J/24 Specimen Scheme · Q3',
          totalMarks: 4,
          markingPoints: [
            { part: '(a)', markCode: 'B1 B1', answer: '$64^\\circ$ (angle at centre is twice angle at circumference)', guidance: 'Theorem name required.' },
            { part: '(b)', markCode: 'B1', answer: '$116^\\circ$', guidance: 'Opposite angles of cyclic quadrilateral sum to $180^\\circ$.' },
            { part: '(c)', markCode: 'B1', answer: '$64^\\circ$', guidance: 'Co-interior angles between parallel lines $AD \\parallel BC$: $180^\\circ - 116^\\circ$.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $64^\\circ$ | (b) $116^\\circ$ | (c) $64^\\circ$',
          stepByStepWorking: [
            '(a) $\\angle ABC = 128^\\circ \\div 2 = 64^\\circ$ (angle at centre $= 2\\times$ circumference angle).',
            '(b) $\\angle ADC = 180^\\circ - 64^\\circ = 116^\\circ$ (opposite angles of cyclic quadrilateral).',
            '(c) Since $AD \\parallel BC$, $\\angle BCD = 180^\\circ - 116^\\circ = 64^\\circ$ (co-interior angles).',
          ],
        },
      },
      {
        id: '4024-12-mj24-q4',
        number: '4',
        topic: 'Simultaneous Equations & Inequalities',
        commandWord: 'Solve',
        marks: 4,
        prompt:
          'Solve the simultaneous equations:\n$$3x - 2y = 11$$\n$$5x + 4y = 11$$',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 4024/12/M/J/24 Specimen Scheme · Q4',
          totalMarks: 4,
          markingPoints: [
            { part: 'Method', markCode: 'M1', answer: '$6x - 4y = 22$ added to $5x + 4y = 11$', guidance: 'Valid elimination or substitution.' },
            { part: 'x', markCode: 'A1', answer: '$x = 3$', guidance: '$11x = 33 \\implies x = 3$.' },
            { part: 'y', markCode: 'M1 A1', answer: '$y = -1$', guidance: 'Substitute $x=3$ to get $9 - 2y = 11$.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '$x = 3, \\; y = -1$',
          stepByStepWorking: [
            'Multiply first equation by $2$: $6x - 4y = 22$.',
            'Add to $5x + 4y = 11$: $11x = 33 \\implies x = 3$.',
            'Substitute $x = 3$: $3(3) - 2y = 11 \\implies -2y = 2 \\implies y = -1$.',
          ],
        },
      },
    ],
  },

  // Physics 5054 Paper 4 (ATP)
  {
    id: 'olevel-5054-42-mj24',
    title: 'Physics — Paper 4 (Alternative to Practical)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Physics',
    syllabusCode: '5054',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 4',
    variant: '42',
    paperCode: '5054/42/M/J/24',
    durationMinutes: 60,
    totalMarks: 12,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '5054-42-mj24-q1',
        number: '1',
        topic: 'Experimental Design & Parallax Precautions',
        commandWord: 'Explain',
        marks: 6,
        prompt:
          'A student measures the period $T$ of a simple pendulum by timing $20$ oscillations three times: $t_1 = 28.4\\text{ s}$, $t_2 = 28.2\\text{ s}$, $t_3 = 28.6\\text{ s}$.\n(a) Calculate the mean period $T$.\n(b) State why timing $20$ oscillations is more accurate than timing $1$ oscillation.\n(c) Describe one precaution when measuring the length $l$ of the pendulum with a metre rule.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5054/42/M/J/24 Specimen Scheme · Q1',
          totalMarks: 6,
          markingPoints: [
            { part: '(a)', markCode: 'M1 A1', answer: '$t_{\\text{mean}} = 28.4\\text{ s}$, $T = 1.42\\text{ s}$', guidance: 'Divide mean time by 20.' },
            { part: '(b)', markCode: 'B1 B1', answer: 'Reduces effect of human reaction-time uncertainty when starting/stopping the stopwatch.', guidance: 'Mention reaction time spread over 20 oscillations.' },
            { part: '(c)', markCode: 'B1 B1', answer: 'Read metre rule perpendicularly at eye level to avoid parallax error; measure from point of suspension to centre of bob using set square.', guidance: 'Reject bare "human error".' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $T = 1.42\\text{ s}$ | (b) Reduces reaction-time percentage uncertainty | (c) Eye perpendicular to rule / set square to centre of bob',
          stepByStepWorking: [
            '(a) Mean time $= (28.4 + 28.2 + 28.6)/3 = 28.4\\text{ s}$, so $T = 28.4 / 20 = 1.42\\text{ s}$.',
            '(b) Reaction time uncertainty (~$0.2\\text{ s}$) is divided by $20$, lowering percentage error.',
            '(c) Avoid parallax error by keeping eye level perpendicular to scale and measure to the centre of the bob.',
          ],
        },
      },
      {
        id: '5054-42-mj24-q2',
        number: '2',
        topic: 'Graph Gradients & Experimental Agreement',
        commandWord: 'Calculate',
        marks: 6,
        prompt:
          'From a cooling experiment, a student records initial temperature drop rates for beakers with and without insulation. Without lid, temperature falls from $82.0^\\circ\\text{C}$ to $64.0^\\circ\\text{C}$ in $300\\text{ s}$.\n(a) Calculate the average rate of cooling in $^\\circ\\text{C}/\\text{s}$.\n(b) State two variables that must be kept constant to make a fair comparison.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5054/42/M/J/24 Specimen Scheme · Q2',
          totalMarks: 6,
          markingPoints: [
            { part: '(a)', markCode: 'M1 A1', answer: '$0.060\\,^\\circ\\text{C}/\\text{s}$', guidance: '$(82.0 - 64.0)/300 = 18/300$.' },
            { part: '(b)', markCode: 'B1 B1', answer: 'Same initial water temperature, same volume/mass of water, same room temperature/draughts.', guidance: 'Any two controlled variables.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $0.060\\,^\\circ\\text{C}/\\text{s}$ | (b) Initial temperature, volume of water, room temperature',
          stepByStepWorking: [
            '(a) $\\Delta T = 82.0 - 64.0 = 18.0^\\circ\\text{C}$. Rate $= 18.0 / 300 = 0.060\\,^\\circ\\text{C}/\\text{s}$.',
            '(b) Keep initial water temperature, water volume, and surrounding room conditions constant.',
          ],
        },
      },
    ],
  },

  // Chemistry IGCSE 0620 Paper 4
  {
    id: 'igcse-0620-42-mj24',
    title: 'Chemistry — Paper 4 (Theory Extended)',
    qualification: 'IGCSE',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Chemistry',
    syllabusCode: '0620',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 4',
    variant: '42',
    paperCode: '0620/42/M/J/24',
    durationMinutes: 75,
    totalMarks: 14,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '0620-42-mj24-q1',
        number: '1',
        topic: 'Electrochemistry & Ionic Half-Equations',
        commandWord: 'Write',
        marks: 7,
        prompt:
          'Concentrated aqueous sodium chloride is electrolysed using inert platinum electrodes.\n(a) Name the gas produced at the cathode and state a chemical test for it.\n(b) Write the ionic half-equation for the reaction at the anode.\n(c) Explain why the remaining solution turns universal indicator blue/purple.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0620/42/M/J/24 Specimen Scheme · Q1',
          totalMarks: 7,
          markingPoints: [
            { part: '(a)', markCode: 'B1 B1', answer: 'Hydrogen; lighted splint burns with a squeaky pop.', guidance: 'Name + test + observation.' },
            { part: '(b)', markCode: 'B2', answer: '$2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-$', guidance: '1 mark species, 1 mark balance.' },
            { part: '(c)', markCode: 'B1 B1 B1', answer: '$\\text{H}^+$ and $\\text{Cl}^-$ ions are discharged leaving $\\text{Na}^+$ and $\\text{OH}^-$ ions (sodium hydroxide), making the solution alkaline.', guidance: 'Must state alkaline / $\\text{OH}^-$ ions.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Hydrogen (squeaky pop) | (b) $2\\text{Cl}^- \\rightarrow \\text{Cl}_2 + 2e^-$ | (c) Remaining $\\text{NaOH}$ is alkaline',
          stepByStepWorking: [
            '(a) Cathode discharges $\\text{H}^+$ over $\\text{Na}^+$ producing $\\text{H}_2(g)$; lighted splint gives a squeaky pop.',
            '(b) Anode oxidises chloride ions: $2\\text{Cl}^-(aq) \\rightarrow \\text{Cl}_2(g) + 2e^-$.',
            '(c) $\\text{Na}^+$ and $\\text{OH}^-$ remain in solution forming alkaline aqueous $\\text{NaOH}$.',
          ],
        },
      },
      {
        id: '0620-42-mj24-q2',
        number: '2',
        topic: 'Organic Chemistry & Polymers',
        commandWord: 'Describe',
        marks: 7,
        prompt:
          'Ethene ($\\text{C}_2\\text{H}_4$) reacts with steam in the presence of a phosphoric(V) acid catalyst to form ethanol.\n(a) State the temperature and pressure conditions used.\n(b) Describe a chemical test to distinguish ethene from ethane.\n(c) Draw/write the repeat unit of poly(ethene).',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0620/42/M/J/24 Specimen Scheme · Q2',
          totalMarks: 7,
          markingPoints: [
            { part: '(a)', markCode: 'B1 B1', answer: '$300^\\circ\\text{C}$ and $60\\text{ atm}$ ($6000\\text{ kPa}$)', guidance: 'Standard catalytic addition conditions.' },
            { part: '(b)', markCode: 'B1 B1 B1', answer: 'Bubble through aqueous bromine; ethene decolourises orange/brown bromine water whereas ethane stays orange.', guidance: 'Specify before and after colours.' },
            { part: '(c)', markCode: 'B2', answer: '$-[\\text{CH}_2 - \\text{CH}_2]-_n$ with trailing extension bonds.', guidance: 'Single C-C bond with continuation bonds.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $300^\\circ\\text{C}$, $60\\text{ atm}$ | (b) Bromine water turns orange to colourless with ethene | (c) $-[\\text{CH}_2\\text{CH}_2]-_n$',
          stepByStepWorking: [
            '(a) Hydration of ethene uses $300^\\circ\\text{C}$, $60\\text{ atm}$, and $\\text{H}_3\\text{PO}_4$ catalyst.',
            '(b) Unsaturated $\\text{C}=\\text{C}$ in ethene undergoes addition with $\\text{Br}_2(aq)$, turning it from orange-brown to colourless.',
            '(c) Repeat unit: $-[\\text{CH}_2 - \\text{CH}_2]-$ with open continuation bonds.',
          ],
        },
      },
    ],
  },

  // Biology O Level 5090 Paper 2
  {
    id: 'olevel-5090-22-mj24',
    title: 'Biology — Paper 2 (Theory)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Biology',
    syllabusCode: '5090',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 2',
    variant: '22',
    paperCode: '5090/22/M/J/24',
    durationMinutes: 105,
    totalMarks: 12,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '5090-22-mj24-q1',
        number: '1',
        topic: 'Diffusion, Osmosis & Plant Transport',
        commandWord: 'Explain',
        marks: 6,
        prompt:
          'Potato cylinders of equal initial mass ($4.00\\text{ g}$) are placed in concentrated sucrose solution for 45 minutes, then re-weighed at $3.32\\text{ g}$.\n(a) Calculate the percentage change in mass.\n(b) Explain in terms of water potential why the mass decreased.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5090/22/M/J/24 Specimen Scheme · Q1',
          totalMarks: 6,
          markingPoints: [
            { part: '(a)', markCode: 'M1 A1', answer: '$-17.0\\%$', guidance: '$\\frac{3.32 - 4.00}{4.00} \\times 100 = -17\\%$.' },
            { part: '(b)', markCode: 'B4', answer: 'Potato cells have higher water potential than sucrose solution; water molecules move out by osmosis through partially permeable cell membranes down a water potential gradient.', guidance: 'Require "water potential", "osmosis", "partially permeable".' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $-17.0\\%$ | (b) Water leaves by osmosis down water potential gradient',
          stepByStepWorking: [
            '(a) Change $= (3.32 - 4.00) / 4.00 \\times 100 = -17.0\\%$.',
            '(b) Cytoplasm has a higher water potential than the external concentrated sucrose solution, so water molecules move out across partially permeable membranes by osmosis.',
          ],
        },
      },
      {
        id: '5090-22-mj24-q2',
        number: '2',
        topic: 'Human Gas Exchange & Respiration',
        commandWord: 'Describe',
        marks: 6,
        prompt:
          'Describe three structural adaptations of alveoli for efficient gas exchange and explain how oxygen debt is repaid after vigorous exercise.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5090/22/M/J/24 Specimen Scheme · Q2',
          totalMarks: 6,
          markingPoints: [
            { part: 'Adaptations', markCode: 'B3', answer: 'Large surface area, walls one cell thick for short diffusion distance, rich capillary network maintaining concentration gradient (moist lining).', guidance: 'Any three valid adaptations.' },
            { part: 'Oxygen debt', markCode: 'B3', answer: 'Lactic acid transported to liver; extra oxygen taken in via continued fast/deep breathing aerobically oxidises lactic acid.', guidance: 'Mention liver + aerobic breakdown of lactic acid.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Large SA, 1-cell-thick wall, rich capillaries; extra $\\text{O}_2$ oxidises lactic acid in liver',
          stepByStepWorking: [
            'Alveoli provide a huge surface area, thin one-cell-thick epithelium, moist surface, and dense capillary bed.',
            'During recovery, fast heart rate and deep breathing supply extra oxygen to the liver to aerobically break down lactic acid.',
          ],
        },
      },
    ],
  },

  // Combined Science 5129 & 0653
  {
    id: 'olevel-5129-22-mj24',
    title: 'Combined Science — Paper 2 (Theory)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Combined Science',
    syllabusCode: '5129',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 2',
    variant: '22',
    paperCode: '5129/22/M/J/24',
    durationMinutes: 105,
    totalMarks: 12,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '5129-22-mj24-q1',
        number: '1',
        topic: 'Combined Physics (Work, Power & Circuits)',
        commandWord: 'Calculate',
        marks: 6,
        prompt:
          'An electric kettle rated $230\\text{ V}$, $10\\text{ A}$ heats water for $120\\text{ s}$.\n(a) Calculate the power of the kettle.\n(b) Calculate the total electrical energy transferred in $120\\text{ s}$.\n(c) Suggest a suitable fuse rating for the kettle plug.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5129/22/M/J/24 Specimen Scheme · Q1',
          totalMarks: 6,
          markingPoints: [
            { part: '(a)', markCode: 'M1 A1', answer: '$2300\\text{ W}$', guidance: '$P = IV = 10 \\times 230$.' },
            { part: '(b)', markCode: 'M1 A1', answer: '$276\\,000\\text{ J}$ ($276\\text{ kJ}$)', guidance: '$E = Pt = 2300 \\times 120$.' },
            { part: '(c)', markCode: 'B1 B1', answer: '$13\\text{ A}$ fuse (just above normal operating current of $10\\text{ A}$).', guidance: 'Standard plug fuse rating above 10 A.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $2300\\text{ W}$ | (b) $276\\text{ kJ}$ | (c) $13\\text{ A}$',
          stepByStepWorking: [
            '(a) $P = IV = 10 \\times 230 = 2300\\text{ W}$.',
            '(b) $E = Pt = 2300 \\times 120 = 276\\,000\\text{ J} = 276\\text{ kJ}$.',
            '(c) Choose $13\\text{ A}$ fuse — immediately above $10\\text{ A}$ so normal current flows without blowing.',
          ],
        },
      },
      {
        id: '5129-22-mj24-q2',
        number: '2',
        topic: 'Combined Chemistry & Biology',
        commandWord: 'State',
        marks: 6,
        prompt:
          '(a) Balance the equation for photosynthesis and explain the role of chlorophyll.\n(b) Explain why dilute hydrochloric acid reacts faster with powdered calcium carbonate than marble chips of equal mass.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5129/22/M/J/24 Specimen Scheme · Q2',
          totalMarks: 6,
          markingPoints: [
            { part: '(a)', markCode: 'B3', answer: '$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$; chlorophyll absorbs light energy.', guidance: 'Balanced formula equation + chlorophyll function.' },
            { part: '(b)', markCode: 'B3', answer: 'Powder has larger surface area, increasing frequency of successful collisions per second.', guidance: 'Collision theory keywords.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$ | (b) Larger SA gives more frequent collisions',
          stepByStepWorking: [
            '(a) Balanced photosynthesis equation: $6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$. Chlorophyll absorbs light energy.',
            '(b) Powdered solid exposes greater surface area, leading to a higher frequency of successful particle collisions.',
          ],
        },
      },
    ],
  },

  // Computer Science 2210 Paper 2
  {
    id: 'olevel-2210-22-mj24',
    title: 'Computer Science — Paper 2 (Algorithms, Programming & Logic)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Computer Science',
    syllabusCode: '2210',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 2',
    variant: '22',
    paperCode: '2210/22/M/J/24',
    durationMinutes: 105,
    totalMarks: 13,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '2210-22-mj24-q1',
        number: '1',
        topic: 'Boolean Logic Gates & Truth Tables',
        commandWord: 'Write',
        marks: 6,
        prompt:
          'A greenhouse alarm output $X = 1$ when temperature sensor $T = 1$ AND humidity $H = 0$, OR when override switch $S = 1$.\n(a) Write a logic expression for $X$ in terms of $T$, $H$, and $S$.\n(b) Complete the truth table values of $X$ for all $8$ combinations of $(T, H, S)$.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2210/22/M/J/24 Specimen Scheme · Q1',
          totalMarks: 6,
          markingPoints: [
            { part: '(a)', markCode: 'B2', answer: '$X = (T \\text{ AND } (\\text{NOT } H)) \\text{ OR } S$', guidance: 'Correct precedence and operators.' },
            { part: '(b)', markCode: 'B4', answer: '$X=1$ whenever $S=1$ (4 rows) and for $(T=1, H=0, S=0)$; $X=0$ for $(0,0,0), (0,1,0), (1,1,0)$.', guidance: '1 mark per 2 correct rows.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $X = (T \\land \\neg H) \\lor S$ | (b) $X=0$ only for $(0,0,0), (0,1,0), (1,1,0)$',
          stepByStepWorking: [
            '(a) Logic expression: `X = (T AND NOT H) OR S`.',
            '(b) Whenever $S = 1$, $X = 1$. When $S = 0$, $X = 1$ only when $T = 1$ and $H = 0$.',
          ],
        },
      },
      {
        id: '2210-22-mj24-q2',
        number: '2',
        topic: 'Databases & SQL Queries',
        commandWord: 'Write',
        marks: 7,
        prompt:
          'A database table `RESULTS` stores fields `StudentID`, `Subject`, `Score`, and `Passed` (Boolean).\n(a) State why `StudentID` should be set as the primary key or part of a composite key.\n(b) Write an SQL query to display `StudentID` and `Score` for all `Physics` records where `Score >= 80`, sorted from highest score to lowest.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2210/22/M/J/24 Specimen Scheme · Q2',
          totalMarks: 7,
          markingPoints: [
            { part: '(a)', markCode: 'B2', answer: 'Uniquely identifies each student record; if a student takes multiple subjects, `(StudentID, Subject)` forms a unique composite key.', guidance: 'Unique identifier concept.' },
            { part: '(b)', markCode: 'B5', answer: 'SELECT StudentID, Score FROM RESULTS WHERE Subject = "Physics" AND Score >= 80 ORDER BY Score DESC;', guidance: 'SELECT, FROM, WHERE with AND, ORDER BY DESC.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'SELECT StudentID, Score FROM RESULTS WHERE Subject = "Physics" AND Score >= 80 ORDER BY Score DESC;',
          stepByStepWorking: [
            '(a) Primary/composite key guarantees each row is uniquely identifiable without duplicates.',
            '(b) SQL: `SELECT StudentID, Score FROM RESULTS WHERE Subject = "Physics" AND Score >= 80 ORDER BY Score DESC;`',
          ],
        },
      },
    ],
  },

  // ICT IGCSE 0417
  {
    id: 'igcse-0417-12-mj24',
    title: 'Information & Communication Technology — Paper 1 (Theory)',
    qualification: 'IGCSE',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'ICT',
    syllabusCode: '0417',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '0417/12/M/J/24',
    durationMinutes: 90,
    totalMarks: 12,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '0417-12-mj24-q1',
        number: '1',
        topic: 'Systems Life Cycle & Changeover Methods',
        commandWord: 'Compare',
        marks: 6,
        prompt:
          'A hospital is upgrading its patient record database system. Compare **parallel running** and **direct changeover** as implementation methods, recommending the safer option for the hospital.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0417/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 6,
          markingPoints: [
            { part: 'Parallel', markCode: 'B2', answer: 'Old and new systems run together; safer backup if new fails, but double data entry cost.', guidance: 'Advantage + disadvantage.' },
            { part: 'Direct', markCode: 'B2', answer: 'Old stopped overnight; cheaper/immediate, but catastrophic risk if bugs occur.', guidance: 'Advantage + risk.' },
            { part: 'Recommendation', markCode: 'B2', answer: 'Recommend parallel running because patient safety cannot tolerate system downtime or data loss.', guidance: 'Reasoned choice.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Recommend parallel running for zero downtime backup despite extra workload',
          stepByStepWorking: [
            'Parallel running operates old and new systems simultaneously: double workload, but immediate fallback if errors appear.',
            'Direct changeover switches instantly: lowest cost, highest risk.',
            'For critical hospital records, parallel running protects patient safety.',
          ],
        },
      },
      {
        id: '0417-12-mj24-q2',
        number: '2',
        topic: 'Spreadsheets & Relational Databases',
        commandWord: 'Explain',
        marks: 6,
        prompt:
          'Explain the difference between **validation** and **verification** when entering student marks into a spreadsheet, giving one named example of each.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0417/12/M/J/24 Specimen Scheme · Q2',
          totalMarks: 6,
          markingPoints: [
            { part: 'Validation', markCode: 'B3', answer: 'Automated check that data is reasonable/within rules (e.g., range check $0\\le \\text{mark} \\le 100$).', guidance: 'Definition + named check.' },
            { part: 'Verification', markCode: 'B3', answer: 'Check that copied/entered data matches original source (e.g., double data entry or visual check).', guidance: 'Definition + named check.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Validation checks reasonableness (range check); verification checks transcription accuracy (double entry)',
          stepByStepWorking: [
            'Validation uses rules (e.g. Range Check 0–100, Type Check) to reject impossible data automatically.',
            'Verification checks data matches the source (e.g. Double Entry or Visual Check) so `74` is not mistyped as `47`.',
          ],
        },
      },
    ],
  },

  // Economics 2281 O Level
  {
    id: 'olevel-2281-22-mj24',
    title: 'Economics — Paper 2 (Structured Questions)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Economics',
    syllabusCode: '2281',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 2',
    variant: '22',
    paperCode: '2281/22/M/J/24',
    durationMinutes: 135,
    totalMarks: 14,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '2281-22-mj24-q1',
        number: '1',
        topic: 'Inflation & Monetary Policy',
        commandWord: 'Analyse',
        marks: 8,
        prompt:
          'Analyse how a central bank raising the rate of interest can reduce demand-pull inflation in an economy.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2281/22/M/J/24 Specimen Scheme · Q1',
          totalMarks: 8,
          markingPoints: [
            { part: 'Saving & Borrowing', markCode: 'B4', answer: 'Higher interest rates increase reward for saving and cost of borrowing, reducing household consumption and firm investment.', guidance: 'Transmission chain required.' },
            { part: 'AD & Prices', markCode: 'B4', answer: 'Lower aggregate demand eases upward pressure on the general price level (CPI), while higher exchange rate lowers import costs.', guidance: 'Link to total demand and inflation.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Higher interest rates raise borrowing costs & saving incentives, lowering consumption/investment and curbing AD',
          stepByStepWorking: [
            '1. Borrowing becomes dearer (mortgages, loans) and saving more attractive.',
            '2. Consumer spending ($C$) and business investment ($I$) fall.',
            '3. Aggregate demand growth slows, easing demand-pull price pressure.',
          ],
        },
      },
      {
        id: '2281-22-mj24-q2',
        number: '2',
        topic: 'Market Failure & Indirect Taxation',
        commandWord: 'Discuss',
        marks: 6,
        prompt:
          'Explain why fuel is often subject to an indirect tax and identify one unintended consequence of a high fuel tax.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2281/22/M/J/24 Specimen Scheme · Q2',
          totalMarks: 6,
          markingPoints: [
            { part: 'Rationale', markCode: 'B3', answer: 'Internalises negative externalities (air pollution/congestion) and raises reliable tax revenue because PED is inelastic.', guidance: 'Externality + inelastic PED.' },
            { part: 'Consequence', markCode: 'B3', answer: 'Regressive impact on low-income commuters or higher transport/production costs causing cost-push inflation.', guidance: 'Clear economic evaluation.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Corrects negative pollution externalities & raises revenue; risk of regressive burden / cost-push inflation',
          stepByStepWorking: [
            'Fuel consumption generates negative externalities (emissions). Taxing it raises social cost awareness and government revenue due to inelastic PED.',
            'Unintended impact: regressive on lower-income households and raises freight costs across supply chains.',
          ],
        },
      },
    ],
  },

  // Commerce O Level 7100
  {
    id: 'olevel-7100-22-mj24',
    title: 'Commerce — Paper 2 (Written)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Commerce',
    syllabusCode: '7100',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 2',
    variant: '22',
    paperCode: '7100/22/M/J/24',
    durationMinutes: 120,
    totalMarks: 12,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '7100-22-mj24-q1',
        number: '1',
        topic: 'Banking, Insurance & Trade',
        commandWord: 'Explain',
        marks: 6,
        prompt:
          'Explain the principle of **indemnity** and **insurable interest** in commercial insurance, giving a business example of each.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 7100/22/M/J/24 Specimen Scheme · Q1',
          totalMarks: 6,
          markingPoints: [
            { part: 'Indemnity', markCode: 'B3', answer: 'Restoring the insured to the exact financial position prior to loss without making a profit (e.g., warehouse fire compensation).', guidance: 'Definition + example.' },
            { part: 'Insurable Interest', markCode: 'B3', answer: 'Insured must suffer direct financial loss if event happens (e.g., insuring own delivery van, not a rival firm’s van).', guidance: 'Definition + example.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Indemnity restores pre-loss position; Insurable interest requires direct financial stake',
          stepByStepWorking: [
            'Indemnity prevents profiting from loss — compensation equals actual value lost.',
            'Insurable interest means you can only insure assets whose damage directly causes you financial loss.',
          ],
        },
      },
      {
        id: '7100-22-mj24-q2',
        number: '2',
        topic: 'Warehousing & Containerisation',
        commandWord: 'Explain',
        marks: 6,
        prompt:
          'State three advantages of **bonded warehouses** for importers and exporters.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 7100/22/M/J/24 Specimen Scheme · Q2',
          totalMarks: 6,
          markingPoints: [
            { part: 'Points', markCode: 'B6', answer: 'Duty payment deferred until goods leave warehouse; goods can be repacked/graded/blended while in bond; aids re-export without paying import duty.', guidance: '2 marks per developed point.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Defer customs duty until sale, prepare/repack goods, avoid duty on re-exports',
          stepByStepWorking: [
            '1. Improves cash flow because customs duties are only paid when goods are cleared for home sale.',
            '2. Goods may be graded, bottled, or labelled while stored.',
            '3. Goods re-exported directly escape import customs duty.',
          ],
        },
      },
    ],
  },

  // English Language IGCSE 0500
  {
    id: 'igcse-0500-12-mj24',
    title: 'First Language English — Paper 1 (Reading)',
    qualification: 'IGCSE',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'English Language',
    syllabusCode: '0500',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '0500/12/M/J/24',
    durationMinutes: 120,
    totalMarks: 15,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '0500-12-mj24-q1',
        number: '1',
        topic: 'Summary Writing (120-Word Precision)',
        commandWord: 'Summarise',
        marks: 15,
        prompt:
          'Read the extract:\n*"Night trains across the mountain pass once carried timber and mail, yet modern travellers board them for silence rather than speed. Narrow berths smell faintly of cedarwood, lanterns flicker against frost-rimmed glass, and no signal bar disturbs the valley."* \nIdentify 5 benefits or sensory features of travelling by night train described in the extract using your own words where possible (aim for ~70–100 words).',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0500/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 15,
          markingPoints: [
            { part: 'Content', markCode: 'R1–R5', answer: 'Calm/tranquility instead of rush; historic heritage; pleasant natural scent (cedarwood); atmospheric lighting & mountain winter scenery; complete digital disconnection.', guidance: 'Award marks for distinct points without copying phrases verbatim.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Peace over speed, historic charm, pleasant wood aroma, atmospheric views, and digital quiet',
          stepByStepWorking: [
            'Select five distinct ideas: quiet escape from hurry, historic tradition, pleasant natural interior scent, evocative views/lighting, and freedom from mobile connectivity.',
            'Synthesise concisely in fluent own words without introductory filler.',
          ],
        },
      },
    ],
  },

  // English as a Second Language IGCSE 0510
  {
    id: 'igcse-0510-12-mj24',
    title: 'English as a Second Language — Paper 1 (Reading & Writing)',
    qualification: 'IGCSE',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'English as a Second Language',
    syllabusCode: '0510',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1 (Reading & Writing)',
    variant: '12',
    paperCode: '0510/12/M/J/24',
    durationMinutes: 120,
    totalMarks: 16,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '0510-12-mj24-q1',
        number: '1',
        topic: 'Email / Report Extended Writing',
        commandWord: 'Write',
        marks: 16,
        prompt:
          'Your school is planning an **Eco-Science Day** for students aged 14–16. Write an email (120–160 words) to your headteacher:\n- explaining why an Eco-Science Day would benefit students\n- suggesting two practical hands-on activities\n- proposing how students can help organise the event.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0510/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 16,
          markingPoints: [
            { part: 'Content', markCode: 'C1–C8', answer: 'All three bullet points covered clearly with supportive details.', guidance: 'Address every prompt bullet directly.' },
            { part: 'Language', markCode: 'L1–L8', answer: 'Polite semi-formal/formal email register, accurate tenses, cohesive connectors, varied vocabulary.', guidance: 'Consistent register for headteacher.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Structured semi-formal email covering benefits, 2 hands-on tasks, and student volunteer roles',
          stepByStepWorking: [
            'Greeting: "Dear Principal / Headteacher,"',
            'Paragraph 1: Benefit (turns classroom science into real climate problem-solving).',
            'Paragraph 2: Two practical tasks (solar-charger workshop & campus waste audit).',
            'Paragraph 3: Student eco-prefects manage registration and posters; polite sign-off.',
          ],
        },
      },
    ],
  },

  // Literature in English O Level 2010 & IGCSE 0475
  {
    id: 'olevel-2010-12-mj24',
    title: 'Literature in English — Paper 1 (Poetry & Prose)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Literature in English',
    syllabusCode: '2010',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '2010/12/M/J/24',
    durationMinutes: 90,
    totalMarks: 25,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '2010-12-mj24-q1',
        number: '1',
        topic: 'Poetry Analysis (Form, Imagery & Tone)',
        commandWord: 'Explore',
        marks: 25,
        prompt:
          'Read the short stanza:\n*"The clock ticks iron seconds through the hall;\nEach shadow lengthens like a cautious guest;\nWe hold our words behind a paper wall,\nAnd wait for dawn to put our fears to rest."*\nExplore how the poet vividly conveys tension and anticipation in these lines (AO1–AO4: focus on metaphor, simile, rhyme, and tone).',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2010/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 25,
          markingPoints: [
            { part: 'Language & Imagery', markCode: 'AO3', answer: '"Iron seconds" personifies time as heavy/unyielding; "cautious guest" simile creates creeping unease; "paper wall" implies fragile silence.', guidance: 'Embed concise quotes with close analysis.' },
            { part: 'Form & Effect', markCode: 'AO4', answer: 'Regular ABAB rhyme and measured metre mirror the relentless ticking clock.', guidance: 'Link form to emotional response.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Contrast of heavy "iron seconds" with fragile "paper wall" + ABAB ticking rhythm',
          stepByStepWorking: [
            '1. "iron seconds" conveys oppressive, metallic weight of waiting.',
            '2. Simile "like a cautious guest" animates shadows into quiet intruders.',
            '3. "paper wall" reveals how thin and breakable their composure is, reinforced by steady ABAB rhyme.',
          ],
        },
      },
    ],
  },

  // Urdu O Level 3248 (Paper 1 & 2), First Language 3247, IGCSE 0539
  {
    id: 'olevel-3248-01-mj24',
    title: 'Urdu (Second Language) — Paper 1 (Reading & Writing)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Urdu',
    syllabusCode: '3248',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '01',
    paperCode: '3248/01/M/J/24',
    durationMinutes: 120,
    totalMarks: 15,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '3248-01-mj24-q1',
        number: '1',
        topic: 'Directed, Discursive & Literary Urdu Composition (3247 / 3248)',
        commandWord: 'Write',
        marks: 15,
        prompt:
          'Write a balanced Urdu essay (approx. 200 words, Urdu script or Roman Urdu draft for practice) on:\n**"Digital Taleem: Fayday aur Nuqsanat" (Digital Education: Advantages and Disadvantages)**.\nInclude an engaging introduction, two advantages, two challenges, and a clear personal conclusion using at least two formal idioms (محاورات).',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 3248/01/M/J/24 Specimen Scheme · Extended Writing',
          totalMarks: 15,
          markingPoints: [
            { part: 'Content', markCode: 'C1–C7', answer: 'Clear balanced arguments covering accessibility/resources vs screen fatigue/distraction + reasoned conclusion.', guidance: 'Balanced structure essential.' },
            { part: 'Language', markCode: 'L1–L8', answer: 'Accurate grammar, formal vocabulary, cohesive connectors, and natural idioms (e.g., وقت کی اہمیت / علم کی روشنی).', guidance: 'Reward idiomatic fluency.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Balanced 4-paragraph Urdu essay with formal connectors and 2+ idioms',
          stepByStepWorking: [
            'Paragraph 1: Introduce how digital platforms reshaped modern classrooms.',
            'Paragraph 2: Advantages (global past papers, self-paced revision).',
            'Paragraph 3: Drawbacks (eye strain, social media distraction, unequal internet).',
            'Paragraph 4: Conclusion balancing technology with teacher mentorship and discipline.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-3247-01-mj24',
    title: 'Urdu (First Language) — Paper 1 (Reading & Directed Writing)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Urdu (First Language)',
    syllabusCode: '3247',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '01',
    paperCode: '3247/01/M/J/24',
    durationMinutes: 105,
    totalMarks: 15,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '3247-01-mj24-q1',
        number: '1',
        topic: 'Two-Passage Comparison & Synthesis (3247)',
        commandWord: 'Compare',
        marks: 15,
        prompt:
          'Compare how Passage A (an autobiographical memory of a childhood library) and Passage B (a modern magazine column on e-books) present the value of reading. Summarise key points of agreement and contrast in formal Urdu prose.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 3247/01/M/J/24 Specimen Scheme · Q1',
          totalMarks: 15,
          markingPoints: [
            { part: 'Synthesis', markCode: 'R1–R9', answer: 'Identifies shared respect for curiosity and knowledge alongside contrast between tactile memory vs convenience.', guidance: 'Explicit comparison required.' },
            { part: 'Style', markCode: 'W1–W6', answer: 'Sophisticated First Language Urdu register, smooth comparative connectives.', guidance: 'Cohesive formal prose.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Contrast nostalgic tactile libraries (Passage A) with accessible digital convenience (Passage B)',
          stepByStepWorking: [
            'Highlight common theme: reading nurtures empathy and lifelong thought.',
            'Contrast tone: lyrical nostalgia in Passage A vs analytical pragmatism in Passage B.',
          ],
        },
      },
    ],
  },
  {
    id: 'igcse-0539-01-mj24',
    title: 'Urdu as a Second Language — Paper 1 (Reading & Writing)',
    qualification: 'IGCSE',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Urdu',
    syllabusCode: '0539',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '01',
    paperCode: '0539/01/M/J/24',
    durationMinutes: 120,
    totalMarks: 12,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '0539-01-mj24-q1',
        number: '1',
        topic: 'English-to-Urdu Translation & Composition (0539)',
        commandWord: 'Translate',
        marks: 12,
        prompt:
          'Translate the following paragraph into natural, grammatically accurate Urdu:\n*"Every morning before sunrise, volunteers gather along the canal bank to plant neem and jamun saplings. Although the summer heat makes the work exhausting, they know these young trees will shelter future generations."*',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0539/01/M/J/24 Specimen Scheme · Translation',
          totalMarks: 12,
          markingPoints: [
            { part: 'Accuracy', markCode: 'T1–T8', answer: 'Accurate rendering of clauses: روزانہ صبح طلوعِ آفتاب سے پہلے رضاکار نہر کے کنارے نیم اور جامن کے پودے لگانے جمع ہوتے ہیں۔', guidance: 'Accurate tense and idioms, not word-for-word literalism.' },
            { part: 'Fluency', markCode: 'L1–L4', answer: 'اگرچہ گرمی کی شدت کام کو تھکا دینے والا بنا دیتی ہے، لیکن وہ جانتے ہیں کہ یہ ننھے درخت آنے والی نسلوں کو سایہ فراہم کریں گے۔', guidance: 'Natural Urdu syntax.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'روزانہ صبح طلوعِ آفتاب سے پہلے رضاکار نہر کے کنارے نیم اور جامن کے پودے لگانے جمع ہوتے ہیں...',
          stepByStepWorking: [
            'Clause 1: روزانہ صبح طلوعِ آفتاب سے پہلے رضاکار نہر کے کنارے نیم اور جامن کے پودے لگانے جمع ہوتے ہیں۔',
            'Clause 2: اگرچہ گرمی کی شدت اس کام کو تھکا دینے والا بنا دیتی ہے، تاہم وہ جانتے ہیں کہ یہ ننھے درخت آنے والی نسلوں کو سایہ فراہم کریں گے۔',
          ],
        },
      },
    ],
  },

  // Geography 2217 & History 2147
  {
    id: 'olevel-2217-12-mj24',
    title: 'Geography — Paper 1 (Geographical Themes)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Geography',
    syllabusCode: '2217',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '2217/12/M/J/24',
    durationMinutes: 105,
    totalMarks: 12,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '2217-12-mj24-q1',
        number: '1',
        topic: 'Plate Tectonics, Rivers, Coasts & Weather',
        commandWord: 'Explain',
        marks: 12,
        prompt:
          '(a) Explain how a meander develops into an oxbow lake (include erosion and deposition processes). [5]\n(b) With reference to a named earthquake or volcano case study, explain why people continue to live in hazard-prone areas. [7]',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2217/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 12,
          markingPoints: [
            { part: '(a)', markCode: 'L3 5m', answer: 'Fastest flow (thalweg) erodes outer concave bank (hydraulic action/abrasion), deposition on inner slip-off slope narrows meander neck until flood cuts through, sealing off oxbow lake.', guidance: 'Sequential fluvial processes.' },
            { part: '(b)', markCode: 'L3 7m', answer: 'Fertile volcanic soils, geothermal power, tourism jobs, strong family/cultural ties, high cost of relocation, earthquake-resistant building confidence (named example e.g., Mt Etna / Japan).', guidance: 'Named place + developed reasons.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Outer bank erosion + inner deposition -> neck cut-off | (b) Fertile soils, jobs, family ties, hazard tech',
          stepByStepWorking: [
            '(a) Helicoidal flow erodes the outer bend and deposits sediment on the inner bend; during flood, the river cuts straight across the narrow neck and seals off the old loop.',
            '(b) Case study (e.g., Mt Etna / Tokyo): fertile soils, tourism employment, geothermal energy, family roots, and engineered resistance keep populations settled.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-2147-12-mj24',
    title: 'History (Modern World) — Paper 1 (Structured Questions)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'History',
    syllabusCode: '2147',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '2147/12/M/J/24',
    durationMinutes: 120,
    totalMarks: 20,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '2147-12-mj24-q1',
        number: '1',
        topic: 'The Peace Treaties of 1919–23 & The League of Nations',
        commandWord: 'Discuss',
        marks: 20,
        prompt:
          '(a) Describe the main military restrictions imposed on Germany by the Treaty of Versailles. [4]\n(b) Why did Clemenceau feel dissatisfied with the Treaty of Versailles? [6]\n(c) "The League of Nations failed in the 1930s primarily because the USA never joined." How far do you agree? Explain your answer. [10]',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2147/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 20,
          markingPoints: [
            { part: '(a)', markCode: '4m', answer: 'Army capped at 100,000, conscription banned, no air force/submarines/tanks, 6 battleships only, Rhineland demilitarised.', guidance: '1 mark per point.' },
            { part: '(b)', markCode: '6m', answer: 'Wanted permanent buffer state in Rhineland, harsher breakup of Germany, felt Britain/USA blocked full French security guarantees.', guidance: 'Explain two distinct reasons.' },
            { part: '(c)', markCode: 'L4 10m', answer: 'Balance US absence (weakened sanctions & military muscle) against Great Depression self-interest, Britain/France appeasement in Manchuria & Abyssinia, and slow unanimous voting.', guidance: 'Two-sided evaluation + reasoned judgement.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) 100k army, Rhineland demilitarised | (b) Wanted permanent French security | (c) US absence + Great Depression & Anglo-French self-interest',
          stepByStepWorking: [
            '(a) 100,000 soldiers, no conscription, no air force/tanks/U-boats, demilitarised Rhineland.',
            '(b) France suffered immense devastation and wanted Germany split or permanently weakened beyond Lloyd George & Wilson’s compromise.',
            '(c) Evaluate US absence (sanctions lacked teeth) alongside Depression-driven nationalism and Anglo-French appeasement during Abyssinia (Hoare-Laval Pact).',
          ],
        },
      },
    ],
  },

  // Sociology 2251, Global Perspectives 2069, Environmental Management 5014
  {
    id: 'olevel-2251-12-mj24',
    title: 'Sociology — Paper 1 (Theory, Methods & Inequality)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Sociology',
    syllabusCode: '2251',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '2251/12/M/J/24',
    durationMinutes: 120,
    totalMarks: 12,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '2251-12-mj24-q1',
        number: '1',
        topic: 'Theory & Sociological Research Methods',
        commandWord: 'Evaluate',
        marks: 12,
        prompt:
          '(a) Distinguish between **validity** and **reliability** in sociological research. [4]\n(b) Explain two limitations of using covert participant observation to study youth subcultures. [8]',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2251/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 12,
          markingPoints: [
            { part: '(a)', markCode: '4m', answer: 'Validity = true, authentic picture (Verstehen); Reliability = repeatable with consistent results.', guidance: 'Clear conceptual distinction.' },
            { part: '(b)', markCode: '8m', answer: 'Ethical lack of informed consent/deception; difficulty recording field notes openly; risk of "going native" losing objectivity; low generalisability.', guidance: 'Two developed limitations.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Validity = truthfulness; Reliability = repeatability | (b) Ethics/consent & "going native" bias',
          stepByStepWorking: [
            '(a) Validity captures genuine meanings; reliability ensures another researcher gets consistent findings using the same tool.',
            '(b) Covert observation violates informed consent and risks researcher bias ("going native") plus hard note-taking.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-2069-12-mj24',
    title: 'Global Perspectives — Paper 1 (Written Examination)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Global Perspectives',
    syllabusCode: '2069',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '2069/12/M/J/24',
    durationMinutes: 85,
    totalMarks: 12,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '2069-12-mj24-q1',
        number: '1',
        topic: 'Evaluating Claims, Evidence, Bias & Vested Interest',
        commandWord: 'Evaluate',
        marks: 12,
        prompt:
          'Source A is a press release from a bottled-water company claiming plastic recycling alone solves ocean pollution. Evaluate the strength of Source A’s reasoning, commenting on **vested interest**, **missing evidence**, and **alternative perspectives**.',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2069/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 12,
          markingPoints: [
            { part: 'Bias', markCode: 'AO2 4m', answer: 'Clear commercial vested interest to protect single-use bottle sales and avoid regulation.', guidance: 'Identify motive.' },
            { part: 'Evidence Gap', markCode: 'AO2 4m', answer: 'Ignores global recycling capacity rates (<10% recycled) and microplastic leakage.', guidance: 'Critique claim.' },
            { part: 'Alternatives', markCode: 'AO3 4m', answer: 'Environmental NGOs & municipalities advocate refill infrastructure, Extended Producer Responsibility, and bans.', guidance: 'Balanced synthesis.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: 'Weakened by corporate vested interest, omitted low recycling statistics, and neglect of source reduction',
          stepByStepWorking: [
            '1. Vested interest: company profits depend on continuing single-use plastic production.',
            '2. Missing evidence: fails to cite actual collection/recycling rates or microplastics.',
            '3. Counter-perspective: refill stations and producer bans tackle root waste better than voluntary recycling.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-5014-12-mj24',
    title: 'Environmental Management — Paper 1 (Theory)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Environmental Management',
    syllabusCode: '5014',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '5014/12/M/J/24',
    durationMinutes: 105,
    totalMarks: 12,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '5014-12-mj24-q1',
        number: '1',
        topic: 'Agriculture, Soil Erosion & Water Management',
        commandWord: 'Explain',
        marks: 12,
        prompt:
          '(a) Explain how **terracing** and **contour ploughing** reduce soil erosion on steep hillsides. [6]\n(b) Describe the process of **eutrophication** caused by excessive fertiliser runoff into freshwater lakes. [6]',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5014/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 12,
          markingPoints: [
            { part: '(a)', markCode: '6m', answer: 'Terraces flatten slopes creating steps that slow surface runoff and allow infiltration; contour ploughing furrows perpendicular to slope trap water and soil.', guidance: 'Slowing runoff velocity + infiltration.' },
            { part: '(b)', markCode: '6m', answer: 'Nitrates/phosphates leach into water -> algal bloom blocks sunlight -> submerged plants die -> aerobic bacteria decompose dead matter consuming dissolved oxygen -> fish suffocate.', guidance: 'Full causal chain.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Slow surface runoff & boost infiltration | (b) Nitrate leaching -> algal bloom -> bacterial O2 depletion',
          stepByStepWorking: [
            '(a) Level steps and contour furrows interrupt downhill water flow, cutting kinetic energy and increasing infiltration.',
            '(b) Fertiliser leaching fuels surface algal blooms, shading aquatic plants; bacterial decay strips dissolved $\\text{O}_2$, killing fish.',
          ],
        },
      },
    ],
  },

  // Food & Nutrition 6065, Travel & Tourism 7096, Design & Technology 6043, Agriculture 5038, Marine Science 5180
  {
    id: 'olevel-6065-12-mj24',
    title: 'Food & Nutrition — Paper 1 (Theory)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Food & Nutrition',
    syllabusCode: '6065',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '6065/12/M/J/24',
    durationMinutes: 120,
    totalMarks: 10,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '6065-12-mj24-q1',
        number: '1',
        topic: 'Nutrients, Dietary Reference Values & Energy Balance',
        commandWord: 'Explain',
        marks: 10,
        prompt:
          '(a) State two functions of **dietary fibre (NSP)** and name two rich food sources. [4]\n(b) Explain why teenage girls require higher **iron** and **vitamin C** intake in their daily diet. [6]',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 6065/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 10,
          markingPoints: [
            { part: '(a)', markCode: '4m', answer: 'Adds bulk for peristalsis/prevents constipation, lowers bowel disease risk; sources: wholemeal grains, oats, beans, vegetables.', guidance: '2 functions + 2 sources.' },
            { part: '(b)', markCode: '6m', answer: 'Iron forms haemoglobin to replace menstrual blood loss and prevent anaemia; Vitamin C boosts non-haem iron absorption in the small intestine.', guidance: 'Link haemoglobin + absorption.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Prevents constipation, aids peristalsis; wholegrains/pulses | (b) Haemoglobin replacement + iron absorption',
          stepByStepWorking: [
            '(a) Fibre absorbs water, softens faeces, stimulates peristalsis; found in wholemeal bread, oats, lentils, fruit skins.',
            '(b) Iron replaces monthly haemoglobin loss; Vitamin C converts $\\text{Fe}^{3+}$ to absorbable $\\text{Fe}^{2+}$ to prevent anaemia.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-7096-12-mj24',
    title: 'Travel & Tourism — Paper 1 (Core Paper)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Travel & Tourism',
    syllabusCode: '7096',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '7096/12/M/J/24',
    durationMinutes: 120,
    totalMarks: 10,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '7096-12-mj24-q1',
        number: '1',
        topic: 'Managing Destinations, Sustainable Tourism & Impacts',
        commandWord: 'Explain',
        marks: 10,
        prompt:
          'A coastal resort experiences strong summer seasonality.\n(a) Explain two negative economic or social impacts of **seasonality** on local workers. [4]\n(b) Suggest three strategies the destination board can use to attract visitors during the off-peak season. [6]',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 7096/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 10,
          markingPoints: [
            { part: '(a)', markCode: '4m', answer: 'Seasonal unemployment / zero-hour income gaps; underused hotel infrastructure and lower service quality from high staff turnover.', guidance: 'Two explained impacts.' },
            { part: '(b)', markCode: '6m', answer: 'Cultural/food festivals, discounted off-peak packages, MICE business conferences, indoor wellness/heritage attractions.', guidance: 'Three practical strategies.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Seasonal unemployment & idle facilities | (b) Off-peak discounts, MICE conferences, festivals',
          stepByStepWorking: [
            '(a) Workers lose steady year-round pay and hotels sit half-empty during winter months.',
            '(b) Host winter cultural festivals, offer off-peak package discounts, and market conference/business tourism.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-6043-12-mj24',
    title: 'Design & Technology — Paper 1 (Design)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Design & Technology',
    syllabusCode: '6043',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '6043/12/M/J/24',
    durationMinutes: 75,
    totalMarks: 10,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '6043-12-mj24-q1',
        number: '1',
        topic: 'Design Process, Ergonomics, Aesthetics & Sustainability',
        commandWord: 'Explain',
        marks: 10,
        prompt:
          'A designer is creating a portable solar reading lamp for outdoor study.\n(a) Explain how **ergonomics** and **anthropometrics** influence the handle and switch placement. [4]\n(b) Apply three of the **6 Rs of Sustainability** to improve the lamp’s environmental lifecycle. [6]',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 6043/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 10,
          markingPoints: [
            { part: '(a)', markCode: '4m', answer: 'Anthropometric 5th–95th percentile hand grip sizing; ergonomic non-slip textured grip and thumb-reachable switch.', guidance: 'User comfort + measurement data.' },
            { part: '(b)', markCode: '6m', answer: 'Repair (modular replaceable battery), Recycle (separable ABS/aluminium shell), Reduce (low-power LED & minimal packaging).', guidance: 'Three Rs applied specifically.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) 5th–95th percentile grip + thumb switch | (b) Repair (modular battery), Recycle, Reduce',
          stepByStepWorking: [
            '(a) Hand width percentiles set handle diameter; ergonomics places switch under thumb with tactile grip.',
            '(b) Repairable snap-fit battery door, recyclable single-polymer casing, and reduced LED power draw.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-5038-12-mj24',
    title: 'Agriculture — Paper 1 (Theory)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Agriculture',
    syllabusCode: '5038',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '5038/12/M/J/24',
    durationMinutes: 105,
    totalMarks: 10,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '5038-12-mj24-q1',
        number: '1',
        topic: 'Soil Science, Fertility, Erosion & Water Conservation',
        commandWord: 'Explain',
        marks: 10,
        prompt:
          '(a) State the roles of **Nitrogen (N)**, **Phosphorus (P)**, and **Potassium (K)** in crop growth and identify one deficiency symptom of Nitrogen. [4]\n(b) Explain three benefits of incorporating **leguminous crops** into a four-year crop rotation. [6]',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5038/12/M/J/24 Specimen Scheme · Q1',
          totalMarks: 10,
          markingPoints: [
            { part: '(a)', markCode: '4m', answer: 'N = leaf/protein growth (yellowing/chlorosis of older leaves); P = root development; K = flowering/fruit & disease resistance.', guidance: '1 mark each.' },
            { part: '(b)', markCode: '6m', answer: 'Rhizobium bacteria in root nodules fix atmospheric nitrogen into nitrates; breaks pest/disease life cycles; adds organic humus when ploughed in.', guidance: 'Three clear agricultural gains.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) N: leaves (chlorosis if lacking), P: roots, K: fruit | (b) Nitrogen fixation, pest cycle break, humus',
          stepByStepWorking: [
            '(a) N drives amino acids/chlorophyll (lack gives stunted yellow leaves); P builds roots; K supports flowers/fruit.',
            '(b) Legume nodules host Rhizobium bacteria fixing $\\text{N}_2$, disrupt soil-borne pests, and boost organic matter.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-5180-01-mj24',
    title: 'Marine Science — Paper 1 (Structured)',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Marine Science',
    syllabusCode: '5180',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '01',
    paperCode: '5180/01/M/J/24',
    durationMinutes: 90,
    totalMarks: 10,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '5180-01-mj24-q1',
        number: '1',
        topic: 'Marine Ecosystems, Coral Reefs & Sustainable Fisheries',
        commandWord: 'Explain',
        marks: 10,
        prompt:
          '(a) Describe the mutualistic relationship between reef-building coral polyps and **zooxanthellae** algae. [4]\n(b) Explain how rising sea surface temperatures cause **coral bleaching** and suggest two fisheries management measures that protect reef biodiversity. [6]',
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5180/01/M/J/24 Specimen Scheme · Q1',
          totalMarks: 10,
          markingPoints: [
            { part: '(a)', markCode: '4m', answer: 'Zooxanthellae photosynthesise supplying glucose/oxygen to coral; polyp gives shelter and $\\text{CO}_2$/nitrates for photosynthesis.', guidance: 'Two-way exchange.' },
            { part: '(b)', markCode: '6m', answer: 'Thermal stress causes coral to expel zooxanthellae turning skeleton white; protect via Marine Protected Areas (no-take zones), minimum mesh sizes, and fishing quotas.', guidance: 'Mechanism + 2 management controls.' },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Mutualism: algae supply glucose, coral gives shelter/CO2 | (b) Heat expels algae; MPAs & mesh limits',
          stepByStepWorking: [
            '(a) Photosynthetic zooxanthellae feed coral polyps while receiving protection and metabolic wastes ($\\text{CO}_2$, nitrates).',
            '(b) Warm water stresses algae into producing toxins so polyps expel them (bleaching). Marine Protected Areas and gear/quota limits sustain reef stocks.',
          ],
        },
      },
    ],
  },
];
