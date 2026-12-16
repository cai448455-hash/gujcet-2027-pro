import { Question } from '../../types/exam';

export const PHYSICS_PART1: Question[] = [
  // =========================================================================
  // Chapter 1: Electric Charges and Fields (phy-1)
  // =========================================================================
  {
    id: "PHY-01-01",
    subject: "physics",
    chapterId: "phy-1",
    question: "How many electrons must be removed from an isolated neutral metal sphere to give it a positive charge of $+3.2\\,\\mu\\text{C}$?",
    options: [
      "$2 \\times 10^{13}$",
      "$5 \\times 10^{12}$",
      "$2 \\times 10^{19}$",
      "$1.6 \\times 10^{13}$"
    ],
    correctIndex: 0,
    explanation: "By quantization of charge, $q = ne$. Therefore, $n = \\frac{q}{e} = \\frac{3.2 \\times 10^{-6}}{1.6 \\times 10^{-19}} = 2 \\times 10^{13}$ electrons.",
    difficulty: "Easy",
    topic: "Quantization of Charge",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-02",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two point charges $+4\\,\\mu\\text{C}$ and $+9\\,\\mu\\text{C}$ are separated by a distance of $30\\,\\text{cm}$ in air. The magnitude of the electrostatic force between them is ($k = 9 \\times 10^9\\,\\text{N}\\cdot\\text{m}^2\\cdot\\text{C}^{-2}$):",
    options: [
      "$1.2\\,\\text{N}$",
      "$3.6\\,\\text{N}$",
      "$0.36\\,\\text{N}$",
      "$4.8\\,\\text{N}$"
    ],
    correctIndex: 1,
    explanation: "Using Coulomb's law, $F = \\frac{kq_1q_2}{r^2} = \\frac{9 \\times 10^9 \\times (4 \\times 10^{-6})(9 \\times 10^{-6})}{(0.3)^2} = \\frac{324 \\times 10^{-3}}{0.09} = 3.6\\,\\text{N}$.",
    difficulty: "Easy",
    topic: "Coulomb's Law",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-03",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two point charges exert an electrostatic force $F$ on each other when placed at a distance $r$ apart in vacuum. If they are placed in a medium of dielectric constant $K = 4$ at a separation $r/2$, the new force between them is:",
    options: [
      "$F/4$",
      "$4F$",
      "$F$",
      "$F/2$"
    ],
    correctIndex: 2,
    explanation: "In a dielectric medium of constant $K$ at separation $r' = r/2$, $F' = \\frac{1}{K} \\frac{q_1 q_2}{4\\pi\\varepsilon_0 (r/2)^2} = \\frac{4}{K} F = \\frac{4}{4}F = F$.",
    difficulty: "Moderate",
    topic: "Coulomb's Law in Dielectric",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-04",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two point charges $+q$ and $+4q$ are fixed at a distance $d$ apart. Where should a third point charge $Q$ be placed on the line joining them so that it remains in equilibrium?",
    options: [
      "At $d/2$ from $+q$",
      "At $d/3$ from $+4q$",
      "At $2d/3$ from $+q$",
      "At $d/3$ from $+q$"
    ],
    correctIndex: 3,
    explanation: "For equilibrium between like charges, $Q$ must lie between them at distance $x$ from $+q$ such that $\\frac{kqQ}{x^2} = \\frac{k(4q)Q}{(d-x)^2} \\implies d - x = 2x \\implies x = \\frac{d}{3}$ from $+q$.",
    difficulty: "Moderate",
    topic: "Equilibrium of Charges",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-05",
    subject: "physics",
    chapterId: "phy-1",
    question: "Which of the following is the SI unit of electric flux?",
    options: [
      "$\\text{N}\\cdot\\text{m}^2\\cdot\\text{C}^{-1}$",
      "$\\text{N}\\cdot\\text{C}^{-1}\\cdot\\text{m}^{-2}$",
      "$\\text{V}\\cdot\\text{m}^{-1}$",
      "$\\text{J}\\cdot\\text{C}^{-1}$"
    ],
    correctIndex: 0,
    explanation: "Electric flux is $\\Phi_E = \\vec{E}\\cdot\\Delta\\vec{A}$, whose SI unit is $(\\text{N}\\cdot\\text{C}^{-1})\\cdot\\text{m}^2 = \\text{N}\\cdot\\text{m}^2\\cdot\\text{C}^{-1}$ (also equivalent to $\\text{V}\\cdot\\text{m}$).",
    difficulty: "Easy",
    topic: "Electric Flux",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-06",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electric dipole consists of charges $\\pm 2\\,\\mu\\text{C}$ separated by $2\\,\\text{mm}$. Using the short-dipole approximation, the magnitude of the electric field at a distance of $10\\,\\text{cm}$ on its equatorial line is:",
    options: [
      "$7.2 \\times 10^4\\,\\text{N/C}$",
      "$3.6 \\times 10^4\\,\\text{N/C}$",
      "$1.8 \\times 10^4\\,\\text{N/C}$",
      "$3.6 \\times 10^3\\,\\text{N/C}$"
    ],
    correctIndex: 1,
    explanation: "Dipole moment $p = q(2a) = 2 \\times 10^{-6} \\times 2 \\times 10^{-3} = 4 \\times 10^{-9}\\,\\text{C}\\cdot\\text{m}$. Equatorial field $E_{\\text{eq}} = \\frac{kp}{r^3} = \\frac{9 \\times 10^9 \\times 4 \\times 10^{-9}}{(0.1)^3} = 3.6 \\times 10^4\\,\\text{N/C}$.",
    difficulty: "Moderate",
    topic: "Electric Dipole Field",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-07",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electric dipole of dipole moment $p = 4 \\times 10^{-9}\\,\\text{C}\\cdot\\text{m}$ is placed at $30^\\circ$ with a uniform electric field of $5 \\times 10^4\\,\\text{N/C}$. The magnitude of the torque acting on the dipole is:",
    options: [
      "$2 \\times 10^{-4}\\,\\text{N}\\cdot\\text{m}$",
      "$1.73 \\times 10^{-4}\\,\\text{N}\\cdot\\text{m}$",
      "$10^{-4}\\,\\text{N}\\cdot\\text{m}$",
      "$4 \\times 10^{-4}\\,\\text{N}\\cdot\\text{m}$"
    ],
    correctIndex: 2,
    explanation: "Torque $\\tau = pE\\sin\\theta = (4 \\times 10^{-9})(5 \\times 10^4)\\sin 30^\\circ = 2 \\times 10^{-4} \\times 0.5 = 10^{-4}\\,\\text{N}\\cdot\\text{m}$.",
    difficulty: "Moderate",
    topic: "Torque on Electric Dipole",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-08",
    subject: "physics",
    chapterId: "phy-1",
    question: "Which of the following statements is INCORRECT regarding electrostatic field lines?",
    options: [
      "They start from positive charges and end at negative charges.",
      "Two electric field lines never intersect each other.",
      "They are always perpendicular to the surface of a charged conductor in equilibrium.",
      "They form closed loops around stationary charges."
    ],
    correctIndex: 3,
    explanation: "Electrostatic fields are conservative and arise from stationary charges, so electrostatic field lines never form closed loops.",
    difficulty: "Easy",
    topic: "Electric Field Lines",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-09",
    subject: "physics",
    chapterId: "phy-1",
    question: "A point charge $q$ is placed at the centre of a cube of side $L$. The electric flux emerging through any one face of the cube is:",
    options: [
      "$\\frac{q}{6\\varepsilon_0}$",
      "$\\frac{q}{\\varepsilon_0}$",
      "$\\frac{q}{4\\varepsilon_0}$",
      "$\\frac{q}{8\\varepsilon_0}$"
    ],
    correctIndex: 0,
    explanation: "By Gauss's law, total flux through all 6 symmetrical faces is $\\frac{q}{\\varepsilon_0}$. Thus, flux through each face is $\\frac{q}{6\\varepsilon_0}$.",
    difficulty: "Moderate",
    topic: "Gauss's Law",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-10",
    subject: "physics",
    chapterId: "phy-1",
    question: "A point charge $+q$ is placed at one corner of a cube of side $a$. What is the total electric flux passing through the three faces of the cube that do NOT touch this corner?",
    options: [
      "$\\frac{q}{24\\varepsilon_0}$",
      "$\\frac{q}{8\\varepsilon_0}$",
      "$\\frac{q}{6\\varepsilon_0}$",
      "$\\frac{3q}{8\\varepsilon_0}$"
    ],
    correctIndex: 1,
    explanation: "Placing 8 identical cubes around the corner encloses $q$ symmetrically, so total flux through one cube is $\\frac{q}{8\\varepsilon_0}$. For the three faces touching the corner, $\\vec{E}$ is parallel to the faces ($\\Phi = 0$), so all $\\frac{q}{8\\varepsilon_0}$ passes through the remaining three faces.",
    difficulty: "Tricky",
    topic: "Gauss's Law Symmetry",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-11",
    subject: "physics",
    chapterId: "phy-1",
    question: "An infinitely long straight line charge produces an electric field of $9 \\times 10^4\\,\\text{N/C}$ at a perpendicular distance of $2\\,\\text{cm}$. Its linear charge density $\\lambda$ is:",
    options: [
      "$1.0\\,\\mu\\text{C/m}$",
      "$0.2\\,\\mu\\text{C/m}$",
      "$0.1\\,\\mu\\text{C/m}$",
      "$0.05\\,\\mu\\text{C/m}$"
    ],
    correctIndex: 2,
    explanation: "$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2k\\lambda}{r} \\implies \\lambda = \\frac{Er}{2k} = \\frac{9 \\times 10^4 \\times 0.02}{2 \\times 9 \\times 10^9} = 10^{-7}\\,\\text{C/m} = 0.1\\,\\mu\\text{C/m}$.",
    difficulty: "Moderate",
    topic: "Gauss's Law: Line Charge",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-12",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two large, thin parallel plane sheets have uniform surface charge densities $+\\sigma$ and $-\\sigma$. The magnitude of the electric field in the region between the sheets is:",
    options: [
      "Zero",
      "$\\frac{\\sigma}{2\\varepsilon_0}$",
      "$\\frac{2\\sigma}{\\varepsilon_0}$",
      "$\\frac{\\sigma}{\\varepsilon_0}$"
    ],
    correctIndex: 3,
    explanation: "Between the sheets, fields due to both $+\\sigma$ and $-\\sigma$ point from positive to negative sheet and add up: $E = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0}$.",
    difficulty: "Easy",
    topic: "Gauss's Law: Plane Sheet",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-13",
    subject: "physics",
    chapterId: "phy-1",
    question: "A uniformly charged thin spherical shell of radius $10\\,\\text{cm}$ carries a total charge of $3.2 \\times 10^{-7}\\,\\text{C}$. The electric field at a point $5\\,\\text{cm}$ from its centre is:",
    options: [
      "Zero",
      "$1.15 \\times 10^6\\,\\text{N/C}$",
      "$2.88 \\times 10^5\\,\\text{N/C}$",
      "$5.76 \\times 10^5\\,\\text{N/C}$"
    ],
    correctIndex: 0,
    explanation: "At $r = 5\\,\\text{cm} < R = 10\\,\\text{cm}$, a Gaussian spherical surface encloses zero charge ($q_{\\text{enc}} = 0$). By Gauss's law, the electric field inside a uniformly charged spherical shell is zero.",
    difficulty: "Moderate",
    topic: "Gauss's Law: Spherical Shell",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-14",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two identical small conducting spheres carry charges $+6\\,\\mu\\text{C}$ and $-2\\,\\mu\\text{C}$ and attract each other with a force $F$ when separated by distance $d$. They are brought into contact and then separated to the same distance $d$. The new electrostatic force between them is:",
    options: [
      "$F/3$, attractive",
      "$F/3$, repulsive",
      "$F/4$, repulsive",
      "$3F$, attractive"
    ],
    correctIndex: 1,
    explanation: "Initially $F \\propto |(6)(-2)| = 12$ (attractive). On contact, charge redistributes equally: $q' = \\frac{6 - 2}{2} = +2\\,\\mu\\text{C}$ each. Then $F' \\propto (2)(2) = 4$ (repulsive), so $F' = \\frac{4}{12}F = \\frac{F}{3}$, repulsive.",
    difficulty: "Tricky",
    topic: "Charge Sharing & Coulomb's Law",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-01-15",
    subject: "physics",
    chapterId: "phy-1",
    question: "The electric field in a region is given by $\\vec{E} = 5x\\,\\hat{i}\\,\\text{N/C}$ (where $x$ is in metres). What is the net charge enclosed inside a cube of side $2\\,\\text{m}$ placed in the first octant with one corner at the origin and edges parallel to the coordinate axes?",
    options: [
      "$10\\varepsilon_0$",
      "$20\\varepsilon_0$",
      "$40\\varepsilon_0$",
      "$80\\varepsilon_0$"
    ],
    correctIndex: 2,
    explanation: "Flux is zero on the four faces parallel to $\\hat{i}$ and on the face at $x = 0$ ($E = 0$). On the face at $x = 2\\,\\text{m}$, $E = 10\\,\\text{N/C}$ and area $A = 2^2 = 4\\,\\text{m}^2$, so $\\Phi_{\\text{net}} = 10 \\times 4 = 40\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$. By Gauss's law, $q_{\\text{enc}} = \\varepsilon_0\\Phi_{\\text{net}} = 40\\varepsilon_0$.",
    difficulty: "Tricky",
    topic: "Flux in Non-Uniform Field",
    source: "GUJCET 2027 Bank"
  },

  // =========================================================================
  // Chapter 2: Electrostatic Potential and Capacitance (phy-2)
  // =========================================================================
  {
    id: "PHY-02-01",
    subject: "physics",
    chapterId: "phy-2",
    question: "The electrostatic potential at a distance of $9\\,\\text{cm}$ from a point charge of $+4\\,\\mu\\text{C}$ in air is:",
    options: [
      "$4 \\times 10^4\\,\\text{V}$",
      "$3.6 \\times 10^5\\,\\text{V}$",
      "$4 \\times 10^6\\,\\text{V}$",
      "$4 \\times 10^5\\,\\text{V}$"
    ],
    correctIndex: 3,
    explanation: "$V = \\frac{kq}{r} = \\frac{9 \\times 10^9 \\times 4 \\times 10^{-6}}{0.09} = 4 \\times 10^5\\,\\text{V}$.",
    difficulty: "Easy",
    topic: "Potential Due to Point Charge",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-02",
    subject: "physics",
    chapterId: "phy-2",
    question: "The work done in moving a charge of $5\\,\\mu\\text{C}$ between two points on an equipotential surface of potential $100\\,\\text{V}$ is:",
    options: [
      "Zero",
      "$5 \\times 10^{-4}\\,\\text{J}$",
      "$500\\,\\text{J}$",
      "$2 \\times 10^{-7}\\,\\text{J}$"
    ],
    correctIndex: 0,
    explanation: "On an equipotential surface, $\\Delta V = 0$. Hence work done $W = q\\Delta V = 0$.",
    difficulty: "Easy",
    topic: "Equipotential Surfaces",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-03",
    subject: "physics",
    chapterId: "phy-2",
    question: "In a region, the electrostatic potential varies as $V(x, y) = 3x^2 - 4xy$ (in volts, with $x, y$ in metres). The magnitude of the electric field at the point $(1, 1)$ is:",
    options: [
      "$2\\,\\text{V/m}$",
      "$2\\sqrt{5}\\,\\text{V/m}$",
      "$6\\,\\text{V/m}$",
      "$\\sqrt{10}\\,\\text{V/m}$"
    ],
    correctIndex: 1,
    explanation: "$E_x = -\\frac{\\partial V}{\\partial x} = -(6x - 4y) = -2\\,\\text{V/m}$ and $E_y = -\\frac{\\partial V}{\\partial y} = 4x = 4\\,\\text{V/m}$ at $(1, 1)$. Thus $|\\vec{E}| = \\sqrt{(-2)^2 + 4^2} = \\sqrt{20} = 2\\sqrt{5}\\,\\text{V/m}$.",
    difficulty: "Moderate",
    topic: "Relation Between Field and Potential",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-04",
    subject: "physics",
    chapterId: "phy-2",
    question: "Two point charges $+4\\,\\mu\\text{C}$ and $-1\\,\\mu\\text{C}$ are separated by $30\\,\\text{cm}$. At what distance from the $+4\\,\\mu\\text{C}$ charge on the line segment between them is the net electrostatic potential zero?",
    options: [
      "$10\\,\\text{cm}$",
      "$15\\,\\text{cm}$",
      "$24\\,\\text{cm}$",
      "$20\\,\\text{cm}$"
    ],
    correctIndex: 2,
    explanation: "Let $V = 0$ at distance $x$ from $+4\\,\\mu\\text{C}$: $\\frac{k(4)}{x} + \\frac{k(-1)}{30 - x} = 0 \\implies 4(30 - x) = x \\implies 5x = 120 \\implies x = 24\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Potential Due to System of Charges",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-05",
    subject: "physics",
    chapterId: "phy-2",
    question: "What is the electrostatic potential at any point on the equatorial plane of an electric dipole?",
    options: [
      "$\\frac{kp}{r^2}$",
      "$\\frac{2kp}{r^2}$",
      "$-\\frac{kp}{r^2}$",
      "Zero"
    ],
    correctIndex: 3,
    explanation: "Every point on the equatorial plane of a dipole is equidistant from $+q$ and $-q$ (or $\\theta = 90^\\circ$ in $V = \\frac{kp\\cos\\theta}{r^2}$), so the potential is zero.",
    difficulty: "Easy",
    topic: "Potential Due to Dipole",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-06",
    subject: "physics",
    chapterId: "phy-2",
    question: "Three point charges $+q, +q$, and $-q$ are placed at the vertices of an equilateral triangle of side $a$. The total electrostatic potential energy of the system is:",
    options: [
      "$-\\frac{q^2}{4\\pi\\varepsilon_0 a}$",
      "$+\\frac{q^2}{4\\pi\\varepsilon_0 a}$",
      "$-\\frac{3q^2}{4\\pi\\varepsilon_0 a}$",
      "Zero"
    ],
    correctIndex: 0,
    explanation: "$U = \\frac{1}{4\\pi\\varepsilon_0 a}[(+q)(+q) + (+q)(-q) + (+q)(-q)] = -\\frac{q^2}{4\\pi\\varepsilon_0 a}$.",
    difficulty: "Moderate",
    topic: "Potential Energy of Charge System",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-07",
    subject: "physics",
    chapterId: "phy-2",
    question: "An electric dipole of dipole moment $p$ is placed in a uniform electric field $E$ in stable equilibrium. The work done by an external agent in slowly rotating it to the unstable equilibrium position is:",
    options: [
      "$pE$",
      "$2pE$",
      "Zero",
      "$-2pE$"
    ],
    correctIndex: 1,
    explanation: "Stable equilibrium is at $\\theta_1 = 0^\\circ$ and unstable equilibrium is at $\\theta_2 = 180^\\circ$. Work done $W = pE(\\cos 0^\\circ - \\cos 180^\\circ) = pE(1 - (-1)) = 2pE$.",
    difficulty: "Moderate",
    topic: "Dipole Potential Energy",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-08",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate air capacitor has capacitance $12\\,\\text{pF}$. If the distance between the plates is halved and the space between them is filled with a dielectric of dielectric constant $K = 5$, the new capacitance is:",
    options: [
      "$30\\,\\text{pF}$",
      "$60\\,\\text{pF}$",
      "$120\\,\\text{pF}$",
      "$240\\,\\text{pF}$"
    ],
    correctIndex: 2,
    explanation: "$C' = \\frac{K\\varepsilon_0 A}{d/2} = 2K\\left(\\frac{\\varepsilon_0 A}{d}\\right) = 2 \\times 5 \\times 12\\,\\text{pF} = 120\\,\\text{pF}$.",
    difficulty: "Easy",
    topic: "Parallel Plate Capacitor",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-09",
    subject: "physics",
    chapterId: "phy-2",
    question: "Three capacitors of capacitances $2\\,\\mu\\text{F}$, $3\\,\\mu\\text{F}$, and $6\\,\\mu\\text{F}$ are connected in series across a $120\\,\\text{V}$ DC supply. The potential difference across the $2\\,\\mu\\text{F}$ capacitor is:",
    options: [
      "$20\\,\\text{V}$",
      "$40\\,\\text{V}$",
      "$120\\,\\text{V}$",
      "$60\\,\\text{V}$"
    ],
    correctIndex: 3,
    explanation: "$\\frac{1}{C_{\\text{eq}}} = \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = 1 \\implies C_{\\text{eq}} = 1\\,\\mu\\text{F}$. Series charge $Q = C_{\\text{eq}}V = 120\\,\\mu\\text{C}$. Thus $V_1 = \\frac{Q}{C_1} = \\frac{120}{2} = 60\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Combination of Capacitors",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-10",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate capacitor of plate separation $d$ and original air capacitance $C_0$ has a dielectric slab of constant $K = 4$ and thickness $d/2$ inserted parallel to the plates. What is the ratio of the new capacitance $C$ to $C_0$?",
    options: [
      "$8/5$",
      "$5/2$",
      "$5/8$",
      "$4/3$"
    ],
    correctIndex: 0,
    explanation: "Using $C = \\frac{\\varepsilon_0 A}{d - t + t/K}$ with $t = d/2$ and $K = 4$: $\\frac{C}{C_0} = \\frac{d}{d - d/2 + d/8} = \\frac{1}{5/8} = \\frac{8}{5}$.",
    difficulty: "Tricky",
    topic: "Capacitor Partially Filled with Dielectric",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-11",
    subject: "physics",
    chapterId: "phy-2",
    question: "A $4\\,\\mu\\text{F}$ capacitor is charged to a potential difference of $200\\,\\text{V}$. The electrostatic energy stored in the capacitor is:",
    options: [
      "$0.16\\,\\text{J}$",
      "$0.08\\,\\text{J}$",
      "$0.04\\,\\text{J}$",
      "$0.80\\,\\text{J}$"
    ],
    correctIndex: 1,
    explanation: "$U = \\frac{1}{2}CV^2 = \\frac{1}{2}(4 \\times 10^{-6})(200)^2 = 2 \\times 10^{-6} \\times 4 \\times 10^4 = 0.08\\,\\text{J}$.",
    difficulty: "Easy",
    topic: "Energy Stored in Capacitor",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-12",
    subject: "physics",
    chapterId: "phy-2",
    question: "The electric field between the plates of a parallel plate air capacitor is $3 \\times 10^5\\,\\text{V/m}$. Taking $\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{C}^2\\cdot\\text{N}^{-1}\\cdot\\text{m}^{-2}$, the electrostatic energy density in the region between the plates is closest to:",
    options: [
      "$0.20\\,\\text{J/m}^3$",
      "$0.80\\,\\text{J/m}^3$",
      "$0.40\\,\\text{J/m}^3$",
      "$4.00\\,\\text{J/m}^3$"
    ],
    correctIndex: 2,
    explanation: "Energy density $u = \\frac{1}{2}\\varepsilon_0 E^2 = 0.5 \\times 8.85 \\times 10^{-12} \\times (3 \\times 10^5)^2 = 4.5 \\times 8.85 \\times 10^{-2} \\approx 0.398\\,\\text{J/m}^3 \\approx 0.40\\,\\text{J/m}^3$.",
    difficulty: "Moderate",
    topic: "Electrostatic Energy Density",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-13",
    subject: "physics",
    chapterId: "phy-2",
    question: "A $6\\,\\mu\\text{F}$ capacitor is charged to $100\\,\\text{V}$ and disconnected from the battery. It is then connected in parallel to an uncharged $4\\,\\mu\\text{F}$ capacitor. The loss of electrostatic energy in the process is:",
    options: [
      "$30\\,\\text{mJ}$",
      "$18\\,\\text{mJ}$",
      "$6\\,\\text{mJ}$",
      "$12\\,\\text{mJ}$"
    ],
    correctIndex: 3,
    explanation: "Energy lost $\\Delta U = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2 = \\frac{1}{2}\\frac{6 \\times 4}{6 + 4} \\times 10^{-6} \\times (100 - 0)^2 = 1.2 \\times 10^{-2}\\,\\text{J} = 12\\,\\text{mJ}$.",
    difficulty: "Tricky",
    topic: "Energy Loss on Charge Redistribution",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-14",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate air capacitor is charged by a battery and then disconnected. A dielectric slab of constant $K$ is now inserted to completely fill the space between the plates. Which pair of quantities decreases by a factor of $1/K$?",
    options: [
      "Potential difference across the plates and stored electrostatic energy",
      "Charge on the plates and capacitance",
      "Capacitance and potential difference across the plates",
      "Stored electrostatic energy only, while potential difference stays constant"
    ],
    correctIndex: 0,
    explanation: "With the battery disconnected, charge $Q$ remains constant and $C$ becomes $KC_0$. Consequently, $V = Q/C = V_0/K$, electric field $E = V/d = E_0/K$, and $U = Q^2/(2C) = U_0/K$.",
    difficulty: "Tricky",
    topic: "Effect of Dielectric on Capacitor",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-02-15",
    subject: "physics",
    chapterId: "phy-2",
    question: "$64$ identical small spherical drops, each charged to a potential of $5\\,\\text{V}$, coalesce to form a single large spherical drop. The potential of the large drop is:",
    options: [
      "$20\\,\\text{V}$",
      "$80\\,\\text{V}$",
      "$320\\,\\text{V}$",
      "$40\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "Volume conservation gives $R = N^{1/3}r = 64^{1/3}r = 4r$, while total charge $Q = 64q$. Thus $V_{\\text{big}} = \\frac{kQ}{R} = \\frac{64}{4}V_{\\text{small}} = 16 \\times 5 = 80\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Potential of Coalescing Drops",
    source: "GUJCET 2027 Bank"
  },

  // =========================================================================
  // Chapter 3: Current Electricity (phy-3)
  // =========================================================================
  {
    id: "PHY-03-01",
    subject: "physics",
    chapterId: "phy-3",
    question: "A copper wire of cross-sectional area $1\\,\\text{mm}^2$ carries a steady current of $3.2\\,\\text{A}$. If the free electron number density in copper is $8 \\times 10^{28}\\,\\text{m}^{-3}$, the drift speed of the electrons is:",
    options: [
      "$2.5\\,\\text{mm/s}$",
      "$0.50\\,\\text{mm/s}$",
      "$0.25\\,\\text{mm/s}$",
      "$1.25\\,\\text{mm/s}$"
    ],
    correctIndex: 2,
    explanation: "$v_d = \\frac{I}{neA} = \\frac{3.2}{(8 \\times 10^{28})(1.6 \\times 10^{-19})(10^{-6})} = \\frac{3.2}{1.28 \\times 10^4} = 2.5 \\times 10^{-4}\\,\\text{m/s} = 0.25\\,\\text{mm/s}$.",
    difficulty: "Easy",
    topic: "Drift Velocity",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-02",
    subject: "physics",
    chapterId: "phy-3",
    question: "What is the SI unit of mobility $\\mu$ of charge carriers?",
    options: [
      "$\\text{V}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-1}$",
      "$\\text{m}\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$",
      "$\\text{m}^2\\cdot\\text{V}\\cdot\\text{s}^{-1}$",
      "$\\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$"
    ],
    correctIndex: 3,
    explanation: "Mobility is defined as drift velocity per unit electric field: $\\mu = \\frac{v_d}{E}$. Its SI unit is $\\frac{\\text{m/s}}{\\text{V/m}} = \\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$.",
    difficulty: "Easy",
    topic: "Mobility of Charge Carriers",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-03",
    subject: "physics",
    chapterId: "phy-3",
    question: "A metallic wire of resistance $10\\,\\Omega$ is stretched uniformly to double its original length at constant volume. Its new resistance is:",
    options: [
      "$40\\,\\Omega$",
      "$20\\,\\Omega$",
      "$5\\,\\Omega$",
      "$80\\,\\Omega$"
    ],
    correctIndex: 0,
    explanation: "At constant volume, $Al = A'l' \\implies A' = A/2$ when $l' = 2l$. Hence $R' = \\rho\\frac{l'}{A'} = 4\\rho\\frac{l}{A} = 4R = 40\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Resistance and Stretching",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-04",
    subject: "physics",
    chapterId: "phy-3",
    question: "The resistance of a platinum wire at $0^\\circ\\text{C}$ is $5.00\\,\\Omega$ and at $100^\\circ\\text{C}$ is $5.25\\,\\Omega$. At what temperature will its resistance become $6.00\\,\\Omega$?",
    options: [
      "$200^\\circ\\text{C}$",
      "$400^\\circ\\text{C}$",
      "$300^\\circ\\text{C}$",
      "$500^\\circ\\text{C}$"
    ],
    correctIndex: 1,
    explanation: "Using $R_T = R_0(1 + \\alpha T)$, $\\frac{R_T - R_0}{R_{100} - R_0} = \\frac{T}{100} \\implies \\frac{6.00 - 5.00}{5.25 - 5.00} = \\frac{T}{100} \\implies 4 = \\frac{T}{100} \\implies T = 400^\\circ\\text{C}$.",
    difficulty: "Moderate",
    topic: "Temperature Dependence of Resistance",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-05",
    subject: "physics",
    chapterId: "phy-3",
    question: "As temperature increases, the electrical resistivity of a typical metal and an intrinsic semiconductor respectively:",
    options: [
      "Decreases, increases",
      "Both increase",
      "Increases, decreases",
      "Both decrease"
    ],
    correctIndex: 2,
    explanation: "In metals, increased thermal agitation lowers relaxation time $\\tau$, increasing resistivity. In semiconductors, carrier density $n$ increases exponentially with temperature, decreasing resistivity.",
    difficulty: "Easy",
    topic: "Resistivity of Materials",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-06",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two electric bulbs rated $60\\,\\text{W}, 220\\,\\text{V}$ and $100\\,\\text{W}, 220\\,\\text{V}$ are connected in series across a $220\\,\\text{V}$ mains supply. Which bulb consumes more actual power (glows brighter)?",
    options: [
      "$100\\,\\text{W}$ bulb",
      "Both glow equally",
      "Cannot be determined without knowing the current",
      "$60\\,\\text{W}$ bulb"
    ],
    correctIndex: 3,
    explanation: "Since $R = V^2/P_{\\text{rated}}$, the $60\\,\\text{W}$ bulb has higher resistance. In series, both carry the same current $I$, so actual power $P = I^2R$ is greater for the $60\\,\\text{W}$ bulb.",
    difficulty: "Easy",
    topic: "Electrical Power",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-07",
    subject: "physics",
    chapterId: "phy-3",
    question: "A battery of EMF $12\\,\\text{V}$ and internal resistance $0.5\\,\\Omega$ is connected across an external resistor of $5.5\\,\\Omega$. The terminal potential difference of the battery is:",
    options: [
      "$11\\,\\text{V}$",
      "$12\\,\\text{V}$",
      "$10\\,\\text{V}$",
      "$10.5\\,\\text{V}$"
    ],
    correctIndex: 0,
    explanation: "Current $I = \\frac{E}{R + r} = \\frac{12}{5.5 + 0.5} = 2\\,\\text{A}$. Terminal voltage $V = E - Ir = 12 - 2(0.5) = 11\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "EMF and Internal Resistance",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-08",
    subject: "physics",
    chapterId: "phy-3",
    question: "A battery of EMF $6\\,\\text{V}$ and internal resistance $1\\,\\Omega$ is being charged by a $12\\,\\text{V}$ DC charger through an external series resistor of $2\\,\\Omega$. The terminal potential difference across the $6\\,\\text{V}$ battery during charging is:",
    options: [
      "$4\\,\\text{V}$",
      "$8\\,\\text{V}$",
      "$6\\,\\text{V}$",
      "$10\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "Charging current $I = \\frac{12 - 6}{1 + 2} = 2\\,\\text{A}$ enters the positive terminal of the $6\\,\\text{V}$ battery. Hence its terminal voltage is $V = E + Ir = 6 + 2(1) = 8\\,\\text{V}$.",
    difficulty: "Tricky",
    topic: "Charging of a Cell",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-09",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two cells with EMFs $E_1 = 2\\,\\text{V}, r_1 = 1\\,\\Omega$ and $E_2 = 4\\,\\text{V}, r_2 = 2\\,\\Omega$ are connected in parallel with like polarities joined together. The equivalent EMF of the combination is:",
    options: [
      "$3\\,\\text{V}$",
      "$2.5\\,\\text{V}$",
      "$\\frac{8}{3}\\,\\text{V}$",
      "$\\frac{10}{3}\\,\\text{V}$"
    ],
    correctIndex: 2,
    explanation: "$E_{\\text{eq}} = \\frac{E_1 r_2 + E_2 r_1}{r_1 + r_2} = \\frac{2(2) + 4(1)}{1 + 2} = \\frac{8}{3}\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Cells in Parallel",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-10",
    subject: "physics",
    chapterId: "phy-3",
    question: "A cell of EMF $E$ and internal resistance $r$ delivers maximum electrical power to an external load resistor $R$ when:",
    options: [
      "$R = 2r$",
      "$R = r/2$",
      "$R \\to \\infty$",
      "$R = r$"
    ],
    correctIndex: 3,
    explanation: "Power in external resistor is $P = \\frac{E^2 R}{(R + r)^2}$. Differentiating with respect to $R$ and setting $\\frac{dP}{dR} = 0$ gives maximum power at $R = r$.",
    difficulty: "Moderate",
    topic: "Maximum Power Transfer",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-11",
    subject: "physics",
    chapterId: "phy-3",
    question: "Kirchhoff's junction rule and loop rule are based on the laws of conservation of:",
    options: [
      "Charge and energy respectively",
      "Energy and charge respectively",
      "Momentum and charge respectively",
      "Mass and energy respectively"
    ],
    correctIndex: 0,
    explanation: "The junction rule ($\\sum I = 0$) expresses conservation of electric charge, while the loop rule ($\\sum \\Delta V = 0$) expresses conservation of energy.",
    difficulty: "Easy",
    topic: "Kirchhoff's Rules",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-12",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a single closed circuit loop, an ideal $10\\,\\text{V}$ cell and an ideal $4\\,\\text{V}$ cell are connected in opposition in series with a $2\\,\\Omega$ and a $4\\,\\Omega$ resistor. The magnitude of current in the loop is:",
    options: [
      "$2.33\\,\\text{A}$",
      "$1.0\\,\\text{A}$",
      "$1.5\\,\\text{A}$",
      "$3.0\\,\\text{A}$"
    ],
    correctIndex: 1,
    explanation: "By Kirchhoff's loop rule, $10 - 4 - I(2 + 4) = 0 \\implies 6I = 6 \\implies I = 1.0\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Kirchhoff's Loop Law",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-13",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a Wheatstone bridge $ABCD$, the arms $AB, BC, AD$, and $DC$ have resistances $10\\,\\Omega, 20\\,\\Omega, 15\\,\\Omega$, and $X$ respectively. For zero deflection in the galvanometer connected between $B$ and $D$, the value of $X$ is:",
    options: [
      "$7.5\\,\\Omega$",
      "$25\\,\\Omega$",
      "$30\\,\\Omega$",
      "$45\\,\\Omega$"
    ],
    correctIndex: 2,
    explanation: "For a balanced Wheatstone bridge, $\\frac{R_{AB}}{R_{BC}} = \\frac{R_{AD}}{R_{DC}} \\implies \\frac{10}{20} = \\frac{15}{X} \\implies X = 30\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Wheatstone Bridge",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-14",
    subject: "physics",
    chapterId: "phy-3",
    question: "Twelve identical resistors, each of resistance $12\\,\\Omega$, are joined to form the twelve edges of a cube. The equivalent resistance between two diagonally opposite corners of the cube is:",
    options: [
      "$6\\,\\Omega$",
      "$12\\,\\Omega$",
      "$14\\,\\Omega$",
      "$10\\,\\Omega$"
    ],
    correctIndex: 3,
    explanation: "By symmetry, current splits into $3$ equal branches at the entry corner, then $6$, then $3$ at exit: $R_{\\text{eq}} = \\frac{R}{3} + \\frac{R}{6} + \\frac{R}{3} = \\frac{5}{6}R = \\frac{5}{6} \\times 12 = 10\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Symmetric Resistor Network",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-03-15",
    subject: "physics",
    chapterId: "phy-3",
    question: "Ten identical cells, each of EMF $2\\,\\text{V}$ and internal resistance $0.5\\,\\Omega$, are connected in series, but $2$ of them are accidentally connected with reversed polarity. If the battery is connected to a $7\\,\\Omega$ external resistor, the circuit current is:",
    options: [
      "$1.0\\,\\text{A}$",
      "$1.33\\,\\text{A}$",
      "$1.67\\,\\text{A}$",
      "$0.67\\,\\text{A}$"
    ],
    correctIndex: 0,
    explanation: "The $2$ reversed cells oppose $2$ forward cells, leaving $10 - 2(2) = 6$ effective cells: $E_{\\text{net}} = 6 \\times 2 = 12\\,\\text{V}$. Total resistance $= 10(0.5) + 7 = 12\\,\\Omega$. Thus $I = 12/12 = 1.0\\,\\text{A}$.",
    difficulty: "Tricky",
    topic: "Cells in Series with Reversed Polarity",
    source: "GUJCET 2027 Bank"
  },

  // =========================================================================
  // Chapter 4: Moving Charges and Magnetism (phy-4)
  // =========================================================================
  {
    id: "PHY-04-01",
    subject: "physics",
    chapterId: "phy-4",
    question: "A proton moves with velocity $\\vec{v} = (3\\hat{i} + 4\\hat{j}) \\times 10^5\\,\\text{m/s}$ in a uniform magnetic field $\\vec{B} = 0.5\\hat{k}\\,\\text{T}$. Taking $q = 1.6 \\times 10^{-19}\\,\\text{C}$, the magnitude of the magnetic force on the proton is:",
    options: [
      "$2.4 \\times 10^{-14}\\,\\text{N}$",
      "$4.0 \\times 10^{-14}\\,\\text{N}$",
      "$3.2 \\times 10^{-14}\\,\\text{N}$",
      "$8.0 \\times 10^{-14}\\,\\text{N}$"
    ],
    correctIndex: 1,
    explanation: "Since $\\vec{v}$ lies in the $xy$-plane and $\\vec{B}$ is along $\\hat{k}$, $\\vec{v} \\perp \\vec{B}$ with $v = \\sqrt{3^2 + 4^2} \\times 10^5 = 5 \\times 10^5\\,\\text{m/s}$. Thus $F = qvB = 1.6 \\times 10^{-19} \\times 5 \\times 10^5 \\times 0.5 = 4.0 \\times 10^{-14}\\,\\text{N}$.",
    difficulty: "Easy",
    topic: "Lorentz Magnetic Force",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-02",
    subject: "physics",
    chapterId: "phy-4",
    question: "A charged particle enters a uniform magnetic field perpendicular to the field lines and executes uniform circular motion. Which physical quantity of the particle changes continuously during this motion?",
    options: [
      "Kinetic energy",
      "Speed",
      "Momentum",
      "Radius of the circular path"
    ],
    correctIndex: 2,
    explanation: "The magnetic force is always perpendicular to velocity, so it does zero work; speed and kinetic energy remain constant, while the direction of velocity (and hence momentum) changes continuously.",
    difficulty: "Easy",
    topic: "Motion in Magnetic Field",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-03",
    subject: "physics",
    chapterId: "phy-4",
    question: "A charged particle enters a uniform magnetic field at an angle of $60^\\circ$ with the field lines and follows a helical path of radius $R$ and pitch $p$. What is the ratio $p/R$?",
    options: [
      "$\\frac{\\pi}{\\sqrt{3}}$",
      "$2\\pi\\sqrt{3}$",
      "$\\frac{\\sqrt{3}\\pi}{2}$",
      "$\\frac{2\\pi}{\\sqrt{3}}$"
    ],
    correctIndex: 3,
    explanation: "$R = \\frac{mv\\sin\\theta}{qB}$ and $p = (v\\cos\\theta)T = \\frac{2\\pi m v\\cos\\theta}{qB}$. Thus $\\frac{p}{R} = 2\\pi\\cot\\theta = 2\\pi\\cot 60^\\circ = \\frac{2\\pi}{\\sqrt{3}}$.",
    difficulty: "Moderate",
    topic: "Helical Motion in Magnetic Field",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-04",
    subject: "physics",
    chapterId: "phy-4",
    question: "A beam of electrons passes undeflected through mutually perpendicular uniform electric and magnetic fields of magnitudes $E = 6 \\times 10^4\\,\\text{V/m}$ and $B = 0.03\\,\\text{T}$. The speed of the electrons is:",
    options: [
      "$2 \\times 10^6\\,\\text{m/s}$",
      "$1.8 \\times 10^3\\,\\text{m/s}$",
      "$5 \\times 10^{-7}\\,\\text{m/s}$",
      "$2 \\times 10^5\\,\\text{m/s}$"
    ],
    correctIndex: 0,
    explanation: "For zero deflection in a velocity selector, $qE = qvB \\implies v = \\frac{E}{B} = \\frac{6 \\times 10^4}{0.03} = 2 \\times 10^6\\,\\text{m/s}$.",
    difficulty: "Moderate",
    topic: "Velocity Selector",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-05",
    subject: "physics",
    chapterId: "phy-4",
    question: "A circular coil of $50$ turns and radius $10\\,\\text{cm}$ carries a current of $2\\,\\text{A}$. Taking $\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$, the magnetic field at the centre of the coil is:",
    options: [
      "$3.14 \\times 10^{-4}\\,\\text{T}$",
      "$6.28 \\times 10^{-4}\\,\\text{T}$",
      "$1.26 \\times 10^{-3}\\,\\text{T}$",
      "$6.28 \\times 10^{-5}\\,\\text{T}$"
    ],
    correctIndex: 1,
    explanation: "$B = \\frac{\\mu_0 N I}{2R} = \\frac{4\\pi \\times 10^{-7} \\times 50 \\times 2}{2 \\times 0.1} = 2\\pi \\times 10^{-4} \\approx 6.28 \\times 10^{-4}\\,\\text{T}$.",
    difficulty: "Easy",
    topic: "Biot-Savart Law: Circular Coil",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-06",
    subject: "physics",
    chapterId: "phy-4",
    question: "For a circular current-carrying loop of radius $R$, at what distance $x$ along its axis from the centre does the magnetic field drop to $\\frac{1}{8}$ of its value at the centre?",
    options: [
      "$R$",
      "$2R$",
      "$\\sqrt{3}R$",
      "$R/\\sqrt{3}$"
    ],
    correctIndex: 2,
    explanation: "$\\frac{B_{\\text{axis}}}{B_{\\text{centre}}} = \\frac{R^3}{(R^2 + x^2)^{3/2}} = \\frac{1}{8} \\implies \\frac{R}{\\sqrt{R^2 + x^2}} = \\frac{1}{2} \\implies R^2 + x^2 = 4R^2 \\implies x = \\sqrt{3}R$.",
    difficulty: "Moderate",
    topic: "Magnetic Field on Axis of Loop",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-07",
    subject: "physics",
    chapterId: "phy-4",
    question: "A wire of length $L$ carrying current $I$ is bent into a single-turn circular loop, producing magnetic field $B_1$ at its centre. If the same wire is rewound into a $3$-turn circular coil carrying the same current $I$, the new magnetic field $B_2$ at the centre satisfies $B_2/B_1 =$",
    options: [
      "$3$",
      "$1/3$",
      "$1/9$",
      "$9$"
    ],
    correctIndex: 3,
    explanation: "Since $L = 2\\pi N R$, $R \\propto 1/N$. Because $B = \\frac{\\mu_0 N I}{2R}$, we get $B \\propto N^2$. Therefore, $B_2/B_1 = 3^2 = 9$.",
    difficulty: "Tricky",
    topic: "Circular Coil Magnetic Field",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-08",
    subject: "physics",
    chapterId: "phy-4",
    question: "A long straight wire carries a steady current of $20\\,\\text{A}$. The magnitude of the magnetic field at a perpendicular distance of $4\\,\\text{cm}$ from the wire is:",
    options: [
      "$10^{-4}\\,\\text{T}$",
      "$2 \\times 10^{-4}\\,\\text{T}$",
      "$4 \\times 10^{-4}\\,\\text{T}$",
      "$5 \\times 10^{-5}\\,\\text{T}$"
    ],
    correctIndex: 0,
    explanation: "By Ampere's circuital law, $B = \\frac{\\mu_0 I}{2\\pi r} = \\frac{2 \\times 10^{-7} \\times 20}{0.04} = 10^{-4}\\,\\text{T}$.",
    difficulty: "Easy",
    topic: "Ampere's Circuital Law",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-09",
    subject: "physics",
    chapterId: "phy-4",
    question: "A long solenoid of length $0.5\\,\\text{m}$ has $500$ turns and carries a current of $4\\,\\text{A}$. The magnetic field inside the solenoid near its centre is:",
    options: [
      "$2.51 \\times 10^{-3}\\,\\text{T}$",
      "$5.03 \\times 10^{-3}\\,\\text{T}$",
      "$1.26 \\times 10^{-3}\\,\\text{T}$",
      "$5.03 \\times 10^{-4}\\,\\text{T}$"
    ],
    correctIndex: 1,
    explanation: "Turns per unit length $n = \\frac{500}{0.5} = 1000\\,\\text{m}^{-1}$. Inside the solenoid, $B = \\mu_0 n I = 4\\pi \\times 10^{-7} \\times 1000 \\times 4 = 16\\pi \\times 10^{-4} \\approx 5.03 \\times 10^{-3}\\,\\text{T}$.",
    difficulty: "Moderate",
    topic: "Magnetic Field of Solenoid",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-10",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two long parallel wires separated by $10\\,\\text{cm}$ carry currents of $5\\,\\text{A}$ and $10\\,\\text{A}$ in opposite directions. The magnetic force per unit length between them is:",
    options: [
      "$10^{-4}\\,\\text{N/m}$, attractive",
      "$2 \\times 10^{-4}\\,\\text{N/m}$, repulsive",
      "$10^{-4}\\,\\text{N/m}$, repulsive",
      "$5 \\times 10^{-5}\\,\\text{N/m}$, attractive"
    ],
    correctIndex: 2,
    explanation: "Force per unit length $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{2 \\times 10^{-7} \\times 5 \\times 10}{0.1} = 10^{-4}\\,\\text{N/m}$. Opposite currents repel each other.",
    difficulty: "Moderate",
    topic: "Force Between Parallel Currents",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-11",
    subject: "physics",
    chapterId: "phy-4",
    question: "A rectangular coil of area $0.04\\,\\text{m}^2$ having $25$ turns carries a current of $2\\,\\text{A}$ in a uniform magnetic field of $0.5\\,\\text{T}$. The maximum torque that can act on the coil is:",
    options: [
      "$0.50\\,\\text{N}\\cdot\\text{m}$",
      "$2.00\\,\\text{N}\\cdot\\text{m}$",
      "$0.25\\,\\text{N}\\cdot\\text{m}$",
      "$1.00\\,\\text{N}\\cdot\\text{m}$"
    ],
    correctIndex: 3,
    explanation: "$\\tau_{\\max} = NIAB = 25 \\times 2 \\times 0.04 \\times 0.5 = 1.00\\,\\text{N}\\cdot\\text{m}$.",
    difficulty: "Easy",
    topic: "Torque on Current Loop",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-12",
    subject: "physics",
    chapterId: "phy-4",
    question: "An electron of charge magnitude $e$ revolves in a circular orbit of radius $r$ with uniform speed $v$. Its orbital magnetic dipole moment is:",
    options: [
      "$\\frac{evr}{2}$",
      "$evr$",
      "$\\frac{ev}{2r}$",
      "$\\frac{evr^2}{2}$"
    ],
    correctIndex: 0,
    explanation: "Equivalent current $I = \\frac{e}{T} = \\frac{ev}{2\\pi r}$ and loop area $A = \\pi r^2$. Thus $\\mu = IA = \\frac{ev}{2\\pi r}(\\pi r^2) = \\frac{evr}{2}$.",
    difficulty: "Moderate",
    topic: "Magnetic Dipole Moment of Revolving Electron",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-13",
    subject: "physics",
    chapterId: "phy-4",
    question: "A galvanometer of coil resistance $45\\,\\Omega$ gives full-scale deflection for a current of $1\\,\\text{mA}$. What shunt resistance is required to convert it into an ammeter of range $0$ to $10\\,\\text{mA}$?",
    options: [
      "$4.5\\,\\Omega$",
      "$5.0\\,\\Omega$",
      "$405\\,\\Omega$",
      "$9.0\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "$S = \\frac{I_g G}{I - I_g} = \\frac{1 \\times 45}{10 - 1} = \\frac{45}{9} = 5.0\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Galvanometer to Ammeter",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-14",
    subject: "physics",
    chapterId: "phy-4",
    question: "A galvanometer of resistance $50\\,\\Omega$ shows full-scale deflection for $2\\,\\text{mA}$. To convert it into a voltmeter of range $0$ to $10\\,\\text{V}$, the required multiplier resistance and the net resistance of the voltmeter are respectively:",
    options: [
      "$5000\\,\\Omega$ in series; net $5050\\,\\Omega$",
      "$4950\\,\\Omega$ in parallel; net $5000\\,\\Omega$",
      "$4950\\,\\Omega$ in series; net $5000\\,\\Omega$",
      "$5050\\,\\Omega$ in series; net $5100\\,\\Omega$"
    ],
    correctIndex: 2,
    explanation: "Series resistance $R = \\frac{V}{I_g} - G = \\frac{10}{2 \\times 10^{-3}} - 50 = 5000 - 50 = 4950\\,\\Omega$. Total voltmeter resistance $= R + G = 5000\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Galvanometer to Voltmeter",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-04-15",
    subject: "physics",
    chapterId: "phy-4",
    question: "A wire bent in the shape of a semicircle of radius $R$ carries a steady current $I$ in the $xy$-plane. A uniform magnetic field $\\vec{B} = B_0\\hat{k}$ acts perpendicular to the plane. The magnitude of the net magnetic force acting on the semicircular wire is:",
    options: [
      "$\\pi I R B_0$",
      "Zero",
      "$\\frac{\\pi}{2} I R B_0$",
      "$2 I R B_0$"
    ],
    correctIndex: 3,
    explanation: "In a uniform magnetic field, the net force on any curved current-carrying conductor equals the force on a straight wire joining its endpoints: $L_{\\text{eff}} = 2R$, so $F = I(2R)B_0 = 2IRB_0$.",
    difficulty: "Tricky",
    topic: "Magnetic Force on Curved Conductor",
    source: "GUJCET 2027 Bank"
  },

  // =========================================================================
  // Chapter 5: Magnetism and Matter (phy-5)
  // =========================================================================
  {
    id: "PHY-05-01",
    subject: "physics",
    chapterId: "phy-5",
    question: "A bar magnet of magnetic dipole moment $M$ is cut into two equal halves along its length (parallel to its magnetic axis). The magnetic moment of each half is:",
    options: [
      "$M/2$",
      "$M$",
      "$M/4$",
      "$2M$"
    ],
    correctIndex: 0,
    explanation: "Cutting along the length halves the cross-sectional area and pole strength ($m' = m/2$) while keeping magnetic length $2l$ unchanged. Hence $M' = (m/2)(2l) = M/2$.",
    difficulty: "Easy",
    topic: "Bar Magnet Dipole Moment",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-02",
    subject: "physics",
    chapterId: "phy-5",
    question: "A thin magnetized steel wire of length $L$ and magnetic dipole moment $M$ is bent into a semicircular arc. Its new magnetic dipole moment is:",
    options: [
      "$\\frac{M}{\\pi}$",
      "$\\frac{2M}{\\pi}$",
      "$\\frac{\\pi M}{2}$",
      "$M$"
    ],
    correctIndex: 1,
    explanation: "Pole strength $m = M/L$. For a semicircle of length $L = \\pi R$, the straight separation between poles is $2R = \\frac{2L}{\\pi}$. Thus $M' = m(2R) = \\frac{2M}{\\pi}$.",
    difficulty: "Moderate",
    topic: "Magnetic Dipole Moment",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-03",
    subject: "physics",
    chapterId: "phy-5",
    question: "A short bar magnet of magnetic moment $0.4\\,\\text{J/T}$ is placed in a uniform magnetic field of $0.16\\,\\text{T}$. The potential energy of the magnet in its most stable equilibrium orientation is:",
    options: [
      "$+0.064\\,\\text{J}$",
      "Zero",
      "$-0.064\\,\\text{J}$",
      "$-0.128\\,\\text{J}$"
    ],
    correctIndex: 2,
    explanation: "In stable equilibrium, $\\theta = 0^\\circ$, so $U = -MB\\cos 0^\\circ = -(0.4)(0.16) = -0.064\\,\\text{J}$.",
    difficulty: "Easy",
    topic: "Bar Magnet in Uniform Field",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-04",
    subject: "physics",
    chapterId: "phy-5",
    question: "A magnetic needle of magnetic moment $0.5\\,\\text{A}\\cdot\\text{m}^2$ lies parallel to a uniform magnetic field of $0.2\\,\\text{T}$. The work required to rotate it by $60^\\circ$ from the field direction is:",
    options: [
      "$0.100\\,\\text{J}$",
      "$0.087\\,\\text{J}$",
      "$0.025\\,\\text{J}$",
      "$0.050\\,\\text{J}$"
    ],
    correctIndex: 3,
    explanation: "$W = MB(\\cos 0^\\circ - \\cos 60^\\circ) = (0.5)(0.2)(1 - 0.5) = 0.050\\,\\text{J}$.",
    difficulty: "Moderate",
    topic: "Work Done Rotating Magnetic Dipole",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-05",
    subject: "physics",
    chapterId: "phy-5",
    question: "At equal large distances $r$ from the centre of a short bar magnet, the ratio of the magnitude of the magnetic field on its axial line to that on its equatorial line is:",
    options: [
      "$2:1$",
      "$1:2$",
      "$4:1$",
      "$1:1$"
    ],
    correctIndex: 0,
    explanation: "$B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi}\\frac{2M}{r^3}$ and $B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi}\\frac{M}{r^3}$, giving $B_{\\text{axial}} : B_{\\text{eq}} = 2 : 1$.",
    difficulty: "Moderate",
    topic: "Bar Magnet Field",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-06",
    subject: "physics",
    chapterId: "phy-5",
    question: "Gauss's law for magnetism, $\\oint \\vec{B}\\cdot d\\vec{A} = 0$, physically implies that:",
    options: [
      "Magnetic field lines start on north poles and terminate on south poles",
      "Isolated magnetic monopoles do not exist",
      "Magnetic field is always zero inside a closed surface",
      "A bar magnet cannot exert torque in a uniform field"
    ],
    correctIndex: 1,
    explanation: "The net magnetic flux through any closed surface is always zero because magnetic field lines form continuous closed loops and isolated magnetic monopoles do not exist.",
    difficulty: "Easy",
    topic: "Gauss's Law in Magnetism",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-07",
    subject: "physics",
    chapterId: "phy-5",
    question: "Which pair of magnetic quantities has the same SI unit ($\\text{A}\\cdot\\text{m}^{-1}$)?",
    options: [
      "Magnetic flux and magnetic field",
      "Magnetic dipole moment and magnetic intensity",
      "Magnetization ($M$) and magnetic intensity ($H$)",
      "Magnetic susceptibility and relative permeability"
    ],
    correctIndex: 2,
    explanation: "Both magnetization $M$ (dipole moment per unit volume, $\\text{A}\\cdot\\text{m}^2/\\text{m}^3$) and magnetic intensity $H$ ($nI$) have the SI unit $\\text{A}\\cdot\\text{m}^{-1}$.",
    difficulty: "Easy",
    topic: "Magnetization and Magnetic Intensity",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-08",
    subject: "physics",
    chapterId: "phy-5",
    question: "A ferromagnetic core material has a relative permeability $\\mu_r = 401$. Its magnetic susceptibility $\\chi$ is:",
    options: [
      "$402$",
      "$401$",
      "$399$",
      "$400$"
    ],
    correctIndex: 3,
    explanation: "Using the relation $\\mu_r = 1 + \\chi$, we obtain $\\chi = \\mu_r - 1 = 401 - 1 = 400$.",
    difficulty: "Moderate",
    topic: "Susceptibility and Permeability",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-09",
    subject: "physics",
    chapterId: "phy-5",
    question: "A long solenoid has $1000$ turns per metre and carries a current of $2\\,\\text{A}$. Its core is filled with a material of relative permeability $\\mu_r = 500$. The magnetization $M$ of the core is:",
    options: [
      "$9.98 \\times 10^5\\,\\text{A/m}$",
      "$1.00 \\times 10^6\\,\\text{A/m}$",
      "$2.00 \\times 10^3\\,\\text{A/m}$",
      "$4.99 \\times 10^5\\,\\text{A/m}$"
    ],
    correctIndex: 0,
    explanation: "$H = nI = 1000 \\times 2 = 2000\\,\\text{A/m}$ and $\\chi = \\mu_r - 1 = 499$. Thus $M = \\chi H = 499 \\times 2000 = 9.98 \\times 10^5\\,\\text{A/m}$.",
    difficulty: "Moderate",
    topic: "Magnetization inside Solenoid",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-10",
    subject: "physics",
    chapterId: "phy-5",
    question: "Which statement is true for a typical diamagnetic substance?",
    options: [
      "Susceptibility $\\chi$ is large and positive",
      "Susceptibility $\\chi$ is small, negative, and practically independent of temperature",
      "Relative permeability $\\mu_r > 1$ and $\\chi \\propto 1/T$",
      "It tends to move from weaker to stronger regions of a magnetic field"
    ],
    correctIndex: 1,
    explanation: "Diamagnetic materials have small negative susceptibility ($-1 < \\chi < 0$) that is practically temperature-independent, and $0 \\le \\mu_r < 1$.",
    difficulty: "Easy",
    topic: "Diamagnetic Materials",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-11",
    subject: "physics",
    chapterId: "phy-5",
    question: "When a small specimen of a paramagnetic substance is placed in a non-uniform magnetic field, it tends to move:",
    options: [
      "From stronger to weaker regions of the field",
      "Perpendicular to the field gradient",
      "From weaker to stronger regions of the field",
      "Nowhere, as net force is always zero"
    ],
    correctIndex: 2,
    explanation: "Paramagnetic materials have positive susceptibility ($\\chi > 0$), so they are weakly attracted toward regions of stronger magnetic field.",
    difficulty: "Moderate",
    topic: "Paramagnetic Materials",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-12",
    subject: "physics",
    chapterId: "phy-5",
    question: "According to Curie's law, the magnetic susceptibility of a paramagnetic material at $300\\,\\text{K}$ is $1.2 \\times 10^{-5}$. At what temperature will its susceptibility become $1.8 \\times 10^{-5}$?",
    options: [
      "$450\\,\\text{K}$",
      "$150\\,\\text{K}$",
      "$250\\,\\text{K}$",
      "$200\\,\\text{K}$"
    ],
    correctIndex: 3,
    explanation: "By Curie's law, $\\chi \\propto \\frac{1}{T}$, so $\\chi_1 T_1 = \\chi_2 T_2 \\implies T_2 = \\frac{1.2 \\times 10^{-5}}{1.8 \\times 10^{-5}} \\times 300 = 200\\,\\text{K}$.",
    difficulty: "Moderate",
    topic: "Curie's Law",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-13",
    subject: "physics",
    chapterId: "phy-5",
    question: "A superconductor exhibits perfect diamagnetism (Meissner effect), expelling all magnetic flux from its interior ($B = 0$). For a superconductor, the susceptibility $\\chi$ and relative permeability $\\mu_r$ are respectively:",
    options: [
      "$\\chi = -1,\\; \\mu_r = 0$",
      "$\\chi = 0,\\; \\mu_r = 1$",
      "$\\chi = +1,\\; \\mu_r = 2$",
      "$\\chi = -1,\\; \\mu_r = 1$"
    ],
    correctIndex: 0,
    explanation: "Since $B = \\mu_0 \\mu_r H = 0$ inside a superconductor, $\\mu_r = 0$. Using $\\mu_r = 1 + \\chi$, we get $\\chi = -1$.",
    difficulty: "Tricky",
    topic: "Perfect Diamagnetism",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-14",
    subject: "physics",
    chapterId: "phy-5",
    question: "A bar magnet of magnetic moment $M$ and moment of inertia $I$ performs small angular oscillations with time period $T$ in a uniform magnetic field $B$. If the field is increased to $4B$ and a magnet of magnetic moment $M$ and moment of inertia $I/4$ is used, the new time period is:",
    options: [
      "$T/2$",
      "$T/4$",
      "$4T$",
      "$T$"
    ],
    correctIndex: 1,
    explanation: "Time period $T = 2\\pi\\sqrt{\\frac{I}{MB}}$. With $I' = I/4$ and $B' = 4B$, $T' = 2\\pi\\sqrt{\\frac{I/4}{M(4B)}} = \\frac{1}{4}T$.",
    difficulty: "Tricky",
    topic: "Oscillation of Bar Magnet",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-05-15",
    subject: "physics",
    chapterId: "phy-5",
    question: "Which combination of magnetic properties makes soft iron suitable for the cores of electromagnets and transformers?",
    options: [
      "Low permeability and high retentivity",
      "High coercivity and high retentivity",
      "High permeability and low retentivity",
      "Low permeability and low coercivity"
    ],
    correctIndex: 2,
    explanation: "Core materials for electromagnets and transformers require high permeability (strong magnetization for small $H$) and low retentivity/coercivity (easy demagnetization and low hysteresis loss).",
    difficulty: "Tricky",
    topic: "Ferromagnetic Materials",
    source: "GUJCET 2027 Bank"
  },

  // =========================================================================
  // Chapter 6: Electromagnetic Induction (phy-6)
  // =========================================================================
  {
    id: "PHY-06-01",
    subject: "physics",
    chapterId: "phy-6",
    question: "A circular coil of area $0.05\\,\\text{m}^2$ is placed in a uniform magnetic field of $0.4\\,\\text{T}$ such that the plane of the coil makes an angle of $30^\\circ$ with the magnetic field. The magnetic flux linked with the coil is:",
    options: [
      "$20\\,\\text{mWb}$",
      "$17.3\\,\\text{mWb}$",
      "$5\\,\\text{mWb}$",
      "$10\\,\\text{mWb}$"
    ],
    correctIndex: 3,
    explanation: "The angle between the area normal and $\\vec{B}$ is $\\theta = 90^\\circ - 30^\\circ = 60^\\circ$. Thus $\\Phi_B = BA\\cos 60^\\circ = 0.4 \\times 0.05 \\times 0.5 = 0.01\\,\\text{Wb} = 10\\,\\text{mWb}$.",
    difficulty: "Easy",
    topic: "Magnetic Flux",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-02",
    subject: "physics",
    chapterId: "phy-6",
    question: "The magnetic flux linked with a $100$-turn coil decreases uniformly from $0.05\\,\\text{Wb}$ to $0.01\\,\\text{Wb}$ in $0.02\\,\\text{s}$. The magnitude of the induced EMF in the coil is:",
    options: [
      "$200\\,\\text{V}$",
      "$2\\,\\text{V}$",
      "$100\\,\\text{V}$",
      "$400\\,\\text{V}$"
    ],
    correctIndex: 0,
    explanation: "By Faraday's law, $|\\varepsilon| = N\\frac{|\\Delta\\Phi|}{\\Delta t} = 100 \\times \\frac{0.05 - 0.01}{0.02} = 100 \\times 2 = 200\\,\\text{V}$.",
    difficulty: "Easy",
    topic: "Faraday's Law",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-03",
    subject: "physics",
    chapterId: "phy-6",
    question: "The magnetic flux linked with a closed coil of resistance $10\\,\\Omega$ varies with time as $\\Phi(t) = 5t^2 - 4t + 1$ (in $\\text{Wb}$, with $t$ in seconds). The magnitude of the induced current at $t = 2\\,\\text{s}$ is:",
    options: [
      "$2.0\\,\\text{A}$",
      "$1.6\\,\\text{A}$",
      "$1.3\\,\\text{A}$",
      "$16\\,\\text{A}$"
    ],
    correctIndex: 1,
    explanation: "$|\\varepsilon| = \\left|\\frac{d\\Phi}{dt}\\right| = |10t - 4|$. At $t = 2\\,\\text{s}$, $|\\varepsilon| = 16\\,\\text{V}$, so $I = \\frac{|\\varepsilon|}{R} = \\frac{16}{10} = 1.6\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Instantaneous Induced Current",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-04",
    subject: "physics",
    chapterId: "phy-6",
    question: "A closed coil of $50$ turns and total resistance $20\\,\\Omega$ has the magnetic flux per turn changed from $0.08\\,\\text{Wb}$ to $0.02\\,\\text{Wb}$. The total charge that flows through the coil is:",
    options: [
      "$0.30\\,\\text{C}$",
      "$0.03\\,\\text{C}$",
      "$0.15\\,\\text{C}$",
      "$0.05\\,\\text{C}$"
    ],
    correctIndex: 2,
    explanation: "Induced charge $q = \\frac{N|\\Delta\\Phi|}{R} = \\frac{50 \\times (0.08 - 0.02)}{20} = \\frac{3}{20} = 0.15\\,\\text{C}$.",
    difficulty: "Moderate",
    topic: "Induced Charge",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-05",
    subject: "physics",
    chapterId: "phy-6",
    question: "Lenz's law gives the polarity of induced EMF and is a direct consequence of the law of conservation of:",
    options: [
      "Charge",
      "Linear momentum",
      "Angular momentum",
      "Energy"
    ],
    correctIndex: 3,
    explanation: "Lenz's law ensures that the induced current opposes the cause producing it, so mechanical work must be done against the opposing force to generate electrical energy, upholding conservation of energy.",
    difficulty: "Easy",
    topic: "Lenz's Law",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-06",
    subject: "physics",
    chapterId: "phy-6",
    question: "A straight conductor of length $0.5\\,\\text{m}$ moves with a velocity of $4\\,\\text{m/s}$ perpendicular to a uniform magnetic field of $0.2\\,\\text{T}$, with the conductor, velocity, and field mutually perpendicular. The motional EMF induced across its ends is:",
    options: [
      "$0.4\\,\\text{V}$",
      "$0.8\\,\\text{V}$",
      "$0.2\\,\\text{V}$",
      "$4.0\\,\\text{V}$"
    ],
    correctIndex: 0,
    explanation: "Motional EMF $\\varepsilon = Blv = 0.2 \\times 0.5 \\times 4 = 0.4\\,\\text{V}$.",
    difficulty: "Easy",
    topic: "Motional EMF",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-07",
    subject: "physics",
    chapterId: "phy-6",
    question: "A metallic rod of length $1\\,\\text{m}$ is rotated in a horizontal plane about one end at an angular speed of $40\\,\\text{rad/s}$ in a uniform vertical magnetic field of $0.5\\,\\text{T}$. The EMF induced between the two ends of the rod is:",
    options: [
      "$5\\,\\text{V}$",
      "$10\\,\\text{V}$",
      "$20\\,\\text{V}$",
      "$40\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "For a rod rotating about one end perpendicular to $\\vec{B}$, $\\varepsilon = \\frac{1}{2}B\\omega L^2 = 0.5 \\times 0.5 \\times 40 \\times 1^2 = 10\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Rotational Motional EMF",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-08",
    subject: "physics",
    chapterId: "phy-6",
    question: "The current in a coil of self-inductance $0.4\\,\\text{H}$ drops uniformly from $5\\,\\text{A}$ to $1\\,\\text{A}$ in $0.08\\,\\text{s}$. The magnitude of the self-induced EMF in the coil is:",
    options: [
      "$10\\,\\text{V}$",
      "$25\\,\\text{V}$",
      "$20\\,\\text{V}$",
      "$40\\,\\text{V}$"
    ],
    correctIndex: 2,
    explanation: "$|\\varepsilon| = L\\left|\\frac{\\Delta I}{\\Delta t}\\right| = 0.4 \\times \\frac{5 - 1}{0.08} = 0.4 \\times 50 = 20\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Self-Inductance",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-09",
    subject: "physics",
    chapterId: "phy-6",
    question: "Which of the following is NOT equivalent to the SI unit of inductance, $1\\,\\text{henry}$ ($\\text{H}$)?",
    options: [
      "$\\text{Wb}\\cdot\\text{A}^{-1}$",
      "$\\Omega\\cdot\\text{s}$",
      "$\\text{V}\\cdot\\text{s}\\cdot\\text{A}^{-1}$",
      "$\\text{J}\\cdot\\text{A}^{-1}$"
    ],
    correctIndex: 3,
    explanation: "From $\\Phi = LI$, $1\\,\\text{H} = 1\\,\\text{Wb}\\cdot\\text{A}^{-1}$; from $\\varepsilon = L\\frac{dI}{dt}$, $1\\,\\text{H} = 1\\,\\text{V}\\cdot\\text{s}\\cdot\\text{A}^{-1} = 1\\,\\Omega\\cdot\\text{s}$; and from $U = \\frac{1}{2}LI^2$, $1\\,\\text{H} = 1\\,\\text{J}\\cdot\\text{A}^{-2}$, not $\\text{J}\\cdot\\text{A}^{-1}$.",
    difficulty: "Easy",
    topic: "Units of Inductance",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-10",
    subject: "physics",
    chapterId: "phy-6",
    question: "A long air-core solenoid has self-inductance $2\\,\\text{mH}$. If both its number of turns and its length are doubled while keeping its cross-sectional area fixed, and a core of relative permeability $\\mu_r = 100$ is inserted, the new self-inductance becomes:",
    options: [
      "$0.4\\,\\text{H}$",
      "$0.2\\,\\text{H}$",
      "$0.8\\,\\text{H}$",
      "$0.1\\,\\text{H}$"
    ],
    correctIndex: 0,
    explanation: "$L = \\frac{\\mu_0 \\mu_r N^2 A}{l}$. Doubling $N$ gives $4\\times$, doubling $l$ gives $1/2$, and $\\mu_r = 100$ gives $100\\times$. Total factor $= 200$, so $L' = 200 \\times 2\\,\\text{mH} = 400\\,\\text{mH} = 0.4\\,\\text{H}$.",
    difficulty: "Moderate",
    topic: "Self-Inductance of Solenoid",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-11",
    subject: "physics",
    chapterId: "phy-6",
    question: "Two coaxial coils have a mutual inductance of $1.5\\,\\text{mH}$. If the current in the primary coil varies as $I = 10\\sin(100\\pi t)\\,\\text{A}$, the peak EMF induced in the secondary coil is:",
    options: [
      "$1.5\\,\\text{V}$",
      "$1.5\\pi\\,\\text{V}$",
      "$0.15\\pi\\,\\text{V}$",
      "$15\\pi\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "$\\varepsilon_2 = -M\\frac{dI}{dt} = -M(10 \\times 100\\pi)\\cos(100\\pi t)$. Thus $\\varepsilon_{\\max} = 1.5 \\times 10^{-3} \\times 1000\\pi = 1.5\\pi\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Mutual Inductance",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-12",
    subject: "physics",
    chapterId: "phy-6",
    question: "When a steady current of $4\\,\\text{A}$ flows through an inductor, it stores $0.32\\,\\text{J}$ of magnetic energy. What is the self-inductance of the inductor?",
    options: [
      "$20\\,\\text{mH}$",
      "$80\\,\\text{mH}$",
      "$40\\,\\text{mH}$",
      "$160\\,\\text{mH}$"
    ],
    correctIndex: 2,
    explanation: "$U = \\frac{1}{2}LI^2 \\implies L = \\frac{2U}{I^2} = \\frac{2 \\times 0.32}{4^2} = 0.04\\,\\text{H} = 40\\,\\text{mH}$.",
    difficulty: "Moderate",
    topic: "Magnetic Energy in Inductor",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-13",
    subject: "physics",
    chapterId: "phy-6",
    question: "Two coils of self-inductances $L_1 = 4\\,\\text{mH}$ and $L_2 = 9\\,\\text{mH}$ are tightly coupled so that all magnetic flux of one links completely with the other (coupling coefficient $k = 1$). Their mutual inductance is:",
    options: [
      "$6.5\\,\\text{mH}$",
      "$13\\,\\text{mH}$",
      "$5\\,\\text{mH}$",
      "$6\\,\\text{mH}$"
    ],
    correctIndex: 3,
    explanation: "With coupling coefficient $k = 1$, $M = k\\sqrt{L_1 L_2} = 1 \\times \\sqrt{4 \\times 9} = 6\\,\\text{mH}$.",
    difficulty: "Tricky",
    topic: "Coupling Coefficient & Mutual Inductance",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-14",
    subject: "physics",
    chapterId: "phy-6",
    question: "A rectangular conducting loop of width $0.5\\,\\text{m}$ and total resistance $2\\,\\Omega$ is pulled out of a uniform perpendicular magnetic field of $1\\,\\text{T}$ at a constant speed of $4\\,\\text{m/s}$ (with one $0.5\\,\\text{m}$ arm inside the field). The external pulling force required is:",
    options: [
      "$0.5\\,\\text{N}$",
      "$1.0\\,\\text{N}$",
      "$2.0\\,\\text{N}$",
      "$0.25\\,\\text{N}$"
    ],
    correctIndex: 0,
    explanation: "Induced EMF $\\varepsilon = Blv = 1 \\times 0.5 \\times 4 = 2\\,\\text{V}$, giving $I = \\frac{\\varepsilon}{R} = 1\\,\\text{A}$. Opposing magnetic force $F = IlB = 1 \\times 0.5 \\times 1 = 0.5\\,\\text{N}$.",
    difficulty: "Tricky",
    topic: "Force & Power in Motional EMF",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-06-15",
    subject: "physics",
    chapterId: "phy-6",
    question: "An AC generator coil of $100$ turns and area $0.1\\,\\text{m}^2$ rotates at $600\\,\\text{rpm}$ in a uniform magnetic field of $0.2\\,\\text{T}$ perpendicular to the axis of rotation. The peak EMF generated is:",
    options: [
      "$20\\pi\\,\\text{V}$",
      "$40\\pi\\,\\text{V}$",
      "$80\\pi\\,\\text{V}$",
      "$4\\pi\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "Frequency $f = \\frac{600}{60} = 10\\,\\text{Hz}$, so $\\omega = 2\\pi f = 20\\pi\\,\\text{rad/s}$. Peak EMF $\\varepsilon_0 = NBA\\omega = 100 \\times 0.2 \\times 0.1 \\times 20\\pi = 40\\pi\\,\\text{V}$.",
    difficulty: "Tricky",
    topic: "AC Generator",
    source: "GUJCET 2027 Bank"
  },

  // =========================================================================
  // Chapter 7: Alternating Current (phy-7)
  // =========================================================================
  {
    id: "PHY-07-01",
    subject: "physics",
    chapterId: "phy-7",
    question: "A domestic AC supply is rated at $220\\,\\text{V}, 50\\,\\text{Hz}$. The peak voltage and the time taken for the voltage to rise from zero to its first positive peak are respectively:",
    options: [
      "$220\\,\\text{V}$ and $10\\,\\text{ms}$",
      "$311\\,\\text{V}$ and $10\\,\\text{ms}$",
      "$311\\,\\text{V}$ and $5\\,\\text{ms}$",
      "$155.5\\,\\text{V}$ and $5\\,\\text{ms}$"
    ],
    correctIndex: 2,
    explanation: "Peak voltage $V_0 = \\sqrt{2}V_{\\text{rms}} = 220\\sqrt{2} \\approx 311\\,\\text{V}$. Time period $T = 1/50 = 20\\,\\text{ms}$, so zero to peak takes $T/4 = 5\\,\\text{ms}$.",
    difficulty: "Easy",
    topic: "RMS and Peak Values",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-02",
    subject: "physics",
    chapterId: "phy-7",
    question: "The RMS value of a sinusoidal alternating current is $10\\,\\text{A}$. Its average value over one positive half-cycle is approximately:",
    options: [
      "$14.14\\,\\text{A}$",
      "$6.37\\,\\text{A}$",
      "$10.0\\,\\text{A}$",
      "$9.00\\,\\text{A}$"
    ],
    correctIndex: 3,
    explanation: "$I_0 = \\sqrt{2}I_{\\text{rms}} = 10\\sqrt{2}\\,\\text{A}$. Half-cycle average $I_{\\text{avg}} = \\frac{2I_0}{\\pi} = \\frac{20\\sqrt{2}}{\\pi} \\approx 9.00\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Average and RMS AC Values",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-03",
    subject: "physics",
    chapterId: "phy-7",
    question: "When an alternating voltage $V = V_0\\sin(\\omega t)$ is applied across a pure inductor, the current $I$ in the circuit:",
    options: [
      "Lags behind the voltage by $\\pi/2$",
      "Leads the voltage by $\\pi/2$",
      "Is in phase with the voltage",
      "Lags behind the voltage by $\\pi$"
    ],
    correctIndex: 0,
    explanation: "In a purely inductive AC circuit, $V = L\\frac{dI}{dt}$ gives $I = I_0\\sin(\\omega t - \\pi/2)$, so current lags behind the applied voltage by $\\pi/2$.",
    difficulty: "Easy",
    topic: "Purely Inductive AC Circuit",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-04",
    subject: "physics",
    chapterId: "phy-7",
    question: "A $50\\,\\mu\\text{F}$ capacitor is connected to an AC source of angular frequency $\\omega = 200\\,\\text{rad/s}$. The capacitive reactance $X_C$ is:",
    options: [
      "$10\\,\\Omega$",
      "$100\\,\\Omega$",
      "$1000\\,\\Omega$",
      "$50\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "$X_C = \\frac{1}{\\omega C} = \\frac{1}{200 \\times 50 \\times 10^{-6}} = \\frac{1}{10^{-2}} = 100\\,\\Omega$.",
    difficulty: "Easy",
    topic: "Capacitive Reactance",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-05",
    subject: "physics",
    chapterId: "phy-7",
    question: "A coil of inductance $L = \\frac{0.4}{\\pi}\\,\\text{H}$ and resistance $R = 30\\,\\Omega$ is connected to a $250\\,\\text{V}, 50\\,\\text{Hz}$ AC supply. The RMS current flowing through the coil is:",
    options: [
      "$3.57\\,\\text{A}$",
      "$8.33\\,\\text{A}$",
      "$5.00\\,\\text{A}$",
      "$6.25\\,\\text{A}$"
    ],
    correctIndex: 2,
    explanation: "$X_L = 2\\pi f L = 2\\pi(50)\\left(\\frac{0.4}{\\pi}\\right) = 40\\,\\Omega$. Impedance $Z = \\sqrt{30^2 + 40^2} = 50\\,\\Omega$. Thus $I_{\\text{rms}} = \\frac{250}{50} = 5.00\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Series LR Circuit",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-06",
    subject: "physics",
    chapterId: "phy-7",
    question: "In a series LCR circuit, $R = 8\\,\\Omega$, $X_L = 16\\,\\Omega$, and $X_C = 10\\,\\Omega$. The impedance $Z$ and power factor $\\cos\\phi$ of the circuit are respectively:",
    options: [
      "$10\\,\\Omega$ and $0.6$",
      "$14\\,\\Omega$ and $0.8$",
      "$8\\,\\Omega$ and $1.0$",
      "$10\\,\\Omega$ and $0.8$"
    ],
    correctIndex: 3,
    explanation: "$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{8^2 + (16 - 10)^2} = \\sqrt{64 + 36} = 10\\,\\Omega$. Power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{8}{10} = 0.8$.",
    difficulty: "Moderate",
    topic: "Series LCR Impedance & Power Factor",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-07",
    subject: "physics",
    chapterId: "phy-7",
    question: "A series LCR circuit has $L = 40\\,\\text{mH}$ and $C = 1\\,\\mu\\text{F}$. Its resonant angular frequency $\\omega_r$ is:",
    options: [
      "$5000\\,\\text{rad/s}$",
      "$2500\\,\\text{rad/s}$",
      "$10000\\,\\text{rad/s}$",
      "$500\\,\\text{rad/s}$"
    ],
    correctIndex: 0,
    explanation: "$\\omega_r = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{40 \\times 10^{-3} \\times 10^{-6}}} = \\frac{1}{\\sqrt{4 \\times 10^{-8}}} = \\frac{1}{2 \\times 10^{-4}} = 5000\\,\\text{rad/s}$.",
    difficulty: "Easy",
    topic: "LCR Series Resonance",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-08",
    subject: "physics",
    chapterId: "phy-7",
    question: "A series LCR circuit with $R = 25\\,\\Omega$ and $X_L = 50\\,\\Omega$ is at resonance when connected to a $200\\,\\text{V}$ AC source. The RMS voltage across the inductor is:",
    options: [
      "$200\\,\\text{V}$",
      "$400\\,\\text{V}$",
      "$100\\,\\text{V}$",
      "Zero"
    ],
    correctIndex: 1,
    explanation: "At resonance, $Z = R = 25\\,\\Omega$, so $I = \\frac{200}{25} = 8\\,\\text{A}$. Therefore, $V_L = I X_L = 8 \\times 50 = 400\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Resonance Voltage Magnification",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-09",
    subject: "physics",
    chapterId: "phy-7",
    question: "In an AC circuit, the instantaneous voltage and current are $V = 100\\sin(100t)\\,\\text{V}$ and $I = 10\\sin(100t + \\pi/3)\\,\\text{A}$. The average power dissipated in the circuit is:",
    options: [
      "$500\\,\\text{W}$",
      "$433\\,\\text{W}$",
      "$250\\,\\text{W}$",
      "$1000\\,\\text{W}$"
    ],
    correctIndex: 2,
    explanation: "$P = \\frac{1}{2}V_0 I_0 \\cos\\phi = \\frac{1}{2}(100)(10)\\cos(\\pi/3) = 500 \\times 0.5 = 250\\,\\text{W}$.",
    difficulty: "Moderate",
    topic: "Power in AC Circuit",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-10",
    subject: "physics",
    chapterId: "phy-7",
    question: "An alternating current of RMS value $5\\,\\text{A}$ flows in a circuit with a phase difference of $30^\\circ$ relative to the applied voltage. The RMS value of the wattless component of current is:",
    options: [
      "$4.33\\,\\text{A}$",
      "$5.00\\,\\text{A}$",
      "$3.54\\,\\text{A}$",
      "$2.50\\,\\text{A}$"
    ],
    correctIndex: 3,
    explanation: "The wattless component (in quadrature with voltage) is $I_{\\text{rms}}\\sin\\phi = 5\\sin 30^\\circ = 2.50\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Wattless Current",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-11",
    subject: "physics",
    chapterId: "phy-7",
    question: "An ideal step-down transformer has $2000$ turns in its primary coil and $100$ turns in its secondary coil. If the secondary supplies $4\\,\\text{A}$ to a resistive load, the current in the primary coil is:",
    options: [
      "$0.2\\,\\text{A}$",
      "$80\\,\\text{A}$",
      "$11\\,\\text{A}$",
      "$0.4\\,\\text{A}$"
    ],
    correctIndex: 0,
    explanation: "For an ideal transformer, $\\frac{I_p}{I_s} = \\frac{N_s}{N_p} = \\frac{100}{2000} = \\frac{1}{20}$, so $I_p = \\frac{4}{20} = 0.2\\,\\text{A}$.",
    difficulty: "Easy",
    topic: "Ideal Transformer",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-12",
    subject: "physics",
    chapterId: "phy-7",
    question: "A transformer having an efficiency of $80\\%$ operates at $4\\,\\text{kW}$ input power and $100\\,\\text{V}$ primary voltage. If the secondary voltage is $240\\,\\text{V}$, the secondary current is:",
    options: [
      "$16.67\\,\\text{A}$",
      "$13.33\\,\\text{A}$",
      "$40.0\\,\\text{A}$",
      "$10.67\\,\\text{A}$"
    ],
    correctIndex: 1,
    explanation: "Output power $P_{\\text{out}} = \\eta P_{\\text{in}} = 0.80 \\times 4000 = 3200\\,\\text{W}$. Secondary current $I_s = \\frac{P_{\\text{out}}}{V_s} = \\frac{3200}{240} = \\frac{40}{3} \\approx 13.33\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Transformer Efficiency",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-13",
    subject: "physics",
    chapterId: "phy-7",
    question: "In a series LCR circuit, the RMS voltages measured across the resistor, inductor, and capacitor are $40\\,\\text{V}$, $90\\,\\text{V}$, and $60\\,\\text{V}$ respectively. The RMS voltage of the AC source is:",
    options: [
      "$190\\,\\text{V}$",
      "$70\\,\\text{V}$",
      "$50\\,\\text{V}$",
      "$110\\,\\text{V}$"
    ],
    correctIndex: 2,
    explanation: "Using phasor addition, $V = \\sqrt{V_R^2 + (V_L - V_C)^2} = \\sqrt{40^2 + (90 - 60)^2} = \\sqrt{1600 + 900} = 50\\,\\text{V}$.",
    difficulty: "Tricky",
    topic: "Phasor Diagram in LCR Circuit",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-14",
    subject: "physics",
    chapterId: "phy-7",
    question: "A periodic current is given by $I(t) = 3 + 4\\sin(\\omega t)\\,\\text{A}$. Its effective (RMS) value over one complete cycle is:",
    options: [
      "$5\\,\\text{A}$",
      "$7\\,\\text{A}$",
      "$\\sqrt{13}\\,\\text{A}$",
      "$\\sqrt{17}\\,\\text{A}$"
    ],
    correctIndex: 3,
    explanation: "$I_{\\text{rms}}^2 = \\langle (3 + 4\\sin\\omega t)^2 \\rangle = 9 + 0 + 16\\langle\\sin^2\\omega t\\rangle = 9 + 16\\left(\\frac{1}{2}\\right) = 17$, so $I_{\\text{rms}} = \\sqrt{17}\\,\\text{A}$.",
    difficulty: "Tricky",
    topic: "RMS of Superimposed DC and AC",
    source: "GUJCET 2027 Bank"
  },
  {
    id: "PHY-07-15",
    subject: "physics",
    chapterId: "phy-7",
    question: "A series LCR circuit has $R = 10\\,\\Omega$, $L = 0.5\\,\\text{H}$, and $C = 8\\,\\mu\\text{F}$. The quality factor ($Q$-factor) of the circuit at resonance is:",
    options: [
      "$25$",
      "$50$",
      "$12.5$",
      "$100$"
    ],
    correctIndex: 0,
    explanation: "$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{10}\\sqrt{\\frac{0.5}{8 \\times 10^{-6}}} = \\frac{1}{10}\\sqrt{\\frac{10^6}{16}} = \\frac{1}{10} \\times \\frac{1000}{4} = 25$.",
    difficulty: "Tricky",
    topic: "Quality Factor of Resonance",
    source: "GUJCET 2027 Bank"
  }
];
