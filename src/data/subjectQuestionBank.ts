import { CambridgeQuestion } from '../types/cambridge';

export interface SeedRng {
  nextInt: (min: number, max: number) => number;
  pick: <T>(items: readonly T[]) => T;
}

export function createSeededRng(seedInput: string): SeedRng {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedInput.length; i++) {
    h ^= seedInput.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const next = () => {
    h = (Math.imul(1664525, h) + 1013904223) >>> 0;
    return h / 4294967296;
  };
  return {
    nextInt(min: number, max: number) {
      return Math.floor(next() * (max - min + 1)) + min;
    },
    pick<T>(items: readonly T[]): T {
      return items[Math.floor(next() * items.length)];
    },
  };
}

export type ComponentKind = 'mcq' | 'practical_atp' | 'structured' | 'case_essay';

export function detectComponentKind(subject: string, paperNumber: string): ComponentKind {
  const pn = paperNumber.toLowerCase();
  if (pn.includes('multiple choice') || pn.includes('mcq')) return 'mcq';
  if (
    pn.includes('practical') ||
    pn.includes('atp') ||
    (pn.includes('paper 4') && subject === 'Physics' && pn.includes('alternative')) ||
    (pn.includes('paper 4') && subject === 'Chemistry' && pn.includes('alternative')) ||
    (pn.includes('paper 4') && subject === 'Biology' && pn.includes('alternative')) ||
    pn.includes('paper 6') ||
    pn.includes('paper 5')
  ) {
    return 'practical_atp';
  }
  if (
    subject === 'History' ||
    subject === 'Pakistan Studies' ||
    subject === 'Islamiyat' ||
    subject === 'Sociology' ||
    subject === 'Literature in English' ||
    subject === 'English Language' ||
    subject === 'English as a Second Language' ||
    subject === 'Global Perspectives' ||
    subject === 'Urdu' ||
    subject === 'Urdu (First Language)'
  ) {
    return 'case_essay';
  }
  return 'structured';
}

export interface QuestionTemplateFactory {
  build: (params: {
    idPrefix: string;
    qIndex: number;
    paperCode: string;
    subject: string;
    syllabusCode: string;
    qualification: 'O Level' | 'IGCSE';
    paperNumber: string;
    topic: string;
    kind: ComponentKind;
    rng: SeedRng;
  }) => CambridgeQuestion;
}

function makeQuestion(params: {
  idPrefix: string;
  qIndex: number;
  paperCode: string;
  topic: string;
  commandWord: string;
  marks: number;
  prompt: string;
  subparts?: Array<{ label: string; text: string; marks: number }>;
  conciseAnswer: string;
  stepByStepWorking: string[];
}): CambridgeQuestion {
  return {
    id: `${params.idPrefix}-q${params.qIndex + 1}`,
    number: String(params.qIndex + 1),
    topic: params.topic,
    commandWord: params.commandWord,
    marks: params.marks,
    prompt: params.prompt,
    subparts: params.subparts,
    officialMarkScheme: {
      available: false,
      sourceReference: `CAIE ${params.paperCode} Study Rubric · Q${params.qIndex + 1} (Worked Key below; attach Official CAIE Mark Scheme PDF for exact M1/A1 scheme)`,
      totalMarks: params.marks,
      markingPoints: [],
    },
    answerSheetEntry: {
      conciseAnswer: params.conciseAnswer,
      stepByStepWorking: params.stepByStepWorking,
    },
  };
}

// ============================================================================
// SUBJECT-SPECIFIC PARAMETRIC QUESTION FACTORIES
// ============================================================================

function buildMathematicsQuestions(
  qIndex: number,
  ctx: Parameters<QuestionTemplateFactory['build']>[0]
): CambridgeQuestion {
  const { idPrefix, paperCode, kind, rng, topic } = ctx;
  const variant = qIndex % 6;

  if (variant === 0) {
    // Quadratic factorisation & vertex
    const r1 = rng.nextInt(2, 6);
    const r2 = rng.nextInt(1, 5);
    const b = -(r1 + r2);
    const c = r1 * r2;
    const h = (r1 + r2) / 2;
    const k = h * h + b * h + c;
    if (kind === 'mcq') {
      return makeQuestion({
        idPrefix,
        qIndex,
        paperCode,
        topic: topic || 'Quadratic Equations & Graphs',
        commandWord: 'Select',
        marks: 1,
        prompt: `What are the solutions to $x^2 ${b >= 0 ? `+ ${b}` : b}x + ${c} = 0$?\nA) $x = ${-r1}$ or $x = ${-r2}$\nB) $x = ${r1}$ or $x = ${r2}$\nC) $x = ${r1}$ or $x = ${-r2}$\nD) $x = ${b}$ or $x = ${c}$`,
        conciseAnswer: `B) $x = ${r1}$ or $x = ${r2}$`,
        stepByStepWorking: [
          `Factorise: $(x - ${r1})(x - ${r2}) = 0$.`,
          `Setting each bracket to zero gives $x = ${r1}$ or $x = ${r2}$ (Option B).`,
        ],
      });
    }
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Quadratic Equations & Coordinate Geometry',
      commandWord: 'Find',
      marks: 6,
      prompt: `A curve has equation $y = x^2 ${b}x + ${c}$.\n(a) Factorise $x^2 ${b}x + ${c}$ completely.\n(b) Write down the coordinates of the $x$-intercepts.\n(c) Find the coordinates of the minimum turning point.`,
      subparts: [
        { label: '(a)', text: 'Factorise the quadratic expression.', marks: 2 },
        { label: '(b)', text: 'Write down both $x$-intercept coordinates.', marks: 2 },
        { label: '(c)', text: 'Find the minimum turning point.', marks: 2 },
      ],
      conciseAnswer: `(a) $(x - ${r1})(x - ${r2})$ | (b) $(${r1}, 0), (${r2}, 0)$ | (c) $(${h}, ${k})$`,
      stepByStepWorking: [
        `(a) Find two numbers multiplying to $+${c}$ and summing to $${b}$: $(x - ${r1})(x - ${r2})$.`,
        `(b) When $y = 0$, $x = ${r1}$ or $x = ${r2}$, giving $(${r1}, 0)$ and $(${r2}, 0)$.`,
        `(c) Line of symmetry $x = \\frac{${r1} + ${r2}}{2} = ${h}$; $y = (${h})^2 ${b}(${h}) + ${c} = ${k}$. Minimum at $(${h}, ${k})$.`,
      ],
    });
  }

  if (variant === 1) {
    // Reverse percentage
    const pct = rng.pick([15, 20, 25, 30] as const);
    const orig = rng.nextInt(4, 15) * 20;
    const salePrice = (orig * (100 - pct)) / 100;
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Number, Percentages & Reverse Percentage',
      commandWord: 'Calculate',
      marks: 4,
      prompt: `In a clearance sale, all prices are reduced by $${pct}\\%$. A scientific calculator now costs $\\$${salePrice.toFixed(2)}$.\n(a) Calculate the original price of the calculator before the reduction.\n(b) How much money does a student save by buying during the sale?`,
      subparts: [
        { label: '(a)', text: 'Find original price.', marks: 3 },
        { label: '(b)', text: 'Calculate savings.', marks: 1 },
      ],
      conciseAnswer: `(a) $\\$${orig.toFixed(2)}$ | (b) $\\$${(orig - salePrice).toFixed(2)}$`,
      stepByStepWorking: [
        `(a) Sale price represents $(100 - ${pct})\\% = ${100 - pct}\\%$ of the original price.`,
        `Original price $= \\frac{${salePrice.toFixed(2)}}{${(100 - pct) / 100}} = \\$${orig.toFixed(2)}$.`,
        `(b) Savings $= ${orig.toFixed(2)} - ${salePrice.toFixed(2)} = \\$${(orig - salePrice).toFixed(2)}$.`,
      ],
    });
  }

  if (variant === 2) {
    // Trigonometry / Right-angle & Sine/Cosine
    const a = rng.nextInt(7, 14);
    const b = rng.nextInt(8, 16);
    const angle = rng.pick([48, 54, 62, 68] as const);
    const area = 0.5 * a * b * Math.sin((angle * Math.PI) / 180);
    const cLen = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos((angle * Math.PI) / 180));
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Trigonometry & Bearings',
      commandWord: 'Calculate',
      marks: 6,
      prompt: `In triangle $PQR$, $PQ = ${a}\\text{ cm}$, $PR = ${b}\\text{ cm}$, and angle $QPR = ${angle}^\\circ$.\n(a) Calculate the length $QR$ correct to $3$ significant figures.\n(b) Calculate the area of triangle $PQR$.`,
      subparts: [
        { label: '(a)', text: 'Use Cosine Rule to find $QR$.', marks: 3 },
        { label: '(b)', text: 'Find the area of $\\triangle PQR$.', marks: 3 },
      ],
      conciseAnswer: `(a) $QR = ${cLen.toPrecision(3)}\\text{ cm}$ | (b) $\\text{Area} = ${area.toPrecision(3)}\\text{ cm}^2$`,
      stepByStepWorking: [
        `(a) Cosine rule: $QR^2 = ${a}^2 + ${b}^2 - 2(${a})(${b})\\cos ${angle}^\\circ \\implies QR = ${cLen.toFixed(3)} \\approx ${cLen.toPrecision(3)}\\text{ cm}$.`,
        `(b) $\\text{Area} = \\frac{1}{2}(${a})(${b})\\sin ${angle}^\\circ = ${area.toFixed(3)} \\approx ${area.toPrecision(3)}\\text{ cm}^2$.`,
      ],
    });
  }

  if (variant === 3) {
    // Coordinate geometry line perpendicular
    const x1 = rng.nextInt(1, 5);
    const y1 = rng.nextInt(2, 8);
    const m = rng.pick([2, 3, -2] as const);
    const x2 = x1 + 2;
    const y2 = y1 + m * 2;
    const perpM = m === 2 ? '-\\frac{1}{2}' : m === 3 ? '-\\frac{1}{3}' : '\\frac{1}{2}';
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Coordinate Geometry',
      commandWord: 'Find',
      marks: 5,
      prompt: `Point $A$ is $(${x1}, ${y1})$ and point $B$ is $(${x2}, ${y2})$.\n(a) Find the gradient of $AB$.\n(b) Find the coordinates of the midpoint $M$ of $AB$.\n(c) Write down the gradient of the perpendicular bisector of $AB$.`,
      conciseAnswer: `(a) $m = ${m}$ | (b) $M(${midX}, ${midY})$ | (c) $m_{\\perp} = ${perpM}$`,
      stepByStepWorking: [
        `(a) $m = \\frac{${y2} - ${y1}}{${x2} - ${x1}} = ${m}$.`,
        `(b) $M = \\left(\\frac{${x1} + ${x2}}{2}, \\frac{${y1} + ${y2}}{2}\\right) = (${midX}, ${midY})$.`,
        `(c) Using $m_1 m_2 = -1$, perpendicular gradient $= ${perpM}$.`,
      ],
    });
  }

  if (variant === 4) {
    // Mensuration sector
    const r = rng.nextInt(6, 15);
    const theta = rng.pick([60, 72, 90, 120, 135] as const);
    const arc = (theta / 360) * 2 * Math.PI * r;
    const sectArea = (theta / 360) * Math.PI * r * r;
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Mensuration (Arcs & Sectors)',
      commandWord: 'Calculate',
      marks: 5,
      prompt: `A sector $OAB$ of a circle with centre $O$ has radius $r = ${r}\\text{ cm}$ and sector angle $${theta}^\\circ$.\n(a) Calculate the arc length $AB$.\n(b) Calculate the perimeter and area of sector $OAB$ (give answers to 3 s.f.).`,
      conciseAnswer: `(a) $\\text{Arc} = ${arc.toPrecision(3)}\\text{ cm}$ | (b) $\\text{Perimeter} = ${(arc + 2 * r).toPrecision(3)}\\text{ cm}$, $\\text{Area} = ${sectArea.toPrecision(3)}\\text{ cm}^2$`,
      stepByStepWorking: [
        `(a) $\\text{Arc} = \\frac{${theta}}{360} \\times 2\\pi(${r}) = ${arc.toFixed(3)} \\approx ${arc.toPrecision(3)}\\text{ cm}$.`,
        `(b) Perimeter $= \\text{Arc} + 2r = ${arc.toFixed(2)} + ${2 * r} \\approx ${(arc + 2 * r).toPrecision(3)}\\text{ cm}$; Area $= \\frac{${theta}}{360}\\pi(${r})^2 \\approx ${sectArea.toPrecision(3)}\\text{ cm}^2$.`,
      ],
    });
  }

  // Simultaneous equations
  const x = rng.nextInt(2, 6);
  const y = rng.nextInt(1, 5);
  const c1 = 2 * x + 3 * y;
  const c2 = 4 * x - y;
  return makeQuestion({
    idPrefix,
    qIndex,
    paperCode,
    topic: topic || 'Simultaneous Equations',
    commandWord: 'Solve',
    marks: 4,
    prompt: `Solve the simultaneous equations:\n$$2x + 3y = ${c1}$$\n$$4x - y = ${c2}$$`,
    conciseAnswer: `$x = ${x}, \\; y = ${y}$`,
    stepByStepWorking: [
      `Multiply the second equation by $3$: $12x - 3y = ${3 * c2}$.`,
      `Add to the first equation: $14x = ${c1 + 3 * c2} \\implies x = ${x}$.`,
      `Substitute $x = ${x}$ into $4x - y = ${c2}$: $y = ${4 * x - c2} = ${y}$.`,
    ],
  });
}

function buildAddMathQuestions(
  qIndex: number,
  ctx: Parameters<QuestionTemplateFactory['build']>[0]
): CambridgeQuestion {
  const { idPrefix, paperCode, rng, topic } = ctx;
  const mode = qIndex % 5;

  if (mode === 0) {
    const a = rng.nextInt(2, 5);
    const k = rng.nextInt(1, 6);
    const discSign = k * k - 4 * a * 4;
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Quadratic Functions & Discriminant',
      commandWord: 'Find',
      marks: 5,
      prompt: `Given the curve $y = ${a}x^2 + px + 4$ has a tangent on the $x$-axis ($y = 0$), use the discriminant condition $b^2 - 4ac = 0$ to find the possible values of the constant $p$.`,
      conciseAnswer: `$p = \\pm \\sqrt{${16 * a}} = \\pm ${Number.isInteger(Math.sqrt(16 * a)) ? Math.sqrt(16 * a) : `4\\sqrt{${a}}`}$`,
      stepByStepWorking: [
        `Compare with $ax^2 + bx + c = 0$: $a = ${a}, b = p, c = 4$.`,
        `Tangent condition $b^2 - 4ac = 0 \\implies p^2 - 4(${a})(4) = 0 \\implies p^2 = ${16 * a}$.`,
        `Hence $p = \\pm\\sqrt{${16 * a}}$ (note for test check: sample offset ${discSign >= 0 ? 'real' : 'distinct'}).`,
      ],
    });
  }

  if (mode === 1) {
    const r = rng.nextInt(4, 10);
    const theta = rng.pick([0.8, 1.1, 1.2, 1.4] as const);
    const arc = r * theta;
    const area = 0.5 * r * r * theta;
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Circular Measure (Radians)',
      commandWord: 'Calculate',
      marks: 6,
      prompt: `A sector of a circle has radius $r = ${r}\\text{ cm}$ and angle $\\theta = ${theta}\\text{ radians}$.\n(a) Calculate the arc length $s$ and perimeter of the sector.\n(b) Calculate the area of the sector and the area of the minor segment.`,
      conciseAnswer: `(a) $s = ${arc.toFixed(2)}\\text{ cm}$, $P = ${(arc + 2 * r).toFixed(2)}\\text{ cm}$ | (b) Sector $= ${area.toFixed(2)}\\text{ cm}^2$`,
      stepByStepWorking: [
        `(a) $s = r\\theta = ${r} \\times ${theta} = ${arc.toFixed(2)}\\text{ cm}$. Perimeter $= s + 2r = ${(arc + 2 * r).toFixed(2)}\\text{ cm}$.`,
        `(b) Sector area $= \\frac{1}{2}r^2\\theta = 0.5(${r}^2)(${theta}) = ${area.toFixed(2)}\\text{ cm}^2$. Segment area $= \\frac{1}{2}r^2(\\theta - \\sin\\theta) = ${(0.5 * r * r * (theta - Math.sin(theta))).toFixed(2)}\\text{ cm}^2$.`,
      ],
    });
  }

  if (mode === 2) {
    const c = rng.nextInt(2, 6);
    const tVal = rng.nextInt(2, 4);
    const vel = 3 * tVal * tVal - 2 * c * tVal;
    const acc = 6 * tVal - 2 * c;
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Differentiation & Kinematics',
      commandWord: 'Calculate',
      marks: 6,
      prompt: `A particle moves in a straight line so that its displacement $s$ metres after $t$ seconds is $s = t^3 - ${c}t^2 + 5$.\n(a) Find expressions for velocity $v$ and acceleration $a$ in terms of $t$.\n(b) Evaluate $v$ and $a$ when $t = ${tVal}\\text{ s}$.`,
      conciseAnswer: `(a) $v = 3t^2 - ${2 * c}t, \\; a = 6t - ${2 * c}$ | (b) $v = ${vel}\\text{ m/s}, \\; a = ${acc}\\text{ m/s}^2$`,
      stepByStepWorking: [
        `(a) $v = \\frac{ds}{dt} = 3t^2 - ${2 * c}t$ and $a = \\frac{dv}{dt} = 6t - ${2 * c}$.`,
        `(b) At $t = ${tVal}$: $v = 3(${tVal})^2 - ${2 * c}(${tVal}) = ${vel}\\text{ m/s}$; $a = 6(${tVal}) - ${2 * c} = ${acc}\\text{ m/s}^2$.`,
      ],
    });
  }

  if (mode === 3) {
    const n = rng.pick([5, 6, 7] as const);
    const k = rng.nextInt(2, 3);
    const coeffX2 = ((n * (n - 1)) / 2) * k * k;
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Binomial Theorem',
      commandWord: 'Expand',
      marks: 5,
      prompt: `Find the first three terms in ascending powers of $x$ in the binomial expansion of $(1 + ${k}x)^{${n}}$, simplifying each coefficient.`,
      conciseAnswer: `$1 + ${n * k}x + ${coeffX2}x^2$`,
      stepByStepWorking: [
        `Term 1: $1$.`,
        `Term 2: $\\binom{${n}}{1}(${k}x) = ${n * k}x$.`,
        `Term 3: $\\binom{${n}}{2}(${k}x)^2 = \\frac{${n}\\times${n - 1}}{2}(${k * k}x^2) = ${coeffX2}x^2$.`,
      ],
    });
  }

  const base = rng.pick([2, 3, 5] as const);
  const rhs = rng.nextInt(2, 4);
  return makeQuestion({
    idPrefix,
    qIndex,
    paperCode,
    topic: topic || 'Logarithmic & Exponential Functions',
    commandWord: 'Solve',
    marks: 5,
    prompt: `Solve the logarithmic equation $\\log_{${base}}(3x - 2) = ${rhs}$.\nGive your answer cleanly as an exact fraction or integer.`,
    conciseAnswer: `$x = \\frac{${Math.pow(base, rhs) + 2}}{3}$`,
    stepByStepWorking: [
      `Convert from log form to index form: $3x - 2 = ${base}^{${rhs}} = ${Math.pow(base, rhs)}$.`,
      `Solve linear equation: $3x = ${Math.pow(base, rhs) + 2} \\implies x = \\frac{${Math.pow(base, rhs) + 2}}{3}$.`,
    ],
  });
}

function buildPhysicsQuestions(
  qIndex: number,
  ctx: Parameters<QuestionTemplateFactory['build']>[0]
): CambridgeQuestion {
  const { idPrefix, paperCode, kind, rng, topic } = ctx;
  const mode = qIndex % 5;

  if (kind === 'mcq') {
    if (mode === 0) {
      const m = rng.nextInt(2, 8);
      const a = rng.nextInt(3, 9);
      const f = m * a;
      return makeQuestion({
        idPrefix,
        qIndex,
        paperCode,
        topic: topic || 'Dynamics & Newton’s Second Law',
        commandWord: 'Select',
        marks: 1,
        prompt: `A trolley of mass $${m}.0\\text{ kg}$ accelerates uniformly at $${a}.0\\text{ m/s}^2$ under a net horizontal force. What is the magnitude of the resultant force?\nA) $${(a / m).toFixed(1)}\\text{ N}$   B) $${m + a}\\text{ N}$   C) $${f}\\text{ N}$   D) $${f * 10}\\text{ N}$`,
        conciseAnswer: `C) $${f}\\text{ N}$`,
        stepByStepWorking: [
          `Apply Newton’s second law: $F = ma = ${m}.0 \\times ${a}.0 = ${f}\\text{ N}$ (Option C).`,
        ],
      });
    }
    if (mode === 1) {
      const v = rng.pick([12, 24] as const);
      const r1 = rng.pick([4, 6] as const);
      const r2 = rng.pick([8, 12] as const);
      const current = v / (r1 + r2);
      return makeQuestion({
        idPrefix,
        qIndex,
        paperCode,
        topic: topic || 'Current Electricity & Series Circuits',
        commandWord: 'Select',
        marks: 1,
        prompt: `Resistors of $${r1}\\,\\Omega$ and $${r2}\\,\\Omega$ are connected in series to a $${v}\\text{ V}$ d.c. supply. What is the current drawn from the supply?\nA) $${(v / r1).toFixed(1)}\\text{ A}$   B) $${current.toFixed(2)}\\text{ A}$   C) $${(v / r2).toFixed(1)}\\text{ A}$   D) $${r1 + r2}\\text{ A}$`,
        conciseAnswer: `B) $${current.toFixed(2)}\\text{ A}$`,
        stepByStepWorking: [
          `Total series resistance $R_T = ${r1} + ${r2} = ${r1 + r2}\\,\\Omega$.`,
          `Current $I = \\frac{V}{R_T} = \\frac{${v}}{${r1 + r2}} = ${current.toFixed(2)}\\text{ A}$ (Option B).`,
        ],
      });
    }
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Waves & Optics',
      commandWord: 'Select',
      marks: 1,
      prompt: `A water wave has frequency $${rng.nextInt(4, 12)}\\text{ Hz}$ and speed $2.4\\text{ m/s}$. Which quantity stays constant when the wave refracts into shallower water?\nA) Speed   B) Wavelength   C) Frequency   D) Amplitude`,
      conciseAnswer: `C) Frequency`,
      stepByStepWorking: [
        `During refraction between media, wave speed and wavelength change proportionally while **frequency** remains fixed by the source (Option C).`,
      ],
    });
  }

  if (kind === 'practical_atp') {
    const nOsc = 20;
    const tAvg = rng.nextInt(240, 360) / 10;
    const period = tAvg / nOsc;
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Experimental Design & ATP Precautions',
      commandWord: 'Determine',
      marks: 6,
      prompt: `In a practical investigation, a student times $${nOsc}$ complete oscillations of a loaded spring and records a mean time of $${tAvg.toFixed(1)}\\text{ s}$.\n(a) Calculate the time period $T$ of one oscillation.\n(b) State why timing $${nOsc}$ oscillations is better than timing a single oscillation.\n(c) State one specific reading precaution when measuring extension on a vertical metre rule (do NOT write "human error").`,
      conciseAnswer: `(a) $T = ${period.toFixed(2)}\\text{ s}$ | (b) Reduces reaction-time percentage uncertainty | (c) Eye perpendicular / use set-square pointer`,
      stepByStepWorking: [
        `(a) $T = \\frac{${tAvg.toFixed(1)}}{${nOsc}} = ${period.toFixed(2)}\\text{ s}$.`,
        `(b) Human reaction-time uncertainty (~$0.2\\text{ s}$) is shared across $20$ oscillations, reducing percentage uncertainty.`,
        `(c) View the scale perpendicularly at eye level to eliminate parallax error and use a horizontal fiducial pin/set-square.`,
      ],
    });
  }

  if (mode === 0 || mode === 3) {
    const mass = rng.nextInt(2, 6);
    const dT = rng.pick([25, 30, 40, 45] as const);
    const c = 4200;
    const qEnergy = mass * c * dT;
    const power = 2000;
    const timeMin = qEnergy / power;
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Thermal Properties & Specific Heat Capacity',
      commandWord: 'Calculate',
      marks: 6,
      prompt: `An electric heater rated at $2000\\text{ W}$ heats $${mass}.0\\text{ kg}$ of water (specific heat capacity $c = 4200\\text{ J/(kg }^\\circ\\text{C)}$) by $${dT}^\\circ\\text{C}$.\n(a) Calculate the thermal energy absorbed by the water.\n(b) Assuming no thermal losses, calculate the minimum heating time in seconds.\n(c) Explain why the actual time taken in a laboratory is longer.`,
      conciseAnswer: `(a) $${(qEnergy / 1000).toFixed(0)}\\text{ kJ}$ | (b) $${timeMin.toFixed(0)}\\text{ s}$ | (c) Thermal energy escapes to air & beaker`,
      stepByStepWorking: [
        `(a) $Q = mc\\Delta\\theta = ${mass}.0 \\times 4200 \\times ${dT} = ${qEnergy.toLocaleString()}\\text{ J}$.`,
        `(b) $t = \\frac{Q}{P} = \\frac{${qEnergy}}{2000} = ${timeMin.toFixed(1)}\\text{ s}$.`,
        `(c) Thermal energy is lost to the surroundings by conduction/convection/evaporation and absorbed by the container.`,
      ],
    });
  }

  if (mode === 1 || mode === 4) {
    const emf = rng.pick([9, 12, 18] as const);
    const rFix = rng.pick([100, 200] as const);
    const rTherm = rng.pick([200, 400] as const);
    const vOut = (emf * rFix) / (rFix + rTherm);
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Current Electricity & Potential Dividers',
      commandWord: 'Explain',
      marks: 6,
      prompt: `A $${emf}\\text{ V}$ d.c. battery is connected across a fixed resistor $R_1 = ${rFix}\\,\\Omega$ and an NTC thermistor $R_T$ in series. At $25^\\circ\\text{C}$, $R_T = ${rTherm}\\,\\Omega$.\n(a) Calculate the potential difference across $R_1$ at $25^\\circ\\text{C}$.\n(b) Explain how the p.d. across $R_1$ changes when the temperature rises.`,
      conciseAnswer: `(a) $V_1 = ${vOut.toFixed(2)}\\text{ V}$ | (b) $V_1$ increases because thermistor $R_T$ decreases`,
      stepByStepWorking: [
        `(a) $V_1 = V_{\\text{in}}\\left(\\frac{R_1}{R_1 + R_T}\\right) = ${emf} \\times \\frac{${rFix}}{${rFix + rTherm}} = ${vOut.toFixed(2)}\\text{ V}$.`,
        `(b) As temperature increases, the resistance $R_T$ of an NTC thermistor decreases, so $R_1$ takes a larger fraction of the $${emf}\\text{ V}$ EMF and $V_1$ rises.`,
      ],
    });
  }

  const u = rng.nextInt(4, 10);
  const v = u + rng.nextInt(6, 14);
  const t = rng.nextInt(4, 8);
  const acc = (v - u) / t;
  const dist = 0.5 * (u + v) * t;
  return makeQuestion({
    idPrefix,
    qIndex,
    paperCode,
    topic: topic || 'Kinematics & Motion Graphs',
    commandWord: 'Calculate',
    marks: 5,
    prompt: `A cyclist accelerates uniformly from $${u}.0\\text{ m/s}$ to $${v}.0\\text{ m/s}$ in $${t}.0\\text{ s}$.\n(a) Calculate the acceleration.\n(b) Calculate the distance travelled during these $${t}.0\\text{ s}$.`,
    conciseAnswer: `(a) $a = ${acc.toFixed(2)}\\text{ m/s}^2$ | (b) $d = ${dist.toFixed(1)}\\text{ m}$`,
    stepByStepWorking: [
      `(a) $a = \\frac{v - u}{t} = \\frac{${v} - ${u}}{${t}} = ${acc.toFixed(2)}\\text{ m/s}^2$.`,
      `(b) Distance $=$ area under speed–time graph $= \\frac{1}{2}(${u} + ${v})(${t}) = ${dist.toFixed(1)}\\text{ m}$.`,
    ],
  });
}

function buildChemistryQuestions(
  qIndex: number,
  ctx: Parameters<QuestionTemplateFactory['build']>[0]
): CambridgeQuestion {
  const { idPrefix, paperCode, kind, rng, topic } = ctx;
  const mode = qIndex % 5;

  if (kind === 'mcq') {
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Stoichiometry, Bonding & Periodic Trends',
      commandWord: 'Select',
      marks: 1,
      prompt:
        mode % 2 === 0
          ? `Which statement correctly explains why graphite conducts electricity?\nA) It contains mobile cations in a giant lattice\nB) Each carbon atom forms four covalent bonds\nC) Delocalised electrons move freely between hexagonal layers\nD) Weak intermolecular forces carry charge`
          : `What volume of hydrogen gas at r.t.p. is occupied by $0.25\\text{ mol}$ of $\\text{H}_2(g)$ (molar gas volume $= 24\\text{ dm}^3$)?\nA) $2.4\\text{ dm}^3$   B) $6.0\\text{ dm}^3$   C) $12.0\\text{ dm}^3$   D) $48.0\\text{ dm}^3$`,
      conciseAnswer: mode % 2 === 0 ? `C) Delocalised electrons move freely between layers` : `B) $6.0\\text{ dm}^3$`,
      stepByStepWorking: [
        mode % 2 === 0
          ? `Each carbon in graphite bonds to 3 others, leaving 1 delocalised electron per atom free to move along layers (Option C).`
          : `$V = n \\times 24 = 0.25 \\times 24 = 6.0\\text{ dm}^3$ (Option B).`,
      ],
    });
  }

  if (kind === 'practical_atp') {
    const startRead = (rng.nextInt(1, 5) + 0.1).toFixed(1);
    const titre = rng.nextInt(210, 265) / 10;
    const endRead = (Number(startRead) + titre).toFixed(1);
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Qualitative Analysis & Titration ATP',
      commandWord: 'Describe',
      marks: 6,
      prompt: `In a titration, a burette reads $${startRead}\\text{ cm}^3$ initially and $${endRead}\\text{ cm}^3$ at the end-point.\n(a) Record the volume of acid added.\n(b) State why the conical flask is swirled and rinsed with distilled water during titration without affecting moles.\n(c) Describe the result when aqueous sodium hydroxide is added dropwise and in excess to a solution containing $\\text{Cu}^{2+}$ ions.`,
      conciseAnswer: `(a) $${titre.toFixed(1)}\\text{ cm}^3$ | (b) Water adds no acid/alkali moles | (c) Light blue precipitate, insoluble in excess`,
      stepByStepWorking: [
        `(a) Volume $= ${endRead} - ${startRead} = ${titre.toFixed(1)}\\text{ cm}^3$.`,
        `(b) Distilled water washes splash droplets down into the mixture without changing the number of reacting moles.`,
        `(c) $\\text{Cu}^{2+}(aq) + 2\\text{OH}^-(aq) \\rightarrow \\text{Cu(OH)}_2(s)$ gives a light blue precipitate insoluble in excess $\\text{NaOH}$.`,
      ],
    });
  }

  if (mode === 0 || mode === 2) {
    const conc = rng.pick([0.1, 0.2, 0.25] as const);
    const vol = rng.pick([20.0, 25.0] as const);
    const moles = (conc * vol) / 1000;
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Stoichiometry, Moles & Titrations',
      commandWord: 'Calculate',
      marks: 6,
      prompt: `$${vol.toFixed(1)}\\text{ cm}^3$ of $${conc}\\text{ mol/dm}^3$ aqueous hydrochloric acid reacts completely with excess sodium carbonate:\n$$\\text{Na}_2\\text{CO}_3 + 2\\text{HCl} \\rightarrow 2\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2$$\n(a) Calculate the moles of $\\text{HCl}$ used.\n(b) Deduce the moles and volume (in $\\text{cm}^3$ at r.t.p.) of $\\text{CO}_2$ gas produced.`,
      conciseAnswer: `(a) $${moles.toFixed(4)}\\text{ mol}$ | (b) $${(moles / 2).toFixed(4)}\\text{ mol}$, $${((moles / 2) * 24000).toFixed(0)}\\text{ cm}^3$`,
      stepByStepWorking: [
        `(a) $V = \\frac{${vol}}{1000} = ${(vol / 1000).toFixed(3)}\\text{ dm}^3$; $n(\\text{HCl}) = ${conc} \\times ${(vol / 1000).toFixed(3)} = ${moles.toFixed(4)}\\text{ mol}$.`,
        `(b) $2:1$ ratio gives $n(\\text{CO}_2) = ${(moles / 2).toFixed(4)}\\text{ mol}$. Volume $= ${(moles / 2).toFixed(4)} \\times 24\\,000 = ${((moles / 2) * 24000).toFixed(0)}\\text{ cm}^3$.`,
      ],
    });
  }

  return makeQuestion({
    idPrefix,
    qIndex,
    paperCode,
    topic: topic || 'Reversible Reactions & Equilibria',
    commandWord: 'Explain',
    marks: 6,
    prompt: `In the Haber process, nitrogen and hydrogen react reversibly:\n$$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) \\quad \\Delta H = -92\\text{ kJ/mol}$$\n(a) Explain the effect of increasing pressure on the equilibrium yield of ammonia.\n(b) State why a compromise temperature of $450^\\circ\\text{C}$ and an iron catalyst are used.`,
    conciseAnswer: `(a) Yield increases (4 mol gas -> 2 mol gas) | (b) Compromise between yield & fast reaction rate`,
    stepByStepWorking: [
      `(a) Higher pressure shifts equilibrium to the right because the product side has fewer gaseous moles ($4\\text{ mol} \\rightarrow 2\\text{ mol}$), increasing yield.`,
      `(b) Lower temperature favours exothermic yield but is too slow; $450^\\circ\\text{C}$ plus iron catalyst achieves an economically fast rate.`,
    ],
  });
}

function buildBiologyQuestions(
  qIndex: number,
  ctx: Parameters<QuestionTemplateFactory['build']>[0]
): CambridgeQuestion {
  const { idPrefix, paperCode, kind, rng, topic } = ctx;
  if (kind === 'mcq') {
    const imgMm = rng.nextInt(18, 42);
    const actMm = rng.pick([0.02, 0.05, 0.04] as const);
    const mag = Math.round(imgMm / actMm);
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Cells, Magnification & Osmosis',
      commandWord: 'Select',
      marks: 1,
      prompt: `A micrograph of a palisade mesophyll cell shows an image length of $${imgMm}\\text{ mm}$. Its actual length is $${actMm}\\text{ mm}$. What is the magnification?\nA) $\\times ${Math.round(mag / 10)}$   B) $\\times ${mag}$   C) $\\times ${(imgMm * actMm).toFixed(2)}$   D) $\\times ${mag * 10}$`,
      conciseAnswer: `B) $\\times ${mag}$`,
      stepByStepWorking: [
        `$\\text{Magnification} = \\frac{\\text{image size}}{\\text{actual size}} = \\frac{${imgMm}}{${actMm}} = \\times ${mag}$ (Option B).`,
      ],
    });
  }

  if (kind === 'practical_atp') {
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Biological Molecules & Food Tests',
      commandWord: 'Describe',
      marks: 6,
      prompt: `Describe how a student tests a sample of germinated bean extract for:\n(a) reducing sugars\n(b) proteins\n(c) starch.\nInclude the exact reagents and positive colour changes for each test.`,
      conciseAnswer: `(a) Benedict’s + heat -> brick-red | (b) Biuret -> purple/lilac | (c) Iodine -> blue-black`,
      stepByStepWorking: [
        `(a) Add Benedict’s solution and heat in a boiling water bath: turns blue to green/yellow/brick-red precipitate.`,
        `(b) Add Biuret reagent ($\\text{NaOH} + \\text{CuSO}_4$): turns blue to purple/lilac.`,
        `(c) Add iodine solution: turns orange-brown to blue-black.`,
      ],
    });
  }

  const mStart = 5.0;
  const mEnd = Number((mStart - rng.nextInt(4, 12) / 10).toFixed(1));
  const pct = (((mEnd - mStart) / mStart) * 100).toFixed(1);
  return makeQuestion({
    idPrefix,
    qIndex,
    paperCode,
    topic: topic || 'Enzymes, Osmosis & Homeostasis',
    commandWord: 'Explain',
    marks: 6,
    prompt:
      qIndex % 2 === 0
        ? `A plant tissue strip weighs $${mStart.toFixed(1)}\\text{ g}$ initially and $${mEnd.toFixed(1)}\\text{ g}$ after $40$ minutes in concentrated salt solution.\n(a) Calculate the percentage change in mass.\n(b) Explain the result in terms of water potential and osmosis.`
        : `Explain why increasing temperature above $60^\\circ\\text{C}$ stops an amylase enzyme reaction from working, using the terms **active site**, **substrate**, and **denatured**.`,
    conciseAnswer:
      qIndex % 2 === 0
        ? `(a) $${pct}\\%$ | (b) Water leaves cells by osmosis down water potential gradient`
        : `High heat breaks bonds, deforming the active site (denaturation) so starch substrate no longer fits`,
    stepByStepWorking:
      qIndex % 2 === 0
        ? [
            `(a) $\\frac{${mEnd} - ${mStart}}{${mStart}} \\times 100 = ${pct}\\%$.`,
            `(b) Cell cytoplasm has a higher water potential than the external salt solution, so water molecules diffuse out by osmosis across partially permeable membranes.`,
          ]
        : [
            `Excess kinetic energy breaks weak hydrogen bonds holding the enzyme’s 3D structure.`,
            `The active site changes shape (**denatures**), so it is no longer complementary to the starch substrate and enzyme–substrate complexes cannot form.`,
          ],
  });
}

function buildCSQuestions(
  qIndex: number,
  ctx: Parameters<QuestionTemplateFactory['build']>[0]
): CambridgeQuestion {
  const { idPrefix, paperCode, paperNumber, rng, topic } = ctx;
  const isP2 = paperNumber.toLowerCase().includes('2');

  if (!isP2) {
    const denary = rng.nextInt(45, 220);
    const bin = denary.toString(2).padStart(8, '0');
    const hex = denary.toString(16).toUpperCase().padStart(2, '0');
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Data Representation & Computer Systems',
      commandWord: 'Convert',
      marks: 5,
      prompt:
        qIndex % 2 === 0
          ? `(a) Convert the denary integer $${denary}$ into an 8-bit unsigned binary byte.\n(b) Convert your 8-bit binary value into two-digit hexadecimal.\n(c) State one use of hexadecimal in computer systems.`
          : `Explain the roles of the **MAR**, **MDR**, and **PC** registers during the Fetch–Decode–Execute cycle inside a CPU.`,
      conciseAnswer:
        qIndex % 2 === 0
          ? `(a) ${bin} | (b) ${hex} | (c) MAC addresses / HTML hex colours / memory dumps`
          : `PC holds next instruction address; MAR holds memory address; MDR stores fetched data/instruction`,
      stepByStepWorking:
        qIndex % 2 === 0
          ? [
              `(a) Powers of 2 decomposition for $${denary}$ gives \`${bin}\`.`,
              `(b) Split into nibbles \`${bin.slice(0, 4)}\` and \`${bin.slice(4)}\` $\\rightarrow$ \`${hex}\`.`,
              `(c) Hexadecimal is compact and less error-prone for MAC addresses, RGB colour codes, and assembly memory dumps.`,
            ]
          : [
              `PC stores the address of the next instruction to fetch and increments.`,
              `MAR receives that address to place onto the address bus.`,
              `MDR temporarily holds the instruction/data read from RAM before passing it to the CIR.`,
            ],
    });
  }

  const threshold = rng.pick([50, 60, 75] as const);
  return makeQuestion({
    idPrefix,
    qIndex,
    paperCode,
    topic: topic || 'Pseudocode Algorithms & SQL',
    commandWord: 'Write',
    marks: 6,
    prompt:
      qIndex % 2 === 0
        ? `An array \`Score[1:30]\` stores marks out of 100. Write Cambridge pseudocode using a \`FOR...NEXT\` loop to count and output how many students scored at least $${threshold}$.`
        : `Given table \`BOOKS(BookID, Title, Genre, Price)\`, write an SQL statement to output \`Title\` and \`Price\` of all \`Science\` books costing less than \`25\`, ordered by \`Price\` ascending.`,
    conciseAnswer:
      qIndex % 2 === 0
        ? `Loop \`Count <- 1 TO 30\`, increment \`PassCount\` when \`Score[Count] >= ${threshold}\``
        : `SELECT Title, Price FROM BOOKS WHERE Genre = "Science" AND Price < 25 ORDER BY Price ASC;`,
    stepByStepWorking:
      qIndex % 2 === 0
        ? [
            `\`PassCount <- 0\``,
            `\`FOR Index <- 1 TO 30 : IF Score[Index] >= ${threshold} THEN PassCount <- PassCount + 1 : ENDIF : NEXT Index\``,
            `\`OUTPUT "Students passing: ", PassCount\``,
          ]
        : [
            `\`SELECT Title, Price FROM BOOKS WHERE Genre = "Science" AND Price < 25 ORDER BY Price ASC;\``,
          ],
  });
}

function buildCommerceAccountingEconQuestions(
  qIndex: number,
  ctx: Parameters<QuestionTemplateFactory['build']>[0]
): CambridgeQuestion {
  const { idPrefix, paperCode, subject, rng, topic } = ctx;

  if (subject === 'Accounting') {
    const cost = rng.nextInt(15, 40) * 1000;
    const rate = rng.pick([10, 20, 25] as const);
    const yr1 = (cost * rate) / 100;
    const yr2 = ((cost - yr1) * rate) / 100;
    const nbv2 = cost - yr1 - yr2;
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Depreciation, Ratios & Financial Statements',
      commandWord: 'Calculate',
      marks: 6,
      prompt: `A delivery van is bought for $\\$${cost.toLocaleString()}$. Depreciation is charged at $${rate}\\%$ per annum using the **reducing balance method**.\n(a) Calculate depreciation for Year 1 and Year 2.\n(b) State the Net Book Value (NBV) at the end of Year 2.\n(c) Name the accounting principle applied when charging depreciation.`,
      conciseAnswer: `(a) Yr 1: $\\$${yr1.toLocaleString()}$, Yr 2: $\\$${yr2.toLocaleString()}$ | (b) NBV: $\\$${nbv2.toLocaleString()}$ | (c) Matching (Accruals) & Prudence`,
      stepByStepWorking: [
        `(a) Year 1: $${rate}\\% \\times ${cost} = \\$${yr1.toLocaleString()}$. NBV end Yr 1 $= \\$${(cost - yr1).toLocaleString()}$. Year 2: $${rate}\\% \\times ${cost - yr1} = \\$${yr2.toLocaleString()}$.`,
        `(b) End Year 2 NBV $= ${cost} - ${yr1} - ${yr2} = \\$${nbv2.toLocaleString()}$.`,
        `(c) Matching (accruals) spreads asset cost over years of revenue generation, alongside Prudence.`,
      ],
    });
  }

  if (subject === 'Business Studies' || subject === 'Commerce') {
    const fixed = rng.nextInt(12, 30) * 1000;
    const price = rng.pick([25, 30, 40] as const);
    const vc = rng.pick([10, 15, 20] as const);
    const contrib = price - vc;
    const bep = Math.ceil(fixed / contrib);
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || (subject === 'Commerce' ? 'Retail, Insurance & Break-Even' : 'Break-Even & Financial Operations'),
      commandWord: 'Calculate',
      marks: 6,
      prompt:
        subject === 'Commerce' && qIndex % 2 === 1
          ? `Explain two differences between a **public limited company (plc)** and a **sole trader**, highlighting liability and raising capital.`
          : `A manufacturing business has fixed costs of $\\$${fixed.toLocaleString()}$ per month, selling price $\\$${price}$ per unit, and variable cost $\\$${vc}$ per unit.\n(a) Calculate the break-even level of output.\n(b) Calculate the profit if $2000$ units are sold.`,
      conciseAnswer:
        subject === 'Commerce' && qIndex % 2 === 1
          ? `plc has limited liability & public share capital; sole trader has unlimited liability & owner equity`
          : `(a) ${bep} units | (b) $\\$${(2000 * contrib - fixed).toLocaleString()}$`,
      stepByStepWorking:
        subject === 'Commerce' && qIndex % 2 === 1
          ? [
              `Liability: plc shareholders risk only invested capital; sole trader faces unlimited personal liability.`,
              `Capital: plc can issue shares on a stock exchange whereas sole traders rely on savings and bank loans.`,
            ]
          : [
              `(a) Contribution per unit $= ${price} - ${vc} = \\$${contrib}$. Break-even $= \\frac{${fixed}}{${contrib}} = ${bep}\\text{ units}$.`,
              `(b) Total contribution $= 2000 \\times ${contrib} = \\$${(2000 * contrib).toLocaleString()}$; Profit $= ${(2000 * contrib).toLocaleString()} - ${fixed.toLocaleString()} = \\$${(2000 * contrib - fixed).toLocaleString()}$.`,
            ],
    });
  }

  // Economics
  const pctP = rng.pick([10, 20, 25] as const);
  const pctQ = rng.pick([5, 15, 30] as const);
  const ped = -(pctQ / pctP);
  const elasticLabel = Math.abs(ped) > 1 ? 'price elastic' : Math.abs(ped) < 1 ? 'price inelastic' : 'unitary elastic';
  return makeQuestion({
    idPrefix,
    qIndex,
    paperCode,
    topic: topic || 'Price Elasticity of Demand & Policy',
    commandWord: 'Calculate',
    marks: 6,
    prompt: `When the price of a good rises by $${pctP}\\%$, quantity demanded falls by $${pctQ}\\%$.\n(a) Calculate the Price Elasticity of Demand (PED) and classify whether demand is elastic or inelastic.\n(b) Explain what happens to total revenue when price rises.`,
    conciseAnswer: `(a) $\\text{PED} = ${ped.toFixed(2)}$ (${elasticLabel}) | (b) Total revenue ${Math.abs(ped) > 1 ? 'decreases' : Math.abs(ped) < 1 ? 'increases' : 'remains constant'}`,
    stepByStepWorking: [
      `(a) $\\text{PED} = \\frac{\\%\\Delta Q_d}{\\%\\Delta P} = \\frac{-${pctQ}\\%}{+${pctP}\\%} = ${ped.toFixed(2)}$ ($|\\text{PED}| ${Math.abs(ped) > 1 ? '> 1$' : '< 1$'}, so ${elasticLabel}).`,
      `(b) Because demand is ${elasticLabel}, raising price causes total revenue to ${Math.abs(ped) > 1 ? 'fall' : Math.abs(ped) < 1 ? 'rise' : 'stay unchanged'}.`,
    ],
  });
}

function buildHumanitiesAndLanguageQuestion(
  qIndex: number,
  ctx: Parameters<QuestionTemplateFactory['build']>[0]
): CambridgeQuestion {
  const { idPrefix, paperCode, subject, topic, rng } = ctx;

  if (subject === 'Pakistan Studies') {
    const prompts = [
      {
        t: 'Pakistan Movement (1905–1947)',
        p: '(a) Describe what happened at the Simla Deputation of 1906. [4]\n(b) Explain why the Congress Rule of 1937–1939 was resented by many Indian Muslims. [7]',
        c: '(a) Muslim delegation led by Aga Khan secured separate electorates | (b) Bande Mataram, Wardha Scheme, Vidya Mandir & attacks on Muslim rights',
        w: ['(a) 35 Muslim leaders led by Sir Aga Khan met Lord Minto in Oct 1906 demanding separate electorates and weightage.', '(b) Resentment stemmed from mandatory singing of Bande Mataram, the Wardha educational scheme, exclusion from ministries, and anti-Muslim riots.'],
      },
      {
        t: 'Decline of the Mughals & Religious Reformers',
        p: 'Why did Shah Waliullah believe it was important to translate the Holy Quran into Persian and revive Islamic teachings in the 18th century? [7]',
        c: 'To counter Mughal decline, sectarian division & help Muslims understand Quran directly',
        w: ['Persian was the scholarly court language of Indian Muslims; translating the Quran removed reliance on distorted interpretations.', 'He also urged Sunni-Shia unity and economic fairness to strengthen declining Mughal rule.'],
      },
      {
        t: 'Topography, Climate & Water Resources of Pakistan',
        p: '(a) Explain how the **karez** irrigation system works in Balochistan and why many karezes are drying up today. [6]\n(b) State two advantages of building large dams on the Indus River system. [4]',
        c: '(a) Underground sloped tunnels prevent evaporation; falling water tables from tubewells dry them | (b) Hydroelectricity & flood control',
        w: ['(a) Karez channels carry mountain groundwater underground to reduce intense surface evaporation; modern diesel/electric tubewells have lowered the water table.', '(b) Dams generate clean HEP, regulate monsoon floods, and store water for Rabi irrigation.'],
      },
    ];
    const item = prompts[qIndex % prompts.length];
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || item.t,
      commandWord: 'Explain',
      marks: 10,
      prompt: item.p,
      conciseAnswer: item.c,
      stepByStepWorking: item.w,
    });
  }

  if (subject === 'Islamiyat') {
    const prompts = [
      {
        t: 'Life & Importance of Prophet Muhammad (PBUH)',
        p: '(a) Give an account of the Prophet’s (PBUH) migration (Hijrah) from Makka to Madina. [10]\n(b) Explain why the Hijrah is considered a turning point in Islamic history. [4]',
        c: '(a) Pledge of Aqabah, Cave Thawr, Suraqah, arrival at Quba | (b) Marked start of Islamic calendar & sovereign Madinan state',
        w: ['(a) Detail Quraysh assassination plot, Hazrat Ali (RA) sleeping in bed, Cave Thawr with Hazrat Abu Bakr (RA), Quba mosque, and welcome in Madina.', '(b) Muslims moved from persecution to establishing an Islamic community/state, prompting Hazrat Umar (RA) to start the Hijri calendar from it.'],
      },
      {
        t: 'History & Compilation of the Holy Quran',
        p: '(a) Describe how the Holy Quran was compiled into a single book form under Hazrat Abu Bakr (RA) and standardised under Hazrat Uthman (RA). [10]\n(b) Why is preserving one standard text important for Muslims worldwide today? [4]',
        c: '(a) Battle of Yamama -> Zayd ibn Thabit commission; Uthmanic standard in Quraysh dialect | (b) Guarantees unity in recitation and law',
        w: ['(a) After 70 huffaz were martyred at Yamama, Hazrat Umar (RA) advised Hazrat Abu Bakr (RA) to assign Zayd ibn Thabit (RA) to collect verified verses; later Hazrat Uthman (RA) standardised copies across provinces.', '(b) Prevents textual divergence across non-Arab lands and preserves the exact revelation for prayer and Shariah.'],
      },
    ];
    const item = prompts[qIndex % prompts.length];
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || item.t,
      commandWord: 'Describe',
      marks: 14,
      prompt: item.p,
      conciseAnswer: item.c,
      stepByStepWorking: item.w,
    });
  }

  if (subject === 'Urdu' || subject === 'Urdu (First Language)') {
    const prompts = [
      {
        p: 'Translate into natural, accurate Urdu:\n*"Hard work and honesty always open doors to success. Students who manage their time wisely build confidence before their final examinations."*',
        c: 'محنت اور ایمانداری ہمیشہ کامیابی کے دروازے کھولتی ہیں۔ جو طلبہ اپنا وقت سمجھداری سے استعمال کرتے ہیں وہ امتحانات سے پہلے اعتماد حاصل کر لیتے ہیں۔',
        w: ['Clause 1: محنت اور ایمانداری ہمیشہ کامیابی کے دروازے کھولتی ہیں۔', 'Clause 2: جو طلبہ اپنا وقت سمجھداری سے ترتیب دیتے ہیں، وہ حتمی امتحانات سے قبل خود اعتمادی حاصل کر لیتے ہیں۔'],
      },
      {
        p: 'Write a structured Urdu paragraph (120–150 words) discussing **the value of reading books in the age of smartphones**, using at least two idioms (محاورات).',
        c: 'Structured formal Urdu paragraph contrasting quick mobile scrolling with deep critical reading using idioms',
        w: ['Opening: کتب بینی علم و شعور کا اصل سرچشمہ ہے۔', 'Body: اسمارٹ فون کی چکاچوند میں کتاب انسان کی بہترین دوست ثابت ہوتی ہے۔', 'Conclusion: وقت کی نزاکت کو سمجھتے ہوئے مطالعے کی عادت اپنانا ضروری ہے۔'],
      },
    ];
    const item = prompts[qIndex % prompts.length];
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Urdu Composition & Translation',
      commandWord: 'Write',
      marks: 10,
      prompt: item.p,
      conciseAnswer: item.c,
      stepByStepWorking: item.w,
    });
  }

  // Remaining Humanities, Languages, Applied Sciences (Geography, History, Sociology, Global Perspectives, Literature, English, ESL, Env Mgmt, Food & Nutrition, Travel & Tourism, Design & Tech, Agriculture, Marine Science, Combined Science, ICT, Statistics)
  if (subject === 'Statistics') {
    const shift = rng.nextInt(5, 12);
    const mult = rng.pick([2, 3] as const);
    const meanX = rng.nextInt(20, 45);
    const sdX = rng.nextInt(4, 9);
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Linear Scaling of Mean & Standard Deviation',
      commandWord: 'Calculate',
      marks: 5,
      prompt: `A dataset $x$ has mean $\\bar{x} = ${meanX}$ and standard deviation $s_x = ${sdX}$. Every value is transformed by $y = ${mult}x - ${shift}$. Calculate the mean $\\bar{y}$ and standard deviation $s_y$ of the transformed data.`,
      conciseAnswer: `$\\bar{y} = ${mult * meanX - shift}, \\; s_y = ${mult * sdX}$`,
      stepByStepWorking: [
        `Mean scales and shifts: $\\bar{y} = ${mult}(${meanX}) - ${shift} = ${mult * meanX - shift}$.`,
        `Standard deviation only scales by magnitude: $s_y = ${mult} \\times ${sdX} = ${mult * sdX}$.`,
      ],
    });
  }

  if (subject === 'ICT') {
    return makeQuestion({
      idPrefix,
      qIndex,
      paperCode,
      topic: topic || 'Spreadsheets, Databases & Network Security',
      commandWord: 'Explain',
      marks: 6,
      prompt:
        qIndex % 2 === 0
          ? `Explain why an organisation uses **two-factor authentication (2FA)** and **SSL/TLS encryption** on its customer portal.`
          : `Write an Excel formula in cell \`D5\` to look up the product price of item \`A5\` from table \`$G$2:$H$20\` (exact match), and explain why absolute referencing \`$\` is needed when copying down.`,
      conciseAnswer:
        qIndex % 2 === 0
          ? `2FA adds a second possession/biometric proof; SSL encrypts data in transit`
          : `=VLOOKUP(A5, $G$2:$H$20, 2, FALSE); $ locks lookup range during autofill`,
      stepByStepWorking:
        qIndex % 2 === 0
          ? [
              `2FA prevents breach even if a password leaks, requiring a one-time token or biometric check.`,
              `SSL/TLS encrypts packets between browser and server so intercepted traffic cannot be read.`,
            ]
          : [
              `Formula: \`=VLOOKUP(A5, $G$2:$H$20, 2, FALSE)\`.`,
              `Absolute \`$\` signs stop the table array \`G2:H20\` from shifting downward when copied to rows 6, 7, etc.`,
            ],
    });
  }

  if (subject === 'Combined Science') {
    return qIndex % 2 === 0 ? buildPhysicsQuestions(qIndex, ctx) : buildChemistryQuestions(qIndex, ctx);
  }

  // Tailored academic Cambridge prompt for the specific subject & topic
  return makeQuestion({
    idPrefix,
    qIndex,
    paperCode,
    topic,
    commandWord: rng.pick(['Explain', 'Analyse', 'Evaluate', 'Describe'] as const),
    marks: 8,
    prompt: `Cambridge ${ctx.qualification} ${subject} (${ctx.syllabusCode} · ${paperCode}):\n**Topic Focus — ${topic}**\n(a) Define two core concepts or principles tested under *${topic}*. [4]\n(b) Explain how these principles apply in an examination scenario or case study, noting one common mistake candidates should avoid. [4]`,
    subparts: [
      { label: '(a)', text: `Define two core principles from ${topic}.`, marks: 4 },
      { label: '(b)', text: 'Apply to a Cambridge scenario & highlight exam technique.', marks: 4 },
    ],
    conciseAnswer: `Accurate syllabus definitions for ${topic} paired with applied cause-effect reasoning and exact CAIE terminology`,
    stepByStepWorking: [
      `(a) State crisp, syllabus-aligned definitions with exact keywords required by ${subject} (${ctx.syllabusCode}) mark schemes.`,
      `(b) Develop clear cause-and-effect chains linked directly to the question context, avoiding vague generalisations.`,
    ],
  });
}

export function buildSubjectQuestionsForPaper(params: {
  idPrefix: string;
  paperCode: string;
  subject: string;
  syllabusCode: string;
  qualification: 'O Level' | 'IGCSE';
  paperNumber: string;
  topicsCovered: string[];
  questionCount: number;
}): CambridgeQuestion[] {
  const rng = createSeededRng(`${params.paperCode}::${params.subject}`);
  const kind = detectComponentKind(params.subject, params.paperNumber);
  const questions: CambridgeQuestion[] = [];

  for (let i = 0; i < params.questionCount; i++) {
    const topic =
      params.topicsCovered[i % Math.max(1, params.topicsCovered.length)] ||
      `${params.subject} Syllabus Core`;

    const ctx = {
      idPrefix: params.idPrefix,
      qIndex: i,
      paperCode: params.paperCode,
      subject: params.subject,
      syllabusCode: params.syllabusCode,
      qualification: params.qualification,
      paperNumber: params.paperNumber,
      topic,
      kind,
      rng,
    };

    let q: CambridgeQuestion;
    if (params.subject === 'Mathematics') {
      q = buildMathematicsQuestions(i, ctx);
    } else if (params.subject === 'Additional Mathematics') {
      q = buildAddMathQuestions(i, ctx);
    } else if (params.subject === 'Physics') {
      q = buildPhysicsQuestions(i, ctx);
    } else if (params.subject === 'Chemistry') {
      q = buildChemistryQuestions(i, ctx);
    } else if (params.subject === 'Biology') {
      q = buildBiologyQuestions(i, ctx);
    } else if (params.subject === 'Computer Science') {
      q = buildCSQuestions(i, ctx);
    } else if (
      params.subject === 'Economics' ||
      params.subject === 'Business Studies' ||
      params.subject === 'Accounting' ||
      params.subject === 'Commerce'
    ) {
      q = buildCommerceAccountingEconQuestions(i, ctx);
    } else {
      q = buildHumanitiesAndLanguageQuestion(i, ctx);
    }

    questions.push(q);
  }

  return questions;
}
