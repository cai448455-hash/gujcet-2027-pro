import { Question } from '../../types/exam';

export const DAY1_CHEM_1_5: Question[] = [
  // ============================================================================
  // CHAPTER 1: SOLUTIONS (chem-1) — 34 Questions
  // ============================================================================
  {
    id: "D1-CHEM-01-01",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the molarity of the resulting solution when $200\\text{ mL}$ of $0.5\\text{ M}$ $\\text{HCl}$ is mixed with $300\\text{ mL}$ of $1.0\\text{ M}$ $\\text{HCl}$?",
    options: ["$0.80\\text{ M}$", "$0.75\\text{ M}$", "$0.65\\text{ M}$", "$0.90\\text{ M}$"],
    correctIndex: 0,
    explanation:
      "Using the mixing formula $M_f = \\frac{M_1 V_1 + M_2 V_2}{V_1 + V_2} = \\frac{0.5 \\times 200 + 1.0 \\times 300}{200 + 300} = \\frac{100 + 300}{500} = \\frac{400}{500} = 0.80\\text{ M}$.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-02",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "The density of a $2\\text{ M}$ aqueous solution of $\\text{NaOH}$ (molar mass $= 40\\text{ g mol}^{-1}$) is $1.28\\text{ g mL}^{-1}$. What is the molality of this solution?",
    options: ["$1.50\\text{ m}$", "$1.67\\text{ m}$", "$2.00\\text{ m}$", "$2.50\\text{ m}$"],
    correctIndex: 1,
    explanation:
      "Using $m = \\frac{1000 M}{1000 d - M \\cdot M_2} = \\frac{1000 \\times 2}{1000(1.28) - 2(40)} = \\frac{2000}{1280 - 80} = \\frac{2000}{1200} = 1.67\\text{ m}$.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-03",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the mole fraction of urea ($\\text{NH}_2\\text{CONH}_2$, molar mass $= 60\\text{ g mol}^{-1}$) in a solution prepared by dissolving $6\\text{ g}$ of urea in $16.2\\text{ g}$ of water?",
    options: ["$0.05$", "$0.15$", "$0.10$", "$0.20$"],
    correctIndex: 2,
    explanation:
      "Moles of urea $n_2 = \\frac{6}{60} = 0.1\\text{ mol}$. Moles of water $n_1 = \\frac{16.2}{18} = 0.9\\text{ mol}$. Mole fraction of urea $x_2 = \\frac{0.1}{0.1 + 0.9} = 0.10$.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-04",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "An aqueous solution of $\\text{NaOH}$ is $20\\%\\text{ (w/w)}$. What is the molality of this solution (molar mass of $\\text{NaOH} = 40\\text{ g mol}^{-1}$)?",
    options: ["$5.00\\text{ m}$", "$5.55\\text{ m}$", "$4.50\\text{ m}$", "$6.25\\text{ m}$"],
    correctIndex: 3,
    explanation:
      "$20\\%\\text{ (w/w)}$ means $20\\text{ g}$ of $\\text{NaOH}$ in $100\\text{ g}$ of solution, so mass of water $= 80\\text{ g} = 0.08\\text{ kg}$. Moles of $\\text{NaOH} = \\frac{20}{40} = 0.5\\text{ mol}$. Therefore, molality $m = \\frac{0.5}{0.08} = 6.25\\text{ m}$.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-05",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which concentration unit is most commonly used to express the concentration of trace pollutants in water or dissolved oxygen in sea water?",
    options: ["Parts per million (ppm)", "Formality", "Normality", "Mole fraction"],
    correctIndex: 0,
    explanation:
      "When a solute is present in trace quantities, it is convenient to express concentration in parts per million (ppm), defined as $\\frac{\\text{Number of parts of the component}}{\\text{Total number of parts of all components}} \\times 10^6$.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-06",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "At $298\\text{ K}$, Henry's law constant $K_H$ values for four gases $P$, $Q$, $R$, and $S$ in water are $144.97$, $76.48$, $34.86$, and $0.416\\text{ kbar}$, respectively. Which gas has the highest solubility in water at the same partial pressure?",
    options: ["Gas $P$", "Gas $S$", "Gas $R$", "Gas $Q$"],
    correctIndex: 1,
    explanation:
      "According to Henry's law ($p = K_H x$), at a given pressure $x = \\frac{p}{K_H}$. Thus, the gas with the lowest $K_H$ value ($0.416\\text{ kbar}$, Gas $S$) has the highest mole fraction and hence the highest solubility.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-07",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A gas $X$ with Henry's law constant $K_H = 50\\text{ kbar}$ is bubbled through $180\\text{ g}$ of water at a partial pressure of $1\\text{ bar}$. Approximately how many millimoles of gas $X$ dissolve in water?",
    options: ["$0.02\\text{ mmol}$", "$2.00\\text{ mmol}$", "$0.20\\text{ mmol}$", "$5.00\\text{ mmol}$"],
    correctIndex: 2,
    explanation:
      "Mole fraction $x = \\frac{p}{K_H} = \\frac{1\\text{ bar}}{50 \\times 10^3\\text{ bar}} = 2 \\times 10^{-5}$. Moles of water $= \\frac{180}{18} = 10\\text{ mol}$. Since $n_{\\text{gas}} \\ll 10$, $n_{\\text{gas}} \\approx x \\times 10 = 2 \\times 10^{-4}\\text{ mol} = 0.20\\text{ mmol}$.",
    difficulty: "Tricky",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-08",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "To avoid the painful medical condition known as 'bends' caused by nitrogen bubbles in blood capillaries, the air tanks used by scuba divers are diluted with:",
    options: ["Argon", "Neon", "Hydrogen", "Helium"],
    correctIndex: 3,
    explanation:
      "Scuba diving tanks are filled with air diluted with helium ($11.7\\%\\text{ He}$, $56.2\\%\\text{ N}_2$, and $32.1\\%\\text{ O}_2$) because helium has very low solubility in blood even at high underwater pressure.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-09",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Why are aquatic species generally more comfortable in cold water than in warm water?",
    options: [
      "$K_H$ for $\\text{O}_2$ increases with rise in temperature, reducing dissolved $\\text{O}_2$",
      "Solubility of $\\text{O}_2$ increases with rise in temperature",
      "$K_H$ for $\\text{O}_2$ decreases with rise in temperature",
      "Vapour pressure of water increases, increasing $\\text{O}_2$ solubility",
    ],
    correctIndex: 0,
    explanation:
      "Dissolution of gas in liquid is exothermic. As temperature rises, $K_H$ increases and solubility of oxygen decreases. Hence cold water retains more dissolved oxygen.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-10",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "At $298\\text{ K}$, the vapour pressures of pure liquids $A$ and $B$ are $300\\text{ mmHg}$ and $500\\text{ mmHg}$, respectively. For an equimolar ideal solution of $A$ and $B$, what is the mole fraction of $A$ in the vapour phase?",
    options: ["$0.500$", "$0.375$", "$0.625$", "$0.250$"],
    correctIndex: 1,
    explanation:
      "For an equimolar mixture, $x_A = x_B = 0.5$. Partial pressures: $p_A = 0.5 \\times 300 = 150\\text{ mmHg}$, $p_B = 0.5 \\times 500 = 250\\text{ mmHg}$. Total pressure $p_{\\text{total}} = 150 + 250 = 400\\text{ mmHg}$. Vapour phase mole fraction $y_A = \\frac{p_A}{p_{\\text{total}}} = \\frac{150}{400} = 0.375$.",
    difficulty: "Moderate",
    topic: "Raoult's Law & Azeotropes",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-11",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "The total vapour pressure (in $\\text{mmHg}$) of an ideal binary mixture of liquids $1$ and $2$ varies with the mole fraction $x_2$ of component $2$ as $p_{\\text{total}} = 120 + 80 x_2$. What are the vapour pressures of pure liquids $1$ and $2$ ($p_1^\\circ$ and $p_2^\\circ$), respectively?",
    options: [
      "$120\\text{ mmHg}$ and $80\\text{ mmHg}$",
      "$80\\text{ mmHg}$ and $120\\text{ mmHg}$",
      "$120\\text{ mmHg}$ and $200\\text{ mmHg}$",
      "$200\\text{ mmHg}$ and $120\\text{ mmHg}$",
    ],
    correctIndex: 2,
    explanation:
      "By Raoult's law, $p_{\\text{total}} = p_1^\\circ + (p_2^\\circ - p_1^\\circ)x_2$. Comparing with $p_{\\text{total}} = 120 + 80 x_2$, we get $p_1^\\circ = 120\\text{ mmHg}$ and $p_2^\\circ - p_1^\\circ = 80 \\implies p_2^\\circ = 200\\text{ mmHg}$.",
    difficulty: "Tricky",
    topic: "Raoult's Law & Azeotropes",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-12",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which of the following pairs of liquids forms an almost ideal solution over the entire range of composition?",
    options: ["Chloroform and acetone", "Ethanol and acetone", "Nitric acid and water", "Bromoethane and chloroethane"],
    correctIndex: 3,
    explanation:
      "Bromoethane and chloroethane have very similar molecular structures and intermolecular forces ($A\\text{--}B \\approx A\\text{--}A \\approx B\\text{--}B$), forming an ideal solution with $\\Delta_{\\text{mix}}H = 0$ and $\\Delta_{\\text{mix}}V = 0$.",
    difficulty: "Easy",
    topic: "Raoult's Law & Azeotropes",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-13",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A mixture of chloroform and acetone shows negative deviation from Raoult's law because:",
    options: [
      "Hydrogen bonding forms between chloroform and acetone molecules",
      "Chloroform molecules repel acetone molecules",
      "$\\Delta_{\\text{mix}}V$ is positive for this mixture",
      "Intermolecular forces between chloroform and acetone are weaker than pure components",
    ],
    correctIndex: 0,
    explanation:
      "Chloroform forms an intermolecular hydrogen bond ($\\text{Cl}_3\\text{C--H} \\cdots \\text{O=C}(\\text{CH}_3)_2$) with acetone, making $A\\text{--}B$ attractions stronger than $A\\text{--}A$ and $B\\text{--}B$, which decreases the escaping tendency and causes negative deviation.",
    difficulty: "Easy",
    topic: "Raoult's Law & Azeotropes",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-14",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "When acetone is added to pure ethanol, which set of thermodynamic signs correctly describes the resulting non-ideal solution?",
    options: [
      "$\\Delta_{\\text{mix}}H < 0,\\; \\Delta_{\\text{mix}}V < 0$",
      "$\\Delta_{\\text{mix}}H > 0,\\; \\Delta_{\\text{mix}}V > 0$",
      "$\\Delta_{\\text{mix}}H = 0,\\; \\Delta_{\\text{mix}}V > 0$",
      "$\\Delta_{\\text{mix}}H > 0,\\; \\Delta_{\\text{mix}}V < 0$",
    ],
    correctIndex: 1,
    explanation:
      "Acetone molecules get between hydrogen-bonded ethanol molecules and break some H-bonds, weakening overall attractions. This leads to positive deviation from Raoult's law with $\\Delta_{\\text{mix}}H > 0$ (endothermic) and $\\Delta_{\\text{mix}}V > 0$ (expansion).",
    difficulty: "Moderate",
    topic: "Raoult's Law & Azeotropes",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-15",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which aqueous mixture forms a maximum boiling azeotrope at a specific composition?",
    options: [
      "$95\\%$ ethanol by volume + $5\\%$ water",
      "Carbon disulphide + acetone",
      "$68\\%$ nitric acid by mass + $32\\%$ water",
      "Benzene + toluene",
    ],
    correctIndex: 2,
    explanation:
      "Solutions showing large negative deviation from Raoult's law form maximum boiling azeotropes. Nitric acid ($68\\%$) and water ($32\\%$) by mass form a maximum boiling azeotrope boiling at $393.5\\text{ K}$.",
    difficulty: "Moderate",
    topic: "Raoult's Law & Azeotropes",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-16",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A binary liquid mixture forms a minimum boiling azeotrope. Which statement is necessarily true about this mixture?",
    options: [
      "It obeys Raoult's law at all temperatures",
      "Its components can be separated completely by fractional distillation",
      "Its vapour phase composition differs from its liquid phase composition at the azeotropic point",
      "It shows a large positive deviation from Raoult's law",
    ],
    correctIndex: 3,
    explanation:
      "Minimum boiling azeotropes arise from large positive deviations from Raoult's law. At the azeotropic composition, liquid and vapour have identical compositions ($x_i = y_i$) and cannot be separated by fractional distillation.",
    difficulty: "Moderate",
    topic: "Raoult's Law & Azeotropes",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-17",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "At a certain temperature, the vapour pressure of pure water is $25.5\\text{ mmHg}$. When $20\\text{ g}$ of a non-volatile, non-electrolyte solute is dissolved in $180\\text{ g}$ of water, the vapour pressure drops to $25.0\\text{ mmHg}$. What is the molar mass of the solute?",
    options: ["$100\\text{ g mol}^{-1}$", "$90\\text{ g mol}^{-1}$", "$80\\text{ g mol}^{-1}$", "$120\\text{ g mol}^{-1}$"],
    correctIndex: 0,
    explanation:
      "Using the exact relation $\\frac{p^\\circ - p_s}{p_s} = \\frac{n_2}{n_1}$, we get $\\frac{25.5 - 25.0}{25.0} = \\frac{20/M_2}{180/18} \\implies \\frac{0.5}{25.0} = \\frac{20/M_2}{10} \\implies 0.02 = \\frac{2}{M_2} \\implies M_2 = 100\\text{ g mol}^{-1}$.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-18",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the SI unit of the molal elevation constant (ebullioscopic constant, $K_b$)?",
    options: [
      "$\\text{K mol kg}^{-1}$",
      "$\\text{K kg mol}^{-1}$",
      "$\\text{K L mol}^{-1}$",
      "$\\text{mol kg}^{-1}\\text{ K}^{-1}$",
    ],
    correctIndex: 1,
    explanation:
      "From $\\Delta T_b = K_b m$, we have $K_b = \\frac{\\Delta T_b}{m} = \\frac{\\text{K}}{\\text{mol kg}^{-1}} = \\text{K kg mol}^{-1}$.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-19",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the boiling point of a $0.5\\text{ m}$ aqueous solution of glucose at $1.013\\text{ bar}$? ($K_b$ for water $= 0.52\\text{ K kg mol}^{-1}$, boiling point of pure water $= 373.15\\text{ K}$)",
    options: ["$372.89\\text{ K}$", "$373.67\\text{ K}$", "$373.41\\text{ K}$", "$374.19\\text{ K}$"],
    correctIndex: 2,
    explanation:
      "Glucose is a non-electrolyte ($i = 1$). Elevation in boiling point $\\Delta T_b = K_b \\cdot m = 0.52 \\times 0.5 = 0.26\\text{ K}$. Hence, $T_b = 373.15 + 0.26 = 373.41\\text{ K}$.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-20",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which expression gives the cryoscopic constant $K_f$ of a solvent in terms of its molar mass $M_1$, normal freezing point $T_f$, and molar enthalpy of fusion $\\Delta_{\\text{fus}}H$?",
    options: [
      "$K_f = \\frac{R M_1 T_f}{1000\\,\\Delta_{\\text{fus}}H}$",
      "$K_f = \\frac{R T_f^2}{1000\\,M_1\\,\\Delta_{\\text{fus}}H}$",
      "$K_f = \\frac{1000\\,R\\,\\Delta_{\\text{fus}}H}{M_1 T_f^2}$",
      "$K_f = \\frac{R M_1 T_f^2}{1000\\,\\Delta_{\\text{fus}}H}$",
    ],
    correctIndex: 3,
    explanation:
      "Thermodynamically, the cryoscopic constant depends solely on solvent properties and is given by $K_f = \\frac{R M_1 T_f^2}{1000\\,\\Delta_{\\text{fus}}H}$ (when $M_1$ is in $\\text{g mol}^{-1}$).",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-21",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "$31\\text{ g}$ of ethylene glycol ($\\text{C}_2\\text{H}_6\\text{O}_2$, molar mass $= 62\\text{ g mol}^{-1}$) is mixed with $500\\text{ g}$ of water. What is the freezing point of the solution? ($K_f$ for water $= 1.86\\text{ K kg mol}^{-1}$)",
    options: ["$-1.86^\\circ\\text{C}$", "$-0.93^\\circ\\text{C}$", "$-3.72^\\circ\\text{C}$", "$-2.48^\\circ\\text{C}$"],
    correctIndex: 0,
    explanation:
      "Moles of ethylene glycol $= \\frac{31}{62} = 0.5\\text{ mol}$. Mass of water $= 0.5\\text{ kg}$. Molality $m = \\frac{0.5}{0.5} = 1.0\\text{ m}$. Therefore $\\Delta T_f = 1.86 \\times 1.0 = 1.86\\text{ K}$, giving $T_f = 0 - 1.86 = -1.86^\\circ\\text{C}$.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-22",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Equal masses of urea ($M = 60\\text{ g mol}^{-1}$) and glucose ($M = 180\\text{ g mol}^{-1}$) are dissolved separately in $1\\text{ kg}$ of water. What is the ratio of the depression in freezing point of the urea solution to that of the glucose solution?",
    options: ["$1 : 3$", "$3 : 1$", "$1 : 1$", "$9 : 1$"],
    correctIndex: 1,
    explanation:
      "For equal mass $w$ in $1\\text{ kg}$ water, $\\Delta T_f \\propto m \\propto \\frac{w}{M}$. Hence $\\frac{\\Delta T_f(\\text{urea})}{\\Delta T_f(\\text{glucose})} = \\frac{M_{\\text{glucose}}}{M_{\\text{urea}}} = \\frac{180}{60} = 3 : 1$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-23",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which colligative property is preferred for determining the molar masses of biomolecules and polymers?",
    options: [
      "Relative lowering of vapour pressure",
      "Elevation of boiling point",
      "Osmotic pressure",
      "Depression of freezing point",
    ],
    correctIndex: 2,
    explanation:
      "Osmotic pressure is measured at room temperature (preventing thermal degradation of biomolecules) and gives a large measurable pressure even for very dilute solutions of high-molar-mass polymers.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-24",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the osmotic pressure of a $500\\text{ mL}$ aqueous solution containing $3.0\\text{ g}$ of urea (molar mass $= 60\\text{ g mol}^{-1}$) at $300\\text{ K}$? ($R = 0.082\\text{ L atm K}^{-1}\\text{ mol}^{-1}$)",
    options: ["$1.23\\text{ atm}$", "$4.92\\text{ atm}$", "$3.69\\text{ atm}$", "$2.46\\text{ atm}$"],
    correctIndex: 3,
    explanation:
      "Moles of urea $n = \\frac{3.0}{60} = 0.05\\text{ mol}$. Volume $V = 0.5\\text{ L}$, so $C = \\frac{0.05}{0.5} = 0.1\\text{ M}$. Using $\\Pi = CRT = 0.1 \\times 0.082 \\times 300 = 2.46\\text{ atm}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-25",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Human red blood cells have an osmotic pressure equivalent to $0.9\\%\\text{ (m/V)}$ $\\text{NaCl}$ solution. If blood cells are placed in a $1.5\\%\\text{ (m/V)}$ $\\text{NaCl}$ solution, they will:",
    options: ["Shrink due to water flowing out", "Remain unchanged in volume", "Swell and burst", "Undergo reverse osmosis"],
    correctIndex: 0,
    explanation:
      "A $1.5\\%\\text{ (m/V)}$ $\\text{NaCl}$ solution is hypertonic relative to blood cells ($0.9\\%$). Water flows out of the cells into the concentrated external solution, causing the cells to shrink.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-26",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "In the desalination of sea water by reverse osmosis, which polymer film is commonly used as the semipermeable membrane?",
    options: [
      "Polyvinyl chloride",
      "Cellulose acetate",
      "Polytetrafluoroethylene",
      "Bakelite",
    ],
    correctIndex: 1,
    explanation:
      "Cellulose acetate placed over a suitable support is semipermeable to water while impermeable to the dissolved salts and impurities in sea water.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-27",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Assuming $100\\%$ dissociation in dilute aqueous solution, what is the value of the van't Hoff factor $i$ for $\\text{K}_4[\\text{Fe(CN)}_6]$?",
    options: ["$2$", "$4$", "$5$", "$11$"],
    correctIndex: 2,
    explanation:
      "$\\text{K}_4[\\text{Fe(CN)}_6]$ dissociates in water as $\\text{K}_4[\\text{Fe(CN)}_6] \\to 4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$, yielding $4 + 1 = 5$ ions per formula unit. Hence $i = 5$.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-28",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A $0.1\\text{ M}$ aqueous solution of $\\text{BaCl}_2$ is $80\\%$ ionized at $298\\text{ K}$. What is its van't Hoff factor $i$?",
    options: ["$1.8$", "$2.4$", "$3.0$", "$2.6$"],
    correctIndex: 3,
    explanation:
      "$\\text{BaCl}_2 \\to \\text{Ba}^{2+} + 2\\text{Cl}^-$ gives $n = 3$ ions. With $\\alpha = 0.8$, $i = 1 + (n - 1)\\alpha = 1 + (3 - 1)(0.8) = 1 + 1.6 = 2.6$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-29",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Acetic acid ($\\text{CH}_3\\text{COOH}$, normal molar mass $= 60\\text{ g mol}^{-1}$) dimerizes in benzene to the extent of $80\\%$. What is the observed (abnormal) molar mass of acetic acid in this solution?",
    options: ["$100\\text{ g mol}^{-1}$", "$75\\text{ g mol}^{-1}$", "$36\\text{ g mol}^{-1}$", "$120\\text{ g mol}^{-1}$"],
    correctIndex: 0,
    explanation:
      "For dimerization ($n = 2$) with $\\alpha = 0.8$, $i = 1 + \\left(\\frac{1}{2} - 1\\right)\\alpha = 1 - \\frac{0.8}{2} = 0.6$. Thus, $M_{\\text{obs}} = \\frac{M_{\\text{normal}}}{i} = \\frac{60}{0.6} = 100\\text{ g mol}^{-1}$.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-30",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which of the following $0.1\\text{ m}$ aqueous solutions will exhibit the highest boiling point, assuming complete dissociation of electrolytes?",
    options: [
      "$0.1\\text{ m}$ glucose",
      "$0.1\\text{ m}$ $\\text{Al}_2(\\text{SO}_4)_3$",
      "$0.1\\text{ m}$ $\\text{CaCl}_2$",
      "$0.1\\text{ m}$ $\\text{NaCl}$",
    ],
    correctIndex: 1,
    explanation:
      "$\\Delta T_b = i K_b m$. Since molality $m$ is identical ($0.1\\text{ m}$), the solution with the highest van't Hoff factor $i$ has the highest boiling point. $\\text{Al}_2(\\text{SO}_4)_3$ gives $i = 5$ ($2\\text{Al}^{3+} + 3\\text{SO}_4^{2-}$), which is the largest.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-31",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Among the following $0.1\\text{ M}$ aqueous solutions, which one has the highest freezing point (assuming complete ionization of electrolytes)?",
    options: [
      "$0.1\\text{ M}$ $\\text{FeCl}_3$",
      "$0.1\\text{ M}$ $\\text{Na}_2\\text{SO}_4$",
      "$0.1\\text{ M}$ sucrose",
      "$0.1\\text{ M}$ $\\text{KCl}$",
    ],
    correctIndex: 2,
    explanation:
      "Freezing point $T_f = T_f^\\circ - \\Delta T_f = T_f^\\circ - i K_f m$. The highest freezing point corresponds to the smallest freezing point depression $\\Delta T_f$, i.e., the lowest value of $i$. Sucrose ($i = 1$) has the lowest $i$, hence the highest freezing point.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-01-32",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "At $298\\text{ K}$, a $0.1\\text{ M}$ aqueous solution of urea is isotonic with which of the following aqueous solutions (assuming complete dissociation of salts)?",
    options: [
      "$0.1\\text{ M}$ $\\text{NaCl}$",
      "$0.1\\text{ M}$ $\\text{K}_2\\text{SO}_4$",
      "$0.05\\text{ M}$ $\\text{CaCl}_2$",
      "$0.05\\text{ M}$ $\\text{NaCl}$",
    ],
    correctIndex: 3,
    explanation:
      "Isotonic solutions have the same effective molarity ($i \\times C$). For $0.1\\text{ M}$ urea, $i \\times C = 1 \\times 0.1 = 0.1\\text{ M}$. For $0.05\\text{ M}$ $\\text{NaCl}$, $i = 2$, so $i \\times C = 2 \\times 0.05 = 0.1\\text{ M}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-33",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A $0.1\\text{ m}$ aqueous solution of a weak monobasic acid $\\text{HA}$ freezes at $-0.2232^\\circ\\text{C}$. What is its percentage degree of dissociation in this solution? ($K_f$ for water $= 1.86\\text{ K kg mol}^{-1}$)",
    options: ["$20\\%$", "$15\\%$", "$10\\%$", "$25\\%$"],
    correctIndex: 0,
    explanation:
      "$\\Delta T_f = 0 - (-0.2232) = 0.2232\\text{ K}$. From $\\Delta T_f = i K_f m$, we get $i = \\frac{0.2232}{1.86 \\times 0.1} = 1.2$. For a monobasic acid ($n = 2$), $\\alpha = i - 1 = 1.2 - 1 = 0.2 = 20\\%$.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-01-34",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Dissolution of ammonium chloride ($\\text{NH}_4\\text{Cl}$) in water is an endothermic process ($\\Delta_{\\text{sol}}H > 0$). According to Le Chatelier's principle, how does its solubility in water change with an increase in temperature?",
    options: ["Decreases", "Increases", "Remains constant", "First decreases then becomes zero"],
    correctIndex: 1,
    explanation:
      "In a nearly saturated solution, if the dissolution process is endothermic ($\\Delta_{\\text{sol}}H > 0$), increasing the temperature shifts the equilibrium towards dissolution, thereby increasing solubility.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027 Daily",
  },

  // ============================================================================
  // CHAPTER 2: ELECTROCHEMISTRY (chem-2) — 34 Questions
  // ============================================================================
  {
    id: "D1-CHEM-02-01",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "In a Daniell cell ($\\text{Zn} | \\text{Zn}^{2+} || \\text{Cu}^{2+} | \\text{Cu}$, $E^\\circ_{\\text{cell}} = 1.1\\text{ V}$), what happens when an external opposing potential $E_{\\text{ext}} > 1.1\\text{ V}$ is applied?",
    options: [
      "No current flows and no chemical reaction occurs",
      "Zinc deposits at the zinc electrode and copper dissolves at the copper electrode",
      "Electrons flow from zinc electrode to copper electrode",
      "Current flows from zinc to copper inside the external circuit",
    ],
    correctIndex: 1,
    explanation:
      "When $E_{\\text{ext}} > 1.1\\text{ V}$, the Daniell cell functions as an electrolytic cell: the reaction reverses so $\\text{Zn}^{2+}$ is reduced to $\\text{Zn}$ at the zinc electrode and $\\text{Cu}$ is oxidized to $\\text{Cu}^{2+}$ at the copper electrode.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-02",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "What is the primary function of a salt bridge in a galvanic cell?",
    options: [
      "To supply electrons to the cathode",
      "To increase the standard reduction potential of the anode",
      "To prevent mixing of the two solutions while maintaining electrical neutrality",
      "To act as a catalyst for the redox reaction",
    ],
    correctIndex: 2,
    explanation:
      "A salt bridge connects the two half-cells internally, allowing migration of inert ions to maintain electrical neutrality in both solutions and minimize liquid junction potential without mixing the bulk electrolytes.",
    difficulty: "Easy",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-03",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V}$ and $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = +0.80\\text{ V}$, what is the standard EMF of the galvanic cell $\\text{Zn}(s)|\\text{Zn}^{2+}(1\\text{ M})||\\text{Ag}^+(1\\text{ M})|\\text{Ag}(s)$?",
    options: ["$+0.04\\text{ V}$", "$-1.56\\text{ V}$", "$+2.36\\text{ V}$", "$+1.56\\text{ V}$"],
    correctIndex: 3,
    explanation:
      "$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = E^\\circ_{\\text{Ag}^+/\\text{Ag}} - E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = 0.80 - (-0.76) = +1.56\\text{ V}$.",
    difficulty: "Easy",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-04",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Standard reduction potentials of three metals $X$, $Y$, and $Z$ are $+0.52\\text{ V}$, $-2.87\\text{ V}$, and $-0.44\\text{ V}$, respectively. What is the correct decreasing order of their reducing power?",
    options: ["$Y > Z > X$", "$X > Z > Y$", "$Z > Y > X$", "$Y > X > Z$"],
    correctIndex: 0,
    explanation:
      "Lower (more negative) the standard reduction potential, stronger is the reducing agent. Since $-2.87 < -0.44 < +0.52$, the decreasing order of reducing power is $Y > Z > X$.",
    difficulty: "Easy",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-05",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Calculate the EMF of the cell $\\text{Mg}(s)|\\text{Mg}^{2+}(0.001\\text{ M})||\\text{Cu}^{2+}(0.0001\\text{ M})|\\text{Cu}(s)$ at $298\\text{ K}$, given $E^\\circ_{\\text{cell}} = 2.71\\text{ V}$. (Use $\\frac{2.303 RT}{F} = 0.059\\text{ V}$)",
    options: ["$2.651\\text{ V}$", "$2.6805\\text{ V}$", "$2.7395\\text{ V}$", "$2.769\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "Cell reaction: $\\text{Mg} + \\text{Cu}^{2+} \\to \\text{Mg}^{2+} + \\text{Cu}$ ($n = 2$). Using Nernst equation: $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.059}{2}\\log\\frac{[\\text{Mg}^{2+}]}{[\\text{Cu}^{2+}]} = 2.71 - 0.0295\\log\\frac{10^{-3}}{10^{-4}} = 2.71 - 0.0295(1) = 2.6805\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-06",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "What is the reduction potential of a hydrogen electrode at $298\\text{ K}$ when $\\text{H}_2$ gas at $1\\text{ bar}$ is bubbled through an aqueous solution of $\\text{pH} = 4$?",
    options: ["$+0.236\\text{ V}$", "$-0.118\\text{ V}$", "$-0.236\\text{ V}$", "$-0.059\\text{ V}$"],
    correctIndex: 2,
    explanation:
      "For $2\\text{H}^+ + 2e^- \\to \\text{H}_2(g)$, $E_{\\text{H}^+/\\text{H}_2} = 0 - \\frac{0.059}{2}\\log\\frac{p_{\\text{H}_2}}{[\\text{H}^+]^2} = -0.059\\,\\text{pH} = -0.059 \\times 4 = -0.236\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-07",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "For a cell reaction involving a two-electron transfer ($n = 2$) at $298\\text{ K}$, $E^\\circ_{\\text{cell}} = 0.295\\text{ V}$. What is the equilibrium constant $K_c$ of the reaction?",
    options: ["$10^5$", "$10^{20}$", "$10^{15}$", "$10^{10}$"],
    correctIndex: 3,
    explanation:
      "At equilibrium, $\\log K_c = \\frac{n E^\\circ_{\\text{cell}}}{0.059} = \\frac{2 \\times 0.295}{0.059} = \\frac{0.590}{0.059} = 10$. Therefore, $K_c = 10^{10}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-08",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "What is the standard Gibbs energy change $\\Delta_r G^\\circ$ for the Daniell cell reaction $\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\to \\text{Zn}^{2+}(aq) + \\text{Cu}(s)$, given $E^\\circ_{\\text{cell}} = 1.1\\text{ V}$ and $1\\text{ F} = 96500\\text{ C mol}^{-1}$?",
    options: ["$-212.30\\text{ kJ mol}^{-1}$", "$-106.15\\text{ kJ mol}^{-1}$", "$+212.30\\text{ kJ mol}^{-1}$", "$-424.60\\text{ kJ mol}^{-1}$"],
    correctIndex: 0,
    explanation:
      "$\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -2 \\times 96500 \\times 1.1\\text{ J mol}^{-1} = -212300\\text{ J mol}^{-1} = -212.30\\text{ kJ mol}^{-1}$.",
    difficulty: "Easy",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-09",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$ and $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}^+} = +0.16\\text{ V}$, what is the value of $E^\\circ_{\\text{Cu}^+/\\text{Cu}}$?",
    options: ["$+0.18\\text{ V}$", "$+0.52\\text{ V}$", "$+0.50\\text{ V}$", "$+0.25\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "Using $\\Delta G^\\circ$ additivity: $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$ ($\\Delta G_1^\\circ = -2F(0.34)$) minus $\\text{Cu}^{2+} + e^- \\to \\text{Cu}^+$ ($\\Delta G_2^\\circ = -1F(0.16)$) gives $\\text{Cu}^+ + e^- \\to \\text{Cu}$ ($\\Delta G_3^\\circ = -1F E_3^\\circ$). Thus, $-E_3^\\circ = -0.68 - (-0.16) = -0.52 \\implies E_3^\\circ = +0.52\\text{ V}$.",
    difficulty: "Tricky",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-10",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Why is an alternating current (AC) source used instead of direct current (DC) while measuring the resistance of an ionic solution in a conductivity cell using a Wheatstone bridge?",
    options: [
      "AC increases the ionic mobility of ions",
      "AC eliminates the need for a cell constant",
      "DC changes the composition of the solution due to electrolysis",
      "DC cannot pass through platinum electrodes",
    ],
    correctIndex: 2,
    explanation:
      "Passing direct current through an ionic solution causes electrolysis, which alters the concentration of ions near the electrodes and polarizes the electrodes. Using an AC source prevents electrolysis.",
    difficulty: "Easy",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-11",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "What are the units of conductivity ($\\kappa$) and molar conductivity ($\\Lambda_m$) in the commonly used CGS-derived system?",
    options: [
      "$\\Omega\\text{ cm}^{-1}$ and $\\text{S cm}^2\\text{ mol}$",
      "$\\text{S cm}$ and $\\text{S cm}^{-2}\\text{ mol}^{-1}$",
      "$\\text{S cm}^{-2}$ and $\\text{S cm mol}^{-1}$",
      "$\\text{S cm}^{-1}$ and $\\text{S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "Conductivity $\\kappa = \\frac{1}{R} \\cdot \\frac{l}{A}$ has units $\\text{S cm}^{-1}$. Molar conductivity $\\Lambda_m = \\frac{1000\\kappa}{M}$ has units $\\text{S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Easy",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-12",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "The resistance of a $0.02\\text{ M}$ $\\text{KCl}$ solution in a conductivity cell having cell constant $0.276\\text{ cm}^{-1}$ is $100\\;\\Omega$. What is the molar conductivity ($\\Lambda_m$) of this solution?",
    options: [
      "$138.0\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$69.0\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$13.8\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$276.0\\text{ S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 0,
    explanation:
      "Conductivity $\\kappa = \\frac{G^*}{R} = \\frac{0.276}{100} = 0.00276\\text{ S cm}^{-1}$. Molar conductivity $\\Lambda_m = \\frac{1000 \\kappa}{M} = \\frac{1000 \\times 0.00276}{0.02} = \\frac{2.76}{0.02} = 138.0\\text{ S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-13",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "How do conductivity ($\\kappa$) and molar conductivity ($\\Lambda_m$) of an electrolyte solution change on dilution?",
    options: [
      "Both $\\kappa$ and $\\Lambda_m$ increase",
      "$\\kappa$ decreases while $\\Lambda_m$ increases",
      "Both $\\kappa$ and $\\Lambda_m$ decrease",
      "$\\kappa$ increases while $\\Lambda_m$ decreases",
    ],
    correctIndex: 1,
    explanation:
      "On dilution, the number of ions per unit volume decreases, so conductivity ($\\kappa$) always decreases. However, total volume containing $1\\text{ mol}$ of electrolyte increases (and interionic attraction decreases / dissociation increases), so $\\Lambda_m = \\kappa V$ increases.",
    difficulty: "Easy",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-14",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "For a strong electrolyte, the variation of molar conductivity with concentration is given by $\\Lambda_m = \\Lambda_m^\\circ - A c^{1/2}$. Which pair of electrolytes has the same value of the constant $A$ in a given solvent and temperature?",
    options: [
      "$\\text{NaCl}$ and $\\text{CaCl}_2$",
      "$\\text{MgSO}_4$ and $\\text{KCl}$",
      "$\\text{NaCl}$ and $\\text{KBr}$",
      "$\\text{CaCl}_2$ and $\\text{MgSO}_4$",
    ],
    correctIndex: 2,
    explanation:
      "The Debye-Hückel-Onsager slope $A$ depends on the charge type of the electrolyte ($1\\text{--}1$, $2\\text{--}1$, $2\\text{--}2$, etc.). Both $\\text{NaCl}$ and $\\text{KBr}$ are $1\\text{--}1$ electrolytes, so they have the same value of $A$.",
    difficulty: "Tricky",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-15",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Why cannot $\\Lambda_m^\\circ$ for a weak electrolyte like acetic acid be obtained accurately by extrapolating the $\\Lambda_m$ vs $c^{1/2}$ plot to zero concentration?",
    options: [
      "Weak electrolytes do not conduct electricity at low concentration",
      "Hydrolysis of water stops ionic migration",
      "Activity coefficient becomes zero at zero concentration",
      "$\\Lambda_m$ increases very steeply near zero concentration due to a rapid rise in degree of dissociation",
    ],
    correctIndex: 3,
    explanation:
      "For weak electrolytes, the degree of dissociation $\\alpha$ increases sharply upon high dilution, causing $\\Lambda_m$ to curve steeply upwards near $c \\to 0$ and making linear extrapolation impossible.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-16",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given $\\Lambda_m^\\circ(\\text{HCl}) = 426$, $\\Lambda_m^\\circ(\\text{NaCl}) = 126$, and $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) = 91\\text{ S cm}^2\\text{ mol}^{-1}$ at $298\\text{ K}$. What is $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$?",
    options: [
      "$391\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$209\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$461\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$643\\text{ S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 0,
    explanation:
      "By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{HCl}) + \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) - \\Lambda_m^\\circ(\\text{NaCl}) = 426 + 91 - 126 = 391\\text{ S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Easy",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-17",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "At $298\\text{ K}$, the molar conductivity of a $0.01\\text{ M}$ $\\text{CH}_3\\text{COOH}$ solution is $19.55\\text{ S cm}^2\\text{ mol}^{-1}$ and $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = 391\\text{ S cm}^2\\text{ mol}^{-1}$. What is the degree of dissociation ($\\alpha$) of acetic acid?",
    options: ["$0.02$", "$0.05$", "$0.10$", "$0.20$"],
    correctIndex: 1,
    explanation:
      "The degree of dissociation is $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ} = \\frac{19.55}{391} = 0.05$.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-18",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Which equation correctly expresses the dissociation constant $K_a$ of a weak monobasic acid $\\text{HA}$ of molarity $c$ in terms of $\\Lambda_m$ and $\\Lambda_m^\\circ$?",
    options: [
      "$K_a = \\frac{c\\,\\Lambda_m}{\\Lambda_m^\\circ - \\Lambda_m}$",
      "$K_a = \\frac{c\\,(\\Lambda_m^\\circ)^2}{\\Lambda_m(\\Lambda_m^\\circ - \\Lambda_m)}$",
      "$K_a = \\frac{c\\,\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}$",
      "$K_a = \\frac{\\Lambda_m^2}{c\\,\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}$",
    ],
    correctIndex: 2,
    explanation:
      "Substituting $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}$ into Ostwald's dilution law $K_a = \\frac{c\\alpha^2}{1 - \\alpha}$ yields $K_a = \\frac{c\\,\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}$.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-19",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "How many Faradays of electricity are required to reduce $1\\text{ mol}$ of $\\text{MnO}_4^-$ to $\\text{Mn}^{2+}$ in acidic medium?",
    options: ["$2\\text{ F}$", "$3\\text{ F}$", "$7\\text{ F}$", "$5\\text{ F}$"],
    correctIndex: 3,
    explanation:
      "In the half-reaction $\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$, $1\\text{ mol}$ of $\\text{MnO}_4^-$ requires $5\\text{ mol}$ of electrons, i.e., $5\\text{ F}$ of charge.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-20",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "A steady current of $2\\text{ A}$ is passed through an aqueous $\\text{CuSO}_4$ solution for $965\\text{ s}$. What mass of copper is deposited at the cathode? (Atomic mass of $\\text{Cu} = 63.5\\text{ g mol}^{-1}$, $1\\text{ F} = 96500\\text{ C mol}^{-1}$)",
    options: ["$0.635\\text{ g}$", "$0.3175\\text{ g}$", "$1.270\\text{ g}$", "$3.175\\text{ g}$"],
    correctIndex: 0,
    explanation:
      "Total charge $Q = I \\cdot t = 2 \\times 965 = 1930\\text{ C} = \\frac{1930}{96500} = 0.02\\text{ F}$. Since $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$, moles of Cu deposited $= \\frac{0.02}{2} = 0.01\\text{ mol}$, so mass $= 0.01 \\times 63.5 = 0.635\\text{ g}$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-21",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Two electrolytic cells containing aqueous $\\text{AgNO}_3$ and molten $\\text{Al}_2\\text{O}_3$ are connected in series. When the same quantity of electricity deposits $1.08\\text{ g}$ of silver ($\\text{Ag} = 108$), what mass of aluminium ($\\text{Al} = 27$) is deposited?",
    options: ["$0.27\\text{ g}$", "$0.09\\text{ g}$", "$0.54\\text{ g}$", "$0.81\\text{ g}$"],
    correctIndex: 1,
    explanation:
      "By Faraday's second law, $\\frac{W_{\\text{Al}}}{W_{\\text{Ag}}} = \\frac{E_{\\text{Al}}}{E_{\\text{Ag}}}$. Here $E_{\\text{Ag}} = \\frac{108}{1} = 108$ and $E_{\\text{Al}} = \\frac{27}{3} = 9$. Thus $W_{\\text{Al}} = 1.08 \\times \\frac{9}{108} = 0.09\\text{ g}$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-22",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "During the electrolysis of an aqueous solution of $\\text{NaCl}$ using inert platinum electrodes, the products obtained at the cathode and anode are, respectively:",
    options: [
      "$\\text{Na}$ and $\\text{Cl}_2$",
      "$\\text{H}_2$ and $\\text{O}_2$",
      "$\\text{H}_2$ and $\\text{Cl}_2$",
      "$\\text{Na}$ and $\\text{O}_2$",
    ],
    correctIndex: 2,
    explanation:
      "At the cathode, reduction of water ($E^\\circ = -0.83\\text{ V}$) is preferred over $\\text{Na}^+$ ($E^\\circ = -2.71\\text{ V}$), evolving $\\text{H}_2$. At the anode, oxidation of $\\text{Cl}^-$ to $\\text{Cl}_2$ occurs due to overpotential of $\\text{O}_2$.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-23",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "When concentrated sulphuric acid is electrolysed using platinum electrodes at high current density, what is formed at the anode?",
    options: [
      "$\\text{H}_2$ gas",
      "$\\text{SO}_2$ gas",
      "Sulphur trioxide ($\\text{SO}_3$)",
      "Peroxodisulphate ion ($\\text{S}_2\\text{O}_8^{2-}$)",
    ],
    correctIndex: 3,
    explanation:
      "For dilute $\\text{H}_2\\text{SO}_4$, water is oxidized to $\\text{O}_2$ at the anode; however, at higher concentrations of $\\text{H}_2\\text{SO}_4$, $\\text{SO}_4^{2-}$ ions are oxidized at the anode to peroxodisulphate ($2\\text{SO}_4^{2-} \\to \\text{S}_2\\text{O}_8^{2-} + 2e^-$).",
    difficulty: "Tricky",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-24",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "What are the products formed during the electrolysis of aqueous $\\text{CuSO}_4$ using copper electrodes?",
    options: [
      "$\\text{Cu}$ deposits at cathode and $\\text{Cu}$ dissolves from anode",
      "$\\text{H}_2$ evolves at cathode and $\\text{O}_2$ evolves at anode",
      "$\\text{Cu}$ deposits at cathode and $\\text{O}_2$ evolves at anode",
      "$\\text{H}_2$ evolves at cathode and $\\text{Cu}$ dissolves from anode",
    ],
    correctIndex: 0,
    explanation:
      "With active copper electrodes, $\\text{Cu}^{2+}$ is reduced to $\\text{Cu}$ at the cathode, while the copper anode itself is oxidized to $\\text{Cu}^{2+}$ (basis of electrolytic refining of copper).",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-25",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "In a dry cell (Leclanché cell), what is the oxidation state of manganese in the product formed at the cathode?",
    options: ["$+2$", "$+3$", "$+4$", "$+7$"],
    correctIndex: 1,
    explanation:
      "At the cathode of a dry cell, $\\text{MnO}_2$ ($+4$) is reduced according to $\\text{MnO}_2 + \\text{NH}_4^+ + e^- \\to \\text{MnO(OH)} + \\text{NH}_3$. In $\\text{MnO(OH)}$, the oxidation state of $\\text{Mn}$ is $+3$.",
    difficulty: "Tricky",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-26",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Why does a mercury cell provide a constant cell potential ($\\approx 1.35\\text{ V}$) throughout its entire lifetime?",
    options: [
      "It uses an acidic electrolyte of constant pH",
      "Mercury is a liquid metal with infinite conductivity",
      "The overall cell reaction does not involve any ion in solution whose concentration changes",
      "It is a rechargeable secondary battery",
    ],
    correctIndex: 2,
    explanation:
      "The overall reaction in a mercury cell is $\\text{Zn(Hg)} + \\text{HgO}(s) \\to \\text{ZnO}(s) + \\text{Hg}(l)$. Since no dissolved ion appears in the overall equation, the cell potential remains constant at $1.35\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-27",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "During the discharging of a lead storage battery, which statement is true?",
    options: [
      "$\\text{PbSO}_4$ is converted to $\\text{Pb}$ at the anode",
      "Concentration of $\\text{H}_2\\text{SO}_4$ increases",
      "$\\text{PbO}_2$ acts as the anode",
      "Both electrodes become coated with $\\text{PbSO}_4$ and $\\text{H}_2\\text{SO}_4$ is consumed",
    ],
    correctIndex: 3,
    explanation:
      "Overall discharging reaction: $\\text{Pb}(s) + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq) \\to 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(l)$. Both electrodes form $\\text{PbSO}_4$ and sulphuric acid is consumed.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-02-28",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "What is the approximate percentage (by mass) of aqueous sulphuric acid solution used as electrolyte in a fully charged lead storage battery?",
    options: ["$38\\%$", "$22\\%$", "$10\\%$", "$68\\%$"],
    correctIndex: 0,
    explanation:
      "A lead storage battery uses a $38\\%$ solution of sulphuric acid ($\\text{H}_2\\text{SO}_4$) as the electrolyte.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-29",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "In a $\\text{H}_2\\text{--O}_2$ fuel cell operating with concentrated aqueous $\\text{NaOH}$ electrolyte, which reaction occurs at the anode?",
    options: [
      "$\\text{O}_2(g) + 2\\text{H}_2\\text{O}(l) + 4e^- \\to 4\\text{OH}^-(aq)$",
      "$2\\text{H}_2(g) + 4\\text{OH}^-(aq) \\to 4\\text{H}_2\\text{O}(l) + 4e^-$",
      "$\\text{H}_2(g) \\to 2\\text{H}^+(aq) + 2e^-$",
      "$4\\text{OH}^-(aq) \\to \\text{O}_2(g) + 2\\text{H}_2\\text{O}(l) + 4e^-$",
    ],
    correctIndex: 1,
    explanation:
      "In the alkaline $\\text{H}_2\\text{--O}_2$ fuel cell, hydrogen is oxidized at the anode in presence of $\\text{OH}^-$: $2\\text{H}_2(g) + 4\\text{OH}^-(aq) \\to 4\\text{H}_2\\text{O}(l) + 4e^-$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-30",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "During the rusting of iron in moist air, which half-reaction occurs at the cathodic spot on the iron surface?",
    options: [
      "$\\text{Fe}(s) \\to \\text{Fe}^{2+}(aq) + 2e^-$",
      "$2\\text{H}_2\\text{O}(l) + 2e^- \\to \\text{H}_2(g) + 2\\text{OH}^-(aq)$",
      "$\\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^- \\to 2\\text{H}_2\\text{O}(l)$",
      "$\\text{Fe}^{2+}(aq) \\to \\text{Fe}^{3+}(aq) + e^-$",
    ],
    correctIndex: 2,
    explanation:
      "In corrosion of iron, oxidation of Fe to $\\text{Fe}^{2+}$ occurs at the anode, while dissolved oxygen is reduced in presence of $\\text{H}^+$ at the cathode: $\\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^- \\to 2\\text{H}_2\\text{O}(l)$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-31",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Which metal is commonly used as a sacrificial anode to protect underground iron pipes from rusting?",
    options: ["Copper", "Tin", "Nickel", "Magnesium"],
    correctIndex: 3,
    explanation:
      "A metal with a lower (more negative) reduction potential than iron ($-0.44\\text{ V}$), such as magnesium ($-2.36\\text{ V}$) or zinc ($-0.76\\text{ V}$), oxidizes preferentially and acts as a sacrificial anode.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-32",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "How many coulombs of electricity are required to produce $20\\text{ g}$ of calcium from molten $\\text{CaCl}_2$? (Atomic mass of $\\text{Ca} = 40\\text{ g mol}^{-1}$)",
    options: ["$1.0\\text{ F}$", "$0.5\\text{ F}$", "$2.0\\text{ F}$", "$4.0\\text{ F}$"],
    correctIndex: 0,
    explanation:
      "Moles of $\\text{Ca} = \\frac{20}{40} = 0.5\\text{ mol}$. Since $\\text{Ca}^{2+} + 2e^- \\to \\text{Ca}$, $1\\text{ mol}$ of $\\text{Ca}$ needs $2\\text{ F}$, so $0.5\\text{ mol}$ of $\\text{Ca}$ requires $0.5 \\times 2 = 1.0\\text{ F}$.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-33",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "For the cell $\\text{Pt}(s)|\\text{H}_2(g, 1\\text{ bar})|\\text{H}^+(aq, 0.01\\text{ M})||\\text{H}^+(aq, 1\\text{ M})|\\text{H}_2(g, 1\\text{ bar})|\\text{Pt}(s)$ at $298\\text{ K}$, what is the cell EMF?",
    options: ["$0.00\\text{ V}$", "$+0.118\\text{ V}$", "$+0.059\\text{ V}$", "$-0.118\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "This is a concentration cell with $E^\\circ_{\\text{cell}} = 0$ and $n = 2$ (for $2\\text{H}^+_{\\text{cathode}} \\to 2\\text{H}^+_{\\text{anode}}$). $E_{\\text{cell}} = \\frac{0.059}{2}\\log\\left(\\frac{[\\text{H}^+]_{\\text{cathode}}}{[\\text{H}^+]_{\\text{anode}}}\\right)^2 = 0.059\\log\\frac{1}{0.01} = 0.059 \\times 2 = +0.118\\text{ V}$.",
    difficulty: "Tricky",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-02-34",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "In the rechargeable nickel-cadmium cell, which substance acts as the anode and which acts as the cathode during discharge?",
    options: [
      "Anode: $\\text{NiO}_2$; Cathode: $\\text{Cd}$",
      "Anode: $\\text{Cd(OH)}_2$; Cathode: $\\text{Ni}$",
      "Anode: $\\text{Cd}$; Cathode: $\\text{Ni(OH)}_3$",
      "Anode: $\\text{Zn}$; Cathode: $\\text{NiO}_2$",
    ],
    correctIndex: 2,
    explanation:
      "In a Ni-Cd cell, cadmium metal serves as the anode (oxidized to $\\text{Cd(OH)}_2$) and a metal grid containing $\\text{Ni(OH)}_3$ (or $\\text{NiO(OH)}$) serves as the cathode (reduced to $\\text{Ni(OH)}_2$).",
    difficulty: "Tricky",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027 Daily",
  },

  // ============================================================================
  // CHAPTER 3: CHEMICAL KINETICS (chem-3) — 34 Questions
  // ============================================================================
  {
    id: "D1-CHEM-03-01",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the reaction $2\\text{N}_2\\text{O}_5(g) \\to 4\\text{NO}_2(g) + \\text{O}_2(g)$, if the rate of formation of $\\text{NO}_2$ is $2.8 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$, what is the rate of disappearance of $\\text{N}_2\\text{O}_5$?",
    options: [
      "$0.7 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$2.8 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$1.4 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$5.6 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "Rate of reaction $= -\\frac{1}{2}\\frac{d[\\text{N}_2\\text{O}_5]}{dt} = +\\frac{1}{4}\\frac{d[\\text{NO}_2]}{dt}$. Therefore, $-\\frac{d[\\text{N}_2\\text{O}_5]}{dt} = \\frac{2}{4}\\frac{d[\\text{NO}_2]}{dt} = \\frac{1}{2} \\times 2.8 \\times 10^{-3} = 1.4 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-02",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the reaction $4\\text{NH}_3(g) + 5\\text{O}_2(g) \\to 4\\text{NO}(g) + 6\\text{H}_2\\text{O}(g)$, which relation between the rate of disappearance of $\\text{O}_2$ and rate of formation of $\\text{H}_2\\text{O}$ is correct?",
    options: [
      "$-\\frac{d[\\text{O}_2]}{dt} = \\frac{d[\\text{H}_2\\text{O}]}{dt}$",
      "$-\\frac{d[\\text{O}_2]}{dt} = \\frac{6}{5}\\frac{d[\\text{H}_2\\text{O}]}{dt}$",
      "$-\\frac{1}{6}\\frac{d[\\text{O}_2]}{dt} = \\frac{1}{5}\\frac{d[\\text{H}_2\\text{O}]}{dt}$",
      "$-\\frac{d[\\text{O}_2]}{dt} = \\frac{5}{6}\\frac{d[\\text{H}_2\\text{O}]}{dt}$",
    ],
    correctIndex: 3,
    explanation:
      "By stoichiometry, $\\text{Rate} = -\\frac{1}{5}\\frac{d[\\text{O}_2]}{dt} = +\\frac{1}{6}\\frac{d[\\text{H}_2\\text{O}]}{dt}$, which rearranges to $-\\frac{d[\\text{O}_2]}{dt} = \\frac{5}{6}\\frac{d[\\text{H}_2\\text{O}]}{dt}$.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-03",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "What is the general unit of the rate constant $k$ for an $n$-th order reaction when concentration is expressed in $\\text{mol L}^{-1}$ and time in seconds?",
    options: [
      "$\\text{mol}^{1-n}\\text{ L}^{n-1}\\text{ s}^{-1}$",
      "$\\text{mol}^n\\text{ L}^{-n}\\text{ s}^{-1}$",
      "$\\text{mol}^{n-1}\\text{ L}^{1-n}\\text{ s}^{-1}$",
      "$\\text{mol}^{-n}\\text{ L}^n\\text{ s}^{-1}$",
    ],
    correctIndex: 0,
    explanation:
      "From $\\text{Rate} = k[\\text{R}]^n$, units of $k = \\frac{\\text{mol L}^{-1}\\text{ s}^{-1}}{(\\text{mol L}^{-1})^n} = \\text{mol}^{1-n}\\text{ L}^{n-1}\\text{ s}^{-1}$.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-04",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A reaction has the rate law $\\text{Rate} = k[A]^{1/2}[B]^{3/2}$. What is the overall order and the unit of its rate constant $k$?",
    options: [
      "Order $= 1$; unit $\\text{s}^{-1}$",
      "Order $= 2$; unit $\\text{L mol}^{-1}\\text{ s}^{-1}$",
      "Order $= 1.5$; unit $\\text{L}^{1/2}\\text{ mol}^{-1/2}\\text{ s}^{-1}$",
      "Order $= 2$; unit $\\text{mol L}^{-1}\\text{ s}^{-1}$",
    ],
    correctIndex: 1,
    explanation:
      "Overall order $n = \\frac{1}{2} + \\frac{3}{2} = 2$. Substituting $n = 2$ into $\\text{mol}^{1-n}\\text{ L}^{n-1}\\text{ s}^{-1}$ gives $\\text{mol}^{-1}\\text{ L}\\text{ s}^{-1}$ (or $\\text{L mol}^{-1}\\text{ s}^{-1}$).",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-05",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a reaction $2A + B \\to C$, the rate law is $\\text{Rate} = k[A]^2[B]$. If the concentration of $A$ is doubled and that of $B$ is halved, the rate of reaction will:",
    options: [
      "Remain unchanged",
      "Become half",
      "Double",
      "Increase four times",
    ],
    correctIndex: 2,
    explanation:
      "New rate $= k(2[A])^2\\left(\\frac{[B]}{2}\\right) = 4 \\times \\frac{1}{2}\\, k[A]^2[B] = 2 \\times (\\text{initial rate})$.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-06",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The rate law for the gaseous reaction $2\\text{NO}(g) + \\text{O}_2(g) \\to 2\\text{NO}_2(g)$ is $\\text{Rate} = k[\\text{NO}]^2[\\text{O}_2]$. If the volume of the reaction vessel is suddenly reduced to one-third of its initial value at constant temperature, the rate of reaction increases by a factor of:",
    options: ["$3$", "$9$", "$18$", "$27$"],
    correctIndex: 3,
    explanation:
      "Reducing the volume to $\\frac{1}{3}$ triples the molar concentration of every gas ($C \\propto 1/V$). Thus new rate $= k(3[\\text{NO}])^2(3[\\text{O}_2]) = 3^2 \\times 3 \\times (\\text{initial rate}) = 27$ times.",
    difficulty: "Moderate",
    topic: "Order & Molecularity",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-07",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "Which of the following statements correctly distinguishes molecularity from order of a reaction?",
    options: [
      "Molecularity is a theoretical quantity applicable only to elementary reactions and cannot be zero or fractional",
      "Order is applicable only to elementary reactions, whereas molecularity applies to both elementary and complex reactions",
      "Molecularity can be zero or fractional, whereas order is always a whole number",
      "Both order and molecularity are always equal to the sum of stoichiometric coefficients",
    ],
    correctIndex: 0,
    explanation:
      "Order is an experimental quantity that can be zero, positive, negative, or fractional and applies to both elementary and complex reactions. Molecularity is the number of reacting species colliding simultaneously in an elementary step and is always a positive integer ($1, 2, 3$).",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-08",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The decomposition of $\\text{H}_2\\text{O}_2$ in alkaline medium catalysed by iodide ions takes place in two steps:\nStep 1 (slow): $\\text{H}_2\\text{O}_2 + \\text{I}^- \\to \\text{H}_2\\text{O} + \\text{IO}^-$\nStep 2 (fast): $\\text{H}_2\\text{O}_2 + \\text{IO}^- \\to \\text{H}_2\\text{O} + \\text{I}^- + \\text{O}_2$\nWhat is the rate law and overall order of this reaction?",
    options: [
      "$\\text{Rate} = k[\\text{H}_2\\text{O}_2]^2$; order $= 2$",
      "$\\text{Rate} = k[\\text{H}_2\\text{O}_2][\\text{I}^-]$; order $= 2$",
      "$\\text{Rate} = k[\\text{H}_2\\text{O}_2][\\text{IO}^-]$; order $= 2$",
      "$\\text{Rate} = k[\\text{H}_2\\text{O}_2]$; order $= 1$",
    ],
    correctIndex: 1,
    explanation:
      "The rate of a complex reaction is governed by the slowest (rate-determining) step. Step 1 is slow and involves one $\\text{H}_2\\text{O}_2$ and one $\\text{I}^-$, giving $\\text{Rate} = k[\\text{H}_2\\text{O}_2][\\text{I}^-]$ and overall order $= 1 + 1 = 2$.",
    difficulty: "Moderate",
    topic: "Order & Molecularity",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-09",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The decomposition of gaseous ammonia on a hot platinum surface at high pressure follows which order of kinetics?",
    options: ["Second order", "First order", "Zero order", "Fractional order ($1.5$)"],
    correctIndex: 2,
    explanation:
      "At high pressure, the platinum surface is completely saturated with $\\text{NH}_3$ molecules, so further increase in $\\text{NH}_3$ concentration does not change the surface concentration. Hence the rate becomes independent of $[\\text{NH}_3]$ (zero order).",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-10",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a zero-order reaction $A \\to \\text{Products}$, the initial concentration of $A$ is $0.8\\text{ mol L}^{-1}$ and the rate constant is $2 \\times 10^{-2}\\text{ mol L}^{-1}\\text{ s}^{-1}$. What is the half-life ($t_{1/2}$) of this reaction?",
    options: ["$10\\text{ s}$", "$80\\text{ s}$", "$40\\text{ s}$", "$20\\text{ s}$"],
    correctIndex: 3,
    explanation:
      "For a zero-order reaction, $t_{1/2} = \\frac{[R]_0}{2k} = \\frac{0.8}{2 \\times 2 \\times 10^{-2}} = \\frac{0.8}{0.04} = 20\\text{ s}$.",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-11",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "If the half-life of a zero-order reaction is $15\\text{ min}$, how much time is required for $100\\%$ completion of the reaction starting from the same initial concentration?",
    options: ["$30\\text{ min}$", "$22.5\\text{ min}$", "$45\\text{ min}$", "Infinite time"],
    correctIndex: 0,
    explanation:
      "For a zero-order reaction, $[R] = [R]_0 - kt$. At $100\\%$ completion ($[R] = 0$), $t_{100\\%} = \\frac{[R]_0}{k} = 2 \\times \\frac{[R]_0}{2k} = 2\\,t_{1/2} = 2 \\times 15 = 30\\text{ min}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-12",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a reaction $R \\to P$, a plot of reactant concentration $[R]$ versus time $t$ yields a straight line with a negative slope. What is the order of the reaction and the value of the slope?",
    options: [
      "First order; slope $= -k$",
      "Zero order; slope $= -k$",
      "First order; slope $= -\\frac{k}{2.303}$",
      "Zero order; slope $= +k$",
    ],
    correctIndex: 1,
    explanation:
      "The integrated rate law for a zero-order reaction is $[R] = -kt + [R]_0$, which is a straight line ($y = mx + c$) when $[R]$ is plotted against $t$, with slope $m = -k$ and $y$-intercept $[R]_0$.",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-13",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a first-order reaction, a plot of $\\log\\frac{[R]_0}{[R]}$ versus time $t$ gives a straight line passing through the origin with slope equal to:",
    options: [
      "$k$",
      "$-k$",
      "$\\frac{k}{2.303}$",
      "$-\\frac{k}{2.303}$",
    ],
    correctIndex: 2,
    explanation:
      "From the integrated first-order equation $k = \\frac{2.303}{t}\\log\\frac{[R]_0}{[R]}$, we get $\\log\\frac{[R]_0}{[R]} = \\left(\\frac{k}{2.303}\\right)t$. Thus the slope is $+\\frac{k}{2.303}$.",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-14",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The rate constant of a first-order reaction is $6.93 \\times 10^{-3}\\text{ s}^{-1}$. What is its half-life?",
    options: ["$10\\text{ s}$", "$50\\text{ s}$", "$1000\\text{ s}$", "$100\\text{ s}$"],
    correctIndex: 3,
    explanation:
      "For a first-order reaction, $t_{1/2} = \\frac{0.693}{k} = \\frac{0.693}{6.93 \\times 10^{-3}} = 100\\text{ s}$.",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-15",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "If the initial concentration of a reactant in a first-order reaction is doubled, its half-life period will:",
    options: ["Remain unchanged", "Become half", "Increase four times", "Double"],
    correctIndex: 0,
    explanation:
      "For a first-order reaction, $t_{1/2} = \\frac{0.693}{k}$ is completely independent of the initial concentration $[R]_0$ of the reactant.",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-16",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A first-order reaction is $75\\%$ complete in $40\\text{ minutes}$. How much time will it take for $87.5\\%$ completion?",
    options: ["$50\\text{ min}$", "$60\\text{ min}$", "$70\\text{ min}$", "$80\\text{ min}$"],
    correctIndex: 1,
    explanation:
      "$75\\%$ completion corresponds to $2$ half-lives ($100\\% \\to 50\\% \\to 25\\%$), so $2\\,t_{1/2} = 40\\text{ min} \\implies t_{1/2} = 20\\text{ min}$. $87.5\\%$ completion leaves $12.5\\%$, which is $3$ half-lives: $t_{87.5\\%} = 3 \\times 20 = 60\\text{ min}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-17",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For any first-order reaction, the time required for $99.9\\%$ completion ($t_{99.9\\%}$) is approximately how many times its half-life ($t_{1/2}$)?",
    options: ["$3.3$", "$6.6$", "$10$", "$20$"],
    correctIndex: 2,
    explanation:
      "$\\frac{t_{99.9\\%}}{t_{1/2}} = \\frac{\\log(100 / 0.1)}{\\log(100 / 50)} = \\frac{\\log 1000}{\\log 2} = \\frac{3}{0.3010} \\approx 10$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-18",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "What is the exact relation between the time required for $99\\%$ completion ($t_{99\\%}$) and $90\\%$ completion ($t_{90\\%}$) of a first-order reaction?",
    options: ["$t_{99\\%} = t_{90\\%}$", "$t_{99\\%} = 1.5\\,t_{90\\%}$", "$t_{99\\%} = 10\\,t_{90\\%}$", "$t_{99\\%} = 2\\,t_{90\\%}$"],
    correctIndex: 3,
    explanation:
      "$\\frac{t_{99\\%}}{t_{90\\%}} = \\frac{\\log(100/1)}{\\log(100/10)} = \\frac{\\log 100}{\\log 10} = \\frac{2}{1} = 2$, so $t_{99\\%} = 2\\,t_{90\\%}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-19",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a first-order gas-phase reaction $A(g) \\to B(g) + C(g)$, the initial pressure of $A$ is $0.5\\text{ atm}$. After $100\\text{ s}$, the total pressure of the system becomes $0.6\\text{ atm}$. Which expression gives the rate constant $k$ (in $\\text{s}^{-1}$)?",
    options: [
      "$\\frac{2.303}{100}\\log\\frac{0.5}{0.4}$",
      "$\\frac{2.303}{100}\\log\\frac{0.5}{0.6}$",
      "$\\frac{2.303}{100}\\log\\frac{0.6}{0.5}$",
      "$\\frac{2.303}{100}\\log\\frac{0.5}{0.1}$",
    ],
    correctIndex: 0,
    explanation:
      "For $A(g) \\to B(g) + C(g)$, if pressure of $A$ decreases by $x$, total pressure $p_t = (p_i - x) + x + x = p_i + x \\implies x = 0.6 - 0.5 = 0.1\\text{ atm}$. Thus $p_A = 0.5 - 0.1 = 0.4\\text{ atm}$, and $k = \\frac{2.303}{100}\\log\\frac{0.5}{0.4}$.",
    difficulty: "Tricky",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-20",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "Acid-catalysed hydrolysis of ethyl acetate ($\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}$) in a large excess of water is an example of:",
    options: [
      "Zero-order reaction",
      "Pseudo first-order reaction",
      "Second-order reaction",
      "Third-order reaction",
    ],
    correctIndex: 1,
    explanation:
      "Although the reaction is bimolecular, water is present in large excess so its concentration remains practically constant during the reaction. Thus $\\text{Rate} = k'[\\text{CH}_3\\text{COOC}_2\\text{H}_5]$, making it a pseudo first-order reaction.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-21",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the reaction $A + B \\to \\text{Products}$, doubling $[A]$ while keeping $[B]$ constant doubles the initial rate, whereas doubling $[B]$ while keeping $[A]$ constant increases the initial rate fourfold. What is the overall order of the reaction?",
    options: ["$1$", "$2$", "$3$", "$4$"],
    correctIndex: 2,
    explanation:
      "Rate $\\propto [A]^x[B]^y$. Doubling $[A]$ doubles the rate $\\implies 2^x = 2 \\implies x = 1$. Doubling $[B]$ quadruples the rate $\\implies 2^y = 4 \\implies y = 2$. Overall order $= x + y = 1 + 2 = 3$.",
    difficulty: "Moderate",
    topic: "Order & Molecularity",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-22",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "How does the half-life ($t_{1/2}$) of a second-order reaction of the type $2A \\to \\text{Products}$ depend on the initial concentration $[A]_0$?",
    options: [
      "$t_{1/2} \\propto [A]_0$",
      "$t_{1/2}$ is independent of $[A]_0$",
      "$t_{1/2} \\propto \\frac{1}{[A]_0^2}$",
      "$t_{1/2} \\propto \\frac{1}{[A]_0}$",
    ],
    correctIndex: 3,
    explanation:
      "In general, for an $n$-th order reaction, $t_{1/2} \\propto [A]_0^{1-n}$. For a second-order reaction ($n = 2$), $t_{1/2} \\propto [A]_0^{1-2} = \\frac{1}{[A]_0}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-23",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For most chemical reactions, raising the temperature by $10^\\circ\\text{C}$ ($10\\text{ K}$) causes the rate constant to:",
    options: [
      "Nearly double (increase $2$ to $3$ times)",
      "Increase by $10\\%$",
      "Decrease by half",
      "Remain almost unchanged",
    ],
    correctIndex: 0,
    explanation:
      "Empirically, for a $10^\\circ\\text{C}$ rise in temperature, the rate constant of a chemical reaction nearly doubles (temperature coefficient $\\approx 2\\text{ to }3$).",
    difficulty: "Easy",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-24",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "In the Arrhenius equation $k = A e^{-E_a / RT}$, what does the Boltzmann factor $e^{-E_a / RT}$ represent?",
    options: [
      "Total number of collisions per second",
      "Fraction of molecules having kinetic energy equal to or greater than the activation energy $E_a$",
      "Fraction of molecules with zero kinetic energy",
      "Average kinetic energy of reacting molecules",
    ],
    correctIndex: 1,
    explanation:
      "In $k = A e^{-E_a / RT}$, $A$ is the frequency (pre-exponential) factor, and $e^{-E_a / RT}$ represents the fraction of reactant molecules possessing energy $\\ge E_a$.",
    difficulty: "Easy",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-25",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A plot of $\\ln k$ versus $\\frac{1}{T}$ for a chemical reaction is a straight line with a slope of $-5000\\text{ K}$. What is the activation energy $E_a$ of the reaction? ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$)",
    options: [
      "$4.157\\text{ kJ mol}^{-1}$",
      "$20.79\\text{ kJ mol}^{-1}$",
      "$41.57\\text{ kJ mol}^{-1}$",
      "$83.14\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "Taking the natural log of the Arrhenius equation gives $\\ln k = \\ln A - \\frac{E_a}{R}\\left(\\frac{1}{T}\\right)$. Thus, slope $= -\\frac{E_a}{R} = -5000\\text{ K} \\implies E_a = 5000 \\times 8.314 = 41570\\text{ J mol}^{-1} = 41.57\\text{ kJ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Arrhenius Equation",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-26",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a reaction with activation energy $E_a = 2.303\\,R \\times 600$, if the rate constant at $300\\text{ K}$ is $k_1$ and at $600\\text{ K}$ is $k_2$, what is the ratio $\\frac{k_2}{k_1}$?",
    options: ["$2$", "$5$", "$100$", "$10$"],
    correctIndex: 3,
    explanation:
      "Using $\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303\\,R}\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right) = 600\\left(\\frac{600 - 300}{300 \\times 600}\\right) = 600 \\times \\frac{300}{180000} = 1$. Hence, $\\frac{k_2}{k_1} = 10^1 = 10$.",
    difficulty: "Tricky",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-27",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "In the Arrhenius equation $k = A e^{-E_a / RT}$, when does the rate constant $k$ become equal to the pre-exponential factor $A$?",
    options: ["When $E_a = 0$ or $T \\to \\infty$", "Only when $T = 298\\text{ K}$", "When $E_a = RT$", "When a negative catalyst is added"],
    correctIndex: 0,
    explanation:
      "When $E_a = 0$ (zero activation barrier) or $T \\to \\infty$, the exponent $-\\frac{E_a}{RT} \\to 0$, so $e^0 = 1$ and $k = A$.",
    difficulty: "Moderate",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-28",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "An endothermic reaction $A \\rightleftharpoons B$ has $\\Delta H = +30\\text{ kJ mol}^{-1}$ and activation energy for the forward reaction $E_{a,f} = 70\\text{ kJ mol}^{-1}$. What is the activation energy for the backward reaction ($E_{a,b}$)?",
    options: [
      "$30\\text{ kJ mol}^{-1}$",
      "$40\\text{ kJ mol}^{-1}$",
      "$70\\text{ kJ mol}^{-1}$",
      "$100\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 1,
    explanation:
      "For a reversible reaction, $\\Delta H = E_{a,f} - E_{a,b}$. Therefore, $+30 = 70 - E_{a,b} \\implies E_{a,b} = 70 - 30 = 40\\text{ kJ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Arrhenius Equation",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-03-29",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "How does adding a positive catalyst affect a reversible chemical reaction?",
    options: [
      "It increases $\\Delta G$ and shifts equilibrium towards products",
      "It lowers only the forward activation energy while increasing the backward activation energy",
      "It lowers the activation energy of both forward and backward reactions equally without altering the equilibrium constant",
      "It increases the enthalpy change $\\Delta H$ of the reaction",
    ],
    correctIndex: 2,
    explanation:
      "A catalyst provides an alternate reaction pathway with a lower activation energy barrier for both forward and reverse reactions equally. It speeds up attainment of equilibrium without changing $\\Delta H$, $\\Delta G$, or $K_{\\text{eq}}$.",
    difficulty: "Moderate",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-30",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "In collision theory, the rate of a bimolecular reaction is written as $\\text{Rate} = P\\,Z_{AB}\\,e^{-E_a / RT}$. Why is the steric (probability) factor $P$ included?",
    options: [
      "To account for the variation of gas pressure with temperature",
      "To correct for non-ideal behaviour of catalysts",
      "To convert molarity into partial pressure",
      "To account for the fact that colliding molecules must have proper orientation in addition to threshold energy",
    ],
    correctIndex: 3,
    explanation:
      "Not every collision with energy $\\ge E_a$ leads to product formation; the reacting molecules must also collide in a proper spatial orientation, which is accounted for by the probability/steric factor $P$.",
    difficulty: "Moderate",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-31",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "When the temperature of a reacting gas mixture is increased from $T_1$ to $T_2$ ($T_2 > T_1$), what happens to the Maxwell-Boltzmann distribution curve of kinetic energies?",
    options: [
      "The peak shifts to higher energy and becomes broader (flatter), increasing the fraction of molecules with $E \\ge E_a$",
      "The peak shifts to lower energy and becomes taller",
      "The total area under the curve doubles",
      "The activation energy $E_a$ shifts to a lower value",
    ],
    correctIndex: 0,
    explanation:
      "At higher temperature $T_2$, the most probable kinetic energy increases (peak shifts right) and the distribution broadens (peak height decreases while total area stays constant), significantly increasing the fraction of molecules exceeding $E_a$.",
    difficulty: "Tricky",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-32",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "Identify the order of a reaction whose rate constant is $k = 3.0 \\times 10^{-4}\\text{ L mol}^{-1}\\text{ s}^{-1}$.",
    options: ["Zero order", "Second order", "First order", "Third order"],
    correctIndex: 1,
    explanation:
      "Comparing $\\text{L mol}^{-1}\\text{ s}^{-1}$ with $\\text{mol}^{1-n}\\text{ L}^{n-1}\\text{ s}^{-1}$ gives $n - 1 = 1 \\implies n = 2$ (second order).",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-33",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A radioactive isotope undergoes first-order decay with a half-life of $10\\text{ days}$. What percentage of the initial sample remains undecayed after $30\\text{ days}$?",
    options: ["$6.25\\%$", "$25.0\\%$", "$12.5\\%$", "$33.3\\%$"],
    correctIndex: 2,
    explanation:
      "Number of half-lives $n = \\frac{30}{10} = 3$. Remaining percentage $= \\frac{100\\%}{2^3} = \\frac{100\\%}{8} = 12.5\\%$.",
    difficulty: "Tricky",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-03-34",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a first-order reaction with rate constant $k = 2.303 \\times 10^{-2}\\text{ min}^{-1}$, how much time is required for $90\\%$ of the reactant to decompose?",
    options: ["$10\\text{ min}$", "$50\\text{ min}$", "$200\\text{ min}$", "$100\\text{ min}$"],
    correctIndex: 3,
    explanation:
      "For $90\\%$ decomposition, $[R] = 10\\%$ of $[R]_0$, so $\\frac{[R]_0}{[R]} = 10$. Hence $t = \\frac{2.303}{2.303 \\times 10^{-2}}\\log(10) = 100 \\times 1 = 100\\text{ min}$.",
    difficulty: "Tricky",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027 Daily",
  },

  // ============================================================================
  // CHAPTER 4: THE d- AND f- BLOCK ELEMENTS (chem-4) — 34 Questions
  // ============================================================================
  {
    id: "D1-CHEM-04-01",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Why are zinc ($\\text{Zn}$), cadmium ($\\text{Cd}$), and mercury ($\\text{Hg}$) generally not regarded as transition elements?",
    options: [
      "They do not form any compounds with $+2$ oxidation state",
      "Their $s$-orbitals are empty in the ground state",
      "They are non-metals at room temperature",
      "They have completely filled $d^{10}$ orbitals in their ground state as well as in their common oxidation states",
    ],
    correctIndex: 3,
    explanation:
      "Transition elements are defined as elements with incompletely filled $d$ orbitals in their ground state or any common oxidation state. $\\text{Zn}$, $\\text{Cd}$, and $\\text{Hg}$ have $d^{10}$ configurations in both their ground state ($d^{10}s^2$) and $+2$ oxidation state ($d^{10}$).",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-02",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which of the following represents the correct ground-state valence electronic configurations of chromium ($Z = 24$) and copper ($Z = 29$), respectively?",
    options: ["$3d^5 4s^1$ and $3d^{10} 4s^1$", "$3d^4 4s^2$ and $3d^9 4s^2$", "$3d^5 4s^1$ and $3d^9 4s^2$", "$3d^6 4s^0$ and $3d^{10} 4s^1$"],
    correctIndex: 0,
    explanation:
      "Due to extra stability associated with half-filled ($3d^5$) and completely filled ($3d^{10}$) subshells (exchange energy and symmetry), $\\text{Cr}$ has $[\\text{Ar}]3d^5 4s^1$ and $\\text{Cu}$ has $[\\text{Ar}]3d^{10} 4s^1$.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-03",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Among the $3d$ transition series elements ($\\text{Sc}$ to $\\text{Zn}$), which element exhibits the highest melting point?",
    options: ["Titanium ($\\text{Ti}$)", "Chromium ($\\text{Cr}$)", "Vanadium ($\\text{V}$)", "Manganese ($\\text{Mn}$)"],
    correctIndex: 1,
    explanation:
      "In the $3d$ series, melting point rises to a maximum at chromium ($\\text{Cr}$) because it has the maximum number of unpaired $d$-electrons ($3d^5 4s^1$) available for strong interatomic metallic bonding. Mn shows an anomalous dip.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-04",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which element of the first transition series ($\\text{Sc}$ to $\\text{Zn}$) has the lowest enthalpy of atomisation?",
    options: ["Scandium", "Manganese", "Zinc", "Copper"],
    correctIndex: 2,
    explanation:
      "Zinc ($[\\text{Ar}]3d^{10}4s^2$) has no unpaired $d$ electrons available for metallic bonding, resulting in weak interatomic bonding and the lowest enthalpy of atomisation in the $3d$ series.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-05",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Zirconium ($\\text{Zr}$, $4d$ series) and hafnium ($\\text{Hf}$, $5d$ series) have nearly identical atomic radii ($160\\text{ pm}$ and $159\\text{ pm}$). This is primarily due to:",
    options: ["Inert pair effect", "Diagonal relationship", "Shielding effect of $3d$ electrons", "Lanthanoid contraction"],
    correctIndex: 3,
    explanation:
      "The lanthanoid contraction (poor shielding by intervening $4f$ electrons) reduces the atomic sizes of $5d$ elements following lanthanum so much that $4d$ and $5d$ elements in the same group (such as $\\text{Zr}$ and $\\text{Hf}$) have virtually identical radii.",
    difficulty: "Easy",
    topic: "Lanthanoid Contraction",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-06",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Why are the second ionisation enthalpies ($IE_2$) of chromium and copper exceptionally higher than those of their neighbouring $3d$ elements?",
    options: [
      "The second electron must be removed from stable $3d^5$ and $3d^{10}$ configurations, respectively",
      "They have the smallest atomic radii in the $3d$ series",
      "They have the highest nuclear charge in the $3d$ series",
      "Their $4s$ orbitals contain two electrons",
    ],
    correctIndex: 0,
    explanation:
      "After losing one $4s$ electron, $\\text{Cr}^+$ has $[\\text{Ar}]3d^5$ (half-filled) and $\\text{Cu}^+$ has $[\\text{Ar}]3d^{10}$ (fully filled). Removing a second electron disrupts these extra-stable configurations, making $IE_2$ abnormally high.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-07",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Manganese forms $\\text{Mn}_2\\text{O}_7$ (where $\\text{Mn}$ is in $+7$ oxidation state), whereas its highest binary fluoride is $\\text{MnF}_4$ ($+4$). Why does oxygen stabilize higher oxidation states better than fluorine?",
    options: [
      "Oxygen is more electronegative than fluorine",
      "Oxygen can form multiple ($p\\pi\\text{--}d\\pi$) bonds with metals",
      "Fluorine atoms are larger than oxygen atoms",
      "$\\text{MnF}_7$ is a gas that decomposes spontaneously at $0\\text{ K}$",
    ],
    correctIndex: 1,
    explanation:
      "Although fluorine is more electronegative, oxygen has the ability to form multiple bonds ($\\text{M=O}$) with transition metals, enabling stabilization of higher oxidation states such as $+7$ in $\\text{Mn}_2\\text{O}_7$.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-08",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which element of the $3d$ series exhibits the greatest variety of oxidation states (from $+2$ up to $+7$)?",
    options: ["Vanadium", "Chromium", "Manganese", "Iron"],
    correctIndex: 2,
    explanation:
      "Manganese ($[\\text{Ar}]3d^5 4s^2$) has the maximum number of unpaired electrons ($5$ in $3d$ plus $2$ in $4s$) and displays oxidation states from $+2$ to $+7$.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-09",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In aqueous solution, $\\text{Cu}^+$ ions are unstable and undergo disproportionation ($2\\text{Cu}^+(aq) \\to \\text{Cu}^{2+}(aq) + \\text{Cu}(s)$). What is the primary thermodynamic reason for the greater stability of $\\text{Cu}^{2+}(aq)$ over $\\text{Cu}^+(aq)$?",
    options: [
      "Lower second ionisation enthalpy of copper",
      "Completely filled $3d^{10}$ configuration of $\\text{Cu}^{2+}$",
      "Higher lattice enthalpy of copper metal",
      "Much more negative hydration enthalpy ($\\Delta_{\\text{hyd}}H$) of $\\text{Cu}^{2+}$ compared to $\\text{Cu}^+$",
    ],
    correctIndex: 3,
    explanation:
      "Even though $IE_2$ of $\\text{Cu}$ is high, the much more negative hydration enthalpy of the smaller, doubly charged $\\text{Cu}^{2+}$ ion more than compensates for $IE_2$, making $\\text{Cu}^{2+}(aq)$ more stable than $\\text{Cu}^+(aq)$.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-10",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which $3d$ transition metal has a positive standard electrode potential $E^\\circ_{M^{2+}/M}$ ($+0.34\\text{ V}$) and therefore does not liberate $\\text{H}_2$ gas from dilute acids?",
    options: ["Copper", "Iron", "Cobalt", "Nickel"],
    correctIndex: 0,
    explanation:
      "Copper is the only $3d$ metal with a positive $E^\\circ_{\\text{M}^{2+}/\\text{M}}$ ($+0.34\\text{ V}$), because the high sum of enthalpy of atomisation and ionisation enthalpies is not balanced by its hydration enthalpy. Hence $\\text{Cu}$ does not displace $\\text{H}_2$ from dilute $\\text{HCl}$ or $\\text{H}_2\\text{SO}_4$.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-11",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Why is $\\text{Cr}^{2+}$ ($E^\\circ_{\\text{Cr}^{3+}/\\text{Cr}^{2+}} = -0.41\\text{ V}$) a strong reducing agent in aqueous solution?",
    options: [
      "It loses an electron to attain a stable $3d^5$ configuration",
      "Its configuration changes from $d^4$ to $d^3$, which has a half-filled $t_{2g}^3$ level in octahedral aqua complexes",
      "It has a negative hydration enthalpy only in the $+2$ state",
      "It readily reduces to metallic chromium",
    ],
    correctIndex: 1,
    explanation:
      "In aqueous medium, $\\text{Cr}^{2+}$ ($d^4$) is oxidized to $\\text{Cr}^{3+}$ ($d^3$), whose half-filled $t_{2g}^3$ configuration in octahedral $[\\text{Cr(H}_2\\text{O)}_6]^{3+}$ imparts exceptional crystal field stabilization.",
    difficulty: "Tricky",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-12",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Unlike $\\text{Cr}^{2+}$, $\\text{Mn}^{3+}$ ($E^\\circ_{\\text{Mn}^{3+}/\\text{Mn}^{2+}} = +1.57\\text{ V}$) acts as a strong oxidising agent because:",
    options: [
      "The third ionisation enthalpy of $\\text{Mn}$ is unusually low",
      "$\\text{Mn}^{2+}$ is diamagnetic",
      "Reduction of $\\text{Mn}^{3+}$ ($d^4$) to $\\text{Mn}^{2+}$ ($d^5$) produces an extra-stable half-filled $3d^5$ configuration",
      "$\\text{Mn}^{3+}$ has a $d^5$ configuration",
    ],
    correctIndex: 2,
    explanation:
      "$\\text{Mn}^{3+}$ has $3d^4$ configuration, and gaining one electron produces $\\text{Mn}^{2+}$ with the stable half-filled $3d^5$ configuration, making $E^\\circ_{\\text{Mn}^{3+}/\\text{Mn}^{2+}}$ large and positive ($+1.57\\text{ V}$).",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-13",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "What is the spin-only magnetic moment of $\\text{Fe}^{2+}(aq)$ ion ($Z$ of $\\text{Fe} = 26$)?",
    options: ["$2.84\\text{ BM}$", "$3.87\\text{ BM}$", "$5.92\\text{ BM}$", "$4.90\\text{ BM}$"],
    correctIndex: 3,
    explanation:
      "$\\text{Fe}^{2+}$ has electronic configuration $[\\text{Ar}]3d^6$, which contains $n = 4$ unpaired electrons. Spin-only magnetic moment $\\mu = \\sqrt{n(n + 2)} = \\sqrt{4(4 + 2)} = \\sqrt{24} \\approx 4.90\\text{ BM}$.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-14",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which pair of aqueous ions exhibits the same spin-only magnetic moment of $5.92\\text{ BM}$?",
    options: [
      "$\\text{Mn}^{2+}$ and $\\text{Fe}^{3+}$",
      "$\\text{Fe}^{2+}$ and $\\text{Co}^{2+}$",
      "$\\text{Cr}^{3+}$ and $\\text{Mn}^{3+}$",
      "$\\text{V}^{2+}$ and $\\text{Ni}^{2+}$",
    ],
    correctIndex: 0,
    explanation:
      "Both $\\text{Mn}^{2+}$ ($Z = 25$) and $\\text{Fe}^{3+}$ ($Z = 26$) are $3d^5$ ions having $n = 5$ unpaired electrons, giving $\\mu = \\sqrt{5(5 + 2)} = \\sqrt{35} \\approx 5.92\\text{ BM}$.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-15",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which of the following transition metal ions is colourless in aqueous solution?",
    options: ["$\\text{Ti}^{3+}$", "$\\text{Sc}^{3+}$", "$\\text{V}^{3+}$", "$\\text{Fe}^{2+}$"],
    correctIndex: 1,
    explanation:
      "$\\text{Sc}^{3+}$ ($Z = 21$) has a $3d^0$ configuration with no unpaired electrons, so $d\\text{--}d$ electronic transitions cannot occur and its aqueous solution is colourless. $\\text{Ti}^{3+}(d^1)$, $\\text{V}^{3+}(d^2)$, and $\\text{Fe}^{2+}(d^6)$ are coloured.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-16",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which $3d$ divalent ion has a $3d^8$ electronic configuration, spin-only magnetic moment $2.84\\text{ BM}$, and forms a green aqueous solution?",
    options: ["$\\text{Co}^{2+}$", "$\\text{Cu}^{2+}$", "$\\text{Ni}^{2+}$", "$\\text{Mn}^{2+}$"],
    correctIndex: 2,
    explanation:
      "$\\text{Ni}^{2+}$ ($Z = 28$) has $[\\text{Ar}]3d^8$ with $2$ unpaired electrons ($\\mu = \\sqrt{2 \\times 4} = 2.84\\text{ BM}$), and its hydrated ion $[\\text{Ni(H}_2\\text{O)}_6]^{2+}$ is green.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-17",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Why do transition metals and their compounds frequently act as effective catalysts (such as $\\text{V}_2\\text{O}_5$ in the Contact process and $\\text{Fe}$ in Haber's process)?",
    options: [
      "They possess completely filled $d$-orbitals",
      "They never change oxidation state during catalysis",
      "They have very low melting points",
      "They can adopt multiple oxidation states and form reaction intermediates / provide surface for adsorption",
    ],
    correctIndex: 3,
    explanation:
      "Transition metals show variable oxidation states and have vacant $d$-orbitals to form unstable intermediates with reactants or adsorb reactant molecules on their surface, lowering activation energy.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-18",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which statement is INCORRECT regarding interstitial compounds of transition metals such as $\\text{TiC}$, $\\text{Mn}_4\\text{N}$, and $\\text{Fe}_3\\text{H}$?",
    options: [
      "They are non-stoichiometric and chemically very reactive",
      "They are very hard, some approaching diamond in hardness",
      "They have higher melting points than the pure metals",
      "They retain metallic conductivity",
    ],
    correctIndex: 0,
    explanation:
      "Interstitial compounds are formed when small atoms (H, C, N) are trapped in metal lattice voids. They are very hard, have high melting points, retain metallic conductivity, and are chemically inert (not reactive).",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-19",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Brass and bronze are two well-known copper alloys. What are their primary alloying elements with copper, respectively?",
    options: [
      "Tin and zinc",
      "Zinc and tin",
      "Nickel and chromium",
      "Aluminium and zinc",
    ],
    correctIndex: 1,
    explanation:
      "Brass is an alloy of copper and zinc ($\\text{Cu} + \\text{Zn}$), whereas bronze is an alloy of copper and tin ($\\text{Cu} + \\text{Sn}$).",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-20",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In the industrial preparation of potassium dichromate from chromite ore ($\\text{FeCr}_2\\text{O}_4$), fusion of the ore with sodium carbonate in free access of air produces a yellow solution of:",
    options: ["$\\text{Na}_2\\text{Cr}_2\\text{O}_7$", "$\\text{Cr}_2\\text{O}_3$", "$\\text{Na}_2\\text{CrO}_4$", "$\\text{FeCrO}_4$"],
    correctIndex: 2,
    explanation:
      "$4\\text{FeCr}_2\\text{O}_4 + 8\\text{Na}_2\\text{CO}_3 + 7\\text{O}_2 \\to 8\\text{Na}_2\\text{CrO}_4 + 2\\text{Fe}_2\\text{O}_3 + 8\\text{CO}_2$. The yellow solution of sodium chromate ($\\text{Na}_2\\text{CrO}_4$) is then acidified to give $\\text{Na}_2\\text{Cr}_2\\text{O}_7$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-21",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "When alkali ($\\text{OH}^-$) is added to an orange aqueous solution of potassium dichromate, the solution turns yellow due to the formation of:",
    options: ["$\\text{Cr}^{3+}$", "$\\text{CrO}_5$", "$\\text{Cr}_2\\text{O}_3$", "$\\text{CrO}_4^{2-}$"],
    correctIndex: 3,
    explanation:
      "Chromate and dichromate ions exist in a pH-dependent equilibrium: $\\text{Cr}_2\\text{O}_7^{2-} (\\text{orange}) + 2\\text{OH}^- \\rightleftharpoons 2\\text{CrO}_4^{2-} (\\text{yellow}) + \\text{H}_2\\text{O}$. Adding alkali shifts it towards yellow $\\text{CrO}_4^{2-}$.",
    difficulty: "Easy",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-22",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which structural feature is true for the dichromate ion ($\\text{Cr}_2\\text{O}_7^{2-}$)?",
    options: [
      "It contains two tetrahedral $\\text{CrO}_4$ units sharing one oxygen atom with a $\\text{Cr--O--Cr}$ bond angle of $126^\\circ$",
      "It contains two octahedral $\\text{CrO}_6$ units sharing an edge",
      "All eight $\\text{Cr--O}$ bonds have identical bond length",
      "It has a direct $\\text{Cr--Cr}$ single bond",
    ],
    correctIndex: 0,
    explanation:
      "The dichromate ion consists of two tetrahedra sharing one corner oxygen atom, with a $\\text{Cr--O--Cr}$ bond angle of $126^\\circ$, six equivalent terminal $\\text{Cr--O}$ bonds ($163\\text{ pm}$), and two longer bridging $\\text{Cr--O}$ bonds ($179\\text{ pm}$).",
    difficulty: "Tricky",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-23",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "How many moles of $\\text{Fe}^{2+}$ ions are oxidized by $1\\text{ mol}$ of $\\text{Cr}_2\\text{O}_7^{2-}$ in acidic medium?",
    options: ["$2\\text{ mol}$", "$6\\text{ mol}$", "$5\\text{ mol}$", "$3\\text{ mol}$"],
    correctIndex: 1,
    explanation:
      "The balanced ionic equation is $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6\\text{Fe}^{2+} \\to 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}$. Hence $1\\text{ mol}$ of $\\text{Cr}_2\\text{O}_7^{2-}$ oxidizes $6\\text{ mol}$ of $\\text{Fe}^{2+}$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-24",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Although manganese in $\\text{MnO}_4^-$ has a $3d^0$ electronic configuration, $\\text{KMnO}_4$ exhibits an intense purple colour due to:",
    options: [
      "$d\\text{--}d$ electronic transition",
      "$f\\text{--}f$ transition",
      "Ligand-to-metal charge transfer transition",
      "Presence of unpaired electrons on $\\text{Mn}^{7+}$",
    ],
    correctIndex: 2,
    explanation:
      "Since $\\text{Mn}^{7+}$ has no $d$-electrons ($3d^0$), $d\\text{--}d$ transition is impossible. The intense purple colour arises from ligand-to-metal charge transfer (from oxygen $2p$ orbitals to empty $3d$ orbitals of $\\text{Mn}^{7+}$).",
    difficulty: "Tricky",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-25",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "What are the magnetic natures of potassium permanganate ($\\text{KMnO}_4$) and potassium manganate ($\\text{K}_2\\text{MnO}_4$), respectively?",
    options: [
      "Both are diamagnetic",
      "Both are paramagnetic",
      "$\\text{KMnO}_4$ is paramagnetic and $\\text{K}_2\\text{MnO}_4$ is diamagnetic",
      "$\\text{KMnO}_4$ is diamagnetic and $\\text{K}_2\\text{MnO}_4$ is paramagnetic",
    ],
    correctIndex: 3,
    explanation:
      "In $\\text{MnO}_4^-$, $\\text{Mn}$ is $+7$ ($3d^0$, zero unpaired electrons $\\implies$ diamagnetic). In $\\text{MnO}_4^{2-}$, $\\text{Mn}$ is $+6$ ($3d^1$, one unpaired electron $\\implies$ paramagnetic).",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-26",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In neutral or acidic aqueous solution, green manganate ions ($\\text{MnO}_4^{2-}$) disproportionate to give:",
    options: [
      "$\\text{MnO}_4^-$ and $\\text{MnO}_2$",
      "$\\text{Mn}^{2+}$ and $\\text{O}_2$",
      "$\\text{Mn}_2\\text{O}_7$ and $\\text{Mn}^{2+}$",
      "$\\text{MnO}_2$ and $\\text{Mn}^{2+}$",
    ],
    correctIndex: 0,
    explanation:
      "Manganate ion disproportionates in neutral or acidic medium according to $3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\to 2\\text{MnO}_4^- + \\text{MnO}_2 + 2\\text{H}_2\\text{O}$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-27",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "When potassium permanganate oxidizes iodide ($\\text{I}^-$) in a neutral or faintly alkaline solution, the iodine-containing product formed is:",
    options: ["$\\text{I}_2$", "$\\text{IO}_3^-$", "$\\text{IO}^-$", "$\\text{IO}_4^-$"],
    correctIndex: 1,
    explanation:
      "In neutral or faintly alkaline medium, $\\text{MnO}_4^-$ oxidizes $\\text{I}^-$ to iodate ($\\text{IO}_3^-$): $2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\to 2\\text{MnO}_2 + 2\\text{OH}^- + \\text{IO}_3^-$. (In acidic medium, $\\text{I}^-$ is oxidized to $\\text{I}_2$.)",
    difficulty: "Tricky",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-28",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "How many moles of $\\text{KMnO}_4$ are required to completely oxidize $5\\text{ moles}$ of oxalate ion ($\\text{C}_2\\text{O}_4^{2-}$) to $\\text{CO}_2$ in acidic medium?",
    options: ["$1\\text{ mol}$", "$2.5\\text{ mol}$", "$2\\text{ mol}$", "$5\\text{ mol}$"],
    correctIndex: 2,
    explanation:
      "From the balanced equation $2\\text{MnO}_4^- + 5\\text{C}_2\\text{O}_4^{2-} + 16\\text{H}^+ \\to 2\\text{Mn}^{2+} + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}$, $5\\text{ moles}$ of $\\text{C}_2\\text{O}_4^{2-}$ require $2\\text{ moles}$ of $\\text{KMnO}_4$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-29",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "What is the fundamental cause of lanthanoid contraction across the $4f$ series from $\\text{La}$ to $\\text{Lu}$?",
    options: [
      "Strong shielding of outer electrons by $4f$ electrons",
      "Repulsion between $5d$ and $6s$ electrons",
      "Gradual increase in the principal quantum number",
      "Imperfect (poor) shielding of one $4f$ electron by another in the same subshell",
    ],
    correctIndex: 3,
    explanation:
      "As nuclear charge increases across the lanthanoid series, the added electrons enter the diffuse $4f$ subshell, which provides very poor shielding. Consequently, the effective nuclear charge increases and steadily contracts the atomic/ionic radii.",
    difficulty: "Easy",
    topic: "Lanthanoid Contraction",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-30",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "How does the basic strength of lanthanoid hydroxides $\\text{Ln(OH)}_3$ vary from $\\text{La(OH)}_3$ to $\\text{Lu(OH)}_3$?",
    options: [
      "Decreases steadily from $\\text{La(OH)}_3$ to $\\text{Lu(OH)}_3$",
      "Increases steadily from $\\text{La(OH)}_3$ to $\\text{Lu(OH)}_3$",
      "Remains constant across the entire series",
      "First decreases to $\\text{Gd(OH)}_3$ and then increases",
    ],
    correctIndex: 0,
    explanation:
      "Due to lanthanoid contraction, the ionic radius of $\\text{Ln}^{3+}$ decreases from $\\text{La}^{3+}$ to $\\text{Lu}^{3+}$. By Fajans' rule, covalent character of the $\\text{Ln--OH}$ bond increases and basicity decreases from $\\text{La(OH)}_3$ (most basic) to $\\text{Lu(OH)}_3$ (least basic).",
    difficulty: "Moderate",
    topic: "Lanthanoid Contraction",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-31",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which lanthanoid ion is well known as a strong oxidising agent in aqueous solution ($E^\\circ = +1.74\\text{ V}$) despite having a noble-gas-like $4f^0$ configuration?",
    options: ["$\\text{Eu}^{2+}$", "$\\text{Ce}^{4+}$", "$\\text{Yb}^{2+}$", "$\\text{Gd}^{3+}$"],
    correctIndex: 1,
    explanation:
      "The $+3$ oxidation state is the most stable state for lanthanoids in aqueous solution. Thus $\\text{Ce}^{4+}$ ($4f^0$) readily gains an electron to revert to $\\text{Ce}^{3+}$, acting as a strong oxidant (used in volumetric analysis).",
    difficulty: "Tricky",
    topic: "Lanthanoid Contraction",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-32",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "What is the ground-state electronic configuration of gadolinium ($\\text{Gd}$, $Z = 64$)?",
    options: ["$[\\text{Xe}]4f^8 5d^0 6s^2$", "$[\\text{Xe}]4f^6 5d^2 6s^2$", "$[\\text{Xe}]4f^7 5d^1 6s^2$", "$[\\text{Xe}]4f^7 5d^2 6s^1$"],
    correctIndex: 2,
    explanation:
      "Gadolinium ($Z = 64$) retains one electron in the $5d$ orbital so that the $4f$ subshell remains half-filled and extra-stable: $[\\text{Xe}]4f^7 5d^1 6s^2$.",
    difficulty: "Moderate",
    topic: "Lanthanoid Contraction",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-04-33",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Mischmetall, an alloy widely used in magnesium-based alloys to produce bullets, shells, and lighter flints, consists predominantly of:",
    options: [
      "$95\\%$ manganese and $5\\%$ carbon",
      "$70\\%$ copper and $30\\%$ zinc",
      "$50\\%$ actinoid metal and $50\\%$ nickel",
      "$95\\%$ lanthanoid metal and $5\\%$ iron with traces of $\\text{S}, \\text{C}, \\text{Ca}, \\text{Al}$",
    ],
    correctIndex: 3,
    explanation:
      "Mischmetall is an alloy composed of about $95\\%$ lanthanoid metals, $5\\%$ iron, and traces of $\\text{S}$, $\\text{C}$, $\\text{Ca}$, and $\\text{Al}$.",
    difficulty: "Tricky",
    topic: "Lanthanoid Contraction",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-04-34",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Why do actinoids exhibit a much greater range of oxidation states (up to $+7$) than lanthanoids?",
    options: [
      "The $5f$, $6d$, and $7s$ energy levels in actinoids are of comparable energies",
      "Actinoids are all non-radioactive elements",
      "$5f$ orbitals provide stronger shielding than $4f$ orbitals",
      "Actinoids have smaller atomic radii than lanthanoids",
    ],
    correctIndex: 0,
    explanation:
      "In actinoids, the energy gap between the $5f$, $6d$, and $7s$ subshells is very small, allowing electrons from all three subshells to participate in bonding and giving rise to oxidation states from $+3$ up to $+7$ (e.g., in $\\text{Np}$ and $\\text{Pu}$).",
    difficulty: "Moderate",
    topic: "Lanthanoid Contraction",
    source: "Self-Made GUJCET 2027 Daily",
  },

  // ============================================================================
  // CHAPTER 5: COORDINATION COMPOUNDS (chem-5) — 34 Questions
  // ============================================================================
  {
    id: "D1-CHEM-05-01",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "According to Werner's coordination theory, what are the primary valency and secondary valency of cobalt in the complex $[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$, respectively?",
    options: ["$3$ and $6$", "$3$ and $5$", "$2$ and $5$", "$6$ and $3$"],
    correctIndex: 0,
    explanation:
      "Primary valency equals the oxidation state of the metal ($+3$ for $\\text{Co}$, satisfied by three $\\text{Cl}^-$ ions). Secondary valency equals the coordination number ($5\\text{ NH}_3 + 1\\text{ Cl}^- = 6$).",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-02",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "When $1\\text{ mole}$ of $\\text{PtCl}_4 \\cdot 4\\text{NH}_3$ is treated with excess aqueous $\\text{AgNO}_3$, $2\\text{ moles}$ of $\\text{AgCl}$ are precipitated. What is the correct coordination formula of the compound?",
    options: [
      "$[\\text{Pt(NH}_3)_4]\\text{Cl}_4$",
      "$[\\text{Pt(NH}_3)_4\\text{Cl}_2]\\text{Cl}_2$",
      "$[\\text{Pt(NH}_3)_3\\text{Cl}_3]\\text{Cl}\\cdot\\text{NH}_3$",
      "$[\\text{Pt(NH}_3)_4\\text{Cl}]\\text{Cl}_3$",
    ],
    correctIndex: 1,
    explanation:
      "Precipitation of $2\\text{ moles}$ of $\\text{AgCl}$ per mole of complex indicates $2$ ionisable $\\text{Cl}^-$ ions outside the coordination sphere, while the remaining $2\\text{ Cl}^-$ and $4\\text{ NH}_3$ satisfy the coordination number $6$: $[\\text{Pt(NH}_3)_4\\text{Cl}_2]\\text{Cl}_2$.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-03",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "How does Mohr's salt ($\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$) differ from potassium ferrocyanide ($\\text{K}_4[\\text{Fe(CN)}_6]$) in aqueous solution?",
    options: [
      "Both give positive tests for $\\text{Fe}^{2+}$ ions",
      "$\\text{K}_4[\\text{Fe(CN)}_6]$ is a double salt while Mohr's salt is a coordination complex",
      "Mohr's salt dissociates completely into simple ions including $\\text{Fe}^{2+}$, whereas $\\text{K}_4[\\text{Fe(CN)}_6]$ retains the complex ion $[\\text{Fe(CN)}_6]^{4-}$",
      "Neither conducts electricity in aqueous solution",
    ],
    correctIndex: 2,
    explanation:
      "Mohr's salt is a double salt that dissociates completely into $\\text{Fe}^{2+}$, $\\text{NH}_4^+$, and $\\text{SO}_4^{2-}$ ions in water. $\\text{K}_4[\\text{Fe(CN)}_6]$ is a coordination compound whose complex ion $[\\text{Fe(CN)}_6]^{4-}$ does not dissociate into free $\\text{Fe}^{2+}$ and $\\text{CN}^-$.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-04",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the coordination number of iron in the complex ion $[\\text{Fe(C}_2\\text{O}_4)_3]^{3-}$?",
    options: ["$3$", "$4$", "$8$", "$6$"],
    correctIndex: 3,
    explanation:
      "Oxalate ion ($\\text{C}_2\\text{O}_4^{2-}$) is a bidentate ligand. Since three bidentate ligands are attached to $\\text{Fe}^{3+}$, the coordination number is $3 \\times 2 = 6$.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-05",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Ethylenediaminetetraacetate ion ($\\text{EDTA}^{4-}$) is a hexadentate ligand. How many nitrogen and oxygen donor atoms does it use to coordinate to a central metal ion?",
    options: ["$2$ nitrogen and $4$ oxygen atoms", "$4$ nitrogen and $2$ oxygen atoms", "$3$ nitrogen and $3$ oxygen atoms", "$1$ nitrogen and $5$ oxygen atoms"],
    correctIndex: 0,
    explanation:
      "$\\text{EDTA}^{4-}$ coordinates through $2$ amine nitrogen atoms and $4$ carboxylate oxygen atoms, making a total of $6$ donor atoms.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-06",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following is NOT an ambidentate ligand?",
    options: ["$\\text{NO}_2^-$", "$\\text{C}_2\\text{O}_4^{2-}$", "$\\text{CN}^-$", "$\\text{SCN}^-$"],
    correctIndex: 1,
    explanation:
      "$\\text{NO}_2^-$ (via N or O), $\\text{SCN}^-$ (via S or N), and $\\text{CN}^-$ (via C or N) are unidentate ligands that can ligate through two different atoms (ambidentate). $\\text{C}_2\\text{O}_4^{2-}$ is a symmetrical bidentate chelating ligand.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-07",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following is an example of a homoleptic coordination complex?",
    options: [
      "$[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$",
      "$[\\text{Pt(NH}_3)_2\\text{Cl}_2]$",
      "$[\\text{Co(NH}_3)_6]^{3+}$",
      "$[\\text{Co(NH}_3)_5(\\text{CO}_3)]\\text{Cl}$",
    ],
    correctIndex: 2,
    explanation:
      "A homoleptic complex contains only one kind of donor group/ligand bound to the central metal atom. $[\\text{Co(NH}_3)_6]^{3+}$ has only $\\text{NH}_3$ ligands, whereas the others have more than one type of ligand (heteroleptic).",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-08",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the oxidation number of cobalt in $[\\text{Co(NH}_3)_5(\\text{CO}_3)]\\text{Cl}$?",
    options: ["$+1$", "$+2$", "$+4$", "$+3$"],
    correctIndex: 3,
    explanation:
      "Let oxidation number of $\\text{Co}$ be $x$. $\\text{NH}_3$ is neutral ($0$), $\\text{CO}_3^{2-}$ has charge $-2$, and $\\text{Cl}^-$ has charge $-1$. Thus $x + 5(0) + (-2) + (-1) = 0 \\implies x = +3$.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-09",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the oxidation state of nickel in tetracarbonylnickel, $[\\text{Ni(CO)}_4]$?",
    options: ["$0$", "$+1$", "$+2$", "$+4$"],
    correctIndex: 0,
    explanation:
      "Carbon monoxide ($\\text{CO}$) is a neutral ligand with zero charge. Since the complex $[\\text{Ni(CO)}_4]$ is neutral, the oxidation state of $\\text{Ni}$ is $0$.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-10",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the correct IUPAC name of $[\\text{Co(NH}_3)_4(\\text{H}_2\\text{O})\\text{Cl}]\\text{Cl}_2$?",
    options: [
      "Tetraammineaquadichloridocobalt(III) chloride",
      "Tetraammineaquachloridocobalt(III) chloride",
      "Aquatetraamminechloridocobalt(II) chloride",
      "Chloridotetraammineaquacobaltate(III) chloride",
    ],
    correctIndex: 1,
    explanation:
      "Inside the cationic sphere, ligands are named alphabetically: ammine ($\\text{NH}_3$), aqua ($\\text{H}_2\\text{O}$), chlorido ($\\text{Cl}^-$). Cobalt has oxidation state $+3$. Thus: tetraammineaquachloridocobalt(III) chloride.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-11",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Write the IUPAC name of the coordination compound $\\text{K}_3[\\text{Al(C}_2\\text{O}_4)_3]$.",
    options: [
      "Tripotassium trioxalatoaluminium(III)",
      "Potassium tris(oxalato)aluminium(III)",
      "Potassium trioxalatoaluminate(III)",
      "Potassium trioxalatoaluminate(VI)",
    ],
    correctIndex: 2,
    explanation:
      "The cation $\\text{K}^+$ is named simply 'potassium' (without 'tri'). The anionic complex $[\\text{Al(C}_2\\text{O}_4)_3]^{3-}$ has three oxalato ligands and $\\text{Al}$ in $+3$ oxidation state with '-ate' suffix: potassium trioxalatoaluminate(III).",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-12",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which formula corresponds to the IUPAC name dichloridobis(ethane-1,2-diamine)cobalt(III) ion?",
    options: [
      "$[\\text{CoCl}_2(\\text{en})_2]^{3+}$",
      "$[\\text{CoCl}_2(\\text{en})]^+$",
      "$[\\text{CoCl}(\\text{en})_2]^{2+}$",
      "$[\\text{CoCl}_2(\\text{en})_2]^+$",
    ],
    correctIndex: 3,
    explanation:
      "'dichlorido' means $2\\text{ Cl}^-$, 'bis(ethane-1,2-diamine)' means $2\\text{ en}$ (neutral), and $\\text{Co}$ is $+3$. Net charge $= +3 + 2(-1) + 2(0) = +1$, giving $[\\text{CoCl}_2(\\text{en})_2]^+$.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-13",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "The complexes $[\\text{Co(NH}_3)_5(\\text{SO}_4)]\\text{Br}$ and $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$ exhibit which type of structural isomerism?",
    options: ["Ionisation isomerism", "Coordination isomerism", "Linkage isomerism", "Solvate isomerism"],
    correctIndex: 0,
    explanation:
      "These two complexes have the same overall composition but give different ions in aqueous solution ($\\text{Br}^-$ vs $\\text{SO}_4^{2-}$), which is characteristic of ionisation isomerism.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-14",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "The yellow complex $[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ and the red complex $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$ are an example of:",
    options: [
      "Ionisation isomers",
      "Linkage isomers",
      "Geometrical isomers",
      "Coordination isomers",
    ],
    correctIndex: 1,
    explanation:
      "The ambidentate nitrite ligand bonds through nitrogen ($\\text{--NO}_2$, yellow) in one isomer and through oxygen ($\\text{--ONO}$, red) in the other, illustrating linkage isomerism.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-15",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which type of isomerism is exhibited by the pair $[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ (violet) and $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$ (grey-green)?",
    options: ["Coordination isomerism", "Linkage isomerism", "Solvate (hydrate) isomerism", "Optical isomerism"],
    correctIndex: 2,
    explanation:
      "The isomers differ in whether a water molecule is directly bonded to the central metal ion as a ligand or present as free solvent (water of crystallisation) in the crystal lattice — known as solvate (or hydrate) isomerism.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-16",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "The pair $[\\text{Co(NH}_3)_6][\\text{Cr(CN)}_6]$ and $[\\text{Cr(NH}_3)_6][\\text{Co(CN)}_6]$ represents which kind of isomerism?",
    options: ["Ionisation isomerism", "Geometrical isomerism", "Linkage isomerism", "Coordination isomerism"],
    correctIndex: 3,
    explanation:
      "Coordination isomerism arises from the interchange of ligands between the cationic and anionic coordination entities of different metal ions.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-17",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Why do tetrahedral complexes of the type $[\\text{MA}_2\\text{B}_2]$ NOT show geometrical isomerism?",
    options: [
      "The relative positions of all four unidentate ligands attached to the central metal atom are equivalent with respect to each other",
      "All ligands in tetrahedral complexes are bidentate",
      "Tetrahedral complexes rapidly racemise at room temperature",
      "The bond angle is $90^\\circ$ between adjacent ligands",
    ],
    correctIndex: 0,
    explanation:
      "In a tetrahedron, every vertex is adjacent to every other vertex at the same angle ($109.5^\\circ$). Hence $[\\text{MA}_2\\text{B}_2]$ cannot have distinct cis/trans arrangements.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-18",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "How many geometrical isomers are possible for a square planar complex of the type $[\\text{Pt(NH}_3)(\\text{Br})(\\text{Cl})(\\text{py})]$ ($\\text{Mabcd}$)?",
    options: ["$2$", "$3$", "$4$", "$6$"],
    correctIndex: 1,
    explanation:
      "Fixing one ligand (say $\\text{NH}_3$) at position $1$, the ligand placed trans to it can be any of the remaining three ($\\text{Br}$, $\\text{Cl}$, or $\\text{py}$), yielding $3$ distinct geometrical isomers ($2$ cis and $1$ trans relative to any chosen pair).",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-19",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Facial ($fac$) and meridional ($mer$) geometrical isomers are exhibited by octahedral complexes of which general formula?",
    options: [
      "$[\\text{MA}_5\\text{B}]$",
      "$[\\text{MA}_4\\text{B}_2]$",
      "$[\\text{MA}_3\\text{B}_3]$",
      "$[\\text{M(AA)}_3]$",
    ],
    correctIndex: 2,
    explanation:
      "Octahedral complexes of type $[\\text{MA}_3\\text{B}_3]$, such as $[\\text{Co(NH}_3)_3(\\text{NO}_2)_3]$, show facial ($fac$, three identical ligands occupy adjacent corners of one octahedral face) and meridional ($mer$, around the meridian) isomerism.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-20",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following coordination entities exhibits optical isomerism?",
    options: [
      "$trans-[\\text{Co(en)}_2\\text{Cl}_2]^+$",
      "$[\\text{Pt(NH}_3)_2\\text{Cl}_2]$",
      "$[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$",
      "$cis-[\\text{Co(en)}_2\\text{Cl}_2]^+$",
    ],
    correctIndex: 3,
    explanation:
      "$cis-[\\text{Co(en)}_2\\text{Cl}_2]^+$ lacks a plane or centre of symmetry and forms a non-superimposable pair of mirror images ($d$ and $l$ enantiomers). Its $trans$ isomer and the other complexes possess symmetry planes and are optically inactive.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-21",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the total number of stereoisomers (both geometrical and optical) possible for $[\\text{Co(en)}_2\\text{Cl}_2]^+$?",
    options: ["$3$", "$2$", "$4$", "$6$"],
    correctIndex: 0,
    explanation:
      "It has $2$ geometrical isomers: $trans$ (optically inactive, $1$ form) and $cis$ (optically active, $d$ and $l$ enantiomers, $2$ forms). Total stereoisomers $= 1 + 2 = 3$.",
    difficulty: "Tricky",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-22",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "According to Valence Bond Theory, what are the hybridisation, geometry, and magnetic behaviour of $[\\text{Ni(CN)}_4]^{2-}$ ($Z$ of $\\text{Ni} = 28$)?",
    options: [
      "$sp^3$, tetrahedral, paramagnetic ($2$ unpaired $e^-$)",
      "$dsp^2$, square planar, diamagnetic ($0$ unpaired $e^-$)",
      "$sp^3$, tetrahedral, diamagnetic ($0$ unpaired $e^-$)",
      "$dsp^2$, square planar, paramagnetic ($2$ unpaired $e^-$)",
    ],
    correctIndex: 1,
    explanation:
      "$\\text{Ni}^{2+}$ is $3d^8$. Strong-field $\\text{CN}^-$ pairs up the two unpaired $3d$ electrons, vacating one $3d$ orbital for $dsp^2$ hybridisation. The complex is square planar and diamagnetic.",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-23",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the spin-only magnetic moment of $[\\text{NiCl}_4]^{2-}$ ($Z$ of $\\text{Ni} = 28$)?",
    options: ["$0.00\\text{ BM}$", "$1.73\\text{ BM}$", "$2.84\\text{ BM}$", "$3.87\\text{ BM}$"],
    correctIndex: 2,
    explanation:
      "In $[\\text{NiCl}_4]^{2-}$, $\\text{Ni}^{2+}$ ($3d^8$) is coordinated to weak-field $\\text{Cl}^-$ ligands, so no pairing occurs ($sp^3$ tetrahedral). There are $n = 2$ unpaired electrons, giving $\\mu = \\sqrt{2(2 + 2)} = \\sqrt{8} \\approx 2.84\\text{ BM}$.",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-24",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Between $[\\text{Co(NH}_3)_6]^{3+}$ and $[\\text{CoF}_6]^{3-}$, which statement is correct?",
    options: [
      "Both are inner orbital ($d^2sp^3$) diamagnetic complexes",
      "Both are outer orbital ($sp^3d^2$) paramagnetic complexes",
      "$[\\text{Co(NH}_3)_6]^{3+}$ is outer orbital ($sp^3d^2$) and $[\\text{CoF}_6]^{3-}$ is inner orbital ($d^2sp^3$)",
      "$[\\text{Co(NH}_3)_6]^{3+}$ is an inner orbital ($d^2sp^3$) diamagnetic complex, whereas $[\\text{CoF}_6]^{3-}$ is an outer orbital ($sp^3d^2$) paramagnetic complex",
    ],
    correctIndex: 3,
    explanation:
      "$\\text{Co}^{3+}$ is $3d^6$. With strong-field $\\text{NH}_3$, electrons pair up ($t_{2g}^6 e_g^0$) using inner $3d$ orbitals ($d^2sp^3$, diamagnetic). With weak-field $\\text{F}^-$, pairing does not occur ($t_{2g}^4 e_g^2$), so outer $4d$ orbitals are used ($sp^3d^2$, $4$ unpaired $e^-$, paramagnetic).",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-25",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What are the numbers of unpaired electrons in $[\\text{Fe(CN)}_6]^{3-}$ and $[\\text{FeF}_6]^{3-}$, respectively? ($Z$ of $\\text{Fe} = 26$)",
    options: ["$1$ and $5$", "$5$ and $1$", "$0$ and $4$", "$1$ and $4$"],
    correctIndex: 0,
    explanation:
      "In both complexes, iron is $\\text{Fe}^{3+}$ ($3d^5$). Strong-field $\\text{CN}^-$ forces pairing ($t_{2g}^5 e_g^0$), leaving $1$ unpaired electron. Weak-field $\\text{F}^-$ keeps all $5$ electrons unpaired ($t_{2g}^3 e_g^2$).",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-26",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the hybridisation and magnetic property of $[\\text{Ni(CO)}_4]$?",
    options: [
      "$dsp^2$ and diamagnetic",
      "$sp^3$ and diamagnetic",
      "$sp^3$ and paramagnetic",
      "$dsp^2$ and paramagnetic",
    ],
    correctIndex: 1,
    explanation:
      "In $[\\text{Ni(CO)}_4]$, $\\text{Ni}$ ($0$ oxidation state) has $3d^8 4s^2$. Under the influence of strong-field $\\text{CO}$, the $4s$ electrons shift into $3d$ to give $3d^{10}$ (all paired, diamagnetic), leaving empty $4s$ and $4p$ orbitals to undergo $sp^3$ tetrahedral hybridisation.",
    difficulty: "Tricky",
    topic: "Valence Bond Theory",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-27",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "According to the spectrochemical series, which sequence correctly orders the ligands in increasing field strength?",
    options: [
      "$\\text{CO} < \\text{CN}^- < \\text{NH}_3 < \\text{H}_2\\text{O} < \\text{Cl}^-$",
      "$\\text{H}_2\\text{O} < \\text{Cl}^- < \\text{F}^- < \\text{en} < \\text{CN}^-$",
      "$\\text{Cl}^- < \\text{F}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{CN}^-$",
      "$\\text{F}^- < \\text{Cl}^- < \\text{NH}_3 < \\text{H}_2\\text{O} < \\text{CO}$",
    ],
    correctIndex: 2,
    explanation:
      "The standard spectrochemical series order is $\\text{I}^- < \\text{Br}^- < \\text{SCN}^- < \\text{Cl}^- < \\text{S}^{2-} < \\text{F}^- < \\text{OH}^- < \\text{C}_2\\text{O}_4^{2-} < \\text{H}_2\\text{O} < \\text{NCS}^- < \\text{edta}^{4-} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$.",
    difficulty: "Easy",
    topic: "Crystal Field Splitting & Color",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-28",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "On the basis of Crystal Field Theory, what is the $d$-orbital electronic configuration of a $d^4$ metal ion in an octahedral complex when $\\Delta_o < P$ (weak field ligand)?",
    options: ["$t_{2g}^4 e_g^0$", "$t_{2g}^0 e_g^4$", "$t_{2g}^2 e_g^2$", "$t_{2g}^3 e_g^1$"],
    correctIndex: 3,
    explanation:
      "When $\\Delta_o < P$, pairing requires more energy than promotion to the $e_g$ level. Thus the fourth electron enters the $e_g$ orbital, giving the high-spin configuration $t_{2g}^3 e_g^1$.",
    difficulty: "Moderate",
    topic: "Crystal Field Splitting & Color",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-CHEM-05-29",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the Crystal Field Stabilisation Energy (CFSE) in terms of $\\Delta_o$ (excluding pairing energy) for a low-spin $d^6$ octahedral complex such as $[\\text{Co(NH}_3)_6]^{3+}$?",
    options: ["$-2.4\\,\\Delta_o$", "$-1.2\\,\\Delta_o$", "$-1.8\\,\\Delta_o$", "$-0.4\\,\\Delta_o$"],
    correctIndex: 0,
    explanation:
      "A low-spin $d^6$ octahedral complex has configuration $t_{2g}^6 e_g^0$. Each $t_{2g}$ electron stabilizes the system by $-0.4\\,\\Delta_o$, so $\\text{CFSE} = 6 \\times (-0.4\\,\\Delta_o) + 0 \\times (+0.6\\,\\Delta_o) = -2.4\\,\\Delta_o$.",
    difficulty: "Moderate",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-30",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Why are tetrahedral coordination complexes almost never low-spin?",
    options: [
      "Tetrahedral complexes have no crystal field splitting",
      "The tetrahedral splitting energy $\\Delta_t = \\frac{4}{9}\\Delta_o$ is always smaller than the pairing energy $P$",
      "In tetrahedral complexes, $t_2$ orbitals lie lower in energy than $e$ orbitals",
      "Only $d^{10}$ metal ions form tetrahedral complexes",
    ],
    correctIndex: 1,
    explanation:
      "For the same metal and ligands, $\\Delta_t \\approx \\frac{4}{9}\\Delta_o$, which is too small to overcome the electron pairing energy ($\\Delta_t < P$). Consequently, low-spin configurations are rarely observed in tetrahedral geometry.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-31",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Arrange the following $\\text{Co(III)}$ complexes in decreasing order of the wavelength ($\\lambda$) of light absorbed during $d\\text{--}d$ transition:\nI. $[\\text{Co(H}_2\\text{O)}_6]^{3+}$   II. $[\\text{Co(NH}_3)_6]^{3+}$   III. $[\\text{Co(CN)}_6]^{3-}$",
    options: [
      "$\\text{III} > \\text{II} > \\text{I}$",
      "$\\text{II} > \\text{I} > \\text{III}$",
      "$\\text{I} > \\text{II} > \\text{III}$",
      "$\\text{I} > \\text{III} > \\text{II}$",
    ],
    correctIndex: 2,
    explanation:
      "Ligand field strength increases in the order $\\text{H}_2\\text{O} < \\text{NH}_3 < \\text{CN}^-$, so crystal field splitting $\\Delta_o$ increases as $\\text{I} < \\text{II} < \\text{III}$. Since $\\Delta_o = \\frac{hc}{\\lambda}$, wavelength absorbed decreases as $\\text{I} > \\text{II} > \\text{III}$.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-32",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "A dilute aqueous solution of $[\\text{Ti(H}_2\\text{O)}_6]^{3+}$ is violet in colour, but upon strong heating to drive off all coordinated water molecules, the solid becomes colourless because:",
    options: [
      "$\\text{Ti}^{3+}$ gets oxidized to $\\text{Ti}^{4+}$",
      "Water molecules absorb green light directly",
      "The coordination number increases from $6$ to $8$",
      "In the absence of ligands, crystal field splitting disappears and $d\\text{--}d$ transitions no longer occur",
    ],
    correctIndex: 3,
    explanation:
      "Colour in $[\\text{Ti(H}_2\\text{O)}_6]^{3+}$ is due to $d\\text{--}d$ transition ($t_{2g}^1 e_g^0 \\to t_{2g}^0 e_g^1$) made possible by ligand-induced crystal field splitting. Removing the ligands eliminates the splitting, leaving the compound colourless.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-33",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "In metal carbonyls such as $[\\text{Fe(CO)}_5]$, synergic bonding strengthens the $\\text{M--C}$ bond. How does the $\\pi$-back-donation from filled metal $d$-orbitals occur?",
    options: [
      "Into a vacant antibonding $\\pi^*$ molecular orbital of $\\text{CO}$",
      "Into a filled bonding $\\sigma$-orbital of $\\text{CO}$",
      "Into an empty $2s$ orbital of oxygen",
      "From the oxygen lone pair to the metal $s$-orbital",
    ],
    correctIndex: 0,
    explanation:
      "In synergic bonding, $\\text{CO}$ donates a lone pair from carbon to a vacant metal orbital ($\\text{M}\\leftarrow\\text{C}$ $\\sigma$-bond), while the metal donates a pair of electrons from a filled $d$-orbital into the vacant antibonding $\\pi^*$ orbital of $\\text{CO}$ ($\\text{M}\\to\\text{C}$ $\\pi$-bond).",
    difficulty: "Tricky",
    topic: "Valence Bond Theory",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-CHEM-05-34",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which coordination compound is widely used in chemotherapy to inhibit the growth of tumours, and which metal ion is present at the centre of chlorophyll?",
    options: [
      "$trans-[\\text{Pt(NH}_3)_2\\text{Cl}_2]$ and $\\text{Fe}^{2+}$",
      "$cis-[\\text{Pt(NH}_3)_2\\text{Cl}_2]$ and $\\text{Mg}^{2+}$",
      "$[\\text{Ni(DMG)}_2]$ and $\\text{Co}^{3+}$",
      "$\\text{K}[\\text{Ag(CN)}_2]$ and $\\text{Mg}^{2+}$",
    ],
    correctIndex: 1,
    explanation:
      "$cis$-Platin ($cis-[\\text{Pt(NH}_3)_2\\text{Cl}_2]$) is used effectively in cancer chemotherapy, and chlorophyll (the green pigment of plants) is a coordination compound of magnesium ($\\text{Mg}^{2+}$).",
    difficulty: "Tricky",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027 Daily",
  },
];
