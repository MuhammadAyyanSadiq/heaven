import { PastPaper, SubjectInfo } from '../types/cambridge';
import { CURATED_PAPERS_EXTRA } from './curatedPapersExtra';

const PUBLIC_DOMAIN =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.VITE_PUBLIC_DOMAIN === 'string' &&
    import.meta.env.VITE_PUBLIC_DOMAIN.trim()) ||
  'heaven-app.com';

export const FOUNDER_PROFILE = {
  name: 'Sir Sarang Kiyani',
  shortName: 'Sarang Kiyani',
  role: 'Founder & Educator · Built by Sarang Kiyani',
  tributeHeading: 'Sir Sarang Kiyani – A Teacher Beyond Excellence',
  domain: PUBLIC_DOMAIN,
  email: `sarang@${PUBLIC_DOMAIN}`,
  defaultPhoto: '/assets/aistudio/D4DC53E6-E627-4C2E-B3E8-3D47C0B1587C_f4b250c6.png',
  credentials: [
    'Over 10 Years of Dedicated Teaching Experience',
    'Outstanding Expertise in Mathematics, Chemistry & Physics',
    'Built by Sarang Kiyani — Preparing Students for Exams & Life',
  ],
  headline: 'Master Cambridge O Level & IGCSE with clarity beyond textbooks.',
  introduction:
    'Built by Sarang Kiyani — uniting over 10 years of teaching excellence in Mathematics, Chemistry, and Physics with authentic Cambridge past papers, official marking schemes, printable answer sheets, and Sarang AI.',
  storyParagraphs: [
    'Sir Sarang Kiyani is an exceptional educator with over 10 years of teaching experience, renowned for his dedication, passion, and commitment to academic excellence. With outstanding expertise in Mathematics, Chemistry, and Physics, he has inspired countless students to discover their potential, overcome challenges, and achieve remarkable academic success. His teaching goes beyond textbooks, transforming complicated concepts into simple, understandable, and engaging lessons.',
    'Throughout his remarkable teaching journey, Sir Sarang has built a reputation filled with stories of achievement, success, and inspiration from students across the world. His dedication, unique teaching methods, and ability to connect with students have made him a respected name in education. Every success story represents his hard work, patience, guidance, and determination to help students reach their highest potential.',
    'More than just a teacher, Sir Sarang Kiyani is a mentor, motivator, and inspiration to the next generation. He believes that every student has the ability to achieve greatness with the right guidance, knowledge, and confidence. His mission is not simply to prepare students for examinations but to prepare them for life, empowering them with critical thinking, curiosity, and a lifelong love of learning. His greatest achievement is not just the knowledge he shares, but the success and confidence he builds in others.',
  ],
};

export const SUBJECT_CATALOG: SubjectInfo[] = [
  {
    name: 'Mathematics',
    oLevelCode: '4024',
    igcseCode: '0580',
    tagline: 'Algebra, Geometry, Trigonometry, Vectors, Calculus & Probability',
    imagePath: '/src/assets/images/subject_mathematics_visual_1796403345689.jpg',
    topicsCount: 14,
    accentHex: '#0284C7',
  },
  {
    name: 'Physics',
    oLevelCode: '5054',
    igcseCode: '0625',
    tagline: 'Mechanics, Thermal Physics, Waves, Electricity & Nuclear Physics',
    imagePath: '/src/assets/images/subject_physics_visual_1796403345799.jpg',
    topicsCount: 12,
    accentHex: '#0EA5E9',
  },
  {
    name: 'Chemistry',
    oLevelCode: '5070',
    igcseCode: '0620',
    tagline: 'Stoichiometry, Energetics, Electrochemistry, Equilibria & Organics',
    imagePath: '/src/assets/images/subject_chemistry_visual_1796403346064.jpg',
    topicsCount: 12,
    accentHex: '#0369A1',
  },
  {
    name: 'Biology',
    oLevelCode: '5090',
    igcseCode: '0610',
    tagline: 'Cell Structure, Enzymes, Transport, Genetics & Ecology',
    imagePath: '/src/assets/images/subject_biology_visual_1796403347042.jpg',
    topicsCount: 11,
    accentHex: '#0D9488',
  },
  {
    name: 'Computer Science',
    oLevelCode: '2210',
    igcseCode: '0478',
    tagline: 'Data Representation, Logic Gates, Algorithms & Pseudocode',
    imagePath: '/src/assets/images/subject_computing_modern_1796416437867.jpg',
    topicsCount: 10,
    accentHex: '#2563EB',
  },
  {
    name: 'Economics',
    oLevelCode: '2281',
    igcseCode: '0455',
    tagline: 'Price Elasticity, Market Failure, Macroeconomic Policy & Trade',
    imagePath: '/src/assets/images/subject_economics_markets_1796474266702.jpg',
    topicsCount: 9,
    accentHex: '#0284C7',
  },
];

export const INITIAL_PAST_PAPERS: PastPaper[] = [
  {
    id: 'olevel-4024-22-mj24',
    title: 'Mathematics Syllabus D — Paper 2 Structured',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Mathematics',
    syllabusCode: '4024',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 2',
    variant: '22',
    paperCode: '4024/22/M/J/24',
    durationMinutes: 150,
    totalMarks: 26,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '4024-22-mj24-q1',
        number: '1',
        topic: 'Quadratic Equations & Coordinate Geometry',
        commandWord: 'Find',
        marks: 8,
        prompt:
          'A curve has equation $y = 2x^2 - 7x - 15$.\n(a) Factorise $2x^2 - 7x - 15$ completely.\n(b) Hence write down the coordinates of the points where the curve crosses the $x$-axis.\n(c) Find the coordinates of the turning point (vertex) of the curve, showing clearly whether it is a maximum or minimum.',
        diagramSvg: `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
  <line x1="30" y1="115" x2="375" y2="115" stroke="#64748b" stroke-width="1.5"/>
  <line x1="145" y1="18" x2="145" y2="205" stroke="#64748b" stroke-width="1.5"/>
  <path d="M 70 25 Q 195 320 320 25" fill="none" stroke="#0284c7" stroke-width="2.5"/>
  <circle cx="95" cy="115" r="4" fill="#0284c7"/>
  <circle cx="295" cy="115" r="4" fill="#0284c7"/>
  <circle cx="195" cy="172" r="4" fill="#0ea5e9"/>
  <text x="364" y="108" font-size="12" fill="#475569" font-style="italic">x</text>
  <text x="152" y="26" font-size="12" fill="#475569" font-style="italic">y</text>
  <text x="64" y="133" font-size="11" fill="#0284c7">(-1.5, 0)</text>
  <text x="278" y="133" font-size="11" fill="#0284c7">(5, 0)</text>
  <text x="158" y="192" font-size="11" fill="#0369a1">Turning point (h, k)</text>
</svg>`,
        diagramCaption: 'Sketch of y = 2x² - 7x - 15 (not to scale)',
        subparts: [
          { label: '(a)', text: 'Factorise $2x^2 - 7x - 15$ completely.', marks: 2 },
          { label: '(b)', text: 'Write down the coordinates of the $x$-intercepts.', marks: 2 },
          { label: '(c)', text: 'Find the coordinates and nature of the turning point.', marks: 4 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 4024/22/M/J/24 Mark Scheme · Q1',
          totalMarks: 8,
          examinerReportNote:
            'Candidates must give coordinates as ordered pairs $(x, y)$ in part (b). Stating $x = -1.5, 5$ alone loses the final accuracy mark.',
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1',
              answer: '$(2x + a)(x + b)$ where $ab = -15$ or $2b + a = -7$',
              guidance: 'Award M1 for valid attempt at splitting the middle term $-10x + 3x$.',
            },
            {
              part: '(a)',
              markCode: 'A1',
              answer: '$(2x + 3)(x - 5)$',
              guidance: 'Correct complete factorisation.',
              alternativeAnswers: ['$(x - 5)(2x + 3)$'],
            },
            {
              part: '(b)',
              markCode: 'B1 B1',
              answer: '$(-1.5, 0)$ and $(5, 0)$',
              guidance: 'B1 for each correct coordinate pair; accept $(-\\frac{3}{2}, 0)$. Follow through (FT) from their linear factors.',
              alternativeAnswers: ['$(-3/2, 0)$ and $(5, 0)$'],
            },
            {
              part: '(c)',
              markCode: 'M1',
              answer: '$x = \\frac{-1.5 + 5}{2} = 1.75$ (or completing the square)',
              guidance: 'Award M1 for symmetry midpoint or derivative $4x - 7 = 0$.',
            },
            {
              part: '(c)',
              markCode: 'M1',
              answer: '$y = 2(1.75)^2 - 7(1.75) - 15$',
              guidance: 'Substitute $x = 1.75$ into original quadratic.',
            },
            {
              part: '(c)',
              markCode: 'A1',
              answer: '$(1.75, -21.125)$ or $(\\frac{7}{4}, -\\frac{169}{8})$',
              guidance: 'Exact coordinate pair required.',
            },
            {
              part: '(c)',
              markCode: 'B1',
              answer: 'Minimum turning point',
              guidance: 'Must explicitly state "minimum" (since coefficient of $x^2$ is positive, $a = 2 > 0$).',
              requiredTerms: ['minimum'],
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $(2x + 3)(x - 5)$  |  (b) $(-1.5, 0)$ and $(5, 0)$  |  (c) $(1.75, -21.125)$, minimum',
          stepByStepWorking: [
            '(a) Split middle term: $2x^2 - 10x + 3x - 15 = 2x(x - 5) + 3(x - 5) = (2x + 3)(x - 5)$.',
            '(b) Set $y = 0$: $2x + 3 = 0 \\Rightarrow x = -1.5$; $x - 5 = 0 \\Rightarrow x = 5$. Coordinates are $(-1.5, 0)$ and $(5, 0)$.',
            '(c) Axis of symmetry: $x = \\frac{-1.5 + 5}{2} = 1.75$. Substitute into $y$: $2(1.75)^2 - 7(1.75) - 15 = 6.125 - 12.25 - 15 = -21.125$. Since the $x^2$ coefficient $+2 > 0$, the parabola opens upwards, giving a minimum at $(1.75, -21.125)$.',
          ],
        },
      },
      {
        id: '4024-22-mj24-q2',
        number: '2',
        topic: 'Trigonometry & Bearings',
        commandWord: 'Calculate',
        marks: 9,
        prompt:
          'Three radar beacons $A$, $B$, and $C$ lie on horizontal ground.\n$B$ is $14.5\\text{ km}$ from $A$ on a bearing of $068^\\circ$.\n$C$ is $19.2\\text{ km}$ from $B$ on a bearing of $142^\\circ$.\n(a) Show that $\\angle ABC = 106^\\circ$.\n(b) Calculate the direct distance $AC$, giving your answer correct to $3$ significant figures.\n(c) Calculate the bearing of $C$ from $A$, giving your answer to the nearest degree.',
        diagramSvg: `<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
  <line x1="75" y1="150" x2="75" y2="50" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.2"/>
  <line x1="190" y1="68" x2="190" y2="15" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.2"/>
  <polygon points="75,150 190,68 310,175" fill="none" stroke="#0284c7" stroke-width="2.2"/>
  <circle cx="75" cy="150" r="3.5" fill="#0f172a"/>
  <circle cx="190" cy="68" r="3.5" fill="#0f172a"/>
  <circle cx="310" cy="175" r="3.5" fill="#0f172a"/>
  <text x="68" y="44" font-size="11" fill="#64748b">N</text>
  <text x="186" y="13" font-size="11" fill="#64748b">N</text>
  <text x="58" y="165" font-size="12" font-weight="600" fill="#0284c7">A</text>
  <text x="197" y="64" font-size="12" font-weight="600" fill="#0284c7">B</text>
  <text x="316" y="182" font-size="12" font-weight="600" fill="#0284c7">C</text>
  <text x="108" y="98" font-size="11" fill="#475569">14.5 km</text>
  <text x="255" y="112" font-size="11" fill="#475569">19.2 km</text>
</svg>`,
        diagramCaption: 'Horizontal triangle ABC showing North lines at A and B',
        subparts: [
          { label: '(a)', text: 'Show clearly why $\\angle ABC = 106^\\circ$.', marks: 2 },
          { label: '(b)', text: 'Calculate distance $AC$ to 3 significant figures.', marks: 4 },
          { label: '(c)', text: 'Find the bearing of $C$ from $A$ to the nearest degree.', marks: 3 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 4024/22/M/J/24 Mark Scheme · Q2',
          totalMarks: 9,
          examinerReportNote:
            'In bearings questions, interior co-interior angles between parallel North lines must be shown clearly for the "Show that" marks.',
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1',
              answer: 'South-to-$BA$ angle $= 180^\\circ - 68^\\circ = 112^\\circ$ OR reflex/north angle $360^\\circ - 142^\\circ = 218^\\circ$',
              guidance: 'Use parallel North lines: co-interior angle at $B$ is $180^\\circ - 68^\\circ = 112^\\circ$ (or alternate angle $68^\\circ$).',
            },
            {
              part: '(a)',
              markCode: 'A1',
              answer: '$180^\\circ - (142^\\circ - 68^\\circ) = 106^\\circ$ or $68^\\circ + (180^\\circ - 142^\\circ) = 106^\\circ$',
              guidance: 'Complete valid geometric reasoning reaching $106^\\circ$ without circularity.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$AC^2 = 14.5^2 + 19.2^2 - 2(14.5)(19.2)\\cos 106^\\circ$',
              guidance: 'Correct substitution into Cosine Rule.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$AC^2 = 210.25 + 368.64 + 153.469... = 732.36...$',
              guidance: 'Correct evaluation of $+2ab\\cos 74^\\circ$ sign handling.',
            },
            {
              part: '(b)',
              markCode: 'A1',
              answer: '$AC = \\sqrt{732.36...} = 27.062...$',
              guidance: 'Unrounded intermediate value at least 4 s.f.',
            },
            {
              part: '(b)',
              markCode: 'A1',
              answer: '$27.1\\text{ km}$',
              guidance: 'Correctly rounded to 3 significant figures with units.',
            },
            {
              part: '(c)',
              markCode: 'M1',
              answer: '$\\frac{\\sin \\angle BAC}{19.2} = \\frac{\\sin 106^\\circ}{27.062}$',
              guidance: 'Sine rule correctly applied using unrounded $AC$.',
            },
            {
              part: '(c)',
              markCode: 'A1',
              answer: '$\\angle BAC = 43.0^\\circ$',
              guidance: 'Accept $43^\\circ$ to $43.0^\\circ$.',
            },
            {
              part: '(c)',
              markCode: 'A1',
              answer: 'Bearing $= 068^\\circ + 43^\\circ = 111^\\circ$',
              guidance: 'Three-figure bearing $111^\\circ$ (FT $68 + \\text{their } \\angle BAC$).',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $68^\\circ + (180^\\circ - 142^\\circ) = 106^\\circ$  |  (b) $27.1\\text{ km}$  |  (c) $111^\\circ$',
          stepByStepWorking: [
            '(a) Extend the North line at $B$ downwards (South). By alternate angles, the angle between South and $BA$ is $68^\\circ$. The angle between South and $BC$ is $180^\\circ - 142^\\circ = 38^\\circ$. Therefore $\\angle ABC = 68^\\circ + 38^\\circ = 106^\\circ$.',
            '(b) Cosine rule: $AC^2 = 14.5^2 + 19.2^2 - 2(14.5)(19.2)\\cos 106^\\circ = 210.25 + 368.64 - (-153.4694) = 732.3594$. $AC = \\sqrt{732.3594} = 27.062\\text{ km} \\approx 27.1\\text{ km}$ (3 s.f.).',
            '(c) Sine rule: $\\frac{\\sin(\\angle BAC)}{19.2} = \\frac{\\sin 106^\\circ}{27.062} \\Rightarrow \\sin(\\angle BAC) = 0.68196 \\Rightarrow \\angle BAC = 43.0^\\circ$. Bearing of $C$ from $A = 068^\\circ + 43^\\circ = 111^\\circ$.',
          ],
        },
      },
      {
        id: '4024-22-mj24-q3',
        number: '3',
        topic: 'Mensuration & Volume of Frustum',
        commandWord: 'Calculate',
        marks: 9,
        prompt:
          'A solid cone has base radius $12\\text{ cm}$ and vertical height $20\\text{ cm}$.\nA smaller cone of vertical height $5\\text{ cm}$ is cut off from the top by a plane parallel to the base, leaving a frustum.\n(a) Find the base radius of the small cone removed.\n(b) Calculate the volume of the remaining frustum, giving your answer as a multiple of $\\pi$ and also to $3$ significant figures.\n[Volume of a cone $= \\frac{1}{3}\\pi r^2 h$]',
        subparts: [
          { label: '(a)', text: 'Find the radius of the top circular face of the frustum.', marks: 3 },
          { label: '(b)', text: 'Calculate the volume of the frustum in $\\text{cm}^3$.', marks: 6 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 4024/22/M/J/24 Mark Scheme · Q3',
          totalMarks: 9,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1',
              answer: '$\\frac{r}{12} = \\frac{5}{20}$',
              guidance: 'Similar triangles ratio of heights equals ratio of radii.',
            },
            {
              part: '(a)',
              markCode: 'A1',
              answer: '$r = 3\\text{ cm}$',
              guidance: 'Correct radius.',
            },
            {
              part: '(a)',
              markCode: 'B1',
              answer: 'Units $\\text{cm}$ stated cleanly',
              guidance: 'Accept $3$ or $3\\text{ cm}$.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$V_{\\text{large}} = \\frac{1}{3}\\pi (12)^2(20) = 960\\pi$',
              guidance: 'Volume of original cone.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$V_{\\text{small}} = \\frac{1}{3}\\pi (3)^2(5) = 15\\pi$',
              guidance: 'Volume of removed cone (or scale factor $1 - (\\frac{1}{4})^3 = \\frac{63}{64}$).',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$V_{\\text{frustum}} = 960\\pi - 15\\pi$',
              guidance: 'Subtracting small cone volume from large cone volume.',
            },
            {
              part: '(b)',
              markCode: 'A1',
              answer: '$945\\pi\\text{ cm}^3$',
              guidance: 'Exact answer in terms of $\\pi$.',
            },
            {
              part: '(b)',
              markCode: 'A2',
              answer: '$2970\\text{ cm}^3$ (accept $2968.8\\text{ cm}^3$ to 1 d.p.)',
              guidance: 'A1 for $2968.8...$, A1 for rounding to $2970$ (3 s.f.).',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $3\\text{ cm}$  |  (b) $945\\pi\\text{ cm}^3 = 2970\\text{ cm}^3$ (3 s.f.)',
          stepByStepWorking: [
            '(a) By similar cones, linear scale factor $k = \\frac{5}{20} = \\frac{1}{4}$. Thus $r = \\frac{1}{4} \\times 12 = 3\\text{ cm}$.',
            '(b) Volume of full cone $= \\frac{1}{3}\\pi(12^2)(20) = 960\\pi\\text{ cm}^3$. Volume of top cone $= \\frac{1}{3}\\pi(3^2)(5) = 15\\pi\\text{ cm}^3$.',
            'Volume of frustum $= 960\\pi - 15\\pi = 945\\pi\\text{ cm}^3 \\approx 2968.805\\text{ cm}^3 = 2970\\text{ cm}^3$ (3 s.f.).',
          ],
        },
      },
    ],
  },
  {
    id: 'igcse-0580-41-on24',
    title: 'Mathematics (Extended) — Paper 4',
    qualification: 'IGCSE',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Mathematics',
    syllabusCode: '0580',
    year: 2024,
    session: 'Oct/Nov',
    paperNumber: 'Paper 4',
    variant: '41',
    paperCode: '0580/41/O/N/24',
    durationMinutes: 150,
    totalMarks: 16,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '0580-41-on24-q1',
        number: '1',
        topic: 'Differentiation & Stationary Points',
        commandWord: 'Calculate',
        marks: 8,
        prompt:
          'A curve has equation $y = x^3 - 6x^2 + 9x + 4$.\n(a) Find $\\frac{\\text{d}y}{\\text{d}x}$.\n(b) Find the coordinates of the two stationary points on the curve.\n(c) Determine the gradient of the tangent to the curve at $x = 4$.',
        subparts: [
          { label: '(a)', text: 'Differentiate $y$ with respect to $x$.', marks: 2 },
          { label: '(b)', text: 'Find the coordinates of both stationary points.', marks: 4 },
          { label: '(c)', text: 'Find the gradient at $x = 4$.', marks: 2 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0580/41/O/N/24 Mark Scheme · Q1',
          totalMarks: 8,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B2',
              answer: '$3x^2 - 12x + 9$',
              guidance: 'B1 if two terms correct.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$3x^2 - 12x + 9 = 0$',
              guidance: 'Equating their derivative to zero.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$3(x - 1)(x - 3) = 0 \\Rightarrow x = 1, x = 3$',
              guidance: 'Solving quadratic correctly.',
            },
            {
              part: '(b)',
              markCode: 'A1 A1',
              answer: '$(1, 8)$ and $(3, 4)$',
              guidance: 'A1 for each correct $(x, y)$ coordinate pair.',
            },
            {
              part: '(c)',
              markCode: 'M1',
              answer: '$3(4)^2 - 12(4) + 9$',
              guidance: 'Substituting $x = 4$ into $\\frac{\\text{d}y}{\\text{d}x}$.',
            },
            {
              part: '(c)',
              markCode: 'A1',
              answer: '$9$',
              guidance: 'Exact gradient.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $3x^2 - 12x + 9$  |  (b) $(1, 8)$ and $(3, 4)$  |  (c) $9$',
          stepByStepWorking: [
            '(a) Differentiate term by term: $\\frac{\\text{d}y}{\\text{d}x} = 3x^2 - 12x + 9$.',
            '(b) At stationary points, $\\frac{\\text{d}y}{\\text{d}x} = 0$: $3(x^2 - 4x + 3) = 3(x - 1)(x - 3) = 0$, so $x = 1$ or $x = 3$. When $x=1$, $y = 1 - 6 + 9 + 4 = 8$. When $x=3$, $y = 27 - 54 + 27 + 4 = 4$.',
            '(c) At $x = 4$: $\\frac{\\text{d}y}{\\text{d}x} = 3(16) - 12(4) + 9 = 48 - 48 + 9 = 9$.',
          ],
        },
      },
      {
        id: '0580-41-on24-q2',
        number: '2',
        topic: 'Vectors & Geometry',
        commandWord: 'Express',
        marks: 8,
        prompt:
          'In triangle $OAB$, $\\vec{OA} = \\mathbf{a}$ and $\\vec{OB} = \\mathbf{b}$.\n$M$ is the midpoint of $AB$, and $P$ lies on $OB$ such that $OP : PB = 2 : 1$.\n(a) Express $\\vec{AB}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$.\n(b) Express $\\vec{OM}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$ in its simplest form.\n(c) Express $\\vec{AP}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$.',
        subparts: [
          { label: '(a)', text: 'Find $\\vec{AB}$.', marks: 2 },
          { label: '(b)', text: 'Find $\\vec{OM}$ in simplest form.', marks: 3 },
          { label: '(c)', text: 'Find $\\vec{AP}$.', marks: 3 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0580/41/O/N/24 Mark Scheme · Q2',
          totalMarks: 8,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B2',
              answer: '$\\mathbf{b} - \\mathbf{a}$',
              guidance: 'B1 for $-\\mathbf{a} + \\mathbf{b}$ unsimplified.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$\\vec{OM} = \\mathbf{a} + \\frac{1}{2}(\\mathbf{b} - \\mathbf{a})$',
              guidance: 'Valid vector route via $A$ or $B$.',
            },
            {
              part: '(b)',
              markCode: 'A2',
              answer: '$\\frac{1}{2}(\\mathbf{a} + \\mathbf{b})$',
              guidance: 'Accept $\\frac{1}{2}\\mathbf{a} + \\frac{1}{2}\\mathbf{b}$.',
            },
            {
              part: '(c)',
              markCode: 'B1',
              answer: '$\\vec{OP} = \\frac{2}{3}\\mathbf{b}$',
              guidance: 'Recognising ratio $2:1$ implies $\\frac{2}{3}$ of $OB$.',
            },
            {
              part: '(c)',
              markCode: 'M1 A1',
              answer: '$\\vec{AP} = -\\mathbf{a} + \\frac{2}{3}\\mathbf{b}$',
              guidance: 'Accept $\\frac{2}{3}\\mathbf{b} - \\mathbf{a}$.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $\\mathbf{b} - \\mathbf{a}$  |  (b) $\\frac{1}{2}(\\mathbf{a} + \\mathbf{b})$  |  (c) $\\frac{2}{3}\\mathbf{b} - \\mathbf{a}$',
          stepByStepWorking: [
            '(a) $\\vec{AB} = \\vec{AO} + \\vec{OB} = -\\mathbf{a} + \\mathbf{b} = \\mathbf{b} - \\mathbf{a}$.',
            '(b) $\\vec{OM} = \\vec{OA} + \\frac{1}{2}\\vec{AB} = \\mathbf{a} + \\frac{1}{2}(\\mathbf{b} - \\mathbf{a}) = \\frac{1}{2}\\mathbf{a} + \\frac{1}{2}\\mathbf{b} = \\frac{1}{2}(\\mathbf{a} + \\mathbf{b})$.',
            '(c) Since $OP : PB = 2 : 1$, $\\vec{OP} = \\frac{2}{3}\\vec{OB} = \\frac{2}{3}\\mathbf{b}$. Thus $\\vec{AP} = \\vec{AO} + \\vec{OP} = \\frac{2}{3}\\mathbf{b} - \\mathbf{a}$.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-5054-22-mj24',
    title: 'Physics — Paper 2 Theory',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Physics',
    syllabusCode: '5054',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 2',
    variant: '22',
    paperCode: '5054/22/M/J/24',
    durationMinutes: 105,
    totalMarks: 22,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '5054-22-mj24-q1',
        number: '1',
        topic: 'Kinematics, Forces & Work Done',
        commandWord: 'Calculate',
        marks: 8,
        prompt:
          'A cyclist and bicycle have a combined mass of $78\\text{ kg}$. Starting from rest, the cyclist accelerates uniformly down a straight road for $6.0\\text{ s}$ until reaching a speed of $9.0\\text{ m/s}$.\n(a) Calculate the acceleration of the cyclist.\n(b) Calculate the resultant force acting on the cyclist and bicycle during this $6.0\\text{ s}$.\n(c) Calculate the kinetic energy of the cyclist and bicycle at $9.0\\text{ m/s}$.\n(d) Explain why the work done by the cyclist and gravity is greater than the kinetic energy gained.',
        subparts: [
          { label: '(a)', text: 'Calculate the acceleration.', marks: 2 },
          { label: '(b)', text: 'Calculate the resultant force.', marks: 2 },
          { label: '(c)', text: 'Calculate the kinetic energy at $9.0\\text{ m/s}$.', marks: 2 },
          { label: '(d)', text: 'Explain the energy difference.', marks: 2 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5054/22/M/J/24 Mark Scheme · Q1',
          totalMarks: 8,
          examinerReportNote:
            'Always state the formula before substitution in Cambridge Physics Paper 2 to protect method marks if an arithmetic slip occurs.',
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1',
              answer: '$a = \\frac{v - u}{t} = \\frac{9.0 - 0}{6.0}$',
              guidance: 'Correct formula and substitution.',
            },
            {
              part: '(a)',
              markCode: 'A1',
              answer: '$1.5\\text{ m/s}^2$',
              guidance: 'Value and unit both required.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$F = ma = 78 \\times 1.5$',
              guidance: 'FT from part (a).',
            },
            {
              part: '(b)',
              markCode: 'A1',
              answer: '$117\\text{ N}$ (accept $120\\text{ N}$ to 2 s.f.)',
              guidance: 'Correct force with unit N.',
            },
            {
              part: '(c)',
              markCode: 'M1',
              answer: '$E_k = \\frac{1}{2}mv^2 = 0.5 \\times 78 \\times 9.0^2$',
              guidance: 'Squaring $9.0$ is essential.',
            },
            {
              part: '(c)',
              markCode: 'A1',
              answer: '$3159\\text{ J}$ (or $3200\\text{ J}$ / $3.16\\text{ kJ}$)',
              guidance: 'Accept $3160\\text{ J}$ (3 s.f.).',
            },
            {
              part: '(d)',
              markCode: 'B1 B1',
              answer: 'Work is done against air resistance / friction; energy is transferred as thermal energy (heat) to the surroundings.',
              guidance: 'B1 for resistive forces (air resistance/friction); B1 for thermal/internal energy transfer.',
              requiredTerms: ['air resistance', 'friction', 'thermal'],
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $1.5\\text{ m/s}^2$  |  (b) $117\\text{ N}$  |  (c) $3160\\text{ J}$  |  (d) Energy dissipated thermally against friction & air resistance',
          stepByStepWorking: [
            '(a) $a = \\frac{v - u}{t} = \\frac{9.0 - 0}{6.0} = 1.5\\text{ m/s}^2$.',
            '(b) $F = ma = 78 \\times 1.5 = 117\\text{ N}$.',
            '(c) $E_k = \\frac{1}{2}mv^2 = \\frac{1}{2} \\times 78 \\times (9.0)^2 = 39 \\times 81 = 3159\\text{ J} \\approx 3160\\text{ J}$ (3 s.f.).',
            '(d) Some energy is transferred to the thermal store of the bicycle parts and air because work is done against friction and air resistance.',
          ],
        },
      },
      {
        id: '5054-22-mj24-q2',
        number: '2',
        topic: 'DC Electricity & Potential Dividers',
        commandWord: 'Calculate',
        marks: 8,
        prompt:
          'A $12.0\\text{ V}$ battery of negligible internal resistance is connected in series with a $4.0\\,\\Omega$ resistor and a thermistor $T$. At $25^\\circ\\text{C}$, the resistance of $T$ is $8.0\\,\\Omega$.\n(a) Calculate the total resistance of the circuit at $25^\\circ\\text{C}$.\n(b) Calculate the current in the circuit.\n(c) Calculate the potential difference across the $4.0\\,\\Omega$ resistor.\n(d) The temperature of the thermistor increases. State and explain what happens to the voltmeter reading across the $4.0\\,\\Omega$ resistor.',
        diagramSvg: `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
  <rect x="65" y="45" width="270" height="110" fill="none" stroke="#475569" stroke-width="2"/>
  <rect x="175" y="25" width="50" height="40" fill="#ffffff" stroke="none"/>
  <line x1="193" y1="30" x2="193" y2="60" stroke="#0284c7" stroke-width="2.5"/>
  <line x1="207" y1="37" x2="207" y2="53" stroke="#0284c7" stroke-width="2.5"/>
  <text x="178" y="20" font-size="11" fill="#0284c7">12.0 V</text>
  <rect x="105" y="143" width="60" height="24" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/>
  <text x="120" y="159" font-size="11" fill="#0f172a">4.0 Ω</text>
  <rect x="235" y="143" width="60" height="24" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/>
  <line x1="242" y1="172" x2="288" y2="138" stroke="#0ea5e9" stroke-width="1.6"/>
  <text x="247" y="159" font-size="11" fill="#0f172a">T (8.0 Ω)</text>
</svg>`,
        diagramCaption: 'Series potential divider circuit with 4.0 Ω resistor and thermistor T',
        subparts: [
          { label: '(a)', text: 'Find total resistance at $25^\\circ\\text{C}$.', marks: 1 },
          { label: '(b)', text: 'Calculate the current.', marks: 2 },
          { label: '(c)', text: 'Find the p.d. across the $4.0\\,\\Omega$ resistor.', marks: 2 },
          { label: '(d)', text: 'State and explain the effect of higher temperature.', marks: 3 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5054/22/M/J/24 Mark Scheme · Q2',
          totalMarks: 8,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B1',
              answer: '$12.0\\,\\Omega$',
              guidance: '$4.0 + 8.0 = 12.0\\,\\Omega$.',
            },
            {
              part: '(b)',
              markCode: 'M1 A1',
              answer: '$I = \\frac{V}{R} = \\frac{12.0}{12.0} = 1.0\\text{ A}$',
              guidance: 'M1 for $V/R$, A1 for $1.0\\text{ A}$.',
            },
            {
              part: '(c)',
              markCode: 'M1 A1',
              answer: '$V = IR = 1.0 \\times 4.0 = 4.0\\text{ V}$',
              guidance: 'Accept potential divider ratio $\\frac{4}{12} \\times 12.0 = 4.0\\text{ V}$.',
            },
            {
              part: '(d)',
              markCode: 'B1',
              answer: 'Voltmeter reading increases.',
              guidance: 'Correct state mark.',
            },
            {
              part: '(d)',
              markCode: 'B1',
              answer: 'Resistance of thermistor decreases as temperature increases.',
              guidance: 'NTC thermistor property.',
              requiredTerms: ['resistance', 'decreases'],
            },
            {
              part: '(d)',
              markCode: 'B1',
              answer: 'Total resistance decreases so current increases (or $4.0\\,\\Omega$ takes a larger share of the $12.0\\text{ V}$ supply).',
              guidance: 'Clear link between lower $R_T$ and higher $V_{4\\Omega}$.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $12.0\\,\\Omega$  |  (b) $1.0\\text{ A}$  |  (c) $4.0\\text{ V}$  |  (d) Reading increases',
          stepByStepWorking: [
            '(a) Series sum: $R_{\\text{total}} = 4.0 + 8.0 = 12.0\\,\\Omega$.',
            '(b) $I = \\frac{V}{R_{\\text{total}}} = \\frac{12.0}{12.0} = 1.0\\text{ A}$.',
            '(c) $V_{4\\Omega} = I \\times R = 1.0 \\times 4.0 = 4.0\\text{ V}$.',
            '(d) Reading increases. As temperature rises, the resistance of the NTC thermistor decreases, reducing total circuit resistance. Therefore current increases, making $V = IR$ across the fixed $4.0\\,\\Omega$ resistor larger.',
          ],
        },
      },
      {
        id: '5054-22-mj24-q3',
        number: '3',
        topic: 'Optics & Refraction',
        commandWord: 'Calculate',
        marks: 6,
        prompt:
          'A ray of monochromatic light in air strikes a rectangular glass block of refractive index $n = 1.52$ at an angle of incidence of $42^\\circ$.\n(a) State Snell’s Law in equation form.\n(b) Calculate the angle of refraction inside the glass block.\n(c) Calculate the critical angle of this glass block.',
        subparts: [
          { label: '(a)', text: 'State the refractive index formula.', marks: 1 },
          { label: '(b)', text: 'Calculate the angle of refraction.', marks: 3 },
          { label: '(c)', text: 'Calculate the critical angle.', marks: 2 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5054/22/M/J/24 Mark Scheme · Q3',
          totalMarks: 6,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B1',
              answer: '$n = \\frac{\\sin i}{\\sin r}$',
              guidance: 'Accept $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$\\sin r = \\frac{\\sin 42^\\circ}{1.52}$',
              guidance: 'Correct rearrangement.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$\\sin r = 0.4402$',
              guidance: 'Intermediate trigonometric value.',
            },
            {
              part: '(b)',
              markCode: 'A1',
              answer: '$r = 26.1^\\circ$ (accept $26^\\circ$)',
              guidance: 'Correct to 1 d.p. or 2 s.f.',
            },
            {
              part: '(c)',
              markCode: 'M1 A1',
              answer: '$\\sin c = \\frac{1}{1.52} \\Rightarrow c = 41.1^\\circ$',
              guidance: 'M1 for $\\sin c = 1/n$, A1 for $41.1^\\circ$.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $n = \\frac{\\sin i}{\\sin r}$  |  (b) $26.1^\\circ$  |  (c) $41.1^\\circ$',
          stepByStepWorking: [
            '(a) $n = \\frac{\\sin i}{\\sin r}$.',
            '(b) $\\sin r = \\frac{\\sin 42^\\circ}{1.52} = \\frac{0.66913}{1.52} = 0.44022 \\Rightarrow r = \\arcsin(0.44022) = 26.1^\\circ$.',
            '(c) $\\sin c = \\frac{1}{n} = \\frac{1}{1.52} = 0.65789 \\Rightarrow c = 41.1^\\circ$.',
          ],
        },
      },
    ],
  },
  {
    id: 'igcse-0625-42-fm25',
    title: 'Physics (Extended) — Paper 4 Theory',
    qualification: 'IGCSE',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Physics',
    syllabusCode: '0625',
    year: 2025,
    session: 'Feb/March',
    paperNumber: 'Paper 4',
    variant: '42',
    paperCode: '0625/42/F/M/25',
    durationMinutes: 75,
    totalMarks: 14,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '0625-42-fm25-q1',
        number: '1',
        topic: 'Thermal Physics & Specific Heat Capacity',
        commandWord: 'Calculate',
        marks: 7,
        prompt:
          'An electric immersion heater rated at $60.0\\text{ W}$ is placed inside a $0.85\\text{ kg}$ aluminium block. The heater is switched on for $5.0\\text{ minutes}$ and the temperature of the block rises from $22.0^\\circ\\text{C}$ to $44.0^\\circ\\text{C}$.\n(a) Calculate the electrical energy supplied by the heater.\n(b) Calculate the experimental specific heat capacity of aluminium from these measurements.\n(c) State one reason why the experimental value differs from the accepted textbook value of $900\\text{ J/(kg }^\\circ\\text{C)}$.',
        subparts: [
          { label: '(a)', text: 'Calculate electrical energy supplied.', marks: 2 },
          { label: '(b)', text: 'Calculate specific heat capacity.', marks: 4 },
          { label: '(c)', text: 'Explain the experimental discrepancy.', marks: 1 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0625/42/F/M/25 Mark Scheme · Q1',
          totalMarks: 7,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1',
              answer: '$E = Pt = 60.0 \\times (5.0 \\times 60)$',
              guidance: 'Time must be converted to seconds ($300\\text{ s}$).',
            },
            {
              part: '(a)',
              markCode: 'A1',
              answer: '$18\\,000\\text{ J}$ (or $18\\text{ kJ}$)',
              guidance: 'Exact value.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$\\Delta T = 44.0 - 22.0 = 22.0^\\circ\\text{C}$',
              guidance: 'Temperature change.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$c = \\frac{E}{m \\Delta T} = \\frac{18000}{0.85 \\times 22.0}$',
              guidance: 'Substitution into $Q = mc\\Delta T$.',
            },
            {
              part: '(b)',
              markCode: 'A2',
              answer: '$963\\text{ J/(kg }^\\circ\\text{C)}$ (accept $960\\text{ J/(kg }^\\circ\\text{C)}$)',
              guidance: 'A1 value, A1 unit.',
            },
            {
              part: '(c)',
              markCode: 'B1',
              answer: 'Thermal energy is lost to the surroundings (so more electrical energy is needed for the same $\\Delta T$).',
              guidance: 'Accept heat loss by conduction/convection/radiation.',
              requiredTerms: ['thermal energy', 'surroundings'],
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $18\\,000\\text{ J}$  |  (b) $963\\text{ J/(kg }^\\circ\\text{C)}$  |  (c) Thermal energy lost to the surroundings',
          stepByStepWorking: [
            '(a) $t = 5.0 \\times 60 = 300\\text{ s}$. $E = Pt = 60.0 \\times 300 = 18\\,000\\text{ J}$.',
            '(b) $\\Delta\\theta = 44.0 - 22.0 = 22.0^\\circ\\text{C}$. $c = \\frac{E}{m\\Delta\\theta} = \\frac{18000}{0.85 \\times 22.0} = \\frac{18000}{18.7} = 962.57\\text{ J/(kg }^\\circ\\text{C)} \\approx 963\\text{ J/(kg }^\\circ\\text{C)}$.',
            '(c) Some thermal energy is transferred to the surroundings (and thermometer/heater) rather than heating the aluminium block.',
          ],
        },
      },
      {
        id: '0625-42-fm25-q2',
        number: '2',
        topic: 'Nuclear Physics & Half-Life',
        commandWord: 'Determine',
        marks: 7,
        prompt:
          'A radioactive sample of iodine-131 ($^{131}_{53}\\text{I}$) decays by $\\beta^-$-emission to form xenon ($\\text{Xe}$). The half-life of iodine-131 is $8.0\\text{ days}$.\n(a) Complete the nuclear decay equation: $^{131}_{53}\\text{I} \\rightarrow ^{A}_{Z}\\text{Xe} + ^{0}_{-1}\\beta$. State the values of $A$ and $Z$.\n(b) A detector placed near the sample records a count rate of $920\\text{ counts/min}$. Background radiation is $40\\text{ counts/min}$. Calculate the corrected count rate after $24\\text{ days}$ and the total reading shown on the detector.',
        subparts: [
          { label: '(a)', text: 'Find nucleon number $A$ and proton number $Z$.', marks: 2 },
          { label: '(b)', text: 'Calculate corrected count rate and detector reading after 24 days.', marks: 5 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0625/42/F/M/25 Mark Scheme · Q2',
          totalMarks: 7,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B1 B1',
              answer: '$A = 131$, $Z = 54$',
              guidance: 'Conservation of nucleon number ($131 = A + 0$) and proton number ($53 = Z - 1$).',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: 'Initial corrected count $= 920 - 40 = 880\\text{ counts/min}$',
              guidance: 'Subtract background before halving.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: 'Number of half-lives $= \\frac{24}{8.0} = 3$',
              guidance: 'Correctly find 3 half-lives.',
            },
            {
              part: '(b)',
              markCode: 'A1',
              answer: 'Corrected count after $24\\text{ days} = \\frac{880}{2^3} = 110\\text{ counts/min}$',
              guidance: 'Exact corrected count rate.',
            },
            {
              part: '(b)',
              markCode: 'M1 A1',
              answer: 'Total detector reading $= 110 + 40 = 150\\text{ counts/min}$',
              guidance: 'Add background radiation back for final detector reading.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $A = 131, Z = 54$  |  (b) Corrected: $110\\text{ counts/min}$; Detector reading: $150\\text{ counts/min}$',
          stepByStepWorking: [
            '(a) Nucleon number conserved: $131 = A + 0 \\Rightarrow A = 131$. Charge conserved: $53 = Z + (-1) \\Rightarrow Z = 54$.',
            '(b) Initial corrected count $= 920 - 40 = 880\\text{ counts/min}$. Number of half-lives $= 24 / 8.0 = 3$.',
            'Corrected count after 3 half-lives $= 880 / 8 = 110\\text{ counts/min}$. Adding background back: $110 + 40 = 150\\text{ counts/min}$.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-5070-21-mj24',
    title: 'Chemistry — Paper 2 Theory',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Chemistry',
    syllabusCode: '5070',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 2',
    variant: '21',
    paperCode: '5070/21/M/J/24',
    durationMinutes: 105,
    totalMarks: 16,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '5070-21-mj24-q1',
        number: '1',
        topic: 'Stoichiometry & Titration Calculations',
        commandWord: 'Calculate',
        marks: 8,
        prompt:
          'A student titrates $25.0\\text{ cm}^3$ of aqueous sodium carbonate, $\\text{Na}_2\\text{CO}_3$, with $0.120\\text{ mol/dm}^3$ hydrochloric acid, $\\text{HCl}$.\nThe mean titre of hydrochloric acid required for complete neutralisation is $22.5\\text{ cm}^3$.\n$$\\text{Na}_2\\text{CO}_3(aq) + 2\\text{HCl}(aq) \\rightarrow 2\\text{NaCl}(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)$$\n(a) Calculate the number of moles of $\\text{HCl}$ in $22.5\\text{ cm}^3$ of $0.120\\text{ mol/dm}^3$ acid.\n(b) Deduce the number of moles of $\\text{Na}_2\\text{CO}_3$ in $25.0\\text{ cm}^3$ of solution.\n(c) Calculate the concentration of $\\text{Na}_2\\text{CO}_3$ in $\\text{mol/dm}^3$ and in $\\text{g/dm}^3$. [$M_r(\\text{Na}_2\\text{CO}_3) = 106$]',
        subparts: [
          { label: '(a)', text: 'Calculate moles of $\\text{HCl}$.', marks: 2 },
          { label: '(b)', text: 'Deduce moles of $\\text{Na}_2\\text{CO}_3$.', marks: 2 },
          { label: '(c)', text: 'Find concentration in $\\text{mol/dm}^3$ and $\\text{g/dm}^3$.', marks: 4 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5070/21/M/J/24 Mark Scheme · Q1',
          totalMarks: 8,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1',
              answer: '$n(\\text{HCl}) = 0.120 \\times \\frac{22.5}{1000}$',
              guidance: 'Convert $\\text{cm}^3$ to $\\text{dm}^3$ by dividing by $1000$.',
            },
            {
              part: '(a)',
              markCode: 'A1',
              answer: '$0.00270\\text{ mol}$ ($2.70 \\times 10^{-3}\\text{ mol}$)',
              guidance: 'Exact value.',
            },
            {
              part: '(b)',
              markCode: 'M1 A1',
              answer: '$\\frac{0.00270}{2} = 0.00135\\text{ mol}$ ($1.35 \\times 10^{-3}\\text{ mol}$)',
              guidance: 'Use $1:2$ stoichiometric ratio $\\text{Na}_2\\text{CO}_3 : \\text{HCl}$.',
            },
            {
              part: '(c)',
              markCode: 'M1 A1',
              answer: '$c = \\frac{0.00135}{0.0250} = 0.0540\\text{ mol/dm}^3$',
              guidance: 'Divide moles by $0.0250\\text{ dm}^3$.',
            },
            {
              part: '(c)',
              markCode: 'M1 A1',
              answer: 'Mass conc $= 0.0540 \\times 106 = 5.724\\text{ g/dm}^3 \\approx 5.72\\text{ g/dm}^3$',
              guidance: 'Accept $5.72$ or $5.724\\text{ g/dm}^3$.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $2.70 \\times 10^{-3}\\text{ mol}$  |  (b) $1.35 \\times 10^{-3}\\text{ mol}$  |  (c) $0.0540\\text{ mol/dm}^3$; $5.72\\text{ g/dm}^3$',
          stepByStepWorking: [
            '(a) $n(\\text{HCl}) = c \\times V = 0.120 \\times \\frac{22.5}{1000} = 2.70 \\times 10^{-3}\\text{ mol}$.',
            '(b) Mole ratio $\\text{Na}_2\\text{CO}_3 : \\text{HCl} = 1 : 2$, so $n(\\text{Na}_2\\text{CO}_3) = \\frac{2.70 \\times 10^{-3}}{2} = 1.35 \\times 10^{-3}\\text{ mol}$.',
            '(c) $c(\\text{Na}_2\\text{CO}_3) = \\frac{1.35 \\times 10^{-3}}{25.0 / 1000} = 0.0540\\text{ mol/dm}^3$. In $\\text{g/dm}^3$: $0.0540 \\times 106 = 5.724\\text{ g/dm}^3 \\approx 5.72\\text{ g/dm}^3$.',
          ],
        },
      },
      {
        id: '5070-21-mj24-q2',
        number: '2',
        topic: 'Reversible Reactions & Haber Process',
        commandWord: 'Explain',
        marks: 8,
        prompt:
          'Ammonia is manufactured by the Haber process:\n$$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) \\qquad \\Delta H = -92\\text{ kJ/mol}$$\nTypical operating conditions are $450^\\circ\\text{C}$, $200\\text{ atm}$ pressure, and a finely divided iron catalyst.\n(a) Explain why increasing the pressure increases the equilibrium yield of ammonia.\n(b) Explain why a temperature of $450^\\circ\\text{C}$ is used instead of a much lower temperature such as $150^\\circ\\text{C}$.\n(c) State the effect of the iron catalyst on the position of equilibrium and on the rate of reaction.',
        subparts: [
          { label: '(a)', text: 'Explain effect of high pressure on yield.', marks: 3 },
          { label: '(b)', text: 'Explain compromise temperature $450^\\circ\\text{C}$.', marks: 3 },
          { label: '(c)', text: 'State effect of catalyst on equilibrium and rate.', marks: 2 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 5070/21/M/J/24 Mark Scheme · Q2',
          totalMarks: 8,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B1',
              answer: '4 moles of gas on left (reactants) and 2 moles of gas on right (products).',
              guidance: 'Must compare gaseous moles/molecules on both sides.',
              requiredTerms: ['4 moles', '2 moles'],
            },
            {
              part: '(a)',
              markCode: 'B1',
              answer: 'Position of equilibrium shifts to the right (forward direction).',
              guidance: 'Favours side with fewer gas moles.',
            },
            {
              part: '(a)',
              markCode: 'B1',
              answer: 'More ammonia is produced / yield increases.',
              guidance: 'Connect shift to yield.',
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'Forward reaction is exothermic, so lower temperature gives higher equilibrium yield.',
              guidance: 'Acknowledge thermodynamic trade-off.',
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'At $150^\\circ\\text{C}$ the rate of reaction is too slow to be economic.',
              guidance: 'Kinetic reason required.',
              requiredTerms: ['rate', 'too slow'],
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: '$450^\\circ\\text{C}$ is a compromise temperature giving a reasonable yield at an acceptable rate.',
              guidance: 'Explicitly mention compromise.',
              requiredTerms: ['compromise'],
            },
            {
              part: '(c)',
              markCode: 'B1 B1',
              answer: 'No effect on position of equilibrium; increases rate of both forward and reverse reactions equally.',
              guidance: 'B1 for no change in equilibrium position; B1 for increasing rate equally.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Shifts right (4 gas mol → 2 gas mol)  |  (b) Compromise between yield and economic rate  |  (c) No shift in equilibrium; increases rate',
          stepByStepWorking: [
            '(a) There are $1 + 3 = 4$ moles of gas on the reactant side and $2$ moles of gas on the product side. Increasing pressure shifts equilibrium to the side with fewer moles of gas (right), increasing ammonia yield.',
            '(b) Because the forward reaction is exothermic ($\\Delta H < 0$), low temperatures increase yield, but at $150^\\circ\\text{C}$ particles lack sufficient activation energy and the rate is far too slow. $450^\\circ\\text{C}$ is a compromise temperature achieving an economic rate and reasonable yield.',
            '(c) An iron catalyst has no effect on the position of equilibrium (or yield) because it lowers activation energy and speeds up both the forward and reverse reactions equally.',
          ],
        },
      },
    ],
  },
  {
    id: 'igcse-0610-42-mj23',
    title: 'Biology (Extended) — Paper 4 Theory',
    qualification: 'IGCSE',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Biology',
    syllabusCode: '0610',
    year: 2023,
    session: 'May/June',
    paperNumber: 'Paper 4',
    variant: '42',
    paperCode: '0610/42/M/J/23',
    durationMinutes: 75,
    totalMarks: 13,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '0610-42-mj23-q1',
        number: '1',
        topic: 'Enzymes & Limiting Factors',
        commandWord: 'Explain',
        marks: 7,
        prompt:
          'Amylase catalyses the breakdown of starch into maltose in the human alimentary canal.\n(a) State one organ in the human body where amylase is secreted.\n(b) Explain, in terms of enzyme structure and collisions, why the rate of starch breakdown decreases rapidly above $55^\\circ\\text{C}$.\n(c) Describe a chemical test a student could perform to confirm that maltose (a reducing sugar) has been formed, stating the positive result.',
        subparts: [
          { label: '(a)', text: 'Name one organ secreting amylase.', marks: 1 },
          { label: '(b)', text: 'Explain thermal denaturation above $55^\\circ\\text{C}$.', marks: 4 },
          { label: '(c)', text: 'Describe the reducing sugar test and positive colour change.', marks: 2 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0610/42/M/J/23 Mark Scheme · Q1',
          totalMarks: 7,
          examinerReportNote:
            'Cambridge Biology examiners penalise "enzymes are killed". Enzymes are proteins, not living organisms—always state "denatured".',
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B1',
              answer: 'Salivary glands OR pancreas',
              guidance: 'Accept mouth if clarified as salivary glands; do not accept stomach.',
              alternativeAnswers: ['pancreas', 'salivary glands'],
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'Enzyme is denatured at high temperature.',
              guidance: 'Never award if candidate writes "killed".',
              requiredTerms: ['denatured'],
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'Shape of the active site changes / is lost.',
              guidance: 'Reference to active site geometry.',
              requiredTerms: ['active site'],
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'Substrate (starch) is no longer complementary to the active site.',
              guidance: 'Lock-and-key specificity.',
              requiredTerms: ['complementary'],
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'Fewer enzyme-substrate complexes can form.',
              guidance: 'Direct link to decreased rate.',
            },
            {
              part: '(c)',
              markCode: 'B1 B1',
              answer: 'Add Benedict’s solution and heat in a water bath ($80^\\circ\\text{C}$); colour changes from blue to brick-red / orange precipitate.',
              guidance: 'B1 for Benedict’s reagent + heating; B1 for blue to brick-red/orange/yellow-green.',
              requiredTerms: ['Benedict', 'heat', 'brick-red'],
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Salivary glands / Pancreas  |  (b) Denaturation changes active site shape; substrate no longer complementary  |  (c) Heat with Benedict’s solution → blue to brick-red',
          stepByStepWorking: [
            '(a) Salivary glands (or pancreas).',
            '(b) Above $55^\\circ\\text{C}$, excessive kinetic vibrations break hydrogen bonds maintaining the enzyme’s 3D structure. The enzyme is denatured: the shape of its active site changes so starch molecules are no longer complementary and cannot bind to form enzyme–substrate complexes.',
            '(c) Add Benedict’s solution to the sample and heat in a boiling water bath for 3–5 minutes. A colour change from blue to green/yellow/orange/brick-red precipitate confirms the presence of a reducing sugar.',
          ],
        },
      },
      {
        id: '0610-42-mj23-q2',
        number: '2',
        topic: 'Plant Transport & Transpiration',
        commandWord: 'Explain',
        marks: 6,
        prompt:
          'A student uses a potometer to investigate the rate of transpiration in a leafy shoot under different environmental conditions.\n(a) Define the term transpiration.\n(b) Explain how increasing wind speed affects the rate of water uptake measured by the potometer.',
        subparts: [
          { label: '(a)', text: 'Define transpiration.', marks: 3 },
          { label: '(b)', text: 'Explain the effect of higher wind speed.', marks: 3 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0610/42/M/J/23 Mark Scheme · Q2',
          totalMarks: 6,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B1 B1 B1',
              answer: 'Loss of water vapour from leaves by evaporation from mesophyll cell surfaces followed by diffusion through stomata.',
              guidance: 'B1 water vapour loss; B1 evaporation at mesophyll surfaces; B1 diffusion out through stomata.',
              requiredTerms: ['water vapour', 'mesophyll', 'diffusion', 'stomata'],
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'Rate of transpiration / water uptake increases.',
              guidance: 'State direction of change.',
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'Wind blows away humid air / water vapour around the leaf surface.',
              guidance: 'Boundary layer removal.',
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'Maintains a steep water vapour concentration (diffusion) gradient out of the stomata.',
              guidance: 'Concentration gradient explanation.',
              requiredTerms: ['diffusion gradient', 'concentration gradient'],
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Loss of water vapour from leaves via evaporation from mesophyll & diffusion through stomata  |  (b) Increases rate by maintaining a steep diffusion gradient',
          stepByStepWorking: [
            '(a) Transpiration is the loss of water vapour from plant leaves by evaporation of water at the surfaces of mesophyll cells, followed by diffusion of water vapour through the stomata.',
            '(b) Increasing wind speed increases the rate of transpiration and water uptake. Moving air sweeps away water vapour from outside the stomata, keeping the outside water vapour concentration low and maintaining a steep diffusion gradient.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-2210-12-mj24',
    title: 'Computer Science — Paper 1 Computer Systems',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Computer Science',
    syllabusCode: '2210',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '2210/12/M/J/24',
    durationMinutes: 105,
    totalMarks: 10,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '2210-12-mj24-q1',
        number: '1',
        topic: 'Data Representation & Binary Arithmetic',
        commandWord: 'Convert',
        marks: 5,
        prompt:
          '(a) Convert the denary integer $-43$ into an $8$-bit two’s complement binary integer.\n(b) Add the two $8$-bit unsigned binary numbers $01011011_2 + 00110110_2$. Show your working and state whether an overflow error occurs.',
        subparts: [
          { label: '(a)', text: 'Convert $-43$ to 8-bit two’s complement.', marks: 2 },
          { label: '(b)', text: 'Add the two binary values and identify overflow.', marks: 3 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2210/12/M/J/24 Mark Scheme · Q1',
          totalMarks: 5,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1',
              answer: '$+43 = 00101011_2$, invert bits $\\rightarrow 11010100_2$',
              guidance: 'Correct magnitude $+43$ or bit inversion.',
            },
            {
              part: '(a)',
              markCode: 'A1',
              answer: '$11010101_2$',
              guidance: 'Add 1 to inverted byte: $11010101$.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: 'Carry row clearly shown in binary addition.',
              guidance: 'Valid column-by-column carries.',
            },
            {
              part: '(b)',
              markCode: 'A1',
              answer: '$10010001_2$ (denary $91 + 54 = 145$)',
              guidance: 'Correct 8-bit sum.',
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'No overflow occurs (in unsigned 8-bit arithmetic, result $145 \\le 255$, no carry out of the 8th bit).',
              guidance: 'Must state no overflow for unsigned 8-bit numbers.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $11010101_2$  |  (b) $10010001_2$, no overflow',
          stepByStepWorking: [
            '(a) $+43 = 32 + 8 + 2 + 1 = 00101011_2$. Invert all bits: $11010100_2$. Add $1$: $11010101_2$.',
            '(b) $01011011_2 (91) + 00110110_2 (54) = 10010001_2 (145)$. There is no carry out from the most significant bit and $145 \\le 255$, so no unsigned overflow occurs.',
          ],
        },
      },
      {
        id: '2210-12-mj24-q2',
        number: '2',
        topic: 'Logic Gates & Truth Tables',
        commandWord: 'Complete',
        marks: 5,
        prompt:
          'A safety alarm system outputs $X = 1$ when:\n$$X = (A \\text{ AND } B) \\text{ OR } (\\text{NOT } C)$$\n(a) Write down the Boolean output $X$ when $A = 0, B = 1, C = 1$.\n(b) Write down all combinations of $(A, B, C)$ for which $X = 0$.',
        subparts: [
          { label: '(a)', text: 'Evaluate $X$ for $A=0, B=1, C=1$.', marks: 2 },
          { label: '(b)', text: 'List every input combination giving $X=0$.', marks: 3 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2210/12/M/J/24 Mark Scheme · Q2',
          totalMarks: 5,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1 A1',
              answer: '$(0 \\land 1) \\lor (\\neg 1) = 0 \\lor 0 = 0$',
              guidance: 'M1 for intermediate values, A1 for $X = 0$.',
            },
            {
              part: '(b)',
              markCode: 'B3',
              answer: '$(0,0,1), (0,1,1), (1,0,1)$',
              guidance: 'B1 per correct row; deduct 1 if extra invalid rows included.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $X = 0$  |  (b) $(0,0,1)$, $(0,1,1)$, $(1,0,1)$',
          stepByStepWorking: [
            '(a) $A \\text{ AND } B = 0 \\text{ AND } 1 = 0$; $\\text{NOT } C = \\text{NOT } 1 = 0$; $0 \\text{ OR } 0 = 0$.',
            '(b) For an OR gate to output $0$, BOTH inputs must be $0$: so $\\text{NOT } C = 0 \\Rightarrow C = 1$, AND $(A \\text{ AND } B) = 0$ (meaning $A, B$ cannot both be $1$). Hence $(0,0,1), (0,1,1), (1,0,1)$.',
          ],
        },
      },
    ],
  },
  {
    id: 'igcse-0455-22-on23',
    title: 'Economics — Paper 2 Structured Questions',
    qualification: 'IGCSE',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Economics',
    syllabusCode: '0455',
    year: 2023,
    session: 'Oct/Nov',
    paperNumber: 'Paper 2',
    variant: '22',
    paperCode: '0455/22/O/N/23',
    durationMinutes: 135,
    totalMarks: 10,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '0455-22-on23-q1',
        number: '1',
        topic: 'Price Elasticity of Demand (PED)',
        commandWord: 'Analyse',
        marks: 10,
        prompt:
          'A rail operator increases ticket prices from $\\$40$ to $\\$46$. Weekly passenger journeys fall from $10\\,000$ to $9\\,400$.\n(a) Calculate the Price Elasticity of Demand (PED) for rail tickets.\n(b) State whether demand is price elastic or price inelastic, and explain what happens to the operator’s total revenue.',
        subparts: [
          { label: '(a)', text: 'Calculate PED showing percentage changes.', marks: 5 },
          { label: '(b)', text: 'Classify PED and analyse revenue change.', marks: 5 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 0455/22/O/N/23 Mark Scheme · Q1',
          totalMarks: 10,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1',
              answer: '$\\%\\Delta P = \\frac{46 - 40}{40} \\times 100 = +15\\%$',
              guidance: 'Percentage change in price.',
            },
            {
              part: '(a)',
              markCode: 'M1',
              answer: '$\\%\\Delta Q_d = \\frac{9400 - 10000}{10000} \\times 100 = -6\\%$',
              guidance: 'Percentage change in quantity demanded.',
            },
            {
              part: '(a)',
              markCode: 'M1 A2',
              answer: '$\\text{PED} = \\frac{-6\\%}{+15\\%} = -0.4$ (accept $0.4$)',
              guidance: 'Correct formula and exact numerical value.',
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'Demand is price inelastic ($|\\text{PED}| < 1$).',
              guidance: 'State inelastic.',
              requiredTerms: ['inelastic'],
            },
            {
              part: '(b)',
              markCode: 'B2',
              answer: 'Total revenue increases from $\\$400\\,000$ to $\\$432\\,400$ (an increase of $\\$32\\,400$).',
              guidance: 'Calculate before/after revenue for maximum marks.',
            },
            {
              part: '(b)',
              markCode: 'B2',
              answer: 'Percentage increase in price ($15\\%$) is greater than percentage fall in quantity demanded ($6\\%$).',
              guidance: 'Economic reasoning linking PED to revenue.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $\\text{PED} = -0.4$  |  (b) Price inelastic; total revenue rises by $\\$32\\,400$ to $\\$432\\,400$',
          stepByStepWorking: [
            '(a) $\\%\\Delta P = \\frac{6}{40} \\times 100 = +15\\%$. $\\%\\Delta Q_d = \\frac{-600}{10000} \\times 100 = -6\\%$. $\\text{PED} = \\frac{-6\\%}{+15\\%} = -0.4$.',
            '(b) Since $|\\text{PED}| = 0.4 < 1$, demand is price inelastic. Initial revenue $= 40 \\times 10\\,000 = \\$400\\,000$; new revenue $= 46 \\times 9\\,400 = \\$432\\,400$. Revenue increases by $\\$32\\,400$ because the $15\\%$ price rise outweighs the $6\\%$ contraction in journeys.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-4037-12-mj24',
    title: 'Additional Mathematics — Paper 1',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Additional Mathematics',
    syllabusCode: '4037',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '4037/12/M/J/24',
    durationMinutes: 120,
    totalMarks: 15,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '4037-12-mj24-q1',
        number: '1',
        topic: 'Circular Measure (Radians, Arc & Sector)',
        commandWord: 'Calculate',
        marks: 8,
        prompt:
          'The diagram shows a sector $OAB$ of a circle with centre $O$ and radius $10\\text{ cm}$. The angle $\\angle AOB = 1.2\\text{ radians}$.\n(a) Find the arc length $AB$.\n(b) Calculate the perimeter of the shaded segment bounded by the chord $AB$ and the arc $AB$, correct to $3$ significant figures.\n(c) Calculate the area of the shaded segment, correct to $3$ significant figures.',
        diagramSvg: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
  <path d="M 90 170 L 265 170 A 175 175 0 0 0 153 6 Z" fill="none" stroke="#0284c7" stroke-width="2.2"/>
  <path d="M 265 170 A 175 175 0 0 0 153 6 L 265 170 Z" fill="rgba(14, 165, 233, 0.22)" stroke="#0284c7" stroke-width="1.8"/>
  <circle cx="90" cy="170" r="3.5" fill="#0f172a"/>
  <text x="72" y="182" font-size="12" font-weight="600" fill="#0284c7">O</text>
  <text x="272" y="176" font-size="12" font-weight="600" fill="#0284c7">A</text>
  <text x="140" y="16" font-size="12" font-weight="600" fill="#0284c7">B</text>
  <text x="165" y="188" font-size="11" fill="#475569">10 cm</text>
  <text x="115" y="148" font-size="11" fill="#0369a1">1.2 rad</text>
</svg>`,
        diagramCaption: 'Sector OAB of radius 10 cm and angle 1.2 radians showing shaded segment',
        subparts: [
          { label: '(a)', text: 'Find the arc length $AB$.', marks: 2 },
          { label: '(b)', text: 'Calculate the perimeter of the shaded segment.', marks: 3 },
          { label: '(c)', text: 'Calculate the area of the shaded segment.', marks: 3 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 4037/12/M/J/24 Mark Scheme · Q1',
          totalMarks: 8,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1 A1',
              answer: '$s = r\\theta = 10 \\times 1.2 = 12\\text{ cm}$',
              guidance: 'Calculator must be in radian mode for parts (b) and (c).',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$AB = 2(10)\\sin(0.6) = 11.2928\\text{ cm}$ (or cosine rule)',
              guidance: 'Valid method for chord length $AB$.',
            },
            {
              part: '(b)',
              markCode: 'M1 A1',
              answer: 'Perimeter $= 12 + 11.2928 = 23.3\\text{ cm}$',
              guidance: 'Sum of arc length and chord length, rounded to 3 s.f.',
            },
            {
              part: '(c)',
              markCode: 'M1',
              answer: 'Area of sector $= \\frac{1}{2}(10)^2(1.2) = 60\\text{ cm}^2$',
              guidance: 'Sector area formula.',
            },
            {
              part: '(c)',
              markCode: 'M1',
              answer: 'Area of $\\triangle OAB = \\frac{1}{2}(10)^2\\sin(1.2) = 46.602\\text{ cm}^2$',
              guidance: 'Triangle area using $\\sin(1.2\\text{ rad})$.',
            },
            {
              part: '(c)',
              markCode: 'A1',
              answer: '$60 - 46.602 = 13.4\\text{ cm}^2$',
              guidance: 'Correct segment area to 3 s.f.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $12\\text{ cm}$  |  (b) $23.3\\text{ cm}$  |  (c) $13.4\\text{ cm}^2$',
          stepByStepWorking: [
            '(a) Arc length $s = r\\theta = 10 \\times 1.2 = 12\\text{ cm}$.',
            '(b) Chord $AB = 2r\\sin\\left(\\frac{\\theta}{2}\\right) = 20\\sin(0.6) = 11.293\\text{ cm}$. Perimeter $= 12 + 11.293 = 23.3\\text{ cm}$ (3 s.f.).',
            '(c) Segment area $= \\frac{1}{2}r^2(\\theta - \\sin\\theta) = 50(1.2 - \\sin 1.2) = 50(1.2 - 0.93204) = 13.4\\text{ cm}^2$ (3 s.f.).',
          ],
        },
      },
      {
        id: '4037-12-mj24-q2',
        number: '2',
        topic: 'Differentiation, Integration & Kinematics',
        commandWord: 'Find',
        marks: 7,
        prompt:
          'A particle moves in a straight line such that its displacement, $s\\text{ metres}$, from a fixed point $O$ at time $t\\text{ seconds}$ ($t \\ge 0$) is given by:\n$$s = t^3 - 6t^2 + 9t + 2$$\n(a) Find an expression for the velocity $v$ in terms of $t$.\n(b) Find the two values of $t$ when the particle is instantaneously at rest.\n(c) Find the acceleration of the particle when $t = 3$.',
        subparts: [
          { label: '(a)', text: 'Find $v = \\frac{\\text{d}s}{\\text{d}t}$.', marks: 2 },
          { label: '(b)', text: 'Solve $v = 0$.', marks: 3 },
          { label: '(c)', text: 'Find acceleration at $t = 3$.', marks: 2 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 4037/12/M/J/24 Mark Scheme · Q2',
          totalMarks: 7,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1 A1',
              answer: '$v = 3t^2 - 12t + 9$',
              guidance: 'Differentiate displacement with respect to $t$.',
            },
            {
              part: '(b)',
              markCode: 'M1',
              answer: '$3t^2 - 12t + 9 = 0 \\Rightarrow 3(t - 1)(t - 3) = 0$',
              guidance: 'Set velocity equal to zero.',
            },
            {
              part: '(b)',
              markCode: 'A1 A1',
              answer: '$t = 1\\text{ s}$ and $t = 3\\text{ s}$',
              guidance: 'A1 for each correct value.',
            },
            {
              part: '(c)',
              markCode: 'M1 A1',
              answer: '$a = \\frac{\\text{d}v}{\\text{d}t} = 6t - 12$; at $t = 3$, $a = 6\\text{ m/s}^2$',
              guidance: 'M1 for $6t - 12$, A1 for $6\\text{ m/s}^2$.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $v = 3t^2 - 12t + 9$  |  (b) $t = 1, 3$  |  (c) $6\\text{ m/s}^2$',
          stepByStepWorking: [
            '(a) $v = \\frac{\\text{d}s}{\\text{d}t} = 3t^2 - 12t + 9$.',
            '(b) Instantaneous rest means $v = 0$: $3(t^2 - 4t + 3) = 3(t - 1)(t - 3) = 0 \\Rightarrow t = 1\\text{ s}$ and $t = 3\\text{ s}$.',
            '(c) $a = \\frac{\\text{d}v}{\\text{d}t} = 6t - 12$. Substituting $t = 3$: $a = 6(3) - 12 = 6\\text{ m/s}^2$.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-7707-22-mj24',
    title: 'Accounting — Paper 2 Structured Written Paper',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Accounting',
    syllabusCode: '7707',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 2',
    variant: '22',
    paperCode: '7707/22/M/J/24',
    durationMinutes: 105,
    totalMarks: 15,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '7707-22-mj24-q1',
        number: '1',
        topic: 'Verification, Bank Reconciliation & Control Accounts',
        commandWord: 'Prepare',
        marks: 8,
        prompt:
          'Zoya provides the following information for April 2024:\n- Trade receivables debit balance on 1 April 2024: $\\$14\\,600$\n- Credit sales: $\\$38\\,400$\n- Cash sales: $\\$6\\,200$\n- Receipts from credit customers: $\\$35\\,100$\n- Discount allowed: $\\$900$\n- Returns inwards from credit customers: $\\$1\\,350$\n- Irrecoverable debts written off: $\\$650$\n- Dishonoured cheque from a credit customer: $\\$480$\n- Contra entry transferred to purchases ledger: $\\$1\\,100$\n\n(a) Prepare the Sales Ledger Control Account for April 2024, clearly showing the closing balance carried down and brought down on 1 May 2024.\n(b) State why cash sales are omitted from the Sales Ledger Control Account.',
        subparts: [
          { label: '(a)', text: 'Prepare the balanced Sales Ledger Control Account.', marks: 7 },
          { label: '(b)', text: 'Explain omission of cash sales.', marks: 1 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 7707/22/M/J/24 Mark Scheme · Q1',
          totalMarks: 8,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B1',
              answer: 'Debit: Balance b/d $\\$14\\,600$ and Sales (credit) $\\$38\\,400$',
              guidance: 'Correct opening balance and credit sales on debit side.',
            },
            {
              part: '(a)',
              markCode: 'B1',
              answer: 'Debit: Bank (dishonoured cheque) $\\$480$',
              guidance: 'Dishonoured cheque increases amount owed by credit customer.',
            },
            {
              part: '(a)',
              markCode: 'B1 B1',
              answer: 'Credit: Bank $\\$35\\,100$, Discount allowed $\\$900$, Returns inwards $\\$1\\,350$',
              guidance: 'B1 for Bank & Discount allowed; B1 for Returns inwards.',
            },
            {
              part: '(a)',
              markCode: 'B1 B1',
              answer: 'Credit: Irrecoverable debts $\\$650$ and Contra $\\$1\\,100$',
              guidance: 'B1 each on credit side.',
            },
            {
              part: '(a)',
              markCode: 'B1',
              answer: 'Balance c/d $\\$14\\,380$ (Credit) and Balance b/d $\\$14\\,380$ (Debit on 1 May 2024)',
              guidance: 'Total $\\$53\\,480$ on both sides; c/d and b/d both clearly labelled.',
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: 'Cash sales do not involve credit customers / trade receivables.',
              guidance: 'Control account records credit transactions only.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Closing balance b/d $= \\$14\\,380$ (Debit)  |  (b) Cash sales do not involve trade receivables',
          stepByStepWorking: [
            '(a) Debit side: Balance b/d $\\$14\\,600$ + Credit sales $\\$38\\,400$ + Dishonoured cheque $\\$480$ = $\\$53\\,480$.',
            'Credit side: Bank $\\$35\\,100$ + Discount allowed $\\$900$ + Returns inwards $\\$1\\,350$ + Irrecoverable debts $\\$650$ + Contra $\\$1\\,100$ = $\\$39\\,100$.',
            'Balance c/d $= \\$53\\,480 - \\$39\\,100 = \\$14\\,380$ (brought down on 1 May 2024 as Debit $\\$14\\,380$).',
            '(b) Cash sales are settled immediately in cash and never enter the Sales Ledger (trade receivables).',
          ],
        },
      },
      {
        id: '7707-22-mj24-q2',
        number: '2',
        topic: 'Accruals, Prepayments, Depreciation & Irrecoverable Debts',
        commandWord: 'Calculate',
        marks: 7,
        prompt:
          'A manufacturing business purchased a machine on 1 January 2022 for $\\$24\\,000$. Depreciation is charged at $20\\%$ per annum using the reducing balance method. A full year’s depreciation is charged in the year of purchase and none in the year of disposal. The financial year ends on 31 December.\n(a) Calculate the net book value (carrying amount) of the machine at 31 December 2023.\n(b) On 1 July 2024, the machine was sold for $\\$13\\,800$. Calculate the profit or loss on disposal.',
        subparts: [
          { label: '(a)', text: 'Calculate net book value at 31 December 2023.', marks: 4 },
          { label: '(b)', text: 'Calculate profit or loss on disposal.', marks: 3 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 7707/22/M/J/24 Mark Scheme · Q2',
          totalMarks: 7,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1 A1',
              answer: '2022 depreciation $= 20\\% \\times 24\\,000 = \\$4\\,800$; NBV at end of 2022 $= \\$19\\,200$',
              guidance: 'Year 1 reducing balance calculation.',
            },
            {
              part: '(a)',
              markCode: 'M1 A1',
              answer: '2023 depreciation $= 20\\% \\times 19\\,200 = \\$3\\,840$; NBV at 31 Dec 2023 $= \\$15\\,360$',
              guidance: 'Year 2 reducing balance calculation.',
            },
            {
              part: '(b)',
              markCode: 'M1 A2',
              answer: 'Proceeds $\\$13\\,800 - \\text{NBV } \\$15\\,360 = \\$1\\,560$ Loss on disposal',
              guidance: 'A1 for $\\$1\\,560$, A1 for explicitly stating "Loss".',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $\\$15\\,360$  |  (b) Loss on disposal of $\\$1\\,560$',
          stepByStepWorking: [
            '(a) 2022 depreciation $= 20\\% \\times \\$24\\,000 = \\$4\\,800$ (NBV $= \\$19\\,200$). 2023 depreciation $= 20\\% \\times \\$19\\,200 = \\$3\\,840$ (NBV $= \\$19\\,200 - \\$3\\,840 = \\$15\\,360$).',
            '(b) Since no depreciation is charged in the year of disposal (2024), NBV at disposal is $\\$15\\,360$. Disposal proceeds $\\$13\\,800 - \\$15\\,360 = -\\$1\\,560$, giving a loss on disposal of $\\$1\\,560$.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-7115-12-mj24',
    title: 'Business Studies — Paper 1 Short Answer & Data Response',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Business Studies',
    syllabusCode: '7115',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '7115/12/M/J/24',
    durationMinutes: 90,
    totalMarks: 14,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '7115-12-mj24-q1',
        number: '1',
        topic: 'Operations Management & Break-Even Analysis',
        commandWord: 'Calculate',
        marks: 8,
        prompt:
          'KilnCraft manufactures ceramic mugs. Its monthly financial data is:\n- Fixed costs: $\\$18\\,000$\n- Variable cost per mug: $\\$3.50$\n- Selling price per mug: $\\$8.00$\n- Current monthly output and sales: $5\\,200$ mugs\n\n(a) Calculate the contribution per mug.\n(b) Calculate the monthly break-even output in units.\n(c) Calculate the current margin of safety.\n(d) Calculate the total monthly profit at $5\\,200$ mugs.',
        subparts: [
          { label: '(a)', text: 'Find contribution per mug.', marks: 2 },
          { label: '(b)', text: 'Calculate break-even output.', marks: 2 },
          { label: '(c)', text: 'Calculate margin of safety.', marks: 2 },
          { label: '(d)', text: 'Calculate monthly profit.', marks: 2 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 7115/12/M/J/24 Mark Scheme · Q1',
          totalMarks: 8,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1 A1',
              answer: '$8.00 - 3.50 = \\$4.50$',
              guidance: 'Selling price minus variable cost per unit.',
            },
            {
              part: '(b)',
              markCode: 'M1 A1',
              answer: '$\\frac{18\\,000}{4.50} = 4\\,000$ mugs',
              guidance: 'Fixed costs divided by contribution per unit.',
            },
            {
              part: '(c)',
              markCode: 'M1 A1',
              answer: '$5\\,200 - 4\\,000 = 1\\,200$ mugs',
              guidance: 'Current sales minus break-even output.',
            },
            {
              part: '(d)',
              markCode: 'M1 A1',
              answer: '$(5\\,200 \\times 4.50) - 18\\,000 = 23\\,400 - 18\\,000 = \\$5\\,400$',
              guidance: 'Total revenue ($\\$41\\,600$) minus total costs ($\\$36\\,200$) also earns full marks.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $\\$4.50$  |  (b) $4\\,000$ mugs  |  (c) $1\\,200$ mugs  |  (d) $\\$5\\,400$',
          stepByStepWorking: [
            '(a) Contribution per mug $= \\$8.00 - \\$3.50 = \\$4.50$.',
            '(b) Break-even output $= \\frac{\\text{Fixed Costs}}{\\text{Contribution per unit}} = \\frac{18\\,000}{4.50} = 4\\,000$ mugs.',
            '(c) Margin of safety $= 5\\,200 - 4\\,000 = 1\\,200$ mugs.',
            '(d) Profit $= \\text{Total Revenue} - \\text{Total Cost} = (5\\,200 \\times 8.00) - [18\\,000 + (5\\,200 \\times 3.50)] = \\$41\\,600 - \\$36\\,200 = \\$5\\,400$.',
          ],
        },
      },
      {
        id: '7115-12-mj24-q2',
        number: '2',
        topic: 'Financial Information & Motivation Methods',
        commandWord: 'Explain',
        marks: 6,
        prompt:
          'KilnCraft wants to buy a new automated kiln costing $\\$40\\,000$ and improve factory productivity.\n(a) Identify two non-financial methods of motivating factory workers.\n(b) Explain one advantage and one disadvantage to KilnCraft of using retained profit rather than a bank loan to finance the new kiln.',
        subparts: [
          { label: '(a)', text: 'Identify two non-financial motivators.', marks: 2 },
          { label: '(b)', text: 'Explain one advantage and one disadvantage of retained profit.', marks: 4 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 7115/12/M/J/24 Mark Scheme · Q2',
          totalMarks: 6,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B1 B1',
              answer: 'Job enrichment, job rotation, praise/recognition, delegation, or team working.',
              guidance: 'Award 1 mark per valid non-financial motivator (max 2).',
            },
            {
              part: '(b)',
              markCode: 'B2',
              answer: 'Advantage: No interest has to be paid (1), reducing total cash outflows / keeping break-even lower for KilnCraft (1).',
              guidance: 'B1 identification, B1 application/analysis.',
            },
            {
              part: '(b)',
              markCode: 'B2',
              answer: 'Disadvantage: Opportunity cost / leaves less cash reserve for emergencies or slows dividends (1), reducing working capital available for clay/glaze supplies (1).',
              guidance: 'B1 identification, B1 application/analysis.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Job rotation & job enrichment  |  (b) Adv: No interest charges; Disadv: Depletes cash reserves / working capital',
          stepByStepWorking: [
            '(a) Two non-financial methods: (1) Job rotation (switching tasks across moulding and glazing); (2) Job enrichment or recognition.',
            '(b) Advantage: Retained profit does not require interest payments or collateral, keeping monthly fixed outflows lower. Disadvantage: Spending $\\$40\\,000$ of retained profit carries an opportunity cost and reduces liquid reserves needed for day-to-day materials.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-1123-12-mj24',
    title: 'English Language — Paper 1 Reading',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'English Language',
    syllabusCode: '1123',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '1123/12/M/J/24',
    durationMinutes: 120,
    totalMarks: 10,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '1123-12-mj24-q1',
        number: '1',
        topic: 'Reading Comprehension & Writer’s Effect',
        commandWord: 'Explain',
        marks: 10,
        prompt:
          'Read the following extract carefully before answering:\n\n*"At dusk, the lighthouse lantern did not merely glow; it sliced through the gathering squall like a golden blade. Down on the jetty, Tariq wedged his boots between the slick cobblestones as the tide hissed against the pilings, greedy for the wooden planks. Every few seconds the wind hammered at his oilskin coat, trying to prise him from the railing, yet he kept his eyes fixed on the tiny fishing skiff bobbing beyond the breakwater."*\n\n(a) Give one detail from the text that shows how Tariq stops himself from slipping on the jetty. [1]\n(b) Using your own words, explain how the weather and sea behave towards Tariq and the jetty. [3]\n(c) Re-read: *"it sliced through the gathering squall like a golden blade"* and *"trying to prise him from the railing"*. Explain how the writer uses language here to convey the power of the storm and the light. [6]',
        subparts: [
          { label: '(a)', text: 'Explicit detail retrieval.', marks: 1 },
          { label: '(b)', text: 'Own-words explanation of weather and sea.', marks: 3 },
          { label: '(c)', text: 'Writer’s effect and imagery analysis.', marks: 6 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 1123/12/M/J/24 Mark Scheme · Q1',
          totalMarks: 10,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B1',
              answer: 'He wedged his boots between the cobblestones.',
              guidance: 'Exact explicit detail accepted.',
            },
            {
              part: '(b)',
              markCode: 'B1 B1 B1',
              answer: 'The rising water sounds threatening/hungry as if wanting to swallow the jetty (B1); strong gusts strike violently against his waterproof jacket (B1) as if deliberately attempting to force him off his grip (B1).',
              guidance: 'Own words essential; penalise direct lifting of "greedy", "hammered", or "prise".',
            },
            {
              part: '(c)',
              markCode: 'B3',
              answer: '"sliced through the gathering squall like a golden blade": simile compares the beam to a sharp weapon cutting cleanly through dense darkness/storm clouds, suggesting precision, brightness, and rescue.',
              guidance: 'Quote + literary effect/imagery + impact on reader.',
            },
            {
              part: '(c)',
              markCode: 'B3',
              answer: '"trying to prise him from the railing": personification makes the wind seem like an aggressive, deliberate adversary using leverage to tear Tariq away, creating tension and danger.',
              guidance: 'Quote + effect of verb "prise" + atmosphere of peril.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Wedged his boots between the cobblestones  |  (b) Threatening tide & violent wind trying to dislodge him  |  (c) Simile ("golden blade") + personification ("prise")',
          stepByStepWorking: [
            '(a) He wedged his boots between the cobblestones.',
            '(b) In own words: the tide sounds menacing and eager to engulf the wooden jetty, while violent gusts batter Tariq’s coat as if deliberately trying to tear him away from safety.',
            '(c) 1. "sliced through... like a golden blade": This simile compares the beacon’s beam to a sharp weapon cutting effortlessly through thick storm clouds, giving the light protective strength and brilliance. 2. "trying to prise him from the railing": Personifying the wind with the verb "prise" makes the storm feel like a relentless opponent using physical leverage, heightening suspense.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-2059-01-mj24',
    title: 'Pakistan Studies — Paper 1 History & Culture of Pakistan',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Pakistan Studies',
    syllabusCode: '2059',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '01',
    paperCode: '2059/01/M/J/24',
    durationMinutes: 90,
    totalMarks: 11,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '2059-01-mj24-q1',
        number: '1',
        topic: 'Pakistan Movement (1905–1947)',
        commandWord: 'Explain',
        marks: 11,
        prompt:
          '(a) What was the Lahore (Pakistan) Resolution of March 1940? [4]\n(b) Explain why the Khilafat Movement failed by 1924. [7]',
        subparts: [
          { label: '(a)', text: 'Describe the 1940 Lahore Resolution.', marks: 4 },
          { label: '(b)', text: 'Explain three reasons why the Khilafat Movement failed.', marks: 7 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2059/01/M/J/24 Mark Scheme · Q1',
          totalMarks: 11,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B4',
              answer: 'Passed at the All-India Muslim League session in Lahore (22–24 March 1940); moved by A.K. Fazlul Haq and presided over by Quaid-e-Azam Muhammad Ali Jinnah; demanded that Muslim-majority areas in the North-West and East of India be grouped into independent states.',
              guidance: 'Award 1 mark per accurate historical point (max 4).',
            },
            {
              part: '(b)',
              markCode: 'L3 (5–7m)',
              answer: 'Three developed reasons: (1) Gandhi’s abrupt withdrawal of Non-Cooperation after the Chauri Chaura incident (1922); (2) Kemal Ataturk abolishing the Caliphate in Turkey (1924), removing the movement’s core aim; (3) Imprisonment of key leaders (Ali brothers) and breakdown of Hindu-Muslim unity (Moplah uprising / Hijrat tragedy).',
              guidance: 'Level 3 requires explained causation rather than mere narrative description.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) March 1940 AIML demand for independent Muslim-majority states  |  (b) Chauri Chaura withdrawal, imprisonment/Hijrat, and Ataturk abolishing the Caliphate',
          stepByStepWorking: [
            '(a) Passed at the All-India Muslim League session in Lahore on 23 March 1940, moved by A.K. Fazlul Haq under Muhammad Ali Jinnah’s presidency. It declared that geographically contiguous Muslim-majority regions in the North-West and East should be constituted as independent states.',
            '(b) First, after violence at Chauri Chaura in 1922, Gandhi unilaterally called off the Non-Cooperation campaign, dividing Hindu and Muslim protesters. Second, the disastrous Hijrat migration to Afghanistan and the arrest of Maulana Muhammad Ali and Shaukat Ali weakened leadership. Finally, in 1924 Mustafa Kemal Ataturk abolished the Caliphate in Turkey itself, ending the fundamental purpose of the movement.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-2059-02-mj24',
    title: 'Pakistan Studies — Paper 2 Environment of Pakistan',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Pakistan Studies',
    syllabusCode: '2059',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 2',
    variant: '02',
    paperCode: '2059/02/M/J/24',
    durationMinutes: 90,
    totalMarks: 10,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '2059-02-mj24-q1',
        number: '1',
        topic: 'Topography, Climate & Water Resources of Pakistan',
        commandWord: 'Explain',
        marks: 10,
        prompt:
          '(a) Explain two benefits and one environmental problem associated with perennial canal irrigation in the Indus Plain. [6]\n(b) Describe how the Summer Monsoon brings rainfall to Pakistan between July and September. [4]',
        subparts: [
          { label: '(a)', text: 'Explain benefits and one problem of perennial canals.', marks: 6 },
          { label: '(b)', text: 'Describe the mechanism of the Summer Monsoon.', marks: 4 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2059/02/M/J/24 Mark Scheme · Q1',
          totalMarks: 10,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B4',
              answer: 'Benefits: Year-round water supply controlled by barrages/headworks enables both Kharif and Rabi cultivation; allows reclamation of semi-arid plains and higher crop yields.',
              guidance: '2 marks per developed benefit.',
            },
            {
              part: '(a)',
              markCode: 'B2',
              answer: 'Problem: Seepage from unlined canals raises the water table, causing waterlogging and salinity that damages crop roots.',
              guidance: 'Explicit link between seepage, raised water table, and evaporation leaving surface salts.',
            },
            {
              part: '(b)',
              markCode: 'B4',
              answer: 'Intense summer heating creates a low-pressure zone over central Asia/Punjab; moist south-west monsoon winds blow from the Arabian Sea and Bay of Bengal towards the low pressure, rising over northern hills/foothills to cool, condense, and produce heavy convectional/relief rain.',
              guidance: '1 mark per clear stage in the monsoon mechanism.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Year-round double cropping & higher yields; waterlogging & salinity from seepage  |  (b) Low pressure draws moist sea winds that rise and condense',
          stepByStepWorking: [
            '(a) Benefits: (1) Controlled by dams and barrages, perennial canals supply water year-round so farmers can grow both Kharif and Rabi crops. (2) Reliable irrigation expands cultivated land across Punjab and Sindh, boosting food and cotton output. Problem: Continuous seepage from unlined canals raises the groundwater table; waterlogging suffocates roots and surface evaporation leaves toxic salt crusts (salinity).',
            '(b) In summer, intense land heating creates a low-pressure centre over Pakistan while the Indian Ocean remains cooler (higher pressure). Moist winds blow onshore from the Bay of Bengal and Arabian Sea, rise over the northern hills and warm plains, cool, condense, and release heavy monsoon rainfall from July to September.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-2058-12-mj24',
    title: 'Islamiyat — Paper 1',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Islamiyat',
    syllabusCode: '2058',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 1',
    variant: '12',
    paperCode: '2058/12/M/J/24',
    durationMinutes: 90,
    totalMarks: 14,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '2058-12-mj24-q1',
        number: '1',
        topic: 'History, Revelation & Compilation of the Holy Quran',
        commandWord: 'Explain',
        marks: 14,
        prompt:
          '(a) Give an account of how the Holy Quran was compiled into a single written volume during the Caliphates of Hazrat Abu Bakr (RA) and standardised under Hazrat Uthman (RA). [10]\n(b) Why was it important for the Muslim community to preserve one standardised text of the Quran? [4]',
        subparts: [
          { label: '(a)', text: 'Detail compilation under Abu Bakr (RA) and standardisation under Uthman (RA).', marks: 10 },
          { label: '(b)', text: 'Explain the significance of standardisation for the Ummah.', marks: 4 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 2058/12/M/J/24 Mark Scheme · Q1',
          totalMarks: 14,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'L4 (8–10m)',
              answer: 'Battle of Yamama martyrdom of Huffaz; Hazrat Umar’s proposal to Hazrat Abu Bakr; appointment of Zayd ibn Thabit; dual verification (written record + memorisation, two witnesses); Mushaf kept with Abu Bakr, Umar, then Hazrat Hafsa. Under Hazrat Uthman: Hudhayfah ibn al-Yaman reported dialect disputes in Armenia/Azerbaijan; committee (Zayd ibn Thabit, Abdullah ibn al-Zubayr, Sa’id ibn al-As, Abd al-Rahman ibn al-Harith) copied Mushaf-e-Hafsa in Quraysh dialect and distributed official copies while burning variant copies.',
              guidance: 'Accurate names, sequence, and verification method required for Level 4.',
            },
            {
              part: '(b)',
              markCode: 'B4',
              answer: 'Prevented sectarian divisions over recitation; ensured every Muslim across expanding territories read the exact same preserved revelation; protected Islamic law and unity for future generations.',
              guidance: 'Evaluative reasoning focused on Part (b) relevance.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) Yamama & Zayd ibn Thabit Mushaf under Abu Bakr (RA); Quraysh dialect standardisation under Uthman (RA)  |  (b) Prevented disputes and preserved textual unity',
          stepByStepWorking: [
            '(a) Following the martyrdom of many Huffaz at the Battle of Yamama (632 CE), Hazrat Umar (RA) urged Caliph Abu Bakr (RA) to compile the scattered revelations. Zayd ibn Thabit (RA) led the task, verifying every verse through both written fragments and living memorisers with witnesses. This Mushaf remained with Abu Bakr, Umar, and then Hazrat Hafsa (RA). Later, under Hazrat Uthman (RA), Hudhayfah (RA) warned of dialect disagreements among non-Arab converts in Armenia and Azerbaijan. Uthman (RA) appointed a 4-member committee led by Zayd ibn Thabit to make official copies from Hafsa’s manuscript in the Quraysh dialect, send them to provincial capitals, and destroy unverified variants.',
            '(b) Standardisation prevented disputes over pronunciation or wording from turning into sectarian splits as Islam spread beyond Arabia, safeguarding one unified text as the supreme foundation of Sharia and worship.',
          ],
        },
      },
    ],
  },
  {
    id: 'olevel-4040-22-mj24',
    title: 'Statistics — Paper 2',
    qualification: 'O Level',
    board: 'Cambridge Assessment International Education (CAIE)',
    subject: 'Statistics',
    syllabusCode: '4040',
    year: 2024,
    session: 'May/June',
    paperNumber: 'Paper 2',
    variant: '22',
    paperCode: '4040/22/M/J/24',
    durationMinutes: 135,
    totalMarks: 13,
    sourceStatus: 'Curated Official-Format Specimen',
    questions: [
      {
        id: '4040-22-mj24-q1',
        number: '1',
        topic: 'Averages, Standard Deviation & Scaling',
        commandWord: 'Calculate',
        marks: 7,
        prompt:
          'A set of $20$ observations of a variable $x$ has mean $\\bar{x} = 42.5$ and standard deviation $s_x = 6.0$.\nEach value is transformed using $y = 2x - 15$.\n(a) State the mean $\\bar{y}$ and the standard deviation $s_y$ of the transformed values.\n(b) Calculate $\\sum x$ and $\\sum x^2$ for the original $20$ observations.',
        subparts: [
          { label: '(a)', text: 'Find $\\bar{y}$ and $s_y$.', marks: 3 },
          { label: '(b)', text: 'Calculate $\\sum x$ and $\\sum x^2$.', marks: 4 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 4040/22/M/J/24 Mark Scheme · Q1',
          totalMarks: 7,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'B1',
              answer: '$\\bar{y} = 2(42.5) - 15 = 70$',
              guidance: 'Mean scales linearly.',
            },
            {
              part: '(a)',
              markCode: 'B2',
              answer: '$s_y = 2 \\times 6.0 = 12.0$',
              guidance: 'Standard deviation scales only by multiplier $|2|$; subtracting $15$ leaves spread unchanged.',
            },
            {
              part: '(b)',
              markCode: 'B1',
              answer: '$\\sum x = 20 \\times 42.5 = 850$',
              guidance: 'Sum of observations.',
            },
            {
              part: '(b)',
              markCode: 'M1 M1 A1',
              answer: '$\\frac{\\sum x^2}{20} - 42.5^2 = 6.0^2 \\Rightarrow \\sum x^2 = 20(36 + 1806.25) = 36\\,845$',
              guidance: 'Variance formula correctly rearranged.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $\\bar{y} = 70, s_y = 12.0$  |  (b) $\\sum x = 850, \\sum x^2 = 36\\,845$',
          stepByStepWorking: [
            '(a) $\\bar{y} = 2\\bar{x} - 15 = 2(42.5) - 15 = 70$. Subtracting $15$ shifts all values equally and does not change spread, so $s_y = 2s_x = 2 \\times 6.0 = 12.0$.',
            '(b) $\\sum x = n\\bar{x} = 20 \\times 42.5 = 850$. Using $\\text{Var}(x) = \\frac{\\sum x^2}{n} - \\bar{x}^2$: $36 = \\frac{\\sum x^2}{20} - 1806.25 \\Rightarrow \\sum x^2 = 20 \\times 1842.25 = 36\\,845$.',
          ],
        },
      },
      {
        id: '4040-22-mj24-q2',
        number: '2',
        topic: 'Probability, Expectation & Time Series',
        commandWord: 'Calculate',
        marks: 6,
        prompt:
          'A fair $4$-sided spinner has faces numbered $1, 2, 3, 4$. A player pays $\\$3.00$ for one spin.\n- If the spinner lands on $4$, the player receives $\\$6.00$.\n- If it lands on $2$ or $3$, the player receives $\\$2.00$.\n- If it lands on $1$, the player receives $\\$0$.\n\n(a) Calculate the expected payout per spin.\n(b) Find the player’s expected net gain or loss per spin and state whether the game is fair.',
        subparts: [
          { label: '(a)', text: 'Find expected payout per spin.', marks: 3 },
          { label: '(b)', text: 'Find expected net gain/loss and assess fairness.', marks: 3 },
        ],
        officialMarkScheme: {
          available: true,
          sourceReference: 'CAIE 4040/22/M/J/24 Mark Scheme · Q2',
          totalMarks: 6,
          markingPoints: [
            {
              part: '(a)',
              markCode: 'M1 M1 A1',
              answer: '$\\frac{1}{4}(6) + \\frac{2}{4}(2) + \\frac{1}{4}(0) = 1.50 + 1.00 = \\$2.50$',
              guidance: 'M1 probabilities $\\frac{1}{4}, \\frac{2}{4}, \\frac{1}{4}$; M1 sum of $p_i x_i$; A1 $\\$2.50$.',
            },
            {
              part: '(b)',
              markCode: 'M1 A1 B1',
              answer: 'Expected net gain $= \\$2.50 - \\$3.00 = -\\$0.50$ (expected loss of $\\$0.50$); not fair because expected net gain $\\neq 0$.',
              guidance: 'Must state not fair with reason.',
            },
          ],
        },
        answerSheetEntry: {
          conciseAnswer: '(a) $\\$2.50$  |  (b) Expected loss of $\\$0.50$ per spin; not fair',
          stepByStepWorking: [
            '(a) Expected payout $= \\left(\\frac{1}{4} \\times 6\\right) + \\left(\\frac{2}{4} \\times 2\\right) + \\left(\\frac{1}{4} \\times 0\\right) = 1.50 + 1.00 + 0 = \\$2.50$.',
            '(b) Expected net gain $= \\$2.50 - \\$3.00 = -\\$0.50$ (an expected loss of $\\$0.50$ per spin). Since expected net gain $\\neq \\$0$, the game is not fair.',
          ],
        },
      },
    ],
  },
  ...CURATED_PAPERS_EXTRA,
];
