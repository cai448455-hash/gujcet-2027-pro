import { Question } from '../../types/exam';

export const CHEMISTRY_PART2: Question[] = [
  // ============================================================================
  // CHAPTER 6: HALOALKANES AND HALOARENES (chem-6)
  // ============================================================================
  {
    id: "CHEM-06-01",
    subject: "chemistry",
    chapterId: "chem-6",
    question: "Which of the following compounds is classified as a vinylic halide?",
    options: [
      "$\\text{CH}_2=\\text{CH}\\text{--}\\text{Cl}$",
      "$\\text{CH}_2=\\text{CH}\\text{--}\\text{CH}_2\\text{Br}$",
      "$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$",
      "$\\text{CH}_3\\text{CH}_2\\text{Cl}$",
    ],
    correctIndex: 0,
    explanation:
      "In a vinylic halide, the halogen atom is bonded directly to an $sp^2$-hybridised carbon atom of a carbon-carbon double bond, as in chloroethene ($\\text{CH}_2=\\text{CH}\\text{--}\\text{Cl}$). $\\text{CH}_2=\\text{CH}\\text{--}\\text{CH}_2\\text{Br}$ is allylic and $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl}$ is benzylic.",
    difficulty: "Easy",
    topic: "SN1 vs SN2 Mechanisms",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-02",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Reaction of an alcohol with thionyl chloride ($\\text{SOCl}_2$) is the preferred laboratory method for preparing alkyl chlorides because:",
    options: [
      "It produces a mixture of alkyl halides that is easy to separate",
      "The byproducts $\\text{SO}_2$ and $\\text{HCl}$ are gases that escape, leaving pure alkyl chloride",
      "It proceeds without any catalyst or heating",
      "It converts primary alcohols directly into alkenes",
    ],
    correctIndex: 1,
    explanation:
      "In Darzen's process, $\\text{R}\\text{--}\\text{OH} + \\text{SOCl}_2 \\rightarrow \\text{R}\\text{--}\\text{Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$. Because both byproducts are gases, they escape cleanly, giving high-purity alkyl chloride.",
    difficulty: "Easy",
    topic: "SN1 vs SN2 Mechanisms",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-03",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Which named reaction is specifically used to synthesize alkyl fluorides by heating an alkyl chloride or bromide with a metallic fluoride such as $\\text{AgF}$ or $\\text{Hg}_2\\text{F}_2$?",
    options: [
      "Finkelstein reaction",
      "Sandmeyer reaction",
      "Swarts reaction",
      "Wurtz reaction",
    ],
    correctIndex: 2,
    explanation:
      "The Swarts reaction converts alkyl chlorides/bromides into alkyl fluorides using heavy metal fluorides ($\\text{AgF}$, $\\text{Hg}_2\\text{F}_2$, $\\text{CoF}_2$, or $\\text{SbF}_3$). The Finkelstein reaction uses $\\text{NaI}$ in dry acetone to form alkyl iodides.",
    difficulty: "Easy",
    topic: "SN1 vs SN2 Mechanisms",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-04",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Heating bromoethane with ethanolic $\\text{KCN}$ yields propanenitrile ($\\text{C}_2\\text{H}_5\\text{CN}$) as the major product, whereas heating with $\\text{AgCN}$ yields ethyl isocyanide ($\\text{C}_2\\text{H}_5\\text{NC}$) as the major product because:",
    options: [
      "$\\text{KCN}$ is predominantly ionic and attacks through carbon, whereas $\\text{AgCN}$ is covalent and attacks through nitrogen",
      "$\\text{AgCN}$ is more ionic than $\\text{KCN}$",
      "$\\text{KCN}$ promotes elimination whereas $\\text{AgCN}$ promotes substitution",
      "$\\text{C}_2\\text{H}_5\\text{Br}$ follows $\\text{S}_\\text{N}1$ with $\\text{KCN}$ and $\\text{S}_\\text{N}2$ with $\\text{AgCN}$",
    ],
    correctIndex: 0,
    explanation:
      "$\\text{CN}^-$ is an ambident nucleophile. Ionic $\\text{KCN}$ furnishes free $\\text{CN}^-$ ions which attack predominantly via carbon (forming a stronger $\\text{C}\\text{--}\\text{C}$ bond). Covalent $\\text{AgCN}$ blocks the carbon end, so nitrogen's lone pair attacks to give isocyanide.",
    difficulty: "Moderate",
    topic: "SN1 vs SN2 Mechanisms",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-05",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Arrange the following alkyl bromides in increasing order of reactivity towards $\\text{S}_\\text{N}2$ nucleophilic substitution: $\\text{CH}_3\\text{Br}$, $(\\text{CH}_3)_2\\text{CHBr}$, $\\text{CH}_3\\text{CH}_2\\text{Br}$, $(\\text{CH}_3)_3\\text{CBr}$.",
    options: [
      "$\\text{CH}_3\\text{Br} < \\text{CH}_3\\text{CH}_2\\text{Br} < (\\text{CH}_3)_2\\text{CHBr} < (\\text{CH}_3)_3\\text{CBr}$",
      "$(\\text{CH}_3)_2\\text{CHBr} < (\\text{CH}_3)_3\\text{CBr} < \\text{CH}_3\\text{CH}_2\\text{Br} < \\text{CH}_3\\text{Br}$",
      "$\\text{CH}_3\\text{CH}_2\\text{Br} < \\text{CH}_3\\text{Br} < (\\text{CH}_3)_2\\text{CHBr} < (\\text{CH}_3)_3\\text{CBr}$",
      "$(\\text{CH}_3)_3\\text{CBr} < (\\text{CH}_3)_2\\text{CHBr} < \\text{CH}_3\\text{CH}_2\\text{Br} < \\text{CH}_3\\text{Br}$",
    ],
    correctIndex: 3,
    explanation:
      "$\\text{S}_\\text{N}2$ reactions proceed via backside attack and are hindered by bulky substituents around the reacting carbon. Hence reactivity increases as steric hindrance decreases: $3^\\circ < 2^\\circ < 1^\\circ < \\text{methyl}$.",
    difficulty: "Moderate",
    topic: "SN1 vs SN2 Mechanisms",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-06",
    subject: "chemistry",
    chapterId: "chem-6",
    question: "Which of the following halides undergoes $\\text{S}_\\text{N}1$ solvolysis in aqueous ethanol at the fastest rate?",
    options: [
      "$\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Br}$",
      "$\\text{CH}_3\\text{CH}_2\\text{Br}$",
      "$(\\text{C}_6\\text{H}_5)_2\\text{CHBr}$",
      "$\\text{C}_6\\text{H}_5\\text{Br}$",
    ],
    correctIndex: 2,
    explanation:
      "$\\text{S}_\\text{N}1$ reaction rate depends on the stability of the carbocation intermediate. $(\\text{C}_6\\text{H}_5)_2\\text{CHBr}$ forms the diphenylmethyl carbocation $(\\text{C}_6\\text{H}_5)_2\\text{CH}^+$, which is extensively stabilized by resonance across two phenyl rings.",
    difficulty: "Moderate",
    topic: "SN1 vs SN2 Mechanisms",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-07",
    subject: "chemistry",
    chapterId: "chem-6",
    question: "Which of the following haloalkanes is chiral and exhibits optical activity?",
    options: [
      "1-Bromobutane",
      "2-Bromopropane",
      "2-Bromo-2-methylpropane",
      "2-Bromobutane",
    ],
    correctIndex: 3,
    explanation:
      "2-Bromobutane ($\\text{CH}_3\\text{CH(Br)CH}_2\\text{CH}_3$) contains an asymmetric (chiral) carbon atom bonded to four different groups: $-\\text{H}$, $-\\text{Br}$, $-\\text{CH}_3$, and $-\\text{CH}_2\\text{CH}_3$. The others lack a chiral centre.",
    difficulty: "Easy",
    topic: "Optical Activity & Chirality",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-08",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "When an optically active alkyl halide undergoes nucleophilic substitution via $\\text{S}_\\text{N}2$ and $\\text{S}_\\text{N}1$ mechanisms respectively, the stereochemical outcomes are:",
    options: [
      "Racemisation in $\\text{S}_\\text{N}2$ and inversion in $\\text{S}_\\text{N}1$",
      "Retention in both $\\text{S}_\\text{N}2$ and $\\text{S}_\\text{N}1$",
      "Inversion in both $\\text{S}_\\text{N}2$ and $\\text{S}_\\text{N}1$",
      "Inversion of configuration in $\\text{S}_\\text{N}2$ and racemisation in $\\text{S}_\\text{N}1$",
    ],
    correctIndex: 3,
    explanation:
      "Concerted backside attack in $\\text{S}_\\text{N}2$ causes complete inversion of configuration (Walden inversion), whereas formation of an $sp^2$-hybridised planar carbocation in $\\text{S}_\\text{N}1$ allows attack from either face, leading to racemisation.",
    difficulty: "Moderate",
    topic: "Optical Activity & Chirality",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-09",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Heating 2-bromopentane with alcoholic $\\text{KOH}$ yields which major alkene according to Zaitsev's rule?",
    options: ["Pent-2-ene", "Pent-1-ene", "2-Methylbut-1-ene", "Pentan-2-ol"],
    correctIndex: 0,
    explanation:
      "According to Zaitsev's rule, dehydrohalogenation predominantly forms the more highly substituted (more stable) alkene. Hence 2-bromopentane gives pent-2-ene ($\\sim 81\\%$) as the major product and pent-1-ene as the minor product.",
    difficulty: "Moderate",
    topic: "SN1 vs SN2 Mechanisms",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-10",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Chlorobenzene is much less reactive towards nucleophilic substitution than chloroethane primarily because:",
    options: [
      "The $\\text{C}\\text{--}\\text{Cl}$ bond in chlorobenzene has partial double bond character due to resonance and involves an $sp^2$-hybridised carbon",
      "Chlorobenzene forms a highly stable phenyl carbocation",
      "Chlorine acts as an electron-donating inductive group",
      "Chlorobenzene undergoes $\\text{S}_\\text{N}2$ substitution faster than chloroethane",
    ],
    correctIndex: 0,
    explanation:
      "Resonance in chlorobenzene gives the $\\text{C}\\text{--}\\text{Cl}$ bond partial double bond character, and the shorter, stronger $sp^2$-$\\text{C}\\text{--}\\text{Cl}$ bond is difficult to cleave. Additionally, the electron-rich ring repels nucleophiles and the phenyl cation is unstable.",
    difficulty: "Moderate",
    topic: "Aryl Halide Reactions",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-11",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "When a mixture of bromobenzene and bromoethane is heated with sodium metal in dry ether to give ethylbenzene as a major product, the reaction is called:",
    options: [
      "Wurtz reaction",
      "Fittig reaction",
      "Wurtz-Fittig reaction",
      "Friedel-Crafts reaction",
    ],
    correctIndex: 2,
    explanation:
      "Coupling of an aryl halide and an alkyl halide with sodium in dry ether to form an alkylarene ($\\text{C}_6\\text{H}_5\\text{Br} + \\text{C}_2\\text{H}_5\\text{Br} + 2\\text{Na} \\rightarrow \\text{C}_6\\text{H}_5\\text{C}_2\\text{H}_5 + 2\\text{NaBr}$) is the Wurtz-Fittig reaction.",
    difficulty: "Moderate",
    topic: "Aryl Halide Reactions",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-12",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Chloroform ($\\text{CHCl}_3$) is stored in closed dark-coloured bottles completely filled to the brim in order to prevent its photochemical oxidation by air into a poisonous gas called:",
    options: [
      "Carbon monoxide ($\\text{CO}$)",
      "Mustard gas",
      "Carbon tetrachloride ($\\text{CCl}_4$)",
      "Phosgene ($\\text{COCl}_2$)",
    ],
    correctIndex: 3,
    explanation:
      "In the presence of sunlight and air, chloroform slowly oxidizes via $2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{h\\nu} 2\\text{COCl}_2 + 2\\text{HCl}$ to form carbonyl chloride (phosgene), an extremely toxic gas.",
    difficulty: "Easy",
    topic: "Aryl Halide Reactions",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-13",
    subject: "chemistry",
    chapterId: "chem-6",
    question: "Why must Grignard reagents ($\\text{RMgX}$) be prepared under strictly anhydrous conditions?",
    options: [
      "Water oxidizes magnesium directly to $\\text{MgO}_2$",
      "Grignard reagents react rapidly with moisture to yield hydrocarbons ($\\text{R}\\text{--}\\text{H}$)",
      "Dry ether acts as a strong oxidizing agent",
      "Water converts $\\text{RMgX}$ into an ester",
    ],
    correctIndex: 1,
    explanation:
      "The $\\text{C}\\text{--}\\text{Mg}$ bond in Grignard reagents is highly polar, making the alkyl/aryl carbon strongly basic. Even traces of water protonate it immediately: $\\text{RMgX} + \\text{H}_2\\text{O} \\rightarrow \\text{RH} + \\text{Mg(OH)X}$.",
    difficulty: "Tricky",
    topic: "SN1 vs SN2 Mechanisms",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-14",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Arrange the following aryl chlorides in decreasing order of reactivity towards nucleophilic substitution with aqueous $\\text{NaOH}$: I. Chlorobenzene, II. 4-Nitrochlorobenzene, III. 2,4-Dinitrochlorobenzene, IV. 2,4,6-Trinitrochlorobenzene.",
    options: [
      "$\\text{I} > \\text{II} > \\text{III} > \\text{IV}$",
      "$\\text{IV} > \\text{III} > \\text{II} > \\text{I}$",
      "$\\text{III} > \\text{IV} > \\text{II} > \\text{I}$",
      "$\\text{IV} > \\text{II} > \\text{III} > \\text{I}$",
    ],
    correctIndex: 1,
    explanation:
      "Electron-withdrawing $-\\text{NO}_2$ groups at ortho and para positions stabilize the negative charge of the Meisenheimer carbanion intermediate. Thus reactivity increases with the number of ortho/para $-\\text{NO}_2$ groups: $\\text{IV} > \\text{III} > \\text{II} > \\text{I}$.",
    difficulty: "Tricky",
    topic: "Aryl Halide Reactions",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-06-15",
    subject: "chemistry",
    chapterId: "chem-6",
    question:
      "Among the three isomeric dichlorobenzenes (ortho, meta, and para), which statement correctly describes their dipole moment and melting point?",
    options: [
      "Ortho-dichlorobenzene has the highest melting point",
      "Para-dichlorobenzene has zero dipole moment and the lowest melting point",
      "Para-dichlorobenzene has zero dipole moment and the highest melting point",
      "Meta-dichlorobenzene has zero dipole moment",
    ],
    correctIndex: 2,
    explanation:
      "In para-dichlorobenzene, the two opposite $\\text{C}\\text{--}\\text{Cl}$ bond dipoles cancel completely ($\\mu = 0$), and its high molecular symmetry allows close packing in the crystal lattice, giving it the highest melting point ($323\\text{ K}$) among the three isomers.",
    difficulty: "Tricky",
    topic: "Aryl Halide Reactions",
    source: "GUJCET 2027 Bank",
  },

  // ============================================================================
  // CHAPTER 7: ALCOHOLS, PHENOLS AND ETHERS (chem-7)
  // ============================================================================
  {
    id: "CHEM-07-01",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Propene reacts with diborane ($\\text{B}_2\\text{H}_6$) in THF followed by oxidation with $\\text{H}_2\\text{O}_2$ in aqueous $\\text{NaOH}$ to give predominantly:",
    options: ["Propan-2-ol", "Propan-1-ol", "Propane-1,2-diol", "Propanone"],
    correctIndex: 1,
    explanation:
      "Hydroboration-oxidation adds water across a double bond with overall anti-Markovnikov regioselectivity (syn addition), converting propene into propan-1-ol ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}$) in high yield.",
    difficulty: "Easy",
    topic: "Lucas Test & Dehydration",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-02",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Which of the following alcohols reacts immediately with Lucas reagent (conc. $\\text{HCl}$ and anhydrous $\\text{ZnCl}_2$) at room temperature to produce turbidity?",
    options: [
      "Butan-1-ol",
      "Butan-2-ol",
      "2-Methylpropan-1-ol",
      "2-Methylpropan-2-ol",
    ],
    correctIndex: 3,
    explanation:
      "In the Lucas test, tertiary alcohols form a stable $3^\\circ$ carbocation rapidly and produce immediate turbidity. 2-Methylpropan-2-ol is a $3^\\circ$ alcohol, butan-2-ol is $2^\\circ$ ($\\sim 5\\text{ min}$), and the remaining two are $1^\\circ$ (no turbidity at room temperature).",
    difficulty: "Easy",
    topic: "Lucas Test & Dehydration",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-03",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "In the commercial cumene process, air oxidation of cumene (isopropylbenzene) followed by acid hydrolysis produces phenol along with which important byproduct?",
    options: ["Acetone", "Acetaldehyde", "Methanol", "Benzaldehyde"],
    correctIndex: 0,
    explanation:
      "Cumene is oxidized by air to cumene hydroperoxide, which upon treatment with dilute $\\text{H}_2\\text{SO}_4$ decomposes into phenol ($\\text{C}_6\\text{H}_5\\text{OH}$) and acetone ($\\text{CH}_3\\text{COCH}_3$).",
    difficulty: "Easy",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-04",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Arrange the following compounds in increasing order of acidic strength: I. Phenol, II. 4-Methylphenol ($p$-cresol), III. 4-Nitrophenol, IV. Ethanol.",
    options: [
      "$\\text{IV} < \\text{I} < \\text{II} < \\text{III}$",
      "$\\text{II} < \\text{IV} < \\text{I} < \\text{III}$",
      "$\\text{IV} < \\text{II} < \\text{I} < \\text{III}$",
      "$\\text{III} < \\text{I} < \\text{II} < \\text{IV}$",
    ],
    correctIndex: 2,
    explanation:
      "Ethanol ($pK_a \\approx 15.9$) is much weaker than phenols because ethoxide ion is not resonance stabilized. An electron-donating $-\\text{CH}_3$ group weakens acidity (4-methylphenol, $pK_a \\approx 10.2 <$ phenol, $pK_a \\approx 10.0$), while $-\\text{NO}_2$ strongly stabilizes phenoxide ion (4-nitrophenol, $pK_a \\approx 7.1$).",
    difficulty: "Moderate",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-05",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Arrange the following alcohols in decreasing order of ease of acid-catalysed dehydration with concentrated $\\text{H}_2\\text{SO}_4$:",
    options: [
      "Propan-1-ol $>$ Propan-2-ol $>$ 2-Methylpropan-2-ol",
      "2-Methylpropan-2-ol $>$ Propan-2-ol $>$ Propan-1-ol",
      "Propan-2-ol $>$ 2-Methylpropan-2-ol $>$ Propan-1-ol",
      "2-Methylpropan-2-ol $>$ Propan-1-ol $>$ Propan-2-ol",
    ],
    correctIndex: 1,
    explanation:
      "Acid-catalysed dehydration proceeds through a carbocation intermediate. Since carbocation stability follows $3^\\circ > 2^\\circ > 1^\\circ$, the ease of dehydration is 2-methylpropan-2-ol ($3^\\circ$) $>$ propan-2-ol ($2^\\circ$) $>$ propan-1-ol ($1^\\circ$).",
    difficulty: "Moderate",
    topic: "Lucas Test & Dehydration",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-06",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "When vapours of 2-methylpropan-2-ol are passed over heated copper at $573\\text{ K}$, the major organic product obtained is:",
    options: [
      "2-Methylpropanone",
      "2-Methylpropanal",
      "2-Methylpropene",
      "2-Methylpropane",
    ],
    correctIndex: 2,
    explanation:
      "While $1^\\circ$ and $2^\\circ$ alcohols undergo dehydrogenation over $\\text{Cu}$ at $573\\text{ K}$ to yield aldehydes and ketones respectively, $3^\\circ$ alcohols lack an $\\alpha$-hydrogen and undergo dehydration to form alkenes (here 2-methylpropene).",
    difficulty: "Moderate",
    topic: "Lucas Test & Dehydration",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-07",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Treating phenol with chloroform ($\\text{CHCl}_3$) in aqueous $\\text{NaOH}$ at $340\\text{ K}$ followed by acidification yields salicylaldehyde. This reaction is known as:",
    options: [
      "Reimer-Tiemann reaction",
      "Kolbe's reaction",
      "Gattermann-Koch reaction",
      "Etard reaction",
    ],
    correctIndex: 0,
    explanation:
      "The Reimer-Tiemann reaction introduces a $-\\text{CHO}$ group ortho to the phenolic $-\\text{OH}$ using $\\text{CHCl}_3$ and aqueous $\\text{NaOH}$ (via dichlorocarbene intermediate), producing salicylaldehyde.",
    difficulty: "Easy",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-08",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Phenol reacts with bromine water to give a white precipitate of 2,4,6-tribromophenol, whereas treating phenol with $\\text{Br}_2$ in $\\text{CS}_2$ at $273\\text{ K}$ yields predominantly:",
    options: [
      "2,4,6-Tribromophenol",
      "4-Bromophenol (major) and 2-Bromophenol (minor)",
      "3-Bromophenol",
      "Bromobenzene",
    ],
    correctIndex: 1,
    explanation:
      "In low-polarity solvent $\\text{CS}_2$, phenol does not ionize to the strongly activating phenoxide ion, so monobromination occurs to give 4-bromophenol (major) and 2-bromophenol (minor).",
    difficulty: "Moderate",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-09",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Why is the boiling point of $o$-nitrophenol much lower than that of $p$-nitrophenol, enabling their separation by steam distillation?",
    options: [
      "$o$-Nitrophenol has a lower molecular mass than $p$-nitrophenol",
      "$o$-Nitrophenol forms intermolecular hydrogen bonds while $p$-nitrophenol forms intramolecular hydrogen bonds",
      "$o$-Nitrophenol forms intramolecular hydrogen bonds while $p$-nitrophenol forms intermolecular hydrogen bonds",
      "$p$-Nitrophenol is completely non-polar",
    ],
    correctIndex: 2,
    explanation:
      "$o$-Nitrophenol forms intramolecular hydrogen bonding (chelation) between $-\\text{OH}$ and $-\\text{NO}_2$, making it steam volatile. $p$-Nitrophenol forms intermolecular hydrogen bonds that associate molecules together, raising its boiling point.",
    difficulty: "Moderate",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-10",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Which pair of reactants gives the best yield of tert-butyl ethyl ether via Williamson synthesis?",
    options: [
      "$(\\text{CH}_3)_3\\text{CBr} + \\text{C}_2\\text{H}_5\\text{ONa}$",
      "$(\\text{CH}_3)_3\\text{COH} + \\text{C}_2\\text{H}_5\\text{OH}$ with $\\text{NaOH}$",
      "$(\\text{CH}_3)_3\\text{CBr} + \\text{C}_2\\text{H}_5\\text{OH}$",
      "$(\\text{CH}_3)_3\\text{CONa} + \\text{C}_2\\text{H}_5\\text{Br}$",
    ],
    correctIndex: 3,
    explanation:
      "Williamson ether synthesis proceeds via $\\text{S}_\\text{N}2$ attack and requires an unhindered $1^\\circ$ alkyl halide ($\\text{C}_2\\text{H}_5\\text{Br}$) and a tertiary alkoxide ($(\\text{CH}_3)_3\\text{CONa}$). Using $(\\text{CH}_3)_3\\text{CBr}$ with $\\text{C}_2\\text{H}_5\\text{ONa}$ results predominantly in elimination to 2-methylpropene.",
    difficulty: "Moderate",
    topic: "Williamson Ether Synthesis",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-11",
    subject: "chemistry",
    chapterId: "chem-7",
    question: "Heating phenol with zinc dust produces:",
    options: ["Benzaldehyde", "Cyclohexanol", "Diphenyl ether", "Benzene"],
    correctIndex: 3,
    explanation:
      "Phenol is reduced to benzene upon heating with zinc dust: $\\text{C}_6\\text{H}_5\\text{OH} + \\text{Zn} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_6 + \\text{ZnO}$.",
    difficulty: "Easy",
    topic: "Phenol Acidity & Reimer-Tiemann",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-12",
    subject: "chemistry",
    chapterId: "chem-7",
    question: "Reaction of anisole ($\\text{C}_6\\text{H}_5\\text{OCH}_3$) with concentrated $\\text{HI}$ produces:",
    options: [
      "Iodobenzene and methanol",
      "Phenol and iodomethane",
      "Iodobenzene and iodomethane",
      "Phenol and methanol",
    ],
    correctIndex: 1,
    explanation:
      "In protonated anisole ($\\text{C}_6\\text{H}_5\\text{O}^+(\\text{H})\\text{CH}_3$), the $\\text{C}_{sp^2}\\text{--}\\text{O}$ bond has partial double bond character and is stronger than the $\\text{O}\\text{--}\\text{CH}_3$ bond. Thus $\\text{I}^-$ attacks the methyl carbon ($\\text{S}_\\text{N}2$), yielding phenol and iodomethane.",
    difficulty: "Moderate",
    topic: "Williamson Ether Synthesis",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-13",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "When tert-butyl methyl ether ($(\\text{CH}_3)_3\\text{C}\\text{--}\\text{O}\\text{--}\\text{CH}_3$) reacts with one equivalent of anhydrous $\\text{HI}$, the products formed are:",
    options: [
      "$(\\text{CH}_3)_3\\text{CI} + \\text{CH}_3\\text{OH}$",
      "$(\\text{CH}_3)_3\\text{COH} + \\text{CH}_3\\text{I}$",
      "$(\\text{CH}_3)_3\\text{CI} + \\text{CH}_3\\text{I}$",
      "$(\\text{CH}_3)_2\\text{C}=\\text{CH}_2 + \\text{CH}_3\\text{I}$",
    ],
    correctIndex: 0,
    explanation:
      "When one alkyl group is tertiary, cleavage of the protonated ether follows the $\\text{S}_\\text{N}1$ pathway because the stable $3^\\circ$ carbocation $(\\text{CH}_3)_3\\text{C}^+$ is formed by loss of $\\text{CH}_3\\text{OH}$. Subsequent attack by $\\text{I}^-$ produces tert-butyl iodide and methanol.",
    difficulty: "Tricky",
    topic: "Williamson Ether Synthesis",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-14",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Which carbonyl compound reacts with methylmagnesium bromide ($\\text{CH}_3\\text{MgBr}$) followed by acid hydrolysis to yield 2-methylbutan-2-ol?",
    options: ["Propanal", "Propanone", "Ethanal", "Butanone"],
    correctIndex: 3,
    explanation:
      "2-Methylbutan-2-ol has structure $(\\text{CH}_3)_2\\text{C(OH)CH}_2\\text{CH}_3$. Adding $\\text{CH}_3\\text{MgBr}$ introduces one $-\\text{CH}_3$ group and converts $\\text{C}=\\text{O}$ to $\\text{C}\\text{--}\\text{OH}$, so the starting ketone must be butanone ($\\text{CH}_3\\text{COCH}_2\\text{CH}_3$).",
    difficulty: "Tricky",
    topic: "Lucas Test & Dehydration",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-07-15",
    subject: "chemistry",
    chapterId: "chem-7",
    question:
      "Acid-catalysed dehydration of 3,3-dimethylbutan-2-ol yields which major alkene product?",
    options: [
      "3,3-Dimethylbut-1-ene",
      "2,3-Dimethylbut-1-ene",
      "2,3-Dimethylbut-2-ene",
      "2-Methylpent-2-ene",
    ],
    correctIndex: 2,
    explanation:
      "Loss of water from protonated 3,3-dimethylbutan-2-ol initially gives the $2^\\circ$ carbocation $(\\text{CH}_3)_3\\text{C}\\text{--}\\text{CH}^+\\text{--}\\text{CH}_3$, which undergoes a $1,2$-methyl shift to the more stable $3^\\circ$ carbocation $(\\text{CH}_3)_2\\text{C}^+\\text{--}\\text{CH(CH}_3)_2$. Elimination of $\\text{H}^+$ then gives the tetrasubstituted Zaitsev alkene, 2,3-dimethylbut-2-ene.",
    difficulty: "Tricky",
    topic: "Lucas Test & Dehydration",
    source: "GUJCET 2027 Bank",
  },

  // ============================================================================
  // CHAPTER 8: ALDEHYDES, KETONES AND CARBOXYLIC ACIDS (chem-8)
  // ============================================================================
  {
    id: "CHEM-08-01",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Acyl chlorides are reduced to aldehydes by hydrogenation over palladium supported on barium sulphate ($\\text{Pd}/\\text{BaSO}_4$). This reaction is called:",
    options: [
      "Stephen reaction",
      "Rosenmund reduction",
      "Etard reaction",
      "Clemmensen reduction",
    ],
    correctIndex: 1,
    explanation:
      "Catalytic hydrogenation of acyl chlorides ($\\text{RCOCl}$) over $\\text{Pd}/\\text{BaSO}_4$ (partially poisoned with sulphur/quinoline to prevent over-reduction to alcohols) yields aldehydes ($\\text{RCHO}$) and is called the Rosenmund reduction.",
    difficulty: "Easy",
    topic: "Nucleophilic Addition & Tollens",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-02",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Which of the following carbonyl compounds gives a positive silver mirror test with Tollens' reagent (ammoniacal silver nitrate)?",
    options: ["Propanone", "Acetophenone", "Benzaldehyde", "Benzophenone"],
    correctIndex: 2,
    explanation:
      "Aldehydes (both aliphatic and aromatic, including benzaldehyde) reduce Tollens' reagent ($[\\text{Ag(NH}_3)_2]^+$) in basic medium to metallic silver, whereas ketones do not.",
    difficulty: "Easy",
    topic: "Nucleophilic Addition & Tollens",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-03",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Which of the following aldehydes does NOT give a reddish-brown precipitate of $\\text{Cu}_2\\text{O}$ with Fehling's solution?",
    options: ["Methanal", "Ethanal", "Propanal", "Benzaldehyde"],
    correctIndex: 3,
    explanation:
      "Fehling's solution is a mild oxidizing agent that oxidizes aliphatic aldehydes (methanal, ethanal, propanal) to carboxylate ions, but aromatic aldehydes such as benzaldehyde do NOT respond to Fehling's test.",
    difficulty: "Easy",
    topic: "Nucleophilic Addition & Tollens",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-04",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Arrange the following carbonyl compounds in increasing order of reactivity towards nucleophilic addition reactions (e.g., with $\\text{HCN}$): I. Propanone, II. Ethanal, III. Methanal, IV. Butan-2-one.",
    options: [
      "$\\text{IV} < \\text{I} < \\text{II} < \\text{III}$",
      "$\\text{III} < \\text{II} < \\text{I} < \\text{IV}$",
      "$\\text{I} < \\text{IV} < \\text{II} < \\text{III}$",
      "$\\text{IV} < \\text{II} < \\text{I} < \\text{III}$",
    ],
    correctIndex: 0,
    explanation:
      "Reactivity towards nucleophilic addition decreases as steric hindrance and $+I$ electron-donating effect of alkyl groups increase. Thus ketones are less reactive than aldehydes: butan-2-one $<$ propanone $<$ ethanal $<$ methanal.",
    difficulty: "Moderate",
    topic: "Nucleophilic Addition & Tollens",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-05",
    subject: "chemistry",
    chapterId: "chem-8",
    question: "Which pair of compounds can be distinguished by the iodoform test ($\\text{I}_2 / \\text{NaOH}$)?",
    options: [
      "Ethanal and Propanone",
      "Pentan-2-one and Pentan-3-one",
      "Propan-2-ol and Ethanal",
      "Acetophenone and Propanone",
    ],
    correctIndex: 1,
    explanation:
      "The iodoform test is positive for compounds containing a $\\text{CH}_3\\text{CO}\\text{--}$ or $\\text{CH}_3\\text{CH(OH)}\\text{--}$ group. Pentan-2-one ($\\text{CH}_3\\text{COCH}_2\\text{CH}_2\\text{CH}_3$) gives a yellow precipitate of $\\text{CHI}_3$, whereas pentan-3-one ($\\text{C}_2\\text{H}_5\\text{COC}_2\\text{H}_5$) does not.",
    difficulty: "Moderate",
    topic: "Nucleophilic Addition & Tollens",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-06",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Which of the following aldehydes undergoes the Cannizzaro reaction when heated with concentrated $\\text{NaOH}$?",
    options: ["Ethanal", "Propanal", "Benzaldehyde", "2-Methylpropanal"],
    correctIndex: 2,
    explanation:
      "The Cannizzaro reaction (self-oxidation and reduction) occurs only in aldehydes that have NO $\\alpha$-hydrogen atom. Benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$) has no $\\alpha$-hydrogen and forms benzyl alcohol and sodium benzoate.",
    difficulty: "Easy",
    topic: "Aldol & Cannizzaro Reactions",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-07",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Treatment of ethanal ($\\text{CH}_3\\text{CHO}$) with dilute $\\text{NaOH}$ followed by warming yields which major $\\alpha,\\beta$-unsaturated aldehyde?",
    options: ["But-2-enal", "But-3-enal", "2-Methylpropenal", "Pent-2-enal"],
    correctIndex: 0,
    explanation:
      "Ethanal undergoes aldol addition in dilute $\\text{NaOH}$ to form 3-hydroxybutanal (aldol), which dehydrates on warming to form but-2-enal ($\\text{CH}_3\\text{CH}=\\text{CHCHO}$).",
    difficulty: "Moderate",
    topic: "Aldol & Cannizzaro Reactions",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-08",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "To reduce the carbonyl group ($>\\text{C}=\\text{O} \\rightarrow >\\text{CH}_2$) of an acid-sensitive keto compound into an alkane, which reagent is preferred?",
    options: [
      "$\\text{Zn}\\text{--}\\text{Hg} / \\text{conc. HCl}$",
      "$\\text{LiAlH}_4 / \\text{ether}$",
      "$\\text{NaBH}_4 / \\text{CH}_3\\text{OH}$",
      "$\\text{NH}_2\\text{NH}_2$ followed by heating with $\\text{KOH}$ in ethylene glycol",
    ],
    correctIndex: 3,
    explanation:
      "Wolff-Kishner reduction ($\\text{NH}_2\\text{NH}_2$ followed by $\\text{KOH}$ in ethylene glycol, $\\Delta$) operates under basic conditions and is preferred for acid-sensitive substrates, unlike Clemmensen reduction ($\\text{Zn}\\text{--}\\text{Hg}/\\text{conc. HCl}$).",
    difficulty: "Moderate",
    topic: "Nucleophilic Addition & Tollens",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-09",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Oxidation of toluene with chromyl chloride ($\\text{CrO}_2\\text{Cl}_2$) in $\\text{CS}_2$ followed by hydrolysis produces benzaldehyde. This reaction is known as:",
    options: [
      "Gattermann-Koch reaction",
      "Etard reaction",
      "Kolbe reaction",
      "Stephen reaction",
    ],
    correctIndex: 1,
    explanation:
      "The Etard reaction oxidizes toluene using chromyl chloride ($\\text{CrO}_2\\text{Cl}_2$) via a chromium complex that hydrolyses cleanly to benzaldehyde.",
    difficulty: "Moderate",
    topic: "Nucleophilic Addition & Tollens",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-10",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Carboxylic acids containing an $\\alpha$-hydrogen react with $\\text{Cl}_2$ or $\\text{Br}_2$ in the presence of a small amount of red phosphorus to yield $\\alpha$-halocarboxylic acids. This reaction is called:",
    options: [
      "Hell-Volhard-Zelinsky (HVZ) reaction",
      "Perkin reaction",
      "Cannizzaro reaction",
      "Hofmann bromamide reaction",
    ],
    correctIndex: 0,
    explanation:
      "$\\alpha$-Halogenation of carboxylic acids using $\\text{X}_2 / \\text{red P}$ followed by $\\text{H}_2\\text{O}$ is the Hell-Volhard-Zelinsky (HVZ) reaction.",
    difficulty: "Moderate",
    topic: "Acidity of Carboxylic Acids",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-11",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Why are carboxylic acids ($pK_a \\approx 4\\text{--}5$) much stronger acids than phenols ($pK_a \\approx 10$)?",
    options: [
      "Phenols do not show resonance stabilization of phenoxide ion",
      "Carboxylic acids form stronger intramolecular hydrogen bonds",
      "The carboxylate ion is stabilized by two equivalent resonance structures with negative charge on two electronegative oxygen atoms",
      "Carboxylic acids have lower molar mass than phenols",
    ],
    correctIndex: 2,
    explanation:
      "The carboxylate ion ($\\text{RCOO}^-$) has two equivalent resonance structures where the negative charge is shared equally by two electronegative oxygen atoms, whereas in phenoxide ion the structures are non-equivalent and place negative charge on less electronegative ring carbons.",
    difficulty: "Easy",
    topic: "Acidity of Carboxylic Acids",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-12",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "Arrange the following carboxylic acids in increasing order of acidic strength: I. $\\text{CH}_3\\text{COOH}$, II. $\\text{FCH}_2\\text{COOH}$, III. $\\text{ClCH}_2\\text{COOH}$, IV. $\\text{CF}_3\\text{COOH}$.",
    options: [
      "$\\text{I} < \\text{II} < \\text{III} < \\text{IV}$",
      "$\\text{I} < \\text{III} < \\text{II} < \\text{IV}$",
      "$\\text{IV} < \\text{II} < \\text{III} < \\text{I}$",
      "$\\text{III} < \\text{II} < \\text{I} < \\text{IV}$",
    ],
    correctIndex: 1,
    explanation:
      "Electron-withdrawing $-I$ groups stabilize the carboxylate anion and increase acidity. Since fluorine is more electronegative than chlorine and three fluorines exert a much stronger $-I$ effect than one, acidity increases as $\\text{CH}_3\\text{COOH} < \\text{ClCH}_2\\text{COOH} < \\text{FCH}_2\\text{COOH} < \\text{CF}_3\\text{COOH}$.",
    difficulty: "Moderate",
    topic: "Acidity of Carboxylic Acids",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-13",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "When a mixture of ethanal and propanal is treated with dilute $\\text{NaOH}$ and heated, how many total aldol condensation products (excluding stereoisomers) are obtained?",
    options: ["$2$", "$3$", "$4$", "$6$"],
    correctIndex: 2,
    explanation:
      "Both ethanal and propanal possess $\\alpha$-hydrogens, so each can act as both nucleophile (enolate) and electrophile: this yields $2$ self-aldol products (but-2-enal and 2-methylpent-2-enal) plus $2$ cross-aldol products (pent-2-enal and 2-methylbut-2-enal), giving $4$ products in total.",
    difficulty: "Tricky",
    topic: "Aldol & Cannizzaro Reactions",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-14",
    subject: "chemistry",
    chapterId: "chem-8",
    question:
      "An alkene $A$ ($\\text{C}_6\\text{H}_{12}$) on reductive ozonolysis gives only a single carbonyl compound $B$, which responds positively to both the $2,4$-DNP test and the iodoform test, but does NOT reduce Tollens' reagent. Identify $A$ and $B$.",
    options: [
      "$A$: 2,3-Dimethylbut-2-ene, $B$: Propanone",
      "$A$: Hex-3-ene, $B$: Propanal",
      "$A$: 2-Methylpent-2-ene, $B$: Propanone",
      "$A$: 3-Methylpent-2-ene, $B$: Butanone",
    ],
    correctIndex: 0,
    explanation:
      "Since $B$ gives a $2,4$-DNP derivative and iodoform test but fails Tollens' test, $B$ is a methyl ketone. Because $\\text{C}_6\\text{H}_{12}$ yields only one product $B$, $B$ must have $3$ carbons: propanone ($\\text{CH}_3\\text{COCH}_3$). Joining two propanone units gives $A$: 2,3-dimethylbut-2-ene.",
    difficulty: "Tricky",
    topic: "Nucleophilic Addition & Tollens",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-08-15",
    subject: "chemistry",
    chapterId: "chem-8",
    question: "Which of the following substituted benzoic acids is the strongest acid in water?",
    options: [
      "Benzoic acid",
      "4-Methoxybenzoic acid",
      "3-Nitrobenzoic acid",
      "2-Nitrobenzoic acid",
    ],
    correctIndex: 3,
    explanation:
      "Due to the ortho effect (steric inhibition of resonance of the $-\\text{COOH}$ group combined with the strong $-I$ inductive effect of the adjacent $-\\text{NO}_2$ group), 2-nitrobenzoic acid ($pK_a \\approx 2.17$) is stronger than 3-nitrobenzoic acid ($3.49$), benzoic acid ($4.19$), and 4-methoxybenzoic acid ($4.47$).",
    difficulty: "Tricky",
    topic: "Acidity of Carboxylic Acids",
    source: "GUJCET 2027 Bank",
  },

  // ============================================================================
  // CHAPTER 9: AMINES (chem-9)
  // ============================================================================
  {
    id: "CHEM-09-01",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Treating an acid amide ($\\text{RCONH}_2$) with $\\text{Br}_2$ in aqueous or ethanolic $\\text{NaOH}$ gives a primary amine with one carbon atom less than the parent amide. This reaction is known as:",
    options: [
      "Gabriel phthalimide synthesis",
      "Hofmann bromamide degradation",
      "Carbylamine reaction",
      "Mendius reduction",
    ],
    correctIndex: 1,
    explanation:
      "In the Hofmann bromamide degradation reaction ($\\text{RCONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow \\text{RNH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$), the carbonyl carbon is lost as carbonate, giving a $1^\\circ$ amine with one fewer carbon.",
    difficulty: "Easy",
    topic: "Gabriel Phthalimide & Hofmann Bromamide",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-02",
    subject: "chemistry",
    chapterId: "chem-9",
    question: "Which of the following primary amines CANNOT be synthesized by Gabriel phthalimide synthesis?",
    options: ["Methanamine", "Ethanamine", "Benzylamine", "Aniline"],
    correctIndex: 3,
    explanation:
      "Gabriel phthalimide synthesis involves nucleophilic substitution ($\\text{S}_\\text{N}2$) of an alkyl halide by potassium phthalimide. Aryl halides do not undergo $\\text{S}_\\text{N}2$ substitution with phthalimide anion under normal conditions, so aromatic amines like aniline cannot be prepared this way.",
    difficulty: "Easy",
    topic: "Gabriel Phthalimide & Hofmann Bromamide",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-03",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Heating an amine with chloroform ($\\text{CHCl}_3$) and ethanolic $\\text{KOH}$ produces a foul-smelling isocyanide (carbylamine). This test is given by:",
    options: [
      "Primary amines only",
      "Secondary amines only",
      "Tertiary amines only",
      "Both primary and secondary amines",
    ],
    correctIndex: 0,
    explanation:
      "The carbylamine reaction ($\\text{RNH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\Delta} \\text{RNC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}$) is a characteristic test exclusively for aliphatic and aromatic primary ($1^\\circ$) amines.",
    difficulty: "Easy",
    topic: "Gabriel Phthalimide & Hofmann Bromamide",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-04",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "In the gas phase, what is the correct increasing order of basicity among $\\text{NH}_3$, $\\text{CH}_3\\text{NH}_2$, $(\\text{CH}_3)_2\\text{NH}$, and $(\\text{CH}_3)_3\\text{N}$?",
    options: [
      "$\\text{NH}_3 < (\\text{CH}_3)_3\\text{N} < \\text{CH}_3\\text{NH}_2 < (\\text{CH}_3)_2\\text{NH}$",
      "$\\text{NH}_3 < \\text{CH}_3\\text{NH}_2 < (\\text{CH}_3)_2\\text{NH} < (\\text{CH}_3)_3\\text{N}$",
      "$(\\text{CH}_3)_3\\text{N} < (\\text{CH}_3)_2\\text{NH} < \\text{CH}_3\\text{NH}_2 < \\text{NH}_3$",
      "$\\text{NH}_3 < \\text{CH}_3\\text{NH}_2 < (\\text{CH}_3)_3\\text{N} < (\\text{CH}_3)_2\\text{NH}$",
    ],
    correctIndex: 1,
    explanation:
      "In the gas phase, solvation effects are absent and basicity depends purely on the $+I$ electron-releasing inductive effect of alkyl groups. Hence basicity increases with the number of methyl groups: $\\text{NH}_3 < 1^\\circ < 2^\\circ < 3^\\circ$.",
    difficulty: "Moderate",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-05",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "In aqueous solution, the correct decreasing orders of basic strength for methyl-substituted and ethyl-substituted amines are respectively:",
    options: [
      "Methyl: $2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$; Ethyl: $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$",
      "Methyl: $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$; Ethyl: $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$",
      "Methyl: $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$; Ethyl: $2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$",
      "Methyl: $1^\\circ > 2^\\circ > 3^\\circ > \\text{NH}_3$; Ethyl: $1^\\circ > 2^\\circ > 3^\\circ > \\text{NH}_3$",
    ],
    correctIndex: 2,
    explanation:
      "Due to the interplay of $+I$ effect, steric hindrance, and hydration of the substituted ammonium cation in water, the basicity order is $(\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$ for methylamines and $(\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3$ for ethylamines.",
    difficulty: "Moderate",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-06",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Which class of amine reacts with Hinsberg's reagent (benzenesulphonyl chloride, $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$) to form a sulphonamide that is INSOLUBLE in aqueous $\\text{KOH}$?",
    options: [
      "Secondary amine ($\\text{R}_2\\text{NH}$)",
      "Primary amine ($\\text{RNH}_2$)",
      "Tertiary amine ($\\text{R}_3\\text{N}$)",
      "Aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$)",
    ],
    correctIndex: 0,
    explanation:
      "A secondary amine reacts with $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$ to form $N,N$-dialkylbenzenesulphonamide ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{NR}_2$), which lacks any hydrogen on nitrogen and is therefore insoluble in alkali. Primary amines form alkali-soluble sulphonamides, while tertiary amines do not react.",
    difficulty: "Moderate",
    topic: "Gabriel Phthalimide & Hofmann Bromamide",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-07",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Arrange the following compounds of comparable molar mass in increasing order of their boiling points: $\\text{C}_4\\text{H}_9\\text{NH}_2$, $(\\text{C}_2\\text{H}_5)_2\\text{NH}$, $\\text{C}_2\\text{H}_5\\text{N(CH}_3)_2$, and $\\text{C}_4\\text{H}_9\\text{OH}$.",
    options: [
      "$\\text{C}_4\\text{H}_9\\text{NH}_2 < (\\text{C}_2\\text{H}_5)_2\\text{NH} < \\text{C}_2\\text{H}_5\\text{N(CH}_3)_2 < \\text{C}_4\\text{H}_9\\text{OH}$",
      "$\\text{C}_2\\text{H}_5\\text{N(CH}_3)_2 < (\\text{C}_2\\text{H}_5)_2\\text{NH} < \\text{C}_4\\text{H}_9\\text{NH}_2 < \\text{C}_4\\text{H}_9\\text{OH}$",
      "$\\text{C}_4\\text{H}_9\\text{OH} < \\text{C}_4\\text{H}_9\\text{NH}_2 < (\\text{C}_2\\text{H}_5)_2\\text{NH} < \\text{C}_2\\text{H}_5\\text{N(CH}_3)_2$",
      "$\\text{C}_2\\text{H}_5\\text{N(CH}_3)_2 < \\text{C}_4\\text{H}_9\\text{NH}_2 < (\\text{C}_2\\text{H}_5)_2\\text{NH} < \\text{C}_4\\text{H}_9\\text{OH}$",
    ],
    correctIndex: 1,
    explanation:
      "Intermolecular hydrogen bonding increases in the order: $3^\\circ$ amine (no $\\text{N}\\text{--}\\text{H}$, no H-bonding) $<$ $2^\\circ$ amine (one $\\text{N}\\text{--}\\text{H}$) $<$ $1^\\circ$ amine (two $\\text{N}\\text{--}\\text{H}$) $<$ alcohol (stronger $\\text{O}\\text{--}\\text{H}$ H-bonding due to higher electronegativity of oxygen).",
    difficulty: "Moderate",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-08",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Direct nitration of aniline with concentrated $\\text{HNO}_3$ and $\\text{H}_2\\text{SO}_4$ at $288\\text{ K}$ gives a substantial yield ($47\\%$) of $m$-nitroaniline along with $p$- and $o$-nitroanilines because:",
    options: [
      "The $-\\text{NH}_2$ group is inherently meta-directing",
      "In strongly acidic medium, aniline is protonated to the meta-directing anilinium ion ($-\\text{NH}_3^+$)",
      "Nitration proceeds through a free radical mechanism",
      "Steric hindrance completely blocks the para position",
    ],
    correctIndex: 1,
    explanation:
      "In strongly acidic nitrating mixture, a large fraction of aniline is protonated to the anilinium ion ($\\text{C}_6\\text{H}_5\\text{NH}_3^+$). The positively charged $-\\text{NH}_3^+$ group is strongly deactivating and meta-directing, leading to $47\\%$ $m$-nitroaniline.",
    difficulty: "Moderate",
    topic: "Diazonium Salts & Coupling",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-09",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "To carry out clean monobromination of aniline to obtain 4-bromoaniline as the major product (avoiding 2,4,6-tribromoaniline), the $-\\text{NH}_2$ group is first protected by reacting aniline with:",
    options: [
      "Acetic anhydride in pyridine",
      "Concentrated $\\text{H}_2\\text{SO}_4$ at $453\\text{ K}$",
      "$\\text{NaNO}_2 + \\text{HCl}$ at $273\\text{ K}$",
      "Ethanol and aqueous $\\text{KOH}$",
    ],
    correctIndex: 0,
    explanation:
      "Acetylation of aniline with acetic anhydride in pyridine forms acetanilide ($\\text{C}_6\\text{H}_5\\text{NHCOCH}_3$). The lone pair on nitrogen is delocalized into the carbonyl group, moderating ring activation so monobromination occurs selectively at the para position, followed by hydrolysis to 4-bromoaniline.",
    difficulty: "Easy",
    topic: "Diazonium Salts & Coupling",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-10",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Benzenediazonium chloride is prepared in the laboratory by diazotisation of aniline with $\\text{NaNO}_2$ and $\\text{HCl}$ at:",
    options: ["$373\\text{ K}$", "$298\\text{ K}$", "$273\\text{--}278\\text{ K}$", "$453\\text{--}473\\text{ K}$"],
    correctIndex: 2,
    explanation:
      "Diazotisation of primary aromatic amines must be carried out at ice-cold temperature ($273\\text{--}278\\text{ K}$, or $0\\text{--}5^\\circ\\text{C}$) because benzenediazonium chloride decomposes with evolution of $\\text{N}_2$ gas if warmed.",
    difficulty: "Easy",
    topic: "Diazonium Salts & Coupling",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-11",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Benzenediazonium chloride undergoes azo-coupling with phenol (mildly alkaline medium) and with aniline (mildly acidic medium) to form respectively:",
    options: [
      "A yellow dye with phenol and an orange dye with aniline",
      "A blue dye with phenol and a red dye with aniline",
      "An orange dye ($p$-hydroxyazobenzene) with phenol and a yellow dye ($p$-aminoazobenzene) with aniline",
      "Colourless diazoamino salts in both reactions",
    ],
    correctIndex: 2,
    explanation:
      "In coupling reactions, $\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$ reacts with phenol at $\\text{pH } 9\\text{--}10$ to give $p$-hydroxyazobenzene (orange dye) and with aniline at $\\text{pH } 4\\text{--}5$ to give $p$-aminoazobenzene (yellow dye).",
    difficulty: "Moderate",
    topic: "Diazonium Salts & Coupling",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-12",
    subject: "chemistry",
    chapterId: "chem-9",
    question: "Which reagent reduces benzenediazonium chloride directly into benzene ($\\text{C}_6\\text{H}_6$)?",
    options: [
      "$\\text{Cu}_2\\text{Cl}_2 / \\text{HCl}$",
      "$\\text{HBF}_4,\\ \\Delta$",
      "$\\text{KI(aq)}$",
      "$\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}$",
    ],
    correctIndex: 3,
    explanation:
      "Mild reducing agents like hypophosphorous acid ($\\text{H}_3\\text{PO}_2$) in water or ethanol reduce diazonium salts to arenes: $\\text{ArN}_2^+\\text{Cl}^- + \\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O} \\rightarrow \\text{ArH} + \\text{N}_2 + \\text{H}_3\\text{PO}_3 + \\text{HCl}$.",
    difficulty: "Moderate",
    topic: "Diazonium Salts & Coupling",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-13",
    subject: "chemistry",
    chapterId: "chem-9",
    question: "Aniline does NOT undergo Friedel-Crafts alkylation or acylation because:",
    options: [
      "Aniline is oxidized by $\\text{AlCl}_3$",
      "Aniline is insoluble in all organic solvents",
      "The $-\\text{NH}_2$ group is too bulky for ortho/para attack",
      "Aniline forms a salt with the Lewis acid $\\text{AlCl}_3$, placing a positive charge on nitrogen that strongly deactivates the ring",
    ],
    correctIndex: 3,
    explanation:
      "Being a Lewis base, aniline reacts with the Lewis acid catalyst $\\text{AlCl}_3$ to form $\\text{C}_6\\text{H}_5\\text{NH}_2^+\\text{AlCl}_3^-$. The resulting positively charged nitrogen atom strongly withdraws electrons and deactivates the benzene ring towards electrophilic substitution.",
    difficulty: "Tricky",
    topic: "Diazonium Salts & Coupling",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-14",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "Arrange the following amines in increasing order of their $pK_b$ values: I. $\\text{C}_2\\text{H}_5\\text{NH}_2$, II. $\\text{C}_6\\text{H}_5\\text{NHCH}_3$, III. $\\text{C}_6\\text{H}_5\\text{NH}_2$, IV. $p\\text{-NO}_2\\text{-C}_6\\text{H}_4\\text{NH}_2$.",
    options: [
      "$\\text{IV} < \\text{III} < \\text{II} < \\text{I}$",
      "$\\text{II} < \\text{I} < \\text{III} < \\text{IV}$",
      "$\\text{I} < \\text{III} < \\text{II} < \\text{IV}$",
      "$\\text{I} < \\text{II} < \\text{III} < \\text{IV}$",
    ],
    correctIndex: 3,
    explanation:
      "Stronger bases have smaller $pK_b$ values. Basicity decreases as: $\\text{C}_2\\text{H}_5\\text{NH}_2$ (aliphatic, no lone-pair delocalization into benzene) $> \\text{C}_6\\text{H}_5\\text{NHCH}_3$ ($+I$ methyl group) $> \\text{C}_6\\text{H}_5\\text{NH}_2 > p\\text{-NO}_2\\text{-C}_6\\text{H}_4\\text{NH}_2$ (electron-withdrawing $-\\text{NO}_2$). Hence $pK_b$ increases as $\\text{I} < \\text{II} < \\text{III} < \\text{IV}$.",
    difficulty: "Tricky",
    topic: "Basicity Order (Gas & Aqueous)",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-09-15",
    subject: "chemistry",
    chapterId: "chem-9",
    question:
      "In the reaction sequence $\\text{C}_6\\text{H}_5\\text{NO}_2 \\xrightarrow{\\text{Fe/HCl}} A \\xrightarrow{\\text{NaNO}_2 + \\text{HCl},\\ 273\\text{ K}} B \\xrightarrow{\\text{HBF}_4,\\ \\Delta} C$, identify the final product $C$.",
    options: ["Fluorobenzene", "Chlorobenzene", "Phenol", "Nitrobenzene"],
    correctIndex: 0,
    explanation:
      "Reduction of nitrobenzene with $\\text{Fe}/\\text{HCl}$ gives aniline ($A$), which on diazotisation gives benzenediazonium chloride ($B$). Treating $B$ with $\\text{HBF}_4$ precipitates benzenediazonium fluoroborate, which decomposes on heating (Balz-Schiemann reaction) to yield fluorobenzene ($C$).",
    difficulty: "Tricky",
    topic: "Diazonium Salts & Coupling",
    source: "GUJCET 2027 Bank",
  },

  // ============================================================================
  // CHAPTER 10: BIOMOLECULES (chem-10)
  // ============================================================================
  {
    id: "CHEM-10-01",
    subject: "chemistry",
    chapterId: "chem-10",
    question: "Which of the following carbohydrates is a non-reducing sugar?",
    options: ["Maltose", "Lactose", "Sucrose", "Glucose"],
    correctIndex: 2,
    explanation:
      "In sucrose, the reducing groups of both $\\alpha$-D-glucose ($\\text{C1}$) and $\\beta$-D-fructose ($\\text{C2}$) are locked in the glycosidic bond. Hence sucrose has no free hemiacetal/hemiketal group and does not reduce Fehling's or Tollens' reagent.",
    difficulty: "Easy",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-02",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Prolonged heating of D-glucose with $\\text{HI}$ produces $n$-hexane. This observation demonstrates that in glucose:",
    options: [
      "All six carbon atoms are linked in a straight chain",
      "There are five $-\\text{OH}$ groups",
      "There is a ketonic carbonyl group",
      "A six-membered cyclic pyranose ring is present",
    ],
    correctIndex: 0,
    explanation:
      "Reduction of D-glucose with $\\text{HI}$ on prolonged heating yields $n$-hexane, proving that all six carbon atoms in glucose are joined in an unbranched straight chain.",
    difficulty: "Easy",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-03",
    subject: "chemistry",
    chapterId: "chem-10",
    question: "Which of the following is a fibrous protein (insoluble in water)?",
    options: ["Insulin", "Albumin", "Haemoglobin", "Keratin"],
    correctIndex: 3,
    explanation:
      "Keratin (present in hair, wool, and silk) and myosin (present in muscles) have thread-like polypeptide chains held by hydrogen and disulphide bonds, making them water-insoluble fibrous proteins. Insulin, albumin, and haemoglobin are globular proteins.",
    difficulty: "Easy",
    topic: "Amino Acids & Proteins",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-04",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Oxidation of D-glucose with mild bromine water yields gluconic acid, whereas oxidation with concentrated $\\text{HNO}_3$ yields saccharic acid. Together, these reactions confirm the presence of:",
    options: [
      "Five $-\\text{OH}$ groups and a ketone group",
      "An aldehyde group ($-\\text{CHO}$) and one primary alcoholic group ($-\\text{CH}_2\\text{OH}$)",
      "A cyclic hemiacetal ring and a carboxylic group",
      "Two primary alcoholic groups",
    ],
    correctIndex: 1,
    explanation:
      "Bromine water oxidizes only the $-\\text{CHO}$ group to $-\\text{COOH}$ (forming gluconic acid), confirming an aldehyde group. Concentrated $\\text{HNO}_3$ oxidizes both $-\\text{CHO}$ and the terminal $-\\text{CH}_2\\text{OH}$ to dicarboxylic saccharic acid, confirming one primary alcoholic group.",
    difficulty: "Moderate",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-05",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "$\\alpha$-D-(+)-Glucose and $\\beta$-D-(+)-Glucose differ in configuration only at the $\\text{C1}$ hemiacetal carbon atom. Such cyclic stereoisomers are known as:",
    options: ["Enantiomers", "Anomers", "Functional isomers", "Positional isomers"],
    correctIndex: 1,
    explanation:
      "Cyclic monosaccharide stereoisomers that differ in configuration solely at the newly created chiral centre at $\\text{C1}$ (the anomeric carbon in aldoses) are called anomers.",
    difficulty: "Moderate",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-06",
    subject: "chemistry",
    chapterId: "chem-10",
    question: "In sucrose, the glycosidic linkage connects:",
    options: [
      "$\\text{C1}$ of $\\alpha$-D-glucose and $\\text{C4}$ of $\\alpha$-D-glucose",
      "$\\text{C1}$ of $\\beta$-D-galactose and $\\text{C4}$ of $\\beta$-D-glucose",
      "$\\text{C1}$ of $\\alpha$-D-glucose and $\\text{C2}$ of $\\beta$-D-fructose",
      "$\\text{C1}$ of $\\beta$-D-glucose and $\\text{C4}$ of $\\beta$-D-glucose",
    ],
    correctIndex: 2,
    explanation:
      "Sucrose is formed by a glycosidic linkage between $\\text{C1}$ of $\\alpha$-D-glucose and $\\text{C2}$ of $\\beta$-D-fructose. (Maltose has $\\alpha$-$\\text{C1}\\text{--}\\text{C4}$ of glucose; lactose has $\\beta$-$\\text{C1}$ galactose to $\\text{C4}$ glucose).",
    difficulty: "Moderate",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-07",
    subject: "chemistry",
    chapterId: "chem-10",
    question: "Which statement accurately distinguishes the two components of starch: amylose and amylopectin?",
    options: [
      "Amylose is water-soluble and unbranched ($\\text{C1}\\text{--}\\text{C4}$), while amylopectin is water-insoluble and branched ($\\text{C1}\\text{--}\\text{C4}$ and $\\text{C1}\\text{--}\\text{C6}$)",
      "Both amylose and amylopectin are polymers of $\\beta$-D-glucose",
      "Amylopectin is unbranched while amylose is branched",
      "Amylose constitutes $80\\text{--}85\\%$ of starch while amylopectin constitutes $15\\text{--}20\\%$",
    ],
    correctIndex: 0,
    explanation:
      "Amylose ($15\\text{--}20\\%$ of starch) is water-soluble and consists of long unbranched chains of $\\alpha$-D-(+)-glucose linked by $\\text{C1}\\text{--}\\text{C4}$ bonds. Amylopectin ($80\\text{--}85\\%$) is water-insoluble and branched, with $\\text{C1}\\text{--}\\text{C4}$ chains and $\\text{C1}\\text{--}\\text{C6}$ branching.",
    difficulty: "Moderate",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-08",
    subject: "chemistry",
    chapterId: "chem-10",
    question: "Which of the following naturally occurring $\\alpha$-amino acids is optically INACTIVE?",
    options: ["Alanine", "Valine", "Glycine", "Leucine"],
    correctIndex: 2,
    explanation:
      "Glycine ($\\text{H}_2\\text{N}\\text{--}\\text{CH}_2\\text{--}\\text{COOH}$) has two hydrogen atoms attached to the $\\alpha$-carbon, so it lacks an asymmetric carbon atom and is optically inactive.",
    difficulty: "Easy",
    topic: "Amino Acids & Proteins",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-09",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "During the denaturation of proteins (such as coagulation of egg white on boiling), which structural levels are affected?",
    options: [
      "Primary structure is destroyed while secondary and tertiary structures remain intact",
      "Secondary and tertiary structures are destroyed while primary structure remains intact",
      "All peptide bonds in the primary structure are hydrolysed",
      "Only quaternary structure is lost; tertiary structure remains unchanged",
    ],
    correctIndex: 1,
    explanation:
      "Denaturation disrupts hydrogen bonds and hydrophobic/electrostatic interactions, unfolding the $2^\\circ$ and $3^\\circ$ structures and causing loss of biological activity, while leaving the covalent peptide bonds of the primary structure intact.",
    difficulty: "Moderate",
    topic: "Amino Acids & Proteins",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-10",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Deficiency of Vitamin $\\text{B}_1$ (Thiamine) and Vitamin $\\text{C}$ (Ascorbic acid) in the diet respectively cause:",
    options: [
      "Scurvy and Rickets",
      "Pernicious anaemia and Night blindness",
      "Rickets and Beri-beri",
      "Beri-beri and Scurvy",
    ],
    correctIndex: 3,
    explanation:
      "Vitamin $\\text{B}_1$ (Thiamine) deficiency leads to beri-beri (loss of appetite and retarded growth), while Vitamin $\\text{C}$ (Ascorbic acid) deficiency causes scurvy (bleeding gums).",
    difficulty: "Easy",
    topic: "Vitamins & Nucleic Acids",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-11",
    subject: "chemistry",
    chapterId: "chem-10",
    question: "Which of the following pairs consists exclusively of water-soluble vitamins?",
    options: [
      "Vitamin $\\text{B}_1$ and Vitamin $\\text{C}$",
      "Vitamin $\\text{A}$ and Vitamin $\\text{D}$",
      "Vitamin $\\text{C}$ and Vitamin $\\text{E}$",
      "Vitamin $\\text{B}_2$ and Vitamin $\\text{K}$",
    ],
    correctIndex: 0,
    explanation:
      "B-group vitamins and Vitamin $\\text{C}$ are water-soluble, whereas Vitamins $\\text{A}$, $\\text{D}$, $\\text{E}$, and $\\text{K}$ are fat-soluble.",
    difficulty: "Moderate",
    topic: "Vitamins & Nucleic Acids",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-12",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Which nitrogenous base is present in RNA but absent in DNA, and which is present in DNA but absent in RNA?",
    options: [
      "Cytosine in RNA; Guanine in DNA",
      "Thymine in RNA; Uracil in DNA",
      "Adenine in RNA; Thymine in DNA",
      "Uracil in RNA; Thymine in DNA",
    ],
    correctIndex: 3,
    explanation:
      "DNA contains adenine, guanine, cytosine, and thymine, whereas RNA contains adenine, guanine, cytosine, and uracil (in place of thymine).",
    difficulty: "Moderate",
    topic: "Vitamins & Nucleic Acids",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-13",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "In a polynucleotide chain of DNA or RNA, adjacent nucleotides are joined by a phosphodiester linkage between which carbon atoms of the pentose sugar?",
    options: [
      "$1'$ and $5'$ carbon atoms",
      "$3'$ and $5'$ carbon atoms",
      "$2'$ and $3'$ carbon atoms",
      "$1'$ and $3'$ carbon atoms",
    ],
    correctIndex: 1,
    explanation:
      "In nucleic acids, the phosphate group forms ester linkages between the $5'$-$\\text{CH}_2\\text{OH}$ of one nucleotide and the $3'$-$\\text{OH}$ of the next pentose sugar, forming a $3'\\text{--}5'$ phosphodiester linkage.",
    difficulty: "Tricky",
    topic: "Vitamins & Nucleic Acids",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-14",
    subject: "chemistry",
    chapterId: "chem-10",
    question: "Why is the acid- or enzyme-catalysed hydrolysis of sucrose referred to as the inversion of cane sugar?",
    options: [
      "Because the sign of optical rotation changes from dextrorotatory ($+$) to laevorotatory ($-$)",
      "Because D-glucose converts into L-glucose during hydrolysis",
      "Because sucrose changes from a non-reducing sugar into an $\\alpha$-amino acid",
      "Because the glycosidic bond shifts from $\\text{C1}$ to $\\text{C6}$",
    ],
    correctIndex: 0,
    explanation:
      "Sucrose is dextrorotatory ($[\\alpha]_D = +66.5^\\circ$), but hydrolysis yields an equimolar mixture of D-(+)-glucose ($+52.5^\\circ$) and D-(-)-fructose ($-92.4^\\circ$). Because fructose's laevorotation outweighs glucose's dextrorotation, the mixture is overall laevorotatory (invert sugar).",
    difficulty: "Tricky",
    topic: "Carbohydrates & Glycosidic Linkage",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "CHEM-10-15",
    subject: "chemistry",
    chapterId: "chem-10",
    question:
      "Which statement accurately describes hydrogen bonding between complementary nitrogenous bases in a double-stranded DNA helix?",
    options: [
      "Adenine pairs with Cytosine via $2$ hydrogen bonds",
      "Guanine pairs with Thymine via $3$ hydrogen bonds",
      "Adenine pairs with Thymine via $2$ hydrogen bonds and Guanine pairs with Cytosine via $3$ hydrogen bonds",
      "Adenine pairs with Thymine via $3$ hydrogen bonds and Guanine pairs with Cytosine via $2$ hydrogen bonds",
    ],
    correctIndex: 2,
    explanation:
      "In Watson-Crick base pairing, purine adenine forms $2$ hydrogen bonds with pyrimidine thymine ($\\text{A}=\\text{T}$), while purine guanine forms $3$ hydrogen bonds with pyrimidine cytosine ($\\text{G}\\equiv\\text{C}$).",
    difficulty: "Tricky",
    topic: "Vitamins & Nucleic Acids",
    source: "GUJCET 2027 Bank",
  },
];
