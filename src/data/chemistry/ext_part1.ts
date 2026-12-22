import { Question } from "../../types/exam";

export const CHEMISTRY_EXT_PART1: Question[] = [
  // ============================================================================
  // CHAPTER 1: SOLUTIONS (chem-1) — 35 Questions (CHEM-01-16 to CHEM-01-50)
  // ============================================================================
  {
    id: "CHEM-01-16",
    subject: "chemistry",
    chapterId: "chem-1",
    question: "What is the SI-compatible unit commonly used for the ebullioscopic constant ($K_b$)?",
    options: [
      "$\\text{K kg mol}^{-1}$",
      "$\\text{K mol kg}^{-1}$",
      "$\\text{K L mol}^{-1}$",
      "$\\text{K}^{-1}\\text{ kg mol}$",
    ],
    correctIndex: 0,
    explanation:
      "From $\\Delta T_b = K_b \\cdot m$, we have $K_b = \\frac{\\Delta T_b}{m}$. Since $\\Delta T_b$ is in $\\text{K}$ and molality $m$ is in $\\text{mol kg}^{-1}$, the unit of $K_b$ is $\\text{K kg mol}^{-1}$.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-17",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "According to the physical states of solute and solvent, which of the following is an example of a 'gas in solid' solution?",
    options: [
      "Camphor in nitrogen gas",
      "Solution of hydrogen in palladium",
      "Amalgam of mercury with sodium",
      "Copper dissolved in gold",
    ],
    correctIndex: 1,
    explanation:
      "Hydrogen gas absorbed/dissolved in solid palladium is a classic 'gas in solid' solution. Camphor in $\\text{N}_2$ is solid in gas, sodium amalgam is liquid in solid, and copper in gold is solid in solid.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-18",
    subject: "chemistry",
    chapterId: "chem-1",
    question: "Which of the following binary liquid mixtures shows negative deviation from Raoult's law?",
    options: [
      "Ethanol and water",
      "Carbon disulphide and acetone",
      "Chloroform and acetone",
      "Benzene and toluene",
    ],
    correctIndex: 2,
    explanation:
      "Chloroform ($\\text{CHCl}_3$) forms intermolecular hydrogen bonds with acetone ($\\text{CH}_3\\text{COCH}_3$), making $A\\text{--}B$ attractions stronger than $A\\text{--}A$ and $B\\text{--}B$ attractions. This reduces escaping tendency and causes negative deviation from Raoult's law.",
    difficulty: "Easy",
    topic: "Raoult's Law & Azeotropes",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-19",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "How does the solubility of a gas in a liquid generally change when temperature increases at constant pressure?",
    options: [
      "It increases because dissolution is endothermic",
      "It remains independent of temperature",
      "It first increases and then becomes zero",
      "It decreases because dissolution of a gas in liquid is generally exothermic",
    ],
    correctIndex: 3,
    explanation:
      "Dissolution of a gas in a liquid is an exothermic process ($\\Delta_{\\text{sol}}H < 0$). By Le Chatelier's principle, increasing temperature shifts the equilibrium in the backward direction, decreasing gas solubility.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-20",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which formula correctly defines the concentration of a trace solute in parts per million (ppm) by mass?",
    options: [
      "$\\frac{\\text{Mass of solute}}{\\text{Total mass of solution}} \\times 10^6$",
      "$\\frac{\\text{Mass of solute}}{\\text{Mass of solvent}} \\times 10^3$",
      "$\\frac{\\text{Moles of solute}}{\\text{Total moles of solution}} \\times 10^6$",
      "$\\frac{\\text{Mass of solution}}{\\text{Mass of solute}} \\times 10^6$",
    ],
    correctIndex: 0,
    explanation:
      "Parts per million (ppm) by mass is defined as the mass of the solute divided by the total mass of the solution multiplied by $10^6$.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-21",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Scuba divers use air diluted with helium (about $11.7\\%$ $\\text{He}$, $56.2\\%$ $\\text{N}_2$, and $32.1\\%$ $\\text{O}_2$) in their breathing cylinders primarily to avoid:",
    options: [
      "Hypoxia",
      "Bends (formation of painful $\\text{N}_2$ bubbles in blood)",
      "Osmotic shock",
      "Hyperglycaemia",
    ],
    correctIndex: 1,
    explanation:
      "At high underwater pressure, more $\\text{N}_2$ dissolves in blood. During ascent, pressure drops and $\\text{N}_2$ escapes as bubbles blocking capillaries (a painful condition called bends). Diluting with less-soluble $\\text{He}$ prevents this.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-22",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the ideal van't Hoff factor ($i$) for complete dissociation of aluminium sulphate, $\\text{Al}_2(\\text{SO}_4)_3$, in dilute aqueous solution?",
    options: ["$2$", "$3$", "$5$", "$4$"],
    correctIndex: 2,
    explanation:
      "One formula unit of $\\text{Al}_2(\\text{SO}_4)_3$ dissociates completely into $2\\text{ Al}^{3+}$ ions and $3\\text{ SO}_4^{2-}$ ions, producing a total of $2 + 3 = 5$ ions. Thus $i = 5$.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-23",
    subject: "chemistry",
    chapterId: "chem-1",
    question: "Reverse osmosis takes place across a semipermeable membrane when:",
    options: [
      "No external pressure is applied on either side",
      "Hydrostatic pressure on the pure solvent side exceeds the osmotic pressure",
      "Hydrostatic pressure on the solution side equals the osmotic pressure",
      "External pressure applied on the solution side exceeds the osmotic pressure",
    ],
    correctIndex: 3,
    explanation:
      "When an external pressure greater than the osmotic pressure ($P > \\Pi$) is applied on the solution side, solvent flows out of the solution into the pure solvent through the semipermeable membrane—this is reverse osmosis.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-24",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which of the following $0.1\\text{ M}$ aqueous solutions will have the HIGHEST vapour pressure at $298\\text{ K}$ (assuming complete dissociation of electrolytes)?",
    options: [
      "$0.1\\text{ M}$ Glucose",
      "$0.1\\text{ M }\\text{NaCl}$",
      "$0.1\\text{ M }\\text{BaCl}_2$",
      "$0.1\\text{ M }\\text{AlCl}_3$",
    ],
    correctIndex: 0,
    explanation:
      "Relative lowering of vapour pressure is proportional to the van't Hoff factor $i$. Glucose is a non-electrolyte ($i = 1$), whereas $\\text{NaCl}$ ($i=2$), $\\text{BaCl}_2$ ($i=3$), and $\\text{AlCl}_3$ ($i=4$) produce more particles. Hence $0.1\\text{ M}$ glucose shows the smallest lowering and highest vapour pressure.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-25",
    subject: "chemistry",
    chapterId: "chem-1",
    question: "Which statement is true for a binary azeotropic mixture at its boiling point?",
    options: [
      "Its components can be separated completely by simple fractional distillation",
      "It has the same composition in both the liquid and vapour phases",
      "It always obeys Raoult's law over the entire composition range",
      "Its boiling point continuously changes during boiling",
    ],
    correctIndex: 1,
    explanation:
      "An azeotrope is a constant-boiling mixture whose liquid and vapour phases have identical composition ($x_A = y_A$), so it cannot be separated by fractional distillation.",
    difficulty: "Easy",
    topic: "Raoult's Law & Azeotropes",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-26",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "For a dilute solution of a non-electrolyte of molarity $C$ at absolute temperature $T$, the osmotic pressure $\\Pi$ is given by:",
    options: [
      "$\\Pi = \\frac{C}{RT}$",
      "$\\Pi = \\frac{RT}{C}$",
      "$\\Pi = CRT$",
      "$\\Pi = \\frac{C R}{T}$",
    ],
    correctIndex: 2,
    explanation:
      "According to van't Hoff's equation for dilute solutions, osmotic pressure is $\\Pi = \\frac{n_2}{V}RT = CRT$, where $C$ is molarity and $R$ is the gas constant.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-27",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "When a human red blood cell is placed in a $1.5\\%\\text{ (w/v)}$ aqueous $\\text{NaCl}$ solution (hypertonic relative to $0.9\\%\\text{ NaCl}$), what happens to the cell?",
    options: [
      "It swells and bursts due to endosmosis",
      "It remains unchanged in size",
      "It divides into two equal cells",
      "It shrinks due to water flowing out of the cell (exosmosis)",
    ],
    correctIndex: 3,
    explanation:
      "Fluid inside blood cells is isotonic with $0.9\\%\\text{ (w/v)}$ $\\text{NaCl}$. A $1.5\\%$ $\\text{NaCl}$ solution is hypertonic, so water moves out of the cell by osmosis and the cell shrinks.",
    difficulty: "Easy",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-28",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the molarity of pure water at $298\\text{ K}$? (Density of water $= 1.0\\text{ g mL}^{-1}$, molar mass $= 18\\text{ g mol}^{-1}$)",
    options: ["$55.56\\text{ M}$", "$18.00\\text{ M}$", "$1.00\\text{ M}$", "$50.00\\text{ M}$"],
    correctIndex: 0,
    explanation:
      "$1\\text{ L}$ ($1000\\text{ mL}$) of pure water has a mass of $1000\\text{ g}$. Moles of water in $1\\text{ L} = \\frac{1000}{18} = 55.56\\text{ mol}$, so molarity $= 55.56\\text{ M}$.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-29",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What mass of $\\text{NaOH}$ (molar mass $= 40\\text{ g mol}^{-1}$) is required to prepare $500\\text{ mL}$ of a $0.25\\text{ M}$ aqueous solution?",
    options: ["$2.5\\text{ g}$", "$5.0\\text{ g}$", "$10.0\\text{ g}$", "$20.0\\text{ g}$"],
    correctIndex: 1,
    explanation:
      "Moles of $\\text{NaOH} = M \\times V(\\text{L}) = 0.25 \\times 0.500 = 0.125\\text{ mol}$. Mass of $\\text{NaOH} = 0.125 \\times 40 = 5.0\\text{ g}$.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-30",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "If $2.5\\text{ L}$ of $0.20\\text{ M}$ $\\text{HCl}$ is mixed with $2.5\\text{ L}$ of $0.60\\text{ M}$ $\\text{HCl}$, what is the molarity of the resulting solution?",
    options: ["$0.30\\text{ M}$", "$0.80\\text{ M}$", "$0.40\\text{ M}$", "$0.50\\text{ M}$"],
    correctIndex: 2,
    explanation:
      "Using $M_{\\text{mix}} = \\frac{M_1 V_1 + M_2 V_2}{V_1 + V_2} = \\frac{(0.20 \\times 2.5) + (0.60 \\times 2.5)}{2.5 + 2.5} = \\frac{0.50 + 1.50}{5.0} = 0.40\\text{ M}$.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-31",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Calculate the mole fraction of ethylene glycol ($\\text{C}_2\\text{H}_6\\text{O}_2$, molar mass $= 62\\text{ g mol}^{-1}$) in an aqueous solution containing $20\\%$ ethylene glycol by mass.",
    options: ["$0.322$", "$0.932$", "$0.136$", "$0.068$"],
    correctIndex: 3,
    explanation:
      "In $100\\text{ g}$ solution: mass of glycol $= 20\\text{ g}$ ($n_2 = \\frac{20}{62} = 0.3226\\text{ mol}$) and mass of water $= 80\\text{ g}$ ($n_1 = \\frac{80}{18} = 4.444\\text{ mol}$). Mole fraction $x_2 = \\frac{0.3226}{0.3226 + 4.444} = \\frac{0.3226}{4.767} \\approx 0.068$.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-32",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A $0.2\\text{ molal}$ aqueous solution of $\\text{KCl}$ freezes at $-0.680^\\circ\\text{C}$. Given $K_f$ for water $= 1.86\\text{ K kg mol}^{-1}$, what is the van't Hoff factor ($i$) of $\\text{KCl}$ at this concentration?",
    options: ["$1.83$", "$1.50$", "$2.00$", "$0.91$"],
    correctIndex: 0,
    explanation:
      "Here $\\Delta T_f = 0 - (-0.680) = 0.680\\text{ K}$. Using $\\Delta T_f = i K_f m$, we get $i = \\frac{0.680}{1.86 \\times 0.2} = \\frac{0.680}{0.372} \\approx 1.83$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-33",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "At $300\\text{ K}$, $36\\text{ g}$ of glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, molar mass $= 180\\text{ g mol}^{-1}$) dissolved in $1\\text{ L}$ of solution exerts an osmotic pressure of $4.98\\text{ bar}$. What is the molarity of another glucose solution having an osmotic pressure of $1.52\\text{ bar}$ at the same temperature?",
    options: ["$0.200\\text{ M}$", "$0.061\\text{ M}$", "$0.122\\text{ M}$", "$0.031\\text{ M}$"],
    correctIndex: 1,
    explanation:
      "For the first solution, $C_1 = \\frac{36/180}{1} = 0.200\\text{ M}$. At constant temperature, $\\Pi \\propto C$, so $C_2 = C_1 \\times \\frac{\\Pi_2}{\\Pi_1} = 0.200 \\times \\frac{1.52}{4.98} \\approx 0.061\\text{ M}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-34",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "The vapour pressure of pure benzene at a certain temperature is $0.850\\text{ bar}$. When $0.5\\text{ g}$ of a non-volatile non-electrolyte solid is dissolved in $39.0\\text{ g}$ of benzene (molar mass $= 78\\text{ g mol}^{-1}$), the vapour pressure becomes $0.845\\text{ bar}$. Using the dilute-solution approximation $\\frac{p^\\circ - p}{p^\\circ} \\approx \\frac{n_2}{n_1}$, find the molar mass of the solid.",
    options: [
      "$85\\text{ g mol}^{-1}$",
      "$120\\text{ g mol}^{-1}$",
      "$170\\text{ g mol}^{-1}$",
      "$340\\text{ g mol}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "Moles of benzene $n_1 = \\frac{39.0}{78} = 0.5\\text{ mol}$. Using $\\frac{0.850 - 0.845}{0.850} = \\frac{0.5 / M_2}{0.5} \\Rightarrow \\frac{0.005}{0.850} = \\frac{1}{M_2} \\Rightarrow M_2 = \\frac{0.850}{0.005} = 170\\text{ g mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-35",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Calculate the mass of urea ($\\text{NH}_2\\text{CONH}_2$, molar mass $= 60\\text{ g mol}^{-1}$) present in $2.03\\text{ kg}$ of a $0.25\\text{ molal}$ aqueous solution.",
    options: ["$15.0\\text{ g}$", "$25.0\\text{ g}$", "$60.0\\text{ g}$", "$30.0\\text{ g}$"],
    correctIndex: 3,
    explanation:
      "A $0.25\\text{ m}$ aqueous solution contains $0.25\\text{ mol}$ ($0.25 \\times 60 = 15\\text{ g}$) of urea in $1000\\text{ g}$ of water, giving a total solution mass of $1015\\text{ g} = 1.015\\text{ kg}$. Therefore, $2.03\\text{ kg}$ ($2 \\times 1.015\\text{ kg}$) of this solution contains $2 \\times 15 = 30.0\\text{ g}$ of urea.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-36",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the osmotic pressure of a $0.05\\text{ M}$ aqueous solution of sucrose at $300\\text{ K}$? ($R = 0.0821\\text{ L atm K}^{-1}\\text{ mol}^{-1}$)",
    options: ["$1.23\\text{ atm}$", "$2.46\\text{ atm}$", "$0.62\\text{ atm}$", "$12.3\\text{ atm}$"],
    correctIndex: 0,
    explanation:
      "Sucrose is a non-electrolyte ($i = 1$). Using $\\Pi = CRT = 0.05 \\times 0.0821 \\times 300 = 1.2315\\text{ atm} \\approx 1.23\\text{ atm}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-37",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "How many grams of $\\text{NaCl}$ (molar mass $= 58.5\\text{ g mol}^{-1}$) must be dissolved in $200\\text{ g}$ of water to lower its freezing point by $1.86\\text{ K}$, assuming complete dissociation? ($K_f$ for water $= 1.86\\text{ K kg mol}^{-1}$)",
    options: ["$11.70\\text{ g}$", "$5.85\\text{ g}$", "$2.93\\text{ g}$", "$23.40\\text{ g}$"],
    correctIndex: 1,
    explanation:
      "For $\\text{NaCl}$, $i = 2$. Using $\\Delta T_f = i K_f \\frac{w_2}{M_2 \\times w_1(\\text{kg})}$, we get $1.86 = 2 \\times 1.86 \\times \\frac{w_2}{58.5 \\times 0.2} \\Rightarrow 1 = \\frac{2w_2}{11.7} \\Rightarrow w_2 = 5.85\\text{ g}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-38",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A mixture is prepared by combining $300\\text{ g}$ of a $25\\%$ (w/w) aqueous solution and $400\\text{ g}$ of a $40\\%$ (w/w) aqueous solution of the same solute. What is the mass percentage of the solute in the resulting mixture?",
    options: ["$32.50\\%$", "$35.00\\%$", "$33.57\\%$", "$65.00\\%$"],
    correctIndex: 2,
    explanation:
      "Total mass of solute $= 0.25(300) + 0.40(400) = 75 + 160 = 235\\text{ g}$. Total mass of solution $= 300 + 400 = 700\\text{ g}$. Mass percentage $= \\frac{235}{700} \\times 100 = 33.57\\%$.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-39",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which of the following $0.1\\text{ molal}$ aqueous solutions has the HIGHEST freezing point (assuming complete dissociation of electrolytes)?",
    options: [
      "$0.1\\text{ m }\\text{Al}_2(\\text{SO}_4)_3$",
      "$0.1\\text{ m }\\text{MgCl}_2$",
      "$0.1\\text{ m }\\text{KCl}$",
      "$0.1\\text{ m}$ Glucose",
    ],
    correctIndex: 3,
    explanation:
      "Depression in freezing point $\\Delta T_f = i K_f m$ is smallest for glucose ($i = 1$). Since $T_f = T_f^\\circ - \\Delta T_f$, the smallest depression corresponds to the highest freezing point.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-40",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "For a binary liquid mixture showing positive deviation from Raoult's law, which set of thermodynamic signs holds true?",
    options: [
      "$\\Delta_{\\text{mix}}H > 0,\\ \\Delta_{\\text{mix}}V > 0,\\ \\Delta_{\\text{mix}}G < 0$",
      "$\\Delta_{\\text{mix}}H < 0,\\ \\Delta_{\\text{mix}}V < 0,\\ \\Delta_{\\text{mix}}G < 0$",
      "$\\Delta_{\\text{mix}}H > 0,\\ \\Delta_{\\text{mix}}V = 0,\\ \\Delta_{\\text{mix}}G > 0$",
      "$\\Delta_{\\text{mix}}H = 0,\\ \\Delta_{\\text{mix}}V > 0,\\ \\Delta_{\\text{mix}}G < 0$",
    ],
    correctIndex: 0,
    explanation:
      "In positive deviation, $A\\text{--}B$ interactions are weaker than $A\\text{--}A$ and $B\\text{--}B$ interactions, so mixing absorbs heat ($\\Delta_{\\text{mix}}H > 0$) and expands slightly ($\\Delta_{\\text{mix}}V > 0$). Because mixing is spontaneous, $\\Delta_{\\text{mix}}G < 0$.",
    difficulty: "Moderate",
    topic: "Raoult's Law & Azeotropes",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-41",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "An aqueous solution of a non-electrolyte boils at a temperature elevated by $\\Delta T_b = 0.026\\text{ K}$. What is the depression in freezing point ($\\Delta T_f$) of the same solution? ($K_b = 0.52\\text{ K kg mol}^{-1}$, $K_f = 1.86\\text{ K kg mol}^{-1}$)",
    options: ["$0.052\\text{ K}$", "$0.093\\text{ K}$", "$0.186\\text{ K}$", "$0.007\\text{ K}$"],
    correctIndex: 1,
    explanation:
      "Since $\\Delta T_b = K_b m$ and $\\Delta T_f = K_f m$, dividing gives $\\Delta T_f = \\Delta T_b \\times \\frac{K_f}{K_b} = 0.026 \\times \\frac{1.86}{0.52} = 0.05 \\times 1.86 = 0.093\\text{ K}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-42",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Calculate the molarity of a $20\\%$ (w/w) aqueous $\\text{KI}$ solution whose density is $1.202\\text{ g mL}^{-1}$. (Molar mass of $\\text{KI} = 166\\text{ g mol}^{-1}$)",
    options: ["$1.20\\text{ M}$", "$2.40\\text{ M}$", "$1.45\\text{ M}$", "$0.72\\text{ M}$"],
    correctIndex: 2,
    explanation:
      "Using $M = \\frac{10 \\times d \\times (\\%\\text{ w/w})}{M_2} = \\frac{10 \\times 1.202 \\times 20}{166} = \\frac{240.4}{166} \\approx 1.45\\text{ M}$.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-43",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "$100\\text{ mL}$ of liquid $A$ (molar mass $= 140\\text{ g mol}^{-1}$, density $= 1.4\\text{ g mL}^{-1}$) and $100\\text{ mL}$ of liquid $B$ (molar mass $= 180\\text{ g mol}^{-1}$, density $= 0.9\\text{ g mL}^{-1}$) form an ideal solution. If the vapour pressures of pure $A$ and pure $B$ are $300\\text{ torr}$ and $150\\text{ torr}$ respectively, what is the total vapour pressure of the solution?",
    options: ["$225\\text{ torr}$", "$200\\text{ torr}$", "$275\\text{ torr}$", "$250\\text{ torr}$"],
    correctIndex: 3,
    explanation:
      "Moles of $A$: $n_A = \\frac{100 \\times 1.4}{140} = 1.0\\text{ mol}$. Moles of $B$: $n_B = \\frac{100 \\times 0.9}{180} = 0.5\\text{ mol}$. Hence $x_A = \\frac{1.0}{1.5} = \\frac{2}{3}$ and $x_B = \\frac{1}{3}$. Total pressure $P = x_A p_A^\\circ + x_B p_B^\\circ = \\frac{2}{3}(300) + \\frac{1}{3}(150) = 200 + 50 = 250\\text{ torr}$.",
    difficulty: "Tricky",
    topic: "Raoult's Law & Azeotropes",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-44",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Henry's law constant ($K_H$) for $\\text{CO}_2$ in water at $298\\text{ K}$ is $1.67 \\times 10^8\\text{ Pa}$. Approximately how many moles of $\\text{CO}_2$ dissolve in $500\\text{ mL}$ of water packed under $2.53 \\times 10^5\\text{ Pa}$ $\\text{CO}_2$ pressure at $298\\text{ K}$? (Density of water $= 1.0\\text{ g mL}^{-1}$)",
    options: ["$0.042\\text{ mol}$", "$0.084\\text{ mol}$", "$0.021\\text{ mol}$", "$0.420\\text{ mol}$"],
    correctIndex: 0,
    explanation:
      "By Henry's law, $x_{\\text{CO}_2} = \\frac{p}{K_H} = \\frac{2.53 \\times 10^5}{1.67 \\times 10^8} \\approx 1.515 \\times 10^{-3}$. Moles of water in $500\\text{ g}$ is $n_1 = \\frac{500}{18} \\approx 27.78\\text{ mol}$. Thus $n_{\\text{CO}_2} \\approx x_{\\text{CO}_2} \\cdot n_1 = 1.515 \\times 10^{-3} \\times 27.78 \\approx 0.042\\text{ mol}$.",
    difficulty: "Tricky",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-45",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "At $300\\text{ K}$, $100\\text{ mL}$ of an aqueous solution contains $1.2\\text{ g}$ of a polymer of molar mass $120,000\\text{ g mol}^{-1}$. Calculate its osmotic pressure in pascals ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$).",
    options: ["$24.9\\text{ Pa}$", "$249.4\\text{ Pa}$", "$2494.2\\text{ Pa}$", "$2.49\\text{ Pa}$"],
    correctIndex: 1,
    explanation:
      "Moles of polymer $n = \\frac{1.2}{120000} = 10^{-5}\\text{ mol}$. Volume $V = 100\\text{ mL} = 10^{-4}\\text{ m}^3$. Osmotic pressure $\\Pi = \\frac{nRT}{V} = \\frac{10^{-5} \\times 8.314 \\times 300}{10^{-4}} = 249.42\\text{ Pa} \\approx 249.4\\text{ Pa}$.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-46",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "For an ideal binary solution of liquids $A$ and $B$, the total vapour pressure at constant temperature is given by $P_{\\text{total}} = (120 + 80 x_A)\\text{ mm Hg}$, where $x_A$ is the mole fraction of $A$ in the liquid phase. What are the vapour pressures of pure $A$ ($p_A^\\circ$) and pure $B$ ($p_B^\\circ$)?",
    options: [
      "$p_A^\\circ = 120\\text{ mm Hg},\\ p_B^\\circ = 80\\text{ mm Hg}$",
      "$p_A^\\circ = 80\\text{ mm Hg},\\ p_B^\\circ = 120\\text{ mm Hg}$",
      "$p_A^\\circ = 200\\text{ mm Hg},\\ p_B^\\circ = 120\\text{ mm Hg}$",
      "$p_A^\\circ = 200\\text{ mm Hg},\\ p_B^\\circ = 80\\text{ mm Hg}$",
    ],
    correctIndex: 2,
    explanation:
      "Setting $x_A = 0$ gives $p_B^\\circ = 120\\text{ mm Hg}$. Setting $x_A = 1$ gives $p_A^\\circ = 120 + 80(1) = 200\\text{ mm Hg}$.",
    difficulty: "Tricky",
    topic: "Raoult's Law & Azeotropes",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-47",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "$19.5\\text{ g}$ of fluoroacetic acid ($\\text{CH}_2\\text{FCOOH}$, molar mass $= 78\\text{ g mol}^{-1}$) is dissolved in $500\\text{ g}$ of water, producing a freezing point depression of $1.0^\\circ\\text{C}$. What are the van't Hoff factor ($i$) and approximate dissociation constant ($K_a$) of the acid? ($K_f = 1.86\\text{ K kg mol}^{-1}$)",
    options: [
      "$i = 1.075,\\ K_a = 1.50 \\times 10^{-3}$",
      "$i = 1.150,\\ K_a = 6.14 \\times 10^{-3}$",
      "$i = 1.038,\\ K_a = 7.50 \\times 10^{-4}$",
      "$i = 1.075,\\ K_a = 3.07 \\times 10^{-3}$",
    ],
    correctIndex: 3,
    explanation:
      "Molality $m = \\frac{19.5/78}{0.5} = 0.5\\text{ m}$. From $\\Delta T_f = i K_f m$, $i = \\frac{1.0}{1.86 \\times 0.5} = 1.0753$. Thus $\\alpha = i - 1 = 0.0753$. Then $K_a = \\frac{m \\alpha^2}{1 - \\alpha} = \\frac{0.5 \\times (0.0753)^2}{0.9247} \\approx 3.07 \\times 10^{-3}$.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-48",
    subject: "chemistry",
    chapterId: "chem-1",
    question: "What is the normality of a $0.20\\text{ M}$ aqueous solution of phosphorous acid ($\\text{H}_3\\text{PO}_3$)?",
    options: ["$0.40\\text{ N}$", "$0.60\\text{ N}$", "$0.20\\text{ N}$", "$0.10\\text{ N}$"],
    correctIndex: 0,
    explanation:
      "Phosphorous acid ($\\text{H}_3\\text{PO}_3$) has two ionisable $-\\text{OH}$ protons and one non-ionisable $\\text{P--H}$ bond, so its basicity ($n$-factor) is $2$. Therefore, Normality $= M \\times n = 0.20 \\times 2 = 0.40\\text{ N}$.",
    difficulty: "Tricky",
    topic: "Molarity, Molality & Henry Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-01-49",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Equal volumes of $0.1\\text{ M }\\text{AgNO}_3$ and $0.2\\text{ M }\\text{NaCl}$ aqueous solutions are mixed. Assuming complete precipitation of $\\text{AgCl}$, what is the total molarity of all dissolved ions remaining in the final solution?",
    options: ["$0.30\\text{ M}$", "$0.20\\text{ M}$", "$0.15\\text{ M}$", "$0.40\\text{ M}$"],
    correctIndex: 1,
    explanation:
      "Take $1\\text{ L}$ of each solution (total volume $= 2\\text{ L}$). Initial moles: $\\text{Ag}^+ = 0.1$, $\\text{NO}_3^- = 0.1$, $\\text{Na}^+ = 0.2$, $\\text{Cl}^- = 0.2$. All $0.1\\text{ mol}$ $\\text{Ag}^+$ precipitates with $0.1\\text{ mol}$ $\\text{Cl}^-$ as $\\text{AgCl(s)}$. Remaining dissolved ions: $0.1\\text{ mol }\\text{NO}_3^- + 0.2\\text{ mol }\\text{Na}^+ + 0.1\\text{ mol }\\text{Cl}^- = 0.4\\text{ mol}$ in $2\\text{ L}$, giving $0.20\\text{ M}$.",
    difficulty: "Tricky",
    topic: "Molarity, Molality & Henry Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-01-50",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Two aqueous solutions of glucose have osmotic pressures $1.2\\text{ atm}$ and $2.4\\text{ atm}$ at the same temperature. If $200\\text{ mL}$ of the first solution is mixed with $400\\text{ mL}$ of the second solution at the same temperature, what is the osmotic pressure of the resulting mixture?",
    options: ["$1.8\\text{ atm}$", "$1.6\\text{ atm}$", "$2.0\\text{ atm}$", "$2.2\\text{ atm}$"],
    correctIndex: 2,
    explanation:
      "Since $\\Pi \\propto C$ at constant $T$, $\\Pi_{\\text{mix}} = \\frac{\\Pi_1 V_1 + \\Pi_2 V_2}{V_1 + V_2} = \\frac{(1.2 \\times 200) + (2.4 \\times 400)}{200 + 400} = \\frac{240 + 960}{600} = 2.0\\text{ atm}$.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Self-Made GUJCET 2027",
  },

  // ============================================================================
  // CHAPTER 2: ELECTROCHEMISTRY (chem-2) — 35 Questions (CHEM-02-16 to CHEM-02-50)
  // ============================================================================
  {
    id: "CHEM-02-16",
    subject: "chemistry",
    chapterId: "chem-2",
    question: "By international convention, the standard electrode potential of the Standard Hydrogen Electrode (SHE) at $298\\text{ K}$ is assigned a value of:",
    options: ["$+1.00\\text{ V}$", "$-0.76\\text{ V}$", "$+0.34\\text{ V}$", "$0.00\\text{ V}$"],
    correctIndex: 3,
    explanation:
      "The Standard Hydrogen Electrode ($\\text{Pt(s)} \\mid \\text{H}_2\\text{(g, 1 bar)} \\mid \\text{H}^+\\text{(aq, 1 M)}$) is used as the primary reference electrode and is assigned a standard potential of exactly $0.00\\text{ V}$.",
    difficulty: "Easy",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-17",
    subject: "chemistry",
    chapterId: "chem-2",
    question: "Which expression correctly relates electrical conductance ($G$), conductivity ($\\kappa$), length ($l$), and cross-sectional area ($A$) of a conductor?",
    options: [
      "$G = \\kappa \\frac{A}{l}$",
      "$G = \\kappa \\frac{l}{A}$",
      "$G = \\frac{1}{\\kappa}\\frac{A}{l}$",
      "$G = \\kappa \\cdot l \\cdot A$",
    ],
    correctIndex: 0,
    explanation:
      "Since resistance $R = \\rho \\frac{l}{A}$ and conductance $G = \\frac{1}{R}$ while conductivity $\\kappa = \\frac{1}{\\rho}$, we obtain $G = \\kappa \\frac{A}{l}$.",
    difficulty: "Easy",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-18",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Why is alternating current (AC) preferred over direct current (DC) when measuring the resistance of an ionic solution in a conductivity cell?",
    options: [
      "AC increases the speed of ions by heating the solution",
      "DC causes electrolysis and alters the concentration of the solution near the electrodes",
      "AC converts weak electrolytes into strong electrolytes",
      "DC cannot pass through aqueous solutions",
    ],
    correctIndex: 1,
    explanation:
      "Passing direct current through an ionic solution causes electrolysis, changing the composition of the solution and polarizing the electrodes. Using an AC source prevents net electrolysis.",
    difficulty: "Easy",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-19",
    subject: "chemistry",
    chapterId: "chem-2",
    question: "In a dry cell (Leclanche cell), the anode and cathode respectively consist of:",
    options: [
      "Graphite rod (anode) and zinc container (cathode)",
      "Lead plate (anode) and $\\text{PbO}_2$ grid (cathode)",
      "Zinc container (anode) and carbon (graphite) rod surrounded by $\\text{MnO}_2$ and carbon powder (cathode)",
      "Zinc-mercury amalgam (anode) and $\\text{HgO}$ paste (cathode)",
    ],
    correctIndex: 2,
    explanation:
      "In a Leclanche dry cell, the zinc container acts as the anode ($\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-$) and the central carbon rod surrounded by powdered $\\text{MnO}_2$ and carbon acts as the cathode.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-20",
    subject: "chemistry",
    chapterId: "chem-2",
    question: "During the electrochemical corrosion (rusting) of iron, which reaction occurs at the anodic spot?",
    options: [
      "$\\text{O}_2\\text{(g)} + 4\\text{H}^+\\text{(aq)} + 4e^- \\rightarrow 2\\text{H}_2\\text{O(l)}$",
      "$2\\text{Fe}^{2+}\\text{(aq)} + 2\\text{H}_2\\text{O(l)} + \\frac{1}{2}\\text{O}_2\\text{(g)} \\rightarrow \\text{Fe}_2\\text{O}_3\\text{(s)} + 4\\text{H}^+\\text{(aq)}$",
      "$\\text{Fe}^{3+}\\text{(aq)} + e^- \\rightarrow \\text{Fe}^{2+}\\text{(aq)}$",
      "$2\\text{Fe(s)} \\rightarrow 2\\text{Fe}^{2+}\\text{(aq)} + 4e^-$",
    ],
    correctIndex: 3,
    explanation:
      "At the anodic spot on iron, metallic iron undergoes oxidation to $\\text{Fe}^{2+}$ ions: $2\\text{Fe(s)} \\rightarrow 2\\text{Fe}^{2+}\\text{(aq)} + 4e^-$. The released electrons move through the metal to cathodic spots where $\\text{O}_2$ is reduced.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-21",
    subject: "chemistry",
    chapterId: "chem-2",
    question: "What is the approximate total electrical charge carried by $1\\text{ mole}$ of electrons ($1\\text{ Faraday}$)?",
    options: [
      "$96,487\\text{ C mol}^{-1}$",
      "$6.022 \\times 10^{23}\\text{ C mol}^{-1}$",
      "$1.602 \\times 10^{-19}\\text{ C mol}^{-1}$",
      "$9,650\\text{ C mol}^{-1}$",
    ],
    correctIndex: 0,
    explanation:
      "Charge on one mole of electrons $F = N_A \\times e = 6.02214 \\times 10^{23} \\times 1.60218 \\times 10^{-19} \\approx 96,487\\text{ C mol}^{-1}$ (commonly approximated as $96,500\\text{ C mol}^{-1}$).",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-22",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Which of the following $0.1\\text{ M}$ aqueous solutions exhibits a steep, non-linear rise in molar conductivity ($\\Lambda_m$) upon dilution near infinite dilution?",
    options: [
      "$\\text{NaCl}$",
      "$\\text{CH}_3\\text{COOH}$",
      "$\\text{KCl}$",
      "$\\text{HCl}$",
    ],
    correctIndex: 1,
    explanation:
      "Acetic acid ($\\text{CH}_3\\text{COOH}$) is a weak electrolyte. On dilution, its degree of dissociation ($\\alpha$) increases sharply, causing $\\Lambda_m$ to rise steeply near zero concentration, unlike strong electrolytes ($\\text{NaCl}, \\text{KCl}, \\text{HCl}$).",
    difficulty: "Easy",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-23",
    subject: "chemistry",
    chapterId: "chem-2",
    question: "Why does the cell potential of a mercury cell remain practically constant at $1.35\\text{ V}$ throughout its lifetime?",
    options: [
      "It is continuously recharged from ambient light",
      "The electrolyte $\\text{KOH}$ is consumed linearly with time",
      "The overall cell reaction does not involve any ion in solution whose concentration changes",
      "Mercury acts as a catalyst keeping voltage constant",
    ],
    correctIndex: 2,
    explanation:
      "The overall reaction of a mercury cell is $\\text{Zn(Hg)} + \\text{HgO(s)} \\rightarrow \\text{ZnO(s)} + \\text{Hg(l)}$. Since no dissolved ions appear in the net equation, their concentrations do not change during operation, keeping cell voltage constant at $\\sim 1.35\\text{ V}$.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-24",
    subject: "chemistry",
    chapterId: "chem-2",
    question: "For an electrochemical cell reaction to proceed spontaneously as written, which condition must hold?",
    options: [
      "$\\Delta_r G > 0$ and $E_{\\text{cell}} > 0$",
      "$\\Delta_r G > 0$ and $E_{\\text{cell}} < 0$",
      "$\\Delta_r G = 0$ and $E_{\\text{cell}} > 0$",
      "$\\Delta_r G < 0$ and $E_{\\text{cell}} > 0$",
    ],
    correctIndex: 3,
    explanation:
      "Since $\\Delta_r G = -nFE_{\\text{cell}}$, a spontaneous process requires $\\Delta_r G < 0$, which corresponds to $E_{\\text{cell}} > 0$.",
    difficulty: "Easy",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-25",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "During the electrolysis of dilute aqueous $\\text{H}_2\\text{SO}_4$ using inert platinum electrodes, the gas evolved at the anode is:",
    options: ["$\\text{O}_2$", "$\\text{H}_2$", "$\\text{SO}_2$", "$\\text{SO}_3$"],
    correctIndex: 0,
    explanation:
      "In dilute $\\text{H}_2\\text{SO}_4$, water is oxidized preferentially at the anode according to $2\\text{H}_2\\text{O(l)} \\rightarrow \\text{O}_2\\text{(g)} + 4\\text{H}^+\\text{(aq)} + 4e^-$, liberating oxygen gas.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-26",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Which of the following metals is most suitable for sacrificial (cathodic) protection of iron structures against rusting?",
    options: ["Copper", "Magnesium", "Silver", "Gold"],
    correctIndex: 1,
    explanation:
      "Sacrificial protection requires a metal with a more negative reduction potential (more easily oxidized) than iron ($E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\text{ V}$). Magnesium ($E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2.37\\text{ V}$) oxidizes preferentially, keeping iron protected.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-27",
    subject: "chemistry",
    chapterId: "chem-2",
    question: "Which secondary battery has a longer useful life than a lead storage battery and uses $\\text{KOH}$ as electrolyte?",
    options: [
      "Leclanche dry cell",
      "Mercury button cell",
      "Nickel-cadmium cell",
      "Daniell cell",
    ],
    correctIndex: 2,
    explanation:
      "The nickel-cadmium (Ni-Cd) secondary cell is rechargeable, uses $\\text{KOH}$ electrolyte, and has a longer service life than a lead storage battery (though it is more expensive).",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-28",
    subject: "chemistry",
    chapterId: "chem-2",
    question: "How many Faradays of electricity are required to oxidize $1\\text{ mole}$ of $\\text{H}_2\\text{O}$ to $\\text{O}_2$?",
    options: ["$1\\text{ F}$", "$4\\text{ F}$", "$0.5\\text{ F}$", "$2\\text{ F}$"],
    correctIndex: 3,
    explanation:
      "The oxidation half-reaction is $\\text{H}_2\\text{O(l)} \\rightarrow \\frac{1}{2}\\text{O}_2\\text{(g)} + 2\\text{H}^+\\text{(aq)} + 2e^-$. Thus oxidizing $1\\text{ mole}$ of $\\text{H}_2\\text{O}$ releases $2\\text{ moles}$ of electrons, requiring $2\\text{ F}$ of charge.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-29",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "How many Faradays of charge are required to completely reduce $1\\text{ mole}$ of permanganate ions ($\\text{MnO}_4^-$) to $\\text{Mn}^{2+}$ in acidic solution?",
    options: ["$5\\text{ F}$", "$3\\text{ F}$", "$2\\text{ F}$", "$7\\text{ F}$"],
    correctIndex: 0,
    explanation:
      "In acidic medium, $\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\rightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$. Therefore, $1\\text{ mole}$ of $\\text{MnO}_4^-$ requires $5\\text{ moles}$ of electrons, i.e., $5\\text{ F}$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-30",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Calculate the EMF of the cell $\\text{Mg(s)} \\mid \\text{Mg}^{2+}(0.001\\text{ M}) \\parallel \\text{Cu}^{2+}(0.0001\\text{ M}) \\mid \\text{Cu(s)}$ at $298\\text{ K}$. Given $E^\\circ_{\\text{cell}} = 2.71\\text{ V}$ and $\\frac{2.303RT}{F} = 0.059\\text{ V}$.",
    options: ["$2.74\\text{ V}$", "$2.68\\text{ V}$", "$2.65\\text{ V}$", "$2.71\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "Here $n = 2$ and $Q = \\frac{[\\text{Mg}^{2+}]}{[\\text{Cu}^{2+}]} = \\frac{10^{-3}}{10^{-4}} = 10$. By Nernst equation, $E_{\\text{cell}} = 2.71 - \\frac{0.059}{2}\\log(10) = 2.71 - 0.0295 = 2.6805\\text{ V} \\approx 2.68\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-31",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "The conductivity of a $0.001028\\text{ mol L}^{-1}$ acetic acid solution is $4.95 \\times 10^{-5}\\text{ S cm}^{-1}$. What is its molar conductivity ($\\Lambda_m$)?",
    options: [
      "$4.82\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$96.3\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$48.15\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$481.5\\text{ S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "Using $\\Lambda_m = \\frac{\\kappa \\times 1000}{c} = \\frac{4.95 \\times 10^{-5} \\times 1000}{0.001028} = \\frac{0.0495}{0.001028} \\approx 48.15\\text{ S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-32",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given $\\Lambda_m^\\circ(\\text{NaCl}) = 126.4$, $\\Lambda_m^\\circ(\\text{NaBr}) = 128.2$, and $\\Lambda_m^\\circ(\\text{KCl}) = 149.9\\text{ S cm}^2\\text{ mol}^{-1}$, calculate $\\Lambda_m^\\circ(\\text{KBr})$.",
    options: [
      "$148.1\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$104.7\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$278.1\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$151.7\\text{ S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{KBr}) = \\Lambda_m^\\circ(\\text{KCl}) + \\Lambda_m^\\circ(\\text{NaBr}) - \\Lambda_m^\\circ(\\text{NaCl}) = 149.9 + 128.2 - 126.4 = 151.7\\text{ S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-33",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "A steady current of $2.0\\text{ A}$ is passed through molten $\\text{Al}_2\\text{O}_3$ for $965\\text{ seconds}$. What mass of aluminium ($\\text{Al} = 27\\text{ g mol}^{-1}$) is deposited at the cathode? ($F = 96500\\text{ C mol}^{-1}$)",
    options: ["$0.18\\text{ g}$", "$0.54\\text{ g}$", "$0.27\\text{ g}$", "$0.09\\text{ g}$"],
    correctIndex: 0,
    explanation:
      "Charge $Q = I \\times t = 2.0 \\times 965 = 1930\\text{ C} = 0.02\\text{ F}$. For $\\text{Al}^{3+} + 3e^- \\rightarrow \\text{Al}$, equivalent mass $= \\frac{27}{3} = 9\\text{ g eq}^{-1}$. Mass deposited $= 0.02 \\times 9 = 0.18\\text{ g}$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-34",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given $E^\\circ_{\\text{Cr}^{3+}/\\text{Cr}} = -0.74\\text{ V}$ and $E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\text{ V}$, calculate $E^\\circ_{\\text{cell}}$ for the reaction $2\\text{Cr(s)} + 3\\text{Fe}^{2+}\\text{(aq)} \\rightarrow 2\\text{Cr}^{3+}\\text{(aq)} + 3\\text{Fe(s)}$.",
    options: ["$-1.18\\text{ V}$", "$+0.30\\text{ V}$", "$+0.16\\text{ V}$", "$-0.30\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "Chromium is oxidized (anode) and $\\text{Fe}^{2+}$ is reduced (cathode). $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = -0.44 - (-0.74) = +0.30\\text{ V}$. Standard potentials are intensive properties and are not multiplied by stoichiometric coefficients.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-35",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V}$, $E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\text{ V}$, $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$, and $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = +0.80\\text{ V}$, in which case will NO spontaneous displacement reaction occur?",
    options: [
      "$\\text{Zn}$ strip dipped in $1\\text{ M }\\text{CuSO}_4$",
      "$\\text{Fe}$ nail dipped in $1\\text{ M }\\text{CuSO}_4$",
      "$\\text{Cu}$ wire dipped in $1\\text{ M }\\text{FeSO}_4$",
      "$\\text{Cu}$ wire dipped in $1\\text{ M }\\text{AgNO}_3$",
    ],
    correctIndex: 2,
    explanation:
      "A metal can displace a metal ion from solution only if its reduction potential is lower than that of the ion. Since $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} (+0.34\\text{ V}) > E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} (-0.44\\text{ V})$, copper cannot reduce $\\text{Fe}^{2+}$ ions.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-36",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "The conductivity of a $0.20\\text{ M}$ solution of $\\text{KCl}$ at $298\\text{ K}$ is $0.0248\\text{ S cm}^{-1}$. What is its molar conductivity?",
    options: [
      "$62\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$248\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$12.4\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$124\\text{ S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "Molar conductivity $\\Lambda_m = \\frac{\\kappa \\times 1000}{M} = \\frac{0.0248 \\times 1000}{0.20} = 124\\text{ S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-37",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "For how long must a current of $5.0\\text{ A}$ be passed through aqueous $\\text{AgNO}_3$ to deposit $10.8\\text{ g}$ of silver at the cathode? ($\\text{Ag} = 108\\text{ g mol}^{-1}$, $F = 96500\\text{ C mol}^{-1}$)",
    options: ["$1930\\text{ s}$", "$965\\text{ s}$", "$3860\\text{ s}$", "$4825\\text{ s}$"],
    correctIndex: 0,
    explanation:
      "Moles of $\\text{Ag}$ deposited $= \\frac{10.8}{108} = 0.1\\text{ mol}$. Since $\\text{Ag}^+ + e^- \\rightarrow \\text{Ag}$, charge required $Q = 0.1 \\times 96500 = 9650\\text{ C}$. Time $t = \\frac{Q}{I} = \\frac{9650}{5.0} = 1930\\text{ s}$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-38",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Calculate the EMF at $298\\text{ K}$ of the cell $\\text{Fe(s)} \\mid \\text{Fe}^{2+}(0.001\\text{ M}) \\parallel \\text{H}^+(1\\text{ M}) \\mid \\text{H}_2\\text{(g, 1 bar)} \\mid \\text{Pt(s)}$, given $E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\text{ V}$ and $\\frac{2.303RT}{F} = 0.059\\text{ V}$.",
    options: ["$+0.351\\text{ V}$", "$+0.529\\text{ V}$", "$+0.440\\text{ V}$", "$+0.617\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "Cell reaction: $\\text{Fe} + 2\\text{H}^+ \\rightarrow \\text{Fe}^{2+} + \\text{H}_2$ ($n = 2$), with $E^\\circ_{\\text{cell}} = 0 - (-0.44) = +0.44\\text{ V}$. By Nernst equation, $E_{\\text{cell}} = 0.44 - \\frac{0.059}{2}\\log\\frac{10^{-3}}{1^2} = 0.44 + 0.0295 \\times 3 = 0.5285\\text{ V} \\approx +0.529\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-39",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "A conductivity cell filled with $0.1\\text{ M }\\text{KCl}$ ($\\kappa = 0.0129\\text{ S cm}^{-1}$) has resistance $100\\ \\Omega$. When filled with $0.02\\text{ M }\\text{KCl}$, the resistance is $520\\ \\Omega$. What is the conductivity of $0.02\\text{ M }\\text{KCl}$?",
    options: [
      "$1.29 \\times 10^{-3}\\text{ S cm}^{-1}$",
      "$6.71 \\times 10^{-3}\\text{ S cm}^{-1}$",
      "$2.48 \\times 10^{-3}\\text{ S cm}^{-1}$",
      "$4.96 \\times 10^{-3}\\text{ S cm}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "Cell constant $G^* = \\kappa \\times R = 0.0129 \\times 100 = 1.29\\text{ cm}^{-1}$. For $0.02\\text{ M }\\text{KCl}$, $\\kappa = \\frac{G^*}{R} = \\frac{1.29}{520} \\approx 2.48 \\times 10^{-3}\\text{ S cm}^{-1}$.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-40",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "For the cell reaction $2\\text{Fe}^{3+}\\text{(aq)} + 2\\text{I}^-\\text{(aq)} \\rightarrow 2\\text{Fe}^{2+}\\text{(aq)} + \\text{I}_2\\text{(s)}$, the standard cell potential at $298\\text{ K}$ is $E^\\circ_{\\text{cell}} = 0.236\\text{ V}$. What is $\\Delta_r G^\\circ$? ($F = 96500\\text{ C mol}^{-1}$)",
    options: [
      "$-22.77\\text{ kJ mol}^{-1}$",
      "$+45.55\\text{ kJ mol}^{-1}$",
      "$-91.10\\text{ kJ mol}^{-1}$",
      "$-45.55\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "Here $n = 2$ moles of electrons are transferred. Therefore, $\\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}} = -2 \\times 96500 \\times 0.236 = -45,548\\text{ J mol}^{-1} \\approx -45.55\\text{ kJ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-41",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "During the electrolysis of concentrated sulphuric acid using platinum electrodes at high current density, which species is formed at the anode?",
    options: [
      "Peroxodisulphate ion ($\\text{S}_2\\text{O}_8^{2-}$)",
      "Hydrogen gas ($\\text{H}_2$)",
      "Sulphur dioxide ($\\text{SO}_2$)",
      "Hydrogen sulphide ($\\text{H}_2\\text{S}$)",
    ],
    correctIndex: 0,
    explanation:
      "In concentrated $\\text{H}_2\\text{SO}_4$, sulphate ions undergo anodic oxidation to form peroxodisulphate ions: $2\\text{SO}_4^{2-}\\text{(aq)} \\rightarrow \\text{S}_2\\text{O}_8^{2-}\\text{(aq)} + 2e^-$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-42",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Which expression gives the acid dissociation constant ($K_a$) of a weak monobasic acid in terms of concentration $c$, molar conductivity $\\Lambda_m$, and limiting molar conductivity $\\Lambda_m^\\circ$?",
    options: [
      "$K_a = \\frac{c\\Lambda_m}{\\Lambda_m^\\circ - \\Lambda_m}$",
      "$K_a = \\frac{c\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}$",
      "$K_a = \\frac{c(\\Lambda_m^\\circ)^2}{\\Lambda_m(\\Lambda_m^\\circ - \\Lambda_m)}$",
      "$K_a = \\frac{\\Lambda_m^2}{c\\Lambda_m^\\circ}$",
    ],
    correctIndex: 1,
    explanation:
      "Substituting $\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}$ into Ostwald's dilution law $K_a = \\frac{c\\alpha^2}{1 - \\alpha}$ gives $K_a = \\frac{c\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}$.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-43",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$ and $E^\\circ_{\\text{Cu}^+/\\text{Cu}} = +0.52\\text{ V}$, calculate the standard reduction potential $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}^+}$.",
    options: ["$+0.18\\text{ V}$", "$-0.18\\text{ V}$", "$+0.16\\text{ V}$", "$+0.86\\text{ V}$"],
    correctIndex: 2,
    explanation:
      "Because electrode potentials are not additive, use $\\Delta G^\\circ = -nFE^\\circ$: $\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$ ($\\Delta G_1^\\circ = -2F(0.34)$) minus $\\text{Cu}^+ + e^- \\rightarrow \\text{Cu}$ ($\\Delta G_2^\\circ = -1F(0.52)$) gives $\\text{Cu}^{2+} + e^- \\rightarrow \\text{Cu}^+$ ($n=1$). Thus $E^\\circ = 2(0.34) - 1(0.52) = +0.16\\text{ V}$.",
    difficulty: "Tricky",
    topic: "Nernst Equation & Cell EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-44",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "If $1\\text{ Faraday}$ of electricity is passed through three electrolytic cells connected in series containing aqueous $\\text{AgNO}_3$, $\\text{CuSO}_4$, and $\\text{AlCl}_3$ (or molten $\\text{Al}_2\\text{O}_3$), what is the molar ratio of $\\text{Ag}$, $\\text{Cu}$, and $\\text{Al}$ deposited at the cathodes?",
    options: ["$1 : 2 : 3$", "$3 : 2 : 1$", "$2 : 3 : 6$", "$6 : 3 : 2$"],
    correctIndex: 3,
    explanation:
      "With $1\\text{ F}$ of charge, moles deposited equal $\\frac{1}{n}$: $1\\text{ mol}$ $\\text{Ag}$ ($n=1$), $\\frac{1}{2}\\text{ mol}$ $\\text{Cu}$ ($n=2$), and $\\frac{1}{3}\\text{ mol}$ $\\text{Al}$ ($n=3$). Multiplying by $6$ gives the whole-number molar ratio $6 : 3 : 2$.",
    difficulty: "Tricky",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-45",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "For the concentration cell $\\text{Zn(s)} \\mid \\text{Zn}^{2+}(0.01\\text{ M}) \\parallel \\text{Zn}^{2+}(C_2) \\mid \\text{Zn(s)}$ at $298\\text{ K}$, the measured EMF is $+0.059\\text{ V}$. What is the molarity $C_2$? ($\\frac{2.303RT}{F} = 0.059\\text{ V}$)",
    options: ["$1.00\\text{ M}$", "$0.10\\text{ M}$", "$0.0001\\text{ M}$", "$10.0\\text{ M}$"],
    correctIndex: 0,
    explanation:
      "For a zinc concentration cell ($n=2$, $E^\\circ_{\\text{cell}} = 0$), $E_{\\text{cell}} = \\frac{0.059}{2}\\log\\frac{C_2}{0.01}$. Setting $0.059 = 0.0295\\log\\frac{C_2}{0.01}$ gives $\\log\\frac{C_2}{0.01} = 2 \\Rightarrow \\frac{C_2}{0.01} = 100 \\Rightarrow C_2 = 1.00\\text{ M}$.",
    difficulty: "Tricky",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-46",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Calculate the equilibrium constant $K_c$ at $298\\text{ K}$ for the reaction $\\text{Cu(s)} + 2\\text{Ag}^+\\text{(aq)} \\rightleftharpoons \\text{Cu}^{2+}\\text{(aq)} + 2\\text{Ag(s)}$, given $E^\\circ_{\\text{cell}} = +0.46\\text{ V}$ and $\\frac{2.303RT}{F} = 0.059\\text{ V}$. ($\\text{antilog}(0.593) \\approx 3.92$)",
    options: [
      "$3.92 \\times 10^7$",
      "$3.92 \\times 10^{15}$",
      "$1.56 \\times 10^{15}$",
      "$3.92 \\times 10^{16}$",
    ],
    correctIndex: 1,
    explanation:
      "Here $n = 2$. At equilibrium, $\\log_{10} K_c = \\frac{n E^\\circ_{\\text{cell}}}{0.059} = \\frac{2 \\times 0.46}{0.059} = 15.593$. Taking antilog gives $K_c = 3.92 \\times 10^{15}$.",
    difficulty: "Tricky",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-47",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "How much electricity in Coulombs is required for the oxidation of $0.1\\text{ mole}$ of manganate ion ($\\text{MnO}_4^{2-}$) to permanganate ion ($\\text{MnO}_4^-$)? ($F = 96500\\text{ C mol}^{-1}$)",
    options: ["$19,300\\text{ C}$", "$48,250\\text{ C}$", "$9,650\\text{ C}$", "$96,500\\text{ C}$"],
    correctIndex: 2,
    explanation:
      "According to $\\text{MnO}_4^{2-} \\rightarrow \\text{MnO}_4^- + e^-$, $1\\text{ mole}$ of $\\text{MnO}_4^{2-}$ requires $1\\text{ F}$. Thus $0.1\\text{ mole}$ requires $0.1 \\times 96500 = 9,650\\text{ C}$.",
    difficulty: "Tricky",
    topic: "Faraday Laws & Batteries",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-02-48",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given the limiting ionic molar conductivities $\\lambda^\\circ(\\text{Ca}^{2+}) = 119.0\\text{ S cm}^2\\text{ mol}^{-1}$ and $\\lambda^\\circ(\\text{Cl}^-) = 76.3\\text{ S cm}^2\\text{ mol}^{-1}$ at $298\\text{ K}$, what is $\\Lambda_m^\\circ$ for $\\text{CaCl}_2$?",
    options: [
      "$195.3\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$314.3\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$135.8\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$271.6\\text{ S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{CaCl}_2) = \\lambda^\\circ(\\text{Ca}^{2+}) + 2\\lambda^\\circ(\\text{Cl}^-) = 119.0 + 2(76.3) = 119.0 + 152.6 = 271.6\\text{ S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Tricky",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-49",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "For the hydrogen gas electrode cell $\\text{Pt} \\mid \\text{H}_2(\\text{g}, p_1) \\mid \\text{H}^+(1\\text{ M}) \\parallel \\text{H}^+(1\\text{ M}) \\mid \\text{H}_2(\\text{g}, p_2) \\mid \\text{Pt}$ to work spontaneously ($E_{\\text{cell}} > 0$), which pressure relation must hold?",
    options: ["$p_1 > p_2$", "$p_1 < p_2$", "$p_1 = p_2$", "$p_1 + p_2 = 1\\text{ bar}$"],
    correctIndex: 0,
    explanation:
      "The net cell reaction is $\\text{H}_2(p_1) \\rightarrow \\text{H}_2(p_2)$ ($n = 2$). By Nernst equation, $E_{\\text{cell}} = -\\frac{0.059}{2}\\log\\frac{p_2}{p_1} = \\frac{0.059}{2}\\log\\frac{p_1}{p_2}$. For $E_{\\text{cell}} > 0$, we need $p_1 > p_2$.",
    difficulty: "Tricky",
    topic: "Nernst Equation & Cell EMF",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-02-50",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "A solution of $\\text{Ni(NO}_3)_2$ is electrolysed between platinum electrodes using a current of $5.0\\text{ A}$ for $20\\text{ minutes}$. What mass of nickel ($\\text{Ni} = 58.7\\text{ g mol}^{-1}$) is deposited at the cathode? ($F = 96500\\text{ C mol}^{-1}$)",
    options: ["$3.650\\text{ g}$", "$1.825\\text{ g}$", "$0.913\\text{ g}$", "$5.870\\text{ g}$"],
    correctIndex: 1,
    explanation:
      "Charge $Q = I \\times t = 5.0 \\times (20 \\times 60) = 6000\\text{ C}$. For $\\text{Ni}^{2+} + 2e^- \\rightarrow \\text{Ni}$, mass deposited $m = \\frac{M \\times Q}{n \\times F} = \\frac{58.7 \\times 6000}{2 \\times 96500} \\approx 1.825\\text{ g}$.",
    difficulty: "Tricky",
    topic: "Faraday Laws & Batteries",
    source: "Self-Made GUJCET 2027",
  },

  // ============================================================================
  // CHAPTER 3: CHEMICAL KINETICS (chem-3) — 35 Questions (CHEM-03-16 to CHEM-03-50)
  // ============================================================================
  {
    id: "CHEM-03-16",
    subject: "chemistry",
    chapterId: "chem-3",
    question: "What is the unit of the rate constant ($k$) for a zero-order chemical reaction?",
    options: [
      "$\\text{s}^{-1}$",
      "$\\text{L mol}^{-1}\\text{ s}^{-1}$",
      "$\\text{mol L}^{-1}\\text{ s}^{-1}$",
      "$\\text{L}^2\\text{ mol}^{-2}\\text{ s}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "For a zero-order reaction, $\\text{Rate} = k[\\text{R}]^0 = k$. Hence $k$ has the same unit as the rate of reaction, which is $\\text{mol L}^{-1}\\text{ s}^{-1}$.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-17",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a zero-order reaction $\\text{R} \\rightarrow \\text{P}$, a graph of reactant concentration $[\\text{R}]$ plotted against time $t$ is a straight line with slope and y-intercept respectively equal to:",
    options: [
      "$+k$ and $[\\text{R}]_0$",
      "$-k$ and $\\ln[\\text{R}]_0$",
      "$-k/2.303$ and $[\\text{R}]_0$",
      "$-k$ and $[\\text{R}]_0$",
    ],
    correctIndex: 3,
    explanation:
      "The integrated rate law for a zero-order reaction is $[\\text{R}] = -kt + [\\text{R}]_0$. Plotting $[\\text{R}]$ against $t$ yields a straight line with slope $-k$ and intercept $[\\text{R}]_0$.",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-18",
    subject: "chemistry",
    chapterId: "chem-3",
    question: "Which of the following reactions is a classic example of a zero-order reaction?",
    options: [
      "Decomposition of gaseous ammonia on a hot platinum surface at high pressure",
      "Radioactive decay of $^{226}\\text{Ra}$",
      "Hydrolysis of ethyl acetate in dilute acidic aqueous solution",
      "Thermal decomposition of $\\text{N}_2\\text{O}_5$ in gas phase",
    ],
    correctIndex: 0,
    explanation:
      "At high pressure, the hot platinum catalyst surface becomes completely saturated with $\\text{NH}_3$ molecules, so further increase in pressure does not alter the surface concentration and the reaction proceeds with zero-order kinetics.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-19",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "What is the molecularity of the elementary reaction $\\text{NH}_4\\text{NO}_2\\text{(aq)} \\rightarrow \\text{N}_2\\text{(g)} + 2\\text{H}_2\\text{O(l)}$?",
    options: ["$0$", "$1$", "$2$", "$3$"],
    correctIndex: 1,
    explanation:
      "Only a single molecule/formula species of ammonium nitrite decomposes in this elementary step, so its molecularity is $1$ (unimolecular reaction).",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-20",
    subject: "chemistry",
    chapterId: "chem-3",
    question: "How does the half-life ($t_{1/2}$) of a first-order reaction depend on the initial concentration $[\\text{R}]_0$?",
    options: [
      "Directly proportional to $[\\text{R}]_0$",
      "Inversely proportional to $[\\text{R}]_0$",
      "Independent of $[\\text{R}]_0$",
      "Directly proportional to $[\\text{R}]_0^2$",
    ],
    correctIndex: 2,
    explanation:
      "For a first-order reaction, $t_{1/2} = \\frac{0.693}{k}$, which contains no $[\\text{R}]_0$ term and is therefore independent of initial reactant concentration.",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-21",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "In the Arrhenius equation $k = A e^{-E_a/RT}$, what does the rate constant $k$ approach in the theoretical limit $T \\rightarrow \\infty$ (or when $E_a = 0$)?",
    options: ["$0$", "$\\frac{1}{A}$", "$A e^{-1}$", "$A$"],
    correctIndex: 3,
    explanation:
      "When $T \\rightarrow \\infty$ or $E_a = 0$, the exponent $-E_a/RT \\rightarrow 0$, so $e^0 = 1$ and $k \\rightarrow A$, the pre-exponential (frequency) factor.",
    difficulty: "Easy",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-22",
    subject: "chemistry",
    chapterId: "chem-3",
    question: "Acid-catalysed inversion of cane sugar (sucrose) in excess water is an example of a:",
    options: [
      "Pseudo-first-order reaction",
      "Zero-order reaction",
      "Second-order reaction",
      "Third-order reaction",
    ],
    correctIndex: 0,
    explanation:
      "Although the balanced reaction $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + \\text{C}_6\\text{H}_{12}\\text{O}_6$ is bimolecular, water is present in large excess so its concentration remains practically constant, making the reaction pseudo-first-order.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-23",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A reaction has the experimental rate law $\\text{Rate} = k[\\text{A}]^{1/2}[\\text{B}]^{3/2}$. What is the overall order of this reaction?",
    options: ["$1$", "$2$", "$1.5$", "$3$"],
    correctIndex: 1,
    explanation:
      "The overall order is the sum of powers of concentration terms in the rate law: $\\frac{1}{2} + \\frac{3}{2} = 2$.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-24",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the reaction $\\text{A} + 2\\text{B} \\rightarrow \\text{Products}$, how is the instantaneous rate of reaction expressed in terms of reactant $\\text{B}$?",
    options: [
      "$\\frac{d[\\text{B}]}{dt}$",
      "$-2\\frac{d[\\text{B}]}{dt}$",
      "$-\\frac{1}{2}\\frac{d[\\text{B}]}{dt}$",
      "$+\\frac{1}{2}\\frac{d[\\text{B}]}{dt}$",
    ],
    correctIndex: 2,
    explanation:
      "The rate of a reaction is obtained by dividing the rate of disappearance of a reactant by its stoichiometric coefficient with a negative sign: $\\text{Rate} = -\\frac{1}{2}\\frac{d[\\text{B}]}{dt}$.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-25",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "According to collision theory, for a bimolecular collision to be effective and lead to product formation, the colliding molecules must possess:",
    options: [
      "Zero potential energy only",
      "Equal molar masses",
      "High velocity without any specific orientation",
      "Energy equal to or greater than threshold energy along with proper orientation",
    ],
    correctIndex: 3,
    explanation:
      "Collision theory states that effective collisions require both sufficient kinetic energy (at least equal to the threshold energy) and proper steric orientation of colliding molecules.",
    difficulty: "Easy",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-26",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "When the temperature of a reacting gas is increased, how does the peak of the Maxwell-Boltzmann distribution curve of kinetic energies shift?",
    options: [
      "Shifts towards higher kinetic energy and becomes lower (broader)",
      "Shifts towards lower kinetic energy and becomes higher (sharper)",
      "Remains at the same energy but increases in height",
      "Shifts towards zero kinetic energy",
    ],
    correctIndex: 0,
    explanation:
      "Raising temperature increases the most probable kinetic energy (shifting the peak to the right) and broadens the curve so that a larger fraction of molecules exceeds $E_a$, lowering the peak height.",
    difficulty: "Easy",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-27",
    subject: "chemistry",
    chapterId: "chem-3",
    question: "All natural and artificial radioactive decay processes follow which order of kinetics?",
    options: ["Zero order", "First order", "Second order", "Fractional order"],
    correctIndex: 1,
    explanation:
      "The rate of radioactive disintegration is directly proportional to the number of undecayed nuclei present at any instant, so all radioactive decays follow first-order kinetics.",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-28",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the reaction $2\\text{N}_2\\text{O}_5\\text{(g)} \\rightarrow 4\\text{NO}_2\\text{(g)} + \\text{O}_2\\text{(g)}$, if the rate of formation of $\\text{NO}_2$ is $2.8 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$, what is the rate of disappearance of $\\text{N}_2\\text{O}_5$?",
    options: [
      "$5.6 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$7.0 \\times 10^{-4}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$1.4 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$2.8 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "From stoichiometry, $-\\frac{1}{2}\\frac{d[\\text{N}_2\\text{O}_5]}{dt} = +\\frac{1}{4}\\frac{d[\\text{NO}_2]}{dt}$. Hence $-\\frac{d[\\text{N}_2\\text{O}_5]}{dt} = \\frac{1}{2} \\times 2.8 \\times 10^{-3} = 1.4 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$.",
    difficulty: "Moderate",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-29",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A first-order reaction is $90\\%$ complete in $20\\text{ minutes}$. How much time will it take for $99\\%$ completion?",
    options: ["$30\\text{ minutes}$", "$60\\text{ minutes}$", "$22\\text{ minutes}$", "$40\\text{ minutes}$"],
    correctIndex: 3,
    explanation:
      "$t_{90\\%} = \\frac{2.303}{k}\\log\\frac{100}{10} = \\frac{2.303}{k}(1)$ and $t_{99\\%} = \\frac{2.303}{k}\\log\\frac{100}{1} = \\frac{2.303}{k}(2)$. Thus $t_{99\\%} = 2 \\times t_{90\\%} = 2 \\times 20 = 40\\text{ minutes}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-30",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A first-order reaction takes $40\\text{ minutes}$ for $30\\%$ decomposition. Calculate its rate constant $k$. (Given $\\log_{10}(10/7) = 0.1549$)",
    options: [
      "$8.92 \\times 10^{-3}\\text{ min}^{-1}$",
      "$1.73 \\times 10^{-2}\\text{ min}^{-1}$",
      "$3.01 \\times 10^{-2}\\text{ min}^{-1}$",
      "$4.46 \\times 10^{-3}\\text{ min}^{-1}$",
    ],
    correctIndex: 0,
    explanation:
      "After $30\\%$ decomposition, $70\\%$ remains. Using $k = \\frac{2.303}{t}\\log\\frac{100}{70} = \\frac{2.303 \\times 0.1549}{40} \\approx 8.92 \\times 10^{-3}\\text{ min}^{-1}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-31",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "In the first-order decomposition of $\\text{N}_2\\text{O}_5$ at $318\\text{ K}$, its concentration drops from $1.24 \\times 10^{-2}\\text{ mol L}^{-1}$ to $0.20 \\times 10^{-2}\\text{ mol L}^{-1}$ in $60\\text{ minutes}$. What is the rate constant $k$? (Given $\\log_{10} 6.2 = 0.7924$)",
    options: [
      "$0.0152\\text{ min}^{-1}$",
      "$0.0304\\text{ min}^{-1}$",
      "$0.0608\\text{ min}^{-1}$",
      "$0.0132\\text{ min}^{-1}$",
    ],
    correctIndex: 1,
    explanation:
      "$k = \\frac{2.303}{60}\\log_{10}\\left(\\frac{1.24 \\times 10^{-2}}{0.20 \\times 10^{-2}}\\right) = \\frac{2.303}{60}\\log_{10}(6.2) = \\frac{2.303 \\times 0.7924}{60} \\approx 0.0304\\text{ min}^{-1}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-32",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A first-order reaction has a specific reaction rate constant of $10^{-2}\\text{ s}^{-1}$. How much time will it take for $20\\text{ g}$ of the reactant to reduce to $5\\text{ g}$? ($\\ln 2 = 0.693$)",
    options: ["$69.3\\text{ s}$", "$34.65\\text{ s}$", "$138.6\\text{ s}$", "$277.2\\text{ s}$"],
    correctIndex: 2,
    explanation:
      "Reducing from $20\\text{ g}$ to $5\\text{ g}$ corresponds to $\\frac{5}{20} = \\frac{1}{4} = \\left(\\frac{1}{2}\\right)^2$, i.e., $2$ half-lives. Since $t_{1/2} = \\frac{0.693}{10^{-2}} = 69.3\\text{ s}$, time required $= 2 \\times 69.3 = 138.6\\text{ s}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-33",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the reaction $\\text{A} + \\text{B} \\rightarrow \\text{Products}$, the rate doubles when $[\\text{A}]$ is doubled keeping $[\\text{B}]$ constant, and increases by a factor of $8$ when both $[\\text{A}]$ and $[\\text{B}]$ are doubled. What is the rate law?",
    options: [
      "$\\text{Rate} = k[\\text{A}]^2[\\text{B}]$",
      "$\\text{Rate} = k[\\text{A}][\\text{B}]$",
      "$\\text{Rate} = k[\\text{A}]^2[\\text{B}]^2$",
      "$\\text{Rate} = k[\\text{A}][\\text{B}]^2$",
    ],
    correctIndex: 3,
    explanation:
      "Doubling $[\\text{A}]$ alone doubles the rate, so order with respect to $\\text{A}$ is $1$. Doubling both gives $2^1 \\times 2^y = 8 \\Rightarrow 2^y = 4 \\Rightarrow y = 2$. Thus $\\text{Rate} = k[\\text{A}][\\text{B}]^2$.",
    difficulty: "Moderate",
    topic: "Order & Molecularity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-34",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A zero-order reaction $\\text{A} \\rightarrow \\text{B}$ begins with $[\\text{A}]_0 = 0.60\\text{ mol L}^{-1}$ and rate constant $k = 0.015\\text{ mol L}^{-1}\\text{ min}^{-1}$. In how many minutes will reactant $\\text{A}$ be completely consumed?",
    options: ["$40\\text{ min}$", "$20\\text{ min}$", "$80\\text{ min}$", "$10\\text{ min}$"],
    correctIndex: 0,
    explanation:
      "For a zero-order reaction, $[\\text{A}] = [\\text{A}]_0 - kt$. Complete consumption ($[\\text{A}] = 0$) occurs at $t = \\frac{[\\text{A}]_0}{k} = \\frac{0.60}{0.015} = 40\\text{ min}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-35",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a first-order reaction, what is the exact ratio of the time required for $75\\%$ completion ($t_{75\\%}$) to its half-life ($t_{50\\%}$)?",
    options: ["$1.5$", "$2.0$", "$3.0$", "$4.0$"],
    correctIndex: 1,
    explanation:
      "$75\\%$ completion leaves $25\\% = \\left(\\frac{1}{2}\\right)^2$ of the initial reactant, which requires $2$ half-lives. Hence $\\frac{t_{75\\%}}{t_{50\\%}} = 2.0$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-36",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The decomposition of $\\text{NH}_3$ on a platinum surface ($2\\text{NH}_3\\text{(g)} \\rightarrow \\text{N}_2\\text{(g)} + 3\\text{H}_2\\text{(g)}$) is zero order with $k = 2.5 \\times 10^{-4}\\text{ mol L}^{-1}\\text{ s}^{-1}$. What is the rate of production of $\\text{H}_2$?",
    options: [
      "$2.5 \\times 10^{-4}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$5.0 \\times 10^{-4}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$7.5 \\times 10^{-4}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
      "$8.3 \\times 10^{-5}\\text{ mol L}^{-1}\\text{ s}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "For a zero-order reaction, $\\text{Rate} = k = +\\frac{1}{3}\\frac{d[\\text{H}_2]}{dt}$. Therefore, $\\frac{d[\\text{H}_2]}{dt} = 3k = 3 \\times 2.5 \\times 10^{-4} = 7.5 \\times 10^{-4}\\text{ mol L}^{-1}\\text{ s}^{-1}$.",
    difficulty: "Moderate",
    topic: "Order & Molecularity",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-37",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "When $\\log_{10}\\left(\\frac{[\\text{R}]_0}{[\\text{R}]}\\right)$ is plotted against time $t$ for a first-order reaction, a straight line passing through the origin is obtained with slope:",
    options: [
      "$k$",
      "$-\\frac{k}{2.303}$",
      "$2.303\\,k$",
      "$\\frac{k}{2.303}$",
    ],
    correctIndex: 3,
    explanation:
      "From $k = \\frac{2.303}{t}\\log_{10}\\left(\\frac{[\\text{R}]_0}{[\\text{R}]}\\right)$, rearranging gives $\\log_{10}\\left(\\frac{[\\text{R}]_0}{[\\text{R}]}\\right) = \\left(\\frac{k}{2.303}\\right)t$. Thus the slope is $\\frac{k}{2.303}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-38",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The half-life for radioactive decay of $^{14}\\text{C}$ is $5730\\text{ years}$. An archaeological wood artifact contains only $25\\%$ of the $^{14}\\text{C}$ present in a living tree. Estimate the age of the wood sample.",
    options: [
      "$11,460\\text{ years}$",
      "$5,730\\text{ years}$",
      "$17,190\\text{ years}$",
      "$2,865\\text{ years}$",
    ],
    correctIndex: 0,
    explanation:
      "Since $25\\% = \\left(\\frac{1}{2}\\right)^2$, the sample has undergone $2$ half-lives. Age $= 2 \\times 5730 = 11,460\\text{ years}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-39",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A reaction has a rate constant $k = 3.0 \\times 10^{-4}\\text{ s}^{-1}$ at $300\\text{ K}$ and an activation energy $E_a = 0\\text{ kJ mol}^{-1}$. What will be its rate constant at $320\\text{ K}$?",
    options: [
      "$6.0 \\times 10^{-4}\\text{ s}^{-1}$",
      "$3.0 \\times 10^{-4}\\text{ s}^{-1}$",
      "$1.5 \\times 10^{-4}\\text{ s}^{-1}$",
      "$9.0 \\times 10^{-4}\\text{ s}^{-1}$",
    ],
    correctIndex: 1,
    explanation:
      "In the Arrhenius equation $k = A e^{-E_a/RT}$, when $E_a = 0$, $k = A$, which is independent of temperature. Hence $k$ remains $3.0 \\times 10^{-4}\\text{ s}^{-1}$ at $320\\text{ K}$.",
    difficulty: "Moderate",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-40",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the reaction $2\\text{NO(g)} + 2\\text{H}_2\\text{(g)} \\rightarrow \\text{N}_2\\text{(g)} + 2\\text{H}_2\\text{O(g)}$, the proposed mechanism is:\\nStep 1 (slow): $2\\text{NO} + \\text{H}_2 \\rightarrow \\text{N}_2 + \\text{H}_2\\text{O}_2$\\nStep 2 (fast): $\\text{H}_2\\text{O}_2 + \\text{H}_2 \\rightarrow 2\\text{H}_2\\text{O}$\\nWhat is the overall rate law?",
    options: [
      "$\\text{Rate} = k[\\text{NO}]^2[\\text{H}_2]^2$",
      "$\\text{Rate} = k[\\text{NO}][\\text{H}_2]$",
      "$\\text{Rate} = k[\\text{NO}]^2[\\text{H}_2]$",
      "$\\text{Rate} = k[\\text{H}_2\\text{O}_2][\\text{H}_2]$",
    ],
    correctIndex: 2,
    explanation:
      "The rate of a multi-step reaction is governed by its slowest (rate-determining) elementary step. From Step 1, $\\text{Rate} = k[\\text{NO}]^2[\\text{H}_2]$.",
    difficulty: "Moderate",
    topic: "Order & Molecularity",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-41",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "If $60\\%$ of a first-order reaction is completed in $60\\text{ minutes}$, approximately how much time will be required for $50\\%$ completion? ($\\log_{10} 2 = 0.3010$, $\\log_{10} 2.5 = 0.3979$)",
    options: ["$30.0\\text{ min}$", "$50.0\\text{ min}$", "$37.8\\text{ min}$", "$45.4\\text{ min}$"],
    correctIndex: 3,
    explanation:
      "For $60\\%$ completion ($40\\%$ remaining), $k = \\frac{2.303}{60}\\log_{10}\\frac{100}{40} = \\frac{2.303 \\times 0.3979}{60}$. Therefore, $t_{50\\%} = \\frac{2.303 \\times 0.3010}{k} = 60 \\times \\frac{0.3010}{0.3979} \\approx 45.4\\text{ minutes}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-42",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "Which of the following plots produces a horizontal straight line (slope $= 0$) for a first-order reaction?",
    options: [
      "Half-life ($t_{1/2}$) versus initial concentration ($[\\text{R}]_0$)",
      "$\\ln[\\text{R}]$ versus time ($t$)",
      "Rate of reaction versus $[\\text{R}]$",
      "$[\\text{R}]$ versus time ($t$)",
    ],
    correctIndex: 0,
    explanation:
      "Because the half-life of a first-order reaction ($t_{1/2} = \\frac{0.693}{k}$) is independent of initial concentration $[\\text{R}]_0$, plotting $t_{1/2}$ against $[\\text{R}]_0$ gives a horizontal straight line with zero slope.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-43",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the first-order gas-phase decomposition $\\text{SO}_2\\text{Cl}_2\\text{(g)} \\rightarrow \\text{SO}_2\\text{(g)} + \\text{Cl}_2\\text{(g)}$, the initial pressure is $0.50\\text{ atm}$. At $t = 100\\text{ s}$, the total pressure reaches $0.75\\text{ atm}$. Given $k = 6.93 \\times 10^{-3}\\text{ s}^{-1}$, what is the instantaneous rate of reaction at $t = 100\\text{ s}$?",
    options: [
      "$3.47 \\times 10^{-3}\\text{ atm s}^{-1}$",
      "$1.73 \\times 10^{-3}\\text{ atm s}^{-1}$",
      "$5.20 \\times 10^{-3}\\text{ atm s}^{-1}$",
      "$6.93 \\times 10^{-3}\\text{ atm s}^{-1}$",
    ],
    correctIndex: 1,
    explanation:
      "At $t = 100\\text{ s}$, $P_{\\text{total}} = P_i + x = 0.75 \\Rightarrow x = 0.25\\text{ atm}$, so partial pressure of $\\text{SO}_2\\text{Cl}_2$ is $P_i - x = 0.50 - 0.25 = 0.25\\text{ atm}$. Instantaneous rate $= k P_{\\text{SO}_2\\text{Cl}_2} = 6.93 \\times 10^{-3} \\times 0.25 \\approx 1.73 \\times 10^{-3}\\text{ atm s}^{-1}$.",
    difficulty: "Tricky",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-44",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The rate constant for the decomposition of a hydrocarbon follows the equation $\\log_{10} k = 14.34 - \\frac{1.25 \\times 10^4\\text{ K}}{T}$. Calculate its activation energy $E_a$ ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$).",
    options: [
      "$103.9\\text{ kJ mol}^{-1}$",
      "$280.0\\text{ kJ mol}^{-1}$",
      "$239.3\\text{ kJ mol}^{-1}$",
      "$125.0\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "Comparing with $\\log_{10} k = \\log_{10} A - \\frac{E_a}{2.303 R T}$, we get $\\frac{E_a}{2.303 R} = 1.25 \\times 10^4\\text{ K}$. Thus $E_a = 1.25 \\times 10^4 \\times 2.303 \\times 8.314 \\approx 239,339\\text{ J mol}^{-1} \\approx 239.3\\text{ kJ mol}^{-1}$.",
    difficulty: "Tricky",
    topic: "Arrhenius Equation",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-45",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "At $300\\text{ K}$, adding a catalyst lowers the activation energy of a reaction by $11.488\\text{ kJ mol}^{-1}$ without altering the pre-exponential factor $A$. By what factor does the rate constant increase? (Given $2.303 \\times R \\times 300 = 5744\\text{ J mol}^{-1}$)",
    options: ["$2$", "$10$", "$1000$", "$100$"],
    correctIndex: 3,
    explanation:
      "Using $\\log_{10}\\left(\\frac{k_{\\text{cat}}}{k_{\\text{uncat}}}\\right) = \\frac{E_{a,\\text{uncat}} - E_{a,\\text{cat}}}{2.303 RT} = \\frac{11488}{5744} = 2$, we obtain $\\frac{k_{\\text{cat}}}{k_{\\text{uncat}}} = 10^2 = 100$.",
    difficulty: "Tricky",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-46",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a first-order reaction with rate constant $k$, approximately what percentage of the initial reactant remains unreacted after a time $t = \\frac{2}{k}$? (Take $e^2 \\approx 7.389$)",
    options: ["$13.53\\%$", "$86.47\\%$", "$36.79\\%$", "$27.07\\%$"],
    correctIndex: 0,
    explanation:
      "Using $[\\text{R}] = [\\text{R}]_0 e^{-kt}$, substituting $t = \\frac{2}{k}$ gives $\\frac{[\\text{R}]}{[\\text{R}]_0} = e^{-2} = \\frac{1}{7.389} \\approx 0.1353$, or $13.53\\%$.",
    difficulty: "Tricky",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-47",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A reaction $A \\rightarrow B$ follows second-order kinetics. Starting with $[A]_0 = 0.20\\text{ M}$, the concentration drops to $0.10\\text{ M}$ in $50\\text{ s}$. How much additional time is required for $[A]$ to drop from $0.10\\text{ M}$ to $0.05\\text{ M}$?",
    options: ["$50\\text{ s}$", "$100\\text{ s}$", "$25\\text{ s}$", "$200\\text{ s}$"],
    correctIndex: 1,
    explanation:
      "For a second-order reaction, half-life is $t_{1/2} = \\frac{1}{k[A]_0}$, which is inversely proportional to initial concentration. When $[A]$ halves from $0.20\\text{ M}$ to $0.10\\text{ M}$, the next half-life doubles from $50\\text{ s}$ to $100\\text{ s}$.",
    difficulty: "Tricky",
    topic: "Order & Molecularity",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-48",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "Reaction I (zero order) and Reaction II (first order) both begin with initial reactant concentration $1.0\\text{ mol L}^{-1}$ and identical initial rate $0.10\\text{ mol L}^{-1}\\text{ s}^{-1}$. Compare their half-lives ($t_{1/2, \\text{I}}$ and $t_{1/2, \\text{II}}$). ($\\ln 2 = 0.693$)",
    options: [
      "$t_{1/2, \\text{I}} = 10.0\\text{ s},\\ t_{1/2, \\text{II}} = 6.93\\text{ s}$",
      "$t_{1/2, \\text{I}} = 6.93\\text{ s},\\ t_{1/2, \\text{II}} = 5.0\\text{ s}$",
      "$t_{1/2, \\text{I}} = 5.0\\text{ s},\\ t_{1/2, \\text{II}} = 6.93\\text{ s}$",
      "Both have identical half-lives of $5.0\\text{ s}$",
    ],
    correctIndex: 2,
    explanation:
      "For Reaction I (zero order), $k_0 = \\text{Rate}_0 = 0.10\\text{ mol L}^{-1}\\text{ s}^{-1}$, so $t_{1/2, \\text{I}} = \\frac{1.0}{2(0.10)} = 5.0\\text{ s}$. For Reaction II (first order), $k_1 = \\frac{\\text{Rate}_0}{1.0} = 0.10\\text{ s}^{-1}$, so $t_{1/2, \\text{II}} = \\frac{0.693}{0.10} = 6.93\\text{ s}$.",
    difficulty: "Tricky",
    topic: "Zero & First Order Half-life",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-03-49",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "In a reversible reaction $A \\rightleftharpoons B$, the forward and reverse activation energies are $E_{a,f} = 50\\text{ kJ mol}^{-1}$ and $E_{a,b} = 75\\text{ kJ mol}^{-1}$ respectively. Which statement is correct?",
    options: [
      "The forward reaction is endothermic with $\\Delta H = +25\\text{ kJ mol}^{-1}$",
      "The reverse reaction is exothermic with $\\Delta H = -25\\text{ kJ mol}^{-1}$",
      "Adding a catalyst will make $\\Delta H = 0\\text{ kJ mol}^{-1}$",
      "The forward reaction is exothermic with $\\Delta H = -25\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "Enthalpy change of the forward reaction is $\\Delta H = E_{a,f} - E_{a,b} = 50 - 75 = -25\\text{ kJ mol}^{-1}$, showing that the forward reaction is exothermic.",
    difficulty: "Tricky",
    topic: "Arrhenius Equation",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-03-50",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a first-order reaction, a plot of $\\ln k$ versus $\\frac{1}{T}$ gives a straight line with a slope of $-4000\\text{ K}$. What is the activation energy $E_a$ of this reaction? ($R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$)",
    options: [
      "$33.26\\text{ kJ mol}^{-1}$",
      "$76.59\\text{ kJ mol}^{-1}$",
      "$14.44\\text{ kJ mol}^{-1}$",
      "$40.00\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 0,
    explanation:
      "Taking natural log of $k = A e^{-E_a/RT}$ gives $\\ln k = \\ln A - \\frac{E_a}{R}\\left(\\frac{1}{T}\\right)$. Hence slope $= -\\frac{E_a}{R} = -4000\\text{ K} \\Rightarrow E_a = 4000 \\times 8.314 = 33,256\\text{ J mol}^{-1} \\approx 33.26\\text{ kJ mol}^{-1}$.",
    difficulty: "Tricky",
    topic: "Arrhenius Equation",
    source: "Self-Made GUJCET 2027",
  },

  // ============================================================================
  // CHAPTER 4: THE d- AND f- BLOCK ELEMENTS (chem-4) — 35 Questions (CHEM-04-16 to CHEM-04-50)
  // ============================================================================
  {
    id: "CHEM-04-16",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Which element of the $3d$ series has the lowest enthalpy of atomisation?",
    options: ["Titanium ($\\text{Ti}$)", "Zinc ($\\text{Zn}$)", "Iron ($\\text{Fe}$)", "Chromium ($\\text{Cr}$)"],
    correctIndex: 1,
    explanation:
      "Zinc ($3d^{10}4s^2$) has no unpaired $d$-electrons available for covalent/metallic bonding between atoms, resulting in weak interatomic metallic bonding and the lowest enthalpy of atomisation in the $3d$ series.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-17",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Why do transition metals and their compounds exhibit good catalytic activity?",
    options: [
      "They possess completely filled $d$-orbitals only",
      "They have zero enthalpy of atomisation",
      "They can adopt multiple oxidation states and form intermediate complexes",
      "They are non-metallic in the solid state",
    ],
    correctIndex: 2,
    explanation:
      "Transition metals show variable oxidation states and can form unstable reaction intermediates or provide suitable active surfaces via vacant $d$-orbitals, lowering the activation energy of reactions.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-18",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "What is the spin-only magnetic moment of a hydrated $\\text{Ti}^{3+}$ ($Z = 22$) ion?",
    options: ["$0.00\\text{ BM}$", "$2.83\\text{ BM}$", "$3.87\\text{ BM}$", "$1.73\\text{ BM}$"],
    correctIndex: 3,
    explanation:
      "$\\text{Ti}^{3+}$ ($Z = 22$) has configuration $[\\text{Ar}]3d^1$ with $n = 1$ unpaired electron. Thus $\\mu = \\sqrt{1(1+2)} = \\sqrt{3} \\approx 1.73\\text{ BM}$.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-19",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Which of the following $3d$-series divalent ions is diamagnetic in aqueous solution?",
    options: ["$\\text{Zn}^{2+}$", "$\\text{Cu}^{2+}$", "$\\text{Ni}^{2+}$", "$\\text{V}^{2+}$"],
    correctIndex: 0,
    explanation:
      "$\\text{Zn}^{2+}$ has configuration $[\\text{Ar}]3d^{10}$ with zero unpaired electrons and is therefore diamagnetic. $\\text{Cu}^{2+}$ ($d^9$), $\\text{Ni}^{2+}$ ($d^8$), and $\\text{V}^{2+}$ ($d^3$) all have unpaired electrons and are paramagnetic.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-20",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Why does an aqueous solution of potassium permanganate ($\\text{KMnO}_4$) appear intense purple even though $\\text{Mn}$ is in $+7$ ($3d^0$) state?",
    options: [
      "Due to $d\\text{--}d$ electronic transitions within $\\text{Mn}$",
      "Due to ligand-to-metal charge transfer transitions",
      "Due to $f\\text{--}f$ transitions",
      "Due to presence of $\\text{K}^+$ ions",
    ],
    correctIndex: 1,
    explanation:
      "In $\\text{MnO}_4^-$, $\\text{Mn(VII)}$ has no $d$-electrons ($3d^0$), so $d\\text{--}d$ transitions are impossible. Its intense purple colour arises from charge-transfer absorption of light from $\\text{O}^{2-}$ to $\\text{Mn(VII)}$.",
    difficulty: "Easy",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-21",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which of the following statements is INCORRECT regarding interstitial compounds (such as $\\text{TiC}$, $\\text{Mn}_4\\text{N}$, and $\\text{Fe}_3\\text{H}$)?",
    options: [
      "They have high melting points, higher than those of pure metals",
      "They are very hard, some borides approaching diamond in hardness",
      "They are chemically much more reactive than the pure parent transition metals",
      "They retain metallic conductivity",
    ],
    correctIndex: 2,
    explanation:
      "Interstitial compounds are chemically inert (NOT more reactive than the parent metals), while retaining metallic conductivity, extreme hardness, and very high melting points.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-22",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Which element in the lanthanoid series is radioactive in nature?",
    options: ["Cerium ($\\text{Ce}$)", "Gadolinium ($\\text{Gd}$)", "Lutetium ($\\text{Lu}$)", "Promethium ($\\text{Pm}$)"],
    correctIndex: 3,
    explanation:
      "Promethium ($\\text{Pm}$, $Z = 61$) is the only radioactive element among the lanthanoids; all other lanthanoids are non-radioactive (except trace isotopes).",
    difficulty: "Easy",
    topic: "Lanthanoid Contraction",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-23",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "What is the general valence-shell electronic configuration of lanthanoids?",
    options: [
      "$4f^{1\\text{--}14}\\,5d^{0\\text{--}1}\\,6s^2$",
      "$5f^{1\\text{--}14}\\,6d^{0\\text{--}1}\\,7s^2$",
      "$3d^{1\\text{--}10}\\,4s^{1\\text{--}2}$",
      "$4f^{1\\text{--}14}\\,5d^{1\\text{--}10}\\,6s^2$",
    ],
    correctIndex: 0,
    explanation:
      "Across the lanthanoid series ($Z = 58$ to $71$), electrons enter the $4f$ subshell with general outer configuration $[\\text{Xe}]\\,4f^{1\\text{--}14}\\,5d^{0\\text{--}1}\\,6s^2$.",
    difficulty: "Easy",
    topic: "Lanthanoid Contraction",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-24",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Which of the following chromium oxides is amphoteric in nature?",
    options: ["$\\text{CrO}$", "$\\text{Cr}_2\\text{O}_3$", "$\\text{CrO}_3$", "$\\text{CrO}_5$"],
    correctIndex: 1,
    explanation:
      "In transition metal oxides, acidity increases with oxidation state: $\\text{CrO}$ ($+2$) is basic, $\\text{Cr}_2\\text{O}_3$ ($+3$) is amphoteric, and $\\text{CrO}_3$ ($+6$) is acidic.",
    difficulty: "Easy",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-25",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "How many unpaired electrons are present on the central manganese atom in the permanganate ion ($\\text{MnO}_4^-$)?",
    options: ["$5$", "$3$", "$0$", "$1$"],
    correctIndex: 2,
    explanation:
      "In $\\text{MnO}_4^-$, manganese is in the $+7$ oxidation state, corresponding to an $[\\text{Ar}]3d^0 4s^0$ configuration with $0$ unpaired electrons.",
    difficulty: "Easy",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-26",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Which gas is liberated when lanthanoid metals react with dilute mineral acids?",
    options: ["$\\text{O}_2$", "$\\text{N}_2$", "$\\text{CO}_2$", "$\\text{H}_2$"],
    correctIndex: 3,
    explanation:
      "Lanthanoids are electropositive metals with negative reduction potentials, so they react with dilute acids to liberate hydrogen gas ($\\text{H}_2$) while forming $\\text{Ln}^{3+}$ salts.",
    difficulty: "Easy",
    topic: "Lanthanoid Contraction",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-27",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Bronze is an alloy primarily made of which pair of metals?",
    options: [
      "Copper and Tin ($\\text{Cu} + \\text{Sn}$)",
      "Copper and Zinc ($\\text{Cu} + \\text{Zn}$)",
      "Iron and Chromium ($\\text{Fe} + \\text{Cr}$)",
      "Lead and Tin ($\\text{Pb} + \\text{Sn}$)",
    ],
    correctIndex: 0,
    explanation:
      "Bronze is an alloy of copper and tin ($\\text{Cu} + \\text{Sn}$), whereas brass is an alloy of copper and zinc ($\\text{Cu} + \\text{Zn}$).",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-28",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Arrange the following $3d$-series ions in increasing order of their spin-only magnetic moments: $\\text{Sc}^{3+}$ ($Z=21$), $\\text{V}^{3+}$ ($Z=23$), $\\text{Cr}^{3+}$ ($Z=24$), $\\text{Fe}^{2+}$ ($Z=26$).",
    options: [
      "$\\text{Sc}^{3+} < \\text{Cr}^{3+} < \\text{V}^{3+} < \\text{Fe}^{2+}$",
      "$\\text{Sc}^{3+} < \\text{V}^{3+} < \\text{Cr}^{3+} < \\text{Fe}^{2+}$",
      "$\\text{Fe}^{2+} < \\text{Cr}^{3+} < \\text{V}^{3+} < \\text{Sc}^{3+}$",
      "$\\text{V}^{3+} < \\text{Sc}^{3+} < \\text{Fe}^{2+} < \\text{Cr}^{3+}$",
    ],
    correctIndex: 1,
    explanation:
      "The number of unpaired electrons increases as: $\\text{Sc}^{3+}$ ($3d^0$, $n=0$) $< \\text{V}^{3+}$ ($3d^2$, $n=2$) $< \\text{Cr}^{3+}$ ($3d^3$, $n=3$) $< \\text{Fe}^{2+}$ ($3d^6$, $n=4$). Since $\\mu = \\sqrt{n(n+2)}$, magnetic moment follows the same order.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-29",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which trivalent lanthanoid ion possesses a stable half-filled $4f^7$ electronic configuration?",
    options: [
      "$\\text{La}^{3+}$ ($Z = 57$)",
      "$\\text{Ce}^{3+}$ ($Z = 58$)",
      "$\\text{Gd}^{3+}$ ($Z = 64$)",
      "$\\text{Lu}^{3+}$ ($Z = 71$)",
    ],
    correctIndex: 2,
    explanation:
      "Gadolinium ($Z = 64$) has ground-state configuration $[\\text{Xe}]4f^7 5d^1 6s^2$. Losing three electrons gives $\\text{Gd}^{3+}$ with the stable half-filled $[\\text{Xe}]4f^7$ configuration.",
    difficulty: "Moderate",
    topic: "Lanthanoid Contraction",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-30",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "How many moles of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ are required to completely oxidize $6\\text{ moles}$ of $\\text{Fe}^{2+}$ to $\\text{Fe}^{3+}$ in acidic medium?",
    options: ["$6\\text{ moles}$", "$2\\text{ moles}$", "$3\\text{ moles}$", "$1\\text{ mole}$"],
    correctIndex: 3,
    explanation:
      "According to the balanced ionic equation $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6\\text{Fe}^{2+} \\rightarrow 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}$, $1\\text{ mole}$ of dichromate oxidizes $6\\text{ moles}$ of $\\text{Fe}^{2+}$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-31",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In the commercial preparation of $\\text{KMnO}_4$, when $\\text{MnO}_2$ is fused with $\\text{KOH}$ in the presence of an oxidizing agent like $\\text{KNO}_3$ (or air), what dark green compound is initially formed?",
    options: [
      "$\\text{K}_2\\text{MnO}_4$",
      "$\\text{Mn}_2\\text{O}_7$",
      "$\\text{KMnO}_4$",
      "$\\text{Mn}_3\\text{O}_4$",
    ],
    correctIndex: 0,
    explanation:
      "Fusing pyrolusite ($\\text{MnO}_2$) with $\\text{KOH}$ and air/$\\text{KNO}_3$ produces dark green potassium manganate: $2\\text{MnO}_2 + 4\\text{KOH} + \\text{O}_2 \\rightarrow 2\\text{K}_2\\text{MnO}_4 + 2\\text{H}_2\\text{O}$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-32",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which order correctly represents the decreasing basicity of the lanthanoid hydroxides $\\text{La(OH)}_3$, $\\text{Gd(OH)}_3$, and $\\text{Lu(OH)}_3$?",
    options: [
      "$\\text{Lu(OH)}_3 > \\text{Gd(OH)}_3 > \\text{La(OH)}_3$",
      "$\\text{La(OH)}_3 > \\text{Gd(OH)}_3 > \\text{Lu(OH)}_3$",
      "$\\text{Gd(OH)}_3 > \\text{La(OH)}_3 > \\text{Lu(OH)}_3$",
      "$\\text{La(OH)}_3 > \\text{Lu(OH)}_3 > \\text{Gd(OH)}_3$",
    ],
    correctIndex: 1,
    explanation:
      "Due to lanthanoid contraction, the ionic radius of $\\text{Ln}^{3+}$ decreases steadily from $\\text{La}^{3+}$ to $\\text{Lu}^{3+}$. Smaller cation size increases the covalent character of the $\\text{Ln--OH}$ bond (Fajans' rule), decreasing hydroxide basicity from $\\text{La(OH)}_3$ to $\\text{Lu(OH)}_3$.",
    difficulty: "Moderate",
    topic: "Lanthanoid Contraction",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-33",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In the titration of oxalic acid ($\\text{C}_2\\text{O}_4^{2-}$) with $\\text{KMnO}_4$ in warm acidic medium, what is the molar stoichiometric ratio of $\\text{MnO}_4^-$ reduced to $\\text{C}_2\\text{O}_4^{2-}$ oxidized?",
    options: ["$1 : 5$", "$5 : 2$", "$2 : 5$", "$1 : 2$"],
    correctIndex: 2,
    explanation:
      "From the balanced equation $2\\text{MnO}_4^- + 5\\text{C}_2\\text{O}_4^{2-} + 16\\text{H}^+ \\rightarrow 2\\text{Mn}^{2+} + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}$, the stoichiometric ratio $\\text{MnO}_4^- : \\text{C}_2\\text{O}_4^{2-}$ is $2 : 5$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-34",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which transition metal oxide is used as the catalyst in the Contact Process for the industrial manufacture of sulphuric acid?",
    options: ["$\\text{MnO}_2$", "$\\text{Fe}_2\\text{O}_3$", "$\\text{TiO}_2$", "$\\text{V}_2\\text{O}_5$"],
    correctIndex: 3,
    explanation:
      "Vanadium(V) oxide ($\\text{V}_2\\text{O}_5$) catalyses the oxidation of $\\text{SO}_2$ to $\\text{SO}_3$ in the Contact Process.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-35",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Among the elements $\\text{V}$, $\\text{Cr}$, $\\text{Mn}$, and $\\text{Fe}$, which has the highest second ionization enthalpy ($\\Delta_i H_2$)?",
    options: ["Chromium ($\\text{Cr}$)", "Vanadium ($\\text{V}$)", "Manganese ($\\text{Mn}$)", "Iron ($\\text{Fe}$)"],
    correctIndex: 0,
    explanation:
      "$\\text{Cr}^+$ has the stable half-filled $3d^5$ configuration ($[\\text{Ar}]3d^5$). Removing a second electron disrupts this extra-stable half-filled subshell, making $\\Delta_i H_2$ of $\\text{Cr}$ unusually high.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-36",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "A divalent $3d$ transition metal ion $\\text{M}^{2+}$ has a spin-only magnetic moment of $3.87\\text{ BM}$. Which of the following metals could $\\text{M}$ be?",
    options: [
      "Titanium ($Z = 22$)",
      "Cobalt ($Z = 27$)",
      "Iron ($Z = 26$)",
      "Manganese ($Z = 25$)",
    ],
    correctIndex: 1,
    explanation:
      "From $\\mu = \\sqrt{n(n+2)} = 3.87\\text{ BM}$, we get $n = 3$ unpaired electrons. Among the given options, $\\text{Co}^{2+}$ ($[\\text{Ar}]3d^7$) has $3$ unpaired electrons, whereas $\\text{Ti}^{2+}$ ($d^2$) has $2$, $\\text{Fe}^{2+}$ ($d^6$) has $4$, and $\\text{Mn}^{2+}$ ($d^5$) has $5$.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-37",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "What are the geometry and magnetic nature of the green manganate ion ($\\text{MnO}_4^{2-}$)?",
    options: [
      "Square planar and diamagnetic",
      "Octahedral and paramagnetic with $2$ unpaired electrons",
      "Tetrahedral and paramagnetic with $1$ unpaired electron",
      "Tetrahedral and diamagnetic",
    ],
    correctIndex: 2,
    explanation:
      "In $\\text{MnO}_4^{2-}$, manganese is in $+6$ state ($3d^1$) surrounded tetrahedrally by four oxygen atoms. The single unpaired $d$-electron makes it paramagnetic.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-38",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Why is hydrochloric acid ($\\text{HCl}$) NOT used to acidify $\\text{KMnO}_4$ solutions in volumetric redox titrations?",
    options: [
      "$\\text{HCl}$ precipitates insoluble $\\text{MnCl}_2$",
      "$\\text{HCl}$ is too weak an acid to supply $\\text{H}^+$ ions",
      "$\\text{HCl}$ reduces $\\text{MnO}_4^-$ to $\\text{MnO}_4^{2-}$ without any gas evolution",
      "$\\text{KMnO}_4$ oxidizes $\\text{HCl}$ to $\\text{Cl}_2$ gas, interfering with the titration",
    ],
    correctIndex: 3,
    explanation:
      "Permanganate is strong enough to oxidize $\\text{Cl}^-$ to $\\text{Cl}_2$ gas, causing an overestimation of the reducing analyte. Therefore, dilute $\\text{H}_2\\text{SO}_4$ is used instead of $\\text{HCl}$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-39",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Which pair of $3d$-series ions is isoelectronic and possesses the SAME number of $3d$-electrons?",
    options: [
      "$\\text{Cr}^{2+}$ and $\\text{Mn}^{3+}$",
      "$\\text{Fe}^{2+}$ and $\\text{Co}^{2+}$",
      "$\\text{Ti}^{3+}$ and $\\text{V}^{3+}$",
      "$\\text{Cu}^{2+}$ and $\\text{Ni}^{2+}$",
    ],
    correctIndex: 0,
    explanation:
      "Both $\\text{Cr}^{2+}$ ($Z=24$, $24 - 2 = 22$ electrons) and $\\text{Mn}^{3+}$ ($Z=25$, $25 - 3 = 22$ electrons) have the identical $[\\text{Ar}]3d^4$ configuration.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-40",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "What happens to the dark green manganate ion ($\\text{MnO}_4^{2-}$) when placed in a neutral or acidic aqueous medium?",
    options: [
      "It remains completely stable indefinitely",
      "It disproportionates into $\\text{MnO}_4^-$ and $\\text{MnO}_2$",
      "It is oxidized by water to $\\text{Mn}_2\\text{O}_7$",
      "It converts exclusively into $\\text{Mn}^{2+}$",
    ],
    correctIndex: 1,
    explanation:
      "In neutral or acidic solution, $\\text{MnO}_4^{2-}$ ($+6$) disproportionates into permanganate ($+7$) and manganese dioxide ($+4$): $3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\rightarrow 2\\text{MnO}_4^- + \\text{MnO}_2 + 2\\text{H}_2\\text{O}$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-41",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which $3d$ transition metal shows an unusually negative standard reduction potential $E^\\circ(\\text{M}^{2+}/\\text{M}) = -1.18\\text{ V}$ (deviating from the regular trend) primarily because of the extra stability of the half-filled $3d^5$ configuration of $\\text{M}^{2+}$?",
    options: ["Vanadium ($\\text{V}$)", "Iron ($\\text{Fe}$)", "Manganese ($\\text{Mn}$)", "Cobalt ($\\text{Co}$)"],
    correctIndex: 2,
    explanation:
      "Manganese has $E^\\circ(\\text{Mn}^{2+}/\\text{Mn}) = -1.18\\text{ V}$, which is more negative than expected from the general trend because $\\text{Mn}^{2+}$ attains a very stable half-filled $3d^5$ configuration.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-42",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "The Ziegler-Natta catalyst used in the manufacture of high-density polythene consists of:",
    options: [
      "$\\text{PdCl}_2$ and $\\text{CuCl}_2$",
      "$\\text{Fe}_2\\text{O}_3$ and $\\text{K}_2\\text{O}$",
      "$\\text{V}_2\\text{O}_5$ and $\\text{Pt}$",
      "$\\text{TiCl}_4$ and $\\text{Al(C}_2\\text{H}_5)_3$",
    ],
    correctIndex: 3,
    explanation:
      "The Ziegler-Natta catalyst is a combination of titanium tetrachloride ($\\text{TiCl}_4$) and triethylaluminium ($\\text{Al(C}_2\\text{H}_5)_3$).",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-43",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Why is the standard reduction potential $E^\\circ(\\text{Mn}^{3+}/\\text{Mn}^{2+}) = +1.57\\text{ V}$ much higher than $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = +0.77\\text{ V}$?",
    options: [
      "$\\text{Mn}^{2+}$ has a stable half-filled $3d^5$ configuration whereas $\\text{Fe}^{3+}$ attains $3d^5$ upon oxidation of $\\text{Fe}^{2+}$",
      "$\\text{Mn}^{3+}$ has a stable $3d^5$ configuration",
      "$\\text{Fe}^{2+}$ has a completely filled $3d^{10}$ configuration",
      "Iron has a higher third ionization enthalpy than manganese",
    ],
    correctIndex: 0,
    explanation:
      "The third ionization enthalpy of $\\text{Mn}$ is very large because it removes an electron from stable half-filled $3d^5$ ($\\text{Mn}^{2+}$), strongly favouring reduction of $\\text{Mn}^{3+}$ back to $\\text{Mn}^{2+}$. Conversely, $\\text{Fe}^{2+}$ ($3d^6$) oxidizes relatively easily to stable $\\text{Fe}^{3+}$ ($3d^5$).",
    difficulty: "Tricky",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-44",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which of the following $3d$-series ions has the SAME number of unpaired electrons as the lanthanoid ion $\\text{Yb}^{2+}$ ($Z = 70$)?",
    options: ["$\\text{V}^{3+}$", "$\\text{Ti}^{4+}$", "$\\text{Fe}^{2+}$", "$\\text{Ni}^{2+}$"],
    correctIndex: 1,
    explanation:
      "Ytterbium ($Z = 70$) has configuration $[\\text{Xe}]4f^{14} 6s^2$, so $\\text{Yb}^{2+}$ has $[\\text{Xe}]4f^{14}$ with $0$ unpaired electrons. Among the choices, $\\text{Ti}^{4+}$ ($[\\text{Ar}]3d^0$) also has $0$ unpaired electrons.",
    difficulty: "Tricky",
    topic: "Lanthanoid Contraction",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-45",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In the industrial preparation of $\\text{K}_2\\text{Cr}_2\\text{O}_7$, chromite ore ($\\text{FeCr}_2\\text{O}_4$) is fused with sodium carbonate ($\\text{Na}_2\\text{CO}_3$) in free access of air. What are the products formed?",
    options: [
      "$\\text{Na}_2\\text{Cr}_2\\text{O}_7$, $\\text{FeO}$, and $\\text{CO}$",
      "$\\text{Cr}_2\\text{O}_3$, $\\text{Fe}_2\\text{O}_3$, and $\\text{CO}_2$",
      "$\\text{Na}_2\\text{CrO}_4$, $\\text{Fe}_2\\text{O}_3$, and $\\text{CO}_2$",
      "$\\text{K}_2\\text{CrO}_4$, $\\text{Fe}_3\\text{O}_4$, and $\\text{O}_2$",
    ],
    correctIndex: 2,
    explanation:
      "Roasting chromite ore with $\\text{Na}_2\\text{CO}_3$ in excess air yields yellow sodium chromate, iron(III) oxide, and carbon dioxide: $4\\text{FeCr}_2\\text{O}_4 + 8\\text{Na}_2\\text{CO}_3 + 7\\text{O}_2 \\rightarrow 8\\text{Na}_2\\text{CrO}_4 + 2\\text{Fe}_2\\text{O}_3 + 8\\text{CO}_2$.",
    difficulty: "Tricky",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-46",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "All $\\text{Cu(II)}$ halides are known EXCEPT:",
    options: ["$\\text{CuF}_2$", "$\\text{CuCl}_2$", "$\\text{CuBr}_2$", "$\\text{CuI}_2$"],
    correctIndex: 3,
    explanation:
      "$\\text{CuI}_2$ does not exist because $\\text{Cu}^{2+}$ oxidizes $\\text{I}^-$ to $\\text{I}_2$ in aqueous or solid reaction: $2\\text{Cu}^{2+} + 4\\text{I}^- \\rightarrow \\text{Cu}_2\\text{I}_2\\text{(s)} + \\text{I}_2$.",
    difficulty: "Tricky",
    topic: "Oxidation States & Magnetic Moment",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-04-47",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Identify the highest fluoride and the highest oxide known for manganese, respectively.",
    options: [
      "$\\text{MnF}_4$ and $\\text{Mn}_2\\text{O}_7$",
      "$\\text{MnF}_7$ and $\\text{Mn}_2\\text{O}_7$",
      "$\\text{MnF}_4$ and $\\text{MnO}_2$",
      "$\\text{MnF}_2$ and $\\text{MnO}_3$",
    ],
    correctIndex: 0,
    explanation:
      "The highest fluoride of manganese is $\\text{MnF}_4$ ($+4$), whereas its highest oxide is $\\text{Mn}_2\\text{O}_7$ ($+7$) because oxygen can form $p\\pi\\text{--}d\\pi$ multiple bonds with the metal to stabilize higher oxidation states.",
    difficulty: "Tricky",
    topic: "Oxidation States & Magnetic Moment",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-48",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "When $\\text{KMnO}_4$ oxidizes hydrogen sulphide ($\\text{H}_2\\text{S}$) in acidic medium to elemental sulphur ($\\text{S}$), how many moles of $\\text{S}$ are produced per $2\\text{ moles}$ of $\\text{MnO}_4^-$ reduced?",
    options: ["$2\\text{ moles}$", "$5\\text{ moles}$", "$3\\text{ moles}$", "$10\\text{ moles}$"],
    correctIndex: 1,
    explanation:
      "From the balanced ionic equation $2\\text{MnO}_4^- + 16\\text{H}^+ + 5\\text{S}^{2-} \\rightarrow 2\\text{Mn}^{2+} + 8\\text{H}_2\\text{O} + 5\\text{S}$, $2\\text{ moles}$ of $\\text{MnO}_4^-$ produce $5\\text{ moles}$ of elemental sulphur.",
    difficulty: "Tricky",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-49",
    subject: "chemistry",
    chapterId: "chem-4",
    question: "Why is it extremely difficult to separate individual lanthanoid elements by ordinary chemical methods?",
    options: [
      "All lanthanoids are gases at room temperature",
      "Lanthanoids do not react with any acids or bases",
      "Lanthanoid contraction causes very small differences in ionic radii and almost identical chemical properties",
      "Lanthanoids only exist in the $+1$ oxidation state",
    ],
    correctIndex: 2,
    explanation:
      "Because of lanthanoid contraction, the ionic radii of adjacent $\\text{Ln}^{3+}$ ions decrease only slightly across the series, giving them nearly identical chemical behaviour and making separation tedious (requiring ion-exchange chromatography).",
    difficulty: "Tricky",
    topic: "Lanthanoid Contraction",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-04-50",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which of the following species does NOT undergo disproportionation in acidic aqueous medium?",
    options: ["$\\text{Cu}^+$", "$\\text{MnO}_4^{2-}$", "$\\text{Mn}^{3+}$", "$\\text{MnO}_4^-$"],
    correctIndex: 3,
    explanation:
      "In $\\text{MnO}_4^-$, manganese is already in its highest possible oxidation state ($+7$) and cannot be oxidized further, so it cannot disproportionate. By contrast, $\\text{Cu}^+$ ($+1$), $\\text{MnO}_4^{2-}$ ($+6$), and $\\text{Mn}^{3+}$ ($+3$) all disproportionate in acidic aqueous solution.",
    difficulty: "Tricky",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Self-Made GUJCET 2027",
  },
];
