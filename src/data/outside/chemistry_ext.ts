import { Question } from '../../types/exam';

export const OUTSIDE_CHEMISTRY_EXT: Question[] = [
  // ============================================================================
  // CHAPTER 1: SOLUTIONS (chem-1)
  // ============================================================================
  {
    id: "OUT-CHEM-01-07",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A sample of $1\\text{ kg}$ of sea water contains $5.8 \\times 10^{-3}\\text{ g}$ of dissolved oxygen ($\\text{O}_2$). What is the concentration of dissolved oxygen in parts per million (ppm)?",
    options: ["$0.58\\text{ ppm}$", "$5.8\\text{ ppm}$", "$58\\text{ ppm}$", "$5.8 \\times 10^{-3}\\text{ ppm}$"],
    correctIndex: 1,
    explanation:
      "Concentration in ppm $= \\frac{\\text{Mass of solute}}{\\text{Mass of solution}} \\times 10^6 = \\frac{5.8 \\times 10^{-3}\\text{ g}}{1000\\text{ g}} \\times 10^6 = 5.8\\text{ ppm}$.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-01-08",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Which of the following binary liquid mixtures forms a minimum boiling azeotrope (exhibits large positive deviation from Raoult's law)?",
    options: [
      "Ethanol ($\\approx 95\\%$ by volume) and water",
      "Nitric acid ($68\\%$ by mass) and water",
      "Hydrochloric acid ($20.2\\%$ by mass) and water",
      "Chloroform and acetone",
    ],
    correctIndex: 0,
    explanation:
      "Ethanol and water show a large positive deviation from Raoult's law because mixing disrupts intermolecular hydrogen bonding, forming a minimum boiling azeotrope at roughly $95\\%$ ethanol by volume ($351.15\\text{ K}$). The other three pairs show negative deviation (maximum boiling azeotropes).",
    difficulty: "Easy",
    topic: "Raoult's Law & Azeotropes",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-01-09",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Why are aquatic species generally more comfortable in cold water than in warm water?",
    options: [
      "The Henry's law constant $K_H$ for $\\text{O}_2$ increases as temperature decreases",
      "Water undergoes greater self-ionization at lower temperatures",
      "The Henry's law constant $K_H$ for $\\text{O}_2$ decreases as temperature decreases, increasing $\\text{O}_2$ solubility",
      "The osmotic pressure of cold water matches intracellular fluid exactly",
    ],
    correctIndex: 2,
    explanation:
      "Dissolution of gases in liquids is exothermic, so the Henry's law constant ($K_H$) decreases with a decrease in temperature. Since solubility $x = p / K_H$, more dissolved $\\text{O}_2$ is available to aquatic life in cold water.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-01-10",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Concentrated nitric acid used in laboratory work is $63\\%$ $\\text{HNO}_3$ by mass in aqueous solution. If the density of this acid sample is $1.50\\text{ g mL}^{-1}$ (molar mass of $\\text{HNO}_3 = 63\\text{ g mol}^{-1}$), what is its molarity?",
    options: ["$10.0\\text{ M}$", "$12.5\\text{ M}$", "$9.45\\text{ M}$", "$15.0\\text{ M}$"],
    correctIndex: 3,
    explanation:
      "In $100\\text{ g}$ of solution, mass of $\\text{HNO}_3 = 63\\text{ g}$, so moles $= \\frac{63}{63} = 1.0\\text{ mol}$. Volume of $100\\text{ g}$ solution $= \\frac{100\\text{ g}}{1.50\\text{ g mL}^{-1}} = \\frac{100}{1500}\\text{ L} = \\frac{1}{15}\\text{ L}$. Thus, molarity $M = \\frac{1.0}{1/15} = 15.0\\text{ M}$.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-01-11",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "An aqueous solution containing $1.5\\text{ g}$ of a non-volatile polymer in $250\\text{ mL}$ of solution exerts an osmotic pressure of $0.0246\\text{ atm}$ at $300\\text{ K}$. Taking $R = 0.082\\text{ L atm K}^{-1}\\text{ mol}^{-1}$, calculate the molar mass of the polymer.",
    options: [
      "$4500\\text{ g mol}^{-1}$",
      "$6000\\text{ g mol}^{-1}$",
      "$3000\\text{ g mol}^{-1}$",
      "$1500\\text{ g mol}^{-1}$",
    ],
    correctIndex: 1,
    explanation:
      "Using $\\Pi = \\frac{wRT}{MV}$, we get $M = \\frac{wRT}{\\Pi V} = \\frac{1.5 \\times 0.082 \\times 300}{0.0246 \\times 0.25} = \\frac{1.5 \\times 24.6}{0.0246 \\times 0.25} = \\frac{1500}{0.25} = 6000\\text{ g mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-01-12",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "When an external pressure greater than the osmotic pressure ($\\Pi$) is applied to sea water separated from pure water by a cellulose acetate semipermeable membrane, pure water flows out of the sea water. This process is called:",
    options: ["Reverse osmosis", "Abnormal molar mass effect", "Azeotropic distillation", "Isotonic equilibration"],
    correctIndex: 0,
    explanation:
      "When external pressure $P > \\Pi$ is applied on the solution side, the direction of osmosis is reversed so that pure solvent flows from the concentrated solution into the pure solvent compartment; this is reverse osmosis, used in desalination.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-01-13",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "The vapour pressure of pure benzene at a certain temperature is $0.850\\text{ bar}$. A non-volatile, non-electrolyte solid weighing $0.5\\text{ g}$ is added to $39.0\\text{ g}$ of benzene (molar mass $= 78\\text{ g mol}^{-1}$). The vapour pressure of the solution then becomes $0.845\\text{ bar}$. What is the molar mass of the solid?",
    options: [
      "$85\\text{ g mol}^{-1}$",
      "$128\\text{ g mol}^{-1}$",
      "$170\\text{ g mol}^{-1}$",
      "$340\\text{ g mol}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "For a dilute solution, $\\frac{p_1^\\circ - p_1}{p_1^\\circ} = \\frac{n_2}{n_1} = \\frac{w_2 / M_2}{w_1 / M_1}$. Substituting values: $\\frac{0.850 - 0.845}{0.850} = \\frac{0.5 / M_2}{39.0 / 78} \\implies \\frac{0.005}{0.850} = \\frac{0.5 / M_2}{0.5} \\implies \\frac{1}{170} = \\frac{1}{M_2} \\implies M_2 = 170\\text{ g mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Raoult's Law & Azeotropes",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-01-14",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the molarity of chloride ions ($\\text{Cl}^-$) in a solution prepared by mixing $100\\text{ mL}$ of $0.2\\text{ M}$ $\\text{NaCl}$ and $100\\text{ mL}$ of $0.3\\text{ M}$ $\\text{CaCl}_2$? (Assume complete dissociation and additive volumes)",
    options: ["$0.25\\text{ M}$", "$0.30\\text{ M}$", "$0.50\\text{ M}$", "$0.40\\text{ M}$"],
    correctIndex: 3,
    explanation:
      "Millimoles of $\\text{Cl}^-$ from $\\text{NaCl} = 100 \\times 0.2 \\times 1 = 20\\text{ mmol}$. Millimoles of $\\text{Cl}^-$ from $\\text{CaCl}_2 = 100 \\times 0.3 \\times 2 = 60\\text{ mmol}$. Total $\\text{Cl}^- = 80\\text{ mmol}$ in total volume $200\\text{ mL}$, so $[\\text{Cl}^-] = \\frac{80}{200} = 0.40\\text{ M}$.",
    difficulty: "Tricky",
    topic: "Molarity, Molality & Henry Law",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-01-15",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "An aqueous solution containing $62\\text{ g}$ of ethylene glycol ($\\text{C}_2\\text{H}_6\\text{O}_2$, molar mass $= 62\\text{ g mol}^{-1}$) in $250\\text{ g}$ of water is cooled to $-9.3^\\circ\\text{C}$. Given $K_f$ for water $= 1.86\\text{ K kg mol}^{-1}$, what mass of water separates out as ice?",
    options: ["$50\\text{ g}$", "$100\\text{ g}$", "$150\\text{ g}$", "$200\\text{ g}$"],
    correctIndex: 0,
    explanation:
      "Moles of ethylene glycol $= \\frac{62}{62} = 1\\text{ mol}$. At $-9.3^\\circ\\text{C}$, $\\Delta T_f = 9.3\\text{ K}$. Using $\\Delta T_f = K_f \\cdot \\frac{n}{W_{\\text{water}}}$, the mass of unfrozen liquid water is $W_{\\text{water}} = \\frac{1.86 \\times 1}{9.3} = 0.20\\text{ kg} = 200\\text{ g}$. Hence, ice separated $= 250 - 200 = 50\\text{ g}$.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-01-16",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "Two volatile liquids $A$ and $B$ form an ideal solution with pure vapour pressures $p_A^\\circ = 400\\text{ mm Hg}$ and $p_B^\\circ = 100\\text{ mm Hg}$ at a fixed temperature. If the mole fraction of $A$ in the vapour phase in equilibrium with the solution is $0.80$, what is the mole fraction of $A$ in the liquid phase ($x_A$)?",
    options: ["$0.20$", "$0.50$", "$0.60$", "$0.80$"],
    correctIndex: 1,
    explanation:
      "Using Dalton's and Raoult's laws, $y_A = \\frac{x_A p_A^\\circ}{x_A p_A^\\circ + (1 - x_A) p_B^\\circ}$. Substituting values: $0.80 = \\frac{400 x_A}{400 x_A + 100(1 - x_A)} = \\frac{400 x_A}{100 + 300 x_A}$. Cross-multiplying gives $80 + 240 x_A = 400 x_A \\implies 160 x_A = 80 \\implies x_A = 0.50$.",
    difficulty: "Tricky",
    topic: "Raoult's Law & Azeotropes",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 2: ELECTROCHEMISTRY (chem-2)
  // ============================================================================
  {
    id: "OUT-CHEM-02-07",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "In a Daniell cell represented as $\\text{Zn(s)} \\mid \\text{Zn}^{2+}\\text{(aq)} \\parallel \\text{Cu}^{2+}\\text{(aq)} \\mid \\text{Cu(s)}$, what is the essential role of the salt bridge?",
    options: [
      "It supplies electrons directly to the copper cathode",
      "It acts as a catalyst to lower the activation energy of the redox reaction",
      "It completes the inner electrical circuit and maintains electrical neutrality in both half-cells",
      "It increases the standard reduction potential of the $\\text{Zn}^{2+}/\\text{Zn}$ electrode",
    ],
    correctIndex: 2,
    explanation:
      "A salt bridge (containing an inert electrolyte such as $\\text{KCl}$ or $\\text{KNO}_3$ in agar-agar) allows ions to migrate between half-cells without mixing the solutions, completing the internal circuit and preventing charge accumulation.",
    difficulty: "Easy",
    topic: "Nernst Equation & Cell EMF",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-02-08",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "During the electrochemical corrosion (rusting) of iron in moist air, which reaction takes place at the cathodic region of the metal surface?",
    options: [
      "$\\text{Fe(s)} \\rightarrow \\text{Fe}^{2+}\\text{(aq)} + 2e^-$",
      "$2\\text{H}_2\\text{O(l)} \\rightarrow \\text{O}_2\\text{(g)} + 4\\text{H}^+\\text{(aq)} + 4e^-$",
      "$\\text{Fe}^{2+}\\text{(aq)} + 2\\text{OH}^-\\text{(aq)} \\rightarrow \\text{Fe(OH)}_2\\text{(s)}$",
      "$\\text{O}_2\\text{(g)} + 4\\text{H}^+\\text{(aq)} + 4e^- \\rightarrow 2\\text{H}_2\\text{O(l)}$",
    ],
    correctIndex: 3,
    explanation:
      "At the anodic spot, iron is oxidized: $\\text{Fe(s)} \\rightarrow \\text{Fe}^{2+}\\text{(aq)} + 2e^-$. Electrons travel through the metal to the cathodic spot where atmospheric oxygen is reduced in the presence of $\\text{H}^+$ ions: $\\text{O}_2\\text{(g)} + 4\\text{H}^+\\text{(aq)} + 4e^- \\rightarrow 2\\text{H}_2\\text{O(l)}$.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-02-09",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Why does a mercury cell (used in watches and hearing aids) maintain a nearly constant cell potential of $1.35\\text{ V}$ throughout its working life?",
    options: [
      "The overall cell reaction involves no ions in solution whose concentration changes during use",
      "Mercury metal acts as an inexhaustible oxidizing agent",
      "The cell operates at a constant high temperature of $373\\text{ K}$",
      "Its electrolyte $\\text{KOH}$ is continuously regenerated at the anode",
    ],
    correctIndex: 0,
    explanation:
      "The overall reaction in a mercury cell is $\\text{Zn(Hg)} + \\text{HgO(s)} \\rightarrow \\text{ZnO(s)} + \\text{Hg(l)}$. Because no dissolved ion appears in the net cell reaction ($Q$ remains constant), the EMF does not drop with time.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-02-10",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "How many coulombs of electric charge are required for the complete reduction of $1\\text{ mol}$ of dichromate ions ($\\text{Cr}_2\\text{O}_7^{2-}$) to $\\text{Cr}^{3+}$ ions in acidic medium? (Given $1\\text{ F} = 96500\\text{ C mol}^{-1}$)",
    options: [
      "$2.895 \\times 10^5\\text{ C}$",
      "$5.79 \\times 10^5\\text{ C}$",
      "$4.825 \\times 10^5\\text{ C}$",
      "$9.65 \\times 10^4\\text{ C}$",
    ],
    correctIndex: 1,
    explanation:
      "The balanced half-reaction is $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\rightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}$. Thus, $1\\text{ mol}$ of $\\text{Cr}_2\\text{O}_7^{2-}$ requires $6\\text{ mol}$ of electrons ($6\\text{ F}$). Charge $= 6 \\times 96500 = 579000\\text{ C} = 5.79 \\times 10^5\\text{ C}$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-02-11",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "When a dilute aqueous solution of sulphuric acid ($\\text{H}_2\\text{SO}_4$) is electrolysed using inert platinum electrodes, what are the products obtained at the cathode and anode respectively?",
    options: [
      "$\\text{SO}_2\\text{(g)}$ at cathode and $\\text{O}_2\\text{(g)}$ at anode",
      "$\\text{H}_2\\text{(g)}$ at cathode and $\\text{S}_2\\text{O}_8^{2-}$ at anode",
      "$\\text{H}_2\\text{(g)}$ at cathode and $\\text{O}_2\\text{(g)}$ at anode",
      "$\\text{O}_2\\text{(g)}$ at cathode and $\\text{H}_2\\text{(g)}$ at anode",
    ],
    correctIndex: 2,
    explanation:
      "For dilute $\\text{H}_2\\text{SO}_4$, $\\text{H}^+$ ions are reduced at the cathode to $\\text{H}_2\\text{(g)}$, while water is preferentially oxidized at the anode to $\\text{O}_2\\text{(g)}$ ($2\\text{H}_2\\text{O} \\rightarrow \\text{O}_2 + 4\\text{H}^+ + 4e^-$). (Peroxodisulphate $\\text{S}_2\\text{O}_8^{2-}$ forms only at high concentrations of $\\text{H}_2\\text{SO}_4$).",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-02-12",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Calculate the EMF of the cell $\\text{Mg(s)} \\mid \\text{Mg}^{2+}(0.001\\text{ M}) \\parallel \\text{Cu}^{2+}(0.0001\\text{ M}) \\mid \\text{Cu(s)}$ at $298\\text{ K}$, given $E^\\circ_{\\text{cell}} = 2.71\\text{ V}$ and $\\frac{2.303RT}{F} = 0.059\\text{ V}$.",
    options: ["$2.74\\text{ V}$", "$2.65\\text{ V}$", "$2.71\\text{ V}$", "$2.68\\text{ V}$"],
    correctIndex: 3,
    explanation:
      "For $\\text{Mg(s)} + \\text{Cu}^{2+}\\text{(aq)} \\rightarrow \\text{Mg}^{2+}\\text{(aq)} + \\text{Cu(s)}$, $n = 2$ and $Q = \\frac{[\\text{Mg}^{2+}]}{[\\text{Cu}^{2+}]} = \\frac{10^{-3}}{10^{-4}} = 10$. By the Nernst equation, $E_{\\text{cell}} = 2.71 - \\frac{0.059}{2}\\log_{10}(10) = 2.71 - 0.0295 = 2.6805\\text{ V} \\approx 2.68\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-02-13",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "The conductivity ($\\kappa$) of a $0.20\\text{ M}$ aqueous solution of $\\text{KCl}$ at $298\\text{ K}$ is $0.0248\\text{ S cm}^{-1}$. What is its molar conductivity ($\\Lambda_m$)?",
    options: [
      "$124\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$248\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$62\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$12.4\\text{ S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 0,
    explanation:
      "Molar conductivity is given by $\\Lambda_m = \\frac{\\kappa \\times 1000}{M} = \\frac{0.0248 \\times 1000}{0.20} = \\frac{24.8}{0.20} = 124\\text{ S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-02-14",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given the standard reduction potentials $E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\text{ V}$ and $E^\\circ_{\\text{Fe}^{3+}/\\text{Fe}} = -0.04\\text{ V}$, calculate the standard reduction potential $E^\\circ_{\\text{Fe}^{3+}/\\text{Fe}^{2+}}$.",
    options: ["$+0.40\\text{ V}$", "$+0.76\\text{ V}$", "$-0.48\\text{ V}$", "$+0.38\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "Electrode potentials are intensive properties and cannot be added/subtracted directly; use $\\Delta G^\\circ = -nFE^\\circ$. For $\\text{Fe}^{3+} + 3e^- \\rightarrow \\text{Fe}$, $\\Delta G_1^\\circ = -3F(-0.04) = +0.12F$. For $\\text{Fe}^{2+} + 2e^- \\rightarrow \\text{Fe}$, $\\Delta G_2^\\circ = -2F(-0.44) = +0.88F$. Subtracting gives $\\text{Fe}^{3+} + e^- \\rightarrow \\text{Fe}^{2+}$ with $\\Delta G_3^\\circ = 0.12F - 0.88F = -0.76F$. Thus, $E^\\circ_{\\text{Fe}^{3+}/\\text{Fe}^{2+}} = -\\Delta G_3^\\circ / (1\\cdot F) = +0.76\\text{ V}$.",
    difficulty: "Tricky",
    topic: "Nernst Equation & Cell EMF",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-02-15",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "A conductivity cell filled with $0.1\\text{ mol L}^{-1}$ $\\text{KCl}$ solution (having conductivity $\\kappa = 1.29 \\times 10^{-2}\\text{ S cm}^{-1}$) shows a resistance of $100\\ \\Omega$. When the same cell is filled with $0.02\\text{ mol L}^{-1}$ $\\text{KCl}$ solution, its resistance is $500\\ \\Omega$. What is the molar conductivity of the $0.02\\text{ mol L}^{-1}$ $\\text{KCl}$ solution?",
    options: [
      "$258\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$64.5\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$129\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$1.29\\text{ S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 2,
    explanation:
      "First, cell constant $G^* = \\kappa_1 \\cdot R_1 = (1.29 \\times 10^{-2}\\text{ S cm}^{-1}) \\times 100\\ \\Omega = 1.29\\text{ cm}^{-1}$. For the $0.02\\text{ M}$ solution, $\\kappa_2 = \\frac{G^*}{R_2} = \\frac{1.29}{500} = 2.58 \\times 10^{-3}\\text{ S cm}^{-1}$. Hence, $\\Lambda_m = \\frac{\\kappa_2 \\times 1000}{M} = \\frac{2.58 \\times 10^{-3} \\times 1000}{0.02} = 129\\text{ S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Tricky",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-02-16",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "A steady current of $9.65\\text{ A}$ is passed through $500\\text{ mL}$ of $1.0\\text{ M}$ aqueous $\\text{CuSO}_4$ solution using inert platinum electrodes for $500\\text{ s}$ (assume $100\\%$ current efficiency and constant solution volume). What is the $\\text{pH}$ of the resulting solution at $298\\text{ K}$?",
    options: ["$2.0$", "$0.7$", "$1.3$", "$1.0$"],
    correctIndex: 3,
    explanation:
      "Moles of electrons passed $= \\frac{I \\cdot t}{F} = \\frac{9.65 \\times 500}{96500} = 0.05\\text{ mol}$. Since $0.50\\text{ mol}$ of $\\text{Cu}^{2+}$ is initially present, $\\text{Cu}^{2+}$ is in excess and deposits at the cathode while water is oxidized at the anode: $2\\text{H}_2\\text{O} \\rightarrow \\text{O}_2 + 4\\text{H}^+ + 4e^-$. Thus, $0.05\\text{ mol}$ of $\\text{H}^+$ is generated in $0.50\\text{ L}$, giving $[\\text{H}^+] = \\frac{0.05}{0.50} = 0.10\\text{ M}$ and $\\text{pH} = -\\log_{10}(0.10) = 1.0$.",
    difficulty: "Tricky",
    topic: "Faraday Laws & Batteries",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 3: CHEMICAL KINETICS (chem-3)
  // ============================================================================
  {
    id: "OUT-CHEM-03-07",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A reaction has the experimental rate law $\\text{Rate} = k[A]^{1/2}[B]^{3/2}$. What are the overall order of the reaction and the unit of the rate constant $k$ (with concentration in $\\text{mol L}^{-1}$ and time in $\\text{s}$)?",
    options: [
      "Order $= 2$, unit $= \\text{L mol}^{-1}\\text{ s}^{-1}$",
      "Order $= 1$, unit $= \\text{s}^{-1}$",
      "Order $= 3/2$, unit $= \\text{mol}^{-1/2}\\text{ L}^{1/2}\\text{ s}^{-1}$",
      "Order $= 2$, unit $= \\text{mol L}^{-1}\\text{ s}^{-1}$",
    ],
    correctIndex: 0,
    explanation:
      "Overall order $n = \\frac{1}{2} + \\frac{3}{2} = 2$. For an $n$-th order reaction, the unit of $k$ is $(\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1}$. Substituting $n = 2$ gives $\\text{mol}^{-1}\\text{ L s}^{-1} = \\text{L mol}^{-1}\\text{ s}^{-1}$.",
    difficulty: "Easy",
    topic: "Order & Molecularity",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-03-08",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a zero-order reaction $\\text{R} \\rightarrow \\text{P}$, a straight line with a negative slope equal to $-k$ is obtained when:",
    options: [
      "$\\ln[\\text{R}]$ is plotted against time $t$",
      "$[\\text{R}]$ is plotted against time $t$",
      "$1/[\\text{R}]$ is plotted against time $t$",
      "Reaction rate is plotted against $[\\text{R}]$",
    ],
    correctIndex: 1,
    explanation:
      "The integrated rate equation for a zero-order reaction is $[\\text{R}] = -kt + [\\text{R}]_0$. Comparing this with $y = mx + c$, plotting $[\\text{R}]$ versus $t$ yields a straight line with slope $-k$ and y-intercept $[\\text{R}]_0$.",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-03-09",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "In the collision theory rate expression $\\text{Rate} = P Z_{AB} e^{-E_a / RT}$, what physical factor does the parameter $P$ (probability or steric factor) account for?",
    options: [
      "Increase in collision frequency with rise in temperature",
      "Lowering of threshold energy due to addition of a catalyst",
      "Proper spatial orientation of colliding reactant molecules at the instant of collision",
      "Fraction of molecules possessing kinetic energy equal to or greater than $E_a$",
    ],
    correctIndex: 2,
    explanation:
      "Even when colliding molecules have kinetic energy $\\ge E_a$, reaction occurs only if they collide in a proper spatial orientation to allow bond breaking and bond formation. The steric factor $P$ accounts for this orientation requirement.",
    difficulty: "Easy",
    topic: "Arrhenius Equation",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-03-10",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the reaction $2A + B \\rightarrow C$, doubling the concentration of $A$ while keeping $[B]$ constant increases the initial rate by a factor of $4$. Doubling both $[A]$ and $[B]$ simultaneously increases the initial rate by a factor of $8$. What is the rate law for this reaction?",
    options: [
      "$\\text{Rate} = k[A][B]^2$",
      "$\\text{Rate} = k[A]^2[B]^2$",
      "$\\text{Rate} = k[A][B]$",
      "$\\text{Rate} = k[A]^2[B]$",
    ],
    correctIndex: 3,
    explanation:
      "Let $\\text{Rate} = k[A]^x[B]^y$. When $[A]$ is doubled at constant $[B]$, $2^x = 4 \\implies x = 2$. When both $[A]$ and $[B]$ are doubled, $2^2 \\times 2^y = 8 \\implies 4 \\times 2^y = 8 \\implies 2^y = 2 \\implies y = 1$. Hence, $\\text{Rate} = k[A]^2[B]$.",
    difficulty: "Moderate",
    topic: "Order & Molecularity",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-03-11",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A zero-order reaction $\\text{R} \\rightarrow \\text{P}$ has a rate constant $k = 2.5 \\times 10^{-3}\\text{ mol L}^{-1}\\text{ s}^{-1}$. If the initial concentration $[\\text{R}]_0 = 0.50\\text{ mol L}^{-1}$, how long will it take for the reactant $\\text{R}$ to be $100\\%$ consumed?",
    options: ["$200\\text{ s}$", "$100\\text{ s}$", "$400\\text{ s}$", "$250\\text{ s}$"],
    correctIndex: 0,
    explanation:
      "For a zero-order reaction, $[\\text{R}] = [\\text{R}]_0 - kt$. For $100\\%$ completion, $[\\text{R}] = 0$, so $t_{100\\%} = \\frac{[\\text{R}]_0}{k} = \\frac{0.50}{2.5 \\times 10^{-3}} = 200\\text{ s}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-03-12",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "The thermal decomposition of gaseous ammonia ($\\text{NH}_3$) on a hot platinum surface at high pressure follows zero-order kinetics primarily because:",
    options: [
      "The reaction takes place in a single termolecular elementary step",
      "The platinum catalyst surface becomes saturated with adsorbed $\\text{NH}_3$ molecules",
      "Ammonia behaves as an ideal gas only at low pressures",
      "The reverse reaction cancels the concentration dependence",
    ],
    correctIndex: 1,
    explanation:
      "At high pressure, the hot platinum surface is completely covered (saturated) with adsorbed $\\text{NH}_3$ molecules. Increasing the gas-phase concentration of $\\text{NH}_3$ further does not alter the surface coverage, making the rate independent of $[\\text{NH}_3]$ (zero order).",
    difficulty: "Moderate",
    topic: "Order & Molecularity",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-03-13",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For any first-order reaction, what is the ratio of the time required for $99\\%$ completion ($t_{99\\%}$) to the time required for $90\\%$ completion ($t_{90\\%}$)?",
    options: ["$10 : 1$", "$1.5 : 1$", "$2 : 1$", "$3.32 : 1$"],
    correctIndex: 2,
    explanation:
      "Using $t = \\frac{2.303}{k}\\log_{10}\\frac{100}{100 - \\%\\text{ completed}}$, we have $t_{99\\%} = \\frac{2.303}{k}\\log_{10}(100) = 2\\left(\\frac{2.303}{k}\\right)$ and $t_{90\\%} = \\frac{2.303}{k}\\log_{10}(10) = 1\\left(\\frac{2.303}{k}\\right)$. Therefore, $t_{99\\%} / t_{90\\%} = 2 : 1$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-03-14",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "Consider the first-order gas-phase decomposition $2\\text{N}_2\\text{O}_5\\text{(g)} \\rightarrow 2\\text{N}_2\\text{O}_4\\text{(g)} + \\text{O}_2\\text{(g)}$ at constant temperature and volume. Starting with pure $\\text{N}_2\\text{O}_5$ at an initial pressure of $0.50\\text{ atm}$, the total pressure after $100\\text{ s}$ is $0.55\\text{ atm}$. Calculate the rate constant $k$ (given $\\log_{10} 1.25 = 0.097$).",
    options: [
      "$4.46 \\times 10^{-3}\\text{ s}^{-1}$",
      "$1.05 \\times 10^{-3}\\text{ s}^{-1}$",
      "$9.53 \\times 10^{-4}\\text{ s}^{-1}$",
      "$2.23 \\times 10^{-3}\\text{ s}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "Let the pressure drop of $\\text{N}_2\\text{O}_5$ be $2x$. Then at $t = 100\\text{ s}$, $p_{\\text{N}_2\\text{O}_5} = 0.50 - 2x$, $p_{\\text{N}_2\\text{O}_4} = 2x$, and $p_{\\text{O}_2} = x$. Total pressure $P_t = (0.50 - 2x) + 2x + x = 0.50 + x = 0.55 \\implies x = 0.05\\text{ atm}$. Thus, $p_{\\text{N}_2\\text{O}_5} = 0.50 - 2(0.05) = 0.40\\text{ atm}$. Hence, $k = \\frac{2.303}{100}\\log_{10}\\left(\\frac{0.50}{0.40}\\right) = 0.02303 \\times 0.097 \\approx 2.23 \\times 10^{-3}\\text{ s}^{-1}$.",
    difficulty: "Tricky",
    topic: "Zero & First Order Half-life",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-03-15",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "Two first-order reactions have rate constants given by $k_1 = 10^{12}\\, e^{-14606/T}\\text{ s}^{-1}$ and $k_2 = 10^{10}\\, e^{-10000/T}\\text{ s}^{-1}$. At approximately what temperature $T$ will both reactions have the same rate constant ($k_1 = k_2$)? (Take $\\ln 10 \\approx 2.303$)",
    options: ["$1000\\text{ K}$", "$500\\text{ K}$", "$2000\\text{ K}$", "$460.6\\text{ K}$"],
    correctIndex: 0,
    explanation:
      "Setting $k_1 = k_2$ gives $10^{12} e^{-14606/T} = 10^{10} e^{-10000/T} \\implies 10^2 = e^{(14606 - 10000)/T} = e^{4606/T}$. Taking natural logarithms, $\\ln(100) = 2 \\times 2.303 = 4.606 = \\frac{4606}{T} \\implies T = 1000\\text{ K}$.",
    difficulty: "Tricky",
    topic: "Arrhenius Equation",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-03-16",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a reaction $\\text{R} \\rightarrow \\text{P}$, when the initial concentration $[\\text{R}]_0$ is tripled, the half-life $t_{1/2}$ decreases to $\\frac{1}{9}$ of its original value. What is the order of this reaction?",
    options: ["$2$", "$3$", "$1$", "$0$"],
    correctIndex: 1,
    explanation:
      "For an $n$-th order reaction, half-life scales with initial concentration as $t_{1/2} \\propto [\\text{R}]_0^{1 - n}$. Here, $3^{1 - n} = \\frac{1}{9} = 3^{-2} \\implies 1 - n = -2 \\implies n = 3$.",
    difficulty: "Tricky",
    topic: "Zero & First Order Half-life",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 4: THE d- AND f- BLOCK ELEMENTS (chem-4)
  // ============================================================================
  {
    id: "OUT-CHEM-04-07",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which of the following is a characteristic property of interstitial compounds formed by transition metals (such as $\\text{TiC}$, $\\text{Mn}_4\\text{N}$, and $\\text{Fe}_3\\text{H}$)?",
    options: [
      "They have lower melting points than the corresponding pure transition metals",
      "They are purely ionic solids that do not conduct electricity",
      "They are very hard, possess high melting points, retain metallic conductivity, and are chemically inert",
      "They always exhibit strictly stoichiometric compositions",
    ],
    correctIndex: 2,
    explanation:
      "Interstitial compounds form when small atoms like $\\text{H}, \\text{C},$ or $\\text{N}$ occupy interstitial voids in transition metal lattices. They are typically non-stoichiometric, very hard, have high melting points, retain metallic conductivity, and are chemically inert.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-04-08",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Transition metals and their compounds are widely used as industrial catalysts (such as $\\text{V}_2\\text{O}_5$ in the Contact process and $\\text{Fe}$ in the Haber process) primarily because of their ability to:",
    options: [
      "Form completely filled $s$- and $p$-subshells in all compounds",
      "Act exclusively as strong reducing agents in every reaction",
      "Undergo radioactive decay to supply activation energy",
      "Exhibit variable oxidation states and form reactive surface intermediates",
    ],
    correctIndex: 3,
    explanation:
      "The catalytic activity of transition metals is ascribed to their ability to adopt multiple oxidation states, form unstable complexes/intermediates with reactants, and provide a suitable surface for adsorption.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-04-09",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Manganese forms the oxide $\\text{Mn}_2\\text{O}_7$ in its $+7$ oxidation state, whereas its highest simple fluoride is $\\text{MnF}_4$ ($+4$). Why does oxygen stabilize higher oxidation states of transition metals better than fluorine?",
    options: [
      "Oxygen can form multiple ($p\\pi\\text{--}d\\pi$) bonds with the metal, whereas fluorine forms only single bonds",
      "Oxygen has a higher electronegativity than fluorine",
      "Fluorine atoms are much larger than oxygen atoms and cause steric hindrance",
      "$\\text{Mn}_2\\text{O}_7$ is an ionic lattice whereas $\\text{MnF}_4$ is a molecular gas",
    ],
    correctIndex: 0,
    explanation:
      "Although fluorine is more electronegative, oxygen's ability to form multiple ($p\\pi\\text{--}d\\pi$) bonds with transition metals stabilizes very high oxidation states like $+7$ in $\\text{Mn}_2\\text{O}_7$ and $+6$ in $\\text{CrO}_3$.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-04-10",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Even though $\\text{Mn}^{7+}$ in $\\text{MnO}_4^-$ and $\\text{Cr}^{6+}$ in $\\text{Cr}_2\\text{O}_7^{2-}$ have $3d^0$ configurations with no unpaired $d$-electrons, their aqueous solutions are intensely purple and orange respectively. What causes this intense colour?",
    options: [
      "Spin-forbidden $d\\text{--}d$ electronic transitions",
      "Ligand-to-metal charge transfer transitions (from $\\text{O}^{2-}$ to the metal ion)",
      "Metal-to-ligand $\\pi$-backbonding transitions",
      "Thermal excitation of $4s$ electrons into $4p$ orbitals",
    ],
    correctIndex: 1,
    explanation:
      "Because $d^0$ ions have no $d$-electrons for $d\\text{--}d$ transitions, the intense colour of $\\text{MnO}_4^-$ and $\\text{Cr}_2\\text{O}_7^{2-}$ arises from ligand-to-metal charge transfer (LMCT), where an electron moves momentarily from a filled oxygen orbital to an empty metal $d$-orbital.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-04-11",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "A divalent transition metal ion $M^{2+}$ of the $3d$ series has a spin-only magnetic moment of $3.87\\text{ BM}$ in aqueous solution. Which of the following is the atomic number ($Z$) of metal $M$?",
    options: ["$24$ ($\\text{Cr}$)", "$25$ ($\\text{Mn}$)", "$27$ ($\\text{Co}$)", "$26$ ($\\text{Fe}$)"],
    correctIndex: 2,
    explanation:
      "Spin-only magnetic moment $\\mu = \\sqrt{n(n+2)}\\text{ BM} = 3.87\\text{ BM} \\implies n(n+2) \\approx 15 \\implies n = 3$ unpaired electrons. Checking the ions: $\\text{Cr}^{2+}$ ($d^4, n=4$), $\\text{Mn}^{2+}$ ($d^5, n=5$), $\\text{Fe}^{2+}$ ($d^6, n=4$), and $\\text{Co}^{2+}$ ($d^7, n=3$). Thus, $M$ is Cobalt ($Z = 27$).",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-04-12",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "How does the basic strength of lanthanoid hydroxides $\\text{Ln(OH)}_3$ vary across the lanthanoid series from $\\text{La(OH)}_3$ to $\\text{Lu(OH)}_3$, and why?",
    options: [
      "Increases, because ionic radius increases across the series",
      "Increases, because $4f$ electrons shield the nuclear charge more effectively",
      "Remains constant, because all lanthanoids have a $+3$ oxidation state",
      "Decreases, because lanthanoid contraction increases covalent character of the $\\text{Ln--OH}$ bond",
    ],
    correctIndex: 3,
    explanation:
      "Due to lanthanoid contraction, the ionic radius of $\\text{Ln}^{3+}$ decreases steadily from $\\text{La}^{3+}$ to $\\text{Lu}^{3+}$. By Fajans' rule, higher charge density increases polarizing power and covalent character of $\\text{Ln--OH}$, reducing basicity from $\\text{La(OH)}_3$ (most basic) to $\\text{Lu(OH)}_3$ (least basic).",
    difficulty: "Moderate",
    topic: "Lanthanoid Contraction",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-04-13",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In the commercial preparation of potassium permanganate ($\\text{KMnO}_4$) from pyrolusite ore ($\\text{MnO}_2$), $\\text{MnO}_2$ is first fused with $\\text{KOH}$ in the presence of air or $\\text{KNO}_3$ to obtain:",
    options: [
      "Dark green potassium manganate ($\\text{K}_2\\text{MnO}_4$)",
      "Colourless manganese(II) hydroxide ($\\text{Mn(OH)}_2$)",
      "Brown manganese(III) oxide ($\\text{Mn}_2\\text{O}_3$)",
      "Purple potassium permanganate ($\\text{KMnO}_4$) directly",
    ],
    correctIndex: 0,
    explanation:
      "Fusion of $\\text{MnO}_2$ with $\\text{KOH}$ and an oxidizing agent ($\\text{O}_2$ or $\\text{KNO}_3$) yields dark green potassium manganate: $2\\text{MnO}_2 + 4\\text{KOH} + \\text{O}_2 \\rightarrow 2\\text{K}_2\\text{MnO}_4 + 2\\text{H}_2\\text{O}$, which is then oxidized/disproportionated to $\\text{KMnO}_4$.",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-04-14",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which of the following species does NOT undergo disproportionation in acidic aqueous solution?",
    options: ["$\\text{MnO}_4^{2-}$", "$\\text{MnO}_4^-$", "$\\text{Cu}^+$", "$\\text{Mn}^{3+}$"],
    correctIndex: 1,
    explanation:
      "In $\\text{MnO}_4^-$, manganese is already in its highest possible oxidation state ($+7$), so it cannot be oxidized further and therefore cannot disproportionate. In acidic medium, $\\text{MnO}_4^{2-} \\rightarrow \\text{MnO}_4^- + \\text{MnO}_2$, $\\text{Cu}^+ \\rightarrow \\text{Cu}^{2+} + \\text{Cu}$, and $\\text{Mn}^{3+} \\rightarrow \\text{Mn}^{2+} + \\text{MnO}_2$ all disproportionate.",
    difficulty: "Tricky",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-04-15",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Across the $3d$ transition series, manganese ($\\text{Mn}$) exhibits an anomalously low melting point and enthalpy of atomisation compared to its neighbours $\\text{Cr}$ and $\\text{Fe}$. What is the reason for this anomaly?",
    options: [
      "Manganese has the smallest atomic radius in the $3d$ series",
      "Manganese exists as discrete diatomic $\\text{Mn}_2$ molecules in the solid state",
      "Its stable half-filled $3d^5\\,4s^2$ configuration holds $3d$ electrons tightly, weakening metallic bonding",
      "Manganese lacks any unpaired electrons in its ground state",
    ],
    correctIndex: 2,
    explanation:
      "Manganese has an exact half-filled $3d^5\\,4s^2$ configuration. Because of extra stability, the $3d$ electrons are held relatively tightly by the nucleus and participate less in metallic bonding, resulting in weaker interatomic forces and a lower melting point.",
    difficulty: "Tricky",
    topic: "Oxidation States & Magnetic Moment",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-04-16",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which option correctly compares the geometry and magnetic nature of manganate ion ($\\text{MnO}_4^{2-}$) and permanganate ion ($\\text{MnO}_4^-$)?",
    options: [
      "Both are square planar; $\\text{MnO}_4^{2-}$ is diamagnetic and $\\text{MnO}_4^-$ is paramagnetic",
      "Both are tetrahedral; both are diamagnetic",
      "$\\text{MnO}_4^{2-}$ is square planar and paramagnetic; $\\text{MnO}_4^-$ is tetrahedral and diamagnetic",
      "Both are tetrahedral; $\\text{MnO}_4^{2-}$ is paramagnetic ($1$ unpaired $e^-$) and $\\text{MnO}_4^-$ is diamagnetic",
    ],
    correctIndex: 3,
    explanation:
      "Both $\\text{MnO}_4^{2-}$ and $\\text{MnO}_4^-$ have tetrahedral geometry around $\\text{Mn}$ ($d^3s$ hybridisation with $p\\pi\\text{--}d\\pi$ bonding). In $\\text{MnO}_4^{2-}$, $\\text{Mn}^{6+}$ ($3d^1$) has $1$ unpaired electron (paramagnetic), whereas in $\\text{MnO}_4^-$, $\\text{Mn}^{7+}$ ($3d^0$) has $0$ unpaired electrons (diamagnetic).",
    difficulty: "Tricky",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 5: COORDINATION COMPOUNDS (chem-5)
  // ============================================================================
  {
    id: "OUT-CHEM-05-07",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "How does Mohr's salt ($\\text{FeSO}_4 \\cdot (\\text{NH}_4)_2\\text{SO}_4 \\cdot 6\\text{H}_2\\text{O}$) differ from potassium ferrocyanide ($\\text{K}_4[\\text{Fe(CN)}_6]$) when dissolved in water?",
    options: [
      "Mohr's salt dissociates completely into simple ions ($\\text{Fe}^{2+}, \\text{NH}_4^+, \\text{SO}_4^{2-}$), whereas $[\\text{Fe(CN)}_6]^{4-}$ remains intact",
      "Mohr's salt retains a complex iron cation, whereas $\\text{K}_4[\\text{Fe(CN)}_6]$ gives free $\\text{Fe}^{2+}$ ions",
      "Both release free $\\text{Fe}^{2+}$ ions in aqueous solution",
      "Neither compound ionizes in water",
    ],
    correctIndex: 0,
    explanation:
      "Mohr's salt is a double salt that loses its identity in solution and completely dissociates into simple $\\text{Fe}^{2+}$, $\\text{NH}_4^+$, and $\\text{SO}_4^{2-}$ ions. $\\text{K}_4[\\text{Fe(CN)}_6]$ is a coordination compound in which the complex ion $[\\text{Fe(CN)}_6]^{4-}$ does not dissociate into $\\text{Fe}^{2+}$ and $\\text{CN}^-$.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-05-08",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following ligands is classified as an ambidentate ligand?",
    options: [
      "$\\text{C}_2\\text{O}_4^{2-}$ (oxalate)",
      "$\\text{SCN}^-$ (thiocyanate)",
      "$\\text{H}_2\\text{NCH}_2\\text{CH}_2\\text{NH}_2$ (ethane-1,2-diamine)",
      "$\\text{NH}_3$ (ammine)",
    ],
    correctIndex: 1,
    explanation:
      "An ambidentate ligand is a unidentate ligand that can coordinate to a central metal atom through either of two different donor atoms. $\\text{SCN}^-$ can bind either through S ($\\text{M--SCN}$, thiocyanato) or through N ($\\text{M--NCS}$, isothiocyanato).",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-05-09",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the coordination number of chromium in the complex ion $[\\text{Cr(C}_2\\text{O}_4)_3]^{3-}$, and is the complex homoleptic or heteroleptic?",
    options: [
      "Coordination number $= 3$, homoleptic",
      "Coordination number $= 3$, heteroleptic",
      "Coordination number $= 6$, homoleptic",
      "Coordination number $= 6$, heteroleptic",
    ],
    correctIndex: 2,
    explanation:
      "Each oxalate ion ($\\text{C}_2\\text{O}_4^{2-}$) is a bidentate ligand forming $2$ coordinate bonds, so $3$ oxalate ligands give a coordination number of $3 \\times 2 = 6$. Since only one type of ligand is bound to $\\text{Cr}^{3+}$, it is a homoleptic complex.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-05-10",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the correct IUPAC name of the coordination compound $[\\text{Co(NH}_3)_4(\\text{H}_2\\text{O})\\text{Cl}]\\text{Cl}_2$?",
    options: [
      "Aquatetraamminechloridocobalt(III) chloride",
      "Tetraamminechloridoaquacobalt(III) chloride",
      "Tetraammineaquachloridocobalt(II) dichloride",
      "Tetraammineaquachloridocobalt(III) chloride",
    ],
    correctIndex: 3,
    explanation:
      "Ligands are cited alphabetically ignoring multiplying prefixes: ammine ($\\text{NH}_3$), aqua ($\\text{H}_2\\text{O}$), chlorido ($\\text{Cl}^-$). Cobalt oxidation state is $x + 0 + 0 - 1 = +2 \\implies x = +3$. Hence, tetraammineaquachloridocobalt(III) chloride.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-05-11",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Arrange the following $0.01\\text{ M}$ aqueous solutions in increasing order of molar electrical conductivity: I. $[\\text{Cr(NH}_3)_6]\\text{Cl}_3$, II. $[\\text{Cr(NH}_3)_5\\text{Cl}]\\text{Cl}_2$, III. $[\\text{Cr(NH}_3)_4\\text{Cl}_2]\\text{Cl}$, IV. $[\\text{Cr(NH}_3)_3\\text{Cl}_3]$.",
    options: [
      "$\\text{IV} < \\text{III} < \\text{II} < \\text{I}$",
      "$\\text{I} < \\text{II} < \\text{III} < \\text{IV}$",
      "$\\text{IV} < \\text{II} < \\text{III} < \\text{I}$",
      "$\\text{III} < \\text{IV} < \\text{II} < \\text{I}$",
    ],
    correctIndex: 0,
    explanation:
      "Molar conductivity increases with the total number of ions furnished per formula unit in solution: IV produces $0$ ions (non-electrolyte), III produces $2$ ions, II produces $3$ ions, and I produces $4$ ions. Thus, $\\text{IV} < \\text{III} < \\text{II} < \\text{I}$.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-05-12",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "The pair of coordination compounds $[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ (violet) and $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2 \\cdot \\text{H}_2\\text{O}$ (grey-green) represents which type of structural isomerism?",
    options: [
      "Linkage isomerism",
      "Solvate (hydrate) isomerism",
      "Coordination isomerism",
      "Geometrical isomerism",
    ],
    correctIndex: 1,
    explanation:
      "Solvate (or hydrate) isomerism occurs when water molecules differ in whether they are directly coordinated inside the coordination sphere or present as free solvent molecules in the crystal lattice.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-05-13",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "According to Valence Bond Theory, what are the hybridisation of $\\text{Ni}$ and the spin-only magnetic moment of $[\\text{NiCl}_4]^{2-}$ ($Z$ of $\\text{Ni} = 28$)?",
    options: [
      "$dsp^2$, $0\\text{ BM}$",
      "$sp^3$, $0\\text{ BM}$",
      "$sp^3$, $2.83\\text{ BM}$",
      "$sp^3d^2$, $3.87\\text{ BM}$",
    ],
    correctIndex: 2,
    explanation:
      "In $[\\text{NiCl}_4]^{2-}$, $\\text{Ni}$ is in the $+2$ oxidation state ($3d^8$). Because $\\text{Cl}^-$ is a weak-field ligand, no pairing occurs, leaving $2$ unpaired electrons in the $3d$ orbitals. Hybridisation is $sp^3$ (tetrahedral) and $\\mu = \\sqrt{2(2+2)} = \\sqrt{8} \\approx 2.83\\text{ BM}$.",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-05-14",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "For a $d^5$ transition metal ion in an octahedral crystal field, the splitting energy is $\\Delta_o = 16,000\\text{ cm}^{-1}$ and the electron pairing energy is $P = 22,500\\text{ cm}^{-1}$. What are its $t_{2g}/e_g$ electronic configuration and number of unpaired electrons?",
    options: [
      "$t_{2g}^5 e_g^0$, $1$ unpaired electron",
      "$t_{2g}^4 e_g^1$, $3$ unpaired electrons",
      "$t_{2g}^2 e_g^3$, $3$ unpaired electrons",
      "$t_{2g}^3 e_g^2$, $5$ unpaired electrons",
    ],
    correctIndex: 3,
    explanation:
      "Since $\\Delta_o < P$ ($16,000 < 22,500\\text{ cm}^{-1}$), it is energetically easier for the $4$th and $5$th electrons to occupy the higher-energy $e_g$ orbitals rather than pair up in $t_{2g}$. Hence, it forms a high-spin complex with configuration $t_{2g}^3 e_g^2$ and $5$ unpaired electrons.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-05-15",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "How many geometrical isomers (excluding optical enantiomers counted separately) are possible for an octahedral complex of the general formula $[\\text{M}a_2b_2c_2]$, where $a$, $b$, and $c$ are different monodentate ligands?",
    options: ["$5$", "$3$", "$4$", "$6$"],
    correctIndex: 0,
    explanation:
      "For $[\\text{M}a_2b_2c_2]$, the $5$ geometrical arrangements are: (1) all three pairs ($a,a$), ($b,b$), ($c,c$) trans; (2) only ($a,a$) trans; (3) only ($b,b$) trans; (4) only ($c,c$) trans; and (5) all three pairs cis (which exists as an enantiomeric pair, giving $6$ total stereoisomers but $5$ geometrical isomers).",
    difficulty: "Tricky",
    topic: "IUPAC Naming & Isomerism",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-05-16",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Blue vitriol ($\\text{CuSO}_4 \\cdot 5\\text{H}_2\\text{O}$) is bright blue, whereas anhydrous $\\text{CuSO}_4$ obtained on strong heating is white (colourless). What is the explanation according to Crystal Field Theory?",
    options: [
      "Heating oxidizes $\\text{Cu}^{2+}$ ($d^9$) to $\\text{Cu}^{3+}$ ($d^8$)",
      "Loss of coordinated water ligands eliminates crystal field splitting ($\\Delta = 0$), preventing $d\\text{--}d$ transitions",
      "Anhydrous $\\text{CuSO}_4$ converts into a diamagnetic tetrahedral complex",
      "Water molecules themselves absorb red light and appear blue",
    ],
    correctIndex: 1,
    explanation:
      "In $\\text{CuSO}_4 \\cdot 5\\text{H}_2\\text{O}$, four water molecules coordinate to $\\text{Cu}^{2+}$, splitting the $d$-orbitals and enabling visible-light $d\\text{--}d$ transitions (blue colour). Removing the water ligands eliminates crystal field splitting, so anhydrous $\\text{CuSO}_4$ is colourless.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 6: HALOALKANES AND HALOARENES (chem-6)
  // ============================================================================
  {
    id: "OUT-CHEM-06-07",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Which of the following organic compounds is classified as an allylic halide?",
    options: [
      "Bromoethene ($\\text{CH}_2=\\text{CHBr}$)",
      "Chlorobenzene ($\\text{C}_6\\text{H}_5\\text{Cl}$)",
      "$3$-Bromoprop-1-ene ($\\text{CH}_2=\\text{CH--CH}_2\\text{Br}$)",
      "$1$-Bromopropane ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br}$)",
    ],
    correctIndex: 2,
    explanation:
      "In an allylic halide, the halogen atom is bonded to an $sp^3$-hybridised carbon atom adjacent to a carbon-carbon double bond ($\\text{C}=\\text{C}$). In $3$-bromoprop-1-ene ($\\text{CH}_2=\\text{CH--CH}_2\\text{Br}$), the $\\text{--CH}_2\\text{Br}$ carbon is allylic.",
    difficulty: "Easy",
    topic: "SN1 vs SN2 Mechanisms",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-06-08",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Treating freshly prepared benzenediazonium chloride solution with cuprous bromide ($\\text{Cu}_2\\text{Br}_2$) dissolved in $\\text{HBr}$ to yield bromobenzene is known as:",
    options: [
      "Finkelstein reaction",
      "Swarts reaction",
      "Wurtz-Fittig reaction",
      "Sandmeyer reaction",
    ],
    correctIndex: 3,
    explanation:
      "Replacement of the diazonium group ($-\\text{N}_2^+\\text{Cl}^-$) of an aromatic diazonium salt by $-\\text{Cl}$, $-\\text{Br}$, or $-\\text{CN}$ using cuprous salts ($\\text{Cu}_2\\text{Cl}_2/\\text{HCl}$, $\\text{Cu}_2\\text{Br}_2/\\text{HBr}$, or $\\text{CuCN}/\\text{KCN}$) is the Sandmeyer reaction.",
    difficulty: "Easy",
    topic: "Aryl Halide Reactions",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-06-09",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Which polyhalogen compound, historically used as a refrigerant and aerosol propellant, is manufactured from tetrachloromethane ($\\text{CCl}_4$) by the Swarts reaction?",
    options: [
      "Freon-12 ($\\text{CCl}_2\\text{F}_2$)",
      "Iodoform ($\\text{CHI}_3$)",
      "DDT ($p,p'$-dichlorodiphenyltrichloroethane)",
      "Phosgene ($\\text{COCl}_2$)",
    ],
    correctIndex: 0,
    explanation:
      "Dichlorodifluoromethane ($\\text{CCl}_2\\text{F}_2$), commonly called Freon-12, is synthesized from $\\text{CCl}_4$ via Swarts fluorination ($\\text{SbF}_3$ or $\\text{HF}/\\text{SbCl}_5$).",
    difficulty: "Easy",
    topic: "SN1 vs SN2 Mechanisms",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-06-10",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Arrange the following isomeric bromobutanes in decreasing order of their boiling points: I. $1$-Bromobutane, II. $1$-Bromo-$2$-methylpropane, III. $2$-Bromo-$2$-methylpropane.",
    options: [
      "$\\text{III} > \\text{II} > \\text{I}$",
      "$\\text{I} > \\text{II} > \\text{III}$",
      "$\\text{II} > \\text{I} > \\text{III}$",
      "$\\text{I} > \\text{III} > \\text{II}$",
    ],
    correctIndex: 1,
    explanation:
      "Among isomeric haloalkanes, boiling point decreases as chain branching increases because branching makes the molecule more spherical, reducing surface area and intermolecular van der Waals forces. Thus, $1$-bromobutane ($375\\text{ K}$) $> 1$-bromo-$2$-methylpropane ($364\\text{ K}$) $> 2$-bromo-$2$-methylpropane ($346\\text{ K}$).",
    difficulty: "Moderate",
    topic: "SN1 vs SN2 Mechanisms",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-06-11",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "When bromoethane ($\\text{C}_2\\text{H}_5\\text{Br}$) is heated separately with ethanolic $\\text{KNO}_2$ and ethanolic $\\text{AgNO}_2$, the major organic products obtained respectively are:",
    options: [
      "Nitroethane and ethyl nitrite",
      "Nitroethane in both reactions",
      "Ethyl nitrite and nitroethane",
      "Ethyl nitrite in both reactions",
    ],
    correctIndex: 2,
    explanation:
      "$\\text{KNO}_2$ is ionic and supplies the ambident nitrite ion ($^-\\text{O--N=O}$), which attacks preferentially through the negatively charged oxygen atom to give ethyl nitrite ($\\text{C}_2\\text{H}_5\\text{--O--N=O}$). $\\text{AgNO}_2$ is largely covalent ($\\text{Ag--O--N=O}$), so nucleophilic attack occurs through nitrogen's lone pair to yield nitroethane ($\\text{C}_2\\text{H}_5\\text{NO}_2$).",
    difficulty: "Moderate",
    topic: "SN1 vs SN2 Mechanisms",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-06-12",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "How many distinct structural isomers (excluding stereoisomers) of monochloro derivatives are formed upon free-radical monochlorination of $2$-methylbutane?",
    options: ["$2$", "$3$", "$5$", "$4$"],
    correctIndex: 3,
    explanation:
      "In $2$-methylbutane ($\\text{CH}_3\\text{--CH(CH}_3\\text{)--CH}_2\\text{--CH}_3$), there are four non-equivalent sets of hydrogen atoms: at $\\text{C1}$ (giving $1$-chloro-$2$-methylbutane), $\\text{C2}$ ($2$-chloro-$2$-methylbutane), $\\text{C3}$ ($2$-chloro-$3$-methylbutane), and $\\text{C4}$ ($1$-chloro-$3$-methylbutane). Hence, $4$ structural isomers are formed.",
    difficulty: "Moderate",
    topic: "Optical Activity & Chirality",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-06-13",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Treatment of propene ($\\text{CH}_3\\text{--CH}=\\text{CH}_2$) with $\\text{HBr}$ in the presence of benzoyl peroxide yields which major organic product?",
    options: [
      "$1$-Bromopropane",
      "$2$-Bromopropane",
      "$1,2$-Dibromopropane",
      "Propan-$1$-ol",
    ],
    correctIndex: 0,
    explanation:
      "In the presence of organic peroxides (Kharasch / peroxide effect), $\\text{HBr}$ adds to unsymmetrical alkenes via a free-radical chain mechanism following anti-Markovnikov regioselectivity, giving $1$-bromopropane ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br}$) as the major product.",
    difficulty: "Moderate",
    topic: "SN1 vs SN2 Mechanisms",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-06-14",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Which of the following organic bromides fails to give a pale-yellow precipitate of $\\text{AgBr}$ even upon prolonged warming with aqueous ethanolic $\\text{AgNO}_3$?",
    options: [
      "Allyl bromide ($\\text{CH}_2=\\text{CH--CH}_2\\text{Br}$)",
      "Vinyl bromide ($\\text{CH}_2=\\text{CH--Br}$)",
      "Benzyl bromide ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Br}$)",
      "$\\text{tert}$-Butyl bromide ($(\\text{CH}_3)_3\\text{CBr}$)",
    ],
    correctIndex: 1,
    explanation:
      "In vinyl bromide ($\\text{CH}_2=\\text{CH--Br}$), resonance imparts partial double-bond character to the $\\text{C--Br}$ bond (bonded to an $sp^2$ carbon), and the corresponding vinylic carbocation is extremely unstable. Hence, it resists $\\text{S}_\\text{N}1$ ionization with $\\text{AgNO}_3$.",
    difficulty: "Tricky",
    topic: "Aryl Halide Reactions",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-06-15",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Compare the nucleophilic substitution reactivities of $\\text{C}_6\\text{H}_5\\text{CH(CH}_3\\text{)Br}$ ($X$) and $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Br}$ ($Y$) towards $\\text{S}_\\text{N}1$ and $\\text{S}_\\text{N}2$ pathways:",
    options: [
      "$X$ reacts faster in both $\\text{S}_\\text{N}1$ and $\\text{S}_\\text{N}2$",
      "$Y$ reacts faster in both $\\text{S}_\\text{N}1$ and $\\text{S}_\\text{N}2$",
      "$X$ reacts faster in $\\text{S}_\\text{N}1$, whereas $Y$ reacts faster in $\\text{S}_\\text{N}2$",
      "$Y$ reacts faster in $\\text{S}_\\text{N}1$, whereas $X$ reacts faster in $\\text{S}_\\text{N}2$",
    ],
    correctIndex: 2,
    explanation:
      "Compound $X$ forms a secondary benzylic carbocation $\\text{C}_6\\text{H}_5\\text{CH}^+\\text{CH}_3$, which is more stable (via $+I$/hyperconjugation + resonance) than the primary benzylic carbocation from $Y$, so $X$ reacts faster by $\\text{S}_\\text{N}1$. Conversely, $Y$ is less sterically hindered ($1^\\circ$ vs $2^\\circ$), so $Y$ reacts faster by $\\text{S}_\\text{N}2$.",
    difficulty: "Tricky",
    topic: "SN1 vs SN2 Mechanisms",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-06-16",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "During electrophilic aromatic substitution (such as nitration) of chlorobenzene, why is the $\\text{--Cl}$ substituent ortho/para-directing despite deactivating the benzene ring?",
    options: [
      "The $+I$ effect increases overall reactivity, while $-M$ directs to ortho/para positions",
      "Both $-I$ and $-M$ effects increase electron density at the meta position",
      "Chlorine undergoes nucleophilic displacement before electrophilic attack",
      "The strong $-I$ effect lowers overall ring electron density (deactivating), while $+M$ resonance enriches ortho/para positions",
    ],
    correctIndex: 3,
    explanation:
      "In chlorobenzene, the inductive withdrawal ($-I$) of chlorine is stronger than its resonance donation ($+M$), reducing overall electron density and making the ring less reactive than benzene. However, $+M$ resonance specifically stabilizes the arenium intermediates for ortho and para attack, controlling orientation.",
    difficulty: "Tricky",
    topic: "Aryl Halide Reactions",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 7: ALCOHOLS, PHENOLS AND ETHERS (chem-7)
  // ============================================================================
  {
    id: "OUT-CHEM-07-07",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Methanol ($\\text{CH}_3\\text{OH}$), traditionally known as 'wood spirit', is manufactured industrially today by the catalytic hydrogenation of:",
    options: [
      "Carbon monoxide ($\\text{CO} + 2\\text{H}_2$) over $\\text{ZnO--Cr}_2\\text{O}_3$ at $573\\text{--}673\\text{ K}$ and $200\\text{--}300\\text{ atm}$",
      "Carbon dioxide ($\\text{CO}_2$) with $\\text{LiAlH}_4$ in dry ether",
      "Methane with steam over Raney nickel at $298\\text{ K}$",
      "Ethene with dilute sulphuric acid at $373\\text{ K}$",
    ],
    correctIndex: 0,
    explanation:
      "Commercial production of methanol proceeds via catalytic hydrogenation of carbon monoxide: $\\text{CO(g)} + 2\\text{H}_2\\text{(g)} \\xrightarrow{\\text{ZnO--Cr}_2\\text{O}_3,\\ 573\\text{--}673\\text{ K},\\ 200\\text{--}300\\text{ atm}} \\text{CH}_3\\text{OH}$.",
    difficulty: "Easy",
    topic: "Lucas Test & Dehydration",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-07-08",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Acetylation of salicylic acid ($2$-hydroxybenzoic acid) with acetic anhydride in the presence of concentrated $\\text{H}_2\\text{SO}_4$ yields which widely used analgesic drug?",
    options: ["Paracetamol", "Aspirin", "Phenacetin", "Salol"],
    correctIndex: 1,
    explanation:
      "The phenolic $\\text{--OH}$ group of salicylic acid undergoes acetylation with $(\\text{CH}_3\\text{CO})_2\\text{O}$ in acid medium to form $2$-acetoxybenzoic acid, commonly known as aspirin.",
    difficulty: "Easy",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-07-09",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "The $\\text{C--O--C}$ bond angle in methoxymethane ($\\text{CH}_3\\text{--O--CH}_3$) is $111.7^\\circ$, which is slightly larger than the ideal tetrahedral angle of $109.5^\\circ$. What causes this slight widening?",
    options: [
      "$sp^2$ hybridisation of the central oxygen atom",
      "Intramolecular hydrogen bonding between the two methyl groups",
      "Steric repulsion between the two bulky alkyl ($\\text{--CH}_3$) groups bonded to oxygen",
      "Absence of lone pairs on the oxygen atom in ethers",
    ],
    correctIndex: 2,
    explanation:
      "Although oxygen in ethers is $sp^3$ hybridised, the repulsive steric interaction between the two bulky methyl groups outweighs lone-pair–lone-pair repulsion, widening the $\\text{C--O--C}$ angle to $111.7^\\circ$.",
    difficulty: "Easy",
    topic: "Williamson Ether Synthesis",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-07-10",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "When vapours of propan-$1$-ol and propan-$2$-ol are separately passed over heated copper at $573\\text{ K}$, what are the major organic products formed respectively?",
    options: [
      "Propene and propanone",
      "Propanoic acid and propanone",
      "Propanal and propene",
      "Propanal and propanone",
    ],
    correctIndex: 3,
    explanation:
      "Passing vapours over heated $\\text{Cu}$ at $573\\text{ K}$ causes dehydrogenation of primary alcohols to aldehydes (propan-$1$-ol $\\rightarrow$ propanal) and secondary alcohols to ketones (propan-$2$-ol $\\rightarrow$ propanone). Only tertiary alcohols undergo dehydration to alkenes.",
    difficulty: "Moderate",
    topic: "Lucas Test & Dehydration",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-07-11",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "When phenol is treated with dilute nitric acid at low temperature ($298\\text{ K}$), what is the major product obtained?",
    options: [
      "A mixture of $o$-nitrophenol and $p$-nitrophenol",
      "Exclusively $m$-nitrophenol",
      "$2,4,6$-Trinitrophenol (picric acid) in $100\\%$ yield",
      "$1,4$-Benzoquinone",
    ],
    correctIndex: 0,
    explanation:
      "Because the $\\text{--OH}$ group strongly activates the aromatic ring, phenol undergoes nitration even with dilute $\\text{HNO}_3$ at $298\\text{ K}$ to yield a mixture of ortho- and para-nitrophenols (separable by steam distillation).",
    difficulty: "Moderate",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-07-12",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Arrange the following straight-chain alcohols in decreasing order of their solubility in water: I. Butan-$1$-ol, II. Pentan-$1$-ol, III. Methanol, IV. Propan-$1$-ol.",
    options: [
      "$\\text{II} > \\text{I} > \\text{IV} > \\text{III}$",
      "$\\text{III} > \\text{IV} > \\text{I} > \\text{II}$",
      "$\\text{III} > \\text{I} > \\text{IV} > \\text{II}$",
      "$\\text{IV} > \\text{III} > \\text{I} > \\text{II}$",
    ],
    correctIndex: 1,
    explanation:
      "Alcohols dissolve in water by forming hydrogen bonds between $\\text{--OH}$ and $\\text{H}_2\\text{O}$. As the size of the hydrophobic alkyl chain increases, solubility decreases rapidly: Methanol ($\\text{C}_1$) $>$ Propan-$1$-ol ($\\text{C}_3$) $>$ Butan-$1$-ol ($\\text{C}_4$) $>$ Pentan-$1$-ol ($\\text{C}_5$).",
    difficulty: "Moderate",
    topic: "Lucas Test & Dehydration",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-07-13",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Acid-catalysed hydration of $2$-methylpropene ($(\\text{CH}_3)_2\\text{C}=\\text{CH}_2$) with dilute aqueous $\\text{H}_2\\text{SO}_4$ produces which major alcohol?",
    options: [
      "$2$-Methylpropan-$1$-ol",
      "Butan-$2$-ol",
      "$2$-Methylpropan-$2$-ol",
      "Butan-$1$-ol",
    ],
    correctIndex: 2,
    explanation:
      "Protonation of $2$-methylpropene forms the stable tertiary carbocation $(\\text{CH}_3)_3\\text{C}^+$, which is attacked by water followed by deprotonation to yield $2$-methylpropan-$2$-ol (Markovnikov orientation).",
    difficulty: "Moderate",
    topic: "Lucas Test & Dehydration",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-07-14",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "When methyl $3$-oxobutanoate ($\\text{CH}_3\\text{COCH}_2\\text{COOCH}_3$) is treated with sodium borohydride ($\\text{NaBH}_4$) in methanol followed by aqueous work-up, what is the major organic product?",
    options: [
      "Butane-$1,3$-diol ($\\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_2\\text{OH}$)",
      "$3$-Oxobutanoic acid ($\\text{CH}_3\\text{COCH}_2\\text{COOH}$)",
      "Methyl butanoate ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOCH}_3$)",
      "Methyl $3$-hydroxybutanoate ($\\text{CH}_3\\text{CH(OH)CH}_2\\text{COOCH}_3$)",
    ],
    correctIndex: 3,
    explanation:
      "$\\text{NaBH}_4$ is a mild, chemoselective reducing agent that reduces aldehydes and ketones to alcohols, while leaving less reactive carboxylic acid and ester groups untouched. Hence, only the ketonic group is reduced to give methyl $3$-hydroxybutanoate.",
    difficulty: "Tricky",
    topic: "Lucas Test & Dehydration",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-07-15",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "When ethanol is heated with concentrated sulphuric acid ($\\text{H}_2\\text{SO}_4$), the major product depends on the reaction temperature. Identify the major organic products obtained at $413\\text{ K}$ and $443\\text{ K}$ respectively.",
    options: [
      "Ethoxyethane at $413\\text{ K}$; ethene at $443\\text{ K}$",
      "Ethene at $413\\text{ K}$; ethoxyethane at $443\\text{ K}$",
      "Ethyl hydrogen sulphate at $413\\text{ K}$; ethyne at $443\\text{ K}$",
      "Ethanal at $413\\text{ K}$; ethene at $443\\text{ K}$",
    ],
    correctIndex: 0,
    explanation:
      "At $413\\text{ K}$ with excess ethanol, intermolecular nucleophilic substitution ($\\text{S}_\\text{N}2$) dominates to give ethoxyethane ($\\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$). At higher temperature ($443\\text{ K}$), intramolecular $\\beta$-elimination dominates to give ethene ($\\text{CH}_2=\\text{CH}_2$).",
    difficulty: "Tricky",
    topic: "Williamson Ether Synthesis",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-07-16",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "When benzyl methyl ether ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{--O--CH}_3$) is heated with one equivalent of concentrated $\\text{HI}$, what are the major products formed?",
    options: [
      "Benzyl alcohol ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}$) and iodomethane ($\\text{CH}_3\\text{I}$)",
      "Benzyl iodide ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{I}$) and methanol ($\\text{CH}_3\\text{OH}$)",
      "Toluene ($\\text{C}_6\\text{H}_5\\text{CH}_3$) and methanol ($\\text{CH}_3\\text{OH}$)",
      "Iodobenzene ($\\text{C}_6\\text{H}_5\\text{I}$) and ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$)",
    ],
    correctIndex: 1,
    explanation:
      "Upon protonation of the ether oxygen, cleavage proceeds by an $\\text{S}_\\text{N}1$ pathway because the benzyl group forms a highly resonance-stabilized benzyl carbocation ($\\text{C}_6\\text{H}_5\\text{CH}_2^+$). Consequently, $\\text{I}^-$ attacks the benzyl carbon to give benzyl iodide and methanol.",
    difficulty: "Tricky",
    topic: "Williamson Ether Synthesis",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 8: ALDEHYDES, KETONES AND CARBOXYLIC ACIDS (chem-8)
  // ============================================================================
  {
    id: "OUT-CHEM-08-07",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Formylation of benzene using carbon monoxide ($\\text{CO}$) and hydrogen chloride ($\\text{HCl}$) in the presence of anhydrous $\\text{AlCl}_3 / \\text{CuCl}$ to synthesize benzaldehyde is called:",
    options: [
      "Etard reaction",
      "Stephen reaction",
      "Gattermann-Koch reaction",
      "Rosenmund reduction",
    ],
    correctIndex: 2,
    explanation:
      "In the Gattermann-Koch reaction, benzene reacts with $\\text{CO}$ and $\\text{HCl}$ in the presence of anhydrous $\\text{AlCl}_3$ and $\\text{CuCl}$ to yield benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$).",
    difficulty: "Easy",
    topic: "Nucleophilic Addition & Tollens",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-08-08",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Addition of water to propyne ($\\text{CH}_3\\text{--C}\\equiv\\text{CH}$) in the presence of mercuric sulphate ($\\text{HgSO}_4$) and dilute $\\text{H}_2\\text{SO}_4$ at $333\\text{ K}$ yields:",
    options: [
      "Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)",
      "Propan-$1$-ol ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}$)",
      "Propanoic acid ($\\text{CH}_3\\text{CH}_2\\text{COOH}$)",
      "Propanone ($\\text{CH}_3\\text{COCH}_3$)",
    ],
    correctIndex: 3,
    explanation:
      "Hydration of propyne follows Markovnikov's rule to form the enol intermediate $\\text{CH}_3\\text{--C(OH)=CH}_2$, which rapidly tautomerizes to the more stable ketone, propanone ($\\text{CH}_3\\text{COCH}_3$). (Only ethyne gives an aldehyde, ethanal).",
    difficulty: "Easy",
    topic: "Nucleophilic Addition & Tollens",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-08-09",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Ethanoic acid ($\\text{CH}_3\\text{COOH}$, molar mass $= 60\\text{ g mol}^{-1}$) exhibits an apparent molar mass of $120\\text{ g mol}^{-1}$ in the vapour phase or in aprotic solvents such as benzene because:",
    options: [
      "Two molecules associate to form a cyclic dimer via intermolecular hydrogen bonding",
      "It undergoes complete dehydration to form acetic anhydride",
      "It polymerizes covalently into a polyester chain",
      "It dissociates into $\\text{CH}_3\\text{COO}^-$ and $\\text{H}^+$ ions",
    ],
    correctIndex: 0,
    explanation:
      "Carboxylic acids exist as stable eight-membered cyclic dimers in aprotic solvents like benzene and in the vapour phase due to strong intermolecular hydrogen bonding between the $\\text{--COOH}$ groups, doubling the effective molar mass ($i = 0.5$, $M_{\\text{obs}} = 120\\text{ g mol}^{-1}$).",
    difficulty: "Easy",
    topic: "Acidity of Carboxylic Acids",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-08-10",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Which reducing agent selectively reduces alkyl nitriles ($\\text{R--CN}$) or esters ($\\text{R--COOR}'$) to aldehydes (upon subsequent hydrolysis) without reducing carbon-carbon double bonds?",
    options: [
      "$\\text{LiAlH}_4$",
      "Diisobutylaluminium hydride ($\\text{DIBAL-H}$)",
      "$\\text{H}_2 / \\text{Raney Ni}$",
      "Red $\\text{P} / \\text{HI}$",
    ],
    correctIndex: 1,
    explanation:
      "$\\text{DIBAL-H}$ ($\\text{AlH(i-Bu)}_2$) selectively reduces nitriles and esters (at low temperature, followed by $\\text{H}_2\\text{O}$) to aldehydes while leaving isolated $\\text{C=C}$ double bonds intact. $\\text{LiAlH}_4$ would reduce them all the way to amines or alcohols.",
    difficulty: "Moderate",
    topic: "Nucleophilic Addition & Tollens",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-08-11",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Why is the reaction of aldehydes and methyl ketones with saturated aqueous sodium hydrogensulphite ($\\text{NaHSO}_3$) widely used for their separation and purification from non-carbonyl compounds?",
    options: [
      "The carbonyl compound converts irreversibly into a volatile gas",
      "It forms a bright red precipitate only with ketones",
      "It forms a crystalline bisulphite adduct that can be filtered and regenerated back to the pure carbonyl compound with dilute acid or alkali",
      "Non-carbonyl impurities dissolve selectively in $\\text{NaHSO}_3$ while aldehydes float as an oil",
    ],
    correctIndex: 2,
    explanation:
      "Aldehydes and unhindered methyl ketones undergo reversible nucleophilic addition with $\\text{NaHSO}_3$ to form crystalline bisulphite addition compounds. Filtering the crystals separates them from non-carbonyl impurities, and treating with dilute mineral acid or $\\text{NaOH}$ regenerates the pure carbonyl compound.",
    difficulty: "Moderate",
    topic: "Nucleophilic Addition & Tollens",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-08-12",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$) does NOT undergo Friedel-Crafts alkylation or acylation because:",
    options: [
      "The $\\text{--COOH}$ group is strongly activating and causes poly-substitution",
      "Benzoic acid is insoluble in all organic solvents",
      "The $\\text{--COOH}$ group is ortho/para-directing and blocks the meta position",
      "The carboxyl group is strongly ring-deactivating and coordinates with the Lewis acid catalyst $\\text{AlCl}_3$",
    ],
    correctIndex: 3,
    explanation:
      "The $\\text{--COOH}$ group strongly deactivates the benzene ring towards electrophilic attack ($-M$ and $-I$ effects), and the acidic/basic oxygen of the carboxyl group reacts/coordinates with the catalyst $\\text{AlCl}_3$, rendering it inactive.",
    difficulty: "Moderate",
    topic: "Acidity of Carboxylic Acids",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-08-13",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "During the nucleophilic addition-elimination reaction of aldehydes and ketones with ammonia derivatives ($\\text{H}_2\\text{N--Z}$, such as hydroxylamine or semicarbazide), why must the $\\text{pH}$ be carefully maintained mildly acidic ($\\text{pH} \\approx 3.5$)?",
    options: [
      "Mild acid protonates the carbonyl oxygen to enhance electrophilicity, whereas excess acid protonates $\\text{H}_2\\text{N--Z}$ and destroys its nucleophilicity",
      "The product hydrazone or oxime decomposes spontaneously in neutral water",
      "Carbonyl compounds exist exclusively in their enol form at $\\text{pH} = 7$",
      "Acid is required only to dissolve the final precipitate",
    ],
    correctIndex: 0,
    explanation:
      "At $\\text{pH} \\approx 3.5$, sufficient $\\text{H}^+$ is present to protonate the carbonyl oxygen (increasing positive charge on carbonyl carbon), while not enough acid is present to convert all of the weakly basic nucleophile $\\text{H}_2\\text{N--Z}$ into its unreactive protonated form $\\text{H}_3\\text{N}^+\\text{--Z}$.",
    difficulty: "Moderate",
    topic: "Nucleophilic Addition & Tollens",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-08-14",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "During Kolbe's electrolysis of a concentrated aqueous solution of sodium ethanoate ($\\text{CH}_3\\text{COONa}$), what are the gases/products liberated at the anode?",
    options: [
      "Methane ($\\text{CH}_4$) and $\\text{H}_2$",
      "Ethane ($\\text{C}_2\\text{H}_6$) and $\\text{CO}_2$",
      "Ethene ($\\text{C}_2\\text{H}_4$) and $\\text{O}_2$",
      "Ethane ($\\text{C}_2\\text{H}_6$) and $\\text{H}_2$",
    ],
    correctIndex: 1,
    explanation:
      "In Kolbe's electrolysis of $\\text{CH}_3\\text{COONa(aq)}$, acetate ions are oxidized at the anode: $2\\text{CH}_3\\text{COO}^- \\rightarrow 2\\text{CH}_3^\\bullet + 2\\text{CO}_2 + 2e^-$, and the methyl radicals couple to form ethane ($\\text{CH}_3\\text{--CH}_3$). Thus, ethane and $\\text{CO}_2$ evolve at the anode (while $\\text{H}_2$ evolves at the cathode).",
    difficulty: "Tricky",
    topic: "Acidity of Carboxylic Acids",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-08-15",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Arrange the following carboxylic acids in decreasing order of acidic strength in water: I. Methanoic acid ($\\text{HCOOH}$), II. Ethanoic acid ($\\text{CH}_3\\text{COOH}$), III. Benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$), IV. Phenylacetic acid ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{COOH}$).",
    options: [
      "$\\text{III} > \\text{I} > \\text{IV} > \\text{II}$",
      "$\\text{I} > \\text{IV} > \\text{III} > \\text{II}$",
      "$\\text{I} > \\text{III} > \\text{IV} > \\text{II}$",
      "$\\text{III} > \\text{IV} > \\text{I} > \\text{II}$",
    ],
    correctIndex: 2,
    explanation:
      "Comparing $pK_a$ values: $\\text{HCOOH}$ ($pK_a = 3.75$) is stronger than $\\text{C}_6\\text{H}_5\\text{COOH}$ ($pK_a = 4.19$) because the phenyl group exerts a slight $+R$ effect into $\\text{--COOH}$ (and $\\text{H}$ has no $+I$). $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{COOH}$ ($pK_a = 4.31$) is stronger than $\\text{CH}_3\\text{COOH}$ ($pK_a = 4.76$) due to the $-I$ effect of the $sp^2$ phenyl ring. Order: $\\text{I} > \\text{III} > \\text{IV} > \\text{II}$.",
    difficulty: "Tricky",
    topic: "Acidity of Carboxylic Acids",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-08-16",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Identify the final organic product $Z$ in the reaction sequence: $\\text{C}_6\\text{H}_5\\text{MgBr} \\xrightarrow{\\text{(i) }\\text{CO}_2\\text{ (dry ice), (ii) }\\text{H}_3\\text{O}^+} X \\xrightarrow{\\text{SOCl}_2} Y \\xrightarrow{\\text{H}_2 / \\text{Pd--BaSO}_4} Z$.",
    options: [
      "Benzyl alcohol ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}$)",
      "Acetophenone ($\\text{C}_6\\text{H}_5\\text{COCH}_3$)",
      "Benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$)",
      "Benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$)",
    ],
    correctIndex: 3,
    explanation:
      "Phenylmagnesium bromide reacts with dry ice ($\\text{CO}_2$) followed by acidification to yield benzoic acid ($X = \\text{C}_6\\text{H}_5\\text{COOH}$). Reaction with $\\text{SOCl}_2$ converts it to benzoyl chloride ($Y = \\text{C}_6\\text{H}_5\\text{COCl}$), which undergoes Rosenmund reduction with $\\text{H}_2 / \\text{Pd--BaSO}_4$ to form benzaldehyde ($Z = \\text{C}_6\\text{H}_5\\text{CHO}$).",
    difficulty: "Tricky",
    topic: "Nucleophilic Addition & Tollens",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 9: AMINES (chem-9)
  // ============================================================================
  {
    id: "OUT-CHEM-09-07",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "What are the hybridisation state of the nitrogen atom and the molecular geometry of trimethylamine, $(\\text{CH}_3)_3\\text{N}$?",
    options: [
      "$sp^3$ hybridised, pyramidal geometry",
      "$sp^2$ hybridised, trigonal planar geometry",
      "$sp^3$ hybridised, tetrahedral geometry with $109.5^\\circ$ bond angle",
      "$sp$ hybridised, linear geometry",
    ],
    correctIndex: 0,
    explanation:
      "In trimethylamine, nitrogen has three $\\text{C--N}$ $\\sigma$-bonds and one lone pair (steric number $4$), so it is $sp^3$ hybridised. Due to lone-pair–bond-pair repulsion, the geometry is pyramidal with a $\\text{C--N--C}$ bond angle of about $108^\\circ$.",
    difficulty: "Easy",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-09-08",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Reduction of ethanamide ($\\text{CH}_3\\text{CONH}_2$) with $\\text{LiAlH}_4$ in dry ether followed by hydrolysis yields:",
    options: [
      "Methanamine ($\\text{CH}_3\\text{NH}_2$)",
      "Ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$)",
      "Ethanoic acid ($\\text{CH}_3\\text{COOH}$)",
      "Ethanenitrile ($\\text{CH}_3\\text{CN}$)",
    ],
    correctIndex: 1,
    explanation:
      "Lithium aluminium hydride ($\\text{LiAlH}_4$) reduces amides directly to primary amines containing the SAME number of carbon atoms: $\\text{CH}_3\\text{CONH}_2 \\xrightarrow{\\text{(i) }\\text{LiAlH}_4,\\ \\text{(ii) }\\text{H}_2\\text{O}} \\text{CH}_3\\text{CH}_2\\text{NH}_2$ (unlike Hofmann bromamide degradation, which yields one fewer carbon).",
    difficulty: "Easy",
    topic: "Gabriel Phthalimide & Hofmann Bromamide",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-09-09",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$) is practically insoluble in water, yet it dissolves readily in dilute hydrochloric acid ($\\text{HCl}$) because:",
    options: [
      "Hydrochloric acid oxidizes aniline into water-soluble phenol",
      "Aniline undergoes electrophilic chlorination to form soluble $p$-chloroaniline",
      "It reacts with $\\text{HCl}$ to form the ionic, water-soluble salt anilinium chloride ($\\text{C}_6\\text{H}_5\\text{NH}_3^+\\text{Cl}^-$)",
      "Concentrated acid breaks the aromatic benzene ring",
    ],
    correctIndex: 2,
    explanation:
      "Aniline has a large hydrophobic phenyl group making it nearly insoluble in neutral water. As a base, it accepts a proton from $\\text{HCl}$ to form the ionic salt anilinium chloride ($\\text{C}_6\\text{H}_5\\text{NH}_3^+\\text{Cl}^-$), which is strongly hydrated and soluble in water.",
    difficulty: "Easy",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-09-10",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Arrange the following isomeric amines (each having molar mass $59\\text{ g mol}^{-1}$) in decreasing order of their boiling points: I. Propan-$1$-amine, II. $N$-Methylethanamine, III. $N,N$-Dimethylmethanamine.",
    options: [
      "$\\text{III} > \\text{II} > \\text{I}$",
      "$\\text{II} > \\text{I} > \\text{III}$",
      "$\\text{I} > \\text{III} > \\text{II}$",
      "$\\text{I} > \\text{II} > \\text{III}$",
    ],
    correctIndex: 3,
    explanation:
      "Boiling point of isomeric amines follows the extent of intermolecular $\\text{N--H}\\cdots\\text{N}$ hydrogen bonding: primary amines (two $\\text{N--H}$ bonds) $>$ secondary amines (one $\\text{N--H}$ bond) $>$ tertiary amines (zero $\\text{N--H}$ bonds). Hence, $\\text{I} > \\text{II} > \\text{III}$.",
    difficulty: "Moderate",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-09-11",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "What happens when a primary aliphatic amine such as ethanamine ($\\text{C}_2\\text{H}_5\\text{NH}_2$) is treated with nitrous acid ($\\text{NaNO}_2 + \\text{HCl}$) at $273\\text{--}278\\text{ K}$?",
    options: [
      "An unstable aliphatic diazonium salt forms and immediately decomposes with evolution of $\\text{N}_2$ gas to give ethanol",
      "A stable ethanediazonium chloride salt crystallizes out of solution",
      "A yellow oily $N$-nitrosoamine separates out",
      "No reaction takes place at $273\\text{--}278\\text{ K}$",
    ],
    correctIndex: 0,
    explanation:
      "Unlike aromatic diazonium salts (which are resonance-stabilized), aliphatic diazonium salts are extremely unstable even at $273\\text{--}278\\text{ K}$ and liberate $\\text{N}_2$ gas quantitatively to yield the corresponding alcohol (ethanol).",
    difficulty: "Moderate",
    topic: "Diazonium Salts & Coupling",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-09-12",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Converting benzenediazonium chloride into chlorobenzene by treating it with copper powder and concentrated $\\text{HCl}$ is known as:",
    options: [
      "Sandmeyer reaction",
      "Gattermann reaction",
      "Balz-Schiemann reaction",
      "Carbylamine reaction",
    ],
    correctIndex: 1,
    explanation:
      "Using copper powder in the presence of the corresponding halogen acid ($\\text{HCl}$ or $\\text{HBr}$) to convert a diazonium salt to an aryl halide is the Gattermann reaction (whereas using $\\text{Cu}_2\\text{Cl}_2$ or $\\text{Cu}_2\\text{Br}_2$ is the Sandmeyer reaction).",
    difficulty: "Moderate",
    topic: "Diazonium Salts & Coupling",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-09-13",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Heating aniline with concentrated sulphuric acid at $453\\text{--}473\\text{ K}$ produces sulphanilic acid ($4$-aminobenzenesulphonic acid) as the major product. In the solid state, sulphanilic acid exists predominantly as:",
    options: [
      "A volatile low-melting liquid",
      "Anilinium hydrogensulphate",
      "A high-melting dipolar zwitterion ($^+\\text{H}_3\\text{N--C}_6\\text{H}_4\\text{--SO}_3^-$)",
      "A covalent $N$-sulphonyl dimer",
    ],
    correctIndex: 2,
    explanation:
      "Sulphanilic acid contains both a strongly acidic $\\text{--SO}_3\\text{H}$ group and a basic $\\text{--NH}_2$ group. Internal proton transfer yields a dipolar zwitterion ($^+\\text{H}_3\\text{N--C}_6\\text{H}_4\\text{--SO}_3^-$).",
    difficulty: "Moderate",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-09-14",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Arrange the following amines in increasing order of basic strength in aqueous solution: I. $p$-Nitroaniline, II. Aniline, III. $p$-Toluidine ($4$-methylaniline), IV. Benzylamine ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$).",
    options: [
      "$\\text{IV} < \\text{III} < \\text{II} < \\text{I}$",
      "$\\text{I} < \\text{II} < \\text{IV} < \\text{III}$",
      "$\\text{II} < \\text{I} < \\text{III} < \\text{IV}$",
      "$\\text{I} < \\text{II} < \\text{III} < \\text{IV}$",
    ],
    correctIndex: 3,
    explanation:
      "In $p$-nitroaniline (I), the strong $-M$ and $-I$ effects of $\\text{--NO}_2$ drastically reduce basicity compared to aniline (II). In $p$-toluidine (III), the electron-donating $+I$/hyperconjugative $\\text{--CH}_3$ group increases basicity over aniline. In benzylamine (IV), the nitrogen lone pair is not delocalized into the benzene ring, making it much more basic than all three arylamines. Thus: $\\text{I} < \\text{II} < \\text{III} < \\text{IV}$.",
    difficulty: "Tricky",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-09-15",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "An organic amine $X$ reacts completely with excess acetyl chloride ($\\text{CH}_3\\text{COCl}$) to form an acetylated derivative whose molar mass is $84\\text{ g mol}^{-1}$ greater than that of $X$. What type of amine is $X$?",
    options: [
      "A secondary amine ($\\text{R}_2\\text{NH}$)",
      "A tertiary amine ($\\text{R}_3\\text{N}$)",
      "A primary amine ($\\text{R--NH}_2$)",
      "A quaternary ammonium salt ($\\text{R}_4\\text{N}^+\\text{Cl}^-$)",
    ],
    correctIndex: 2,
    explanation:
      "Each replaceable $\\text{--H}$ atom on nitrogen replaced by an acetyl group ($\\text{--COCH}_3$, mass $43$) increases the molar mass by $43 - 1 = 42\\text{ g mol}^{-1}$. Since the net increase is $84 = 2 \\times 42\\text{ g mol}^{-1}$, two $\\text{N--H}$ hydrogens were replaced, meaning $X$ is a primary amine ($\\text{R--NH}_2$).",
    difficulty: "Tricky",
    topic: "Gabriel Phthalimide & Hofmann Bromamide",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-09-16",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "An amine $A$ ($\\text{C}_3\\text{H}_9\\text{N}$) reacts with benzenesulphonyl chloride ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$) to form a solid sulphonamide $B$ that is insoluble in aqueous $\\text{KOH}$. Further, heating $A$ with $\\text{CHCl}_3$ and ethanolic $\\text{KOH}$ produces no foul-smelling isocyanide. Identify $A$.",
    options: [
      "Propan-$1$-amine",
      "Propan-$2$-amine",
      "$N,N$-Dimethylmethanamine",
      "$N$-Methylethanamine",
    ],
    correctIndex: 3,
    explanation:
      "Primary amines give $\\text{KOH}$-soluble sulphonamides and a positive carbylamine test, while tertiary amines do not react with Hinsberg's reagent to form a sulphonamide. Only a secondary amine reacts with $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$ to yield an $N,N$-dialkylsulphonamide lacking an acidic $\\text{N--H}$ proton (hence insoluble in $\\text{KOH}$) and gives a negative carbylamine test. Thus, $A$ is $N$-methylethanamine ($\\text{CH}_3\\text{CH}_2\\text{NHCH}_3$).",
    difficulty: "Tricky",
    topic: "Gabriel Phthalimide & Hofmann Bromamide",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 10: BIOMOLECULES (chem-10)
  // ============================================================================
  {
    id: "OUT-CHEM-10-07",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Which polysaccharide is the predominant structural constituent of plant cell walls and consists of straight, unbranched chains of $\\beta$-D-glucose units joined by $\\text{C1--C4}$ glycosidic linkages?",
    options: ["Cellulose", "Amylose", "Glycogen", "Amylopectin"],
    correctIndex: 0,
    explanation:
      "Cellulose is a straight-chain polysaccharide composed exclusively of $\\beta$-D-glucose units linked by $\\beta\\text{-(1}\\rightarrow\\text{4)}$ glycosidic bonds between $\\text{C1}$ of one glucose unit and $\\text{C4}$ of the next.",
    difficulty: "Easy",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-10-08",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Which of the following naturally occurring $\\alpha$-amino acids is an ESSENTIAL amino acid (must be obtained through the diet because it cannot be synthesized by the human body)?",
    options: ["Glycine", "Valine", "Alanine", "Glutamic acid"],
    correctIndex: 1,
    explanation:
      "Valine (along with leucine, isoleucine, lysine, methionine, phenylalanine, threonine, tryptophan, histidine, and arginine) is an essential amino acid, whereas glycine, alanine, and glutamic acid can be synthesized in the human body.",
    difficulty: "Easy",
    topic: "Amino Acids & Proteins",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-10-09",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Deficiency of Vitamin $\\text{D}$ and Vitamin $\\text{K}$ in the human diet respectively leads to:",
    options: [
      "Night blindness and scurvy",
      "Beriberi and cheilosis",
      "Rickets (bone deformities in children) and increased blood clotting time",
      "Pernicious anaemia and muscular weakness",
    ],
    correctIndex: 2,
    explanation:
      "Vitamin $\\text{D}$ regulates calcium/phosphorus metabolism, and its deficiency causes rickets in children and osteomalacia in adults. Vitamin $\\text{K}$ is essential for blood coagulation, so its deficiency increases blood clotting time.",
    difficulty: "Easy",
    topic: "Vitamins & Nucleic Acids",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-10-10",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Lactose (milk sugar) is a reducing disaccharide formed by which pair of monosaccharide units and glycosidic linkage?",
    options: [
      "$\\alpha$-D-glucose and $\\beta$-D-fructose linked by $\\text{C1--C2}$",
      "Two $\\alpha$-D-glucose units linked by $\\text{C1--C4}$",
      "Two $\\beta$-D-galactose units linked by $\\text{C1--C6}$",
      "$\\beta$-D-galactose and $\\beta$-D-glucose linked between $\\text{C1}$ of galactose and $\\text{C4}$ of glucose",
    ],
    correctIndex: 3,
    explanation:
      "Lactose is composed of $\\beta$-D-galactose and $\\beta$-D-glucose joined by a $\\beta$-glycosidic linkage between $\\text{C1}$ of galactose and $\\text{C4}$ of glucose. Because the $\\text{C1}$ hemiacetal group of the glucose unit remains free, lactose is a reducing sugar.",
    difficulty: "Moderate",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-10-11",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "The secondary structures of proteins—specifically the $\\alpha$-helix and $\\beta$-pleated sheet—are primarily stabilized by:",
    options: [
      "Hydrogen bonds between the carbonyl oxygen ($>\\text{C=O}$) and amide $\\text{--NH--}$ groups along the polypeptide backbone",
      "Disulphide linkages ($\\text{--S--S--}$) between adjacent cysteine residues",
      "Ionic salt bridges between acidic and basic side chains",
      "Phosphodiester linkages between neighbouring amino acids",
    ],
    correctIndex: 0,
    explanation:
      "Secondary structure refers to the regular folding of the polypeptide backbone due to hydrogen bonding between $>\\text{C=O}$ and $\\text{--NH--}$ groups (intramolecular in the $\\alpha$-helix; intermolecular between adjacent strands in the $\\beta$-pleated sheet).",
    difficulty: "Moderate",
    topic: "Amino Acids & Proteins",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-10-12",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Chemically, how does a nucleotide differ from a nucleoside in nucleic acids (DNA and RNA)?",
    options: [
      "A nucleoside contains a pyrimidine base, whereas a nucleotide contains only a purine base",
      "A nucleotide consists of a nucleoside linked to a phosphoric acid (phosphate) group at the $5'$-position of the pentose sugar",
      "A nucleoside has deoxyribose sugar, whereas a nucleotide always has ribose sugar",
      "A nucleotide lacks a nitrogenous base",
    ],
    correctIndex: 1,
    explanation:
      "A nucleoside is formed by attaching a nitrogenous base to the $1'$-position of a pentose sugar. When this nucleoside is additionally esterified with phosphoric acid at the $5'$-position of the sugar, it becomes a nucleotide.",
    difficulty: "Moderate",
    topic: "Vitamins & Nucleic Acids",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-10-13",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Identify the pentose sugar moieties present in RNA and DNA respectively:",
    options: [
      "$\\alpha$-D-ribose in RNA and $\\alpha$-D-2-deoxyribose in DNA",
      "$\\beta$-D-2-deoxyribose in RNA and $\\beta$-D-ribose in DNA",
      "$\\beta$-D-ribose in RNA and $\\beta$-D-2-deoxyribose in DNA",
      "$\\beta$-D-fructofuranose in RNA and $\\beta$-D-glucopyranose in DNA",
    ],
    correctIndex: 2,
    explanation:
      "Complete hydrolysis of nucleic acids yields a pentose sugar: $\\beta$-D-ribose in RNA (ribonucleic acid) and $\\beta$-D-$2$-deoxyribose in DNA (deoxyribonucleic acid).",
    difficulty: "Moderate",
    topic: "Vitamins & Nucleic Acids",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-10-14",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Among the following $\\alpha$-amino acids, which one is classified as a BASIC amino acid (contains more amino groups than carboxyl groups in its structure)?",
    options: ["Aspartic acid", "Glutamic acid", "Cysteine", "Lysine"],
    correctIndex: 3,
    explanation:
      "Lysine has two amino ($\\text{--NH}_2$) groups (one $\\alpha$-amino and one $\\varepsilon$-amino in its side chain) and one carboxyl ($\\text{--COOH}$) group, making it basic. Aspartic acid and glutamic acid are acidic (two $\\text{--COOH}$ groups), while cysteine is neutral.",
    difficulty: "Tricky",
    topic: "Amino Acids & Proteins",
    source: "Outside PYQ Challenge",
  },
  {
    id: "OUT-CHEM-10-15",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "How many chiral (asymmetric) carbon centres are present in the open-chain structure of D-$(+)$-glucose versus the cyclic Haworth structure of $\\alpha$-D-$(+)$-glucopyranose?",
    options: [
      "$4$ in open-chain D-glucose and $5$ in cyclic $\\alpha$-D-glucopyranose",
      "$4$ in open-chain D-glucose and $4$ in cyclic $\\alpha$-D-glucopyranose",
      "$5$ in open-chain D-glucose and $6$ in cyclic $\\alpha$-D-glucopyranose",
      "$3$ in open-chain D-glucose and $4$ in cyclic $\\alpha$-D-glucopyranose",
    ],
    correctIndex: 0,
    explanation:
      "In open-chain D-glucose, carbons $\\text{C2}, \\text{C3}, \\text{C4},$ and $\\text{C5}$ are asymmetric ($4$ chiral centres; $\\text{C1}$ is achiral $\\text{--CHO}$). Upon cyclization to $\\alpha$-D-glucopyranose, $\\text{C1}$ converts into a chiral hemiacetal carbon (the anomeric carbon), giving $5$ chiral centres ($\\text{C1--C5}$).",
    difficulty: "Tricky",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-10-16",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "In the cyclic Haworth structure of D-$(-)$-fructofuranose, the intramolecular hemiketal ring is formed between which two carbons, and how many atoms make up the ring?",
    options: [
      "Between $\\text{C1}$ and $\\text{C5}$, forming a $6$-membered ring",
      "Between $\\text{C2}$ and $\\text{C5}$, forming a $5$-membered ring",
      "Between $\\text{C2}$ and $\\text{C6}$, forming a $6$-membered ring",
      "Between $\\text{C1}$ and $\\text{C4}$, forming a $5$-membered ring",
    ],
    correctIndex: 1,
    explanation:
      "D-Fructose is a ketohexose with its carbonyl group at $\\text{C2}$. Cyclization occurs via addition of the $\\text{--OH}$ group at $\\text{C5}$ to the $\\text{C2}$ carbonyl, forming a $5$-membered furanose ring ($4$ carbons $\\text{C2--C5}$ and $1$ oxygen atom) called D-$(-)$-fructofuranose.",
    difficulty: "Tricky",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "Outside Bank Exclusive",
  },
];
