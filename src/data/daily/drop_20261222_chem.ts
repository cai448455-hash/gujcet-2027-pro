import { Question } from '../../types/exam';

export const DROP_20261222_CHEM: Question[] = [
  {
    "id": "D20261222-CHEM-10-01",
    "subject": "chemistry",
    "chapterId": "chem-10",
    "question": "Which disaccharide is a **non-reducing sugar** (does not reduce Tollens or Fehling reagent)?",
    "options": [
      "Maltose",
      "Glucose",
      "Sucrose",
      "Lactose"
    ],
    "correctIndex": 2,
    "explanation": "NCERT Biomolecules highlights that Sucrose is the exact answer.",
    "difficulty": "Easy",
    "topic": "Carbohydrates, Amino Acids & Nucleic Acids",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-9-01",
    "subject": "chemistry",
    "chapterId": "chem-9",
    "question": "In aqueous solution, which ethylamine derivative exhibits the highest $pK_a$ of its conjugate acid (strongest base)?",
    "options": [
      "$C_2H_5NH_2$",
      "$(C_2H_5)_3N$",
      "$(C_2H_5)_2NH$",
      "$NH_3$"
    ],
    "correctIndex": 2,
    "explanation": "Combined $+I$, solvation, and steric effects in water make secondary diethylamine $(C_2H_5)_2NH > (C_2H_5)_3N > C_2H_5NH_2 > NH_3$.",
    "difficulty": "Moderate",
    "topic": "Basicity Order (Gas & Aqueous)",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-10-02",
    "subject": "chemistry",
    "chapterId": "chem-10",
    "question": "How many peptide linkages join $n = 4$ amino acid residues in a linear tetrapeptide molecule?",
    "options": [
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "correctIndex": 1,
    "explanation": "A linear chain of $n$ amino acids contains $(n - 1) = 4 - 1 = 3$ peptide ($-\\text{CO–NH}-$) linkages.",
    "difficulty": "Moderate",
    "topic": "Carbohydrates & Glycosidic Linkage",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-2-01",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "Given limiting molar conductivities $\\Lambda_m^\\circ(\\text{HCl}) = 425$, $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) = 90$, and $\\Lambda_m^\\circ(\\text{NaCl}) = 125\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$. Find $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$:",
    "options": [
      "$460\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$640\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$390\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$370\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$"
    ],
    "correctIndex": 2,
    "explanation": "By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{HAc}) = \\Lambda_m^\\circ(\\text{HCl}) + \\Lambda_m^\\circ(\\text{NaAc}) - \\Lambda_m^\\circ(\\text{NaCl}) = 425 + 90 - 125 = 390\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$.",
    "difficulty": "Easy",
    "topic": "Kohlrausch's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-2-02",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "Calculate the reduction potential of a hydrogen electrode placed in an acidic solution of $\\text{pH} = 3$ at $298\\text{ K}$ ($p_{\\text{H}_2} = 1\\text{ bar}$).",
    "options": [
      "$0.000\\text{ V}$",
      "$-0.02\\text{ V}$",
      "$-0.177\\text{ V}$",
      "$+0.177\\text{ V}$"
    ],
    "correctIndex": 2,
    "explanation": "For $\\text{H}^+ + e^- \\to \\frac{1}{2}\\text{H}_2$, $E = E^\\circ - 0.059\\,\\text{pH} = 0 - 0.059(3) = -0.177\\text{ V}$.",
    "difficulty": "Moderate",
    "topic": "Nernst Equation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-3-01",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A zero-order decomposition has initial reactant concentration $[R]_0 = 0.6\\text{ mol/L}$ and rate constant $k = 0.05\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$. What is its half-life $t_{1/2}$?",
    "options": [
      "$6\\text{ s}$",
      "$12\\text{ s}$",
      "$3\\text{ s}$",
      "$13.9\\text{ s}$"
    ],
    "correctIndex": 0,
    "explanation": "For a zero-order reaction, $t_{1/2} = \\frac{[R]_0}{2k} = \\frac{0.6}{2 \\times 0.05} = 6\\text{ s}$.",
    "difficulty": "Easy",
    "topic": "Zero-Order Kinetics",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-3-02",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "For an elementary reaction with activation energy $E_a = 41.57\\text{ kJ/mol}$, what is the slope of the linear plot of $\\ln k$ versus $1/T$? ($R = 8.314\\text{ J/mol}\\cdot\\text{K}$)",
    "options": [
      "$-2171\\text{ K}$",
      "$-42\\text{ K}$",
      "$-5000\\text{ K}$",
      "$+5000\\text{ K}$"
    ],
    "correctIndex": 2,
    "explanation": "From Arrhenius equation $\\ln k = \\ln A - \\frac{E_a}{R}\\left(\\frac{1}{T}\\right)$, the slope is $-\\frac{E_a}{R} = -\\frac{41570}{8.314} = -5000\\text{ K}$.",
    "difficulty": "Moderate",
    "topic": "Arrhenius Equation",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261222-CHEM-4-01",
    "subject": "chemistry",
    "chapterId": "chem-4",
    "question": "Which is the highest common oxidation state exhibited by Manganese ($Z=25$) in its oxides or oxo-anions (such as $\\text{Mn}_2\\text{O}_7$)?",
    "options": [
      "+6",
      "+7",
      "+5",
      "+4"
    ],
    "correctIndex": 1,
    "explanation": "By involving all $4s$ and unpaired $3d$ valence electrons in bonding with electronegative oxygen, Manganese ($Z=25$) attains maximum oxidation state +7 in $\\text{Mn}_2\\text{O}_7$.",
    "difficulty": "Easy",
    "topic": "Oxidation States of 3d Metals",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-5-01",
    "subject": "chemistry",
    "chapterId": "chem-5",
    "question": "Predict the number of unpaired electrons and hybridisation geometry of the coordination ion $[\\text{Fe(CN)}_6]^{4-}$:",
    "options": [
      "$2$ (Octahedral ($d^2sp^3$))",
      "$4$ (Octahedral ($d^2sp^3$))",
      "$4$ (Square planar ($dsp^2$))",
      "$0$ (Octahedral ($d^2sp^3$))"
    ],
    "correctIndex": 3,
    "explanation": "Using valence bond theory & spectrochemical strength, $[\\text{Fe(CN)}_6]^{4-}$ adopts Octahedral ($d^2sp^3$) with $0$ unpaired electron(s).",
    "difficulty": "Moderate",
    "topic": "VBT & Crystal Field Theory",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-5-02",
    "subject": "chemistry",
    "chapterId": "chem-5",
    "question": "Which type of structural isomerism is exhibited by the pair $[\\text{Co(NH}_3)_5\\text{SO}_4]\\text{Br}$ and $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$?",
    "options": [
      "Coordination isomerism",
      "Hydrate isomerism",
      "Linkage isomerism",
      "Ionisation isomerism"
    ],
    "correctIndex": 3,
    "explanation": "This classic NCERT coordination pair illustrates ionisation isomerism.",
    "difficulty": "Easy",
    "topic": "Isomerism in Coordination Compounds",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-9-02",
    "subject": "chemistry",
    "chapterId": "chem-9",
    "question": "Which primary amine **CANNOT** be prepared by Gabriel phthalimide synthesis?",
    "options": [
      "Benzylamine ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$)",
      "Aniline (aromatic $1^\\circ$ amine)",
      "Methanamine",
      "Ethanamine"
    ],
    "correctIndex": 1,
    "explanation": "Aryl halides (such as chlorobenzene) do not undergo nucleophilic substitution easily with potassium phthalimide due to partial double-bond character of the C-X bond, so aromatic primary amines like aniline cannot be prepared this way.",
    "difficulty": "Easy",
    "topic": "Gabriel Phthalimide Synthesis",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-1-01",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "Two volatile liquids $A$ and $B$ form an ideal solution with $P_A^\\circ = 150\\text{ mmHg}$ and $P_B^\\circ = 160\\text{ mmHg}$ at $298\\text{ K}$. What is the total vapour pressure when mole fraction $x_A = 0.25$?",
    "options": [
      "$152.5\\text{ mmHg}$",
      "$310\\text{ mmHg}$",
      "$157.5\\text{ mmHg}$",
      "$155\\text{ mmHg}$"
    ],
    "correctIndex": 2,
    "explanation": "By Raoult's law, $P_{\\text{total}} = x_A P_A^\\circ + x_B P_B^\\circ = (0.25)(150) + (0.75)(160) = 157.5\\text{ mmHg}$.",
    "difficulty": "Easy",
    "topic": "Raoult's Law & Azeotropes",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-1-02",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the van't Hoff factor ($i$) for an aqueous solution of $\\text{CaCl}_2$ assuming $90\\%$ dissociation into ions?",
    "options": [
      "$2.7$",
      "$2.8$",
      "$3.7$",
      "$3$"
    ],
    "correctIndex": 1,
    "explanation": "For an electrolyte giving $n = 3$ ions, $i = 1 + (n - 1)\\alpha = 1 + (2)(0.9) = 2.8$.",
    "difficulty": "Moderate",
    "topic": "Colligative Properties & van’t Hoff Factor",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261222-CHEM-2-03",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "A galvanic cell reaction transfers $n = 3$ electrons and has standard cell potential $E^\\circ_{\\text{cell}} = +0.5\\text{ V}$. Taking $F = 96500\\text{ C/mol}$, $\\Delta_r G^\\circ$ is:",
    "options": [
      "$-289.5\\text{ kJ/mol}$",
      "$+144.75\\text{ kJ/mol}$",
      "$-144.75\\text{ kJ/mol}$",
      "$-48.25\\text{ kJ/mol}$"
    ],
    "correctIndex": 2,
    "explanation": "Using $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -(3)(96500)(0.5)\\text{ J/mol} = -144.75\\text{ kJ/mol}$.",
    "difficulty": "Moderate",
    "topic": "Nernst Equation & Cell EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-2-04",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "How many moles of metallic $Ag$ are deposited at the cathode when $4\\text{ F}$ of charge is passed through an aqueous solution containing $\\text{Ag}^+$ ions?",
    "options": [
      "$\\frac{1}{4}\\text{ mol}$",
      "$5\\text{ mol}$",
      "$4\\text{ mol}$ (1)",
      "$4\\text{ mol}$"
    ],
    "correctIndex": 3,
    "explanation": "Since $1\\text{ F}$ deposits $1\\text{ mol}$ of $Ag$, passing $4\\text{ F}$ deposits $\\frac{4}{1} = 4\\text{ mol}$.",
    "difficulty": "Easy",
    "topic": "Faraday Laws & Batteries",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-3-03",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A first-order reaction has a half-life of $20\\text{ min}$. How much time is required for $75\\%$ of the reactant to be consumed?",
    "options": [
      "$20\\text{ min}$",
      "$60\\text{ min}$",
      "$40\\text{ min}$",
      "$30\\text{ min}$"
    ],
    "correctIndex": 2,
    "explanation": "Consuming $75\\%$ leaves $\\left(\\frac{1}{2}\\right)^{2}$ of reactant, which takes $2 \\times t_{1/2} = 2 \\times 20 = 40\\text{ min}$.",
    "difficulty": "Easy",
    "topic": "Zero & First Order Half-life",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-4-02",
    "subject": "chemistry",
    "chapterId": "chem-4",
    "question": "What is the calculated spin-only magnetic moment of an aqueous $\\text{Fe}^{2+}$ ion?",
    "options": [
      "$1.73\\text{ BM}$",
      "$2.83\\text{ BM}$",
      "$4.90\\text{ BM}$",
      "$3.87\\text{ BM}$"
    ],
    "correctIndex": 2,
    "explanation": "$\\text{Fe}^{2+}$ has $n = 4$ unpaired $3d$ electrons, so $\\mu = \\sqrt{n(n+2)} = \\sqrt{24} \\approx 4.90\\text{ BM}$.",
    "difficulty": "Easy",
    "topic": "Oxidation States & Magnetic Moment",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-5-03",
    "subject": "chemistry",
    "chapterId": "chem-5",
    "question": "When $1\\text{ mol}$ of $[\\text{Co}(\\text{NH}_3)_4\\text{Cl}_2]\\text{Cl}$ is treated with excess aqueous $\\text{AgNO}_3$, how many moles of $\\text{AgCl}$ precipitate instantaneously?",
    "options": [
      "$0\\text{ mol}$",
      "$2\\text{ mol}$",
      "$1\\text{ mol}$",
      "$6\\text{ mol}$"
    ],
    "correctIndex": 2,
    "explanation": "Each formula unit has $1$ ionizable counter-ion $\\text{Cl}^-$ outside the coordination sphere, yielding $1 \\times 1 = 1\\text{ mol}$ of $\\text{AgCl}$.",
    "difficulty": "Moderate",
    "topic": "IUPAC Naming & Isomerism",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-1-03",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "Calculate the elevation in boiling point when $9\\text{ g}$ of glucose ($M = 180\\text{ g/mol}$) is dissolved in $100\\text{ g}$ of water ($K_b = 0.52\\text{ K}\\cdot\\text{kg/mol}$).",
    "options": [
      "$0.13\\text{ K}$",
      "$0.78\\text{ K}$",
      "$0.52\\text{ K}$",
      "$0.26\\text{ K}$"
    ],
    "correctIndex": 3,
    "explanation": "Molality $m = \\frac{9/180}{0.1} = 0.5\\text{ mol/kg}$. Hence $\\Delta T_b = K_b m = 0.52 \\times 0.5 = 0.26\\text{ K}$.",
    "difficulty": "Moderate",
    "topic": "Elevation of Boiling Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-1-04",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the osmotic pressure of a $0.1\\text{ M}$ aqueous urea solution at $300\\text{ K}$? ($R = 0.082\\text{ L}\\cdot\\text{atm/mol}\\cdot\\text{K}$)",
    "options": [
      "$2.46\\text{ atm}$",
      "$4.92\\text{ atm}$",
      "$1.23\\text{ atm}$",
      "$249.42\\text{ atm}$"
    ],
    "correctIndex": 0,
    "explanation": "Urea is a non-electrolyte ($i = 1$), so $\\Pi = CRT = 0.1 \\times 0.082 \\times 300 = 2.46\\text{ atm}$.",
    "difficulty": "Easy",
    "topic": "Osmotic Pressure",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-1-05",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "At $298\\text{ K}$, Henry's law constants ($K_H$) in water are: $\\text{He} = 144.97\\text{ kbar}$, $\\text{N2} = 76.48\\text{ kbar}$, and $\\text{O2} = 34.86\\text{ kbar}$. Which gas has the LOWEST solubility in water at identical partial pressure?",
    "options": [
      "All have equal solubility",
      "$\\text{He}$",
      "$\\text{O2}$",
      "$\\text{N2}$"
    ],
    "correctIndex": 1,
    "explanation": "According to Henry's law $p = K_H x$, gas solubility $x$ is inversely proportional to $K_H$. Hence $\\text{He}$ has the highest $K_H$ and lowest solubility.",
    "difficulty": "Easy",
    "topic": "Henry's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-2-05",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "Given limiting molar conductivities $\\Lambda_m^\\circ(\\text{HCl}) = 426$, $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) = 90$, and $\\Lambda_m^\\circ(\\text{NaCl}) = 125\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$. Find $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$:",
    "options": [
      "$371\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$391\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$641\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$461\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$"
    ],
    "correctIndex": 1,
    "explanation": "By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{HAc}) = \\Lambda_m^\\circ(\\text{HCl}) + \\Lambda_m^\\circ(\\text{NaAc}) - \\Lambda_m^\\circ(\\text{NaCl}) = 426 + 90 - 125 = 391\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$.",
    "difficulty": "Easy",
    "topic": "Kohlrausch's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-3-04",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "What is the SI-style concentration unit of the rate constant $k$ for a reaction of overall order $n = 1$?",
    "options": [
      "$\\text{L}\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}$",
      "$\\text{L}^2\\cdot\\text{mol}^{-2}\\cdot\\text{s}^{-1}$",
      "$\\text{s}^{-1}$",
      "$\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$"
    ],
    "correctIndex": 2,
    "explanation": "Using $\\text{mol}^{1-n}\\cdot\\text{L}^{n-1}\\cdot\\text{s}^{-1}$ for $n = 1$ directly gives $\\text{s}^{-1}$.",
    "difficulty": "Easy",
    "topic": "Order & Rate Constant Units",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-3-05",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A zero-order decomposition has initial reactant concentration $[R]_0 = 1\\text{ mol/L}$ and rate constant $k = 0.04\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$. What is its half-life $t_{1/2}$?",
    "options": [
      "$6.3\\text{ s}$",
      "$25\\text{ s}$",
      "$17.3\\text{ s}$",
      "$12.5\\text{ s}$"
    ],
    "correctIndex": 3,
    "explanation": "For a zero-order reaction, $t_{1/2} = \\frac{[R]_0}{2k} = \\frac{1}{2 \\times 0.04} = 12.5\\text{ s}$.",
    "difficulty": "Easy",
    "topic": "Zero-Order Kinetics",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-4-03",
    "subject": "chemistry",
    "chapterId": "chem-4",
    "question": "Due to lanthanoid contraction, which pair of Group 4 ($4d$ & $5d$) transition elements possesses nearly identical atomic and ionic radii?",
    "options": [
      "$\\text{La}$ and $\\text{Lu}$",
      "$\\text{Zr}$ and $\\text{Hf}$",
      "$\\text{Fe}$ and $\\text{Co}$",
      "$\\text{Ti}$ and $\\text{Zr}$"
    ],
    "correctIndex": 1,
    "explanation": "Poor shielding by $4f$ electrons causes lanthanoid contraction, making the atomic radii of Group 4 ($4d$ & $5d$) post-lanthanoid elements ($\\text{Zr}$ and $\\text{Hf}$) virtually equal.",
    "difficulty": "Easy",
    "topic": "Lanthanoid Contraction",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-1-06",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "Two volatile liquids $A$ and $B$ form an ideal solution with $P_A^\\circ = 120\\text{ mmHg}$ and $P_B^\\circ = 80\\text{ mmHg}$ at $298\\text{ K}$. What is the total vapour pressure when mole fraction $x_A = 0.4$?",
    "options": [
      "$96\\text{ mmHg}$",
      "$200\\text{ mmHg}$",
      "$100\\text{ mmHg}$",
      "$104\\text{ mmHg}$"
    ],
    "correctIndex": 0,
    "explanation": "By Raoult's law, $P_{\\text{total}} = x_A P_A^\\circ + x_B P_B^\\circ = (0.4)(120) + (0.6)(80) = 96\\text{ mmHg}$.",
    "difficulty": "Easy",
    "topic": "Raoult's Law & Azeotropes",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-1-07",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the van't Hoff factor ($i$) for an aqueous solution of $\\text{CaCl}_2$ assuming $75\\%$ dissociation into ions?",
    "options": [
      "$2.25$",
      "$3$",
      "$2.5$",
      "$3.25$"
    ],
    "correctIndex": 2,
    "explanation": "For an electrolyte giving $n = 3$ ions, $i = 1 + (n - 1)\\alpha = 1 + (2)(0.75) = 2.5$.",
    "difficulty": "Moderate",
    "topic": "Colligative Properties & van’t Hoff Factor",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261222-CHEM-2-06",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "A galvanic cell reaction transfers $n = 2$ electrons and has standard cell potential $E^\\circ_{\\text{cell}} = +1.5\\text{ V}$. Taking $F = 96500\\text{ C/mol}$, $\\Delta_r G^\\circ$ is:",
    "options": [
      "$-144.75\\text{ kJ/mol}$",
      "$-579\\text{ kJ/mol}$",
      "$+289.5\\text{ kJ/mol}$",
      "$-289.5\\text{ kJ/mol}$"
    ],
    "correctIndex": 3,
    "explanation": "Using $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -(2)(96500)(1.5)\\text{ J/mol} = -289.5\\text{ kJ/mol}$.",
    "difficulty": "Moderate",
    "topic": "Nernst Equation & Cell EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-2-07",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "How many moles of metallic $Ag$ are deposited at the cathode when $3\\text{ F}$ of charge is passed through an aqueous solution containing $\\text{Ag}^+$ ions?",
    "options": [
      "$3\\text{ mol}$",
      "$\\frac{1}{3}\\text{ mol}$",
      "$4\\text{ mol}$",
      "$3\\text{ mol}$ (1)"
    ],
    "correctIndex": 0,
    "explanation": "Since $1\\text{ F}$ deposits $1\\text{ mol}$ of $Ag$, passing $3\\text{ F}$ deposits $\\frac{3}{1} = 3\\text{ mol}$.",
    "difficulty": "Easy",
    "topic": "Faraday Laws & Batteries",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-3-06",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A first-order reaction has a half-life of $30\\text{ min}$. How much time is required for $75\\%$ of the reactant to be consumed?",
    "options": [
      "$45\\text{ min}$",
      "$90\\text{ min}$",
      "$30\\text{ min}$",
      "$60\\text{ min}$"
    ],
    "correctIndex": 3,
    "explanation": "Consuming $75\\%$ leaves $\\left(\\frac{1}{2}\\right)^{2}$ of reactant, which takes $2 \\times t_{1/2} = 2 \\times 30 = 60\\text{ min}$.",
    "difficulty": "Easy",
    "topic": "Zero & First Order Half-life",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-4-04",
    "subject": "chemistry",
    "chapterId": "chem-4",
    "question": "What is the calculated spin-only magnetic moment of an aqueous $\\text{Co}^{2+}$ ion?",
    "options": [
      "$1.73\\text{ BM}$",
      "$4.90\\text{ BM}$",
      "$3.87\\text{ BM}$",
      "$2.83\\text{ BM}$"
    ],
    "correctIndex": 2,
    "explanation": "$\\text{Co}^{2+}$ has $n = 3$ unpaired $3d$ electrons, so $\\mu = \\sqrt{n(n+2)} = \\sqrt{15} \\approx 3.87\\text{ BM}$.",
    "difficulty": "Easy",
    "topic": "Oxidation States & Magnetic Moment",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-5-04",
    "subject": "chemistry",
    "chapterId": "chem-5",
    "question": "When $2\\text{ mol}$ of $[\\text{Co}(\\text{NH}_3)_5\\text{Cl}]\\text{Cl}_2$ is treated with excess aqueous $\\text{AgNO}_3$, how many moles of $\\text{AgCl}$ precipitate instantaneously?",
    "options": [
      "$12\\text{ mol}$",
      "$4\\text{ mol}$",
      "$6\\text{ mol}$",
      "$3\\text{ mol}$"
    ],
    "correctIndex": 1,
    "explanation": "Each formula unit has $2$ ionizable counter-ion $\\text{Cl}^-$ outside the coordination sphere, yielding $2 \\times 2 = 4\\text{ mol}$ of $\\text{AgCl}$.",
    "difficulty": "Moderate",
    "topic": "IUPAC Naming & Isomerism",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-1-08",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the mole fraction of a solute when $2\\text{ mol}$ of it is dissolved in $360\\text{ g}$ of pure water (molar mass $18\\text{ g/mol}$)?",
    "options": [
      "$0.1$",
      "$0.091$",
      "$0.909$",
      "$0.182$"
    ],
    "correctIndex": 1,
    "explanation": "Moles of water $= \\frac{360}{18} = 20\\text{ mol}$. Mole fraction $x_{\\text{solute}} = \\frac{2}{2 + 20} = 0.091$.",
    "difficulty": "Easy",
    "topic": "Concentration Terms",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-1-09",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "Calculate the elevation in boiling point when $9\\text{ g}$ of glucose ($M = 180\\text{ g/mol}$) is dissolved in $200\\text{ g}$ of water ($K_b = 0.52\\text{ K}\\cdot\\text{kg/mol}$).",
    "options": [
      "$0.26\\text{ K}$",
      "$0.13\\text{ K}$",
      "$0.065\\text{ K}$",
      "$0.65\\text{ K}$"
    ],
    "correctIndex": 1,
    "explanation": "Molality $m = \\frac{9/180}{0.2} = 0.25\\text{ mol/kg}$. Hence $\\Delta T_b = K_b m = 0.52 \\times 0.25 = 0.13\\text{ K}$.",
    "difficulty": "Moderate",
    "topic": "Elevation of Boiling Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-1-10",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "At $298\\text{ K}$, Henry's law constants ($K_H$) in water are: $\\text{H2} = 69.16\\text{ kbar}$, $\\text{CH4} = 0.41\\text{ kbar}$, and $\\text{CO2} = 1.67\\text{ kbar}$. Which gas has the HIGHEST solubility in water at identical partial pressure?",
    "options": [
      "$\\text{CO2}$",
      "$\\text{CH4}$",
      "All have equal solubility",
      "$\\text{H2}$"
    ],
    "correctIndex": 1,
    "explanation": "According to Henry's law $p = K_H x$, gas solubility $x$ is inversely proportional to $K_H$. Hence $\\text{CH4}$ has the lowest $K_H$ and highest solubility.",
    "difficulty": "Easy",
    "topic": "Henry's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-2-08",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "The conductivity of a $0.4\\text{ M}$ KCl solution at $298\\text{ K}$ is $0.048\\text{ S}\\cdot\\text{cm}^{-1}$. Its molar conductivity $\\Lambda_m$ is:",
    "options": [
      "$120\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$1200\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$12\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$19\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$"
    ],
    "correctIndex": 0,
    "explanation": "$\\Lambda_m = \\frac{\\kappa \\times 1000}{M} = \\frac{0.048 \\times 1000}{0.4} = 120\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$.",
    "difficulty": "Easy",
    "topic": "Molar Conductivity",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-2-09",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "Given limiting molar conductivities $\\Lambda_m^\\circ(\\text{HCl}) = 426$, $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) = 91$, and $\\Lambda_m^\\circ(\\text{NaCl}) = 126\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$. Find $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$:",
    "options": [
      "$643\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$461\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$391\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$",
      "$371\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$"
    ],
    "correctIndex": 2,
    "explanation": "By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{HAc}) = \\Lambda_m^\\circ(\\text{HCl}) + \\Lambda_m^\\circ(\\text{NaAc}) - \\Lambda_m^\\circ(\\text{NaCl}) = 426 + 91 - 126 = 391\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$.",
    "difficulty": "Easy",
    "topic": "Kohlrausch's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-3-07",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A zero-order decomposition has initial reactant concentration $[R]_0 = 0.4\\text{ mol/L}$ and rate constant $k = 0.05\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$. What is its half-life $t_{1/2}$?",
    "options": [
      "$2\\text{ s}$",
      "$13.9\\text{ s}$",
      "$8\\text{ s}$",
      "$4\\text{ s}$"
    ],
    "correctIndex": 3,
    "explanation": "For a zero-order reaction, $t_{1/2} = \\frac{[R]_0}{2k} = \\frac{0.4}{2 \\times 0.05} = 4\\text{ s}$.",
    "difficulty": "Easy",
    "topic": "Zero-Order Kinetics",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-3-08",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "For an elementary reaction with activation energy $E_a = 83.14\\text{ kJ/mol}$, what is the slope of the linear plot of $\\ln k$ versus $1/T$? ($R = 8.314\\text{ J/mol}\\cdot\\text{K}$)",
    "options": [
      "$-4342\\text{ K}$",
      "$-10000\\text{ K}$",
      "$+10000\\text{ K}$",
      "$-83\\text{ K}$"
    ],
    "correctIndex": 1,
    "explanation": "From Arrhenius equation $\\ln k = \\ln A - \\frac{E_a}{R}\\left(\\frac{1}{T}\\right)$, the slope is $-\\frac{E_a}{R} = -\\frac{83140}{8.314} = -10000\\text{ K}$.",
    "difficulty": "Moderate",
    "topic": "Arrhenius Equation",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261222-CHEM-6-01",
    "subject": "chemistry",
    "chapterId": "chem-6",
    "question": "Which reagent/transformation specifically defines the **Swarts reaction** in NCERT organic chemistry?",
    "options": [
      "Metallic $\\text{Na}$ in dry ether",
      "$\\text{NaI}$ in dry acetone",
      "Alcoholic $\\text{KOH}$",
      "$\\text{AgF}$ or $\\text{Hg}_2\\text{F}_2$ (preparing alkyl fluorides)"
    ],
    "correctIndex": 3,
    "explanation": "The Swarts reaction specifically employs $\\text{AgF}$ or $\\text{Hg}_2\\text{F}_2$ (preparing alkyl fluorides).",
    "difficulty": "Easy",
    "topic": "Named Halide Syntheses",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-7-01",
    "subject": "chemistry",
    "chapterId": "chem-7",
    "question": "Which alcohol reacts **fastest** with Lucas reagent (conc. $\\text{HCl} + \\text{anhydrous ZnCl}_2$) at room temperature?",
    "options": [
      "Propan-$1$-ol ($1^\\circ$)",
      "$2$-Methylpropan-$2$-ol ($3^\\circ$)",
      "Butan-$1$-ol ($1^\\circ$)",
      "Butan-$2$-ol ($2^\\circ$)"
    ],
    "correctIndex": 1,
    "explanation": "Tertiary alcohols form stable $3^\\circ$ carbocations instantly, giving immediate turbidity with Lucas reagent.",
    "difficulty": "Easy",
    "topic": "Acidity & Lucas Test",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-1-11",
    "subject": "chemistry",
    "chapterId": "chem-1",
    "question": "What is the van't Hoff factor ($i$) for an aqueous solution of $\\text{NaCl}$ assuming $90\\%$ dissociation into ions?",
    "options": [
      "$1.9$",
      "$2$",
      "$2.8$",
      "$1.8$"
    ],
    "correctIndex": 0,
    "explanation": "For an electrolyte giving $n = 2$ ions, $i = 1 + (n - 1)\\alpha = 1 + (1)(0.9) = 1.9$.",
    "difficulty": "Moderate",
    "topic": "Colligative Properties & van’t Hoff Factor",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261222-CHEM-2-10",
    "subject": "chemistry",
    "chapterId": "chem-2",
    "question": "A galvanic cell reaction transfers $n = 2$ electrons and has standard cell potential $E^\\circ_{\\text{cell}} = +2\\text{ V}$. Taking $F = 96500\\text{ C/mol}$, $\\Delta_r G^\\circ$ is:",
    "options": [
      "$-193\\text{ kJ/mol}$",
      "$-386\\text{ kJ/mol}$",
      "$+386\\text{ kJ/mol}$",
      "$-772\\text{ kJ/mol}$"
    ],
    "correctIndex": 1,
    "explanation": "Using $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}} = -(2)(96500)(2)\\text{ J/mol} = -386\\text{ kJ/mol}$.",
    "difficulty": "Moderate",
    "topic": "Nernst Equation & Cell EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-3-09",
    "subject": "chemistry",
    "chapterId": "chem-3",
    "question": "A first-order reaction has a half-life of $30\\text{ min}$. How much time is required for $93.75\\%$ of the reactant to be consumed?",
    "options": [
      "$120\\text{ min}$",
      "$150\\text{ min}$",
      "$56\\text{ min}$",
      "$30\\text{ min}$"
    ],
    "correctIndex": 0,
    "explanation": "Consuming $93.75\\%$ leaves $\\left(\\frac{1}{2}\\right)^{4}$ of reactant, which takes $4 \\times t_{1/2} = 4 \\times 30 = 120\\text{ min}$.",
    "difficulty": "Easy",
    "topic": "Zero & First Order Half-life",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-CHEM-4-05",
    "subject": "chemistry",
    "chapterId": "chem-4",
    "question": "What is the calculated spin-only magnetic moment of an aqueous $\\text{V}^{3+}$ ion?",
    "options": [
      "$4.90\\text{ BM}$",
      "$2.83\\text{ BM}$",
      "$3.87\\text{ BM}$",
      "$1.73\\text{ BM}$"
    ],
    "correctIndex": 1,
    "explanation": "$\\text{V}^{3+}$ has $n = 2$ unpaired $3d$ electrons, so $\\mu = \\sqrt{n(n+2)} = \\sqrt{8} \\approx 2.83\\text{ BM}$.",
    "difficulty": "Easy",
    "topic": "Oxidation States & Magnetic Moment",
    "source": "GUJCET PYQ Pattern"
  }
];
