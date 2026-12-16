import { Question } from "../../types/exam";

export const CHEMISTRY_EXT_PART1B: Question[] = [
  // ============================================================================
  // CHAPTER 5: COORDINATION COMPOUNDS (chem-5) — 35 Questions (CHEM-05-16 to CHEM-05-50)
  // ============================================================================
  {
    id: "CHEM-05-16",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "According to Werner's theory of coordination compounds, which statement accurately describes the primary valencies of a central metal atom?",
    options: [
      "They are non-ionisable and satisfied by neutral molecules or negative ions",
      "They are ionisable and normally satisfied only by negative ions",
      "They are directional and determine the spatial geometry of the complex",
      "They are always equal to the coordination number of the metal",
    ],
    correctIndex: 1,
    explanation:
      "In Werner's theory, primary valencies correspond to the oxidation state of the metal, are ionisable, and are satisfied by negative ions. Secondary valencies correspond to the coordination number, are non-ionisable, and have characteristic spatial directions.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-17",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following ligands acts as a didentate (bidentate) ligand and forms a stable chelate ring with a central metal ion?",
    options: [
      "$\\text{NH}_3$ (ammine)",
      "$\\text{H}_2\\text{O}$ (aqua)",
      "$\\text{H}_2\\text{NCH}_2\\text{CH}_2\\text{NH}_2$ (ethane-1,2-diamine)",
      "$\\text{Cl}^-$ (chlorido)",
    ],
    correctIndex: 2,
    explanation:
      "Ethane-1,2-diamine ($\\text{en}$) possesses two donor nitrogen atoms that can simultaneously bind to a single metal ion, forming a five-membered chelate ring. $\\text{NH}_3$, $\\text{H}_2\\text{O}$, and $\\text{Cl}^-$ are monodentate ligands.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-18",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the oxidation state of cobalt in the coordination compound $[\\text{Co(NH}_3)_4\\text{Cl}_2]\\text{NO}_3$?",
    options: ["$+1$", "$+2$", "$+4$", "$+3$"],
    correctIndex: 3,
    explanation:
      "Let the oxidation state of $\\text{Co}$ be $x$. Since $\\text{NH}_3$ is neutral ($0$), each $\\text{Cl}^-$ has charge $-1$, and $\\text{NO}_3^-$ has charge $-1$: $x + 4(0) + 2(-1) + (-1) = 0 \\implies x = +3$.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-19",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the coordination number of nickel in the complex $[\\text{Ni(en)}_3]\\text{Cl}_2$ (where $\\text{en} = \\text{ethane-1,2-diamine}$)?",
    options: ["$6$", "$3$", "$4$", "$2$"],
    correctIndex: 0,
    explanation:
      "Ethane-1,2-diamine ($\\text{en}$) is a didentate ligand, contributing $2$ donor atoms per ligand. With $3$ $\\text{en}$ ligands coordinated to $\\text{Ni}^{2+}$, the coordination number is $3 \\times 2 = 6$.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-20",
    subject: "chemistry",
    chapterId: "chem-5",
    question: "What is the correct IUPAC name of $[\\text{Co(NH}_3)_5(\\text{CO}_3)]\\text{Cl}$?",
    options: [
      "Pentaamminecarbonatocobalt(III) chloride",
      "Carbonatopentaamminecobalt(III) chloride",
      "Pentaamminecarbonatocobalt(II) chloride",
      "Pentaamminecarboxylatocobalt(III) chloride",
    ],
    correctIndex: 0,
    explanation:
      "The ligands are named alphabetically ignoring multiplicative prefixes: ammine ($\\text{NH}_3$) before carbonato ($\\text{CO}_3^{2-}$). Cobalt's oxidation state is $x + 5(0) + (-2) + (-1) = 0 \\implies x = +3$. Thus the name is pentaamminecarbonatocobalt(III) chloride.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-21",
    subject: "chemistry",
    chapterId: "chem-5",
    question: "What is the chemical formula of hexaammineplatinum(IV) chloride?",
    options: [
      "$[\\text{Pt(NH}_3)_6]\\text{Cl}_2$",
      "$[\\text{Pt(NH}_3)_6]\\text{Cl}_4$",
      "$[\\text{Pt(NH}_3)_4\\text{Cl}_2]\\text{Cl}_2$",
      "$[\\text{Pt(NH}_3)_4]\\text{Cl}_4$",
    ],
    correctIndex: 1,
    explanation:
      "Platinum in $+4$ oxidation state coordinated to six neutral $\\text{NH}_3$ ligands forms the complex cation $[\\text{Pt(NH}_3)_6]^{4+}$, which requires four $\\text{Cl}^-$ counter-ions for electrical neutrality: $[\\text{Pt(NH}_3)_6]\\text{Cl}_4$.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-22",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following pairs of coordination compounds exhibits coordination isomerism?",
    options: [
      "$[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$ and $[\\text{Co(NH}_3)_5(\\text{SO}_4)]\\text{Br}$",
      "$[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ and $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2 \\cdot \\text{H}_2\\text{O}$",
      "$[\\text{Co(NH}_3)_6][\\text{Cr(CN)}_6]$ and $[\\text{Cr(NH}_3)_6][\\text{Co(CN)}_6]$",
      "$[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ and $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$",
    ],
    correctIndex: 2,
    explanation:
      "Coordination isomerism occurs in salts containing both complex cations and complex anions when ligands interchange between the two metal centres, as in $[\\text{Co(NH}_3)_6][\\text{Cr(CN)}_6]$ and $[\\text{Cr(NH}_3)_6][\\text{Co(CN)}_6]$.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-23",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "According to Valence Bond Theory, what are the hybridisation of nickel and the geometry of tetracarbonylnickel(0), $[\\text{Ni(CO)}_4]$ ($Z$ of $\\text{Ni} = 28$)?",
    options: [
      "$dsp^2$ and square planar",
      "$sp^3d^2$ and octahedral",
      "$d^2sp^3$ and octahedral",
      "$sp^3$ and tetrahedral",
    ],
    correctIndex: 3,
    explanation:
      "Neutral $\\text{Ni}$ ($Z = 28$) has valence configuration $3d^8 4s^2$. In the presence of strong-field $\\text{CO}$ ligands, the $4s^2$ electrons shift and pair into the $3d$ orbitals to give a completely filled $3d^{10}$ subshell. The four $\\text{CO}$ lone pairs occupy vacant $4s$ and $4p$ orbitals ($sp^3$ hybridisation), yielding a tetrahedral, diamagnetic complex.",
    difficulty: "Easy",
    topic: "Valence Bond Theory",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-24",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the spin-only magnetic moment of the complex ion $[\\text{Cr(NH}_3)_6]^{3+}$ ($Z$ of $\\text{Cr} = 24$)?",
    options: ["$3.87\\text{ BM}$", "$0.00\\text{ BM}$", "$1.73\\text{ BM}$", "$4.90\\text{ BM}$"],
    correctIndex: 0,
    explanation:
      "In $[\\text{Cr(NH}_3)_6]^{3+}$, $\\text{Cr}^{3+}$ has a $3d^3$ configuration with $3$ unpaired electrons ($t_{2g}^3 e_g^0$) and $d^2sp^3$ hybridisation. Thus $n = 3$, and $\\mu = \\sqrt{n(n+2)} = \\sqrt{3(5)} = \\sqrt{15} \\approx 3.87\\text{ BM}$.",
    difficulty: "Easy",
    topic: "Valence Bond Theory",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-25",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "In an octahedral crystal field, why are the $e_g$ orbitals ($d_{x^2-y^2}$ and $d_{z^2}$) raised in energy relative to the $t_{2g}$ orbitals ($d_{xy}, d_{yz}, d_{xz}$)?",
    options: [
      "The $e_g$ orbitals have lower principal quantum number than $t_{2g}$ orbitals",
      "The lobes of $e_g$ orbitals point directly along the coordinate axes toward the approaching ligands, causing greater electrostatic repulsion",
      "The $t_{2g}$ orbitals point directly at the ligands and attract them strongly",
      "Only $e_g$ orbitals can participate in $\\pi$-bonding with ligands",
    ],
    correctIndex: 1,
    explanation:
      "In an octahedral field, the six ligands approach along the $\\pm x, \\pm y, \\pm z$ axes. Because the $d_{x^2-y^2}$ and $d_{z^2}$ ($e_g$) orbitals lie directly along these axes, electrons in them experience stronger repulsion than electrons in the $t_{2g}$ orbitals lying between the axes.",
    difficulty: "Easy",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-26",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Why does an aqueous solution of $[\\text{Ti(H}_2\\text{O)}_6]^{3+}$ ($Z$ of $\\text{Ti} = 22$) appear violet in colour?",
    options: [
      "Because $\\text{Ti}^{3+}$ has a $d^0$ configuration and emits violet fluorescence",
      "Because water ligands undergo oxidation to $\\text{O}_2$",
      "Because the single $3d$ electron undergoes a $d\\text{--}d$ transition ($t_{2g}^1 e_g^0 \\rightarrow t_{2g}^0 e_g^1$) by absorbing blue-green light and transmitting violet",
      "Because $[\\text{Ti(H}_2\\text{O)}_6]^{3+}$ is tetrahedral with $\\Delta_t > \\Delta_o$",
    ],
    correctIndex: 2,
    explanation:
      "$\\text{Ti}^{3+}$ has a $3d^1$ configuration ($t_{2g}^1 e_g^0$). It absorbs visible light in the blue-green region ($\\approx 498\\text{ nm}$) to excite the electron to the $e_g$ level ($t_{2g}^0 e_g^1$), and the transmitted complementary light appears violet.",
    difficulty: "Easy",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-27",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "In black-and-white photography, unexposed $\\text{AgBr}$ on the developed film is dissolved by washing with hypo solution ($\\text{Na}_2\\text{S}_2\\text{O}_3$) to form which soluble complex ion?",
    options: [
      "$[\\text{Ag(CN)}_2]^-$",
      "$[\\text{Ag(NH}_3)_2]^+$",
      "$[\\text{AgCl}_2]^-$",
      "$[\\text{Ag(S}_2\\text{O}_3)_2]^{3-}$",
    ],
    correctIndex: 3,
    explanation:
      "During photographic fixing, sodium thiosulphate (hypo) reacts with undecomposed $\\text{AgBr}$ to form the soluble complex ion $[\\text{Ag(S}_2\\text{O}_3)_2]^{3-}$, removing excess silver bromide from the film.",
    difficulty: "Easy",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-28",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "When $1\\text{ mole}$ of $\\text{PtCl}_4 \\cdot 4\\text{NH}_3$ is treated with excess $\\text{AgNO}_3$ solution, $2\\text{ moles}$ of $\\text{AgCl}$ are precipitated. What is the correct formula of the complex and the total number of ions furnished by one formula unit in water?",
    options: [
      "$[\\text{Pt(NH}_3)_4\\text{Cl}_2]\\text{Cl}_2$, $3$ ions",
      "$[\\text{Pt(NH}_3)_4\\text{Cl}_3]\\text{Cl}$, $2$ ions",
      "$[\\text{Pt(NH}_3)_4]\\text{Cl}_4$, $5$ ions",
      "$[\\text{Pt(NH}_3)_2\\text{Cl}_4] \\cdot 2\\text{NH}_3$, $1$ ion",
    ],
    correctIndex: 0,
    explanation:
      "Precipitation of $2\\text{ moles}$ of $\\text{AgCl}$ indicates $2$ ionisable $\\text{Cl}^-$ ions outside the coordination sphere, while the remaining $2\\text{ Cl}^-$ and $4\\text{ NH}_3$ ligands satisfy the coordination number $6$ inside: $[\\text{Pt(NH}_3)_4\\text{Cl}_2]\\text{Cl}_2$. It dissociates into $1$ $[\\text{Pt(NH}_3)_4\\text{Cl}_2]^{2+}$ cation and $2$ $\\text{Cl}^-$ anions ($3$ ions total).",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-29",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the correct IUPAC name of the coordination compound $[\\text{Pt(en)}_2\\text{Cl}_2](\\text{NO}_3)_2$?",
    options: [
      "Bis(ethane-1,2-diamine)dichloridoplatinum(II) nitrate",
      "Dichloridobis(ethane-1,2-diamine)platinum(IV) nitrate",
      "Dichloridodi(ethane-1,2-diamine)platinum(IV) dinitrate",
      "Dichloridobis(ethane-1,2-diamine)platinate(IV) nitrate",
    ],
    correctIndex: 1,
    explanation:
      "Platinum's oxidation state is $x + 2(0) + 2(-1) + 2(-1) = 0 \\implies x = +4$. Naming ligands alphabetically (ignoring multiplicative prefixes `di-` and `bis-`), `chlorido` precedes `ethane-1,2-diamine`, and `bis` is used for the polydentate ligand containing `di` in its name. Hence: dichloridobis(ethane-1,2-diamine)platinum(IV) nitrate.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-30",
    subject: "chemistry",
    chapterId: "chem-5",
    question: "What is the correct IUPAC name of $\\text{K}_2[\\text{HgI}_4]$?",
    options: [
      "Dipotassium tetraiodidomercury(II)",
      "Potassium tetraiodomercury(II)",
      "Potassium tetraiodidomercurate(II)",
      "Potassium tetraiodidomercurate(IV)",
    ],
    correctIndex: 2,
    explanation:
      "The oxidation state of mercury is $2(+1) + x + 4(-1) = 0 \\implies x = +2$. Since the coordination sphere $[\\text{HgI}_4]^{2-}$ is anionic, the metal ends in `-ate` (`mercurate`), and the counter-cation prefix `di-` is omitted: potassium tetraiodidomercurate(II).",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-31",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following octahedral complexes exhibits facial ($\\text{fac}$) and meridional ($\\text{mer}$) geometrical isomerism?",
    options: [
      "$[\\text{Co(NH}_3)_5\\text{Cl}]^{2+}$",
      "$[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$",
      "$[\\text{Co(en)}_3]^{3+}$",
      "$[\\text{Co(NH}_3)_3(\\text{NO}_2)_3]$",
    ],
    correctIndex: 3,
    explanation:
      "Octahedral complexes of the type $[\\text{Ma}_3\\text{b}_3]$, such as $[\\text{Co(NH}_3)_3(\\text{NO}_2)_3]$, show $\\text{fac}$ (three identical donor atoms occupying one triangular face) and $\\text{mer}$ (three identical donor atoms along a meridian) geometrical isomerism.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-32",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Why do tetrahedral complexes of the general formula $[\\text{Ma}_2\\text{b}_2]$, such as $[\\text{Zn(NH}_3)_2\\text{Cl}_2]$, NOT exhibit geometrical (cis-trans) isomerism?",
    options: [
      "Because all four ligand positions around the central metal atom are equivalent and adjacent to each other",
      "Because tetrahedral complexes undergo rapid racemisation in solution",
      "Because all tetrahedral complexes are diamagnetic",
      "Because $\\text{Zn}^{2+}$ has a coordination number of $6$ in aqueous solution",
    ],
    correctIndex: 0,
    explanation:
      "In a regular tetrahedron, all four coordination positions are equivalent and separated by equal bond angles ($109.5^\\circ$). Thus, relative positions of ligands cannot be distinguished as cis or trans, so geometrical isomerism does not exist.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-33",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following coordination entities is chiral and exists as a pair of $d$- and $l$-optical isomers?",
    options: [
      "$[\\text{Co(NH}_3)_6]^{3+}$",
      "$[\\text{Cr(C}_2\\text{O}_4)_3]^{3-}$",
      "$\\text{trans-}[\\text{Pt(en)}_2\\text{Cl}_2]^{2+}$",
      "$[\\text{Ni(CN)}_4]^{2-}$",
    ],
    correctIndex: 1,
    explanation:
      "$[\\text{Cr(C}_2\\text{O}_4)_3]^{3-}$ is an octahedral tris-chelate complex ($[\\text{M(AA)}_3]$) lacking a plane or centre of symmetry, so it exists as two non-superimposable mirror-image enantiomers ($d$ and $l$). The other three species possess planes of symmetry.",
    difficulty: "Moderate",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-34",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the difference in the number of unpaired electrons between $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$ and $[\\text{Fe(CN)}_6]^{4-}$ ($Z$ of $\\text{Fe} = 26$)?",
    options: ["$0$", "$2$", "$4$", "$5$"],
    correctIndex: 2,
    explanation:
      "Both complexes contain $\\text{Fe}^{2+}$ ($3d^6$). With weak-field $\\text{H}_2\\text{O}$, $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$ is high-spin ($t_{2g}^4 e_g^2$) with $4$ unpaired electrons. With strong-field $\\text{CN}^-$, $[\\text{Fe(CN)}_6]^{4-}$ is low-spin ($t_{2g}^6 e_g^0$) with $0$ unpaired electrons. Hence the difference is $4 - 0 = 4$.",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-35",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What are the hybridisation of $\\text{Mn}$ and the number of unpaired electrons in $[\\text{Mn(CN)}_6]^{3-}$ ($Z$ of $\\text{Mn} = 25$)?",
    options: [
      "$sp^3d^2$, $4$ unpaired electrons",
      "$d^2sp^3$, $0$ unpaired electrons",
      "$sp^3d^2$, $2$ unpaired electrons",
      "$d^2sp^3$, $2$ unpaired electrons",
    ],
    correctIndex: 3,
    explanation:
      "In $[\\text{Mn(CN)}_6]^{3-}$, $\\text{Mn}^{3+}$ has a $3d^4$ configuration. Strong-field $\\text{CN}^-$ causes pairing of electrons in $3d$ orbitals ($t_{2g}^4 e_g^0$), leaving two vacant $3d$ orbitals for $d^2sp^3$ hybridisation and $2$ unpaired electrons ($\\mu \\approx 2.83\\text{ BM}$).",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-36",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following coordination entities has a spin-only magnetic moment of $5.92\\text{ BM}$?",
    options: [
      "$[\\text{MnBr}_4]^{2-}$",
      "$[\\text{Fe(CN)}_6]^{3-}$",
      "$[\\text{CoF}_6]^{3-}$",
      "$[\\text{Ni(H}_2\\text{O)}_6]^{2+}$",
    ],
    correctIndex: 0,
    explanation:
      "A magnetic moment of $5.92\\text{ BM} = \\sqrt{35}$ corresponds to $n = 5$ unpaired electrons. In tetrahedral $[\\text{MnBr}_4]^{2-}$, $\\text{Mn}^{2+}$ ($3d^5$) with weak-field $\\text{Br}^-$ retains all $5$ unpaired electrons. $[\\text{Fe(CN)}_6]^{3-}$ has $1$, $[\\text{CoF}_6]^{3-}$ has $4$, and $[\\text{Ni(H}_2\\text{O)}_6]^{2+}$ has $2$ unpaired electrons.",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-37",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Which of the following experimental observations CANNOT be explained by Valence Bond Theory (VBT) for coordination compounds?",
    options: [
      "Square planar geometry of $[\\text{Ni(CN)}_4]^{2-}$",
      "Absorption spectra and origin of colour in transition metal complexes",
      "Diamagnetic nature of $[\\text{Co(NH}_3)_6]^{3+}$",
      "Tetrahedral geometry of $[\\text{NiCl}_4]^{2-}$",
    ],
    correctIndex: 1,
    explanation:
      "Valence Bond Theory does not account for the splitting of $d$-orbitals and therefore cannot explain the electronic absorption spectra or origin of colour in coordination compounds (nor does it quantitatively predict weak vs strong ligands or temperature-dependent magnetic data).",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-38",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "For an octahedral $d^8$ complex such as $[\\text{Ni(H}_2\\text{O)}_6]^{2+}$, what are the crystal field electronic configuration and the Crystal Field Stabilization Energy (CFSE)?",
    options: [
      "$t_{2g}^6 e_g^2,\\ -0.8\\Delta_o$",
      "$t_{2g}^5 e_g^3,\\ -0.2\\Delta_o$",
      "$t_{2g}^6 e_g^2,\\ -1.2\\Delta_o$",
      "$t_{2g}^6 e_g^2,\\ -2.4\\Delta_o$",
    ],
    correctIndex: 2,
    explanation:
      "For a $d^8$ ion in an octahedral field, the configuration is always $t_{2g}^6 e_g^2$. Using $\\text{CFSE} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o = (-0.4 \\times 6 + 0.6 \\times 2)\\Delta_o = (-2.4 + 1.2)\\Delta_o = -1.2\\Delta_o$.",
    difficulty: "Moderate",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-39",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "For a $d^6$ transition metal ion in an octahedral crystal field, $\\Delta_o = 28,000\\text{ cm}^{-1}$ and the electron pairing energy is $P = 17,600\\text{ cm}^{-1}$. What are its $t_{2g}/e_g$ configuration and magnetic behaviour?",
    options: [
      "$t_{2g}^4 e_g^2$, paramagnetic",
      "$t_{2g}^5 e_g^1$, paramagnetic",
      "$t_{2g}^3 e_g^3$, paramagnetic",
      "$t_{2g}^6 e_g^0$, diamagnetic",
    ],
    correctIndex: 3,
    explanation:
      "Since $\\Delta_o > P$ ($28,000 > 17,600\\text{ cm}^{-1}$), it is energetically favourable for the fourth, fifth, and sixth electrons to pair in the lower $t_{2g}$ orbitals rather than enter $e_g$. This yields a low-spin $t_{2g}^6 e_g^0$ configuration with zero unpaired electrons (diamagnetic).",
    difficulty: "Moderate",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-40",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "The complex ion $[\\text{Co(NH}_3)_5\\text{Cl}]^{2+}$ absorbs visible light around $535\\text{ nm}$ (yellow region). What colour does this complex exhibit in transmitted light?",
    options: ["Violet", "Green", "Blue", "Red"],
    correctIndex: 0,
    explanation:
      "When a coordination compound absorbs light of a particular wavelength, the observed colour is its complementary colour. Absorption in the yellow region ($\\approx 535\\text{ nm}$) causes $[\\text{Co(NH}_3)_5\\text{Cl}]^{2+}$ to appear violet.",
    difficulty: "Moderate",
    topic: "Crystal Field Splitting & Color",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-41",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Why are tetrahedral coordination complexes rarely formed with low-spin electronic configurations?",
    options: [
      "Tetrahedral ligands always donate $\\pi$-electrons only",
      "Because $\\Delta_t \\approx \\frac{4}{9}\\Delta_o$ is never sufficiently large to force electron pairing against $P$",
      "Because $e$ orbitals lie higher in energy than $t_2$ orbitals in tetrahedral fields",
      "Because tetrahedral complexes do not obey the spectrochemical series",
    ],
    correctIndex: 1,
    explanation:
      "In a tetrahedral field, there are only four ligands (not six) and none point directly at the $d$-orbitals, making $\\Delta_t \\approx \\frac{4}{9}\\Delta_o$. Since $\\Delta_t$ is always smaller than the pairing energy $P$ ($\\Delta_t < P$), tetrahedral complexes are high-spin.",
    difficulty: "Moderate",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-42",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "In metal carbonyls such as $[\\text{Cr(CO)}_6]$, how does synergic $\\pi$-back-bonding from filled metal $d$-orbitals into the $\\pi^*$ antibonding orbitals of $\\text{CO}$ affect bond strengths?",
    options: [
      "It weakens both the $\\text{Cr--C}$ bond and the $\\text{C--O}$ bond",
      "It strengthens both the $\\text{Cr--C}$ bond and the $\\text{C--O}$ bond",
      "It strengthens the $\\text{Cr--C}$ bond and weakens the $\\text{C--O}$ bond compared to free $\\text{CO}$",
      "It weakens the $\\text{Cr--C}$ bond and strengthens the $\\text{C--O}$ bond",
    ],
    correctIndex: 2,
    explanation:
      "Back-donation of electron density from filled metal $d$-orbitals into the vacant $\\pi^*$ antibonding molecular orbital of $\\text{CO}$ creates partial double-bond character in the $\\text{M--C}$ bond (strengthening it) while increasing antibonding occupancy in $\\text{CO}$ (decreasing the $\\text{C--O}$ bond order and stretching frequency).",
    difficulty: "Moderate",
    topic: "Valence Bond Theory",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-43",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "An aqueous solution containing $0.1\\text{ mol}$ of a coordination compound with empirical formula $\\text{CoCl}_3 \\cdot 4\\text{NH}_3$ in $1\\text{ kg}$ of water shows a freezing point depression of $0.372\\text{ K}$ ($K_f = 1.86\\text{ K kg mol}^{-1}$, assume $100\\%$ dissociation). What is the correct coordination formula?",
    options: [
      "$[\\text{Co(NH}_3)_4]\\text{Cl}_3$",
      "$[\\text{Co(NH}_3)_4\\text{Cl}]\\text{Cl}_2$",
      "$[\\text{Co(NH}_3)_3\\text{Cl}_3] \\cdot \\text{NH}_3$",
      "$[\\text{Co(NH}_3)_4\\text{Cl}_2]\\text{Cl}$",
    ],
    correctIndex: 3,
    explanation:
      "Using $\\Delta T_f = i K_f m$, we get $i = \\frac{0.372}{1.86 \\times 0.1} = 2$. Thus, one formula unit dissociates into $2$ ions in aqueous solution. For coordination number $6$, $[\\text{Co(NH}_3)_4\\text{Cl}_2]\\text{Cl}$ dissociates into $[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$ and $\\text{Cl}^-$, giving $i = 2$.",
    difficulty: "Tricky",
    topic: "IUPAC Naming & Isomerism",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-44",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What is the total number of stereoisomers (including both geometrical and optical isomers) possible for tris(glycinato)cobalt(III), $[\\text{Co(gly)}_3]$ (where $\\text{gly}^- = \\text{NH}_2\\text{CH}_2\\text{COO}^-$ is an unsymmetrical didentate ligand)?",
    options: ["$4$", "$2$", "$3$", "$6$"],
    correctIndex: 0,
    explanation:
      "An octahedral $[\\text{M(AB)}_3]$ complex with unsymmetrical bidentate ligands forms $2$ geometrical isomers: $\\text{fac}$ and $\\text{mer}$. Since neither $\\text{fac}-[\\text{Co(gly)}_3]$ nor $\\text{mer}-[\\text{Co(gly)}_3]$ possesses a plane or centre of symmetry, both exist as $d/l$ enantiomeric pairs, giving $2 \\times 2 = 4$ stereoisomers in total.",
    difficulty: "Tricky",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-45",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "For the stepwise formation of $[\\text{Cu(NH}_3)_4]^{2+}$ in aqueous solution, $\\log K_1 = 4.0$, $\\log K_2 = 3.2$, $\\log K_3 = 2.7$, and $\\log K_4 = 2.0$. What is the overall instability (dissociation) constant of $[\\text{Cu(NH}_3)_4]^{2+}$?",
    options: ["$10^{11.9}$", "$10^{-11.9}$", "$11.9$", "$10^{-4.0}$"],
    correctIndex: 1,
    explanation:
      "The overall stability constant $\\beta_4 = K_1 K_2 K_3 K_4$, so $\\log \\beta_4 = 4.0 + 3.2 + 2.7 + 2.0 = 11.9 \\implies \\beta_4 = 10^{11.9}$. The overall instability (dissociation) constant is the reciprocal of $\\beta_4$, equal to $\\frac{1}{10^{11.9}} = 10^{-11.9}$.",
    difficulty: "Tricky",
    topic: "IUPAC Naming & Isomerism",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-46",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "What are the crystal field electronic configuration and Crystal Field Stabilization Energy (CFSE) of the tetrahedral complex ion $[\\text{CoCl}_4]^{2-}$ ($Z$ of $\\text{Co} = 27$) in terms of $\\Delta_t$?",
    options: [
      "$e^4 t_2^3,\\ -0.8\\Delta_t$",
      "$e^3 t_2^4,\\ -0.6\\Delta_t$",
      "$e^4 t_2^3,\\ -1.2\\Delta_t$",
      "$t_{2g}^5 e_g^2,\\ -0.8\\Delta_t$",
    ],
    correctIndex: 2,
    explanation:
      "In $[\\text{CoCl}_4]^{2-}$, $\\text{Co}^{2+}$ has a $3d^7$ configuration. Tetrahedral complexes are high-spin ($\\Delta_t < P$), giving the configuration $e^4 t_2^3$. Since $e$ orbitals are stabilized by $-0.6\\Delta_t$ and $t_2$ orbitals are destabilized by $+0.4\\Delta_t$, $\\text{CFSE} = 4(-0.6\\Delta_t) + 3(+0.4\\Delta_t) = -2.4\\Delta_t + 1.2\\Delta_t = -1.2\\Delta_t$.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "CHEM-05-47",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Although both $\\text{Ni}^{2+}$ ($3d^8$) and $\\text{Pt}^{2+}$ ($5d^8$) are coordinated to four weak-field $\\text{Cl}^-$ ions, $[\\text{NiCl}_4]^{2-}$ is tetrahedral and paramagnetic whereas $[\\text{PtCl}_4]^{2-}$ is square planar and diamagnetic because:",
    options: [
      "$\\text{Pt}^{2+}$ has fewer $d$-electrons than $\\text{Ni}^{2+}$",
      "$\\text{Cl}^-$ acts as a strong-field ligand only for $3d$ metals",
      "The $5d$ orbitals of $\\text{Pt}^{2+}$ are more diffuse, producing a much larger crystal field splitting ($\\Delta > P$) that favours pairing and $dsp^2$ geometry",
      "$[\\text{NiCl}_4]^{2-}$ undergoes $dsp^2$ hybridisation while $[\\text{PtCl}_4]^{2-}$ undergoes $sp^3$ hybridisation",
    ],
    correctIndex: 2,
    explanation:
      "Crystal field splitting increases significantly from $3d$ to $4d$ to $5d$ transition series because the $5d$ orbitals extend farther in space and overlap more strongly with ligands. Consequently, for $5d^8$ $\\text{Pt}^{2+}$, $\\Delta > P$ even with weak-field $\\text{Cl}^-$, leading to electron pairing ($dsp^2$, square planar, diamagnetic).",
    difficulty: "Tricky",
    topic: "Valence Bond Theory",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-48",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "Arrange the following octahedral aqua complexes in INCREASING order of their crystal field splitting energy ($\\Delta_o$): I. $[\\text{Co(H}_2\\text{O)}_6]^{2+}$, II. $[\\text{Co(H}_2\\text{O)}_6]^{3+}$, III. $[\\text{Rh(H}_2\\text{O)}_6]^{3+}$ ($\\text{Co}$ is $3d$, $\\text{Rh}$ is $4d$).",
    options: [
      "$\\text{II} < \\text{I} < \\text{III}$",
      "$\\text{III} < \\text{II} < \\text{I}$",
      "$\\text{I} < \\text{III} < \\text{II}$",
      "$\\text{I} < \\text{II} < \\text{III}$",
    ],
    correctIndex: 3,
    explanation:
      "$\\Delta_o$ increases with both higher oxidation state on the metal ($\\text{Co}^{2+} < \\text{Co}^{3+}$) and descending a group from $3d$ to $4d$ ($\\text{Co}^{3+} < \\text{Rh}^{3+}$). Therefore, $\\Delta_o$ increases in the order $[\\text{Co(H}_2\\text{O)}_6]^{2+} < [\\text{Co(H}_2\\text{O)}_6]^{3+} < [\\text{Rh(H}_2\\text{O)}_6]^{3+}$, i.e., $\\text{I} < \\text{II} < \\text{III}$.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-49",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "A homoleptic octahedral complex of $\\text{Co}^{3+}$ ($Z = 27$) with a monodentate ligand $L$ exhibits a spin-only magnetic moment of $4.90\\text{ BM}$. Which statement correctly describes this complex?",
    options: [
      "It is an outer-orbital ($sp^3d^2$), high-spin complex with $\\Delta_o < P$ and $t_{2g}^4 e_g^2$ configuration",
      "It is an inner-orbital ($d^2sp^3$), low-spin complex with $\\Delta_o > P$ and $t_{2g}^6 e_g^0$ configuration",
      "It is an outer-orbital ($sp^3d^2$) complex with $2$ unpaired electrons",
      "It is a diamagnetic complex with $L$ being a strong-field ligand",
    ],
    correctIndex: 0,
    explanation:
      "A spin-only magnetic moment of $4.90\\text{ BM} = \\sqrt{4(4+2)}$ indicates $n = 4$ unpaired electrons. For $\\text{Co}^{3+}$ ($3d^6$), having $4$ unpaired electrons corresponds to the high-spin $t_{2g}^4 e_g^2$ configuration ($\\Delta_o < P$), which uses outer $4d$ orbitals ($sp^3d^2$ hybridisation).",
    difficulty: "Tricky",
    topic: "Valence Bond Theory",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "CHEM-05-50",
    subject: "chemistry",
    chapterId: "chem-5",
    question:
      "An octahedral $d^1$ complex absorbs light of wavelength $\\lambda = 500\\text{ nm}$ for its $t_{2g} \\rightarrow e_g$ electronic transition. Calculate the crystal field splitting energy $\\Delta_o$ in $\\text{kJ mol}^{-1}$. ($h = 6.626 \\times 10^{-34}\\text{ J s}$, $c = 3.0 \\times 10^8\\text{ m s}^{-1}$, $N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$)",
    options: [
      "$119.7\\text{ kJ mol}^{-1}$",
      "$239.4\\text{ kJ mol}^{-1}$",
      "$398.9\\text{ kJ mol}^{-1}$",
      "$478.8\\text{ kJ mol}^{-1}$",
    ],
    correctIndex: 1,
    explanation:
      "The molar energy corresponding to $\\lambda = 500\\text{ nm} = 5.0 \\times 10^{-7}\\text{ m}$ is $\\Delta_o = \\frac{N_A h c}{\\lambda} = \\frac{6.022 \\times 10^{23} \\times 6.626 \\times 10^{-34} \\times 3.0 \\times 10^8}{5.0 \\times 10^{-7}} = 2.394 \\times 10^5\\text{ J mol}^{-1} = 239.4\\text{ kJ mol}^{-1}$.",
    difficulty: "Tricky",
    topic: "Crystal Field Splitting & Color",
    source: "Self-Made GUJCET 2027",
  },
];
