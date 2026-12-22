import { Question } from '../../types/exam';

export const CHEMISTRY_PART1: Question[] = [
  // ============================================================================
  // CHAPTER 1: SOLUTIONS (chem-1)
  // ============================================================================
  {
    id: "CHEM-01-01",
    subject: "chemistry",
    chapterId: "chem-1",
    question: "Which of the following concentration terms is independent of temperature?",
    options: ["Molarity", "Normality", "Molality", "Formality"],
    correctIndex: 2,
    explanation:
      "Molality ($m$) is defined as moles of solute per kilogram of solvent ($\\text{mol kg}^{-1}$). Since mass does not change with temperature, molality is independent of temperature, whereas molarity, normality, and formality depend on solution volume which varies with temperature.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-02",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the molarity of a solution containing $4.9\\text{ g}$ of $\\text{H}_2\\text{SO}_4$ (molar mass $= 98\\text{ g mol}^{-1}$) dissolved in $250\\text{ mL}$ of aqueous solution?",
    options: ["$0.1\\text{ M}$", "$0.2\\text{ M}$", "$0.4\\text{ M}$", "$0.5\\text{ M}$"],
    correctIndex: 1,
    explanation:
      "Moles of $\\text{H}_2\\text{SO}_4 = \\frac{4.9}{98} = 0.05\\text{ mol}$. Volume of solution $= 250\\text{ mL} = 0.25\\text{ L}$. Therefore, Molarity $= \\frac{0.05\\text{ mol}}{0.25\\text{ L}} = 0.2\\text{ M}$.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-03",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "According to Henry's law ($p = K_H x$), a gas with a higher value of Henry's law constant ($K_H$) at a given temperature and pressure has:",
    options: [
      "Lower solubility in the liquid",
      "Higher solubility in the liquid",
      "Higher boiling point",
      "Zero vapour pressure",
    ],
    correctIndex: 0,
    explanation:
      "From Henry's law, $x = \\frac{p}{K_H}$. At a fixed partial pressure $p$, mole fraction solubility $x$ is inversely proportional to $K_H$. Hence, a higher $K_H$ corresponds to lower solubility of the gas in the liquid.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-04",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "An aqueous solution of glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, molar mass $= 180\\text{ g mol}^{-1}$) is $10\\%\\text{ w/w}$. What is the molality of this solution?",
    options: ["$0.556\\text{ m}$", "$0.617\\text{ m}$", "$0.833\\text{ m}$", "$1.111\\text{ m}$"],
    correctIndex: 1,
    explanation:
      "A $10\\%\\text{ w/w}$ solution contains $10\\text{ g}$ of glucose in $90\\text{ g}$ ($0.09\\text{ kg}$) of water. Moles of glucose $= \\frac{10}{180} = \\frac{1}{18}\\text{ mol}$. Molality $= \\frac{1/18}{0.09} = \\frac{1}{1.62} \\approx 0.617\\text{ m}$.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-05",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Two liquids $A$ and $B$ form an ideal solution at $300\\text{ K}$. The vapour pressures of pure $A$ and pure $B$ are $100\\text{ mm Hg}$ and $200\\text{ mm Hg}$, respectively. If the mole fraction of $A$ in the liquid mixture is $0.4$, what is the mole fraction of $A$ in the vapour phase?",
    options: ["$0.40$", "$0.50$", "$0.25$", "$0.75$"],
    correctIndex: 2,
    explanation:
      "Given $x_A = 0.4$, so $x_B = 1 - 0.4 = 0.6$. By Raoult's law, $p_A = x_A p_A^\\circ = 0.4 \\times 100 = 40\\text{ mm Hg}$ and $p_B = x_B p_B^\\circ = 0.6 \\times 200 = 120\\text{ mm Hg}$. Total pressure $p_{\\text{total}} = 40 + 120 = 160\\text{ mm Hg}$. Mole fraction in vapour phase $y_A = \\frac{p_A}{p_{\\text{total}}} = \\frac{40}{160} = 0.25$.",
    difficulty: "Moderate",
    topic: "Raoult's Law & Azeotropes",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-06",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A mixture of ethanol and acetone shows positive deviation from Raoult's law because:",
    options: [
      "Ethanol-acetone interactions are stronger than ethanol-ethanol interactions",
      "Acetone breaks hydrogen bonding between ethanol molecules, weakening intermolecular forces",
      "Mixing is exothermic ($\\Delta_{\\text{mix}}H < 0$)",
      "Volume decreases on mixing ($\\Delta_{\\text{mix}}V < 0$)",
    ],
    correctIndex: 1,
    explanation:
      "In pure ethanol, molecules are hydrogen bonded. Adding acetone places acetone molecules between ethanol molecules, breaking some hydrogen bonds. The weaker $A\\text{--}B$ interactions increase escaping tendency, causing positive deviation ($\\Delta_{\\text{mix}}H > 0$, $\\Delta_{\\text{mix}}V > 0$).",
    difficulty: "Easy",
    topic: "Raoult's Law & Azeotropes",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-07",
    subject: "chemistry",
    chapterId: "chem-1",
    question: "Which of the following liquid mixtures forms a maximum boiling azeotrope?",
    options: [
      "Ethanol + Water",
      "Benzene + Toluene",
      "Acetone + Carbon disulphide",
      "Nitric acid + Water",
    ],
    correctIndex: 3,
    explanation:
      "A mixture of $68\\%$ nitric acid and $32\\%$ water by mass shows large negative deviation from Raoult's law and forms a maximum boiling azeotrope (boiling at $393.5\\text{ K}$). Ethanol + water and acetone + $\\text{CS}_2$ form minimum boiling azeotropes, while benzene + toluene is nearly ideal.",
    difficulty: "Moderate",
    topic: "Raoult's Law & Azeotropes",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-08",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the vapour pressure of a solution prepared by dissolving $6\\text{ g}$ of urea (molar mass $= 60\\text{ g mol}^{-1}$) in $178.2\\text{ g}$ of water (molar mass $= 18\\text{ g mol}^{-1}$) at $298\\text{ K}$, if the vapour pressure of pure water is $24\\text{ mm Hg}$?",
    options: [
      "$23.76\\text{ mm Hg}$",
      "$23.50\\text{ mm Hg}$",
      "$23.24\\text{ mm Hg}$",
      "$24.24\\text{ mm Hg}$",
    ],
    correctIndex: 0,
    explanation:
      "Moles of urea $n_2 = \\frac{6}{60} = 0.1\\text{ mol}$. Moles of water $n_1 = \\frac{178.2}{18} = 9.9\\text{ mol}$. Mole fraction of water $x_1 = \\frac{9.9}{9.9 + 0.1} = 0.99$. By Raoult's law, $p = x_1 p_1^\\circ = 0.99 \\times 24 = 23.76\\text{ mm Hg}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-09",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "$18\\text{ g}$ of glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, molar mass $= 180\\text{ g mol}^{-1}$) is dissolved in $1\\text{ kg}$ of water. At what temperature will this solution boil at $1.013\\text{ bar}$? ($K_b$ for water $= 0.52\\text{ K kg mol}^{-1}$, boiling point of pure water $= 373.15\\text{ K}$)",
    options: ["$373.150\\text{ K}$", "$373.202\\text{ K}$", "$373.670\\text{ K}$", "$373.098\\text{ K}$"],
    correctIndex: 1,
    explanation:
      "Molality $m = \\frac{18/180}{1\\text{ kg}} = 0.1\\text{ mol kg}^{-1}$. Elevation in boiling point $\\Delta T_b = K_b \\cdot m = 0.52 \\times 0.1 = 0.052\\text{ K}$. Boiling point of solution $= 373.15 + 0.052 = 373.202\\text{ K}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-10",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A $5\\%$ (w/w) aqueous solution of cane sugar (molar mass $= 342\\text{ g mol}^{-1}$) has a freezing point of $271.00\\text{ K}$. What is the freezing point of a $5\\%$ (w/w) aqueous solution of glucose (molar mass $= 180\\text{ g mol}^{-1}$)? (Freezing point of pure water $= 273.15\\text{ K}$)",
    options: ["$271.00\\text{ K}$", "$270.15\\text{ K}$", "$268.50\\text{ K}$", "$269.07\\text{ K}$"],
    correctIndex: 3,
    explanation:
      "For cane sugar, $\\Delta T_{f1} = 273.15 - 271.00 = 2.15\\text{ K}$. Since both solutions are $5\\%$ (w/w), $\\frac{\\Delta T_{f2}}{\\Delta T_{f1}} = \\frac{m_2}{m_1} = \\frac{342}{180} = 1.9$. Thus $\\Delta T_{f2} = 1.9 \\times 2.15 = 4.085\\text{ K}$, giving $T_{f2} = 273.15 - 4.085 = 269.065\\text{ K} \\approx 269.07\\text{ K}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-11",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which colligative property is preferred for determining the molar mass of macromolecules such as proteins and polymers?",
    options: [
      "Elevation in boiling point",
      "Depression in freezing point",
      "Relative lowering of vapour pressure",
      "Osmotic pressure",
    ],
    correctIndex: 3,
    explanation:
      "Osmotic pressure ($\\Pi$) provides sufficiently large, accurately measurable values even for very dilute solutions of high-molar-mass polymers at room temperature, unlike other colligative properties whose changes are too small or require heating.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-12",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Two aqueous solutions, $0.1\\text{ M}$ urea and $0.1\\text{ M}$ glucose, at the same temperature are separated by a semipermeable membrane. Which statement is correct?",
    options: [
      "Water flows from urea solution to glucose solution",
      "Water flows from glucose solution to urea solution",
      "No net flow of solvent occurs because the solutions are isotonic",
      "Both solutes diffuse across the membrane to equalize concentrations",
    ],
    correctIndex: 2,
    explanation:
      "Both urea and glucose are non-electrolytes ($i = 1$) with identical molarity ($0.1\\text{ M}$) at the same temperature. Hence both exert equal osmotic pressure ($\\Pi = CRT$) and are isotonic, resulting in no net osmosis.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-13",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A $0.004\\text{ M}$ aqueous solution of $\\text{Na}_2\\text{SO}_4$ is isotonic with a $0.01\\text{ M}$ aqueous solution of glucose at the same temperature. What is the apparent degree of dissociation ($\\alpha$) of $\\text{Na}_2\\text{SO}_4$?",
    options: ["$50\\%$", "$60\\%$", "$75\\%$", "$85\\%$"],
    correctIndex: 2,
    explanation:
      "For isotonic solutions, $i_1 C_1 = i_2 C_2 \\Rightarrow i \\times 0.004 = 1 \\times 0.01 \\Rightarrow i = 2.5$. Since $\\text{Na}_2\\text{SO}_4 \\rightarrow 2\\text{Na}^+ + \\text{SO}_4^{2-}$ gives $n = 3$ ions, $i = 1 + (n-1)\\alpha \\Rightarrow 2.5 = 1 + 2\\alpha \\Rightarrow \\alpha = 0.75$ or $75\\%$.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-14",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "$2\\text{ g}$ of benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$, molar mass $= 122\\text{ g mol}^{-1}$) dissolved in $25\\text{ g}$ of benzene shows a depression in freezing point equal to $1.62\\text{ K}$. If $K_f$ for benzene is $4.9\\text{ K kg mol}^{-1}$, what is the percentage association of the acid assuming it forms a dimer?",
    options: ["$50.4\\%$", "$85.6\\%$", "$95.0\\%$", "$99.2\\%$"],
    correctIndex: 3,
    explanation:
      "Molality $m = \\frac{2/122}{0.025} = 0.6557\\text{ mol kg}^{-1}$. Using $\\Delta T_f = i K_f m$, we get $i = \\frac{1.62}{4.9 \\times 0.6557} = 0.504$. For dimerization ($n = 2$), $i = 1 - \\frac{\\alpha}{2} \\Rightarrow \\frac{\\alpha}{2} = 1 - 0.504 = 0.496 \\Rightarrow \\alpha = 0.992$ ($99.2\\%$).",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-01-15",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Arrange the following $0.1\\text{ M}$ aqueous solutions in increasing order of their boiling points (assuming complete dissociation of electrolytes): I. Urea, II. $\\text{NaCl}$, III. $\\text{K}_2\\text{SO}_4$, IV. $\\text{K}_4[\\text{Fe(CN)}_6]$.",
    options: [
      "$\\text{I} < \\text{II} < \\text{III} < \\text{IV}$",
      "$\\text{IV} < \\text{III} < \\text{II} < \\text{I}$",
      "$\\text{I} < \\text{III} < \\text{II} < \\text{IV}$",
      "$\\text{II} < \\text{I} < \\text{III} < \\text{IV}$",
    ],
    correctIndex: 0,
    explanation:
      "Boiling point elevation $\\Delta T_b = i K_b m$ increases with van't Hoff factor $i$. Here $i$ values are: Urea ($1$), $\\text{NaCl}$ ($2$), $\\text{K}_2\\text{SO}_4$ ($3$), and $\\text{K}_4[\\text{Fe(CN)}_6]$ ($4 + 1 = 5$). Thus the boiling point order is $\\text{I} < \\text{II} < \\text{III} < \\text{IV}$.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET 2027 Bank",
  },

  // ============================================================================
  // CHAPTER 2: ELECTROCHEMISTRY (chem-2)
  // ============================================================================
  {
    id: "CHEM-02-01",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V}$ and $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$, what is the standard EMF ($E^\\circ_{\\text{cell}}$) of the galvanic cell $\\text{Zn(s)} \\mid \\text{Zn}^{2+}\\text{(aq)} \\parallel \\text{Cu}^{2+}\\text{(aq)} \\mid \\text{Cu(s)}$?",
    options: ["$+0.42\\text{ V}$", "$-1.10\\text{ V}$", "$+1.10\\text{ V}$", "$+0.76\\text{ V}$"],
    correctIndex: 2,
    explanation:
      "In this cell, $\\text{Zn}$ is the anode and $\\text{Cu}$ is the cathode. Therefore, $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = +0.34 - (-0.76) = +1.10\\text{ V}$.",
    difficulty: "Easy",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-02",
    subject: "chemistry",
    chapterId: "chem-2",
    question: "What is the SI unit of molar conductivity ($\\Lambda_m$)?",
    options: [
      "$\\text{S m}^2\\text{ mol}^{-1}$",
      "$\\text{S m}^{-1}\\text{ mol}^{-1}$",
      "$\\Omega^{-1}\\text{ cm}^{-1}$",
      "$\\text{S m}^{-2}\\text{ mol}$",
    ],
    correctIndex: 0,
    explanation:
      "Molar conductivity is $\\Lambda_m = \\frac{\\kappa}{c}$. In SI units, conductivity $\\kappa$ is in $\\text{S m}^{-1}$ and concentration $c$ is in $\\text{mol m}^{-3}$, giving $\\Lambda_m$ in $\\text{S m}^2\\text{ mol}^{-1}$.",
    difficulty: "Easy",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-03",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "On diluting an aqueous solution of an electrolyte, how do conductivity ($\\kappa$) and molar conductivity ($\\Lambda_m$) change?",
    options: [
      "Both $\\kappa$ and $\\Lambda_m$ increase",
      "Both $\\kappa$ and $\\Lambda_m$ decrease",
      "$\\kappa$ increases and $\\Lambda_m$ decreases",
      "$\\kappa$ decreases and $\\Lambda_m$ increases",
    ],
    correctIndex: 3,
    explanation:
      "Conductivity ($\\kappa$) decreases on dilution because the number of ions per unit volume decreases. Molar conductivity ($\\Lambda_m = \\kappa V$) increases because the total volume $V$ containing $1\\text{ mole}$ of electrolyte increases (and degree of dissociation increases for weak electrolytes).",
    difficulty: "Easy",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-04",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "For the Daniell cell reaction $\\text{Zn(s)} + \\text{Cu}^{2+}\\text{(aq)} \\rightarrow \\text{Zn}^{2+}\\text{(aq)} + \\text{Cu(s)}$, $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$. Calculate the standard Gibbs energy change $\\Delta_r G^\\circ$ ($F = 96500\\text{ C mol}^{-1}$).",
    options: [
      "$-106.15\\text{ kJ mol}^{-1}$",
      "$-212.3\\text{ kJ mol}^{-1}$",
      "$+212.3\\text{ kJ mol}^{-1}$",
      "$-424.6\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 1,
    explanation:
      "Here $n = 2$ moles of electrons are transferred. Using $\\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}} = -2 \\times 96500 \\times 1.10 = -212300\\text{ J mol}^{-1} = -212.3\\text{ kJ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-05",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "What is the equilibrium constant $K_c$ at $298\\text{ K}$ for a cell reaction involving $2$ electrons if $E^\\circ_{\\text{cell}} = 0.295\\text{ V}$? (Take $\\frac{2.303RT}{F} = 0.059\\text{ V}$)",
    options: ["$10^5$", "$10^{10}$", "$10^{20}$", "$10^{2.5}$"],
    correctIndex: 1,
    explanation:
      "At equilibrium, $E^\\circ_{\\text{cell}} = \\frac{0.059}{n}\\log K_c$. Substituting $E^\\circ_{\\text{cell}} = 0.295\\text{ V}$ and $n = 2$: $\\log K_c = \\frac{2 \\times 0.295}{0.059} = 10 \\Rightarrow K_c = 10^{10}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-06",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Calculate the reduction potential of a $\\text{Cu}^{2+}/\\text{Cu}$ electrode dipped in $0.01\\text{ M }\\text{CuSO}_4$ solution at $298\\text{ K}$. ($E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$, $\\frac{2.303RT}{F} = 0.059\\text{ V}$)",
    options: ["$+0.399\\text{ V}$", "$+0.3105\\text{ V}$", "$+0.281\\text{ V}$", "$+0.222\\text{ V}$"],
    correctIndex: 2,
    explanation:
      "For $\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$, $E = E^\\circ - \\frac{0.059}{2}\\log\\frac{1}{[\\text{Cu}^{2+}]}$. With $[\\text{Cu}^{2+}] = 10^{-2}\\text{ M}$, $E = 0.34 - \\frac{0.059}{2}\\log(100) = 0.34 - 0.059 = +0.281\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-07",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "The resistance of a conductivity cell filled with $0.1\\text{ M }\\text{KCl}$ solution is $100\\ \\Omega$. If the conductivity of $0.1\\text{ M }\\text{KCl}$ is $1.29\\text{ S m}^{-1}$, what is the cell constant ($G^*$)?",
    options: ["$1.29\\text{ cm}^{-1}$", "$0.129\\text{ cm}^{-1}$", "$12.9\\text{ cm}^{-1}$", "$129\\text{ cm}^{-1}$"],
    correctIndex: 0,
    explanation:
      "Cell constant $G^* = \\kappa \\times R = 1.29\\text{ S m}^{-1} \\times 100\\ \\Omega = 129\\text{ m}^{-1} = 1.29\\text{ cm}^{-1}$.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-08",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "The limiting molar conductivities ($\\Lambda_m^\\circ$) of $\\text{NaCl}$, $\\text{HCl}$, and $\\text{CH}_3\\text{COONa}$ are $126.4$, $425.9$, and $91.0\\text{ S cm}^2\\text{ mol}^{-1}$, respectively. What is $\\Lambda_m^\\circ$ for acetic acid ($\\text{CH}_3\\text{COOH}$)?",
    options: [
      "$208.5\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$461.3\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$390.5\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$643.3\\text{ S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl}) = 91.0 + 425.9 - 126.4 = 390.5\\text{ S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-09",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "How many Faradays of electricity are required to produce $20\\text{ g}$ of calcium from molten $\\text{CaCl}_2$? (Atomic mass of $\\text{Ca} = 40\\text{ g mol}^{-1}$)",
    options: ["$0.5\\text{ F}$", "$1.0\\text{ F}$", "$2.0\\text{ F}$", "$4.0\\text{ F}$"],
    correctIndex: 1,
    explanation:
      "According to $\\text{Ca}^{2+} + 2e^- \\rightarrow \\text{Ca}$, $1\\text{ mole}$ ($40\\text{ g}$) of $\\text{Ca}$ requires $2\\text{ F}$. Therefore, $20\\text{ g}$ ($0.5\\text{ mol}$) of $\\text{Ca}$ requires $1.0\\text{ F}$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-10",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "A solution of $\\text{CuSO}_4$ is electrolysed for $10\\text{ minutes}$ with a current of $1.5\\text{ A}$. What mass of copper is deposited at the cathode? (Atomic mass of $\\text{Cu} = 63.5\\text{ g mol}^{-1}$, $F = 96500\\text{ C mol}^{-1}$)",
    options: ["$0.148\\text{ g}$", "$0.592\\text{ g}$", "$1.184\\text{ g}$", "$0.296\\text{ g}$"],
    correctIndex: 3,
    explanation:
      "Charge $Q = I \\times t = 1.5 \\times (10 \\times 60) = 900\\text{ C}$. For $\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$, mass deposited $m = \\frac{M \\times Q}{n \\times F} = \\frac{63.5 \\times 900}{2 \\times 96500} \\approx 0.296\\text{ g}$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-11",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "During the electrolysis of aqueous $\\text{NaCl}$ solution using inert platinum electrodes, the products obtained at the cathode and anode respectively are:",
    options: [
      "$\\text{H}_2$ at cathode and $\\text{Cl}_2$ at anode",
      "$\\text{Na}$ at cathode and $\\text{Cl}_2$ at anode",
      "$\\text{H}_2$ at cathode and $\\text{O}_2$ at anode",
      "$\\text{Na}$ at cathode and $\\text{O}_2$ at anode",
    ],
    correctIndex: 0,
    explanation:
      "At the cathode, water has a higher reduction potential than $\\text{Na}^+$, so $\\text{H}_2$ gas is evolved. At the anode, oxidation of $\\text{Cl}^-$ to $\\text{Cl}_2$ is preferred over oxidation of water due to overpotential of oxygen.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-12",
    subject: "chemistry",
    chapterId: "chem-2",
    question: "During the discharging of a lead storage battery, which of the following occurs?",
    options: [
      "$\\text{H}_2\\text{SO}_4$ is regenerated",
      "$\\text{PbSO}_4$ is formed at both electrodes and $\\text{H}_2\\text{SO}_4$ is consumed",
      "$\\text{PbO}_2$ is formed at the anode",
      "Metallic $\\text{Pb}$ is deposited at the cathode",
    ],
    correctIndex: 1,
    explanation:
      "During discharge, $\\text{Pb}$ (anode) and $\\text{PbO}_2$ (cathode) react with $\\text{H}_2\\text{SO}_4$ according to $\\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 \\rightarrow 2\\text{PbSO}_4 + 2\\text{H}_2\\text{O}$. Thus $\\text{PbSO}_4$ forms at both electrodes and $\\text{H}_2\\text{SO}_4$ is consumed.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-13",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "What is the reduction potential of a hydrogen electrode in contact with a solution of $\\text{pH} = 10$ at $298\\text{ K}$ and $1\\text{ bar}$ $\\text{H}_2$ pressure? (Take $\\frac{2.303RT}{F} = 0.059\\text{ V}$)",
    options: ["$+0.59\\text{ V}$", "$-0.295\\text{ V}$", "$-0.59\\text{ V}$", "$0.00\\text{ V}$"],
    correctIndex: 2,
    explanation:
      "For $\\text{H}^+ + e^- \\rightarrow \\frac{1}{2}\\text{H}_2$, $E = E^\\circ - 0.059\\log\\frac{1}{[\\text{H}^+]} = 0 - 0.059\\text{ pH} = -0.059 \\times 10 = -0.59\\text{ V}$.",
    difficulty: "Tricky",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-14",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "The molar conductivity of $0.025\\text{ mol L}^{-1}$ methanoic acid ($\\text{HCOOH}$) is $46.1\\text{ S cm}^2\\text{ mol}^{-1}$. Given $\\lambda^\\circ(\\text{H}^+) = 349.6\\text{ S cm}^2\\text{ mol}^{-1}$ and $\\lambda^\\circ(\\text{HCOO}^-) = 54.6\\text{ S cm}^2\\text{ mol}^{-1}$, what is its degree of dissociation ($\\alpha$)?",
    options: ["$0.057$", "$0.228$", "$0.886$", "$0.114$"],
    correctIndex: 3,
    explanation:
      "By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{HCOOH}) = 349.6 + 54.6 = 404.2\\text{ S cm}^2\\text{ mol}^{-1}$. Degree of dissociation $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ} = \\frac{46.1}{404.2} \\approx 0.114$.",
    difficulty: "Tricky",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-02-15",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given $E^\\circ_{\\text{K}^+/\\text{K}} = -2.93\\text{ V}$, $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = +0.80\\text{ V}$, $E^\\circ_{\\text{Hg}^{2+}/\\text{Hg}} = +0.79\\text{ V}$, $E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2.37\\text{ V}$, and $E^\\circ_{\\text{Cr}^{3+}/\\text{Cr}} = -0.74\\text{ V}$, arrange the metals in increasing order of reducing power.",
    options: [
      "$\\text{Ag} < \\text{Hg} < \\text{Cr} < \\text{Mg} < \\text{K}$",
      "$\\text{K} < \\text{Mg} < \\text{Cr} < \\text{Hg} < \\text{Ag}$",
      "$\\text{Hg} < \\text{Ag} < \\text{Cr} < \\text{Mg} < \\text{K}$",
      "$\\text{Cr} < \\text{Mg} < \\text{K} < \\text{Hg} < \\text{Ag}$",
    ],
    correctIndex: 0,
    explanation:
      "A lower (more negative) standard reduction potential indicates a greater tendency to get oxidized, i.e., stronger reducing power. Since $E^\\circ$ decreases in the order $\\text{Ag} (+0.80) > \\text{Hg} (+0.79) > \\text{Cr} (-0.74) > \\text{Mg} (-2.37) > \\text{K} (-2.93)$, reducing power increases as $\\text{Ag} < \\text{Hg} < \\text{Cr} < \\text{Mg} < \\text{K}$.",
    difficulty: "Tricky",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET 2027 Bank",
  },

  // ============================================================================
  // CHAPTER 3: CHEMICAL KINETICS (chem-3)
  // ============================================================================
  {
    id: "CHEM-03-01",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "Identify the order of a reaction having rate constant $k = 2.3 \\times 10^{-5}\\text{ L mol}^{-1}\\text{ s}^{-1}$.",
    options: ["Zero order", "First order", "Second order", "Half order"],
    correctIndex: 2,
    explanation:
      "For an $n^{\\text{th}}$ order reaction, the unit of rate constant is $\\text{mol}^{1-n}\\text{ L}^{n-1}\\text{ s}^{-1}$. Substituting $n = 2$ yields $\\text{L mol}^{-1}\\text{ s}^{-1}$, so it is a second-order reaction.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-02",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the reaction $2\\text{A} + \\text{B} \\rightarrow 3\\text{C}$, if the rate of disappearance of $\\text{A}$ is $4.0 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$, what is the rate of formation of $\\text{C}$?",
    options: [
      "$6.0 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$2.67 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$4.0 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$1.2 \\times 10^{-2}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
    ],
    correctIndex: 0,
    explanation:
      "From stoichiometry, $-\\frac{1}{2}\\frac{d[\\text{A}]}{dt} = +\\frac{1}{3}\\frac{d[\\text{C}]}{dt}$. Therefore, $\\frac{d[\\text{C}]}{dt} = \\frac{3}{2} \\times 4.0 \\times 10^{-3} = 6.0 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-03",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "Which of the following statements is INCORRECT regarding order and molecularity of a reaction?",
    options: [
      "Order of a reaction can be zero or fractional",
      "Molecularity of a reaction cannot be zero or fractional",
      "Order is an experimental quantity",
      "Molecularity can be determined for complex reactions directly from the overall balanced equation",
    ],
    correctIndex: 3,
    explanation:
      "Molecularity is defined only for elementary reactions and is always a positive integer ($1, 2, 3$). It has no meaning for a complex (multi-step) overall reaction.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-04",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A first-order reaction has a rate constant $k = 1.155 \\times 10^{-3}\\text{ s}^{-1}$. Calculate its half-life ($t_{1/2}$). (Take $\\ln 2 = 0.693$)",
    options: ["$300\\text{ s}$", "$600\\text{ s}$", "$1200\\text{ s}$", "$1000\\text{ s}$"],
    correctIndex: 1,
    explanation:
      "For a first-order reaction, $t_{1/2} = \\frac{0.693}{k} = \\frac{0.693}{1.155 \\times 10^{-3}} = 600\\text{ s}$.",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-05",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a zero-order reaction $\\text{R} \\rightarrow \\text{P}$, the initial concentration is $[\\text{R}]_0 = 0.8\\text{ mol L}^{-1}$ and the rate constant is $k = 2.0 \\times 10^{-2}\\text{ mol L}^{-1}\\text{ s}^{-1}$. What is the half-life ($t_{1/2}$) of this reaction?",
    options: ["$10\\text{ s}$", "$20\\text{ s}$", "$40\\text{ s}$", "$34.65\\text{ s}$"],
    correctIndex: 1,
    explanation:
      "For a zero-order reaction, $t_{1/2} = \\frac{[\\text{R}]_0}{2k} = \\frac{0.8}{2 \\times 2.0 \\times 10^{-2}} = \\frac{0.8}{0.04} = 20\\text{ s}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-06",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A reaction is first order in $A$ and second order in $B$. If the concentration of $A$ is halved and the concentration of $B$ is doubled, the rate of reaction will:",
    options: [
      "Remain unchanged",
      "Increase by $4$ times",
      "Increase by $2$ times",
      "Decrease by $2$ times",
    ],
    correctIndex: 2,
    explanation:
      "Rate $= k[A][B]^2$. Replacing $[A]$ by $\\frac{1}{2}[A]$ and $[B]$ by $2[B]$ gives $\\text{Rate}' = k\\left(\\frac{1}{2}[A]\\right)(2[B])^2 = \\frac{1}{2} \\times 4 \\times k[A][B]^2 = 2 \\times \\text{Rate}$.",
    difficulty: "Moderate",
    topic: "Order & Molecularity",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-07",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A first-order reaction is $75\\%$ complete in $40\\text{ minutes}$. How much time will it take for $93.75\\%$ completion?",
    options: ["$80\\text{ minutes}$", "$60\\text{ minutes}$", "$100\\text{ minutes}$", "$120\\text{ minutes}$"],
    correctIndex: 0,
    explanation:
      "$75\\%$ completion corresponds to $25\\%$ remaining, which equals $2$ half-lives. Thus $t_{1/2} = \\frac{40}{2} = 20\\text{ min}$. At $93.75\\%$ completion, $6.25\\% = \\left(\\frac{1}{2}\\right)^4$ remains, corresponding to $4$ half-lives $= 4 \\times 20 = 80\\text{ minutes}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-08",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a first-order reaction, the ratio of the time required for $99.9\\%$ completion to the half-life ($t_{99.9\\%} / t_{1/2}$) is approximately:",
    options: ["$5$", "$8$", "$10$", "$20$"],
    correctIndex: 2,
    explanation:
      "$t_{99.9\\%} = \\frac{2.303}{k}\\log\\frac{100}{0.1} = \\frac{2.303}{k} \\times 3$, while $t_{1/2} = \\frac{2.303}{k}\\log 2 = \\frac{2.303}{k} \\times 0.3010$. Their ratio is $\\frac{3}{0.3010} \\approx 10$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-09",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a first-order reaction $\\text{R} \\rightarrow \\text{P}$, a plot of $\\ln[\\text{R}]$ versus time $t$ gives a straight line with:",
    options: [
      "Slope $= +k$ and intercept $= \\ln[\\text{R}]_0$",
      "Slope $= -k$ and intercept $= \\ln[\\text{R}]_0$",
      "Slope $= -k/2.303$ and intercept $= [\\text{R}]_0$",
      "Slope $= 0$ and intercept $= k$",
    ],
    correctIndex: 1,
    explanation:
      "The integrated rate equation for a first-order reaction is $\\ln[\\text{R}] = -kt + \\ln[\\text{R}]_0$. Comparing with $y = mx + c$, plotting $\\ln[\\text{R}]$ against $t$ yields a straight line with slope $-k$ and y-intercept $\\ln[\\text{R}]_0$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-10",
    subject: "chemistry",
    chapterId: "chem-3",
    question: "How does a catalyst increase the rate of a chemical reaction?",
    options: [
      "By increasing the enthalpy change $\\Delta H$ of the reaction",
      "By shifting the equilibrium position towards the products",
      "By increasing the Gibbs free energy of reactants",
      "By providing an alternate reaction pathway with lower activation energy",
    ],
    correctIndex: 3,
    explanation:
      "A catalyst lowers the activation energy ($E_a$) by providing an alternate mechanism. It accelerates both forward and backward reactions equally without changing $\\Delta H$, $\\Delta G$, or the equilibrium constant.",
    difficulty: "Easy",
    topic: "Arrhenius Equation",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-11",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "According to the Arrhenius equation $k = A e^{-E_a/RT}$, a plot of $\\log_{10} k$ versus $\\frac{1}{T}$ yields a straight line with slope:",
    options: [
      "$-\\frac{E_a}{2.303 R}$",
      "$-\\frac{E_a}{R}$",
      "$+\\frac{E_a}{2.303 R}$",
      "$-2.303 R E_a$",
    ],
    correctIndex: 0,
    explanation:
      "Taking $\\log_{10}$ of $k = A e^{-E_a/RT}$ gives $\\log_{10} k = \\log_{10} A - \\frac{E_a}{2.303 R}\\left(\\frac{1}{T}\\right)$. Hence the slope of $\\log_{10} k$ vs $\\frac{1}{T}$ is $-\\frac{E_a}{2.303 R}$.",
    difficulty: "Moderate",
    topic: "Arrhenius Equation",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-12",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The rate constant of a reaction doubles when the temperature increases from $300\\text{ K}$ to $310\\text{ K}$. What is the activation energy $E_a$? ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$, $\\log 2 = 0.3010$)",
    options: [
      "$26.8\\text{ kJ mol}^{-1}$",
      "$42.4\\text{ kJ mol}^{-1}$",
      "$68.2\\text{ kJ mol}^{-1}$",
      "$53.6\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "Using $\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right)$: $0.3010 = \\frac{E_a}{2.303 \\times 8.314}\\left(\\frac{10}{300 \\times 310}\\right) \\Rightarrow E_a = 0.3010 \\times 19.147 \\times 9300 \\approx 53,599\\text{ J mol}^{-1} \\approx 53.6\\text{ kJ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Arrhenius Equation",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-13",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the first-order gas-phase decomposition $\\text{A(g)} \\rightarrow \\text{B(g)} + \\text{C(g)}$, the initial pressure is $P_i = 0.5\\text{ atm}$ and the total pressure after $100\\text{ s}$ is $P_t = 0.6\\text{ atm}$. Calculate the rate constant $k$.",
    options: [
      "$1.82 \\times 10^{-3}\\text{ s}^{-1}$",
      "$2.23 \\times 10^{-3}\\text{ s}^{-1}$",
      "$4.46 \\times 10^{-3}\\text{ s}^{-1}$",
      "$6.93 \\times 10^{-3}\\text{ s}^{-1}$",
    ],
    correctIndex: 1,
    explanation:
      "At time $t$, $P_A = P_i - x$ and $P_t = (P_i - x) + x + x = P_i + x$, so $x = P_t - P_i = 0.1\\text{ atm}$ and $P_A = 2P_i - P_t = 0.4\\text{ atm}$. Then $k = \\frac{2.303}{100}\\log\\frac{0.5}{0.4} = 0.02303 \\times 0.0969 \\approx 2.23 \\times 10^{-3}\\text{ s}^{-1}$.",
    difficulty: "Tricky",
    topic: "Zero & First Order Half-life",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-14",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "Acid-catalysed hydrolysis of ethyl acetate in excess water follows pseudo-first-order kinetics with $\\text{Rate} = k'[\\text{CH}_3\\text{COOC}_2\\text{H}_5]$, where $k' = k[\\text{H}_2\\text{O}]$. If the initial concentration of ethyl acetate is doubled while keeping excess water ($55.5\\text{ M}$) and temperature constant, the pseudo-first-order rate constant $k'$:",
    options: [
      "Doubles",
      "Halves",
      "Remains unchanged",
      "Increases by $55.5$ times",
    ],
    correctIndex: 2,
    explanation:
      "A rate constant ($k$ or $k'$) depends only on temperature and the constant excess concentration of water, not on the concentration of the limiting reactant (ethyl acetate). Thus $k'$ remains unchanged.",
    difficulty: "Tricky",
    topic: "Order & Molecularity",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-03-15",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "An exothermic reaction $X \\rightarrow Y$ has an activation energy of $70\\text{ kJ mol}^{-1}$ for the forward reaction and $\\Delta_r H = -30\\text{ kJ mol}^{-1}$. What is the activation energy for the reverse reaction $Y \\rightarrow X$?",
    options: [
      "$40\\text{ kJ mol}^{-1}$",
      "$70\\text{ kJ mol}^{-1}$",
      "$30\\text{ kJ mol}^{-1}$",
      "$100\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "Using $\\Delta_r H = E_{a,f} - E_{a,b}$, we have $-30 = 70 - E_{a,b} \\Rightarrow E_{a,b} = 100\\text{ kJ mol}^{-1}$.",
    difficulty: "Tricky",
    topic: "Arrhenius Equation",
    source: "GUJCET 2027 Bank",
  },

  // ============================================================================
  // CHAPTER 4: THE d- AND f- BLOCK ELEMENTS (chem-4)
  // ============================================================================
  {
    id: "CHEM-04-01",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which of the following $3d$-series elements does NOT exhibit variable oxidation states and is not regarded as a transition element due to a completely filled $3d^{10}$ configuration in its ground state as well as in its common oxidation state?",
    options: [
      "Scandium ($\\text{Sc}$)",
      "Copper ($\\text{Cu}$)",
      "Zinc ($\\text{Zn}$)",
      "Titanium ($\\text{Ti}$)",
    ],
    correctIndex: 2,
    explanation:
      "Zinc ($Z = 30$) has configuration $[\\text{Ar}]3d^{10}4s^2$ in the ground state and $[\\text{Ar}]3d^{10}$ in its only stable $+2$ oxidation state. Hence it lacks incompletely filled $d$-orbitals.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-02",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "What is the ground-state electronic configuration of the $\\text{Cr}^{3+}$ ($Z = 24$) ion?",
    options: [
      "$[\\text{Ar}]3d^3$",
      "$[\\text{Ar}]3d^2 4s^1$",
      "$[\\text{Ar}]3d^4$",
      "$[\\text{Ar}]3d^5$",
    ],
    correctIndex: 0,
    explanation:
      "Neutral chromium ($Z = 24$) has configuration $[\\text{Ar}]3d^5 4s^1$. Removing $3$ electrons ($1$ from $4s$ and $2$ from $3d$) gives $\\text{Cr}^{3+}$: $[\\text{Ar}]3d^3$.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-03",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "What is the spin-only magnetic moment of $\\text{Fe}^{2+}$ ($Z = 26$) ion in aqueous solution?",
    options: ["$2.83\\text{ BM}$", "$3.87\\text{ BM}$", "$5.92\\text{ BM}$", "$4.90\\text{ BM}$"],
    correctIndex: 3,
    explanation:
      "$\\text{Fe}^{2+}$ has configuration $[\\text{Ar}]3d^6$, which contains $n = 4$ unpaired electrons. Spin-only magnetic moment $\\mu = \\sqrt{n(n+2)} = \\sqrt{4(4+2)} = \\sqrt{24} \\approx 4.90\\text{ BM}$.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-04",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Which of the following hydrated ions is colourless in aqueous solution?",
    options: ["$\\text{Ti}^{3+}$", "$\\text{Sc}^{3+}$", "$\\text{V}^{3+}$", "$\\text{Ni}^{2+}$"],
    correctIndex: 1,
    explanation:
      "$\\text{Sc}^{3+}$ ($Z = 21$) has $[\\text{Ar}]3d^0$ configuration with no $d$-electrons, so $d\\text{--}d$ transitions cannot occur and its aqueous solution is colourless. $\\text{Ti}^{3+}$ ($d^1$), $\\text{V}^{3+}$ ($d^2$), and $\\text{Ni}^{2+}$ ($d^8$) are coloured.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-05",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Which element of the $3d$ transition series exhibits the highest oxidation state ($+7$)?",
    options: [
      "Chromium ($\\text{Cr}$)",
      "Manganese ($\\text{Mn}$)",
      "Iron ($\\text{Fe}$)",
      "Vanadium ($\\text{V}$)",
    ],
    correctIndex: 1,
    explanation:
      "Manganese ($[\\text{Ar}]3d^5 4s^2$) can use all $7$ valence electrons to achieve the $+7$ oxidation state in compounds such as $\\text{KMnO}_4$ and $\\text{Mn}_2\\text{O}_7$.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-06",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Even though both $\\text{Cr}^{2+}$ and $\\text{Mn}^{3+}$ have a $d^4$ configuration, $\\text{Cr}^{2+}$ is a strong reducing agent whereas $\\text{Mn}^{3+}$ is a strong oxidizing agent in aqueous solution because:",
    options: [
      "$\\text{Cr}^{3+}$ has a stable half-filled $t_{2g}^3$ level whereas $\\text{Mn}^{2+}$ has a stable half-filled $d^5$ configuration",
      "$\\text{Cr}^{2+}$ has a stable $d^5$ configuration",
      "$\\text{Mn}^{3+}$ has higher hydration enthalpy than $\\text{Cr}^{3+}$",
      "$\\text{Cr}$ has a lower ionization enthalpy than $\\text{Mn}$ in all states",
    ],
    correctIndex: 0,
    explanation:
      "$\\text{Cr}^{2+}$ ($d^4$) oxidizes readily to $\\text{Cr}^{3+}$ ($d^3$) which achieves a half-filled $t_{2g}^3$ configuration in octahedral aquated complexes. Conversely, $\\text{Mn}^{3+}$ ($d^4$) reduces readily to $\\text{Mn}^{2+}$ ($d^5$) to gain the extra stability of a half-filled $3d^5$ subshell.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-07",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "When acid is added to an aqueous yellow solution of potassium chromate ($\\text{K}_2\\text{CrO}_4$), the colour changes to orange due to:",
    options: [
      "Oxidation of $\\text{Cr(VI)}$ to $\\text{Cr(VII)}$",
      "Reduction of $\\text{CrO}_4^{2-}$ to $\\text{Cr}^{3+}$",
      "Conversion of $\\text{CrO}_4^{2-}$ ions to $\\text{Cr}_2\\text{O}_7^{2-}$ ions",
      "Precipitation of $\\text{Cr(OH)}_3$",
    ],
    correctIndex: 2,
    explanation:
      "Chromate and dichromate exist in pH-dependent equilibrium: $2\\text{CrO}_4^{2-} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}$. Acidification shifts the equilibrium towards orange dichromate ($\\text{Cr}_2\\text{O}_7^{2-}$), with no change in oxidation state ($+6$).",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-08",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "When $\\text{KMnO}_4$ acts as an oxidizing agent in acidic, neutral/faintly alkaline, and strongly alkaline media, the manganese-containing products formed respectively are:",
    options: [
      "$\\text{Mn}^{2+}$, $\\text{MnO}_2$, $\\text{MnO}_4^{2-}$",
      "$\\text{MnO}_2$, $\\text{Mn}^{2+}$, $\\text{MnO}_4^{2-}$",
      "$\\text{Mn}^{2+}$, $\\text{MnO}_4^{2-}$, $\\text{MnO}_2$",
      "$\\text{MnO}_4^{2-}$, $\\text{MnO}_2$, $\\text{Mn}^{2+}$",
    ],
    correctIndex: 0,
    explanation:
      "In acidic medium, $\\text{MnO}_4^-$ reduces to $\\text{Mn}^{2+}$ ($+2$); in neutral or faintly alkaline medium, to $\\text{MnO}_2$ ($+4$); and in strongly alkaline medium, to green manganate $\\text{MnO}_4^{2-}$ ($+6$).",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-09",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "How many moles of $\\text{KMnO}_4$ are required to completely oxidize $5\\text{ moles}$ of ferrous oxalate ($\\text{FeC}_2\\text{O}_4$) in acidic medium?",
    options: ["$1\\text{ mole}$", "$2\\text{ moles}$", "$3\\text{ moles}$", "$5\\text{ moles}$"],
    correctIndex: 2,
    explanation:
      "Both $\\text{Fe}^{2+} \\rightarrow \\text{Fe}^{3+} + e^-$ ($1e^-$) and $\\text{C}_2\\text{O}_4^{2-} \\rightarrow 2\\text{CO}_2 + 2e^-$ ($2e^-$) are oxidized, giving $\\text{FeC}_2\\text{O}_4$ an $n$-factor of $3$. $\\text{MnO}_4^- \\rightarrow \\text{Mn}^{2+}$ has $n$-factor $5$. Thus $n_{\\text{KMnO}_4} \\times 5 = 5 \\times 3 \\Rightarrow 3\\text{ moles}$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-10",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Zirconium ($\\text{Zr}$, $4d$ series) and Hafnium ($\\text{Hf}$, $5d$ series) have nearly identical atomic radii ($160\\text{ pm}$ and $159\\text{ pm}$). This is primarily caused by:",
    options: [
      "Inert pair effect",
      "Diagonal relationship",
      "Jahn-Teller distortion",
      "Lanthanoid contraction",
    ],
    correctIndex: 3,
    explanation:
      "Poor shielding of nuclear charge by the intervening $4f$ electrons causes a steady decrease in atomic/ionic radii across the lanthanoid series (lanthanoid contraction), making $5d$ elements like $\\text{Hf}$ nearly the same size as $4d$ congeners like $\\text{Zr}$.",
    difficulty: "Easy",
    topic: "Lanthanoid Contraction",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-11",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In aqueous solutions, $\\text{Eu}^{2+}$ acts as a strong reducing agent while $\\text{Ce}^{4+}$ acts as a strong oxidizing agent because:",
    options: [
      "Both tend to attain the common stable $+3$ oxidation state of lanthanoids",
      "$\\text{Eu}^{2+}$ has a $4f^0$ configuration",
      "$\\text{Ce}^{4+}$ has a $4f^{14}$ configuration",
      "Lanthanoids cannot form $+2$ or $+4$ ions in the solid state",
    ],
    correctIndex: 0,
    explanation:
      "Although $\\text{Eu}^{2+}$ ($4f^7$) and $\\text{Ce}^{4+}$ ($4f^0$) are stabilized by half-filled and empty $4f$ subshells respectively, $+3$ is the most stable oxidation state for lanthanoids overall. Hence $\\text{Eu}^{2+} \\rightarrow \\text{Eu}^{3+}$ (reducing) and $\\text{Ce}^{4+} \\rightarrow \\text{Ce}^{3+}$ (oxidizing).",
    difficulty: "Moderate",
    topic: "Lanthanoid Contraction",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-12",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Mischmetall is a well-known lanthanoid alloy used in lighter flints and magnesium-based alloys. Its approximate composition is:",
    options: [
      "$95\\%$ Copper and $5\\%$ Tin",
      "$95\\%$ Lanthanoid metal and $5\\%$ Iron",
      "$70\\%$ Lanthanoid metal and $30\\%$ Aluminium",
      "$50\\%$ Actinoid metal and $50\\%$ Zinc",
    ],
    correctIndex: 1,
    explanation:
      "Mischmetall consists of about $95\\%$ lanthanoid metal (mainly cerium and lanthanum) and $5\\%$ iron, along with traces of $\\text{S}$, $\\text{C}$, $\\text{Ca}$, and $\\text{Al}$.",
    difficulty: "Moderate",
    topic: "Lanthanoid Contraction",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-13",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In the dichromate ion ($\\text{Cr}_2\\text{O}_7^{2-}$), the number of equivalent terminal $\\text{Cr}\\text{--}\\text{O}$ bonds and the bridging $\\text{Cr}\\text{--}\\text{O}\\text{--}\\text{Cr}$ bond angle are respectively:",
    options: [
      "$6$ equivalent terminal $\\text{Cr}\\text{--}\\text{O}$ bonds and $109.5^\\circ$",
      "$8$ equivalent $\\text{Cr}\\text{--}\\text{O}$ bonds and $180^\\circ$",
      "$6$ equivalent terminal $\\text{Cr}\\text{--}\\text{O}$ bonds and $126^\\circ$",
      "$4$ equivalent terminal $\\text{Cr}\\text{--}\\text{O}$ bonds and $126^\\circ$",
    ],
    correctIndex: 2,
    explanation:
      "The $\\text{Cr}_2\\text{O}_7^{2-}$ ion consists of two $\\text{CrO}_4$ tetrahedra sharing one oxygen atom at a $\\text{Cr}\\text{--}\\text{O}\\text{--}\\text{Cr}$ angle of $126^\\circ$. It has $6$ equivalent terminal $\\text{Cr}\\text{--}\\text{O}$ bonds ($163\\text{ pm}$) and $2$ longer bridging $\\text{Cr}\\text{--}\\text{O}$ bonds ($179\\text{ pm}$).",
    difficulty: "Tricky",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-14",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Why do actinoids exhibit a much wider range of oxidation states than lanthanoids?",
    options: [
      "Actinoids are non-radioactive elements",
      "The $5f$, $6d$, and $7s$ subshells have comparable energies",
      "Actinoid contraction is weaker than lanthanoid contraction",
      "Actinoids have higher electronegativity than transition metals",
    ],
    correctIndex: 1,
    explanation:
      "In actinoids, the energy gap between the $5f$, $6d$, and $7s$ orbitals is very small, allowing electrons from all three subshells to participate in chemical bonding, unlike the deeply buried $4f$ orbitals in lanthanoids.",
    difficulty: "Tricky",
    topic: "Lanthanoid Contraction",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-04-15",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Why is the standard reduction potential $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$ positive, unlike other $3d$ metals?",
    options: [
      "Copper has the lowest enthalpy of atomisation in the $3d$ series",
      "Copper has a very high hydration enthalpy that outweighs its ionization enthalpy",
      "Copper has a negative second ionization enthalpy",
      "The high enthalpy of atomisation and ionization enthalpy ($\\Delta_i H_1 + \\Delta_i H_2$) of copper are not compensated by its hydration enthalpy",
    ],
    correctIndex: 3,
    explanation:
      "Converting $\\text{Cu(s)}$ to $\\text{Cu}^{2+}\\text{(aq)}$ requires a large amount of energy (high $\\Delta_a H^\\circ$ and high $\\Delta_i H_1 + \\Delta_i H_2$), which is not balanced by the hydration enthalpy of $\\text{Cu}^{2+}$. Hence $E^\\circ(\\text{Cu}^{2+}/\\text{Cu})$ is positive.",
    difficulty: "Tricky",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET 2027 Bank",
  },

  // ============================================================================
  // CHAPTER 5: COORDINATION COMPOUNDS (chem-5)
  // ============================================================================
  {
    id: "CHEM-05-01",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "When $1\\text{ mole}$ of $\\text{CoCl}_3 \\cdot 5\\text{NH}_3$ is treated with excess $\\text{AgNO}_3$ solution, $2\\text{ moles}$ of $\\text{AgCl}$ are precipitated. What is the secondary valency of cobalt in this complex?",
    options: ["$4$", "$5$", "$6$", "$3$"],
    correctIndex: 2,
    explanation:
      "Since $2\\text{ moles}$ of $\\text{Cl}^-$ are ionisable, the complex formula is $[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$. Inside the coordination sphere, cobalt is bonded to $5\\ \\text{NH}_3$ ligands and $1\\ \\text{Cl}^-$ ligand, so its secondary valency (coordination number) is $6$.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-02",
    subject: "chemistry",
    chapterId: "chem-5",
    question: "Ethylenediaminetetraacetate ion ($\\text{EDTA}^{4-}$) acts as a:",
    options: [
      "Hexadentate ligand",
      "Tetradentate ligand",
      "Bidentate ligand",
      "Tridentate ligand",
    ],
    correctIndex: 0,
    explanation:
      "$\\text{EDTA}^{4-}$ can coordinate to a central metal ion through two nitrogen atoms and four carboxylate oxygen atoms, making it a hexadentate ligand.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-03",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the correct IUPAC name of $[\\text{Pt(NH}_3)_2\\text{Cl(NH}_2\\text{CH}_3)]\\text{Cl}$?",
    options: [
      "Diamminechlorido(methylamine)platinum(IV) chloride",
      "Chloridodiammine(methanamine)platinum(II) chloride",
      "Diammine(methanamine)chloridoplatinum(II) chloride",
      "Diamminechlorido(methanamine)platinum(II) chloride",
    ],
    correctIndex: 3,
    explanation:
      "The ligands are named alphabetically ignoring multiplicative prefixes: ammine ($\\text{NH}_3$), chlorido ($\\text{Cl}^-$), methanamine ($\\text{NH}_2\\text{CH}_3$). The oxidation state of $\\text{Pt}$ is $+2$ (balanced by two $\\text{Cl}^-$ ions). Hence: diamminechlorido(methanamine)platinum(II) chloride.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-04",
    subject: "chemistry",
    chapterId: "chem-5",
    question: "What is the chemical formula of potassium trioxalatoaluminate(III)?",
    options: [
      "$\\text{K}[\\text{Al(C}_2\\text{O}_4)_3]$",
      "$\\text{K}_3[\\text{Al(C}_2\\text{O}_4)_3]$",
      "$\\text{K}_2[\\text{Al(C}_2\\text{O}_4)_3]$",
      "$\\text{K}_3[\\text{Al(C}_2\\text{O}_4)_2]$",
    ],
    correctIndex: 1,
    explanation:
      "Aluminium in $+3$ oxidation state coordinated to three bidentate oxalate ($\\text{C}_2\\text{O}_4^{2-}$) ligands carries a charge of $+3 + 3(-2) = -3$, balanced by three $\\text{K}^+$ ions: $\\text{K}_3[\\text{Al(C}_2\\text{O}_4)_3]$.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-05",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "The coordination compounds $[\\text{Co(NH}_3)_5(\\text{SO}_4)]\\text{Br}$ and $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$ exhibit which type of structural isomerism?",
    options: [
      "Linkage isomerism",
      "Ionisation isomerism",
      "Coordination isomerism",
      "Solvate isomerism",
    ],
    correctIndex: 1,
    explanation:
      "These two compounds have the same formula but yield different counter-ions in aqueous solution ($\\text{Br}^-$ vs $\\text{SO}_4^{2-}$), which is characteristic of ionisation isomerism.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-06",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the total number of stereoisomers (geometrical and optical) possible for the octahedral complex ion $[\\text{Co(en)}_2\\text{Cl}_2]^+$?",
    options: ["$2$", "$4$", "$3$", "$6$"],
    correctIndex: 2,
    explanation:
      "$[\\text{Co(en)}_2\\text{Cl}_2]^+$ forms two geometrical isomers: trans and cis. The trans isomer has a plane of symmetry and is optically inactive ($1$ isomer). The cis isomer lacks symmetry and exists as a pair of enantiomers ($d$ and $l$, $2$ isomers). Total stereoisomers $= 1 + 2 = 3$.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-07",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "According to Valence Bond Theory, the hybridisation and magnetic nature of $[\\text{Ni(CN)}_4]^{2-}$ ($Z$ of $\\text{Ni} = 28$) are respectively:",
    options: [
      "$dsp^2$, diamagnetic",
      "$sp^3$, paramagnetic",
      "$sp^3$, diamagnetic",
      "$dsp^2$, paramagnetic",
    ],
    correctIndex: 0,
    explanation:
      "$\\text{Ni}^{2+}$ has $3d^8$ configuration. In the presence of strong-field $\\text{CN}^-$ ligands, the two unpaired $3d$ electrons pair up, vacating one $3d$ orbital for $dsp^2$ (square planar) hybridisation with zero unpaired electrons (diamagnetic).",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-08",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following correctly compares $[\\text{Fe(CN)}_6]^{3-}$ and $[\\text{FeF}_6]^{3-}$ ($Z$ of $\\text{Fe} = 26$)?",
    options: [
      "Both complexes are diamagnetic",
      "Both are $d^2sp^3$ inner orbital complexes",
      "$[\\text{Fe(CN)}_6]^{3-}$ has $1$ unpaired electron ($d^2sp^3$), while $[\\text{FeF}_6]^{3-}$ has $5$ unpaired electrons ($sp^3d^2$)",
      "$[\\text{Fe(CN)}_6]^{3-}$ has $5$ unpaired electrons while $[\\text{FeF}_6]^{3-}$ has $1$ unpaired electron",
    ],
    correctIndex: 2,
    explanation:
      "$\\text{Fe}^{3+}$ is $3d^5$. Strong-field $\\text{CN}^-$ causes pairing to $t_{2g}^5 e_g^0$ ($d^2sp^3$, inner orbital, $1$ unpaired electron). Weak-field $\\text{F}^-$ does not pair electrons, leaving $t_{2g}^3 e_g^2$ ($sp^3d^2$, outer orbital, $5$ unpaired electrons).",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-09",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following represents the correct increasing order of crystal field splitting strength of ligands according to the spectrochemical series?",
    options: [
      "$\\text{CN}^- < \\text{NH}_3 < \\text{H}_2\\text{O} < \\text{Cl}^-$",
      "$\\text{Cl}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{CN}^-$",
      "$\\text{H}_2\\text{O} < \\text{Cl}^- < \\text{CN}^- < \\text{NH}_3$",
      "$\\text{Cl}^- < \\text{NH}_3 < \\text{H}_2\\text{O} < \\text{CN}^-$",
    ],
    correctIndex: 1,
    explanation:
      "According to the spectrochemical series, ligand field strength increases in the order: $\\text{I}^- < \\text{Br}^- < \\text{Cl}^- < \\text{F}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$.",
    difficulty: "Easy",
    topic: "Crystal Field Splitting & Color",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-10",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "If the octahedral crystal field splitting energy $\\Delta_o$ for a metal-ligand system is $18,000\\text{ cm}^{-1}$, what is the approximate tetrahedral crystal field splitting energy $\\Delta_t$ for the same metal and ligands?",
    options: [
      "$40,500\\text{ cm}^{-1}$",
      "$9,000\\text{ cm}^{-1}$",
      "$12,000\\text{ cm}^{-1}$",
      "$8,000\\text{ cm}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "For the same metal and ligands at equal metal-ligand distance, $\\Delta_t = \\frac{4}{9}\\Delta_o = \\frac{4}{9} \\times 18,000 = 8,000\\text{ cm}^{-1}$.",
    difficulty: "Moderate",
    topic: "Crystal Field Splitting & Color",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-11",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "In metal carbonyls such as $[\\text{Ni(CO)}_4]$, the $\\text{M}\\text{--}\\text{C}$ $\\pi$-bond (synergic back-bonding) is formed by:",
    options: [
      "Donation of a pair of electrons from a filled metal $d$-orbital into the vacant antibonding $\\pi^*$ orbital of $\\text{CO}$",
      "Donation of a lone pair from oxygen of $\\text{CO}$ into an empty $s$-orbital of the metal",
      "Overlap of filled $p$-orbitals of $\\text{CO}$ with the metal $s$-orbital",
      "Electrostatic attraction between $\\text{Ni}^{2+}$ and $\\text{CO}^{2-}$",
    ],
    correctIndex: 0,
    explanation:
      "In metal carbonyls, $\\text{CO}$ donates a lone pair from carbon to an empty metal orbital ($\\sigma$-bond), and the metal donates electrons from a filled $d$-orbital back into the vacant $\\pi^*$ antibonding orbital of $\\text{CO}$ ($\\pi$-bond).",
    difficulty: "Easy",
    topic: "Valence Bond Theory",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-12",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Arrange the complexes $[\\text{Co(CN)}_6]^{3-}$, $[\\text{Co(NH}_3)_6]^{3+}$, and $[\\text{Co(NH}_3)_5(\\text{H}_2\\text{O})]^{3+}$ in increasing order of the wavelength ($\\lambda$) of light absorbed:",
    options: [
      "$[\\text{Co(NH}_3)_5(\\text{H}_2\\text{O})]^{3+} < [\\text{Co(NH}_3)_6]^{3+} < [\\text{Co(CN)}_6]^{3-}$",
      "$[\\text{Co(CN)}_6]^{3-} < [\\text{Co(NH}_3)_6]^{3+} < [\\text{Co(NH}_3)_5(\\text{H}_2\\text{O})]^{3+}$",
      "$[\\text{Co(NH}_3)_6]^{3+} < [\\text{Co(CN)}_6]^{3-} < [\\text{Co(NH}_3)_5(\\text{H}_2\\text{O})]^{3+}$",
      "$[\\text{Co(CN)}_6]^{3-} < [\\text{Co(NH}_3)_5(\\text{H}_2\\text{O})]^{3+} < [\\text{Co(NH}_3)_6]^{3+}$",
    ],
    correctIndex: 1,
    explanation:
      "Ligand field strength increases as $\\text{H}_2\\text{O} < \\text{NH}_3 < \\text{CN}^-$, so $\\Delta_o$ increases in the order $[\\text{Co(NH}_3)_5(\\text{H}_2\\text{O})]^{3+} < [\\text{Co(NH}_3)_6]^{3+} < [\\text{Co(CN)}_6]^{3-}$. Since $\\Delta_o = \\frac{hc}{\\lambda}$, wavelength absorbed follows the reverse order.",
    difficulty: "Moderate",
    topic: "Crystal Field Splitting & Color",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-13",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What are the crystal field electronic configuration and Crystal Field Stabilization Energy (ignoring pairing energy $P$) for a low-spin $d^5$ octahedral complex?",
    options: [
      "$t_{2g}^3 e_g^2,\\ -0.4\\Delta_o$",
      "$t_{2g}^5 e_g^0,\\ -1.2\\Delta_o$",
      "$t_{2g}^5 e_g^0,\\ -2.0\\Delta_o$",
      "$t_{2g}^4 e_g^1,\\ -1.6\\Delta_o$",
    ],
    correctIndex: 2,
    explanation:
      "In a low-spin $d^5$ octahedral complex ($\\Delta_o > P$), all $5$ electrons occupy the lower $t_{2g}$ orbitals ($t_{2g}^5 e_g^0$). Each $t_{2g}$ electron stabilizes the ion by $-0.4\\Delta_o$, so $\\text{CFSE} = 5 \\times (-0.4\\Delta_o) = -2.0\\Delta_o$.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-14",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "How many geometrical isomers are possible for a square planar complex of the type $[\\text{Mabcd}]$ (where $a, b, c, d$ are four different monodentate ligands)?",
    options: ["$2$", "$4$", "$6$", "$3$"],
    correctIndex: 3,
    explanation:
      "Fixing the position of ligand $a$ in a square planar $[\\text{Mabcd}]$ complex, the ligand placed trans to $a$ can be $b$, $c$, or $d$. Each choice gives a distinct geometrical isomer, so there are $3$ geometrical isomers.",
    difficulty: "Tricky",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-05-15",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following statements regarding the applications of coordination compounds is INCORRECT?",
    options: [
      "$\\text{trans}-[\\text{Pt(NH}_3)_2\\text{Cl}_2]$ is the active isomer used in chemotherapy to inhibit tumour growth",
      "Chlorophyll is a coordination compound of magnesium",
      "Vitamin $\\text{B}_{12}$ (cyanocobalamin) is a coordination compound of cobalt",
      "$\\text{EDTA}$ is used in the estimation of $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ hardness in water",
    ],
    correctIndex: 0,
    explanation:
      "It is the cis-isomer, $\\text{cis}-[\\text{Pt(NH}_3)_2\\text{Cl}_2]$ (cisplatin), that is used effectively in cancer chemotherapy to inhibit tumour growth; the trans-isomer is inactive.",
    difficulty: "Tricky",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET 2027 Bank",
  },
];
