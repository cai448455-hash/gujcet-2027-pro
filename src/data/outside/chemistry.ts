import { Question } from '../../types/exam';

export const OUTSIDE_CHEMISTRY: Question[] = [
  // ============================================================================
  // CHAPTER 1: SOLUTIONS (chem-1)
  // ============================================================================
  {
    id: "OUT-CHEM-01-01",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "What is the mole fraction of ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$, molar mass $= 46\\text{ g mol}^{-1}$) in an aqueous solution containing $46\\text{ g}$ of ethanol and $72\\text{ g}$ of water ($\\text{H}_2\\text{O}$, molar mass $= 18\\text{ g mol}^{-1}$)?",
    options: ["$0.20$", "$0.25$", "$0.80$", "$0.10$"],
    correctIndex: 0,
    explanation:
      "Moles of ethanol $= \\frac{46}{46} = 1\\text{ mol}$ and moles of water $= \\frac{72}{18} = 4\\text{ mol}$. Total moles $= 1 + 4 = 5\\text{ mol}$. Hence, mole fraction of ethanol $x_{\\text{ethanol}} = \\frac{1}{5} = 0.20$.",
    difficulty: "Easy",
    topic: "Molarity, Molality & Henry Law",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-01-02",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "At constant temperature and pressure, a binary liquid mixture of benzene and toluene forms an ideal solution. Which thermodynamic relation holds true for this mixing process?",
    options: [
      "$\\Delta_{\\text{mix}}H > 0$ and $\\Delta_{\\text{mix}}V = 0$",
      "$\\Delta_{\\text{mix}}H < 0$ and $\\Delta_{\\text{mix}}S < 0$",
      "$\\Delta_{\\text{mix}}H = 0$ and $\\Delta_{\\text{mix}}V = 0$",
      "$\\Delta_{\\text{mix}}G > 0$ and $\\Delta_{\\text{mix}}V < 0$",
    ],
    correctIndex: 2,
    explanation:
      "For an ideal solution, intermolecular interactions between unlike molecules ($A\\text{--}B$) are identical to those between like molecules ($A\\text{--}A$ and $B\\text{--}B$). Therefore, $\\Delta_{\\text{mix}}H = 0$ and $\\Delta_{\\text{mix}}V = 0$ (while $\\Delta_{\\text{mix}}S > 0$ and $\\Delta_{\\text{mix}}G < 0$).",
    difficulty: "Easy",
    topic: "Raoult's Law & Azeotropes",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-01-03",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "The Henry's law constant ($K_H$) for nitrogen gas ($\\text{N}_2$) in water at a certain temperature is $1.0 \\times 10^5\\text{ bar}$. If $\\text{N}_2$ is bubbled at a partial pressure of $5\\text{ bar}$ through $20\\text{ moles}$ of water, approximately how many millimoles of $\\text{N}_2$ dissolve?",
    options: ["$0.5\\text{ mmol}$", "$1.0\\text{ mmol}$", "$2.0\\text{ mmol}$", "$5.0\\text{ mmol}$"],
    correctIndex: 1,
    explanation:
      "By Henry's law, $p = K_H x \\implies x_{\\text{N}_2} = \\frac{5}{1.0 \\times 10^5} = 5 \\times 10^{-5}$. Since $n_{\\text{N}_2} \\ll 20$, $n_{\\text{N}_2} \\approx x_{\\text{N}_2} \\times n_{\\text{H}_2\\text{O}} = 5 \\times 10^{-5} \\times 20 = 1.0 \\times 10^{-3}\\text{ mol} = 1.0\\text{ mmol}$.",
    difficulty: "Moderate",
    topic: "Molarity, Molality & Henry Law",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-01-04",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "A $0.2\\text{ m}$ aqueous solution of a weak monobasic acid $\\text{HX}$ freezes at $-0.4464^\\circ\\text{C}$. Given $K_f$ for water $= 1.86\\text{ K kg mol}^{-1}$, what is the percentage degree of dissociation ($\\alpha$) of $\\text{HX}$?",
    options: ["$10\\%$", "$15\\%$", "$25\\%$", "$20\\%$"],
    correctIndex: 3,
    explanation:
      "Depression in freezing point $\\Delta T_f = 0 - (-0.4464) = 0.4464\\text{ K}$. Using $\\Delta T_f = i \\cdot K_f \\cdot m$, we get $0.4464 = i \\times 1.86 \\times 0.2 = 0.372\\,i \\implies i = 1.20$. For $\\text{HX} \\rightleftharpoons \\text{H}^+ + \\text{X}^-$, $i = 1 + \\alpha \\implies \\alpha = 0.20 = 20\\%$.",
    difficulty: "Moderate",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-01-05",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "An ideal binary mixture of two volatile liquids $P$ ($p_P^\\circ = 300\\text{ mm Hg}$) and $Q$ ($p_Q^\\circ = 600\\text{ mm Hg}$) has a liquid-phase mole fraction $x_P = 0.50$. What is the mole fraction of $P$ in the vapour phase ($y_P$) in equilibrium with this liquid?",
    options: ["$0.333$", "$0.500$", "$0.667$", "$0.250$"],
    correctIndex: 0,
    explanation:
      "Partial pressures are $p_P = x_P p_P^\\circ = 0.50 \\times 300 = 150\\text{ mm Hg}$ and $p_Q = x_Q p_Q^\\circ = 0.50 \\times 600 = 300\\text{ mm Hg}$. Total pressure $p_{\\text{total}} = 150 + 300 = 450\\text{ mm Hg}$. Thus, $y_P = \\frac{p_P}{p_{\\text{total}}} = \\frac{150}{450} = \\frac{1}{3} \\approx 0.333$.",
    difficulty: "Tricky",
    topic: "Raoult's Law & Azeotropes",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-01-06",
    subject: "chemistry",
    chapterId: "chem-1",
    question:
      "When $0.1\\text{ mol}$ of potassium ferrocyanide, $\\text{K}_4[\\text{Fe(CN)}_6]$, is dissolved in $1\\text{ kg}$ of water, it undergoes $80\\%$ dissociation into $\\text{K}^+$ and $[\\text{Fe(CN)}_6]^{4-}$ ions. What is the elevation in boiling point ($\\Delta T_b$) of the solution? (Given $K_b$ for water $= 0.52\\text{ K kg mol}^{-1}$)",
    options: ["$0.0520\\text{ K}$", "$0.2080\\text{ K}$", "$0.2184\\text{ K}$", "$0.2600\\text{ K}$"],
    correctIndex: 2,
    explanation:
      "$\\text{K}_4[\\text{Fe(CN)}_6] \\rightarrow 4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$ gives $n = 5$ ions per formula unit. For $\\alpha = 0.80$, $i = 1 + (n - 1)\\alpha = 1 + (5 - 1)(0.80) = 4.2$. Therefore, $\\Delta T_b = i \\cdot K_b \\cdot m = 4.2 \\times 0.52 \\times 0.1 = 0.2184\\text{ K}$.",
    difficulty: "Tricky",
    topic: "Colligative Properties & van’t Hoff Factor",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 2: ELECTROCHEMISTRY (chem-2)
  // ============================================================================
  {
    id: "OUT-CHEM-02-01",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Which of the following statements accurately describes a $\\text{H}_2\\text{--O}_2$ fuel cell?",
    options: [
      "It burns hydrogen thermally and converts heat energy into electrical energy",
      "Hydrogen is oxidized at the anode and oxygen is reduced at the cathode using aqueous $\\text{NaOH}$ or $\\text{KOH}$ electrolyte",
      "It requires periodic recharging using an external DC power supply",
      "Its net cell reaction forms hydrogen peroxide as the final waste product",
    ],
    correctIndex: 1,
    explanation:
      "In a $\\text{H}_2\\text{--O}_2$ fuel cell, $\\text{H}_2$ and $\\text{O}_2$ are continuously fed through porous carbon electrodes into concentrated aqueous $\\text{NaOH}$ or $\\text{KOH}$. $\\text{H}_2$ is oxidized at the anode and $\\text{O}_2$ is reduced at the cathode, producing water and electrical energy directly.",
    difficulty: "Easy",
    topic: "Faraday Laws & Batteries",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-02-02",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "For a strong electrolyte such as $\\text{KCl}$, the variation of molar conductivity ($\\Lambda_m$) with molar concentration ($c$) is given by $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$. When $\\Lambda_m$ is plotted against $\\sqrt{c}$, the y-intercept equals:",
    options: ["$-A$", "$1/\\Lambda_m^\\circ$", "$A$", "$\\Lambda_m^\\circ$"],
    correctIndex: 3,
    explanation:
      "Comparing $\\Lambda_m = -A\\sqrt{c} + \\Lambda_m^\\circ$ with the straight-line equation $y = mx + b$, the slope is $-A$ and the y-intercept (at $\\sqrt{c} = 0$, i.e., infinite dilution) is $\\Lambda_m^\\circ$, the limiting molar conductivity.",
    difficulty: "Easy",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-02-03",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Calculate the standard Gibbs free energy change ($\\Delta_r G^\\circ$) for the reaction $\\text{Mg(s)} + \\text{Cu}^{2+}\\text{(aq)} \\rightarrow \\text{Mg}^{2+}\\text{(aq)} + \\text{Cu(s)}$, given $E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2.36\\text{ V}$, $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$, and $1\\text{ F} = 96500\\text{ C mol}^{-1}$.",
    options: [
      "$-521.1\\text{ kJ mol}^{-1}$",
      "$-260.55\\text{ kJ mol}^{-1}$",
      "$-389.86\\text{ kJ mol}^{-1}$",
      "$+521.1\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 0,
    explanation:
      "$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 0.34 - (-2.36) = 2.70\\text{ V}$. With $n = 2$ electrons transferred, $\\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}} = -2 \\times 96500 \\times 2.70 = -521100\\text{ J mol}^{-1} = -521.1\\text{ kJ mol}^{-1}$.",
    difficulty: "Moderate",
    topic: "Nernst Equation & Cell EMF",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-02-04",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Two electrolytic cells containing aqueous $\\text{AgNO}_3$ and aqueous $\\text{NiSO}_4$ are connected in series. If $10.8\\text{ g}$ of silver ($\\text{Ag} = 108\\text{ g mol}^{-1}$) is deposited at the cathode of the first cell, what mass of nickel ($\\text{Ni} = 58.7\\text{ g mol}^{-1}$) is deposited in the second cell?",
    options: ["$5.870\\text{ g}$", "$1.468\\text{ g}$", "$2.935\\text{ g}$", "$10.80\\text{ g}$"],
    correctIndex: 2,
    explanation:
      "By Faraday's second law, the same number of equivalents is deposited in both cells. Equivalents of $\\text{Ag} = \\frac{10.8}{108} = 0.1\\text{ eq}$. For $\\text{Ni}^{2+} + 2e^- \\rightarrow \\text{Ni}$, equivalent mass $= \\frac{58.7}{2} = 29.35\\text{ g eq}^{-1}$. Thus, mass of $\\text{Ni} = 0.1 \\times 29.35 = 2.935\\text{ g}$.",
    difficulty: "Moderate",
    topic: "Faraday Laws & Batteries",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-02-05",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "What is the EMF ($E_{\\text{cell}}$) at $298\\text{ K}$ of the hydrogen concentration cell $\\text{Pt} \\mid \\text{H}_2(\\text{g}, 1\\text{ bar}) \\mid \\text{H}^+(\\text{aq}, \\text{pH} = 4) \\parallel \\text{H}^+(\\text{aq}, \\text{pH} = 1) \\mid \\text{H}_2(\\text{g}, 1\\text{ bar}) \\mid \\text{Pt}$? (Use $\\frac{2.303 RT}{F} = 0.059\\text{ V}$)",
    options: ["$-0.177\\text{ V}$", "$+0.177\\text{ V}$", "$+0.059\\text{ V}$", "$+0.236\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "For a hydrogen electrode at $1\\text{ bar}$, $E_{\\text{H}^+/\\text{H}_2} = -0.059\\,\\text{pH}$. Thus, $E_{\\text{anode}} = -0.059 \\times 4 = -0.236\\text{ V}$ and $E_{\\text{cathode}} = -0.059 \\times 1 = -0.059\\text{ V}$. Hence, $E_{\\text{cell}} = E_{\\text{cathode}} - E_{\\text{anode}} = -0.059 - (-0.236) = +0.177\\text{ V}$.",
    difficulty: "Tricky",
    topic: "Nernst Equation & Cell EMF",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-02-06",
    subject: "chemistry",
    chapterId: "chem-2",
    question:
      "Given the limiting molar conductivities $\\Lambda_m^\\circ(\\text{Ba(OH)}_2) = 457.6\\text{ S cm}^2\\text{ mol}^{-1}$, $\\Lambda_m^\\circ(\\text{BaCl}_2) = 240.6\\text{ S cm}^2\\text{ mol}^{-1}$, and $\\Lambda_m^\\circ(\\text{NH}_4\\text{Cl}) = 129.8\\text{ S cm}^2\\text{ mol}^{-1}$, calculate $\\Lambda_m^\\circ(\\text{NH}_4\\text{OH})$.",
    options: [
      "$346.8\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$108.5\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$476.6\\text{ S cm}^2\\text{ mol}^{-1}$",
      "$238.3\\text{ S cm}^2\\text{ mol}^{-1}$",
    ],
    correctIndex: 3,
    explanation:
      "By Kohlrausch's law of independent migration of ions, $\\Lambda_m^\\circ(\\text{NH}_4\\text{OH}) = \\Lambda_m^\\circ(\\text{NH}_4\\text{Cl}) + \\frac{1}{2}\\Lambda_m^\\circ(\\text{Ba(OH)}_2) - \\frac{1}{2}\\Lambda_m^\\circ(\\text{BaCl}_2) = 129.8 + \\frac{457.6 - 240.6}{2} = 129.8 + 108.5 = 238.3\\text{ S cm}^2\\text{ mol}^{-1}$.",
    difficulty: "Tricky",
    topic: "Molar Conductivity & Kohlrausch Law",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 3: CHEMICAL KINETICS (chem-3)
  // ============================================================================
  {
    id: "OUT-CHEM-03-01",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a zero-order reaction $\\text{R} \\rightarrow \\text{P}$, if the initial concentration $[\\text{R}]_0$ is doubled while keeping the rate constant $k$ unchanged, how does the half-life ($t_{1/2}$) change?",
    options: [
      "It becomes double",
      "It becomes half",
      "It remains unchanged",
      "It becomes four times",
    ],
    correctIndex: 0,
    explanation:
      "The half-life of a zero-order reaction is $t_{1/2} = \\frac{[\\text{R}]_0}{2k}$, which is directly proportional to the initial concentration $[\\text{R}]_0$. Doubling $[\\text{R}]_0$ doubles $t_{1/2}$.",
    difficulty: "Easy",
    topic: "Zero & First Order Half-life",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-03-02",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "In the Arrhenius equation $k = A e^{-E_a / RT}$, what does the Boltzmann factor $e^{-E_a / RT}$ represent physically?",
    options: [
      "The total number of binary collisions per second per unit volume",
      "The standard enthalpy change of the reaction at temperature $T$",
      "The fraction of molecules having kinetic energy equal to or greater than the activation energy $E_a$",
      "The steric probability factor accounting for proper molecular orientation",
    ],
    correctIndex: 2,
    explanation:
      "According to the Maxwell-Boltzmann distribution of molecular energies, the exponential factor $e^{-E_a / RT}$ represents the fraction of molecules possessing kinetic energy equal to or greater than the activation energy $E_a$.",
    difficulty: "Easy",
    topic: "Arrhenius Equation",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-03-03",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For the elementary gas-phase reaction $2\\text{NO(g)} + \\text{O}_2\\text{(g)} \\rightarrow 2\\text{NO}_2\\text{(g)}$, the volume of the reaction vessel is suddenly reduced to one-third of its original volume at constant temperature. By what factor does the initial reaction rate increase?",
    options: ["$9$ times", "$27$ times", "$3$ times", "$81$ times"],
    correctIndex: 1,
    explanation:
      "Because the reaction is elementary, the rate law is $\\text{Rate} = k[\\text{NO}]^2[\\text{O}_2]$. Reducing the volume to $V/3$ triples the molar concentration of each reactant. Thus, the new rate is $k(3[\\text{NO}])^2(3[\\text{O}_2]) = 3^2 \\times 3 \\times k[\\text{NO}]^2[\\text{O}_2] = 27$ times the initial rate.",
    difficulty: "Moderate",
    topic: "Order & Molecularity",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-03-04",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "A radioactive isotope decays following first-order kinetics with a half-life of $15\\text{ hours}$. What fraction of the original sample remains undecayed after $60\\text{ hours}$?",
    options: ["$1/4$", "$1/8$", "$15/16$", "$1/16$"],
    correctIndex: 3,
    explanation:
      "Number of half-lives elapsed $n = \\frac{t}{t_{1/2}} = \\frac{60}{15} = 4$. The fraction remaining undecayed after $n$ half-lives is $\\left(\\frac{1}{2}\\right)^n = \\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}$.",
    difficulty: "Moderate",
    topic: "Zero & First Order Half-life",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-03-05",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "For a first-order reaction, how much time is required for $90\\%$ completion of the reaction in terms of its half-life ($t_{1/2}$)? (Use $\\log_{10} 2 = 0.3010$)",
    options: [
      "$2.00\\,t_{1/2}$",
      "$4.32\\,t_{1/2}$",
      "$3.32\\,t_{1/2}$",
      "$10.0\\,t_{1/2}$",
    ],
    correctIndex: 2,
    explanation:
      "For $90\\%$ completion, $[\\text{R}] = 0.1[\\text{R}]_0$, so $t_{90\\%} = \\frac{2.303}{k}\\log_{10}(10) = \\frac{2.303}{k}$. Since $t_{1/2} = \\frac{2.303 \\log_{10} 2}{k} = \\frac{2.303 \\times 0.3010}{k}$, the ratio is $\\frac{t_{90\\%}}{t_{1/2}} = \\frac{1}{0.3010} \\approx 3.32$, giving $t_{90\\%} = 3.32\\,t_{1/2}$.",
    difficulty: "Tricky",
    topic: "Zero & First Order Half-life",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-03-06",
    subject: "chemistry",
    chapterId: "chem-3",
    question:
      "Two first-order reactions have the same pre-exponential factor $A$ at $300\\text{ K}$, and their activation energies differ by $5.744\\text{ kJ mol}^{-1}$ ($E_{a2} - E_{a1} = 5.744\\text{ kJ mol}^{-1}$). What is the ratio of their rate constants $k_1 / k_2$ at $300\\text{ K}$? (Given $2.303 \\times R \\times 300 \\approx 5744\\text{ J mol}^{-1}$)",
    options: ["$10$", "$100$", "$0.1$", "$e$"],
    correctIndex: 0,
    explanation:
      "Using $k = A e^{-E_a/RT}$, $\\ln\\left(\\frac{k_1}{k_2}\\right) = \\frac{E_{a2} - E_{a1}}{RT}$, so $\\log_{10}\\left(\\frac{k_1}{k_2}\\right) = \\frac{E_{a2} - E_{a1}}{2.303 RT} = \\frac{5744\\text{ J mol}^{-1}}{5744\\text{ J mol}^{-1}} = 1$. Therefore, $\\frac{k_1}{k_2} = 10^1 = 10$.",
    difficulty: "Tricky",
    topic: "Arrhenius Equation",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 4: THE d- AND f- BLOCK ELEMENTS (chem-4)
  // ============================================================================
  {
    id: "OUT-CHEM-04-01",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which of the following $3d$-series elements has an exceptional ground-state valence electronic configuration of $3d^{10} 4s^1$?",
    options: [
      "Nickel ($Z = 28$)",
      "Copper ($Z = 29$)",
      "Cobalt ($Z = 27$)",
      "Zinc ($Z = 30$)",
    ],
    correctIndex: 1,
    explanation:
      "Copper ($Z = 29$) has the ground-state configuration $[\\text{Ar}]\\,3d^{10} 4s^1$ instead of $3d^9 4s^2$ because of the extra stability associated with a completely filled $3d^{10}$ subshell.",
    difficulty: "Easy",
    topic: "Oxidation States & Magnetic Moment",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-04-02",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "What is the most common and characteristic stable oxidation state exhibited by all lanthanoids in their compounds?",
    options: ["$+2$", "$+4$", "$+5$", "$+3$"],
    correctIndex: 3,
    explanation:
      "All lanthanoids predominantly exhibit the $+3$ oxidation state, although a few elements also show $+2$ or $+4$ oxidation states when they attain stable $4f^0$, $4f^7$, or $4f^{14}$ configurations.",
    difficulty: "Easy",
    topic: "Lanthanoid Contraction",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-04-03",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "Which of the following transition metal ions has the SAME spin-only magnetic moment as $\\text{Mn}^{2+}$ ($Z = 25$)?",
    options: [
      "$\\text{Cr}^{2+}$ ($Z = 24$)",
      "$\\text{Fe}^{2+}$ ($Z = 26$)",
      "$\\text{Fe}^{3+}$ ($Z = 26$)",
      "$\\text{Co}^{2+}$ ($Z = 27$)",
    ],
    correctIndex: 2,
    explanation:
      "$\\text{Mn}^{2+}$ has a $3d^5$ configuration with $5$ unpaired electrons ($\\mu = \\sqrt{5(5+2)} = \\sqrt{35} \\approx 5.92\\text{ BM}$). Among the options, $\\text{Fe}^{3+}$ is also isoelectronic ($3d^5$) with $5$ unpaired electrons and hence has the identical spin-only magnetic moment.",
    difficulty: "Moderate",
    topic: "Oxidation States & Magnetic Moment",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-04-04",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "When potassium permanganate ($\\text{KMnO}_4$) oxidizes iodide ions ($\\text{I}^-$) in acidic medium versus in neutral or faintly alkaline medium, what are the respective iodine-containing products formed?",
    options: [
      "$\\text{I}_2$ in acidic medium and $\\text{IO}_3^-$ in faintly alkaline medium",
      "$\\text{IO}_3^-$ in acidic medium and $\\text{I}_2$ in faintly alkaline medium",
      "$\\text{I}_2$ in both acidic and faintly alkaline media",
      "$\\text{IO}_4^-$ in acidic medium and $\\text{I}_2$ in faintly alkaline medium",
    ],
    correctIndex: 0,
    explanation:
      "In acidic solution, $\\text{MnO}_4^-$ oxidizes $\\text{I}^-$ to $\\text{I}_2$ ($10\\text{I}^- + 2\\text{MnO}_4^- + 16\\text{H}^+ \\rightarrow 2\\text{Mn}^{2+} + 5\\text{I}_2 + 8\\text{H}_2\\text{O}$). In neutral or faintly alkaline solution, $\\text{MnO}_4^-$ oxidizes $\\text{I}^-$ to iodate, $\\text{IO}_3^-$ ($2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\rightarrow 2\\text{MnO}_2 + 2\\text{OH}^- + \\text{IO}_3^-$).",
    difficulty: "Moderate",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-04-05",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "In aqueous solution, which of the following $3d$ transition metal ions undergoes spontaneous disproportionation into $+2$ and $0$ oxidation states?",
    options: ["$\\text{Fe}^{2+}$", "$\\text{Cr}^{3+}$", "$\\text{Ti}^{3+}$", "$\\text{Cu}^+$"],
    correctIndex: 3,
    explanation:
      "$\\text{Cu}^+$ is unstable in aqueous solution and disproportionates according to $2\\text{Cu}^+\\text{(aq)} \\rightarrow \\text{Cu}^{2+}\\text{(aq)} + \\text{Cu(s)}$. The much larger negative enthalpy of hydration ($\\Delta_{\\text{hyd}}H^\\circ$) of $\\text{Cu}^{2+}$ compared to $\\text{Cu}^+$ more than compensates for the second ionization enthalpy of copper.",
    difficulty: "Tricky",
    topic: "Oxidation States & Magnetic Moment",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-04-06",
    subject: "chemistry",
    chapterId: "chem-4",
    question:
      "When solid $\\text{K}_2\\text{Cr}_2\\text{O}_7$ is heated with solid $\\text{NaCl}$ and concentrated $\\text{H}_2\\text{SO}_4$, reddish-brown vapours are evolved. Passing these vapours into aqueous $\\text{NaOH}$ produces a yellow solution containing:",
    options: ["$\\text{Na}_2\\text{Cr}_2\\text{O}_7$", "$\\text{Na}_2\\text{CrO}_4$", "$\\text{CrCl}_3$", "$\\text{CrO}_3$"],
    correctIndex: 1,
    explanation:
      "In the chromyl chloride test, heating a chloride with $\\text{K}_2\\text{Cr}_2\\text{O}_7$ and conc. $\\text{H}_2\\text{SO}_4$ evolves reddish-brown vapours of chromyl chloride ($\\text{CrO}_2\\text{Cl}_2$). Absorbing $\\text{CrO}_2\\text{Cl}_2$ in aqueous $\\text{NaOH}$ gives a yellow solution of sodium chromate ($\\text{Na}_2\\text{CrO}_4$).",
    difficulty: "Tricky",
    topic: "KMnO4 & K2Cr2O7 Properties",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 5: COORDINATION COMPOUNDS (chem-5)
  // ============================================================================
  {
    id: "OUT-CHEM-05-01",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What are the primary valency and secondary valency of platinum in the coordination compound $[\\text{Pt(en)}_2\\text{Cl}_2]\\text{SO}_4$, respectively?",
    options: ["$2$ and $4$", "$4$ and $4$", "$4$ and $6$", "$6$ and $4$"],
    correctIndex: 2,
    explanation:
      "Let the oxidation state of $\\text{Pt}$ be $x$. Since ethylenediamine ($\\text{en}$) is neutral, each $\\text{Cl}^-$ is $-1$, and $\\text{SO}_4^{2-}$ is $-2$, $x + 2(0) + 2(-1) - 2 = 0 \\implies x = +4$ (primary valency $= 4$). Because $\\text{en}$ is bidentate, the coordination number is $2(2) + 2(1) = 6$ (secondary valency $= 6$).",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-05-02",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which type of structural isomerism is exhibited by the pair $[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ and $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$?",
    options: [
      "Linkage isomerism",
      "Ionisation isomerism",
      "Coordination isomerism",
      "Solvate isomerism",
    ],
    correctIndex: 0,
    explanation:
      "The nitrite ion is an ambidentate ligand that can coordinate either through nitrogen ($-\\text{NO}_2$, nitro) or through oxygen ($-\\text{ONO}$, nitrito). Complexes differing in the donor atom of an ambidentate ligand exhibit linkage isomerism.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-05-03",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following octahedral complexes is an inner-orbital (low-spin) complex and diamagnetic?",
    options: [
      "$[\\text{FeF}_6]^{3-}$",
      "$[\\text{CoF}_6]^{3-}$",
      "$[\\text{Ni(NH}_3)_6]^{2+}$",
      "$[\\text{Co(NH}_3)_6]^{3+}$",
    ],
    correctIndex: 3,
    explanation:
      "In $[\\text{Co(NH}_3)_6]^{3+}$, $\\text{Co}^{3+}$ ($3d^6$) is paired up by the strong-field $\\text{NH}_3$ ligands into $t_{2g}^6 e_g^0$, utilizing two inner $3d$ orbitals ($d^2sp^3$ hybridisation). Since all electrons are paired, it is diamagnetic. The other three complexes are outer-orbital ($sp^3d^2$) and paramagnetic.",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-05-04",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following coordination entities lacks a plane or centre of symmetry and therefore exhibits optical isomerism?",
    options: [
      "$\\text{trans-}[\\text{Co(en)}_2\\text{Cl}_2]^+$",
      "$\\text{cis-}[\\text{Co(en)}_2\\text{Cl}_2]^+$",
      "$\\text{cis-}[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$",
      "$\\text{cis-}[\\text{Pt(NH}_3)_2\\text{Cl}_2]$",
    ],
    correctIndex: 1,
    explanation:
      "Optical isomerism is common in octahedral complexes containing bidentate chelate ligands without symmetry planes. $\\text{cis-}[\\text{Co(en)}_2\\text{Cl}_2]^+$ is chiral and exists as a pair of non-superimposable $d$ and $l$ enantiomers, whereas $\\text{trans-}[\\text{Co(en)}_2\\text{Cl}_2]^+$, $[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$, and square planar $[\\text{Pt(NH}_3)_2\\text{Cl}_2]$ possess planes of symmetry.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-05-05",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Among the following homoleptic complex ions, which one is tetrahedral and paramagnetic with $4$ unpaired electrons?",
    options: [
      "$[\\text{NiCl}_4]^{2-}$",
      "$[\\text{Ni(CO)}_4]$",
      "$[\\text{FeCl}_4]^{2-}$",
      "$[\\text{MnO}_4]^-$",
    ],
    correctIndex: 2,
    explanation:
      "In $[\\text{FeCl}_4]^{2-}$, $\\text{Fe}^{2+}$ ($d^6$) is coordinated to four weak-field $\\text{Cl}^-$ ligands in a tetrahedral ($sp^3$) geometry, giving the crystal field configuration $e^3 t_2^3$ with $4$ unpaired electrons. $[\\text{NiCl}_4]^{2-}$ has $2$ unpaired electrons, while $[\\text{Ni(CO)}_4]$ and $[\\text{MnO}_4]^-$ are diamagnetic.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-05-06",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "For an octahedral complex with a $d^4$ metal ion where the crystal field splitting energy $\\Delta_o$ is smaller than the electron pairing energy $P$ ($\\Delta_o < P$), what are the crystal field electronic configuration and spin-only magnetic moment?",
    options: [
      "$t_{2g}^3 e_g^1$ and $\\sqrt{24}\\text{ BM}$",
      "$t_{2g}^4 e_g^0$ and $\\sqrt{8}\\text{ BM}$",
      "$t_{2g}^3 e_g^1$ and $\\sqrt{15}\\text{ BM}$",
      "$t_{2g}^2 e_g^2$ and $\\sqrt{24}\\text{ BM}$",
    ],
    correctIndex: 0,
    explanation:
      "When $\\Delta_o < P$ (weak-field, high-spin case), the fourth electron enters the higher-energy $e_g$ orbital rather than pairing in $t_{2g}$, giving $t_{2g}^3 e_g^1$. There are $n = 4$ unpaired electrons, so $\\mu = \\sqrt{n(n+2)} = \\sqrt{4(6)} = \\sqrt{24}\\text{ BM}$.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 6: HALOALKANES AND HALOARENES (chem-6)
  // ============================================================================
  {
    id: "OUT-CHEM-06-01",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Which reagent converts an alkyl chloride ($\\text{R--Cl}$) into an alkyl iodide ($\\text{R--I}$) via the Finkelstein reaction?",
    options: [
      "$\\text{KI}$ in concentrated $\\text{H}_2\\text{SO}_4$",
      "$\\text{NaI}$ in dry acetone",
      "$\\text{I}_2$ with red phosphorus",
      "$\\text{AgI}$ in aqueous ethanol",
    ],
    correctIndex: 1,
    explanation:
      "In the Finkelstein reaction, alkyl chlorides or bromides are heated with $\\text{NaI}$ in dry acetone. The by-product $\\text{NaCl}$ or $\\text{NaBr}$ is insoluble in dry acetone and precipitates out, driving the equilibrium forward according to Le Chatelier's principle.",
    difficulty: "Easy",
    topic: "SN1 vs SN2 Mechanisms",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-06-02",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "An equimolar mixture of $(+)$-butan-2-ol and $(-)$-butan-2-ol shows zero net optical rotation due to external compensation. Such an equimolar mixture is called:",
    options: [
      "A meso compound",
      "A diastereomeric mixture",
      "An enantiomeric excess",
      "A racemic mixture",
    ],
    correctIndex: 3,
    explanation:
      "A mixture containing equal proportions of two enantiomers ($d$ and $l$ forms) has zero optical rotation because the rotation caused by one isomer is cancelled by the equal and opposite rotation of the other. It is termed a racemic mixture (or racemic modification).",
    difficulty: "Easy",
    topic: "Optical Activity & Chirality",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-06-03",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Identify the major final product $Z$ in the three-step conversion: $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} \\xrightarrow{\\text{alc. KOH, }\\Delta} X \\xrightarrow{\\text{HBr (dark, no peroxide)}} Y \\xrightarrow{\\text{aq. KOH}} Z$.",
    options: ["Propan-2-ol", "Propan-1-ol", "Propane", "Dipropyl ether"],
    correctIndex: 0,
    explanation:
      "Step 1: Dehydrohalogenation of 1-bromopropane with alcoholic $\\text{KOH}$ gives propene ($X$). Step 2: Markovnikov addition of $\\text{HBr}$ (without peroxide) gives 2-bromopropane ($Y$). Step 3: Nucleophilic substitution with aqueous $\\text{KOH}$ yields propan-2-ol ($Z$).",
    difficulty: "Moderate",
    topic: "SN1 vs SN2 Mechanisms",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-06-04",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "When chlorobenzene is heated with aqueous $\\text{NaOH}$ at $623\\text{ K}$ under $300\\text{ atm}$ pressure (Dow's process), followed by acidification with dilute $\\text{HCl}$, the major organic product is:",
    options: ["Benzene", "Chlorocyclohexanol", "Phenol", "Sodium benzoate"],
    correctIndex: 2,
    explanation:
      "Under drastic conditions ($623\\text{ K}$, $300\\text{ atm}$), chlorobenzene reacts with aqueous $\\text{NaOH}$ to form sodium phenoxide, which upon acidification with $\\text{HCl}$ gives phenol.",
    difficulty: "Moderate",
    topic: "Aryl Halide Reactions",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-06-05",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "When optically pure $(R)$-2-bromobutane is treated with $\\text{NaI}$ in dry acetone ($\\text{S}_\\text{N}2$ mechanism), what is the major product and its stereochemical outcome?",
    options: [
      "$(R)$-2-iodobutane with retention of configuration",
      "$(S)$-2-iodobutane with inversion of configuration",
      "Racemic 2-iodobutane via a planar carbocation",
      "But-2-ene as the predominant product",
    ],
    correctIndex: 1,
    explanation:
      "The $\\text{S}_\\text{N}2$ reaction proceeds in a single concerted step via backside nucleophilic attack by $\\text{I}^-$, resulting in $100\\%$ Walden inversion of configuration. Since both $-\\text{Br}$ and $-\\text{I}$ hold the highest CIP priority at C-2, $(R)$-2-bromobutane converts cleanly to $(S)$-2-iodobutane.",
    difficulty: "Tricky",
    topic: "SN1 vs SN2 Mechanisms",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-06-06",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "In the reaction sequence $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl} \\xrightarrow{\\text{aq.-alc. KCN}} A \\xrightarrow{\\text{H}_3\\text{O}^+} B \\xrightarrow{\\text{SOCl}_2} C$, what is the final product $C$?",
    options: [
      "Benzoyl chloride ($\\text{C}_6\\text{H}_5\\text{COCl}$)",
      "Benzamide ($\\text{C}_6\\text{H}_5\\text{CONH}_2$)",
      "2-Chloro-2-phenylethanoic acid",
      "2-Phenylethanoyl chloride ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{COCl}$)",
    ],
    correctIndex: 3,
    explanation:
      "Benzyl chloride reacts with $\\text{KCN}$ to form phenylacetonitrile ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CN}$, $A$). Complete acidic hydrolysis converts the nitrile to 2-phenylethanoic acid ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{COOH}$, $B$), which on treatment with $\\text{SOCl}_2$ yields 2-phenylethanoyl chloride ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{COCl}$, $C$).",
    difficulty: "Tricky",
    topic: "Aryl Halide Reactions",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 7: ALCOHOLS, PHENOLS AND ETHERS (chem-7)
  // ============================================================================
  {
    id: "OUT-CHEM-07-01",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Heating sodium phenoxide with $\\text{CO}_2$ at $400\\text{ K}$ and $4\\text{--}7\\text{ atm}$ pressure, followed by acidification, gives salicylic acid as the major product. This reaction is named:",
    options: [
      "Reimer-Tiemann reaction",
      "Williamson reaction",
      "Kolbe's reaction",
      "Gattermann-Koch reaction",
    ],
    correctIndex: 2,
    explanation:
      "In Kolbe's reaction, the phenoxide ion (which is more reactive than phenol towards electrophilic aromatic substitution) reacts with weak electrophile $\\text{CO}_2$ to form sodium salicylate, yielding 2-hydroxybenzoic acid (salicylic acid) on acidification.",
    difficulty: "Easy",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-07-02",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Which oxidizing agent selectively oxidizes primary alcohols ($\\text{RCH}_2\\text{OH}$) to aldehydes ($\\text{RCHO}$) without further oxidation to carboxylic acids?",
    options: [
      "Pyridinium chlorochromate (PCC) in $\\text{CH}_2\\text{Cl}_2$",
      "Acidified potassium permanganate ($\\text{KMnO}_4 / \\text{H}^+$)",
      "Jones reagent ($\\text{CrO}_3 / \\text{H}_2\\text{SO}_4$)",
      "Warm acidified potassium dichromate ($\\text{K}_2\\text{Cr}_2\\text{O}_7 / \\text{H}^+$)",
    ],
    correctIndex: 0,
    explanation:
      "PCC (a complex of $\\text{CrO}_3$ with pyridine and $\\text{HCl}$) used in an anhydrous solvent like $\\text{CH}_2\\text{Cl}_2$ is a mild, selective oxidant that stops the oxidation of primary alcohols cleanly at the aldehyde stage.",
    difficulty: "Easy",
    topic: "Lucas Test & Dehydration",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-07-03",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Oxidation of phenol with acidified sodium dichromate ($\\text{Na}_2\\text{Cr}_2\\text{O}_7 / \\text{H}_2\\text{SO}_4$) yields a conjugated diketone as the major product. Identify this product:",
    options: ["Catechol", "Picric acid", "Salicylaldehyde", "Benzoquinone"],
    correctIndex: 3,
    explanation:
      "Phenol undergoes oxidation in the presence of chromic acid ($\\text{Na}_2\\text{Cr}_2\\text{O}_7 + \\text{H}_2\\text{SO}_4$) to produce a conjugated diketone known as $p$-benzoquinone.",
    difficulty: "Moderate",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-07-04",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Anisole ($\\text{C}_6\\text{H}_5\\text{OCH}_3$) undergoes Friedel-Crafts acetylation with $\\text{CH}_3\\text{COCl}$ in the presence of anhydrous $\\text{AlCl}_3$. What is the major product formed?",
    options: [
      "2-Methoxyacetophenone",
      "4-Methoxyacetophenone",
      "3-Methoxyacetophenone",
      "Phenyl acetate",
    ],
    correctIndex: 1,
    explanation:
      "The methoxy group ($-\\text{OCH}_3$) is strongly activating and $ortho,para$-directing. Due to steric hindrance at the ortho position, Friedel-Crafts acylation gives 4-methoxyacetophenone ($para$-isomer) as the major product.",
    difficulty: "Moderate",
    topic: "Williamson Ether Synthesis",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-07-05",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Consider the two-step conversion: $\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{conc. }\\text{H}_2\\text{SO}_4, \\; 413\\text{ K}} P \\xrightarrow{\\text{excess HI, }\\Delta} Q$. Identify $P$ and $Q$.",
    options: [
      "$P = \\text{C}_2\\text{H}_4$, $Q = \\text{C}_2\\text{H}_5\\text{I}$",
      "$P = \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$, $Q = \\text{C}_2\\text{H}_5\\text{OH}$ only",
      "$P = \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$, $Q = \\text{C}_2\\text{H}_5\\text{I}$",
      "$P = \\text{C}_2\\text{H}_5\\text{HSO}_4$, $Q = \\text{C}_2\\text{H}_5\\text{OH}$",
    ],
    correctIndex: 2,
    explanation:
      "At $413\\text{ K}$, ethanol undergoes intermolecular dehydration with conc. $\\text{H}_2\\text{SO}_4$ to form ethoxyethane ($P = \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5$), whereas ethene forms at $443\\text{ K}$. Heating ethoxyethane with excess $\\text{HI}$ cleaves both $\\text{C--O}$ bonds to yield two moles of iodoethane ($Q = \\text{C}_2\\text{H}_5\\text{I}$) and water.",
    difficulty: "Tricky",
    topic: "Lucas Test & Dehydration",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-07-06",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "In the reaction sequence $\\text{Phenol} \\xrightarrow{\\text{NaOH}} A \\xrightarrow{\\text{C}_2\\text{H}_5\\text{Br}} B \\xrightarrow{\\text{Br}_2 / \\text{CH}_3\\text{COOH}} C\\text{ (major)}$, identify the major product $C$.",
    options: [
      "4-Bromoethoxybenzene",
      "2,4,6-Tribromophenol",
      "3-Bromoethoxybenzene",
      "Bromobenzene",
    ],
    correctIndex: 0,
    explanation:
      "Phenol reacts with $\\text{NaOH}$ to form sodium phenoxide ($A$), which undergoes Williamson ether synthesis with $\\text{C}_2\\text{H}_5\\text{Br}$ to give ethoxybenzene ($B$). Monobromination of ethoxybenzene with $\\text{Br}_2$ in ethanoic acid yields 4-bromoethoxybenzene ($C$) as the major product.",
    difficulty: "Tricky",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 8: ALDEHYDES, KETONES AND CARBOXYLIC ACIDS (chem-8)
  // ============================================================================
  {
    id: "OUT-CHEM-08-01",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Reducing a nitrile ($\\text{R--CN}$) with stannous chloride ($\\text{SnCl}_2$) and hydrochloric acid, followed by steam hydrolysis of the imine hydrochloride intermediate to yield an aldehyde ($\\text{R--CHO}$), is known as the:",
    options: [
      "Rosenmund reduction",
      "Etard reaction",
      "Clemmensen reduction",
      "Stephen reaction",
    ],
    correctIndex: 3,
    explanation:
      "In the Stephen reaction, nitriles are reduced to the corresponding imine hydrochloride ($\\text{R--CH=NH}\\cdot\\text{HCl}$) by $\\text{SnCl}_2/\\text{HCl}$, which on boiling with water hydrolyses to the aldehyde $\\text{R--CHO}$.",
    difficulty: "Easy",
    topic: "Nucleophilic Addition & Tollens",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-08-02",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "How does the hybridisation of the carbonyl carbon change when propanone ($\\text{CH}_3\\text{COCH}_3$) undergoes nucleophilic addition with $\\text{HCN}$ to form acetone cyanohydrin?",
    options: [
      "$sp^3$ to $sp^2$",
      "$sp^2$ to $sp^3$",
      "$sp^2$ to $sp$",
      "$sp$ to $sp^2$",
    ],
    correctIndex: 1,
    explanation:
      "The trigonal planar carbonyl carbon in propanone is $sp^2$-hybridised. Upon nucleophilic attack by $\\text{CN}^-$ and protonation, it becomes a tetrahedral cyanohydrin carbon with four single bonds, changing its hybridisation to $sp^3$.",
    difficulty: "Easy",
    topic: "Nucleophilic Addition & Tollens",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-08-03",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "When benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$) and ethanal ($\\text{CH}_3\\text{CHO}$) are treated with dilute $\\text{NaOH}$ followed by heating (crossed aldol condensation), what is the major $\\alpha,\\beta$-unsaturated aldehyde formed?",
    options: [
      "3-Phenylprop-2-enal (cinnamaldehyde)",
      "2-Phenylprop-2-enal",
      "Benzyl alcohol and sodium ethanoate",
      "1-Phenylbut-2-en-1-one",
    ],
    correctIndex: 0,
    explanation:
      "Benzaldehyde lacks an $\\alpha$-hydrogen and therefore acts exclusively as the electrophile. Ethanal forms the enolate ion that attacks benzaldehyde, followed by dehydration upon heating to yield 3-phenylprop-2-enal ($\\text{C}_6\\text{H}_5\\text{CH=CHCHO}$, cinnamaldehyde).",
    difficulty: "Moderate",
    topic: "Aldol & Cannizzaro Reactions",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-08-04",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Identify the final product $C$ in the reaction sequence: $\\text{CH}_3\\text{COOH} \\xrightarrow{\\text{NH}_3, \\Delta} A \\xrightarrow{\\text{P}_2\\text{O}_5, \\Delta} B \\xrightarrow{\\text{LiAlH}_4 / \\text{ether, then H}_2\\text{O}} C$.",
    options: [
      "Methanamine ($\\text{CH}_3\\text{NH}_2$)",
      "Ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$)",
      "Ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$)",
      "Ethanamide ($\\text{CH}_3\\text{CONH}_2$)",
    ],
    correctIndex: 2,
    explanation:
      "Heating ethanoic acid with $\\text{NH}_3$ yields ethanamide ($\\text{CH}_3\\text{CONH}_2$, $A$). Dehydration with $\\text{P}_2\\text{O}_5$ gives ethanenitrile ($\\text{CH}_3\\text{CN}$, $B$). Reduction of ethanenitrile with $\\text{LiAlH}_4$ produces ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$, $C$).",
    difficulty: "Moderate",
    topic: "Acidity of Carboxylic Acids",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-08-05",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "When an equimolar mixture of methanal ($\\text{HCHO}$) and benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$) is heated with concentrated aqueous $\\text{NaOH}$ (crossed Cannizzaro reaction), the major products obtained are:",
    options: [
      "Methanol and sodium benzoate",
      "Benzyl alcohol and sodium formate",
      "Methanol and benzyl alcohol",
      "Sodium formate and sodium benzoate",
    ],
    correctIndex: 1,
    explanation:
      "In a crossed Cannizzaro reaction between $\\text{HCHO}$ and $\\text{C}_6\\text{H}_5\\text{CHO}$, $\\text{OH}^-$ preferentially attacks the less sterically hindered and more electrophilic carbonyl carbon of $\\text{HCHO}$. Thus, methanal is oxidized to sodium formate ($\\text{HCOONa}$) while benzaldehyde is reduced to benzyl alcohol ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}$).",
    difficulty: "Tricky",
    topic: "Aldol & Cannizzaro Reactions",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-08-06",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "An organic compound $P$ ($\\text{C}_3\\text{H}_6\\text{O}$) gives an orange-red precipitate with $2,4$-DNP and a yellow precipitate with $\\text{I}_2 / \\text{NaOH}$, but does NOT reduce Fehling's solution. On treatment with $\\text{CH}_3\\text{MgBr}$ followed by hydrolysis, $P$ gives $Q$. Heating $Q$ with $20\\%\\text{ H}_3\\text{PO}_4$ at $358\\text{ K}$ produces $R$. Identify $R$.",
    options: ["Propene", "But-2-ene", "2-Methylpropanal", "2-Methylpropene"],
    correctIndex: 3,
    explanation:
      "$P$ ($\\text{C}_3\\text{H}_6\\text{O}$) gives a positive $2,4$-DNP and iodoform test but fails Fehling's test, so $P$ is propanone ($\\text{CH}_3\\text{COCH}_3$). Addition of $\\text{CH}_3\\text{MgBr}$ followed by hydrolysis forms 2-methylpropan-2-ol ($Q$), a tertiary alcohol that readily dehydrates with $20\\%\\text{ H}_3\\text{PO}_4$ at $358\\text{ K}$ to yield 2-methylpropene ($R$).",
    difficulty: "Tricky",
    topic: "Acidity of Carboxylic Acids",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 9: AMINES (chem-9)
  // ============================================================================
  {
    id: "OUT-CHEM-09-01",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "When benzenediazonium chloride couples with aniline in a mildly acidic medium ($\\text{pH } 4\\text{--}5$), what is the colour and identity of the resulting azo dye?",
    options: [
      "Orange dye, 4-hydroxyazobenzene",
      "Blue dye, diphenylamine",
      "Yellow dye, 4-aminoazobenzene",
      "Red dye, 2-nitroaniline",
    ],
    correctIndex: 2,
    explanation:
      "Benzenediazonium chloride undergoes electrophilic azo coupling at the para position of aniline in mildly acidic conditions ($\\text{pH } 4\\text{--}5$) to form 4-aminoazobenzene ($p$-aminoazobenzene), which is a yellow dye.",
    difficulty: "Easy",
    topic: "Diazonium Salts & Coupling",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-09-02",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "When propanamide ($\\text{CH}_3\\text{CH}_2\\text{CONH}_2$) is treated with $\\text{Br}_2$ in aqueous $\\text{NaOH}$ (Hofmann bromamide degradation), what is the major organic amine produced?",
    options: [
      "Ethanamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$)",
      "Propan-1-amine ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2$)",
      "Methanamine ($\\text{CH}_3\\text{NH}_2$)",
      "$N$-Methylmethanamine ($(\\text{CH}_3)_2\\text{NH}$)",
    ],
    correctIndex: 0,
    explanation:
      "Hofmann bromamide degradation converts an amide $\\text{RCONH}_2$ into a primary amine $\\text{RNH}_2$ containing one carbon atom less than the parent amide. Thus, propanamide ($3$ carbons) yields ethanamine ($2$ carbons).",
    difficulty: "Easy",
    topic: "Gabriel Phthalimide & Hofmann Bromamide",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-09-03",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "In aqueous solution, what is the correct decreasing order of basic strength among ethylamine ($\\text{C}_2\\text{H}_5\\text{NH}_2$), diethylamine ($(\\text{C}_2\\text{H}_5)_2\\text{NH}$), triethylamine ($(\\text{C}_2\\text{H}_5)_3\\text{N}$), and ammonia ($\\text{NH}_3$)?",
    options: [
      "$(\\text{C}_2\\text{H}_5)_3\\text{N} > (\\text{C}_2\\text{H}_5)_2\\text{NH} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3$",
      "$(\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3$",
      "$(\\text{C}_2\\text{H}_5)_2\\text{NH} > \\text{C}_2\\text{H}_5\\text{NH}_2 > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{NH}_3$",
      "$\\text{C}_2\\text{H}_5\\text{NH}_2 > (\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{NH}_3$",
    ],
    correctIndex: 1,
    explanation:
      "In aqueous solution, basicity depends on a balance of inductive effect, solvation (hydration) of the substituted ammonium cation, and steric hindrance. For ethyl-substituted amines, the $+I$ effect dominates enough that the $3^\\circ$ amine surpasses the $1^\\circ$ amine, giving the decreasing order $(\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3$.",
    difficulty: "Moderate",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-09-04",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Which reagent sequence cleanly converts aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$) into fluorobenzene ($\\text{C}_6\\text{H}_5\\text{F}$) via a diazonium fluoroborate intermediate (Balz-Schiemann reaction)?",
    options: [
      "1. $\\text{NaNO}_2 / \\text{HCl}$ ($273\\text{ K}$); 2. $\\text{CuF} / \\text{HF}$",
      "1. $\\text{F}_2 / \\text{FeF}_3$; 2. $\\text{H}_3\\text{PO}_2$",
      "1. $\\text{NaNO}_2 / \\text{HCl}$ ($273\\text{ K}$); 2. $\\text{KF}$ (aq), warm",
      "1. $\\text{NaNO}_2 / \\text{HCl}$ ($273\\text{--}278\\text{ K}$); 2. $\\text{HBF}_4$, followed by heating",
    ],
    correctIndex: 3,
    explanation:
      "Diazotisation of aniline with $\\text{NaNO}_2/\\text{HCl}$ at $273\\text{--}278\\text{ K}$ forms benzenediazonium chloride. Treating it with fluoroboric acid ($\\text{HBF}_4$) precipitates benzenediazonium fluoroborate ($\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{BF}_4^-$), which decomposes on heating to yield fluorobenzene, $\\text{BF}_3$, and $\\text{N}_2$.",
    difficulty: "Moderate",
    topic: "Diazonium Salts & Coupling",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-09-05",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Identify the final organic product $D$ in the 4-step conversion: $\\text{C}_6\\text{H}_5\\text{NO}_2 \\xrightarrow{\\text{Sn/HCl}} A \\xrightarrow{\\text{NaNO}_2/\\text{HCl, }273\\text{ K}} B \\xrightarrow{\\text{CuCN/KCN}} C \\xrightarrow{\\text{H}_3\\text{O}^+, \\text{complete hydrolysis}} D$.",
    options: [
      "Benzoic acid ($\\text{C}_6\\text{H}_5\\text{COOH}$)",
      "Benzamide ($\\text{C}_6\\text{H}_5\\text{CONH}_2$)",
      "Phenylacetic acid ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{COOH}$)",
      "Phenol ($\\text{C}_6\\text{H}_5\\text{OH}$)",
    ],
    correctIndex: 0,
    explanation:
      "Nitrobenzene is reduced by $\\text{Sn/HCl}$ to aniline ($A$), which is diazotised to benzenediazonium chloride ($B$). Sandmeyer reaction with $\\text{CuCN/KCN}$ yields benzonitrile ($\\text{C}_6\\text{H}_5\\text{CN}$, $C$), and complete acidic hydrolysis converts the $-\\text{CN}$ group into $-\\text{COOH}$, yielding benzoic acid ($D$).",
    difficulty: "Tricky",
    topic: "Diazonium Salts & Coupling",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-09-06",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Which synthetic route cleanly produces $1,3,5$-tribromobenzene starting from aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$)?",
    options: [
      "1. $\\text{NaNO}_2/\\text{HCl}$; 2. $\\text{H}_3\\text{PO}_2$; 3. $\\text{Br}_2/\\text{FeBr}_3$",
      "1. $(\\text{CH}_3\\text{CO})_2\\text{O}$; 2. $\\text{Br}_2/\\text{CH}_3\\text{COOH}$; 3. $\\text{H}_3\\text{O}^+$",
      "1. $\\text{Br}_2/\\text{H}_2\\text{O}$; 2. $\\text{NaNO}_2/\\text{HCl}$ ($273\\text{ K}$); 3. $\\text{H}_3\\text{PO}_2$",
      "1. $\\text{Br}_2/\\text{FeBr}_3$; 2. $\\text{NaNO}_2/\\text{HCl}$; 3. $\\text{CuBr}/\\text{HBr}$",
    ],
    correctIndex: 2,
    explanation:
      "Treating aniline with bromine water yields $2,4,6$-tribromoaniline due to strong ring activation by $-\\text{NH}_2$. Diazotisation with $\\text{NaNO}_2/\\text{HCl}$ at $273\\text{ K}$ followed by reductive deamination using hypophosphorous acid ($\\text{H}_3\\text{PO}_2$) removes the diazonium group to yield $1,3,5$-tribromobenzene.",
    difficulty: "Tricky",
    topic: "Diazonium Salts & Coupling",
    source: "Outside Bank Exclusive",
  },

  // ============================================================================
  // CHAPTER 10: BIOMOLECULES (chem-10)
  // ============================================================================
  {
    id: "OUT-CHEM-10-01",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Deficiency of which vitamin causes pernicious anaemia (deficient red blood cells in haemoglobin)?",
    options: [
      "Vitamin $\\text{B}_1$",
      "Vitamin $\\text{B}_{12}$",
      "Vitamin $\\text{D}$",
      "Vitamin $\\text{K}$",
    ],
    correctIndex: 1,
    explanation:
      "Vitamin $\\text{B}_{12}$ (cyanocobalamin) is essential for red blood cell maturation; its deficiency leads to pernicious anaemia.",
    difficulty: "Easy",
    topic: "Vitamins & Nucleic Acids",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-10-02",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "At its isoelectric point, an $\\alpha$-amino acid exists predominantly in aqueous solution as a neutral dipolar ion carrying both a positive and a negative charge. This species is called:",
    options: ["An anomer", "An epimer", "A peptone", "A zwitter ion"],
    correctIndex: 3,
    explanation:
      "In aqueous solution, the acidic $-\\text{COOH}$ group loses a proton and the basic $-\\text{NH}_2$ group accepts a proton, forming an internal salt or dipolar ion ($^+\\text{H}_3\\text{N--CHR--COO}^-$) known as a zwitter ion.",
    difficulty: "Easy",
    topic: "Amino Acids & Proteins",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-10-03",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "What are the constituent monosaccharide units and the glycosidic linkage present in maltose?",
    options: [
      "Two $\\alpha$-D-glucose units linked via a $\\text{C}1\\text{--}\\text{C}4$ glycosidic bond",
      "Two $\\beta$-D-glucose units linked via a $\\text{C}1\\text{--}\\text{C}4$ glycosidic bond",
      "$\\beta$-D-galactose and $\\beta$-D-glucose linked via a $\\text{C}1\\text{--}\\text{C}4$ glycosidic bond",
      "$\\alpha$-D-glucose and $\\beta$-D-fructose linked via a $\\text{C}1\\text{--}\\text{C}2$ glycosidic bond",
    ],
    correctIndex: 0,
    explanation:
      "Maltose is a reducing disaccharide composed of two $\\alpha$-D-glucose units in which $\\text{C}1$ of one glucose unit is linked to $\\text{C}4$ of the second glucose unit ($\\alpha$-$\\text{C}1\\text{--}\\text{C}4$ glycosidic linkage).",
    difficulty: "Moderate",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-10-04",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "How many peptide linkages ($\\text{--CO--NH--}$) are present in a single tetrapeptide molecule formed from four $\\alpha$-amino acids?",
    options: ["$4$", "$2$", "$3$", "$5$"],
    correctIndex: 2,
    explanation:
      "When $n$ $\\alpha$-amino acid molecules condense to form a linear peptide chain, $(n - 1)$ peptide bonds are formed. For a tetrapeptide ($n = 4$), there are $4 - 1 = 3$ peptide linkages.",
    difficulty: "Moderate",
    topic: "Amino Acids & Proteins",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-10-05",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "D-Glucose reacts with acetic anhydride to form glucose pentaacetate, which fails to react with hydroxylamine ($\\text{NH}_2\\text{OH}$). What does this pair of observations establish?",
    options: [
      "Presence of $4$ $-\\text{OH}$ groups and oxidation of the $-\\text{CHO}$ group",
      "Presence of $5$ $-\\text{OH}$ groups and absence of a free $-\\text{CHO}$ group in the cyclic structure",
      "Presence of $6$ carbons in a straight chain and steric hindrance at $\\text{C}2$",
      "Presence of a ketonic group at $\\text{C}2$ that forms an osazone instead",
    ],
    correctIndex: 1,
    explanation:
      "Formation of a pentaacetate confirms the presence of five $-\\text{OH}$ groups in D-glucose. Because the $\\text{C}1$ hemiacetal $-\\text{OH}$ is acetylated in glucose pentaacetate, the ring cannot open to regenerate a free aldehyde group, explaining its non-reactivity towards $\\text{NH}_2\\text{OH}$.",
    difficulty: "Tricky",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "Outside Bank Exclusive",
  },
  {
    id: "OUT-CHEM-10-06",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "In a double-stranded DNA molecule, $22\\%$ of the total nitrogenous bases are Adenine (A). According to Chargaff's base-pairing rules, what is the percentage of Cytosine (C) in this DNA sample?",
    options: ["$22\\%$", "$44\\%$", "$56\\%$", "$28\\%$"],
    correctIndex: 3,
    explanation:
      "In double-stranded DNA, Adenine pairs with Thymine ($\\%\\text{A} = \\%\\text{T} = 22\\%$), so $\\text{A} + \\text{T} = 44\\%$. The remaining $100\\% - 44\\% = 56\\%$ consists equally of Guanine and Cytosine ($\\%\\text{G} = \\%\\text{C}$), giving $\\%\\text{C} = \\frac{56\\%}{2} = 28\\%$.",
    difficulty: "Tricky",
    topic: "Vitamins & Nucleic Acids",
    source: "Outside Bank Exclusive",
  },
];
