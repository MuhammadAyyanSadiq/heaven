export type BuddyMood = 'teasing' | 'laughing' | 'cheering' | 'tutor';
export type BuddyLanguageMode = 'mix' | 'roman_urdu' | 'english';

export interface BuddyQuipItem {
  id: string;
  mood: BuddyMood;
  romanUrdu: string;
  english: string;
  mix: string;
  subject?: string;
}

export const RUSHED_OR_LOW_MARK_QUIPS: BuddyQuipItem[] = [
  {
    id: 'low-sihana',
    mood: 'teasing',
    romanUrdu: 'Zyada sihana na ban putar! Method steps bhi likho, CAIE sirf answer pe M1 nahi deta.',
    english: 'Easy there, speedrunner! Write your method steps — Cambridge does not award M1 on guesswork.',
    mix: 'Zyada sihana na ban putar! Show your method steps properly, CAIE M1/A1 aise muft mein nahi milta.',
  },
  {
    id: 'low-jaldi',
    mood: 'teasing',
    romanUrdu: 'Itni jaldi mein solve karoge toh examiner bolega: "Beta aglay May/June mein milte hain!"',
    english: 'Finish that fast and the examiner will politely invite you back for next May/June!',
    mix: 'Itni jaldi kya thi boss? Slow down and read the command word, warna next session mein milna parega!',
  },
  {
    id: 'low-zero',
    mood: 'laughing',
    romanUrdu: 'Zero marks?! Putar calculator on kar lo, akelay dimaag pe itna overload na dalo.',
    english: 'Zero marks on the board! Warm up with the formula sheet before tackling the big guns.',
    mix: '0 marks?! Putar calculator aur formula dono on kar lo — akele vibes se paper pass nahi hota.',
  },
  {
    id: 'low-two-marks',
    mood: 'teasing',
    romanUrdu: 'Sirf 2 marks le ke hero ban rahe ho? Units, rounding aur formula check karo pehle!',
    english: 'Scoring 2 marks and calling it a day? Check your units, substitutions, and 3 sig figs!',
    mix: '2 marks le ke relax ho gaye? Check units & working steps putar — baqi marks table pe chhor aaye!',
  },
  {
    id: 'low-shortcut',
    mood: 'teasing',
    romanUrdu: 'Shortcut maarte hue pakray gaye! Mental maths paper mein nahi chalta, har step likho.',
    english: 'Caught taking a shortcut! Mental maths earns zero credit unless you write the intermediate line.',
    mix: 'Shortcut pakra gaya! "Sir mentally solve kiya tha" Cambridge mein nahi chalta — write the full working!',
  },
  {
    id: 'low-four-marks',
    mood: 'laughing',
    romanUrdu: '4 marks tak pohanch ke gari ruk gayi? Marking scheme dekho, ek keyword miss kar diya hai.',
    english: 'Stopped at 4 marks? Peek at the official mark scheme — one key examiner phrase will unlock the rest.',
    mix: '4 marks pe brake lag gayi? Ek keyword miss hua hai — official mark scheme check karo!',
  },
];

export const MEDIUM_SCORE_QUIPS: BuddyQuipItem[] = [
  {
    id: 'med-close',
    mood: 'tutor',
    romanUrdu: 'Acha try tha putar! Thori si official marking scheme ki wording pakro toh full marks pakkay.',
    english: 'Solid attempt! Tighten up the exact mark-scheme terminology and those full marks are yours.',
    mix: 'Acha effort tha putar! Bas official mark-scheme wording add karo, phir full marks pakkay.',
  },
  {
    id: 'med-command',
    mood: 'tutor',
    romanUrdu: 'Kafi kareeb ho boss! "Explain" aur "State" mein farq hota hai — reason lazmi likho.',
    english: 'Very close! Watch the command word — "Explain" always demands the scientific or mathematical "why".',
    mix: 'Bohat kareeb ho boss! Command word dekho — "Explain" mein reason likhna zaroori hota hai.',
  },
];

export const HIGH_SCORE_QUIPS: BuddyQuipItem[] = [
  {
    id: 'high-a-star',
    mood: 'cheering',
    romanUrdu: 'Wah shehzaday! Bilkul official marking scheme wali level hai — A* toh ab door nahi!',
    english: 'Absolute class! That is genuine A* distinction working straight out of the examiner report.',
    mix: 'Wah shehzaday! Bilkul official mark-scheme wali level hai — A* pakka lag raha hai!',
  },
  {
    id: 'high-consistent',
    mood: 'cheering',
    romanUrdu: 'Shabash putar! Sir Sarang is proud — ab yahi focus aglay sawal mein bhi rakho.',
    english: 'Brilliant precision! Keep this exact discipline going across Paper 2 and Paper 4.',
    mix: 'Shabash putar! Sir Sarang is proud — ab yahi consistency pooray paper mein rakhna!',
  },
];

export const GENERAL_JOKES_AND_O_LEVEL_TIPS: BuddyQuipItem[] = [
  {
    id: 'tip-reels',
    mood: 'laughing',
    romanUrdu: 'Reels scroll karne se A* nahi aata putar — past paper kholo aur solve karo!',
    english: 'Slay the past paper, not the reels — your future A* self will thank you.',
    mix: 'Reels band karo putar, past paper kholo — May/June intezar nahi karega!',
  },
  {
    id: 'tip-3sf',
    mood: 'tutor',
    romanUrdu: 'O Level yaad dehani: Non-exact answers hamesha 3 significant figures pe round karo!',
    english: 'Cambridge Golden Rule: Always round non-exact numerical answers to 3 significant figures (1 d.p. for angles).',
    mix: 'O Level Golden Rule: Non-exact answers hamesha 3 significant figures pe do, angles 1 decimal place pe!',
  },
  {
    id: 'joke-exam-hall',
    mood: 'laughing',
    romanUrdu: 'Student raat ko: "Syllabus toh easy hai." Exam hall mein: "Yeh kaunsi chapter ka sawal hai?!"',
    english: 'Students at 2 AM: "I know this whole syllabus." In the exam hall: "Which subject is Question 7 from?"',
    mix: 'Ghar pe: "Syllabus easy hai." Exam hall mein: "Yeh Question 7 kis book se aa gaya?!"',
  },
  {
    id: 'joke-calculator',
    mood: 'laughing',
    romanUrdu: 'Maths Paper 1 mein calculator dhoondne walon ke liye Sir Sarang ki special dua hoti hai!',
    english: 'Nothing builds character quite like reaching for your calculator during Maths Paper 1 (Non-Calculator).',
    mix: 'Maths Paper 1 mein pocket se calculator nikalne ki aadat chhor do putar — mental tables tez karo!',
  },
  {
    id: 'tip-sheet-mode',
    mood: 'tutor',
    romanUrdu: 'Pro tip: Poora paper ek sath likhna ho toh "Full Paper Sheet" button daba ke real exam feel lo.',
    english: 'Study tip: Switch to Full Paper Sheet mode anytime to write all answers continuously like a real exam booklet.',
    mix: 'Heaven Pro Tip: Real exam feel chahiye toh "Full Paper Sheet" on karo aur saaray answers ek sheet pe likho!',
  },
];

export const SUBJECT_SPECIFIC_QUIPS: Record<string, BuddyQuipItem[]> = {
  Mathematics: [
    {
      id: 'math-reasons',
      mood: 'teasing',
      romanUrdu: 'Geometry mein angle andaazay se mat likho, yeh rishta nahi hai — proper theorem reason likho!',
      english: 'Do not guess circle angles by intuition — state "angle at centre is twice angle at circumference"!',
      mix: 'Circle theorems mein angle andaazay se mat likho — theorem ka naam likho warna mark gaya!',
    },
    {
      id: 'math-p1',
      mood: 'tutor',
      romanUrdu: '4024 / 0580 Paper 1: Fractions aur standard form ke steps neat likho, rough work side pe rakho.',
      english: 'Mathematics tip: Keep standard form powers tidy and show clear cross-multiplication.',
      mix: 'Maths 4024 tip: Factorisation aur inequalities mein sign check karo — ek minus poora graph ulta kar deta hai.',
    },
  ],
  'Additional Mathematics': [
    {
      id: 'addmath-rad',
      mood: 'tutor',
      romanUrdu: 'Add Maths 4037: Calculus mein trigonometric sawal aaye toh calculator RADIANS pe rakho putar!',
      english: 'Additional Maths warning: Switch your calculator to RADIANS whenever differentiating or integrating trig!',
      mix: 'Add Maths 4037 warning: Trig calculus mein calculator DEGREES pe chhora toh poora answer farigh!',
    },
  ],
  Physics: [
    {
      id: 'phy-atp',
      mood: 'teasing',
      romanUrdu: 'Physics ATP mein "human error" likha toh examiner seedha zero dega — parallax ya zero error likho!',
      english: 'Physics ATP trap: Never write "human error" — specify "parallax error reading the meniscus" or "zero error".',
      mix: 'Physics ATP trap: Kabhi "human error" mat likhna putar — "parallax error" ya "zero error" likho!',
    },
    {
      id: 'phy-units',
      mood: 'tutor',
      romanUrdu: 'Physics 5054: Formula likhne ka 1 mark alag hota hai — P = IV, V = IR hamesha pehli line mein likho.',
      english: 'Physics tip: Always state the base formula first ($V = IR$, $F = ma$) before substituting values.',
      mix: 'Physics 5054: Pehli line mein formula likho, phir SI units convert karo — method marks safe rahenge!',
    },
  ],
  Chemistry: [
    {
      id: 'chem-moles',
      mood: 'tutor',
      romanUrdu: 'Chemistry mole ratio galat hua toh poora titration doob gaya — equation pehle balance karo!',
      english: 'Chemistry rule: Balance the symbol equation first and convert $\\text{cm}^3$ to $\\text{dm}^3$ ($\\div 1000$).',
      mix: 'Chemistry 5070 rule: Volume $\\text{cm}^3$ se $\\text{dm}^3$ mein divide by 1000 karna mat bhoolna!',
    },
    {
      id: 'chem-precipitate',
      mood: 'laughing',
      romanUrdu: 'Har cheez "white precipitate" nahi hoti putar — Copper(II) ka light blue aur Iron(II) ka green yaad rakho!',
      english: 'Cation tests: Not everything is a white precipitate — revise $\\text{Cu}^{2+}$ light blue and $\\text{Fe}^{2+}$ green!',
      mix: 'Chemistry joke: Har test mein "white precipitate" mat likh dena — cation colours revise kar lo!',
    },
  ],
  Biology: [
    {
      id: 'bio-enzyme',
      mood: 'teasing',
      romanUrdu: 'Biology mein likha "enzymes are killed" toh examiner ka dil toot jayega — "DENATURED" likho!',
      english: 'Biology non-negotiable: Enzymes are biological catalysts, NEVER alive — they "denature", never "die"!',
      mix: 'Biology rule: Enzymes "kill" nahi hotay putar, active site change hoti hai — "DENATURED" likho!',
    },
  ],
  Urdu: [
    {
      id: 'urdu-muhawra',
      mood: 'tutor',
      romanUrdu: 'Urdu 3248 tip: Mazmoon mein kam az kam 2–3 ache muhawray aur saaf jumlay likho, examiner khush hoga!',
      english: 'Urdu 3248 tip: Weave 2–3 natural idioms cleanly into your essay and check paragraph structure.',
      mix: 'Urdu 3248 tip: Saaf handwriting aur 2–3 strong muhawray aap ka grade B se A* le jate hain!',
    },
  ],
  'Pakistan Studies': [
    {
      id: 'pst-eval',
      mood: 'tutor',
      romanUrdu: 'Pak Studies 2059: 14-mark sawal mein sirf kahani mat sunao — "To what extent" mein judgment zaroor likho!',
      english: 'Pak Studies 2059: For 14-mark answers, balance factors on both sides and finish with a clear evaluation.',
      mix: 'Pak Studies 2059: Sirf dates aur story nahi — 14-mark mein "Level 5 Evaluation" likhna laazmi hai!',
    },
  ],
  Islamiyat: [
    {
      id: 'isl-refs',
      mood: 'tutor',
      romanUrdu: 'Islamiyat 2058: Har major point ke sath Qur’an ya Hadith ka sahi reference do — evaluation points separate likho.',
      english: 'Islamiyat 2058: Back every key point with authentic Qur’an/Hadith references and distinct AO2 evaluation.',
      mix: 'Islamiyat 2058: AO1 facts ke sath AO2 significance aur Qur’an/Hadith reference do — A* pakka!',
    },
  ],
  Economics: [
    {
      id: 'econ-diag',
      mood: 'tutor',
      romanUrdu: 'Economics 2281: Demand/Supply diagram mein axes (Price, Quantity) aur arrow shift label karna mat bhoolo!',
      english: 'Economics 2281: Never leave a diagram unlabeled — price, quantity, equilibrium, and shift arrows win marks.',
      mix: 'Economics 2281: Diagram banaya aur $P, Q$ label nahi kiya toh adhay marks kat jayenge!',
    },
  ],
  Accounting: [
    {
      id: 'acc-balance',
      mood: 'laughing',
      romanUrdu: 'Accounting 7707: Balance Sheet match ho jaye toh woh sukoon kisi aur subject mein nahi milta!',
      english: 'Accounting 7707: Show every workings bracket clearly — even if one figure slips, own-figure marks save you!',
      mix: 'Accounting 7707: Working brackets saaf rakho — Balance Sheet match na bhi ho toh "OF" marks bacha lete hain!',
    },
  ],
  'Business Studies': [
    {
      id: 'bus-context',
      mood: 'tutor',
      romanUrdu: 'Business 7115: Case study ke business ka naam aur numbers apne answer mein zaroor use karo (Application marks)!',
      english: 'Business 7115: Generic textbook answers cap you at knowledge — always apply directly to the case-study company!',
      mix: 'Business 7115: Har paragraph mein case study ki company ka zikr karo warna Application marks nahi milenge!',
    },
  ],
};

export type SpecialOccasionType =
  | 'signin'
  | 'milestone'
  | 'night_owl'
  | 'dark_mode'
  | 'upload_success'
  | 'timed_finish'
  | 'answer_key_first';

export function buildSpecialOccasionQuip(
  occasion: SpecialOccasionType,
  meta?: { count?: number; awarded?: number; total?: number; label?: string }
): { quip: BuddyQuipItem; tag: string } {
  switch (occasion) {
    case 'signin':
      return {
        tag: 'Signing in to Heaven · Welcome',
        quip: {
          id: 'occasion-signin',
          mood: 'cheering',
          romanUrdu:
            'Assalam-o-Alaikum shehzaday! Signing in to Heaven complete — ab mehnat shuru karein, A* humara hai!',
          english:
            'Signing in to Heaven complete! Your study sheet is synced — let us aim straight for A*.',
          mix:
            'Signing in to Heaven complete, putar! Account sync ho gaya — ab reels chhoro aur Cambridge past papers ura do!',
        },
      };

    case 'milestone': {
      const count = meta?.count ?? 5;
      return {
        tag: `Sir Sarang · ${count} Solved!`,
        quip: {
          id: `occasion-milestone-${count}`,
          mood: 'cheering',
          romanUrdu: `MashAllah ${count} sawal solve ho gaye! Isi speed aur focus ke sath chalte raho putar!`,
          english: `${count} Cambridge questions marked! That steady momentum is what separates an A* from a B.`,
          mix: `Wah bhai ${count} sawal complete! Is consistency ko mat todna — examiner report bhi khush hogi!`,
        },
      };
    }

    case 'night_owl':
      return {
        tag: 'Sir Sarang · Night Owl',
        quip: {
          id: 'occasion-night-owl',
          mood: 'tutor',
          romanUrdu:
            'Itni raat ko parhai?! Shabash putar — bas subah exam hall se pehle neend bhi poori kar lena!',
          english:
            'Burning the midnight oil! Respect the late-night hustle — just protect your sleep before exam day.',
          mix: 'Late-night past paper grind?! Legend ho putar — bas chai ke sath neend bhi zaroori hai!',
        },
      };

    case 'dark_mode':
      return {
        tag: 'Sir Sarang · Night Mode',
        quip: {
          id: 'occasion-dark-mode',
          mood: 'laughing',
          romanUrdu:
            'Dark Mode on ho gaya! Ab aankhen bhi safe rahengi aur focus bhi sharp rahega.',
          english:
            'Dark Mode activated! Easier on the eyes while grinding through long Paper 2 and Paper 4 booklets.',
          mix: 'Dark Mode on! Ab lagta hai aaj poora 10-year archive solve karne ka irada hai!',
        },
      };

    case 'upload_success':
      return {
        tag: 'Sir Sarang · Uploaded',
        quip: {
          id: 'occasion-upload',
          mood: 'cheering',
          romanUrdu:
            'Zabardast! Naya authorised paper Heaven archive mein save ho gaya — ab isay workspace mein solve karo!',
          english:
            'Nice addition! Your document is indexed and ready inside the Heaven workspace and Sarang AI.',
          mix: 'Shabash! Paper successfully add ho gaya — ab seedha solver khol ke practice shuru karo!',
        },
      };

    case 'timed_finish': {
      const awarded = meta?.awarded ?? 0;
      const total = meta?.total ?? 0;
      return {
        tag: 'Sir Sarang · Timed Finish',
        quip: {
          id: 'occasion-timed-finish',
          mood: 'cheering',
          romanUrdu: `Clock band, pen neeche! ${awarded}/${total} marks record ho gaye — ab Answer Key se ghaltiyan check karo.`,
          english: `Time called! Recorded ${awarded}/${total} marks under timed conditions — review the Answer Key next.`,
          mix: `Time’s up boss! ${awarded}/${total} marks lock ho gaye — ab har question ka Answer Key check karo!`,
        },
      };
    }

    case 'answer_key_first':
      return {
        tag: 'Sir Sarang · Answer Key',
        quip: {
          id: 'occasion-answer-key',
          mood: 'tutor',
          romanUrdu:
            'Answer Key sirf checking ke liye dekho putar — pehle khud rough register pe try zaroor karna!',
          english:
            'Pro habit: compare your own written working line-by-line against the Answer Key to spot lost M1/A1 marks.',
          mix: 'Answer Key khul gayi! Sirf read mat karna — apni working ke sath ek ek step match karo!',
        },
      };
  }
}

export function formatQuipText(quip: BuddyQuipItem, lang: BuddyLanguageMode): string {
  if (lang === 'roman_urdu') return quip.romanUrdu;
  if (lang === 'english') return quip.english;
  return quip.mix;
}

export function pickRandom<T>(list: T[], excludeText?: string, lang: BuddyLanguageMode = 'mix'): T {
  if (list.length <= 1) return list[0];
  const filtered =
    excludeText && list.length > 1
      ? list.filter((item) => {
          const maybeQuip = item as unknown as BuddyQuipItem;
          if (maybeQuip && typeof maybeQuip === 'object' && 'mix' in maybeQuip) {
            return formatQuipText(maybeQuip, lang) !== excludeText;
          }
          return true;
        })
      : list;
  const pool = filtered.length > 0 ? filtered : list;
  return pool[Math.floor(Math.random() * pool.length)];
}
