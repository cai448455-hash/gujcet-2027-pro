import { Question } from '../../types/exam';

export const DROP_20261223_CHEM: Question[] = [
  {
    "id": "D20261223-CHEM-3-01",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A zero-order decomposition has initial reactant concentration $[R]_0 = 0.4\\text{ mol/L}$ and rate constant $k = 0.02\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$. What is its half-life $t_{1/2}$?",
    "options": [
      "$20\\text{ s}$",
      "$10\\text{ s}$",
      "$34.6\\text{ s}$",
      "$5\\text{ s}$"
    ],
    "correctIndex": 1,
    "explanation": "For a zero-order reaction, $t_{1/2} = \\frac{[R]_0}{2k} = \\frac{0.4}{2 \\times 0.02} = 10\\text{ s}$.",
    "difficulty": "Easy",
    "topic": "Zero-Order Kinetics",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-6-01",
    "subject": "chemistry",
    "chapterId": "chem-6",
    "question": "What is the correct decreasing order of reactivity of alkyl halides towards $S_N1$ nucleophilic substitution?",
    "options": [
      "Tertiary $> $ Secondary $> $ Primary $> $ Methyl",
      "Methyl $> $ Primary $> $ Secondary $> $ Tertiary",
      "Primary $> $ Secondary $> $ Methyl $> $ Tertiary",
      "Secondary $> $ Tertiary $> $ Primary $> $ Methyl"
    ],
    "correctIndex": 0,
    "explanation": "$S_N1$ proceeds via a carbocation intermediate whose stability follows $3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^+$.",
    "difficulty": "Easy",
    "topic": "SN1 & SN2 Mechanisms",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-01",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "Two volatile liquids $A$ and $B$ form an ideal solution with $P_A^\\circ = 300\\text{ mmHg}$ and $P_B^\\circ = 400\\text{ mmHg}$ at $298\\text{ K}$. What is the total vapour pressure when mole fraction $x_A = 0.5$?",
    "options": [
      "$700\\text{ mmHg}$",
      "$350\\text{ mmHg}$ (1)",
      "$150\\text{ mmHg}$",
      "$350\\text{ mmHg}$"
    ],
    "correctIndex": 3,
    "explanation": "By Raoult's law, $P_{\\text{total}} = x_A P_A^\\circ + x_B P_B^\\circ = (0.5)(300) + (0.5)(400) = 350\\text{ mmHg}$.",
    "difficulty": "Easy",
    "topic": "Raoult's Law & Azeotropes",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-02",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the van't Hoff factor ($i$) for an aqueous solution of $\\text{K}_2\\text{SO}_4$ assuming $90\\%$ dissociation into ions?",
    "options": [
      "$3.7$",
      "$3$",
      "$2.8$",
      "$2.7$"
    ],
    "correctIndex": 2,
    "explanation": "For an electrolyte giving $n = 3$ ions, $i = 1 + (n - 1)\\alpha = 1 + (2)(0.9) = 2.8$.",
    "difficulty": "Moderate",
    "topic": "Colligative Properties & van’t Hoff Factor",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-CHEM-2-01",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "A galvanic cell reaction transfers $n = 3$ electrons and has standard cell potential $E^\\circ_{\\text{cell}} = +1.5\\text{ V}$. Taking $F = 96500\\text{ C/mol}$, $\\Delta_r G^\\circ$ is:",
    "options": [
      "$-434.25\\text{ kJ/mol}$",
      "$-144.75\\text{ kJ/mol}$",
      "$-868.5\\text{ kJ/mol}$",
      "$+434.25\\text{ kJ/mol}$"
    ],
    "correctIndex": 0,
    "explanation": "Using $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -(3)(96500)(1.5)\\text{ J/mol} = -434.25\\text{ kJ/mol}$.",
    "difficulty": "Moderate",
    "topic": "Nernst Equation & Cell EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-2-02",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "How many moles of metallic $Al$ are deposited at the cathode when $6\\text{ F}$ of charge is passed through an aqueous solution containing $\\text{Al}^{3+}$ ions?",
    "options": [
      "$18\\text{ mol}$",
      "$2\\text{ mol}$",
      "$\\frac{1}{2}\\text{ mol}$",
      "$6\\text{ mol}$"
    ],
    "correctIndex": 1,
    "explanation": "Since $3\\text{ F}$ deposits $1\\text{ mol}$ of $Al$, passing $6\\text{ F}$ deposits $\\frac{6}{3} = 2\\text{ mol}$.",
    "difficulty": "Easy",
    "topic": "Faraday Laws & Batteries",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-5-01",
    "subject": "chemistry",
    "chapterId": "chem-5",
    "question": "When $1\\text{ mol}$ of $[\\text{Co}(\\text{NH}_3)_6]\\text{Cl}_3$ is treated with excess aqueous $\\text{AgNO}_3$, how many moles of $\\text{AgCl}$ precipitate instantaneously?",
    "options": [
      "$6\\text{ mol}$",
      "$4\\text{ mol}$",
      "$2\\text{ mol}$",
      "$3\\text{ mol}$"
    ],
    "correctIndex": 3,
    "explanation": "Each formula unit has $3$ ionizable counter-ion $\\text{Cl}^-$ outside the coordination sphere, yielding $1 \\times 3 = 3\\text{ mol}$ of $\\text{AgCl}$.",
    "difficulty": "Moderate",
    "topic": "IUPAC Naming & Isomerism",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-03",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "Calculate the elevation in boiling point when $9\\text{ g}$ of glucose ($M = 180\\text{ g/mol}$) is dissolved in $500\\text{ g}$ of water ($K_b = 0.52\\text{ K}\\cdot\\text{kg/mol}$).",
    "options": [
      "$0.104\\text{ K}$",
      "$0.026\\text{ K}$",
      "$0.572\\text{ K}$",
      "$0.052\\text{ K}$"
    ],
    "correctIndex": 3,
    "explanation": "Molality $m = \\frac{9/180}{0.5} = 0.1\\text{ mol/kg}$. Hence $\\Delta T_b = K_b m = 0.52 \\times 0.1 = 0.052\\text{ K}$.",
    "difficulty": "Moderate",
    "topic": "Elevation of Boiling Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-04",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the osmotic pressure of a $0.1\\text{ M}$ aqueous urea solution at $400\\text{ K}$? ($R = 0.082\\text{ L}\\cdot\\text{atm/mol}\\cdot\\text{K}$)",
    "options": [
      "$6.56\\text{ atm}$",
      "$3.28\\text{ atm}$",
      "$1.64\\text{ atm}$",
      "$332.56\\text{ atm}$"
    ],
    "correctIndex": 1,
    "explanation": "Urea is a non-electrolyte ($i = 1$), so $\\Pi = CRT = 0.1 \\times 0.082 \\times 400 = 3.28\\text{ atm}$.",
    "difficulty": "Easy",
    "topic": "Osmotic Pressure",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-2-03",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "The conductivity of a $0.1\\text{ M}$ KCl solution at $298\\text{ K}$ is $0.048\\text{ S}\\cdot\\text{cm}^{-1}$. Its molar conductivity $\\Lambda_m$ is:",
    "options": [
      "$5\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$480\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$48\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$4800\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$"
    ],
    "correctIndex": 1,
    "explanation": "$\\Lambda_m = \\frac{\\kappa \\times 1000}{M} = \\frac{0.048 \\times 1000}{0.1} = 480\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$.",
    "difficulty": "Easy",
    "topic": "Molar Conductivity",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-3-02",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "What is the SI-style concentration unit of the rate constant $k$ for a reaction of overall order $n = 2$?",
    "options": [
      "$\\text{s}^{-1}$",
      "$\\text{L}\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}$",
      "$\\text{L}^2\\cdot\\text{mol}^{-2}\\cdot\\text{s}^{-1}$",
      "$\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$"
    ],
    "correctIndex": 1,
    "explanation": "Using $\\text{mol}^{1-n}\\cdot\\text{L}^{n-1}\\cdot\\text{s}^{-1}$ for $n = 2$ directly gives $\\text{L}\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}$.",
    "difficulty": "Easy",
    "topic": "Order & Rate Constant Units",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-5-02",
    "subject": "chemistry",
    "chapterId": "chem-5",
    "question": "Predict the number of unpaired electrons and hybridisation geometry of the coordination ion $[\\text{Ni(CN)}_4]^{2-}$:",
    "options": [
      "$4$ (Square planar ($dsp^2$))",
      "$1$ (Tetrahedral ($sp^3$))",
      "$0$ (Square planar ($dsp^2$))",
      "$2$ (Square planar ($dsp^2$))"
    ],
    "correctIndex": 2,
    "explanation": "Using valence bond theory & spectrochemical strength, $[\\text{Ni(CN)}_4]^{2-}$ adopts Square planar ($dsp^2$) with $0$ unpaired electron(s).",
    "difficulty": "Moderate",
    "topic": "VBT & Crystal Field Theory",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-05",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "Two volatile liquids $A$ and $B$ form an ideal solution with $P_A^\\circ = 300\\text{ mmHg}$ and $P_B^\\circ = 80\\text{ mmHg}$ at $298\\text{ K}$. What is the total vapour pressure when mole fraction $x_A = 0.5$?",
    "options": [
      "$380\\text{ mmHg}$",
      "$190\\text{ mmHg}$ (1)",
      "$150\\text{ mmHg}$",
      "$190\\text{ mmHg}$"
    ],
    "correctIndex": 3,
    "explanation": "By Raoult's law, $P_{\\text{total}} = x_A P_A^\\circ + x_B P_B^\\circ = (0.5)(300) + (0.5)(80) = 190\\text{ mmHg}$.",
    "difficulty": "Easy",
    "topic": "Raoult's Law & Azeotropes",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-06",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the van't Hoff factor ($i$) for an aqueous solution of $\\text{CaCl}_2$ assuming $60\\%$ dissociation into ions?",
    "options": [
      "$2.8$",
      "$2.2$",
      "$3$",
      "$1.8$"
    ],
    "correctIndex": 1,
    "explanation": "For an electrolyte giving $n = 3$ ions, $i = 1 + (n - 1)\\alpha = 1 + (2)(0.6) = 2.2$.",
    "difficulty": "Moderate",
    "topic": "Colligative Properties & van’t Hoff Factor",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-CHEM-2-04",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "A galvanic cell reaction transfers $n = 2$ electrons and has standard cell potential $E^\\circ_{\\text{cell}} = +1.1\\text{ V}$. Taking $F = 96500\\text{ C/mol}$, $\\Delta_r G^\\circ$ is:",
    "options": [
      "$-212.3\\text{ kJ/mol}$",
      "$+212.3\\text{ kJ/mol}$",
      "$-106.15\\text{ kJ/mol}$",
      "$-424.6\\text{ kJ/mol}$"
    ],
    "correctIndex": 0,
    "explanation": "Using $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -(2)(96500)(1.1)\\text{ J/mol} = -212.3\\text{ kJ/mol}$.",
    "difficulty": "Moderate",
    "topic": "Nernst Equation & Cell EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-2-05",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "How many moles of metallic $Al$ are deposited at the cathode when $4\\text{ F}$ of charge is passed through an aqueous solution containing $\\text{Al}^{3+}$ ions?",
    "options": [
      "$4\\text{ mol}$",
      "$\\frac{4}{3}\\text{ mol}$",
      "$\\frac{3}{4}\\text{ mol}$",
      "$12\\text{ mol}$"
    ],
    "correctIndex": 1,
    "explanation": "Since $3\\text{ F}$ deposits $1\\text{ mol}$ of $Al$, passing $4\\text{ F}$ deposits $\\frac{4}{3} = \\frac{4}{3}\\text{ mol}$.",
    "difficulty": "Easy",
    "topic": "Faraday Laws & Batteries",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-5-03",
    "subject": "chemistry",
    "chapterId": "chem-5",
    "question": "When $2\\text{ mol}$ of $[\\text{Co}(\\text{NH}_3)_6]\\text{Cl}_3$ is treated with excess aqueous $\\text{AgNO}_3$, how many moles of $\\text{AgCl}$ precipitate instantaneously?",
    "options": [
      "$8\\text{ mol}$",
      "$12\\text{ mol}$",
      "$6\\text{ mol}$",
      "$5\\text{ mol}$"
    ],
    "correctIndex": 2,
    "explanation": "Each formula unit has $3$ ionizable counter-ion $\\text{Cl}^-$ outside the coordination sphere, yielding $2 \\times 3 = 6\\text{ mol}$ of $\\text{AgCl}$.",
    "difficulty": "Moderate",
    "topic": "IUPAC Naming & Isomerism",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-3-03",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A zero-order decomposition has initial reactant concentration $[R]_0 = 0.4\\text{ mol/L}$ and rate constant $k = 0.04\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$. What is its half-life $t_{1/2}$?",
    "options": [
      "$5\\text{ s}$",
      "$17.3\\text{ s}$",
      "$10\\text{ s}$",
      "$2.5\\text{ s}$"
    ],
    "correctIndex": 0,
    "explanation": "For a zero-order reaction, $t_{1/2} = \\frac{[R]_0}{2k} = \\frac{0.4}{2 \\times 0.04} = 5\\text{ s}$.",
    "difficulty": "Easy",
    "topic": "Zero-Order Kinetics",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-5-04",
    "subject": "chemistry",
    "chapterId": "chem-5",
    "question": "Predict the number of unpaired electrons and hybridisation geometry of the coordination ion $[\\text{NiCl}_4]^{2-}$:",
    "options": [
      "$2$ (Tetrahedral ($sp^3$))",
      "$0$ (Tetrahedral ($sp^3$))",
      "$4$ (Tetrahedral ($sp^3$))",
      "$0$ (Square planar ($dsp^2$))"
    ],
    "correctIndex": 0,
    "explanation": "Using valence bond theory & spectrochemical strength, $[\\text{NiCl}_4]^{2-}$ adopts Tetrahedral ($sp^3$) with $2$ unpaired electron(s).",
    "difficulty": "Moderate",
    "topic": "VBT & Crystal Field Theory",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-5-05",
    "subject": "chemistry",
    "chapterId": "chem-5",
    "question": "Which type of structural isomerism is exhibited by the pair $[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ and $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$?",
    "options": [
      "Solvate (Hydrate) isomerism",
      "Linkage isomerism",
      "Coordination isomerism",
      "Ionisation isomerism"
    ],
    "correctIndex": 0,
    "explanation": "This classic NCERT coordination pair illustrates solvate (hydrate) isomerism.",
    "difficulty": "Easy",
    "topic": "Isomerism in Coordination Compounds",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-6-02",
    "subject": "chemistry",
    "chapterId": "chem-6",
    "question": "Which reagent/transformation specifically defines the **Sandmeyer reaction** in NCERT organic chemistry?",
    "options": [
      "$\\text{AgF}$ heating",
      "Zn dust distillation",
      "$\\text{Cu}_2\\text{Cl}_2/\\text{HCl}$ on benzene diazonium chloride",
      "$\\text{NaI}$ in dry acetone"
    ],
    "correctIndex": 2,
    "explanation": "The Sandmeyer reaction specifically employs $\\text{Cu}_2\\text{Cl}_2/\\text{HCl}$ on benzene diazonium chloride.",
    "difficulty": "Easy",
    "topic": "Named Halide Syntheses",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-07",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "Two volatile liquids $A$ and $B$ form an ideal solution with $P_A^\\circ = 300\\text{ mmHg}$ and $P_B^\\circ = 100\\text{ mmHg}$ at $298\\text{ K}$. What is the total vapour pressure when mole fraction $x_A = 0.5$?",
    "options": [
      "$200\\text{ mmHg}$",
      "$200\\text{ mmHg}$ (1)",
      "$150\\text{ mmHg}$",
      "$400\\text{ mmHg}$"
    ],
    "correctIndex": 0,
    "explanation": "By Raoult's law, $P_{\\text{total}} = x_A P_A^\\circ + x_B P_B^\\circ = (0.5)(300) + (0.5)(100) = 200\\text{ mmHg}$.",
    "difficulty": "Easy",
    "topic": "Raoult's Law & Azeotropes",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-2-06",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "A galvanic cell reaction transfers $n = 6$ electrons and has standard cell potential $E^\\circ_{\\text{cell}} = +1.5\\text{ V}$. Taking $F = 96500\\text{ C/mol}$, $\\Delta_r G^\\circ$ is:",
    "options": [
      "$-1737\\text{ kJ/mol}$",
      "$-144.75\\text{ kJ/mol}$",
      "$+868.5\\text{ kJ/mol}$",
      "$-868.5\\text{ kJ/mol}$"
    ],
    "correctIndex": 3,
    "explanation": "Using $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -(6)(96500)(1.5)\\text{ J/mol} = -868.5\\text{ kJ/mol}$.",
    "difficulty": "Moderate",
    "topic": "Nernst Equation & Cell EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-4-01",
    "subject": "chemistry",
    "chapterId": "chem-4",
    "question": "What is the calculated spin-only magnetic moment of an aqueous $\\text{Mn}^{3+}$ ion?",
    "options": [
      "$1.73\\text{ BM}$",
      "$2.83\\text{ BM}$",
      "$3.87\\text{ BM}$",
      "$4.90\\text{ BM}$"
    ],
    "correctIndex": 3,
    "explanation": "$\\text{Mn}^{3+}$ has $n = 4$ unpaired $3d$ electrons, so $\\mu = \\sqrt{n(n+2)} = \\sqrt{24} \\approx 4.90\\text{ BM}$.",
    "difficulty": "Easy",
    "topic": "Oxidation States & Magnetic Moment",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-08",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the mole fraction of a solute when $1\\text{ mol}$ of it is dissolved in $90\\text{ g}$ of pure water (molar mass $18\\text{ g/mol}$)?",
    "options": [
      "$0.2$",
      "$0.833$",
      "$0.334$",
      "$0.167$"
    ],
    "correctIndex": 3,
    "explanation": "Moles of water $= \\frac{90}{18} = 5\\text{ mol}$. Mole fraction $x_{\\text{solute}} = \\frac{1}{1 + 5} = 0.167$.",
    "difficulty": "Easy",
    "topic": "Concentration Terms",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-09",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "Calculate the elevation in boiling point when $36\\text{ g}$ of glucose ($M = 180\\text{ g/mol}$) is dissolved in $500\\text{ g}$ of water ($K_b = 0.52\\text{ K}\\cdot\\text{kg/mol}$).",
    "options": [
      "$0.728\\text{ K}$",
      "$0.104\\text{ K}$",
      "$0.208\\text{ K}$",
      "$0.416\\text{ K}$"
    ],
    "correctIndex": 2,
    "explanation": "Molality $m = \\frac{36/180}{0.5} = 0.4\\text{ mol/kg}$. Hence $\\Delta T_b = K_b m = 0.52 \\times 0.4 = 0.208\\text{ K}$.",
    "difficulty": "Moderate",
    "topic": "Elevation of Boiling Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-10",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the osmotic pressure of a $0.2\\text{ M}$ aqueous urea solution at $300\\text{ K}$? ($R = 0.082\\text{ L}\\cdot\\text{atm/mol}\\cdot\\text{K}$)",
    "options": [
      "$498.84\\text{ atm}$",
      "$9.84\\text{ atm}$",
      "$4.92\\text{ atm}$",
      "$2.46\\text{ atm}$"
    ],
    "correctIndex": 2,
    "explanation": "Urea is a non-electrolyte ($i = 1$), so $\\Pi = CRT = 0.2 \\times 0.082 \\times 300 = 4.92\\text{ atm}$.",
    "difficulty": "Easy",
    "topic": "Osmotic Pressure",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-11",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "At $298\\text{ K}$, Henry's law constants ($K_H$) in water are: $\\text{H2} = 69.16\\text{ kbar}$, $\\text{CH4} = 0.41\\text{ kbar}$, and $\\text{CO2} = 1.67\\text{ kbar}$. Which gas has the LOWEST solubility in water at identical partial pressure?",
    "options": [
      "$\\text{CO2}$",
      "$\\text{CH4}$",
      "$\\text{H2}$",
      "All have equal solubility"
    ],
    "correctIndex": 2,
    "explanation": "According to Henry's law $p = K_H x$, gas solubility $x$ is inversely proportional to $K_H$. Hence $\\text{H2}$ has the highest $K_H$ and lowest solubility.",
    "difficulty": "Easy",
    "topic": "Henry's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-2-07",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "Given limiting molar conductivities $\\Lambda_m^\\circ(\\text{HCl}) = 425$, $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) = 90$, and $\\Lambda_m^\\circ(\\text{NaCl}) = 126\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$. Find $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$:",
    "options": [
      "$389\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$369\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$641\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$461\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$"
    ],
    "correctIndex": 0,
    "explanation": "By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{HAc}) = \\Lambda_m^\\circ(\\text{HCl}) + \\Lambda_m^\\circ(\\text{NaAc}) - \\Lambda_m^\\circ(\\text{NaCl}) = 425 + 90 - 126 = 389\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$.",
    "difficulty": "Easy",
    "topic": "Kohlrausch's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-3-04",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A zero-order decomposition has initial reactant concentration $[R]_0 = 1\\text{ mol/L}$ and rate constant $k = 0.02\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$. What is its half-life $t_{1/2}$?",
    "options": [
      "$34.6\\text{ s}$",
      "$12.5\\text{ s}$",
      "$25\\text{ s}$",
      "$50\\text{ s}$"
    ],
    "correctIndex": 2,
    "explanation": "For a zero-order reaction, $t_{1/2} = \\frac{[R]_0}{2k} = \\frac{1}{2 \\times 0.02} = 25\\text{ s}$.",
    "difficulty": "Easy",
    "topic": "Zero-Order Kinetics",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-4-02",
    "subject": "chemistry",
    "chapterId": "chem-4",
    "question": "Which is the highest common oxidation state exhibited by Vanadium ($Z=23$) in its oxides or oxo-anions (such as $\\text{V}_2\\text{O}_5$)?",
    "options": [
      "+7",
      "+5",
      "+6",
      "+4"
    ],
    "correctIndex": 1,
    "explanation": "By involving all $4s$ and unpaired $3d$ valence electrons in bonding with electronegative oxygen, Vanadium ($Z=23$) attains maximum oxidation state +5 in $\\text{V}_2\\text{O}_5$.",
    "difficulty": "Easy",
    "topic": "Oxidation States of 3d Metals",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-12",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "Two volatile liquids $A$ and $B$ form an ideal solution with $P_A^\\circ = 150\\text{ mmHg}$ and $P_B^\\circ = 80\\text{ mmHg}$ at $298\\text{ K}$. What is the total vapour pressure when mole fraction $x_A = 0.25$?",
    "options": [
      "$97.5\\text{ mmHg}$",
      "$230\\text{ mmHg}$",
      "$132.5\\text{ mmHg}$",
      "$115\\text{ mmHg}$"
    ],
    "correctIndex": 0,
    "explanation": "By Raoult's law, $P_{\\text{total}} = x_A P_A^\\circ + x_B P_B^\\circ = (0.25)(150) + (0.75)(80) = 97.5\\text{ mmHg}$.",
    "difficulty": "Easy",
    "topic": "Raoult's Law & Azeotropes",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-13",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the van't Hoff factor ($i$) for an aqueous solution of $\\text{NaCl}$ assuming $80\\%$ dissociation into ions?",
    "options": [
      "$2$",
      "$2.6$",
      "$1.6$",
      "$1.8$"
    ],
    "correctIndex": 3,
    "explanation": "For an electrolyte giving $n = 2$ ions, $i = 1 + (n - 1)\\alpha = 1 + (1)(0.8) = 1.8$.",
    "difficulty": "Moderate",
    "topic": "Colligative Properties & van’t Hoff Factor",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-CHEM-2-08",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "A galvanic cell reaction transfers $n = 6$ electrons and has standard cell potential $E^\\circ_{\\text{cell}} = +0.5\\text{ V}$. Taking $F = 96500\\text{ C/mol}$, $\\Delta_r G^\\circ$ is:",
    "options": [
      "$-579\\text{ kJ/mol}$",
      "$-48.25\\text{ kJ/mol}$",
      "$-289.5\\text{ kJ/mol}$",
      "$+289.5\\text{ kJ/mol}$"
    ],
    "correctIndex": 2,
    "explanation": "Using $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -(6)(96500)(0.5)\\text{ J/mol} = -289.5\\text{ kJ/mol}$.",
    "difficulty": "Moderate",
    "topic": "Nernst Equation & Cell EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-3-05",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A first-order reaction has a half-life of $10\\text{ min}$. How much time is required for $87.5\\%$ of the reactant to be consumed?",
    "options": [
      "$40\\text{ min}$",
      "$18\\text{ min}$",
      "$10\\text{ min}$",
      "$30\\text{ min}$"
    ],
    "correctIndex": 3,
    "explanation": "Consuming $87.5\\%$ leaves $\\left(\\frac{1}{2}\\right)^{3}$ of reactant, which takes $3 \\times t_{1/2} = 3 \\times 10 = 30\\text{ min}$.",
    "difficulty": "Easy",
    "topic": "Zero & First Order Half-life",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-14",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the mole fraction of a solute when $3\\text{ mol}$ of it is dissolved in $360\\text{ g}$ of pure water (molar mass $18\\text{ g/mol}$)?",
    "options": [
      "$0.87$",
      "$0.26$",
      "$0.15$",
      "$0.13$"
    ],
    "correctIndex": 3,
    "explanation": "Moles of water $= \\frac{360}{18} = 20\\text{ mol}$. Mole fraction $x_{\\text{solute}} = \\frac{3}{3 + 20} = 0.13$.",
    "difficulty": "Easy",
    "topic": "Concentration Terms",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-2-09",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "The conductivity of a $0.2\\text{ M}$ KCl solution at $298\\text{ K}$ is $0.036\\text{ S}\\cdot\\text{cm}^{-1}$. Its molar conductivity $\\Lambda_m$ is:",
    "options": [
      "$7\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$180\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$18\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$1800\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$"
    ],
    "correctIndex": 1,
    "explanation": "$\\Lambda_m = \\frac{\\kappa \\times 1000}{M} = \\frac{0.036 \\times 1000}{0.2} = 180\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$.",
    "difficulty": "Easy",
    "topic": "Molar Conductivity",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-2-10",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "Given limiting molar conductivities $\\Lambda_m^\\circ(\\text{HCl}) = 426$, $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) = 90$, and $\\Lambda_m^\\circ(\\text{NaCl}) = 126\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$. Find $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$:",
    "options": [
      "$370\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$642\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$390\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$462\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$"
    ],
    "correctIndex": 2,
    "explanation": "By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{HAc}) = \\Lambda_m^\\circ(\\text{HCl}) + \\Lambda_m^\\circ(\\text{NaAc}) - \\Lambda_m^\\circ(\\text{NaCl}) = 426 + 90 - 126 = 390\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$.",
    "difficulty": "Easy",
    "topic": "Kohlrausch's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-3-06",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A zero-order decomposition has initial reactant concentration $[R]_0 = 1\\text{ mol/L}$ and rate constant $k = 0.05\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$. What is its half-life $t_{1/2}$?",
    "options": [
      "$13.9\\text{ s}$",
      "$5\\text{ s}$",
      "$10\\text{ s}$",
      "$20\\text{ s}$"
    ],
    "correctIndex": 2,
    "explanation": "For a zero-order reaction, $t_{1/2} = \\frac{[R]_0}{2k} = \\frac{1}{2 \\times 0.05} = 10\\text{ s}$.",
    "difficulty": "Easy",
    "topic": "Zero-Order Kinetics",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-2-11",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "The conductivity of a $0.2\\text{ M}$ KCl solution at $298\\text{ K}$ is $0.048\\text{ S}\\cdot\\text{cm}^{-1}$. Its molar conductivity $\\Lambda_m$ is:",
    "options": [
      "$2400\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$24\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$240\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$10\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$"
    ],
    "correctIndex": 2,
    "explanation": "$\\Lambda_m = \\frac{\\kappa \\times 1000}{M} = \\frac{0.048 \\times 1000}{0.2} = 240\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$.",
    "difficulty": "Easy",
    "topic": "Molar Conductivity",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-15",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "Two volatile liquids $A$ and $B$ form an ideal solution with $P_A^\\circ = 300\\text{ mmHg}$ and $P_B^\\circ = 160\\text{ mmHg}$ at $298\\text{ K}$. What is the total vapour pressure when mole fraction $x_A = 0.75$?",
    "options": [
      "$195\\text{ mmHg}$",
      "$230\\text{ mmHg}$",
      "$460\\text{ mmHg}$",
      "$265\\text{ mmHg}$"
    ],
    "correctIndex": 3,
    "explanation": "By Raoult's law, $P_{\\text{total}} = x_A P_A^\\circ + x_B P_B^\\circ = (0.75)(300) + (0.25)(160) = 265\\text{ mmHg}$.",
    "difficulty": "Easy",
    "topic": "Raoult's Law & Azeotropes",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-1-16",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the van't Hoff factor ($i$) for an aqueous solution of $\\text{NaCl}$ assuming $75\\%$ dissociation into ions?",
    "options": [
      "$2.5$",
      "$2$",
      "$1.5$",
      "$1.75$"
    ],
    "correctIndex": 3,
    "explanation": "For an electrolyte giving $n = 2$ ions, $i = 1 + (n - 1)\\alpha = 1 + (1)(0.75) = 1.75$.",
    "difficulty": "Moderate",
    "topic": "Colligative Properties & van’t Hoff Factor",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-CHEM-2-12",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "How many moles of metallic $Cu$ are deposited at the cathode when $4\\text{ F}$ of charge is passed through an aqueous solution containing $\\text{Cu}^{2+}$ ions?",
    "options": [
      "$4\\text{ mol}$",
      "$8\\text{ mol}$",
      "$2\\text{ mol}$",
      "$\\frac{1}{2}\\text{ mol}$"
    ],
    "correctIndex": 2,
    "explanation": "Since $2\\text{ F}$ deposits $1\\text{ mol}$ of $Cu$, passing $4\\text{ F}$ deposits $\\frac{4}{2} = 2\\text{ mol}$.",
    "difficulty": "Easy",
    "topic": "Faraday Laws & Batteries",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-3-07",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A first-order reaction has a half-life of $15\\text{ min}$. How much time is required for $87.5\\%$ of the reactant to be consumed?",
    "options": [
      "$26\\text{ min}$",
      "$15\\text{ min}$",
      "$60\\text{ min}$",
      "$45\\text{ min}$"
    ],
    "correctIndex": 3,
    "explanation": "Consuming $87.5\\%$ leaves $\\left(\\frac{1}{2}\\right)^{3}$ of reactant, which takes $3 \\times t_{1/2} = 3 \\times 15 = 45\\text{ min}$.",
    "difficulty": "Easy",
    "topic": "Zero & First Order Half-life",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-CHEM-4-03",
    "subject": "chemistry",
    "chapterId": "chem-4",
    "question": "What is the calculated spin-only magnetic moment of an aqueous $\\text{Cr}^{3+}$ ion?",
    "options": [
      "$3.87\\text{ BM}$",
      "$1.73\\text{ BM}$",
      "$2.83\\text{ BM}$",
      "$4.90\\text{ BM}$"
    ],
    "correctIndex": 0,
    "explanation": "$\\text{Cr}^{3+}$ has $n = 3$ unpaired $3d$ electrons, so $\\mu = \\sqrt{n(n+2)} = \\sqrt{15} \\approx 3.87\\text{ BM}$.",
    "difficulty": "Easy",
    "topic": "Oxidation States & Magnetic Moment",
    "source": "GUJCET PYQ Pattern"
  }
];
