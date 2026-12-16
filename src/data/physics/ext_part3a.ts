import { Question } from "../../types/exam";

export const PHYSICS_EXT_PART3A: Question[] = [
  // =========================================================================
  // Chapter 5: Magnetism and Matter (phy-5) — 35 Questions (PHY-05-16..50)
  // =========================================================================
  {
    id: "PHY-05-16",
    subject: "physics",
    chapterId: "phy-5",
    question: "What is the SI unit of magnetic pole strength $q_m$?",
    options: [
      "$\\text{A}\\cdot\\text{m}^2$",
      "$\\text{A}\\cdot\\text{m}$",
      "$\\text{T}\\cdot\\text{m}$",
      "$\\text{A}\\cdot\\text{m}^{-1}$"
    ],
    correctIndex: 1,
    explanation:
      "The magnetic dipole moment $M$ of a bar magnet of pole strength $q_m$ and magnetic length $2l$ is given by $M = q_m(2l)$. Since the SI unit of $M$ is $\\text{A}\\cdot\\text{m}^2$ and that of $2l$ is $\\text{m}$, the SI unit of pole strength $q_m$ is $\\frac{\\text{A}\\cdot\\text{m}^2}{\\text{m}} = \\text{A}\\cdot\\text{m}$.",
    difficulty: "Easy",
    topic: "Bar Magnet & Pole Strength",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-17",
    subject: "physics",
    chapterId: "phy-5",
    question: "Which of the following statements regarding magnetic field lines is INCORRECT?",
    options: [
      "They always form closed continuous loops without beginning or end.",
      "The tangent to a magnetic field line at any point gives the direction of $\\vec{B}$ at that point.",
      "Two magnetic field lines can intersect each other at a neutral point.",
      "Closer spacing of magnetic field lines indicates a stronger magnetic field."
    ],
    correctIndex: 2,
    explanation:
      "Two magnetic field lines can never intersect each other because if they did, there would be two different directions of the magnetic field $\\vec{B}$ at the point of intersection, which is physically impossible. At a neutral point, the net magnetic field is zero and no field line passes through it.",
    difficulty: "Easy",
    topic: "Properties of Magnetic Field Lines",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-18",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A short bar magnet of magnetic dipole moment $0.8\\,\\text{A}\\cdot\\text{m}^2$ is placed with its axis at an angle of $30^\\circ$ to a uniform magnetic field of $0.25\\,\\text{T}$. The magnitude of the torque acting on the magnet is:",
    options: [
      "$0.10\\,\\text{N}\\cdot\\text{m}$",
      "$0.20\\,\\text{N}\\cdot\\text{m}$",
      "$0.173\\,\\text{N}\\cdot\\text{m}$",
      "$0.05\\,\\text{N}\\cdot\\text{m}$"
    ],
    correctIndex: 0,
    explanation:
      "The torque magnitude on a magnetic dipole in a uniform magnetic field is $\\tau = MB\\sin\\theta$. Substituting $M = 0.8\\,\\text{A}\\cdot\\text{m}^2$, $B = 0.25\\,\\text{T}$, and $\\theta = 30^\\circ$, we get $\\tau = 0.8 \\times 0.25 \\times \\sin 30^\\circ = 0.20 \\times 0.5 = 0.10\\,\\text{N}\\cdot\\text{m}$.",
    difficulty: "Easy",
    topic: "Torque on Magnetic Dipole",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-19",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A magnetic dipole of dipole moment $M$ is placed in a uniform magnetic field $B$. What is the difference between its magnetic potential energy in the position of most unstable equilibrium and that in the position of most stable equilibrium?",
    options: [
      "$0$",
      "$MB$",
      "$\\frac{MB}{2}$",
      "$2MB$"
    ],
    correctIndex: 3,
    explanation:
      "Potential energy of a magnetic dipole is $U(\\theta) = -MB\\cos\\theta$. Most stable equilibrium occurs at $\\theta = 0^\\circ$ ($U_{\\min} = -MB$), and most unstable equilibrium occurs at $\\theta = 180^\\circ$ ($U_{\\max} = +MB$). Thus, $U_{\\max} - U_{\\min} = MB - (-MB) = 2MB$.",
    difficulty: "Easy",
    topic: "Potential Energy of Magnetic Dipole",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-20",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A closely wound solenoid of $800$ turns and area of cross-section $2.5 \\times 10^{-4}\\,\\text{m}^2$ carries a steady current of $3.0\\,\\text{A}$. What is the magnitude of the magnetic dipole moment associated with the solenoid?",
    options: [
      "$0.20\\,\\text{J/T}$",
      "$0.60\\,\\text{J/T}$",
      "$1.20\\,\\text{J/T}$",
      "$6.00\\,\\text{J/T}$"
    ],
    correctIndex: 1,
    explanation:
      "The magnetic dipole moment of a current-carrying solenoid is $M = NIA = 800 \\times 3.0 \\times 2.5 \\times 10^{-4} = 2400 \\times 2.5 \\times 10^{-4} = 0.60\\,\\text{A}\\cdot\\text{m}^2\\;(\\text{or J/T})$.",
    difficulty: "Easy",
    topic: "Bar Magnet as Equivalent Solenoid",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-21",
    subject: "physics",
    chapterId: "phy-5",
    question: "The dimensional formula of magnetizing field intensity $H$ is:",
    options: [
      "$[\\text{M}^0\\text{L}^{-1}\\text{T}^0\\text{A}^1]$",
      "$[\\text{M}^1\\text{L}^0\\text{T}^{-2}\\text{A}^{-1}]$",
      "$[\\text{M}^0\\text{L}^1\\text{T}^0\\text{A}^1]$",
      "$[\\text{M}^0\\text{L}^{-2}\\text{T}^0\\text{A}^1]$"
    ],
    correctIndex: 0,
    explanation:
      "For a solenoid, $H = nI$, where $n$ is the number of turns per unit length ($[\\text{L}^{-1}]$) and $I$ is the current ($[\\text{A}]$). Hence $[H] = [\\text{M}^0\\text{L}^{-1}\\text{T}^0\\text{A}^1]$.",
    difficulty: "Easy",
    topic: "Magnetic Intensity & Dimensions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-22",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A diamagnetic material has a magnetic susceptibility $\\chi = -2.0 \\times 10^{-5}$. What is its relative permeability $\\mu_r$?",
    options: [
      "$1.00002$",
      "$-0.99998$",
      "$0.99998$",
      "$0.00002$"
    ],
    correctIndex: 2,
    explanation:
      "Relative permeability is related to magnetic susceptibility by $\\mu_r = 1 + \\chi$. Substituting $\\chi = -2.0 \\times 10^{-5}$ gives $\\mu_r = 1 - 0.00002 = 0.99998$.",
    difficulty: "Easy",
    topic: "Susceptibility & Relative Permeability",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-23",
    subject: "physics",
    chapterId: "phy-5",
    question: "Which of the following groups consists ONLY of diamagnetic substances at room temperature?",
    options: [
      "Aluminium, Sodium, Oxygen",
      "Bismuth, Copper, Silicon",
      "Iron, Cobalt, Nickel",
      "Copper, Aluminium, Platinum"
    ],
    correctIndex: 1,
    explanation:
      "Bismuth, copper, and silicon are all diamagnetic materials ($\\chi < 0$). Aluminium, sodium, oxygen, and platinum are paramagnetic, while iron, cobalt, and nickel are ferromagnetic.",
    difficulty: "Easy",
    topic: "Classification of Magnetic Materials",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-24",
    subject: "physics",
    chapterId: "phy-5",
    question: "When a ferromagnetic material is heated above its Curie temperature $T_c$, it becomes:",
    options: [
      "Diamagnetic",
      "Perfectly superconducting",
      "Non-magnetic with zero susceptibility",
      "Paramagnetic"
    ],
    correctIndex: 3,
    explanation:
      "Above the Curie temperature $T_c$, thermal agitation destroys the cooperative domain alignment in a ferromagnetic material, and it transitions into the paramagnetic phase.",
    difficulty: "Easy",
    topic: "Ferromagnetism & Curie Temperature",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-25",
    subject: "physics",
    chapterId: "phy-5",
    question: "Inside the body of a permanent bar magnet, the direction of the magnetic field $\\vec{B}$ is:",
    options: [
      "From its south pole to its north pole",
      "From its north pole to its south pole",
      "Zero everywhere inside the magnet",
      "Perpendicular to the magnetic axis"
    ],
    correctIndex: 0,
    explanation:
      "Because magnetic field lines form closed continuous loops, they emerge from the north pole, travel to the south pole outside the magnet, and return from the south pole to the north pole inside the magnet.",
    difficulty: "Easy",
    topic: "Bar Magnet Field Lines",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-26",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A short bar magnet of magnetic dipole moment $1.5\\,\\text{J/T}$ is placed in a uniform magnetic field of $0.4\\,\\text{T}$ with its axis inclined at $45^\\circ$ to the field. What is the magnitude of the net translational force acting on the magnet?",
    options: [
      "$0.60\\,\\text{N}$",
      "$0.424\\,\\text{N}$",
      "$0.30\\,\\text{N}$",
      "$0\\,\\text{N}$"
    ],
    correctIndex: 3,
    explanation:
      "In a uniform magnetic field, the equal and opposite forces $+q_m\\vec{B}$ and $-q_m\\vec{B}$ acting on the north and south poles cancel each other out. Thus, the net translational force is zero (though a non-zero torque acts on the magnet).",
    difficulty: "Easy",
    topic: "Force on Dipole in Uniform Field",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-27",
    subject: "physics",
    chapterId: "phy-5",
    question: "What is the magnetic susceptibility $\\chi$ of vacuum (free space)?",
    options: [
      "$-1$",
      "$+1$",
      "$0$",
      "$\\infty$"
    ],
    correctIndex: 2,
    explanation:
      "For vacuum, the magnetic permeability is $\\mu = \\mu_0$, so the relative permeability is $\\mu_r = 1$. Since $\\chi = \\mu_r - 1$, the magnetic susceptibility of vacuum is $\\chi = 1 - 1 = 0$.",
    difficulty: "Easy",
    topic: "Magnetic Susceptibility",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-28",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A short bar magnet has a magnetic dipole moment of $0.32\\,\\text{J/T}$. Taking $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$, what is the magnitude of the magnetic field produced by it at a point on its axial line $20\\,\\text{cm}$ away from its centre?",
    options: [
      "$8.0 \\times 10^{-6}\\,\\text{T}$",
      "$4.0 \\times 10^{-6}\\,\\text{T}$",
      "$1.6 \\times 10^{-5}\\,\\text{T}$",
      "$3.2 \\times 10^{-6}\\,\\text{T}$"
    ],
    correctIndex: 0,
    explanation:
      "The axial magnetic field of a short bar magnet is $B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi}\\frac{2M}{r^3}$. With $M = 0.32\\,\\text{J/T}$ and $r = 0.2\\,\\text{m}$, $B_{\\text{axial}} = 10^{-7} \\times \\frac{2 \\times 0.32}{(0.2)^3} = 10^{-7} \\times \\frac{0.64}{0.008} = 8.0 \\times 10^{-6}\\,\\text{T}$.",
    difficulty: "Moderate",
    topic: "Axial Magnetic Field of Dipole",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-29",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A short bar magnet of magnetic dipole moment $0.5\\,\\text{A}\\cdot\\text{m}^2$ is placed in free space. What is the magnitude of the magnetic field at a point on its equatorial line $10\\,\\text{cm}$ from its centre? ($\\frac{\\mu_0}{4\\pi} = 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$1.0 \\times 10^{-4}\\,\\text{T}$",
      "$5.0 \\times 10^{-5}\\,\\text{T}$",
      "$2.5 \\times 10^{-5}\\,\\text{T}$",
      "$5.0 \\times 10^{-6}\\,\\text{T}$"
    ],
    correctIndex: 1,
    explanation:
      "The equatorial magnetic field of a short bar magnet is $B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi}\\frac{M}{r^3}$. Substituting $M = 0.5\\,\\text{A}\\cdot\\text{m}^2$ and $r = 0.1\\,\\text{m}$ gives $B_{\\text{eq}} = 10^{-7} \\times \\frac{0.5}{(0.1)^3} = 10^{-7} \\times 500 = 5.0 \\times 10^{-5}\\,\\text{T}$.",
    difficulty: "Moderate",
    topic: "Equatorial Magnetic Field of Dipole",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-30",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A short bar magnet placed with its axis at $30^\\circ$ with a uniform external magnetic field of $0.25\\,\\text{T}$ experiences a torque of magnitude $4.5 \\times 10^{-2}\\,\\text{N}\\cdot\\text{m}$. What is the magnitude of the magnetic moment of the magnet?",
    options: [
      "$0.18\\,\\text{J/T}$",
      "$0.72\\,\\text{J/T}$",
      "$0.36\\,\\text{J/T}$",
      "$0.09\\,\\text{J/T}$"
    ],
    correctIndex: 2,
    explanation:
      "Using $\\tau = MB\\sin\\theta$, we have $M = \\frac{\\tau}{B\\sin 30^\\circ} = \\frac{4.5 \\times 10^{-2}}{0.25 \\times 0.5} = \\frac{0.045}{0.125} = 0.36\\,\\text{J/T}$.",
    difficulty: "Moderate",
    topic: "Torque on Magnetic Dipole",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-31",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A bar magnet of magnetic moment $1.2\\,\\text{J/T}$ rests in stable equilibrium in a uniform magnetic field of $0.5\\,\\text{T}$. How much work is required to slowly rotate the magnet to the orientation where it experiences maximum torque?",
    options: [
      "$0.3\\,\\text{J}$",
      "$1.2\\,\\text{J}$",
      "$0.6\\,\\text{J}$",
      "$0.9\\,\\text{J}$"
    ],
    correctIndex: 2,
    explanation:
      "Maximum torque occurs when the dipole axis is perpendicular to $\\vec{B}$ ($\\theta_2 = 90^\\circ$). Rotating from stable equilibrium ($\\theta_1 = 0^\\circ$) to $\\theta_2 = 90^\\circ$ requires work $W = MB(\\cos 0^\\circ - \\cos 90^\\circ) = 1.2 \\times 0.5 \\times (1 - 0) = 0.6\\,\\text{J}$.",
    difficulty: "Moderate",
    topic: "Work Done in Rotating a Dipole",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-32",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A uniform bar magnet of magnetic dipole moment $M$ is cut into $4$ identical smaller pieces by making one cut along its length and one cut perpendicular to its length. What is the magnetic dipole moment of each piece?",
    options: [
      "$\\frac{M}{2}$",
      "$\\frac{M}{8}$",
      "$M$",
      "$\\frac{M}{4}$"
    ],
    correctIndex: 3,
    explanation:
      "Cutting along the length halves the cross-sectional area and hence halves the pole strength ($q_m' = q_m/2$). Cutting perpendicular to the length halves the magnetic length ($l' = l/2$). Thus each piece has magnetic moment $M' = q_m' l' = \\frac{q_m}{2}\\cdot\\frac{l}{2} = \\frac{M}{4}$.",
    difficulty: "Moderate",
    topic: "Cutting a Bar Magnet",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-33",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A thin uniformly magnetized steel wire of length $L$ and magnetic dipole moment $M$ is bent at its midpoint into an L-shape such that the two halves are perpendicular ($90^\\circ$) to each other. What is the new magnetic dipole moment of the bent wire?",
    options: [
      "$\\frac{M}{\\sqrt{2}}$",
      "$\\frac{M}{2}$",
      "$\\sqrt{2}M$",
      "$\\frac{M}{\\pi}$"
    ],
    correctIndex: 0,
    explanation:
      "Each half of length $L/2$ has magnetic moment $M/2$, and the two moment vectors are perpendicular to each other. Alternatively, the pole strength $q_m = M/L$ is unchanged and the straight-line separation between poles becomes $\\sqrt{(L/2)^2 + (L/2)^2} = \\frac{L}{\\sqrt{2}}$. Hence $M_{\\text{new}} = q_m \\frac{L}{\\sqrt{2}} = \\frac{M}{\\sqrt{2}}$.",
    difficulty: "Moderate",
    topic: "Resultant Magnetic Moment",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-34",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "Two short bar magnets with magnetic dipole moments $M$ and $\\sqrt{3}M$ are rigidly fixed together such that their dipole moment vectors are perpendicular to each other. What is the magnitude of the net magnetic dipole moment of the system?",
    options: [
      "$\\sqrt{2}M$",
      "$2M$",
      "$4M$",
      "$(\\sqrt{3}+1)M$"
    ],
    correctIndex: 1,
    explanation:
      "Since magnetic dipole moment is a vector quantity, the resultant of two perpendicular moments $M$ and $\\sqrt{3}M$ is $M_{\\text{net}} = \\sqrt{M^2 + (\\sqrt{3}M)^2} = \\sqrt{M^2 + 3M^2} = \\sqrt{4M^2} = 2M$.",
    difficulty: "Moderate",
    topic: "Vector Addition of Magnetic Moments",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-35",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A toroidal solenoid of mean circumference $0.4\\,\\text{m}$ has $2000$ turns wound around a ferromagnetic core of relative permeability $\\mu_r = 400$. If the winding carries a steady current of $0.5\\,\\text{A}$, what is the magnetic field $B$ inside the core? ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$0.4\\pi\\,\\text{T}$",
      "$0.2\\pi\\,\\text{T}$",
      "$0.8\\pi\\,\\text{T}$",
      "$4\\pi\\,\\text{T}$"
    ],
    correctIndex: 0,
    explanation:
      "The number of turns per unit length is $n = \\frac{2000}{0.4} = 5000\\,\\text{m}^{-1}$. The magnetizing intensity is $H = nI = 5000 \\times 0.5 = 2500\\,\\text{A/m}$. Therefore, $B = \\mu_0 \\mu_r H = 4\\pi \\times 10^{-7} \\times 400 \\times 2500 = 4\\pi \\times 10^{-7} \\times 10^6 = 0.4\\pi\\,\\text{T}$.",
    difficulty: "Moderate",
    topic: "Magnetizing Intensity & Core Field",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-36",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "When a material specimen is subjected to a magnetizing field intensity $H = 10^3\\,\\text{A/m}$, a magnetization $M = 1.99 \\times 10^5\\,\\text{A/m}$ is induced in it. What are the magnetic susceptibility $\\chi$ and relative permeability $\\mu_r$ of the specimen?",
    options: [
      "$\\chi = 199,\\; \\mu_r = 198$",
      "$\\chi = 200,\\; \\mu_r = 201$",
      "$\\chi = 199,\\; \\mu_r = 200$",
      "$\\chi = 1.99,\\; \\mu_r = 2.99$"
    ],
    correctIndex: 2,
    explanation:
      "Susceptibility is $\\chi = \\frac{M}{H} = \\frac{1.99 \\times 10^5}{10^3} = 199$. The relative permeability is $\\mu_r = 1 + \\chi = 1 + 199 = 200$.",
    difficulty: "Moderate",
    topic: "Susceptibility & Magnetization",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-37",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A paramagnetic sample exhibits a magnetization of $8\\,\\text{A/m}$ when placed in an external magnetic field of $0.8\\,\\text{T}$ at a temperature of $6\\,\\text{K}$. According to Curie's law, what will be its magnetization when placed in an external field of $0.4\\,\\text{T}$ at a temperature of $12\\,\\text{K}$?",
    options: [
      "$4\\,\\text{A/m}$",
      "$2\\,\\text{A/m}$",
      "$16\\,\\text{A/m}$",
      "$1\\,\\text{A/m}$"
    ],
    correctIndex: 1,
    explanation:
      "By Curie's law, magnetization $M = C\\frac{B}{T}$. Therefore, $\\frac{M_2}{M_1} = \\frac{B_2}{B_1}\\cdot\\frac{T_1}{T_2} = \\frac{0.4}{0.8} \\times \\frac{6}{12} = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$. Thus, $M_2 = \\frac{8}{4} = 2\\,\\text{A/m}$.",
    difficulty: "Moderate",
    topic: "Curie's Law",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-38",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A small magnetic needle free to oscillate in a horizontal plane makes $20$ oscillations in $10\\,\\text{s}$ at place A where the horizontal magnetic field is $36\\,\\mu\\text{T}$. At place B, the same needle makes $10$ oscillations in $10\\,\\text{s}$. What is the horizontal magnetic field at place B?",
    options: [
      "$18\\,\\mu\\text{T}$",
      "$144\\,\\mu\\text{T}$",
      "$72\\,\\mu\\text{T}$",
      "$9\\,\\mu\\text{T}$"
    ],
    correctIndex: 3,
    explanation:
      "The time period of oscillation is $T = 2\\pi\\sqrt{\\frac{I}{MB}}$, so $B \\propto \\frac{1}{T^2}$. Here $T_A = \\frac{10}{20} = 0.5\\,\\text{s}$ and $T_B = \\frac{10}{10} = 1.0\\,\\text{s}$. Thus, $B_B = B_A\\left(\\frac{T_A}{T_B}\\right)^2 = 36\\,\\mu\\text{T} \\times \\left(\\frac{0.5}{1.0}\\right)^2 = 9\\,\\mu\\text{T}$.",
    difficulty: "Moderate",
    topic: "Oscillation of Magnetic Dipole",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-39",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "What is the magnitude of the magnetic field produced by a short bar magnet of dipole moment $M$ at a point at a large distance $r$ from its centre along a line making an angle of $60^\\circ$ with its dipole axis?",
    options: [
      "$\\frac{\\mu_0 M}{4\\pi r^3}\\frac{\\sqrt{7}}{2}$",
      "$\\frac{\\mu_0 M}{4\\pi r^3}\\frac{\\sqrt{3}}{2}$",
      "$\\frac{\\mu_0 M}{4\\pi r^3}\\sqrt{7}$",
      "$\\frac{\\mu_0 M}{4\\pi r^3}\\frac{1}{2}$"
    ],
    correctIndex: 0,
    explanation:
      "The magnetic field magnitude at distance $r$ and polar angle $\\theta$ from a short dipole is $B = \\frac{\\mu_0 M}{4\\pi r^3}\\sqrt{3\\cos^2\\theta + 1}$. At $\\theta = 60^\\circ$, $\\cos 60^\\circ = \\frac{1}{2}$, so $\\sqrt{3\\left(\\frac{1}{4}\\right) + 1} = \\sqrt{\\frac{7}{4}} = \\frac{\\sqrt{7}}{2}$. Thus $B = \\frac{\\mu_0 M}{4\\pi r^3}\\frac{\\sqrt{7}}{2}$.",
    difficulty: "Moderate",
    topic: "Magnetic Field at General Point",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-40",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A hollow closed hemisphere of radius $R$ is placed in a uniform magnetic field $\\vec{B}$ such that $\\vec{B}$ is perpendicular to and enters through its flat circular base. What is the total magnetic flux leaving through the curved hemispherical surface?",
    options: [
      "$0$",
      "$2\\pi R^2 B$",
      "$\\pi R^2 B$",
      "$\\frac{1}{2}\\pi R^2 B$"
    ],
    correctIndex: 2,
    explanation:
      "By Gauss's law for magnetism, the net magnetic flux through any closed surface is zero: $\\Phi_{\\text{base}} + \\Phi_{\\text{curved}} = 0$. Since the flux entering the flat circular base is $-\\pi R^2 B$, the flux leaving through the curved surface must be $+\\pi R^2 B$.",
    difficulty: "Moderate",
    topic: "Gauss's Law for Magnetism",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-41",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A long air-core solenoid produces a magnetic field $B_0 = 1.5\\,\\text{mT}$ along its axis for a given current. When the interior is completely filled with a soft-iron core of magnetic susceptibility $\\chi = 499$ at the same current, what is the magnetic field inside the core?",
    options: [
      "$0.30\\,\\text{T}$",
      "$1.50\\,\\text{T}$",
      "$0.50\\,\\text{T}$",
      "$0.75\\,\\text{T}$"
    ],
    correctIndex: 3,
    explanation:
      "The relative permeability of the core is $\\mu_r = 1 + \\chi = 1 + 499 = 500$. At constant current ($H$ unchanged), the magnetic field scales by $\\mu_r$: $B = \\mu_r B_0 = 500 \\times 1.5 \\times 10^{-3}\\,\\text{T} = 0.75\\,\\text{T}$.",
    difficulty: "Moderate",
    topic: "Permeability & Solenoid Core",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-42",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "For an ideal paramagnetic substance obeying Curie's law, what are the respective shapes of the graphs of magnetic susceptibility $\\chi$ versus absolute temperature $T$ and $\\chi$ versus $\\frac{1}{T}$?",
    options: [
      "Straight line through origin; rectangular hyperbola",
      "Horizontal straight line; straight line with negative slope",
      "Parabola; straight line with positive intercept",
      "Rectangular hyperbola; straight line through origin with positive slope"
    ],
    correctIndex: 3,
    explanation:
      "According to Curie's law, $\\chi = \\frac{C}{T}$, where $C > 0$ is the Curie constant. Hence $\\chi$ vs $T$ is a rectangular hyperbola in the first quadrant, whereas $\\chi$ vs $\\frac{1}{T}$ is a straight line passing through the origin with positive slope $C$.",
    difficulty: "Moderate",
    topic: "Curie's Law Graphs",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-43",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "Two short bar magnets of magnetic moments $M_1$ and $M_2$ ($M_1 > M_2$) are fastened together with their axes collinear and suspended to oscillate in a uniform horizontal magnetic field $B$. When their like poles point in the same direction, the oscillation period is $3\\,\\text{s}$; when their like poles point in opposite directions, the oscillation period is $5\\,\\text{s}$. What is the ratio $\\frac{M_1}{M_2}$?",
    options: [
      "$\\frac{17}{8}$",
      "$\\frac{5}{3}$",
      "$\\frac{25}{9}$",
      "$\\frac{4}{1}$"
    ],
    correctIndex: 0,
    explanation:
      "The total moment of inertia $I$ is identical in both configurations. Thus $T_1 = 2\\pi\\sqrt{\\frac{I}{(M_1+M_2)B}}$ and $T_2 = 2\\pi\\sqrt{\\frac{I}{(M_1-M_2)B}}$. Squaring and dividing gives $\\frac{M_1+M_2}{M_1-M_2} = \\frac{T_2^2}{T_1^2} = \\frac{25}{9}$. By componendo and dividendo, $\\frac{M_1}{M_2} = \\frac{25+9}{25-9} = \\frac{34}{16} = \\frac{17}{8}$.",
    difficulty: "Tricky",
    topic: "Oscillation of Coupled Magnets",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-44",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A short bar magnet of dipole moment $M = 0.4\\,\\text{A}\\cdot\\text{m}^2$ is placed with its north pole pointing geographic north in a uniform horizontal external magnetic field $B_H = 4 \\times 10^{-5}\\,\\text{T}$ directed northward. At what distance from the centre of the magnet in its equatorial plane are the null points located? ($\\frac{\\mu_0}{4\\pi} = 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$20\\,\\text{cm}$",
      "$10\\,\\text{cm}$",
      "$10\\sqrt{2}\\,\\text{cm}$",
      "$5\\,\\text{cm}$"
    ],
    correctIndex: 1,
    explanation:
      "In the equatorial plane of the magnet, the magnet's field points opposite to $\\vec{M}$ (southward), opposing $B_H$. At a null point, $B_{\\text{eq}} = B_H \\implies \\frac{\\mu_0 M}{4\\pi r^3} = B_H$. Thus $r^3 = \\frac{10^{-7} \\times 0.4}{4 \\times 10^{-5}} = 10^{-3}\\,\\text{m}^3 \\implies r = 0.1\\,\\text{m} = 10\\,\\text{cm}$.",
    difficulty: "Tricky",
    topic: "Null Points of a Bar Magnet",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-45",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A thin uniform magnetized rod of length $L$ (negligible cross-sectional width) oscillates in a uniform magnetic field $B$ with time period $T$. If the rod is split longitudinally (along its length) into two identical thinner strips, what is the time period of small oscillations of one strip in the same field $B$?",
    options: [
      "$\\frac{T}{2}$",
      "$\\frac{T}{\\sqrt{2}}$",
      "$2T$",
      "$T$"
    ],
    correctIndex: 3,
    explanation:
      "When split longitudinally, the mass $m$ halves ($m' = m/2$) while the length $L$ stays unchanged, so the moment of inertia $I = \\frac{1}{12}mL^2$ becomes $I' = I/2$. Simultaneously, the pole strength halves so the magnetic moment becomes $M' = M/2$. Since $T' = 2\\pi\\sqrt{\\frac{I'}{M'B}} = 2\\pi\\sqrt{\\frac{I/2}{(M/2)B}} = T$, the time period remains unchanged.",
    difficulty: "Tricky",
    topic: "Oscillation Period After Longitudinal Cut",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-46",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "Two identical short bar magnets, each of dipole moment $M$, are placed along the same straight line with their centres separated by a large distance $d$ and their magnetic moments pointing in the same direction. What is the magnitude of the net magnetic field at the midpoint between their centres?",
    options: [
      "$0$",
      "$\\frac{2\\mu_0 M}{\\pi d^3}$",
      "$\\frac{8\\mu_0 M}{\\pi d^3}$",
      "$\\frac{4\\mu_0 M}{\\pi d^3}$"
    ],
    correctIndex: 2,
    explanation:
      "At the midpoint ($r = d/2$), both magnets produce axial fields pointing in the same direction (along $\\vec{M}$). The field due to one magnet is $B_1 = \\frac{\\mu_0}{4\\pi}\\frac{2M}{(d/2)^3} = \\frac{4\\mu_0 M}{\\pi d^3}$. Adding both fields gives $B_{\\text{net}} = 2B_1 = \\frac{8\\mu_0 M}{\\pi d^3}$.",
    difficulty: "Tricky",
    topic: "Superposition of Dipole Fields",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-47",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A bar magnet of magnetic moment $M$ is held in stable equilibrium in a uniform magnetic field $B$. If an amount of work $W$ is required to rotate it slowly by $60^\\circ$ from its equilibrium position, what is the torque required to hold the magnet in this $60^\\circ$ orientation?",
    options: [
      "$\\sqrt{3}W$",
      "$\\frac{\\sqrt{3}}{2}W$",
      "$2W$",
      "$\\frac{W}{2}$"
    ],
    correctIndex: 0,
    explanation:
      "The work done in rotating from $0^\\circ$ to $60^\\circ$ is $W = MB(1 - \\cos 60^\\circ) = \\frac{MB}{2}$, which gives $MB = 2W$. The torque required at $60^\\circ$ is $\\tau = MB\\sin 60^\\circ = 2W\\left(\\frac{\\sqrt{3}}{2}\\right) = \\sqrt{3}W$.",
    difficulty: "Tricky",
    topic: "Work & Torque on Magnetic Dipole",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-05-48",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A long solenoid carries a steady current and its interior is completely filled with a ferromagnetic core of relative permeability $\\mu_r = 250$. What percentage of the total magnetic field $B$ inside the core is contributed by the magnetization $\\vec{M}$ of the core material?",
    options: [
      "$99.0\\%$",
      "$99.6\\%$",
      "$96.0\\%$",
      "$0.4\\%$"
    ],
    correctIndex: 1,
    explanation:
      "Inside the core, $B = \\mu_0(H + M) = \\mu_0 H + \\mu_0 \\chi H = \\mu_0\\mu_r H$. The fraction due to magnetization is $\\frac{\\mu_0 M}{B} = \\frac{\\chi}{\\mu_r} = \\frac{\\mu_r - 1}{\\mu_r} = \\frac{249}{250} = 0.996 = 99.6\\%$.",
    difficulty: "Tricky",
    topic: "Magnetization Contribution to B",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-49",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "At a point at a large distance $r$ from a short bar magnet along a line making an angle $\\theta$ ($0^\\circ < \\theta < 90^\\circ$) with the dipole axis, the magnetic field vector $\\vec{B}$ is perpendicular to the dipole moment vector $\\vec{M}$. What is the value of $\\tan\\theta$?",
    options: [
      "$\\frac{1}{\\sqrt{2}}$",
      "$2$",
      "$\\sqrt{2}$",
      "$\\frac{1}{2}$"
    ],
    correctIndex: 2,
    explanation:
      "The radial and tangential field components are $B_r = \\frac{\\mu_0 M}{4\\pi r^3}(2\\cos\\theta)$ and $B_\\theta = \\frac{\\mu_0 M}{4\\pi r^3}(\\sin\\theta)$. The component of $\\vec{B}$ parallel to $\\vec{M}$ is $B_r\\cos\\theta - B_\\theta\\sin\\theta$. Setting this to zero gives $2\\cos^2\\theta - \\sin^2\\theta = 0 \\implies \\tan^2\\theta = 2 \\implies \\tan\\theta = \\sqrt{2}$.",
    difficulty: "Tricky",
    topic: "Direction of Dipole Magnetic Field",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-05-50",
    subject: "physics",
    chapterId: "phy-5",
    question:
      "A paramagnetic specimen obeys Curie's law in the linear regime. At $T_1 = 300\\,\\text{K}$ and magnetizing field $H_1 = 10^4\\,\\text{A/m}$, its magnetization is $M_1 = 0.05\\,\\text{A/m}$. What is its Curie constant $C$ (in $\\chi = C/T$), and what will be its magnetization $M_2$ at $T_2 = 150\\,\\text{K}$ and $H_2 = 2 \\times 10^4\\,\\text{A/m}$?",
    options: [
      "$C = 1.5 \\times 10^{-3}\\,\\text{K},\\; M_2 = 0.10\\,\\text{A/m}$",
      "$C = 1.5 \\times 10^{-3}\\,\\text{K},\\; M_2 = 0.20\\,\\text{A/m}$",
      "$C = 3.0 \\times 10^{-3}\\,\\text{K},\\; M_2 = 0.20\\,\\text{A/m}$",
      "$C = 1.5 \\times 10^{-2}\\,\\text{K},\\; M_2 = 0.40\\,\\text{A/m}$"
    ],
    correctIndex: 1,
    explanation:
      "At $T_1 = 300\\,\\text{K}$, $\\chi_1 = \\frac{M_1}{H_1} = \\frac{0.05}{10^4} = 5 \\times 10^{-6}$, so $C = \\chi_1 T_1 = 5 \\times 10^{-6} \\times 300 = 1.5 \\times 10^{-3}\\,\\text{K}$. At $T_2 = 150\\,\\text{K}$, $\\chi_2 = \\frac{C}{T_2} = 10^{-5}$, giving $M_2 = \\chi_2 H_2 = 10^{-5} \\times 2 \\times 10^4 = 0.20\\,\\text{A/m}$.",
    difficulty: "Tricky",
    topic: "Curie Constant & Magnetization",
    source: "Self-Made GUJCET 2027"
  },

  // =========================================================================
  // Chapter 9: Ray Optics and Optical Instruments (phy-9) — 35 Qs (PHY-09-16..50)
  // =========================================================================
  {
    id: "PHY-09-16",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "Monochromatic light of wavelength $600\\,\\text{nm}$ travelling in vacuum enters a glass block of refractive index $1.5$. What are the speed and wavelength of this light inside the glass?",
    options: [
      "$2.0 \\times 10^8\\,\\text{m/s},\\; 600\\,\\text{nm}$",
      "$2.0 \\times 10^8\\,\\text{m/s},\\; 400\\,\\text{nm}$",
      "$3.0 \\times 10^8\\,\\text{m/s},\\; 400\\,\\text{nm}$",
      "$4.5 \\times 10^8\\,\\text{m/s},\\; 900\\,\\text{nm}$"
    ],
    correctIndex: 1,
    explanation:
      "In a medium of refractive index $\\mu = 1.5$, speed decreases to $v = \\frac{c}{\\mu} = \\frac{3.0 \\times 10^8}{1.5} = 2.0 \\times 10^8\\,\\text{m/s}$. Since frequency remains unchanged, wavelength becomes $\\lambda' = \\frac{\\lambda}{\\mu} = \\frac{600}{1.5} = 400\\,\\text{nm}$.",
    difficulty: "Easy",
    topic: "Refraction & Wavelength in Medium",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-17",
    subject: "physics",
    chapterId: "phy-9",
    question: "What are the focal length and optical power of an ideal plane mirror?",
    options: [
      "$f = 0,\\; P = \\infty$",
      "$f = \\infty,\\; P = 1\\,\\text{D}$",
      "$f = \\infty,\\; P = 0\\,\\text{D}$",
      "$f = 0,\\; P = 0\\,\\text{D}$"
    ],
    correctIndex: 2,
    explanation:
      "A plane mirror is the limiting case of a spherical mirror with radius of curvature $R \\to \\infty$. Thus its focal length is $f = \\frac{R}{2} = \\infty$, and its optical power is $P = 0\\,\\text{D}$.",
    difficulty: "Easy",
    topic: "Plane Mirror Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-18",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "For any real object placed at a finite distance in front of a convex spherical mirror, the image formed is always:",
    options: [
      "Real, inverted, and diminished",
      "Virtual, erect, and magnified",
      "Virtual, inverted, and diminished",
      "Virtual, erect, and diminished"
    ],
    correctIndex: 3,
    explanation:
      "For a convex mirror ($f > 0$) and a real object ($u < 0$), the mirror formula gives $v = \\frac{uf}{u-f} > 0$ with $|v| < |u|$, and magnification $m = -\\frac{v}{u} = \\frac{f}{f - u}$ satisfying $0 < m < 1$. Hence the image is always virtual, erect, and diminished.",
    difficulty: "Easy",
    topic: "Image Formation by Convex Mirror",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-19",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A $4\\,\\text{cm}$ tall object is placed perpendicular to the principal axis of a concave mirror of focal length $15\\,\\text{cm}$ at a distance of $30\\,\\text{cm}$ from its pole. What is the nature and height of the image?",
    options: [
      "Real, inverted, and $4\\,\\text{cm}$ tall",
      "Virtual, erect, and $4\\,\\text{cm}$ tall",
      "Real, inverted, and $2\\,\\text{cm}$ tall",
      "Real, inverted, and $8\\,\\text{cm}$ tall"
    ],
    correctIndex: 0,
    explanation:
      "Since $u = -30\\,\\text{cm} = -2f$, the object lies at the centre of curvature $C$ of the concave mirror. Therefore, the image is also formed at $C$ ($v = -30\\,\\text{cm}$), with magnification $m = -\\frac{v}{u} = -1$, making it real, inverted, and $4\\,\\text{cm}$ tall.",
    difficulty: "Easy",
    topic: "Concave Mirror at Centre of Curvature",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-20",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A ray of light travelling in air strikes a flat transparent glass block at an angle of incidence of $45^\\circ$ and is refracted at an angle of $30^\\circ$. What is the refractive index of the glass?",
    options: [
      "$1.50$",
      "$\\sqrt{2}$",
      "$\\frac{1}{\\sqrt{2}}$",
      "$\\sqrt{3}$"
    ],
    correctIndex: 1,
    explanation:
      "By Snell's law, $\\mu = \\frac{\\sin i}{\\sin r} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\frac{1/\\sqrt{2}}{1/2} = \\frac{2}{\\sqrt{2}} = \\sqrt{2}$.",
    difficulty: "Easy",
    topic: "Snell's Law",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-21",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A ray of light passes across the plane boundary from medium 1 (refractive index $\\mu_1$) into medium 2 (refractive index $\\mu_2$). The ray suffers NO deviation at the boundary if:",
    options: [
      "The angle of incidence is equal to the critical angle",
      "The angle of incidence is $45^\\circ$ and $\\mu_2 > \\mu_1$",
      "The frequency of light changes across the boundary",
      "Either $\\mu_1 = \\mu_2$ or the ray is incident normally ($i = 0^\\circ$)"
    ],
    correctIndex: 3,
    explanation:
      "From Snell's law, $\\mu_1\\sin i = \\mu_2\\sin r$. The angle of refraction equals the angle of incidence ($r = i$, zero deviation) only when $\\mu_1 = \\mu_2$ or when $\\sin i = 0 \\implies i = 0^\\circ$ (normal incidence).",
    difficulty: "Easy",
    topic: "Conditions for No Refraction Bending",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-22",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "Two thin lenses of optical powers $+4.5\\,\\text{D}$ and $-2.5\\,\\text{D}$ are placed coaxially in contact. What is the equivalent focal length of the lens combination?",
    options: [
      "$+20\\,\\text{cm}$",
      "$-50\\,\\text{cm}$",
      "$+50\\,\\text{cm}$",
      "$+14.3\\,\\text{cm}$"
    ],
    correctIndex: 2,
    explanation:
      "The net power of thin lenses in contact is $P = P_1 + P_2 = +4.5 - 2.5 = +2.0\\,\\text{D}$. Hence, the equivalent focal length is $f = \\frac{1}{P} = \\frac{1}{+2.0}\\,\\text{m} = +0.50\\,\\text{m} = +50\\,\\text{cm}$.",
    difficulty: "Easy",
    topic: "Power of Thin Lenses in Contact",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-23",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A plano-convex lens made of glass ($\\mu = 1.5$) has a curved surface of radius of curvature $20\\,\\text{cm}$. What is its focal length in air?",
    options: [
      "$+20\\,\\text{cm}$",
      "$+10\\,\\text{cm}$",
      "$+30\\,\\text{cm}$",
      "$+40\\,\\text{cm}$"
    ],
    correctIndex: 3,
    explanation:
      "Using the lens maker's formula with $R_1 = +20\\,\\text{cm}$ and $R_2 = \\infty$: $\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = (1.5 - 1)\\left(\\frac{1}{20} - 0\\right) = \\frac{0.5}{20} = \\frac{1}{40}\\,\\text{cm}^{-1}$, so $f = +40\\,\\text{cm}$.",
    difficulty: "Easy",
    topic: "Lens Maker's Formula",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-24",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "When a monochromatic ray of light passes symmetrically through a triangular glass prism at the angle of minimum deviation $\\delta_m$, which relation holds true?",
    options: [
      "$i = e$ and $r_1 = r_2 = \\frac{A}{2}$",
      "$i = 2e$ and $r_1 = 2r_2$",
      "$i + e = A$ and $r_1 = r_2 = 0^\\circ$",
      "$\\delta_m = i - e$ and $r_1 + r_2 = 90^\\circ$"
    ],
    correctIndex: 0,
    explanation:
      "At minimum deviation, the light path through the prism is symmetric: the angle of incidence equals the angle of emergence ($i = e$), and the internal angles of refraction are equal ($r_1 = r_2 = \\frac{A}{2}$).",
    difficulty: "Easy",
    topic: "Prism Minimum Deviation",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-25",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A simple microscope consists of a converging lens of focal length $5\\,\\text{cm}$. Taking the least distance of distinct vision as $D = 25\\,\\text{cm}$, what is its angular magnification when adjusted for relaxed eye viewing (final image at infinity)?",
    options: [
      "$6$",
      "$5$",
      "$4$",
      "$20$"
    ],
    correctIndex: 1,
    explanation:
      "For a simple microscope with the final image at infinity (normal adjustment), the angular magnification is $m = \\frac{D}{f} = \\frac{25}{5} = 5$.",
    difficulty: "Easy",
    topic: "Simple Microscope",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-26",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "Why are modern large-aperture astronomical telescopes predominantly reflecting telescopes (like Cassegrain telescopes) rather than refracting telescopes?",
    options: [
      "Reflecting telescopes require no eyepiece for final viewing.",
      "Mirrors have higher refractive index dispersion than glass lenses.",
      "Reflecting telescopes are free from chromatic aberration and large mirrors are easier to support mechanically.",
      "Refracting telescopes cannot observe objects at infinity."
    ],
    correctIndex: 2,
    explanation:
      "Mirrors reflect all wavelengths identically, eliminating chromatic aberration completely. Furthermore, a mirror can be supported across its entire back surface, avoiding the sagging and heavy mounting issues of large glass objective lenses.",
    difficulty: "Easy",
    topic: "Reflecting Telescopes",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-27",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "For light travelling from crown glass into air, which colour of the visible spectrum has the SMALLEST critical angle for total internal reflection?",
    options: [
      "Red",
      "Yellow",
      "Green",
      "Violet"
    ],
    correctIndex: 3,
    explanation:
      "By Cauchy's dispersion relation, the refractive index $\\mu$ of glass is largest for violet light (shortest wavelength) and smallest for red light. Since $\\sin i_c = \\frac{1}{\\mu}$, violet light has the smallest critical angle.",
    difficulty: "Easy",
    topic: "Critical Angle & Dispersion",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-28",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "An object is placed in front of a concave mirror of focal length $12\\,\\text{cm}$ so as to obtain a real image magnified $2$ times. What is the distance of the object from the mirror?",
    options: [
      "$18\\,\\text{cm}$",
      "$6\\,\\text{cm}$",
      "$24\\,\\text{cm}$",
      "$36\\,\\text{cm}$"
    ],
    correctIndex: 0,
    explanation:
      "For a real image, magnification is negative: $m = -2 = \\frac{f}{f - u}$. Substituting $f = -12\\,\\text{cm}$ gives $-2 = \\frac{-12}{-12 - u} \\implies 24 + 2u = -12 \\implies 2u = -36 \\implies u = -18\\,\\text{cm}$. Thus the object is $18\\,\\text{cm}$ from the mirror.",
    difficulty: "Moderate",
    topic: "Concave Mirror Magnification",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-29",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "Where should a small object be placed in front of a concave mirror of radius of curvature $30\\,\\text{cm}$ to obtain an erect image $3$ times its linear size?",
    options: [
      "$20\\,\\text{cm}$ from the mirror",
      "$10\\,\\text{cm}$ from the mirror",
      "$15\\,\\text{cm}$ from the mirror",
      "$5\\,\\text{cm}$ from the mirror"
    ],
    correctIndex: 1,
    explanation:
      "Focal length $f = -\\frac{R}{2} = -15\\,\\text{cm}$. Since the image is erect, $m = +3 = \\frac{f}{f - u} = \\frac{-15}{-15 - u}$. Solving gives $-45 - 3u = -15 \\implies 3u = -30 \\implies u = -10\\,\\text{cm}$ ($10\\,\\text{cm}$ in front of the mirror).",
    difficulty: "Moderate",
    topic: "Virtual Image in Concave Mirror",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-30",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "Monochromatic light takes $2\\,\\text{ns}$ to travel a distance $d$ in transparent medium A and $4\\,\\text{ns}$ to travel the same distance $d$ in medium B. What is the critical angle for a ray travelling from medium B to medium A?",
    options: [
      "$45^\\circ$",
      "$60^\\circ$",
      "$30^\\circ$",
      "$\\sin^{-1}(0.25)$"
    ],
    correctIndex: 2,
    explanation:
      "Speed in a medium is $v = \\frac{d}{t}$, so $\\frac{\\mu_A}{\\mu_B} = \\frac{v_B}{v_A} = \\frac{t_A}{t_B} = \\frac{2\\,\\text{ns}}{4\\,\\text{ns}} = \\frac{1}{2}$. For TIR from denser medium B to rarer medium A, $\\sin i_c = \\frac{\\mu_A}{\\mu_B} = \\frac{1}{2} \\implies i_c = 30^\\circ$.",
    difficulty: "Moderate",
    topic: "Critical Angle & Wave Speed",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-31",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A small isotropic point source of light is located at a depth $h = \\sqrt{7}\\,\\text{m}$ below the calm surface of a water tank ($\\mu = \\frac{4}{3}$). What is the radius of the bright circular patch on the water surface through which light emerges into air?",
    options: [
      "$3\\,\\text{m}$",
      "$\\frac{4}{3}\\,\\text{m}$",
      "$\\sqrt{7}\\,\\text{m}$",
      "$\\frac{3}{4}\\,\\text{m}$"
    ],
    correctIndex: 0,
    explanation:
      "Light escapes only within a cone of semi-vertical angle equal to the critical angle $i_c$, where $\\sin i_c = \\frac{1}{\\mu} = \\frac{3}{4}$. Then $\\tan i_c = \\frac{3}{\\sqrt{4^2 - 3^2}} = \\frac{3}{\\sqrt{7}}$. The surface radius is $R = h\\tan i_c = \\sqrt{7} \\times \\frac{3}{\\sqrt{7}} = 3\\,\\text{m}$.",
    difficulty: "Moderate",
    topic: "Circle of Illuminance (TIR)",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-32",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A tiny air bubble is trapped inside a solid glass sphere ($\\mu = 1.5$) of radius $10\\,\\text{cm}$ at a distance of $5\\,\\text{cm}$ from the outer surface along a diameter. When viewed normally from air through this nearer surface, at what distance inside the surface does the bubble appear to lie?",
    options: [
      "$3.33\\,\\text{cm}$",
      "$4.0\\,\\text{cm}$",
      "$6.0\\,\\text{cm}$",
      "$7.5\\,\\text{cm}$"
    ],
    correctIndex: 1,
    explanation:
      "Light travels from glass ($\\mu_1 = 1.5$) to air ($\\mu_2 = 1.0$) across a surface whose centre of curvature is on the glass side ($R = -10\\,\\text{cm}$), with $u = -5\\,\\text{cm}$. Using $\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}$ gives $\\frac{1}{v} - \\frac{1.5}{-5} = \\frac{1 - 1.5}{-10} = +0.05 \\implies \\frac{1}{v} = 0.05 - 0.30 = -0.25 \\implies v = -4.0\\,\\text{cm}$ (i.e., $4.0\\,\\text{cm}$ inside the surface).",
    difficulty: "Moderate",
    topic: "Refraction at Spherical Surface",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-33",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A double convex lens made of glass ($\\mu = 1.5$) has a focal length of $+24\\,\\text{cm}$ in air. If the radius of curvature of one face is twice that of the other, what are the magnitudes of the two radii of curvature?",
    options: [
      "$12\\,\\text{cm}$ and $24\\,\\text{cm}$",
      "$15\\,\\text{cm}$ and $30\\,\\text{cm}$",
      "$24\\,\\text{cm}$ and $48\\,\\text{cm}$",
      "$18\\,\\text{cm}$ and $36\\,\\text{cm}$"
    ],
    correctIndex: 3,
    explanation:
      "Let $R_1 = +R$ and $R_2 = -2R$. By the lens maker's formula, $\\frac{1}{24} = (1.5 - 1)\\left(\\frac{1}{R} - \\frac{1}{-2R}\\right) = 0.5 \\times \\frac{3}{2R} = \\frac{3}{4R}$. Thus $4R = 72 \\implies R = 18\\,\\text{cm}$, so the radii are $18\\,\\text{cm}$ and $36\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Lens Maker's Formula",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-34",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A thin converging lens of focal length $20\\,\\text{cm}$ forms a real image $4$ times the size of an object. What is the distance between the object and the image?",
    options: [
      "$100\\,\\text{cm}$",
      "$125\\,\\text{cm}$",
      "$75\\,\\text{cm}$",
      "$80\\,\\text{cm}$"
    ],
    correctIndex: 1,
    explanation:
      "For a real image, $m = -4 = \\frac{f}{f + u} = \\frac{20}{20 + u}$, which gives $-80 - 4u = 20 \\implies u = -25\\,\\text{cm}$. Then $v = mu = (-4)(-25) = +100\\,\\text{cm}$. The separation between object and image is $|v - u| = 100 - (-25) = 125\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Thin Lens Magnification",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-35",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "An equiconvex lens of focal length $f$ is cut into two equal halves: first (Case I) along its principal axis, and separately (Case II) perpendicular to its principal axis. What is the focal length of each half in Case I and Case II respectively?",
    options: [
      "$2f$ and $f$",
      "$\\frac{f}{2}$ and $2f$",
      "$f$ and $\\frac{f}{2}$",
      "$f$ and $2f$"
    ],
    correctIndex: 3,
    explanation:
      "Cutting along the principal axis (Case I) leaves both radii of curvature unchanged, so the focal length remains $f$ (only the aperture/intensity is halved). Cutting perpendicular to the principal axis (Case II) creates two plano-convex lenses ($R_1 = R, R_2 = \\infty$), halving the optical power and doubling the focal length to $2f$.",
    difficulty: "Moderate",
    topic: "Cutting a Thin Lens",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-36",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "An equilateral glass prism ($A = 60^\\circ$) produces a minimum deviation equal to its refracting angle ($\\delta_m = 60^\\circ$). What is the refractive index of the prism material?",
    options: [
      "$\\sqrt{3}$",
      "$\\sqrt{2}$",
      "$1.5$",
      "$\\frac{2}{\\sqrt{3}}$"
    ],
    correctIndex: 0,
    explanation:
      "Using the prism formula $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$ with $A = 60^\\circ$ and $\\delta_m = 60^\\circ$, we get $\\mu = \\frac{\\sin 60^\\circ}{\\sin 30^\\circ} = \\frac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$.",
    difficulty: "Moderate",
    topic: "Prism Formula",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-37",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A ray of light passes through an equilateral glass prism ($A = 60^\\circ$) such that the angle of incidence equals the angle of emergence, and each is equal to $\\frac{3}{4}$ of the prism angle $A$. What is the angle of deviation produced by the prism?",
    options: [
      "$45^\\circ$",
      "$15^\\circ$",
      "$30^\\circ$",
      "$60^\\circ$"
    ],
    correctIndex: 2,
    explanation:
      "Here $i = e = \\frac{3}{4}A = \\frac{3}{4}(60^\\circ) = 45^\\circ$. Using the prism relation $i + e = A + \\delta$, we obtain $\\delta = 45^\\circ + 45^\\circ - 60^\\circ = 30^\\circ$.",
    difficulty: "Moderate",
    topic: "Deviation Through a Prism",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-38",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A thin crown glass prism ($\\mu_1 = 1.5$, refracting angle $A_1 = 6^\\circ$) is placed in contact with a thin flint glass prism ($\\mu_2 = 1.6$) with their bases opposite so that the combination produces zero net deviation for yellow light. What is the refracting angle $A_2$ of the flint glass prism?",
    options: [
      "$5^\\circ$",
      "$7.2^\\circ$",
      "$4^\\circ$",
      "$3^\\circ$"
    ],
    correctIndex: 0,
    explanation:
      "For zero net deviation with oppositely oriented thin prisms, $\\delta_1 = \\delta_2 \\implies (\\mu_1 - 1)A_1 = (\\mu_2 - 1)A_2$. Substituting gives $(1.5 - 1)(6^\\circ) = (1.6 - 1)A_2 \\implies 3.0^\\circ = 0.6 A_2 \\implies A_2 = 5^\\circ$.",
    difficulty: "Moderate",
    topic: "Thin Prism Combination",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-39",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A compound microscope has an objective of focal length $1.0\\,\\text{cm}$ and an eyepiece of focal length $2.5\\,\\text{cm}$. An object is placed at $1.2\\,\\text{cm}$ in front of the objective, and the final image is formed at the least distance of distinct vision ($D = 25\\,\\text{cm}$). What is the magnifying power of the microscope?",
    options: [
      "$50$",
      "$55$",
      "$60$",
      "$44$"
    ],
    correctIndex: 1,
    explanation:
      "For the objective, $\\frac{1}{v_o} = \\frac{1}{f_o} + \\frac{1}{u_o} = \\frac{1}{1.0} - \\frac{1}{1.2} = \\frac{1}{6} \\implies v_o = +6.0\\,\\text{cm}$, so $m_o = \\frac{v_o}{|u_o|} = \\frac{6.0}{1.2} = 5$. For the eyepiece with final image at $D = 25\\,\\text{cm}$, $m_e = 1 + \\frac{D}{f_e} = 1 + \\frac{25}{2.5} = 11$. Total magnification $|m| = m_o m_e = 5 \\times 11 = 55$.",
    difficulty: "Moderate",
    topic: "Compound Microscope",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-40",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A compound microscope consists of an objective lens of focal length $2.0\\,\\text{cm}$ and an eyepiece of focal length $6.25\\,\\text{cm}$. If an object is placed $2.5\\,\\text{cm}$ in front of the objective and the final image is formed at the least distance of distinct vision ($D = 25\\,\\text{cm}$), what is the separation between the objective and the eyepiece?",
    options: [
      "$12.0\\,\\text{cm}$",
      "$16.25\\,\\text{cm}$",
      "$15.0\\,\\text{cm}$",
      "$10.0\\,\\text{cm}$"
    ],
    correctIndex: 2,
    explanation:
      "For the objective: $\\frac{1}{v_o} = \\frac{1}{2.0} - \\frac{1}{2.5} = 0.5 - 0.4 = 0.1 \\implies v_o = 10.0\\,\\text{cm}$. For the eyepiece ($v_e = -25\\,\\text{cm}$): $\\frac{1}{u_e} = \\frac{1}{v_e} - \\frac{1}{f_e} = -\\frac{1}{25} - \\frac{1}{6.25} = -\\frac{5}{25} = -\\frac{1}{5} \\implies |u_e| = 5.0\\,\\text{cm}$. Thus, lens separation $d = v_o + |u_e| = 10.0 + 5.0 = 15.0\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Compound Microscope Tube Length",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-41",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "An astronomical refracting telescope in normal adjustment has a tube length of $105\\,\\text{cm}$ and an angular magnification of $20$. What are the focal lengths of the objective and the eyepiece respectively?",
    options: [
      "$100\\,\\text{cm}$ and $5\\,\\text{cm}$",
      "$95\\,\\text{cm}$ and $10\\,\\text{cm}$",
      "$80\\,\\text{cm}$ and $25\\,\\text{cm}$",
      "$105\\,\\text{cm}$ and $5.25\\,\\text{cm}$"
    ],
    correctIndex: 0,
    explanation:
      "In normal adjustment, tube length $L = f_o + f_e = 105\\,\\text{cm}$ and magnification $m = \\frac{f_o}{f_e} = 20 \\implies f_o = 20f_e$. Substituting gives $21f_e = 105\\,\\text{cm} \\implies f_e = 5\\,\\text{cm}$ and $f_o = 100\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Astronomical Telescope",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-42",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A converging beam of light in air converges toward a point $P$. A parallel-sided glass slab of thickness $6\\,\\text{cm}$ and refractive index $\\mu = 1.5$ is introduced normally into the path of the converging beam before it reaches $P$. By what distance and in which direction does the point of convergence shift?",
    options: [
      "$2\\,\\text{cm}$ towards the slab",
      "$3\\,\\text{cm}$ away from the slab",
      "$4\\,\\text{cm}$ away from the slab",
      "$2\\,\\text{cm}$ away from the slab"
    ],
    correctIndex: 3,
    explanation:
      "A parallel glass slab shifts the convergence point in the direction of light propagation (away from the slab) by $\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right) = 6\\left(1 - \\frac{1}{1.5}\\right) = 6 \\times \\frac{1}{3} = 2\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Normal Shift by Glass Slab",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-43",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A plano-convex glass lens ($\\mu = 1.5$) has a curved surface of radius of curvature $R = 30\\,\\text{cm}$, and its flat surface is silvered. At what distance in front of the curved face should a point object be placed so that its final real image coincides with itself?",
    options: [
      "$30\\,\\text{cm}$",
      "$60\\,\\text{cm}$",
      "$15\\,\\text{cm}$",
      "$45\\,\\text{cm}$"
    ],
    correctIndex: 1,
    explanation:
      "The focal length of the plano-convex lens is $f_l = \\frac{R}{\\mu - 1} = \\frac{30}{0.5} = 60\\,\\text{cm}$, and the plane mirror has $f_m = \\infty$. The system acts as a concave mirror of equivalent focal length $\\frac{1}{F} = \\frac{2}{f_l} + \\frac{1}{f_m} = \\frac{2}{60} = \\frac{1}{30} \\implies F = 30\\,\\text{cm}$. An object coincides with its image at the centre of curvature, i.e., $u = 2F = 60\\,\\text{cm}$.",
    difficulty: "Tricky",
    topic: "Silvered Plano-Convex Lens",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-44",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A ray of light is incident at an angle $i$ on one face of a glass prism of refractive index $\\mu = \\sqrt{2}$ and refracting angle $A = 75^\\circ$. If the ray emerges grazing the second face ($e = 90^\\circ$), what is the angle of incidence $i$?",
    options: [
      "$30^\\circ$",
      "$60^\\circ$",
      "$45^\\circ$",
      "$15^\\circ$"
    ],
    correctIndex: 2,
    explanation:
      "For grazing emergence ($e = 90^\\circ$), $r_2 = i_c$, where $\\sin i_c = \\frac{1}{\\sqrt{2}} \\implies r_2 = 45^\\circ$. Since $r_1 + r_2 = A = 75^\\circ$, we get $r_1 = 30^\\circ$. By Snell's law at the first face, $\\sin i = \\mu\\sin r_1 = \\sqrt{2}\\sin 30^\\circ = \\frac{1}{\\sqrt{2}} \\implies i = 45^\\circ$.",
    difficulty: "Tricky",
    topic: "Grazing Emergence in a Prism",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-45",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A convex lens of focal length $20\\,\\text{cm}$ is placed coaxially $40\\,\\text{cm}$ in front of a convex mirror of radius of curvature $20\\,\\text{cm}$. A point object is placed $30\\,\\text{cm}$ in front of the convex lens. Where is the final image formed?",
    options: [
      "$30\\,\\text{cm}$ in front of the lens (coincides with the object)",
      "$60\\,\\text{cm}$ behind the lens",
      "$20\\,\\text{cm}$ in front of the mirror",
      "$10\\,\\text{cm}$ behind the mirror"
    ],
    correctIndex: 0,
    explanation:
      "For the lens, $\\frac{1}{v_1} = \\frac{1}{20} - \\frac{1}{30} = \\frac{1}{60} \\implies v_1 = +60\\,\\text{cm}$ behind the lens, which is $60 - 40 = 20\\,\\text{cm}$ behind the convex mirror—precisely at its centre of curvature ($R = 20\\,\\text{cm}$). Hence the rays strike the mirror normally, retrace their exact path through the lens, and form the final image at the object's position.",
    difficulty: "Tricky",
    topic: "Lens and Mirror Coaxial System",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-46",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "Two identical thin equiconvex glass lenses ($\\mu_g = 1.5$), each of focal length $+20\\,\\text{cm}$ in air, are placed coaxially in contact, and the space between them is completely filled with water ($\\mu_w = \\frac{4}{3}$). What is the equivalent focal length of this combination?",
    options: [
      "$+10\\,\\text{cm}$",
      "$+30\\,\\text{cm}$",
      "$+20\\,\\text{cm}$",
      "$+15\\,\\text{cm}$"
    ],
    correctIndex: 3,
    explanation:
      "For each equiconvex lens, $\\frac{1}{20} = (1.5 - 1)\\frac{2}{R} = \\frac{1}{R} \\implies R = 20\\,\\text{cm}$. The trapped water forms a biconcave lens with $R_1 = -20\\,\\text{cm}, R_2 = +20\\,\\text{cm}$, giving $\\frac{1}{f_w} = \\left(\\frac{4}{3} - 1\\right)\\left(-\\frac{1}{20} - \\frac{1}{20}\\right) = -\\frac{1}{30}\\,\\text{cm}^{-1}$. Thus $\\frac{1}{F} = \\frac{1}{20} + \\frac{1}{20} - \\frac{1}{30} = \\frac{1}{15}\\,\\text{cm}^{-1} \\implies F = +15\\,\\text{cm}$.",
    difficulty: "Tricky",
    topic: "Combination of Glass & Liquid Lenses",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-47",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "In the lens displacement method, a sharp image of an illuminated object is formed on a fixed screen for two different positions of a convex lens. If the image heights on the screen in the two positions are $9\\,\\text{cm}$ and $4\\,\\text{cm}$, what is the actual height of the object?",
    options: [
      "$6.5\\,\\text{cm}$",
      "$6.0\\,\\text{cm}$",
      "$5.0\\,\\text{cm}$",
      "$13.0\\,\\text{cm}$"
    ],
    correctIndex: 1,
    explanation:
      "In the displacement method, the magnifications in the two conjugate positions satisfy $m_1 m_2 = 1$, so $\\left(\\frac{h_1}{h}\\right)\\left(\\frac{h_2}{h}\\right) = 1 \\implies h = \\sqrt{h_1 h_2} = \\sqrt{9 \\times 4} = 6.0\\,\\text{cm}$.",
    difficulty: "Tricky",
    topic: "Lens Displacement Method",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-09-48",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A small object moves along the principal axis towards a concave mirror of focal length $20\\,\\text{cm}$ at a uniform speed of $5\\,\\text{m/s}$. What is the instantaneous speed of its image at the moment the object is $60\\,\\text{cm}$ from the mirror?",
    options: [
      "$1.25\\,\\text{m/s}$",
      "$2.50\\,\\text{m/s}$",
      "$20.0\\,\\text{m/s}$",
      "$0.625\\,\\text{m/s}$"
    ],
    correctIndex: 0,
    explanation:
      "At $u = -60\\,\\text{cm}$ and $f = -20\\,\\text{cm}$, $\\frac{1}{v} = \\frac{1}{-20} - \\frac{1}{-60} = -\\frac{1}{30} \\implies v = -30\\,\\text{cm}$. Thus $m = -\\frac{v}{u} = -\\frac{1}{2}$. Differentiating $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ gives $v_i = -\\left(\\frac{v}{u}\\right)^2 v_o = -\\left(\\frac{1}{2}\\right)^2(5) = -1.25\\,\\text{m/s}$, so its speed is $1.25\\,\\text{m/s}$.",
    difficulty: "Tricky",
    topic: "Image Velocity in Spherical Mirror",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-49",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A ray of light enters one of the perpendicular faces of a right-angled isosceles glass prism ($45^\\circ\\text{--}45^\\circ\\text{--}90^\\circ$) normally and strikes the hypotenuse face from inside. What is the MINIMUM refractive index $\\mu$ of the glass required for the ray to undergo total internal reflection at the hypotenuse face?",
    options: [
      "$1.33$",
      "$1.50$",
      "$2.00$",
      "$\\sqrt{2}$"
    ],
    correctIndex: 3,
    explanation:
      "Since the ray enters the perpendicular face normally ($i = 0^\\circ$), it travels undeviated and strikes the hypotenuse face at an internal angle of incidence of $45^\\circ$. For total internal reflection, $45^\\circ \\ge i_c \\implies \\sin 45^\\circ \\ge \\frac{1}{\\mu} \\implies \\mu \\ge \\sqrt{2}$.",
    difficulty: "Tricky",
    topic: "Total Internal Reflection in Prisms",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-09-50",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A parallel beam of light in air is incident on a solid glass sphere of radius $R = 10\\,\\text{cm}$ and refractive index $\\mu = 1.5$. At what distance beyond the second (exit) surface of the sphere does the emergent paraxial beam focus?",
    options: [
      "$15\\,\\text{cm}$",
      "$10\\,\\text{cm}$",
      "$5\\,\\text{cm}$",
      "$20\\,\\text{cm}$"
    ],
    correctIndex: 2,
    explanation:
      "At the first surface ($u_1 = \\infty, R_1 = +10\\,\\text{cm}$): $\\frac{1.5}{v_1} = \\frac{1.5 - 1}{10} = \\frac{1}{20} \\implies v_1 = +30\\,\\text{cm}$. This lies $u_2 = 30 - 20 = +10\\,\\text{cm}$ to the right of the second surface ($R_2 = -10\\,\\text{cm}$). At the second surface (glass to air): $\\frac{1}{v_2} - \\frac{1.5}{+10} = \\frac{1 - 1.5}{-10} = +\\frac{1}{20} \\implies \\frac{1}{v_2} = \\frac{1}{20} + \\frac{3}{20} = \\frac{1}{5} \\implies v_2 = +5\\,\\text{cm}$ beyond the exit surface.",
    difficulty: "Tricky",
    topic: "Refraction Through a Glass Sphere",
    source: "Self-Made GUJCET 2027"
  },

  // =========================================================================
  // Chapter 10: Wave Optics (phy-10) — 35 Questions (PHY-10-16..50)
  // =========================================================================
  {
    id: "PHY-10-16",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "According to Huygens' principle, what is the shape of the wavefront emitted by a narrow illuminated slit (a linear source of light) at a finite distance in an isotropic medium?",
    options: [
      "Spherical",
      "Cylindrical",
      "Plane",
      "Ellipsoidal"
    ],
    correctIndex: 1,
    explanation:
      "Points equidistant from a straight narrow slit form a coaxial cylinder around the slit. Thus, a linear source emits cylindrical wavefronts in an isotropic medium.",
    difficulty: "Easy",
    topic: "Huygens' Principle & Wavefronts",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-17",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a homogeneous and isotropic optical medium, what is the angle between a light ray and the corresponding wavefront at any point?",
    options: [
      "$90^\\circ$",
      "$0^\\circ$",
      "$45^\\circ$",
      "$180^\\circ$"
    ],
    correctIndex: 0,
    explanation:
      "According to Huygens' principle, energy propagates perpendicular to the wavefront in an isotropic medium, so light rays are always normal ($90^\\circ$) to the wavefront.",
    difficulty: "Easy",
    topic: "Rays and Wavefronts",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-18",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "For sustained constructive interference between two coherent light waves of wavelength $\\lambda$, the path difference $\\Delta x$ and phase difference $\\Delta\\phi$ must satisfy (with $n = 0, 1, 2, \\dots$):",
    options: [
      "$\\Delta x = (2n+1)\\frac{\\lambda}{2},\\; \\Delta\\phi = (2n+1)\\pi$",
      "$\\Delta x = n\\lambda,\\; \\Delta\\phi = n\\pi$",
      "$\\Delta x = n\\lambda,\\; \\Delta\\phi = 2n\\pi$",
      "$\\Delta x = \\frac{n\\lambda}{2},\\; \\Delta\\phi = 2n\\pi$"
    ],
    correctIndex: 2,
    explanation:
      "Constructive interference occurs when the waves arrive in phase, requiring a phase difference $\\Delta\\phi = 2n\\pi$ and a corresponding path difference $\\Delta x = \\frac{\\lambda}{2\\pi}\\Delta\\phi = n\\lambda$.",
    difficulty: "Easy",
    topic: "Coherent Interference Conditions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-19",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a Young's double-slit interference pattern, what happens to the energy corresponding to the dark fringes?",
    options: [
      "It is absorbed by the screen.",
      "It is converted into heat at the slits.",
      "It is lost through destructive annihilation of photons.",
      "It is redistributed from the dark fringes to the bright fringes, conserving total energy."
    ],
    correctIndex: 3,
    explanation:
      "Interference strictly obeys the law of conservation of energy: energy is not destroyed at dark fringes, but merely redistributed so that the average intensity over a fringe equals $I_1 + I_2$.",
    difficulty: "Easy",
    topic: "Energy Conservation in Interference",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-20",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In Young's double-slit experiment, if monochromatic red light ($\\lambda \\approx 650\\,\\text{nm}$) is replaced by blue light ($\\lambda \\approx 450\\,\\text{nm}$) without altering the apparatus geometry, the fringe width:",
    options: [
      "Increases",
      "Decreases",
      "Remains unchanged",
      "Becomes zero"
    ],
    correctIndex: 1,
    explanation:
      "Fringe width is given by $\\beta = \\frac{\\lambda D}{d}$. Since $\\beta \\propto \\lambda$ and blue light has a shorter wavelength than red light, the fringe width decreases.",
    difficulty: "Easy",
    topic: "Fringe Width in YDSE",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-21",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "When monochromatic light in Young's double-slit experiment is replaced by white light, the central fringe observed on the screen is:",
    options: [
      "Completely dark",
      "Violet",
      "Red",
      "White, flanked by a few coloured fringes"
    ],
    correctIndex: 3,
    explanation:
      "At the geometric centre of the screen, the path difference is $\\Delta x = 0$ for all wavelengths simultaneously, so every colour interferes constructively to form a white central bright fringe.",
    difficulty: "Easy",
    topic: "White Light Interference",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-22",
    subject: "physics",
    chapterId: "phy-10",
    question: "Diffraction of light around an obstacle or through an aperture becomes prominently observable when:",
    options: [
      "The size of the aperture is comparable to the wavelength of light",
      "The size of the aperture is much larger than the wavelength of light",
      "Unpolarized light is used instead of polarized light",
      "The screen is kept very close to the aperture"
    ],
    correctIndex: 0,
    explanation:
      "Since angular spread of diffraction goes as $\\theta \\sim \\frac{\\lambda}{a}$, diffraction bending is prominent only when the aperture or obstacle size $a$ is comparable to the wavelength $\\lambda$.",
    difficulty: "Easy",
    topic: "Condition for Diffraction",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-23",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Which statement accurately compares the bright bands in a Young's double-slit interference pattern with those in a single-slit Fraunhofer diffraction pattern?",
    options: [
      "Both patterns have equally wide and equally bright maxima.",
      "In YDSE all bright fringes have nearly equal intensity, whereas in single-slit diffraction secondary maxima rapidly decrease in intensity.",
      "In YDSE the central maximum is twice as wide as other maxima, whereas in diffraction all maxima have the same width.",
      "Diffraction maxima are all equally bright, whereas YDSE fringes fade rapidly."
    ],
    correctIndex: 1,
    explanation:
      "In ideal YDSE, all bright fringes have equal width and equal maximum intensity $4I_0$. In single-slit diffraction, the central maximum is twice as wide as the secondary maxima, and the intensity of secondary maxima drops sharply with order.",
    difficulty: "Easy",
    topic: "Interference vs Diffraction",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-24",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Linearly polarized light of intensity $I_p$ is incident on an analyzer polaroid whose pass-axis makes an angle of $30^\\circ$ with the electric field vector of the incident light. What is the intensity of the transmitted light?",
    options: [
      "$\\frac{I_p}{4}$",
      "$\\frac{\\sqrt{3}}{2}I_p$",
      "$\\frac{3}{4}I_p$",
      "$\\frac{3}{8}I_p$"
    ],
    correctIndex: 2,
    explanation:
      "By Malus' law, the transmitted intensity of linearly polarized light is $I = I_p\\cos^2\\theta = I_p\\cos^2 30^\\circ = I_p\\left(\\frac{\\sqrt{3}}{2}\\right)^2 = \\frac{3}{4}I_p$.",
    difficulty: "Easy",
    topic: "Malus' Law",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-25",
    subject: "physics",
    chapterId: "phy-10",
    question: "Why can light waves be polarized, whereas sound waves in air cannot be polarized?",
    options: [
      "Light waves travel much faster than sound waves.",
      "Light waves are transverse waves, whereas sound waves in air are longitudinal waves.",
      "Sound waves have wavelengths too small to pass through a polaroid.",
      "Sound waves cannot undergo interference."
    ],
    correctIndex: 1,
    explanation:
      "Polarization requires restricting vibrations to a single direction perpendicular to wave propagation, which is possible only for transverse waves like light. Sound waves in air are longitudinal (oscillating parallel to propagation) and hence cannot be polarized.",
    difficulty: "Easy",
    topic: "Polarization & Wave Nature",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-26",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Two independent (incoherent) monochromatic light sources each produce an individual intensity $I_0$ at a point on a screen. What is the resultant time-averaged intensity at that point?",
    options: [
      "$4I_0$",
      "$I_0$",
      "$0$",
      "$2I_0$"
    ],
    correctIndex: 3,
    explanation:
      "For incoherent sources, the phase difference fluctuates rapidly and randomly over time, so $\\langle\\cos\\phi\\rangle = 0$. Hence the intensities simply add: $I_{\\text{avg}} = I_0 + I_0 = 2I_0$.",
    difficulty: "Easy",
    topic: "Incoherent Addition of Waves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-27",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "When unpolarized light travelling in air is incident on a transparent medium of refractive index $\\mu$ at the Brewster angle $i_B$, the reflected light is completely plane-polarized and:",
    options: [
      "$\\mu = \\tan i_B$",
      "$\\mu = \\sin i_B$",
      "$\\mu = \\cos i_B$",
      "$\\mu = \\cot i_B$"
    ],
    correctIndex: 0,
    explanation:
      "At the Brewster (polarizing) angle $i_B$, the reflected and refracted rays are perpendicular ($i_B + r = 90^\\circ$). By Snell's law, $\\mu = \\frac{\\sin i_B}{\\sin(90^\\circ - i_B)} = \\frac{\\sin i_B}{\\cos i_B} = \\tan i_B$.",
    difficulty: "Easy",
    topic: "Brewster's Law",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-28",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a Young's double-slit experiment using monochromatic light of wavelength $600\\,\\text{nm}$, the angular fringe width observed on a distant screen is $1.5 \\times 10^{-3}\\,\\text{rad}$. What is the separation $d$ between the two slits?",
    options: [
      "$0.4\\,\\text{mm}$",
      "$0.9\\,\\text{mm}$",
      "$0.2\\,\\text{mm}$",
      "$0.8\\,\\text{mm}$"
    ],
    correctIndex: 0,
    explanation:
      "The angular fringe width is $\\theta = \\frac{\\lambda}{d}$. Therefore, $d = \\frac{\\lambda}{\\theta} = \\frac{600 \\times 10^{-9}\\,\\text{m}}{1.5 \\times 10^{-3}\\,\\text{rad}} = 4.0 \\times 10^{-4}\\,\\text{m} = 0.4\\,\\text{mm}$.",
    difficulty: "Moderate",
    topic: "Angular Fringe Width",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-29",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a Young's double-slit experiment with slit separation $d = 1.0\\,\\text{mm}$, screen distance $D = 1.0\\,\\text{m}$, and wavelength $\\lambda = 500\\,\\text{nm}$, what is the linear distance between the $2\\text{nd}$ dark fringe and the $5\\text{th}$ bright fringe on the SAME side of the central maximum?",
    options: [
      "$1.50\\,\\text{mm}$",
      "$2.25\\,\\text{mm}$",
      "$1.75\\,\\text{mm}$",
      "$1.25\\,\\text{mm}$"
    ],
    correctIndex: 2,
    explanation:
      "Fringe width is $\\beta = \\frac{\\lambda D}{d} = \\frac{500 \\times 10^{-9} \\times 1.0}{1.0 \\times 10^{-3}} = 0.5\\,\\text{mm}$. On the same side, $y_{\\text{d2}} = (2 - 0.5)\\beta = 1.5\\beta$ and $y_{\\text{b5}} = 5\\beta$. Their separation is $(5 - 1.5)\\beta = 3.5 \\times 0.5\\,\\text{mm} = 1.75\\,\\text{mm}$.",
    difficulty: "Moderate",
    topic: "Fringe Positions in YDSE",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-30",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Two coherent light waves have amplitudes in the ratio $3 : 2$. What is the ratio of maximum intensity to minimum intensity ($I_{\\max} : I_{\\min}$) in their interference pattern?",
    options: [
      "$9 : 4$",
      "$5 : 1$",
      "$13 : 5$",
      "$25 : 1$"
    ],
    correctIndex: 3,
    explanation:
      "Maximum and minimum intensities are proportional to $(a_1 + a_2)^2$ and $(a_1 - a_2)^2$ respectively. With $a_1 : a_2 = 3 : 2$, $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{3 + 2}{3 - 2}\\right)^2 = \\left(\\frac{5}{1}\\right)^2 = 25 : 1$.",
    difficulty: "Moderate",
    topic: "Intensity & Amplitude Ratio",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-31",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Two coherent waves of equal individual intensity $I_0$ interfere on a screen. What is the resultant intensity at a point where the path difference between the two waves is $\\frac{\\lambda}{6}$?",
    options: [
      "$3I_0$",
      "$2I_0$",
      "$I_0$",
      "$\\frac{3}{2}I_0$"
    ],
    correctIndex: 0,
    explanation:
      "A path difference of $\\frac{\\lambda}{6}$ corresponds to a phase difference $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\cdot\\frac{\\lambda}{6} = \\frac{\\pi}{3}$. The resultant intensity is $I = 4I_0\\cos^2\\left(\\frac{\\Delta\\phi}{2}\\right) = 4I_0\\cos^2\\left(\\frac{\\pi}{6}\\right) = 4I_0\\left(\\frac{3}{4}\\right) = 3I_0$.",
    difficulty: "Moderate",
    topic: "Intensity vs Path Difference",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-32",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Two coherent light waves of individual intensities $4I_0$ and $9I_0$ superpose at a point with a phase difference of $\\frac{\\pi}{2}$. What is the resultant intensity at that point?",
    options: [
      "$25I_0$",
      "$I_0$",
      "$19I_0$",
      "$13I_0$"
    ],
    correctIndex: 3,
    explanation:
      "Using the general interference formula $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$ with $\\phi = \\frac{\\pi}{2}$ ($\\cos\\frac{\\pi}{2} = 0$), we obtain $I = 4I_0 + 9I_0 + 0 = 13I_0$.",
    difficulty: "Moderate",
    topic: "Superposition of Unequal Intensities",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-33",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a single-slit Fraunhofer diffraction experiment, the first minimum for red light of wavelength $660\\,\\text{nm}$ coincides with the first secondary maximum of another monochromatic wavelength $\\lambda'$. What is the value of $\\lambda'$?",
    options: [
      "$495\\,\\text{nm}$",
      "$330\\,\\text{nm}$",
      "$440\\,\\text{nm}$",
      "$550\\,\\text{nm}$"
    ],
    correctIndex: 2,
    explanation:
      "For a slit of width $a$, the first minimum for $\\lambda_1 = 660\\,\\text{nm}$ is at $\\theta = \\frac{\\lambda_1}{a}$, while the first secondary maximum for $\\lambda'$ lies at $\\theta \\approx \\frac{3\\lambda'}{2a}$. Equating them gives $\\frac{3\\lambda'}{2} = 660\\,\\text{nm} \\implies \\lambda' = \\frac{2}{3} \\times 660 = 440\\,\\text{nm}$.",
    difficulty: "Moderate",
    topic: "Single-Slit Diffraction Minima & Maxima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-34",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "A parallel beam of light of wavelength $500\\,\\text{nm}$ falls normally on a single slit of width $0.25\\,\\text{mm}$. What is the linear distance of the second diffraction minimum from the centre of the pattern on a screen placed $2.0\\,\\text{m}$ away?",
    options: [
      "$4.0\\,\\text{mm}$",
      "$16.0\\,\\text{mm}$",
      "$6.0\\,\\text{mm}$",
      "$8.0\\,\\text{mm}$"
    ],
    correctIndex: 3,
    explanation:
      "The position of the $n\\text{th}$ minimum in single-slit diffraction is $y_n = \\frac{n\\lambda D}{a}$. For $n = 2$, $y_2 = \\frac{2 \\times 500 \\times 10^{-9} \\times 2.0}{0.25 \\times 10^{-3}} = \\frac{2 \\times 10^{-6}}{2.5 \\times 10^{-4}} = 8.0 \\times 10^{-3}\\,\\text{m} = 8.0\\,\\text{mm}$.",
    difficulty: "Moderate",
    topic: "Single-Slit Diffraction",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-35",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "What is the Fresnel distance $z_F$ (beyond which diffraction spreading becomes comparable to the aperture size) for an aperture of width $4\\,\\text{mm}$ illuminated by light of wavelength $400\\,\\text{nm}$?",
    options: [
      "$40\\,\\text{m}$",
      "$10\\,\\text{m}$",
      "$4\\,\\text{m}$",
      "$160\\,\\text{m}$"
    ],
    correctIndex: 0,
    explanation:
      "The Fresnel distance is defined as $z_F = \\frac{a^2}{\\lambda}$. Substituting $a = 4 \\times 10^{-3}\\,\\text{m}$ and $\\lambda = 400 \\times 10^{-9}\\,\\text{m}$ gives $z_F = \\frac{16 \\times 10^{-6}}{4 \\times 10^{-7}} = 40\\,\\text{m}$.",
    difficulty: "Moderate",
    topic: "Fresnel Distance",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-36",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Unpolarized light of intensity $I_0$ is incident normally on a single polaroid sheet that is rotated continuously at $30$ revolutions per second in its own plane. What is the intensity of the light emerging from the polaroid?",
    options: [
      "Varies periodically between $0$ and $I_0$",
      "Constant at $\\frac{I_0}{2}$",
      "Constant at $\\frac{I_0}{4}$",
      "Varies periodically between $0$ and $\\frac{I_0}{2}$"
    ],
    correctIndex: 1,
    explanation:
      "Unpolarized light has electric field vibrations distributed uniformly in all transverse directions. Regardless of the orientation or rotation rate of a single polaroid, the transmitted intensity remains strictly constant at $\\frac{I_0}{2}$.",
    difficulty: "Moderate",
    topic: "Polarization of Unpolarized Light",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-37",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Unpolarized light in air ($c = 3 \\times 10^8\\,\\text{m/s}$) is incident on a transparent liquid in which the speed of light is $\\frac{c}{\\sqrt{3}}$. What is the Brewster polarizing angle $i_B$ for this air-liquid interface?",
    options: [
      "$30^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$\\tan^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)$"
    ],
    correctIndex: 2,
    explanation:
      "The refractive index of the liquid is $\\mu = \\frac{c}{v} = \\sqrt{3}$. By Brewster's law, $\\tan i_B = \\mu = \\sqrt{3} \\implies i_B = 60^\\circ$.",
    difficulty: "Moderate",
    topic: "Brewster Angle & Refractive Index",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-38",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a Young's double-slit experiment, $60$ interference fringes are observed in a fixed segment of the screen when light of wavelength $400\\,\\text{nm}$ is used. How many fringes will be observed in the same segment if light of wavelength $600\\,\\text{nm}$ is used instead?",
    options: [
      "$90$",
      "$45$",
      "$30$",
      "$40$"
    ],
    correctIndex: 3,
    explanation:
      "For a fixed span $L$ on the screen, $n_1\\beta_1 = n_2\\beta_2$. Since $\\beta \\propto \\lambda$, we have $n_1\\lambda_1 = n_2\\lambda_2 \\implies 60 \\times 400 = n_2 \\times 600 \\implies n_2 = 40$ fringes.",
    difficulty: "Moderate",
    topic: "Fringe Count & Wavelength",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-39",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "A thin transparent mica sheet of thickness $t = 2.0\\,\\mu\\text{m}$ and refractive index $\\mu = 1.6$ is placed normally in the path of one of the interfering beams in a YDSE setup using light of wavelength $600\\,\\text{nm}$. By how many fringe widths does the central bright fringe shift?",
    options: [
      "$2$",
      "$3$",
      "$1.5$",
      "$4$"
    ],
    correctIndex: 0,
    explanation:
      "Introducing a slab of thickness $t$ adds an optical path $(\\mu - 1)t$. The number of fringes shifted is $N = \\frac{(\\mu - 1)t}{\\lambda} = \\frac{(1.6 - 1) \\times 2.0 \\times 10^{-6}}{600 \\times 10^{-9}} = \\frac{1.2 \\times 10^{-6}}{0.6 \\times 10^{-6}} = 2$.",
    difficulty: "Moderate",
    topic: "Optical Path Shift in YDSE",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-40",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "According to Huygens' wave theory of refraction, a plane wavefront travelling in air ($c = 3 \\times 10^8\\,\\text{m/s}$) strikes a flat glass interface at an angle of $60^\\circ$ with the interface, and the refracted wavefront makes an angle of $30^\\circ$ with the interface. What is the speed of light in the glass?",
    options: [
      "$1.5 \\times 10^8\\,\\text{m/s}$",
      "$\\sqrt{3} \\times 10^8\\,\\text{m/s}$",
      "$2.0 \\times 10^8\\,\\text{m/s}$",
      "$\\frac{3}{\\sqrt{2}} \\times 10^8\\,\\text{m/s}$"
    ],
    correctIndex: 1,
    explanation:
      "The angle a wavefront makes with the interface equals the angle of incidence or refraction made by the ray with the normal: $i = 60^\\circ$ and $r = 30^\\circ$. By Huygens' law of refraction, $\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} \\implies \\frac{\\sin 60^\\circ}{\\sin 30^\\circ} = \\sqrt{3} = \\frac{3 \\times 10^8}{v_2} \\implies v_2 = \\sqrt{3} \\times 10^8\\,\\text{m/s}$.",
    difficulty: "Moderate",
    topic: "Huygens' Law of Refraction",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-41",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Plane-polarized light of intensity $I_p$ passes successively through two polaroids $P_1$ and $P_2$. The pass-axes of $P_1$ and $P_2$ make angles of $30^\\circ$ and $60^\\circ$ respectively (measured in the same sense) with the plane of polarization of the incident light. What is the intensity of the light emerging from $P_2$?",
    options: [
      "$\\frac{3}{16}I_p$",
      "$\\frac{3}{8}I_p$",
      "$\\frac{9}{16}I_p$",
      "$\\frac{1}{4}I_p$"
    ],
    correctIndex: 2,
    explanation:
      "After $P_1$, $I_1 = I_p\\cos^2 30^\\circ = \\frac{3}{4}I_p$. The angle between the pass-axes of $P_1$ and $P_2$ is $60^\\circ - 30^\\circ = 30^\\circ$. Thus, after $P_2$, $I_2 = I_1\\cos^2 30^\\circ = \\frac{3}{4}I_p \\times \\frac{3}{4} = \\frac{9}{16}I_p$.",
    difficulty: "Moderate",
    topic: "Successive Polaroids (Malus' Law)",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-42",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a Young's double-slit experiment, the widths of the two slits are in the ratio $1 : 4$. Assuming the light intensity reaching the screen from each slit is proportional to its width, what is the ratio $I_{\\max} : I_{\\min}$ in the interference pattern?",
    options: [
      "$25 : 9$",
      "$9 : 1$",
      "$5 : 3$",
      "$16 : 1$"
    ],
    correctIndex: 1,
    explanation:
      "Since $I \\propto w$, $\\frac{I_1}{I_2} = \\frac{1}{4}$, which gives amplitude ratio $\\frac{a_1}{a_2} = \\frac{1}{2}$. Therefore, $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{a_1 + a_2}{a_2 - a_1}\\right)^2 = \\left(\\frac{1 + 2}{2 - 1}\\right)^2 = 9 : 1$.",
    difficulty: "Moderate",
    topic: "Slit Width & Fringe Contrast",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-43",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a Young's double-slit experiment ($d = 1.0\\,\\text{mm},\\; D = 1.5\\,\\text{m},\\; \\lambda = 500\\,\\text{nm}$), a plane wavefront is incident obliquely on the double-slit plane at a small angle $\\theta_0 = 2.0 \\times 10^{-3}\\,\\text{rad}$. At what distance from the geometric centre of the screen is the central bright fringe (zero net path difference) located?",
    options: [
      "$3.0\\,\\text{mm}$",
      "$1.5\\,\\text{mm}$",
      "$0.75\\,\\text{mm}$",
      "$6.0\\,\\text{mm}$"
    ],
    correctIndex: 0,
    explanation:
      "Oblique incidence introduces an initial path difference $d\\sin\\theta_0 \\approx d\\theta_0$ before the slits. For zero net path difference on the screen, $d\\frac{y}{D} = d\\theta_0 \\implies y = D\\theta_0 = 1.5 \\times 2.0 \\times 10^{-3}\\,\\text{m} = 3.0\\,\\text{mm}$.",
    difficulty: "Tricky",
    topic: "Oblique Incidence in YDSE",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-44",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a Young's double-slit setup, the separation between the two slits is $d = 2.5\\lambda$, where $\\lambda$ is the wavelength of the monochromatic light used. What is the TOTAL number of bright fringes (maxima) that can be observed on a very large (infinite) flat screen?",
    options: [
      "$3$",
      "$7$",
      "$5$",
      "$6$"
    ],
    correctIndex: 2,
    explanation:
      "Constructive interference requires $d\\sin\\theta = n\\lambda \\implies \\sin\\theta = \\frac{n\\lambda}{2.5\\lambda} = \\frac{n}{2.5}$. Since $|\\sin\\theta| < 1$ on a flat screen, $|n| < 2.5$, so the possible integer orders are $n = -2, -1, 0, +1, +2$, giving $5$ bright fringes in total.",
    difficulty: "Tricky",
    topic: "Maximum Number of Fringes in YDSE",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-45",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a Young's double-slit experiment with two identical slits, each slit individually produces intensity $I_0$ on the screen, giving a central maximum intensity of $4I_0$. If one of the slits is partially blocked so that the intensity passing through it drops to $\\frac{I_0}{4}$ (with no added phase shift), what are the new maximum and minimum intensities in the interference pattern?",
    options: [
      "$I_{\\max}' = \\frac{5}{4}I_0,\\; I_{\\min}' = \\frac{3}{4}I_0$",
      "$I_{\\max}' = \\frac{9}{4}I_0,\\; I_{\\min}' = \\frac{1}{4}I_0$",
      "$I_{\\max}' = \\frac{9}{2}I_0,\\; I_{\\min}' = \\frac{1}{2}I_0$",
      "$I_{\\max}' = 2I_0,\\; I_{\\min}' = \\frac{1}{2}I_0$"
    ],
    correctIndex: 1,
    explanation:
      "With $I_1 = I_0$ and $I_2 = \\frac{I_0}{4}$, the amplitudes are $a_1 = \\sqrt{I_0}$ and $a_2 = \\frac{1}{2}\\sqrt{I_0}$. Thus $I_{\\max}' = (a_1 + a_2)^2 = \\left(\\frac{3}{2}\\right)^2 I_0 = \\frac{9}{4}I_0$ and $I_{\\min}' = (a_1 - a_2)^2 = \\left(\\frac{1}{2}\\right)^2 I_0 = \\frac{1}{4}I_0$.",
    difficulty: "Tricky",
    topic: "Partially Blocked Slit in YDSE",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-46",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a Young's double-slit experiment ($\\lambda = 600\\,\\text{nm}$), a plate of thickness $t_1 = 4.0\\,\\mu\\text{m}$ and refractive index $\\mu_1 = 1.5$ is placed in front of the upper slit, while a plate of thickness $t_2 = 2.0\\,\\mu\\text{m}$ and refractive index $\\mu_2 = 1.7$ is placed in front of the lower slit. How does the central bright fringe shift?",
    options: [
      "$1$ fringe downward",
      "$2$ fringes upward",
      "$1$ fringe upward",
      "Remains unshifted at the centre"
    ],
    correctIndex: 2,
    explanation:
      "The added optical paths are $\\Delta_1 = (1.5 - 1)(4.0\\,\\mu\\text{m}) = 2.0\\,\\mu\\text{m}$ (upper) and $\\Delta_2 = (1.7 - 1)(2.0\\,\\mu\\text{m}) = 1.4\\,\\mu\\text{m}$ (lower). The net path difference is $\\Delta_1 - \\Delta_2 = 0.6\\,\\mu\\text{m}$ greater in the upper beam, shifting the central fringe by $\\frac{0.6\\,\\mu\\text{m}}{600\\,\\text{nm}} = 1$ fringe upward (towards the upper slit).",
    difficulty: "Tricky",
    topic: "Two Dielectric Plates in YDSE",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-47",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "White light containing wavelengths from $400\\,\\text{nm}$ to $750\\,\\text{nm}$ is used in a YDSE setup with slit separation $d = 1.5\\,\\text{mm}$ and screen distance $D = 2.5\\,\\text{m}$. Which visible wavelength produces a bright maximum (constructive interference) at a screen position $y = 0.9\\,\\text{mm}$ from the central axis?",
    options: [
      "$450\\,\\text{nm}$",
      "$600\\,\\text{nm}$",
      "$675\\,\\text{nm}$",
      "$540\\,\\text{nm}$"
    ],
    correctIndex: 3,
    explanation:
      "The path difference at $y = 0.9\\,\\text{mm}$ is $\\Delta x = \\frac{yd}{D} = \\frac{0.9 \\times 10^{-3} \\times 1.5 \\times 10^{-3}}{2.5} = 0.54 \\times 10^{-6}\\,\\text{m} = 540\\,\\text{nm}$. For constructive interference, $n\\lambda = 540\\,\\text{nm}$. Only $n = 1$ gives a wavelength in $[400, 750]\\,\\text{nm}$, namely $\\lambda = 540\\,\\text{nm}$.",
    difficulty: "Tricky",
    topic: "White Light Constructive Interference",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-10-48",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a double-slit experiment, each slit has a width $a = 0.2\\,\\text{mm}$ and the centres of the two slits are separated by $d = 0.8\\,\\text{mm}$. Which orders ($n = 1, 2, 3, \\dots$) of interference bright fringes will be MISSING from the pattern because they coincide with single-slit diffraction minima?",
    options: [
      "$4\\text{th},\\; 8\\text{th},\\; 12\\text{th}, \\dots$",
      "$2\\text{nd},\\; 4\\text{th},\\; 6\\text{th}, \\dots$",
      "$3\\text{rd},\\; 6\\text{th},\\; 9\\text{th}, \\dots$",
      "$5\\text{th},\\; 10\\text{th},\\; 15\\text{th}, \\dots$"
    ],
    correctIndex: 0,
    explanation:
      "An interference maximum ($d\\sin\\theta = n\\lambda$) coincides with a diffraction minimum ($a\\sin\\theta = m\\lambda$) when $\\frac{n}{m} = \\frac{d}{a} = \\frac{0.8}{0.2} = 4$, i.e., $n = 4m$. For $m = 1, 2, 3, \\dots$, the $4\\text{th}, 8\\text{th}, 12\\text{th}, \\dots$ interference maxima are missing.",
    difficulty: "Tricky",
    topic: "Missing Orders in Double-Slit Pattern",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-49",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "A light beam is a mixture of unpolarized light of intensity $I_u$ and linearly polarized light of intensity $I_p$. It passes through a polaroid $P_1$ whose pass-axis is parallel to the electric field of the polarized component. If the total intensity transmitted through $P_1$ is $\\frac{3}{4}$ of the total incident intensity ($I_u + I_p$), what is the ratio $I_u : I_p$?",
    options: [
      "$2 : 1$",
      "$1 : 2$",
      "$1 : 1$",
      "$3 : 1$"
    ],
    correctIndex: 2,
    explanation:
      "The polaroid transmits half of the unpolarized component ($\\frac{1}{2}I_u$) and all of the parallel polarized component ($I_p$). Setting $\\frac{1}{2}I_u + I_p = \\frac{3}{4}(I_u + I_p)$ gives $2I_u + 4I_p = 3I_u + 3I_p \\implies I_u = I_p$, so $I_u : I_p = 1 : 1$.",
    difficulty: "Tricky",
    topic: "Mixed Polarized & Unpolarized Beam",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-10-50",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "A glass slab ($\\mu_g = 1.5$) is completely immersed in water ($\\mu_w = \\frac{4}{3}$). What is the Brewster (polarizing) angle $i_B$ for unpolarized light travelling in water and reflecting off the glass surface?",
    options: [
      "$\\tan^{-1}\\left(\\frac{8}{9}\\right)$",
      "$\\sin^{-1}\\left(\\frac{8}{9}\\right)$",
      "$\\tan^{-1}(1.5)$",
      "$\\tan^{-1}\\left(\\frac{9}{8}\\right)$"
    ],
    correctIndex: 3,
    explanation:
      "When light travels from medium 1 (water, $\\mu_w = \\frac{4}{3}$) to medium 2 (glass, $\\mu_g = \\frac{3}{2}$), Brewster's law gives $\\tan i_B = \\frac{\\mu_g}{\\mu_w} = \\frac{3/2}{4/3} = \\frac{9}{8}$. Therefore, $i_B = \\tan^{-1}\\left(\\frac{9}{8}\\right)$.",
    difficulty: "Tricky",
    topic: "Brewster's Law in Immersed Media",
    source: "Self-Made GUJCET 2027"
  }
];
