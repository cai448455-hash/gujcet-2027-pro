import { Question } from '../../types/exam';

export const DROP_20261217_CHEM: Question[] = [
  // ============================================================================
  // CHAPTER 1: SOLUTIONS (chem-1) — 5 Questions
  // ============================================================================
  {
    id: "D20261217-CHEM-01",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Dissolving $1.28\\text{ g}$ of naphthalene ($\\text{C}_{10}\\text{H}_8$, molar mass $= 128\\text{ g mol}^{-1}$) in $100\\text{ g}$ of benzene increases its boiling point by what value? ($K_b$ for benzene $= 2.53\\text{ K kg mol}^{-1}$)",
    options: ["$2.53\\text{ K}$", "$0.0253\\text{ K}$", "$0.253\\text{ K}$", "$0.506\\text{ K}$"],
    correctIndex: 2,
    explanation:
      "Moles of naphthalene $= \\frac{1.28}{128} = 0.01\\text{ mol}$, so molality $m = \\frac{0.01}{0.100} = 0.10\\text{ mol kg}^{-1}$. Thus $\\Delta T_b = K_b \\cdot m = 2.53 \\times 0.10 = 0.253\\text{ K}$.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-02",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which binary liquid mixture exhibits negative deviation from Raoult's law and forms a maximum-boiling azeotrope?",
    options: [
      "Ethanol + Acetone",
      "Chloroform + Acetone",
      "Ethanol + Water",
      "Carbon disulphide + Acetone",
    ],
    correctIndex: 1,
    explanation:
      "Chloroform forms intermolecular hydrogen bonds with acetone, making A–B interactions stronger than A–A and B–B interactions. This causes negative deviation from Raoult's law and gives a maximum-boiling azeotrope.",
    difficulty: "Moderate",
    topic: "Raoult's Law & Azeotropes",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-03",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$) undergoes dimerization in benzene to the extent of $80\\%$. What is the value of the van't Hoff factor ($i$) for this solution?",
    options: ["$0.20$", "$0.40$", "$1.40$", "$0.60$"],
    correctIndex: 3,
    explanation:
      "For dimerization ($n = 2$), the van't Hoff factor is $i = 1 - \\alpha + \\frac{\\alpha}{2} = 1 - \\frac{\\alpha}{2}$. Substituting $\\alpha = 0.80$ gives $i = 1 - \\frac{0.80}{2} = 0.60$.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-04",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A $0.1\\text{ M}$ aqueous solution of $\\text{BaCl}_2$ is $80\\%$ dissociated at $300\\text{ K}$. What is its osmotic pressure? ($R = 0.082\\text{ L atm K}^{-1}\\text{mol}^{-1}$)",
    options: ["$6.40\\text{ atm}$", "$2.46\\text{ atm}$", "$7.38\\text{ atm}$", "$4.92\\text{ atm}$"],
    correctIndex: 0,
    explanation:
      "For $\\text{BaCl}_2 \\to \\text{Ba}^{2+} + 2\\text{Cl}^-$, $n = 3$, so $i = 1 + (n - 1)\\alpha = 1 + 2(0.80) = 2.6$. Thus $\\pi = iCRT = 2.6 \\times 0.1 \\times 0.082 \\times 300 = 6.396\\text{ atm} \\approx 6.40\\text{ atm}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-05",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What mass of ethylene glycol ($\\text{C}_2\\text{H}_6\\text{O}_2$, molar mass $= 62\\text{ g mol}^{-1}$) must be dissolved in $500\\text{ g}$ of water to lower its freezing point to $-3.72^\\circ\\text{C}$? ($K_f$ for water $= 1.86\\text{ K kg mol}^{-1}$)",
    options: ["$31\\text{ g}$", "$124\\text{ g}$", "$62\\text{ g}$", "$93\\text{ g}$"],
    correctIndex: 2,
    explanation:
      "Using $\\Delta T_f = K_f \\cdot \\frac{w_2}{M_2 \\cdot w_1(\\text{kg})}$, we have $3.72 = 1.86 \\times \\frac{w_2}{62 \\times 0.5}$. Hence $\\frac{w_2}{31} = 2$, giving $w_2 = 62\\text{ g}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Expected",
  },

  // ============================================================================
  // CHAPTER 2: ELECTROCHEMISTRY (chem-2) — 5 Questions
  // ============================================================================
  {
    id: "D20261217-CHEM-06",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "For the galvanic cell $\\text{Zn}(s) \\mid \\text{Zn}^{2+}(0.01\\text{ M}) \\parallel \\text{Cu}^{2+}(1.0\\text{ M}) \\mid \\text{Cu}(s)$ at $298\\text{ K}$, $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$. What is the cell EMF ($E_{\\text{cell}}$)? (Use $\\frac{2.303RT}{F} = 0.059\\text{ V}$)",
    options: ["$1.041\\text{ V}$", "$1.159\\text{ V}$", "$1.1295\\text{ V}$", "$1.0705\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "With $n = 2$, the Nernst equation gives $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.059}{2}\\log\\left(\\frac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]}\\right) = 1.10 - \\frac{0.059}{2}\\log(10^{-2}) = 1.10 + 0.059 = 1.159\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-07",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given $\\Lambda_m^\\circ(\\text{HCl}) = 426$, $\\Lambda_m^\\circ(\\text{NaCl}) = 126$, and $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) = 91\\text{ S cm}^2\\text{ mol}^{-1}$, what is the limiting molar conductivity $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$?",
    options: [
      "$643\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$209\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$517\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$391\\text{ S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl}) = 91 + 426 - 126 = 391\\text{ S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Easy",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-08",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "When a secondary lead storage battery is recharged from an external DC power source, the $\\text{PbSO}_4(s)$ deposited on the anode and cathode during discharge is converted back into:",
    options: [
      "$\\text{Pb}(s)$ and $\\text{PbO}_2(s)$",
      "$\\text{PbO}(s)$ and $\\text{PbSO}_3(s)$",
      "$\\text{Pb(OH)}_2(s)$ and $\\text{H}_2\\text{S}$",
      "$\\text{Pb}_3\\text{O}_4(s)$ and $\\text{SO}_2(g)$",
    ],
    correctIndex: 0,
    explanation:
      "On recharging a lead storage battery, the discharge reaction reverses: $2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(l) \\to \\text{Pb}(s) + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq)$, regenerating metallic lead and lead(IV) oxide.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-09",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Which statement accurately describes the mercury cell used in low-current devices like hearing aids and watches?",
    options: [
      "Its cell potential drops continuously as $\\text{Zn}$ is consumed.",
      "It uses an acidic paste of $\\text{NH}_4\\text{Cl}$ and $\\text{ZnCl}_2$ as the electrolyte.",
      "Its cell potential stays nearly constant at $1.35\\text{ V}$ because the overall reaction involves no ion in solution whose concentration changes.",
      "$\\text{HgO}$ acts as the anode and zinc-mercury amalgam acts as the cathode.",
    ],
    correctIndex: 2,
    explanation:
      "The overall cell reaction is $\\text{Zn(Hg)} + \\text{HgO}(s) \\to \\text{ZnO}(s) + \\text{Hg}(l)$. Because no dissolved ion changes concentration in the overall reaction, the cell potential remains constant at about $1.35\\text{ V}$.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-10",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "In a $\\text{H}_2\\text{–O}_2$ fuel cell operating at standard conditions with $E^\\circ_{\\text{cell}} = 1.23\\text{ V}$, what is the standard Gibbs energy change ($\\Delta_r G^\\circ$) per mole of $\\text{H}_2\\text{O}(l)$ formed? ($1\\text{ F} = 96500\\text{ C mol}^{-1}$)",
    options: [
      "$-474.78\\text{ kJ mol}^{-1}$",
      "$-237.39\\text{ kJ mol}^{-1}$",
      "$-118.70\\text{ kJ mol}^{-1}$",
      "$+237.39\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 1,
    explanation:
      "Formation of $1\\text{ mol}$ of $\\text{H}_2\\text{O}(l)$ from $\\text{H}_2 + \\frac{1}{2}\\text{O}_2 \\to \\text{H}_2\\text{O}(l)$ involves $n = 2$ electrons. Thus $\\Delta_r G^\\circ = -nFE^\\circ = -2 \\times 96500 \\times 1.23 = -237390\\text{ J mol}^{-1} = -237.39\\text{ kJ mol}^{-1}$.",
    difficulty: "Tricky",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027 Expected",
  },

  // ============================================================================
  // CHAPTER 3: CHEMICAL KINETICS (chem-3) — 5 Questions
  // ============================================================================
  {
    id: "D20261217-CHEM-11",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The rate constant of a chemical reaction has units $\\text{L}^2\\text{ mol}^{-2}\\text{ s}^{-1}$. What is the overall order of this reaction?",
    options: ["$3$", "$2$", "$1$", "$0$"],
    correctIndex: 0,
    explanation:
      "For an $n$-th order reaction, the unit of rate constant $k$ is $(\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1} = \\text{L}^{n-1}\\text{ mol}^{1-n}\\text{ s}^{-1}$. Comparing exponents gives $n - 1 = 2$, so $n = 3$.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-12",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A zero-order catalytic decomposition has rate constant $k = 2.5 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$. Starting with an initial reactant concentration of $0.80\\text{ mol L}^{-1}$, what concentration remains after $120\\text{ s}$?",
    options: [
      "$0.30\\text{ mol L}^{-1}$",
      "$0.40\\text{ mol L}^{-1}$",
      "$0.50\\text{ mol L}^{-1}$",
      "$0.20\\text{ mol L}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "For a zero-order reaction, $[R] = [R]_0 - kt = 0.80 - (2.5 \\times 10^{-3} \\times 120) = 0.80 - 0.30 = 0.50\\text{ mol L}^{-1}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-13",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "When the initial concentration of a reactant is doubled, the half-life ($t_{1/2}$) of reaction X doubles, while the half-life of reaction Y remains unchanged. What are the orders of reactions X and Y respectively?",
    options: [
      "First order and zero order",
      "Second order and first order",
      "Zero order and second order",
      "Zero order and first order",
    ],
    correctIndex: 3,
    explanation:
      "Since $t_{1/2} \\propto [R]_0^{1-n}$, for a zero-order reaction ($n = 0$), $t_{1/2} = \\frac{[R]_0}{2k} \\propto [R]_0$ (doubles when $[R]_0$ doubles). For a first-order reaction ($n = 1$), $t_{1/2} = \\frac{0.693}{k}$ is independent of $[R]_0$.",
    difficulty: "Tricky",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-14",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The rate constant of a chemical reaction doubles for every $10^\\circ\\text{C}$ rise in temperature. If the temperature is raised from $20^\\circ\\text{C}$ to $70^\\circ\\text{C}$, by what factor does the reaction rate increase?",
    options: ["$10$", "$32$", "$16$", "$64$"],
    correctIndex: 1,
    explanation:
      "The temperature rises by $70^\\circ\\text{C} - 20^\\circ\\text{C} = 50^\\circ\\text{C}$, which corresponds to $\\frac{50}{10} = 5$ intervals of $10^\\circ\\text{C}$. Thus the rate increases by a factor of $2^5 = 32$.",
    difficulty: "Moderate",
    topic: "Arrhenius Equation",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-15",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The half-life of a first-order reaction is $15\\text{ minutes}$. What percentage of the initial reactant remains unreacted after $45\\text{ minutes}$?",
    options: ["$12.5\\%$", "$87.5\\%$", "$25.0\\%$", "$6.25\\%$"],
    correctIndex: 0,
    explanation:
      "The number of half-lives elapsed is $n = \\frac{45}{15} = 3$. Therefore, the fraction remaining is $\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8} = 12.5\\%$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027 Expected",
  },

  // ============================================================================
  // CHAPTER 4: THE d- AND f- BLOCK ELEMENTS (chem-4) — 5 Questions
  // ============================================================================
  {
    id: "D20261217-CHEM-16",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In acidic medium, green manganate ions ($\\text{MnO}_4^{2-}$) undergo disproportionation according to $3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\longrightarrow x\\,\\text{MnO}_4^- + y\\,\\text{MnO}_2 + 2\\text{H}_2\\text{O}$. What are the stoichiometric coefficients $(x, y)$?",
    options: ["$(1, 2)$", "$(1, 1)$", "$(2, 1)$", "$(3, 1)$"],
    correctIndex: 2,
    explanation:
      "Balancing manganese ($x + y = 3$) and net charge ($3(-2) + 4(+1) = -2 = -x$) gives $x = 2$ and $y = 1$, corresponding to $3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\to 2\\text{MnO}_4^- + \\text{MnO}_2 + 2\\text{H}_2\\text{O}$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-17",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In neutral or faintly alkaline medium, $\\text{KMnO}_4$ oxidizes iodide ($\\text{I}^-$) to iodate ($\\text{IO}_3^-$). How many moles of $\\text{KMnO}_4$ are consumed per mole of $\\text{I}^-$ oxidized?",
    options: ["$1\\text{ mole}$", "$2\\text{ moles}$", "$5\\text{ moles}$", "$6\\text{ moles}$"],
    correctIndex: 1,
    explanation:
      "In neutral/faintly alkaline medium, $\\text{MnO}_4^- \\to \\text{MnO}_2$ ($3e^-$ gain, $n$-factor $= 3$), while $\\text{I}^- \\to \\text{IO}_3^-$ ($6e^-$ loss, $n$-factor $= 6$). By $2\\text{MnO}_4^- + \\text{I}^- + \\text{H}_2\\text{O} \\to 2\\text{MnO}_2 + \\text{IO}_3^- + 2\\text{OH}^-$, $2\\text{ moles}$ of $\\text{KMnO}_4$ are required.",
    difficulty: "Tricky",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-18",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Manganese exhibits its highest oxidation state of $+7$ in the oxide $\\text{Mn}_2\\text{O}_7$, whereas its highest known fluoride is $\\text{MnF}_4$ ($+4$). Oxygen stabilizes higher oxidation states better than fluorine because:",
    options: [
      "Oxygen is more electronegative than fluorine.",
      "Fluorine has a larger atomic radius than oxygen.",
      "Oxygen forms purely ionic bonds in high-valent manganese oxides.",
      "Oxygen can form multiple covalent ($p\\pi\\text{–}d\\pi$) bonds with the metal atom, whereas fluorine forms only single bonds.",
    ],
    correctIndex: 3,
    explanation:
      "Unlike fluorine, which can form only single bonds ($-\\text{F}$), oxygen can form multiple covalent bonds ($=\\text{O}$) with transition metals, enabling higher oxidation states such as $+7$ in $\\text{Mn}_2\\text{O}_7$.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-19",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Why do actinoids display a much wider range of oxidation states (up to $+7$) compared to lanthanoids (predominantly $+3$)?",
    options: [
      "The $5f$, $6d$, and $7s$ subshells in actinoids possess comparable energies",
      "Actinoids have a completely filled $6s^2$ core with negligible shielding",
      "The $4f$ orbitals of lanthanoids extend farther outside the atom than $5f$ orbitals",
      "Actinoids are all non-radioactive solids with smaller atomic radii",
    ],
    correctIndex: 0,
    explanation:
      "In actinoids, the energy gap between the $5f$, $6d$, and $7s$ orbitals is very small, allowing electrons from all three levels to participate in bond formation.",
    difficulty: "Easy",
    topic: "Lanthanoid Contraction",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-20",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Among the $3d$-series transition metals, copper is the only element with a positive standard electrode potential $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$. This is primarily because:",
    options: [
      "Copper has a very low enthalpy of atomisation and zero second ionization enthalpy.",
      "The $\\text{Cu}^{2+}$ ion has a completely filled $3d^{10}$ subshell.",
      "The high energy required to convert $\\text{Cu}(s)$ to $\\text{Cu}^{2+}(g)$ ($\\Delta_a H^\\circ + \\Delta_i H_1 + \\Delta_i H_2$) is not compensated by its hydration enthalpy ($\\Delta_{\\text{hyd}}H^\\circ$).",
      "Copper does not react with oxidizing acids like concentrated $\\text{HNO}_3$.",
    ],
    correctIndex: 2,
    explanation:
      "Copper has a high enthalpy of atomisation and high sum of first and second ionization enthalpies, which is not offset by the hydration enthalpy of $\\text{Cu}^{2+}(aq)$, resulting in a positive $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027 Expected",
  },

  // ============================================================================
  // CHAPTER 5: COORDINATION COMPOUNDS (chem-5) — 5 Questions
  // ============================================================================
  {
    id: "D20261217-CHEM-21",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "When $1\\text{ mole}$ of $[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$ and $1\\text{ mole}$ of $[\\text{Co(NH}_3)_4\\text{Cl}_2]\\text{Cl}$ are treated separately with excess aqueous $\\text{AgNO}_3$, how many moles of $\\text{AgCl}$ precipitate from each respectively?",
    options: [
      "$3\\text{ mol}$ and $2\\text{ mol}$",
      "$2\\text{ mol}$ and $1\\text{ mol}$",
      "$1\\text{ mol}$ and $2\\text{ mol}$",
      "$2\\text{ mol}$ and $0\\text{ mol}$",
    ],
    correctIndex: 1,
    explanation:
      "Only counter-ion chloride ligands outside the coordination sphere ionize in water. $[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$ releases $2\\text{ Cl}^-$ ions ($2\\text{ mol AgCl}$), whereas $[\\text{Co(NH}_3)_4\\text{Cl}_2]\\text{Cl}$ releases $1\\text{ Cl}^-$ ion ($1\\text{ mol AgCl}$).",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-22",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following octahedral complexes does NOT exhibit optical isomerism?",
    options: [
      "$[\\text{Co(en)}_3]^{3+}$",
      "$\\text{cis-}[\\text{Co(en)}_2\\text{Cl}_2]^+$",
      "$\\text{cis-}[\\text{Pt(en)}_2\\text{Cl}_2]^{2+}$",
      "$\\text{trans-}[\\text{Co(en)}_2\\text{Cl}_2]^+$",
    ],
    correctIndex: 3,
    explanation:
      "The $\\text{trans-}[\\text{Co(en)}_2\\text{Cl}_2]^+$ isomer possesses a plane of symmetry and a centre of symmetry, making its mirror image superimposable and therefore optically inactive.",
    difficulty: "Tricky",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-23",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "According to Valence Bond Theory, how do $[\\text{Ni(CN)}_4]^{2-}$ and $[\\text{NiCl}_4]^{2-}$ differ in geometry and magnetic behaviour?",
    options: [
      "$[\\text{Ni(CN)}_4]^{2-}$ is square planar and diamagnetic; $[\\text{NiCl}_4]^{2-}$ is tetrahedral and paramagnetic.",
      "$[\\text{Ni(CN)}_4]^{2-}$ is tetrahedral and paramagnetic; $[\\text{NiCl}_4]^{2-}$ is square planar and diamagnetic.",
      "Both are square planar, but $[\\text{Ni(CN)}_4]^{2-}$ is diamagnetic whereas $[\\text{NiCl}_4]^{2-}$ is paramagnetic.",
      "Both are tetrahedral and paramagnetic with $2$ unpaired electrons each.",
    ],
    correctIndex: 0,
    explanation:
      "In both complexes, $\\text{Ni}^{2+}$ is $3d^8$. Strong-field $\\text{CN}^-$ pairs all $3d$ electrons yielding $dsp^2$ square planar diamagnetic $[\\text{Ni(CN)}_4]^{2-}$, whereas weak-field $\\text{Cl}^-$ leaves $2$ unpaired electrons giving $sp^3$ tetrahedral paramagnetic $[\\text{NiCl}_4]^{2-}$.",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-24",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following $\\text{Co}^{3+}$ octahedral complexes absorbs light of the shortest wavelength?",
    options: [
      "$[\\text{CoCl(NH}_3)_5]^{2+}$",
      "$[\\text{Co(H}_2\\text{O)(NH}_3)_5]^{3+}$",
      "$[\\text{Co(CN)}_6]^{3-}$",
      "$[\\text{Co(NH}_3)_6]^{3+}$",
    ],
    correctIndex: 2,
    explanation:
      "By the spectrochemical series ($\\text{Cl}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{CN}^-$), $\\text{CN}^-$ produces the largest crystal field splitting energy $\\Delta_o$. Since $\\Delta_o = \\frac{hc}{\\lambda}$, $[\\text{Co(CN)}_6]^{3-}$ absorbs the shortest wavelength.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-25",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which pair of coordination compounds represents linkage isomers?",
    options: [
      "$[\\text{Co(NH}_3)_5\\text{SO}_4]\\text{Br}$ and $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$",
      "$[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ and $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$",
      "$[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ and $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$",
      "$[\\text{Co(NH}_3)_6][\\text{Cr(CN)}_6]$ and $[\\text{Cr(NH}_3)_6][\\text{Co(CN)}_6]$",
    ],
    correctIndex: 1,
    explanation:
      "The ambidentate nitrite ligand can coordinate through nitrogen ($-\\text{NO}_2$) or through oxygen ($-\\text{ONO}$), making $[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ and $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$ linkage isomers.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027 Expected",
  },

  // ============================================================================
  // CHAPTER 6: HALOALKANES AND HALOARENES (chem-6) — 5 Questions
  // ============================================================================
  {
    id: "D20261217-CHEM-26",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Heating bromoethane with $\\text{AgF}$ (or $\\text{Hg}_2\\text{F}_2$) to synthesize fluoroethane is known as the:",
    options: [
      "Finkelstein reaction",
      "Wurtz reaction",
      "Sandmeyer reaction",
      "Swarts reaction",
    ],
    correctIndex: 3,
    explanation:
      "The Swarts reaction converts alkyl chlorides or bromides into alkyl fluorides by heating with a metallic fluoride such as $\\text{AgF}$, $\\text{Hg}_2\\text{F}_2$, $\\text{CoF}_2$, or $\\text{SbF}_3$.",
    difficulty: "Easy",
    topic: "SN1 vs SN2 Mechanisms",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-27",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "When chlorobenzene is treated with sodium metal in dry ether to give diphenyl (biphenyl) as the major product, the reaction is called the:",
    options: [
      "Fittig reaction",
      "Wurtz-Fittig reaction",
      "Ullmann reaction",
      "Gattermann reaction",
    ],
    correctIndex: 0,
    explanation:
      "Coupling of two aryl halide molecules with sodium in dry ether to form a diaryl compound (diphenyl) is the Fittig reaction, whereas coupling an aryl halide with an alkyl halide is the Wurtz-Fittig reaction.",
    difficulty: "Easy",
    topic: "Aryl Halide Reactions",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-28",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Arrange the following alkyl bromides in increasing order of reactivity toward an $\\text{S}_\\text{N}1$ reaction: (I) $\\text{CH}_3\\text{Br}$, (II) $(\\text{CH}_3)_3\\text{CBr}$, (III) $\\text{CH}_3\\text{CH}_2\\text{Br}$, (IV) $(\\text{CH}_3)_2\\text{CHBr}$.",
    options: [
      "$\\text{II} < \\text{IV} < \\text{III} < \\text{I}$",
      "$\\text{I} < \\text{IV} < \\text{III} < \\text{II}$",
      "$\\text{I} < \\text{III} < \\text{IV} < \\text{II}$",
      "$\\text{III} < \\text{I} < \\text{IV} < \\text{II}$",
    ],
    correctIndex: 2,
    explanation:
      "$\\text{S}_\\text{N}1$ reactivity depends on carbocation stability ($\\text{CH}_3^+ < 1^\\circ < 2^\\circ < 3^\\circ$), giving the increasing reactivity order $\\text{CH}_3\\text{Br} < \\text{CH}_3\\text{CH}_2\\text{Br} < (\\text{CH}_3)_2\\text{CHBr} < (\\text{CH}_3)_3\\text{CBr}$.",
    difficulty: "Moderate",
    topic: "SN1 vs SN2 Mechanisms",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-29",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Reaction of 1-bromopropane with alcoholic $\\text{KCN}$ gives major product $P$, whereas with alcoholic $\\text{AgCN}$ it gives major product $Q$. Identify $P$ and $Q$ respectively.",
    options: [
      "Propyl isocyanide and butanenitrile",
      "Butanenitrile and propyl isocyanide",
      "Propanenitrile and ethyl isocyanide",
      "Butanenitrile and propanenitrile",
    ],
    correctIndex: 1,
    explanation:
      "Ionic $\\text{KCN}$ attacks predominantly through carbon to form the nitrile (butanenitrile, $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CN}$), while covalent $\\text{AgCN}$ attacks through the nitrogen lone pair to form propyl isocyanide ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NC}$).",
    difficulty: "Tricky",
    topic: "SN1 vs SN2 Mechanisms",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-30",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "What happens when optically active $(-)$-2-bromooctane undergoes hydrolysis with aqueous $\\text{KOH}$ via an $\\text{S}_\\text{N}2$ mechanism?",
    options: [
      "Complete racemization occurs, yielding an optically inactive mixture.",
      "Complete retention of configuration occurs.",
      "Oct-2-ene is formed as the sole product.",
      "Complete inversion of configuration occurs, yielding $(+)$-octan-2-ol.",
    ],
    correctIndex: 3,
    explanation:
      "An $\\text{S}_\\text{N}2$ reaction proceeds via backside attack of $\\text{OH}^-$ in a single concerted step, resulting in $100\\%$ inversion of configuration (Walden inversion) to give $(+)$-octan-2-ol.",
    difficulty: "Moderate",
    topic: "Optical Activity & Chirality",
    source: "Self-Made GUJCET 2027 Expected",
  },

  // ============================================================================
  // CHAPTER 7: ALCOHOLS, PHENOLS AND ETHERS (chem-7) — 5 Questions
  // ============================================================================
  {
    id: "D20261217-CHEM-31",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Which alcohol reacts with Lucas reagent ($\\text{conc. HCl} + \\text{anhydrous ZnCl}_2$) at room temperature to produce immediate turbidity?",
    options: [
      "2-Methylpropan-2-ol",
      "Propan-2-ol",
      "Butan-1-ol",
      "2-Methylpropan-1-ol",
    ],
    correctIndex: 0,
    explanation:
      "Tertiary ($3^\\circ$) alcohols form stable $3^\\circ$ carbocations rapidly with Lucas reagent and produce immediate turbidity at room temperature; 2-methylpropan-2-ol is a $3^\\circ$ alcohol.",
    difficulty: "Easy",
    topic: "Lucas Test & Dehydration",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-32",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Phenol reacts with chloroform ($\\text{CHCl}_3$) in aqueous $\\text{NaOH}$ at $340\\text{ K}$, followed by acidification, to yield which major product?",
    options: [
      "Salicylic acid",
      "Benzoic acid",
      "Salicylaldehyde",
      "$p$-Benzoquinone",
    ],
    correctIndex: 2,
    explanation:
      "This is the Reimer-Tiemann reaction, in which a $-\\text{CHO}$ group is introduced at the ortho position of phenol to yield salicylaldehyde (2-hydroxybenzaldehyde) as the major product.",
    difficulty: "Moderate",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-33",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Arrange the following compounds in increasing order of their $pK_a$ values: (I) $p$-nitrophenol, (II) $p$-cresol, (III) phenol, (IV) $2,4,6$-trinitrophenol.",
    options: [
      "$\\text{II} < \\text{III} < \\text{I} < \\text{IV}$",
      "$\\text{IV} < \\text{I} < \\text{III} < \\text{II}$",
      "$\\text{IV} < \\text{III} < \\text{I} < \\text{II}$",
      "$\\text{I} < \\text{IV} < \\text{III} < \\text{II}$",
    ],
    correctIndex: 1,
    explanation:
      "Stronger acids have lower $pK_a$ values. Electron-withdrawing $-\\text{NO}_2$ groups stabilize the phenoxide ion (increasing acidity), whereas electron-releasing $-\\text{CH}_3$ destabilizes it, so $pK_a$ increases as $\\text{IV} < \\text{I} < \\text{III} < \\text{II}$.",
    difficulty: "Tricky",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-34",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "What is the major organic product formed when sodium methoxide ($\\text{CH}_3\\text{O}^-\\text{Na}^+$) is heated with tert-butyl bromide ($(\\text{CH}_3)_3\\text{CBr}$)?",
    options: [
      "tert-Butyl methyl ether",
      "Di-tert-butyl ether",
      "tert-Butyl alcohol",
      "2-Methylpropene",
    ],
    correctIndex: 3,
    explanation:
      "Because tert-butyl bromide is a $3^\\circ$ halide and $\\text{CH}_3\\text{O}^-$ is a strong base, elimination ($\\text{E2}$) competes completely over $\\text{S}_\\text{N}2$ substitution, yielding the alkene 2-methylpropene as the major product.",
    difficulty: "Tricky",
    topic: "Williamson Ether Synthesis",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-35",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Heating anisole ($\\text{C}_6\\text{H}_5\\text{OCH}_3$) with concentrated $\\text{HI}$ gives:",
    options: [
      "Phenol and $\\text{CH}_3\\text{I}$",
      "Iodobenzene and $\\text{CH}_3\\text{OH}$",
      "Iodobenzene and $\\text{CH}_3\\text{I}$",
      "Phenol and $\\text{CH}_3\\text{OH}$",
    ],
    correctIndex: 0,
    explanation:
      "The $\\text{O–CH}_3$ bond is weaker than the $\\text{C}_{sp^2}\\text{–O}$ bond (which has partial double-bond character due to resonance), so $\\text{I}^-$ attacks the methyl carbon to form phenol and iodomethane ($\\text{CH}_3\\text{I}$).",
    difficulty: "Moderate",
    topic: "Williamson Ether Synthesis",
    source: "Self-Made GUJCET 2027 Expected",
  },

  // ============================================================================
  // CHAPTER 8: ALDEHYDES, KETONES AND CARBOXYLIC ACIDS (chem-8) — 5 Questions
  // ============================================================================
  {
    id: "D20261217-CHEM-36",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Ethanoic acid ($\\text{CH}_3\\text{COOH}$, molar mass $= 60\\text{ g mol}^{-1}$) has a significantly higher boiling point ($391\\text{ K}$) than propan-1-ol ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}$, molar mass $= 60\\text{ g mol}^{-1}$, b.p. $= 370\\text{ K}$) primarily because:",
    options: [
      "Ethanoic acid has a higher molecular dipole moment without any hydrogen bonding.",
      "Propan-1-ol undergoes thermal decomposition before boiling.",
      "Carboxylic acid molecules form stronger, more extensive intermolecular hydrogen bonds and exist largely as cyclic dimers even in the vapour phase.",
      "Ethanoic acid exhibits stronger van der Waals dispersion forces due to its branched carbon chain.",
    ],
    correctIndex: 2,
    explanation:
      "Carboxylic acids associate through two strong intermolecular $\\text{O–H}\\cdots\\text{O}$ hydrogen bonds per pair of molecules to form stable cyclic dimers, requiring greater thermal energy to vaporize than alcohols of comparable molar mass.",
    difficulty: "Moderate",
    topic: "Acidity of Carboxylic Acids",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-37",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Which reagent reduces the carbonyl group ($>\\text{C}=\\text{O}$) of an aldehyde or ketone directly to a $-\\text{CH}_2-$ group under basic conditions (Wolff-Kishner reduction)?",
    options: [
      "$\\text{Zn–Hg}$ and conc. $\\text{HCl}$",
      "$\\text{NH}_2\\text{NH}_2$ followed by $\\text{KOH}$ in ethylene glycol with heating",
      "$\\text{H}_2$ over $\\text{Pd/BaSO}_4$",
      "$\\text{LiAlH}_4$ in dry diethyl ether",
    ],
    correctIndex: 1,
    explanation:
      "The Wolff-Kishner reduction treats a carbonyl compound with hydrazine ($\\text{NH}_2\\text{NH}_2$) followed by heating with $\\text{KOH}$ in a high-boiling solvent like ethylene glycol to form the corresponding alkane.",
    difficulty: "Easy",
    topic: "Nucleophilic Addition & Tollens",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-38",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Which compound gives BOTH a positive Tollens' test and a positive iodoform test?",
    options: ["Methanal", "Propanone", "Benzaldehyde", "Ethanal"],
    correctIndex: 3,
    explanation:
      "Ethanal ($\\text{CH}_3\\text{CHO}$) contains both an aldehydic $-\\text{CHO}$ group (giving a silver mirror with Tollens' reagent) and a $\\text{CH}_3\\text{CO}-$ unit (yielding yellow $\\text{CHI}_3$ with $\\text{I}_2/\\text{NaOH}$).",
    difficulty: "Moderate",
    topic: "Nucleophilic Addition & Tollens",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-39",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Hydrogenation of benzoyl chloride ($\\text{C}_6\\text{H}_5\\text{COCl}$) over palladium supported on barium sulphate ($\\text{Pd/BaSO}_4$) yields:",
    options: ["Benzaldehyde", "Benzyl alcohol", "Benzoic acid", "Toluene"],
    correctIndex: 0,
    explanation:
      "This selective catalytic reduction of an acyl chloride to an aldehyde using $\\text{H}_2$ over poisoned $\\text{Pd/BaSO}_4$ is the Rosenmund reduction, producing benzaldehyde.",
    difficulty: "Easy",
    topic: "Nucleophilic Addition & Tollens",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-40",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Propanoic acid on treatment with chlorine gas in the presence of a catalytic amount of red phosphorus, followed by hydrolysis (Hell-Volhard-Zelinsky reaction), gives:",
    options: [
      "$3$-chloropropanoic acid",
      "Propanoyl chloride",
      "$2$-chloropropanoic acid",
      "$2,3$-dichloropropanoic acid",
    ],
    correctIndex: 2,
    explanation:
      "Carboxylic acids containing an $\\alpha$-hydrogen undergo selective $\\alpha$-halogenation in the HVZ reaction using $\\text{X}_2 / \\text{Red P}$, converting $\\text{CH}_3\\text{CH}_2\\text{COOH}$ into $2$-chloropropanoic acid.",
    difficulty: "Tricky",
    topic: "Aldol & Cannizzaro Reactions",
    source: "Self-Made GUJCET 2027 Expected",
  },

  // ============================================================================
  // CHAPTER 9: AMINES (chem-9) — 5 Questions
  // ============================================================================
  {
    id: "D20261217-CHEM-41",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "What is the correct decreasing order of basic strength of ethyl-substituted amines and ammonia in aqueous solution?",
    options: [
      "$(\\text{C}_2\\text{H}_5)_3\\text{N} > (\\text{C}_2\\text{H}_5)_2\\text{NH} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3$",
      "$(\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3$",
      "$(\\text{C}_2\\text{H}_5)_2\\text{NH} > \\text{C}_2\\text{H}_5\\text{NH}_2 > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{NH}_3$",
      "$\\text{C}_2\\text{H}_5\\text{NH}_2 > (\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{NH}_3$",
    ],
    correctIndex: 1,
    explanation:
      "In aqueous solution, the interplay of $+I$ inductive effect, solvation of the conjugate ammonium ion, and steric hindrance gives the basicity order $(\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3$ ($2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$).",
    difficulty: "Tricky",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-42",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "When propanamide ($\\text{CH}_3\\text{CH}_2\\text{CONH}_2$) is treated with $\\text{Br}_2$ in aqueous or ethanolic $\\text{NaOH}$, the major organic product formed is:",
    options: ["Propan-1-amine", "Propanenitrile", "Methanamine", "Ethanamine"],
    correctIndex: 3,
    explanation:
      "The Hoffmann bromamide degradation converts an amide into a primary amine containing one fewer carbon atom; thus propanamide ($3\\text{ C}$) yields ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$, $2\\text{ C}$).",
    difficulty: "Moderate",
    topic: "Gabriel Phthalimide & Hofmann Bromamide",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-43",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Which of the following amines gives a foul-smelling isocyanide when warmed with chloroform and ethanolic $\\text{KOH}$?",
    options: [
      "Aniline",
      "$N$-Methylaniline",
      "Dimethylamine",
      "Triethylamine",
    ],
    correctIndex: 0,
    explanation:
      "The carbylamine reaction is a characteristic test given exclusively by primary ($1^\\circ$) aliphatic and aromatic amines. Only aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$) is a $1^\\circ$ amine among the choices.",
    difficulty: "Easy",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-44",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "An amine reacts with benzenesulphonyl chloride ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$, Hinsberg's reagent) to give a solid sulphonamide that is insoluble in aqueous $\\text{KOH}$. The amine must be a:",
    options: [
      "Primary aliphatic amine",
      "Primary aromatic amine",
      "Secondary amine",
      "Tertiary amine",
    ],
    correctIndex: 2,
    explanation:
      "A secondary ($2^\\circ$) amine forms an $N,N$-dialkylbenzenesulphonamide having no hydrogen atom attached to nitrogen, so it is not acidic and remains insoluble in aqueous alkali.",
    difficulty: "Moderate",
    topic: "Diazonium Salts & Coupling",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-45",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Benzenediazonium chloride couples with phenol in mildly alkaline medium ($\\text{pH } 9\\text{–}10$) to form an orange dye. What is this dye?",
    options: [
      "$p$-Aminoazobenzene",
      "$p$-Hydroxyazobenzene",
      "Azobenzene",
      "$o$-Nitrophenol",
    ],
    correctIndex: 1,
    explanation:
      "Electrophilic coupling of benzenediazonium chloride at the para position of phenoxide ion in weakly alkaline solution produces $p$-hydroxyazobenzene, an orange azo dye.",
    difficulty: "Moderate",
    topic: "Diazonium Salts & Coupling",
    source: "Self-Made GUJCET 2027 Expected",
  },

  // ============================================================================
  // CHAPTER 10: BIOMOLECULES (chem-10) — 5 Questions
  // ============================================================================
  {
    id: "D20261217-CHEM-46",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Which of the following disaccharides is a non-reducing sugar (does not reduce Fehling's solution or Tollens' reagent)?",
    options: ["Maltose", "Lactose", "Cellobiose", "Sucrose"],
    correctIndex: 3,
    explanation:
      "In sucrose, the glycosidic linkage connects the reducing groups of both monosaccharides ($\\text{C-1}$ of $\\alpha$-D-glucose and $\\text{C-2}$ of $\\beta$-D-fructose), leaving no free hemiacetal/hemiketal group to reduce Tollens' or Fehling's reagent.",
    difficulty: "Easy",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D20261217-CHEM-47",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "The two cyclic hemiacetal forms $\\alpha$-D-$(+)$-glucose and $\\beta$-D-$(+)$-glucose differ in configuration only at which carbon atom?",
    options: [
      "$\\text{C-1}$ (anomeric carbon)",
      "$\\text{C-2}$",
      "$\\text{C-4}$",
      "$\\text{C-5}$",
    ],
    correctIndex: 0,
    explanation:
      "$\\alpha$-D-$(+)$-glucose and $\\beta$-D-$(+)$-glucose are anomers that differ only in the spatial orientation of the $-\\text{H}$ and $-\\text{OH}$ groups at the anomeric carbon $\\text{C-1}$.",
    difficulty: "Easy",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-48",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "In a strongly acidic aqueous solution ($\\text{pH} \\approx 1$), glycine exists predominantly in which form?",
    options: [
      "Anion $\\text{H}_2\\text{N–CH}_2\\text{–COO}^-$",
      "Neutral dipolar zwitterion $\\text{H}_3\\text{N}^+\\text{–CH}_2\\text{–COO}^-$",
      "Cation $\\text{H}_3\\text{N}^+\\text{–CH}_2\\text{–COOH}$",
      "Uncharged molecule $\\text{H}_2\\text{N–CH}_2\\text{–COOH}$",
    ],
    correctIndex: 2,
    explanation:
      "At low $\\text{pH}$ (high $[\\text{H}^+]$), the carboxylate group ($-\\text{COO}^-$) of the zwitterion accepts a proton to become $-\\text{COOH}$, leaving glycine predominantly as the cation $\\text{H}_3\\text{N}^+\\text{–CH}_2\\text{–COOH}$.",
    difficulty: "Moderate",
    topic: "Amino Acids & Proteins",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-49",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Which pair correctly matches a water-soluble vitamin with its deficiency disease?",
    options: [
      "Vitamin D — Rickets",
      "Vitamin C — Scurvy",
      "Vitamin A — Night blindness",
      "Vitamin K — Delayed blood clotting",
    ],
    correctIndex: 1,
    explanation:
      "Although all four deficiency symptoms are chemically true, vitamins A, D, E, and K are fat-soluble. Only vitamin C (ascorbic acid) is water-soluble, and its deficiency causes scurvy.",
    difficulty: "Tricky",
    topic: "Vitamins & Nucleic Acids",
    source: "Self-Made GUJCET 2027 Expected",
  },
  {
    id: "D20261217-CHEM-50",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Which nitrogenous base is found in RNA but absent in DNA, and what is the complementary base-pairing rule in double-stranded DNA?",
    options: [
      "Thymine; $\\text{A–G}$ and $\\text{C–T}$",
      "Uracil; $\\text{A–C}$ and $\\text{G–T}$",
      "Cytosine; $\\text{A–T}$ and $\\text{G–U}$",
      "Uracil; $\\text{A–T}$ and $\\text{G–C}$",
    ],
    correctIndex: 3,
    explanation:
      "RNA contains uracil (U) in place of thymine (T). In the DNA double helix, adenine pairs specifically with thymine ($\\text{A–T}$) and guanine pairs with cytosine ($\\text{G–C}$).",
    difficulty: "Moderate",
    topic: "Vitamins & Nucleic Acids",
    source: "Self-Made GUJCET 2027 Expected",
  },
];
