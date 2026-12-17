import { Question } from '../../types/exam';

export const DROP_20261217_PHY: Question[] = [
  // =========================================================================
  // Chapter 1: Electric Charges and Fields (phy-1) - 5 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-01",
    subject: "physics",
    chapterId: "phy-1",
    question: "A short electric dipole has dipole moment $p$. At a distance $r$ along its axial line, the electric field magnitude is $E_a$. At what distance $r'$ along its equatorial line is the electric field magnitude equal to $E_a / 2$?",
    options: [
      "$r / 2^{1/3}$",
      "$r$",
      "$2^{1/3} r$",
      "$2r$"
    ],
    correctIndex: 1,
    explanation: "For a short dipole, $E_a = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}$ and $E_e = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r'^3}$. Setting $E_e = E_a / 2$ gives $\\frac{p}{r'^3} = \\frac{p}{r^3}$, so $r' = r$.",
    difficulty: "Easy",
    topic: "Electric Dipole Field",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-02",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two concentric thin spherical shells of radii $R$ and $3R$ carry uniform surface charge densities $+\\sigma$ and $-\\sigma/3$, respectively. The net electric flux passing through a concentric spherical Gaussian surface of radius $4R$ is:",
    options: [
      "$0$",
      "$+\\frac{4\\pi R^2\\sigma}{\\varepsilon_0}$",
      "$-\\frac{8\\pi R^2\\sigma}{\\varepsilon_0}$",
      "$-\\frac{12\\pi R^2\\sigma}{\\varepsilon_0}$"
    ],
    correctIndex: 2,
    explanation: "Both shells lie inside the Gaussian sphere of radius $4R$. Enclosed charges are $q_1 = +\\sigma(4\\pi R^2)$ and $q_2 = (-\\sigma/3)(4\\pi(3R)^2) = -12\\pi R^2\\sigma$, giving $q_{\\text{enc}} = -8\\pi R^2\\sigma$ and $\\Phi = \\frac{q_{\\text{enc}}}{\\varepsilon_0} = -\\frac{8\\pi R^2\\sigma}{\\varepsilon_0}$.",
    difficulty: "Tricky",
    topic: "Gauss's Law & Concentric Shells",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-03",
    subject: "physics",
    chapterId: "phy-1",
    question: "An infinitely long straight wire carries a uniform linear charge density $\\lambda = 3.0 \\times 10^{-8}\\,\\text{C/m}$. At what perpendicular distance from the wire is the electric field magnitude $2.7 \\times 10^4\\,\\text{N/C}$? (Take $\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\,\\text{N}\\cdot\\text{m}^2/\\text{C}^2$)",
    options: [
      "$2.0\\,\\text{cm}$",
      "$1.0\\,\\text{cm}$",
      "$4.0\\,\\text{cm}$",
      "$0.5\\,\\text{cm}$"
    ],
    correctIndex: 0,
    explanation: "The electric field due to an infinite line charge is $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2k\\lambda}{r}$. Hence $r = \\frac{2 \\times 9 \\times 10^9 \\times 3.0 \\times 10^{-8}}{2.7 \\times 10^4} = 0.02\\,\\text{m} = 2.0\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Gauss's Law & Line Charge",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-04",
    subject: "physics",
    chapterId: "phy-1",
    question: "A cubical Gaussian surface $S_1$ of side $a$ encloses an electric dipole of moment $\\vec{p}$ and a point charge $+3q$. A larger spherical Gaussian surface $S_2$ of radius $2a$ completely encloses $S_1$ along with an additional point charge $-q$ outside $S_1$ and a second dipole of moment $-2\\vec{p}$. The ratio of the net outward electric flux through $S_1$ to that through $S_2$ is:",
    options: [
      "$1 : 2$",
      "$2 : 3$",
      "$3 : 1$",
      "$3 : 2$"
    ],
    correctIndex: 3,
    explanation: "Every electric dipole has zero net charge, so only the enclosed point charges contribute to the Gaussian flux. Thus $q_{\\text{enc},1} = +3q$ and $q_{\\text{enc},2} = +3q - q = +2q$, giving $\\Phi_1 : \\Phi_2 = 3 : 2$.",
    difficulty: "Tricky",
    topic: "Gauss's Law & Net Enclosed Charge",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-05",
    subject: "physics",
    chapterId: "phy-1",
    question: "A uniform electric field $\\vec{E} = (4\\hat{i} + 3\\hat{j}) \\times 10^3\\,\\text{N/C}$ exists in a region. What is the electric flux through a square surface of side $20\\,\\text{cm}$ lying in the $yz$-plane (with area vector along $+\\hat{i}$)?",
    options: [
      "$120\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$",
      "$200\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$",
      "$160\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$",
      "$280\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$"
    ],
    correctIndex: 2,
    explanation: "Area $A = (0.20\\,\\text{m})^2 = 0.04\\,\\text{m}^2$ with $\\vec{A} = 0.04\\hat{i}\\,\\text{m}^2$. Therefore, $\\Phi = \\vec{E} \\cdot \\vec{A} = (4 \\times 10^3)(0.04) = 160\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$.",
    difficulty: "Easy",
    topic: "Electric Flux",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =========================================================================
  // Chapter 2: Electrostatic Potential and Capacitance (phy-2) - 4 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-06",
    subject: "physics",
    chapterId: "phy-2",
    question: "A $4\\,\\mu\\text{F}$ capacitor is charged to $100\\,\\text{V}$, disconnected from the battery, and then connected in parallel across an uncharged $6\\,\\mu\\text{F}$ capacitor. The electrostatic energy lost as heat during charge redistribution is:",
    options: [
      "$8\\,\\text{mJ}$",
      "$12\\,\\text{mJ}$",
      "$20\\,\\text{mJ}$",
      "$16\\,\\text{mJ}$"
    ],
    correctIndex: 1,
    explanation: "The energy lost on sharing charge is $\\Delta U = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2 = \\frac{1}{2}\\left(\\frac{4 \\times 6}{4 + 6} \\times 10^{-6}\\right)(100 - 0)^2 = 1.2 \\times 10^{-2}\\,\\text{J} = 12\\,\\text{mJ}$.",
    difficulty: "Moderate",
    topic: "Energy Loss in Capacitor Sharing",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-07",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel-plate air capacitor is charged by a battery to potential difference $V_0$ and then disconnected from the battery. Now a dielectric slab of constant $K = 3$ is inserted to completely fill the space between the plates. What is the ratio of the final electrostatic energy stored to the initial energy stored?",
    options: [
      "$1 : 3$",
      "$3 : 1$",
      "$1 : 9$",
      "$9 : 1$"
    ],
    correctIndex: 0,
    explanation: "When the battery is disconnected, the charge $Q$ remains constant while capacitance becomes $C' = KC_0 = 3C_0$. Using $U = \\frac{Q^2}{2C}$, we get $\\frac{U_f}{U_i} = \\frac{C_0}{C'} = \\frac{1}{3}$.",
    difficulty: "Tricky",
    topic: "Capacitor Energy & Dielectrics",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-08",
    subject: "physics",
    chapterId: "phy-2",
    question: "In a region of space, the electrostatic potential (in volts) is given by $V(x, y, z) = 5x - 3xy + 6yz$, where $x, y, z$ are in metres. The magnitude of the electric field at the point $(1, 1, 1)\\,\\text{m}$ is:",
    options: [
      "$5\\,\\text{N/C}$",
      "$11\\,\\text{N/C}$",
      "$\\sqrt{41}\\,\\text{N/C}$",
      "$7\\,\\text{N/C}$"
    ],
    correctIndex: 3,
    explanation: "At $(1,1,1)$: $E_x = -\\frac{\\partial V}{\\partial x} = -(5 - 3y) = -2\\,\\text{N/C}$, $E_y = -\\frac{\\partial V}{\\partial y} = -(-3x + 6z) = -3\\,\\text{N/C}$, and $E_z = -\\frac{\\partial V}{\\partial z} = -6y = -6\\,\\text{N/C}$. Thus $|\\vec{E}| = \\sqrt{(-2)^2 + (-3)^2 + (-6)^2} = \\sqrt{49} = 7\\,\\text{N/C}$.",
    difficulty: "Moderate",
    topic: "Potential Gradient & Electric Field",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-09",
    subject: "physics",
    chapterId: "phy-2",
    question: "Five capacitors are connected in a bridge network between terminals $A$ and $B$: $C_1 = 3\\,\\mu\\text{F}$ (between $A$ and $P$), $C_2 = 6\\,\\mu\\text{F}$ (between $P$ and $B$), $C_3 = 6\\,\\mu\\text{F}$ (between $A$ and $Q$), $C_4 = 12\\,\\mu\\text{F}$ (between $Q$ and $B$), and $C_5 = 10\\,\\mu\\text{F}$ across $P$ and $Q$. The equivalent capacitance between $A$ and $B$ is:",
    options: [
      "$10\\,\\mu\\text{F}$",
      "$16\\,\\mu\\text{F}$",
      "$6\\,\\mu\\text{F}$",
      "$8\\,\\mu\\text{F}$"
    ],
    correctIndex: 2,
    explanation: "Since $\\frac{C_1}{C_2} = \\frac{3}{6} = \\frac{1}{2}$ equals $\\frac{C_3}{C_4} = \\frac{6}{12} = \\frac{1}{2}$, the bridge is balanced ($V_P = V_Q$) and $C_5$ carries no charge. The upper series branch gives $\\frac{3 \\times 6}{3 + 6} = 2\\,\\mu\\text{F}$ and the lower series branch gives $\\frac{6 \\times 12}{6 + 12} = 4\\,\\mu\\text{F}$, yielding $C_{\\text{eq}} = 2 + 4 = 6\\,\\mu\\text{F}$.",
    difficulty: "Moderate",
    topic: "Balanced Capacitor Bridge",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =========================================================================
  // Chapter 3: Current Electricity (phy-3) - 5 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-10",
    subject: "physics",
    chapterId: "phy-3",
    question: "The current-voltage ($I\\text{--}V$) characteristics of a metallic conductor at two different temperatures $T_1$ and $T_2$ are straight lines inclined at angles of $30^\\circ$ and $60^\\circ$ respectively with the horizontal voltage ($V$) axis. The ratio of its resistance at $T_1$ to that at $T_2$ ($R_1 / R_2$) is:",
    options: [
      "$1 : 3$",
      "$3 : 1$",
      "$1 : \\sqrt{3}$",
      "$\\sqrt{3} : 1$"
    ],
    correctIndex: 1,
    explanation: "With $I$ on the vertical axis and $V$ on the horizontal axis, slope $= \\frac{I}{V} = \\frac{1}{R} = \\tan\\theta$. Therefore, $\\frac{R_1}{R_2} = \\frac{\\tan 60^\\circ}{\\tan 30^\\circ} = \\frac{\\sqrt{3}}{1/\\sqrt{3}} = 3 : 1$.",
    difficulty: "Easy",
    topic: "Ohm's Law & I-V Graph",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-11",
    subject: "physics",
    chapterId: "phy-3",
    question: "A uniform metallic wire of resistance $16\\,\\Omega$ is stretched uniformly so that its radius decreases by $50\\%$ while its volume remains constant. The new resistance of the wire is:",
    options: [
      "$256\\,\\Omega$",
      "$64\\,\\Omega$",
      "$128\\,\\Omega$",
      "$32\\,\\Omega$"
    ],
    correctIndex: 0,
    explanation: "Halving the radius makes area $A' = A/4$ and length $L' = 4L$ (since volume $AL$ is constant). Therefore $R' = \\rho\\frac{L'}{A'} = 16\\rho\\frac{L}{A} = 16 \\times 16\\,\\Omega = 256\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Stretching of Resistance Wire",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-12",
    subject: "physics",
    chapterId: "phy-3",
    question: "A platinum resistance thermometer coil has a resistance of $5.0\\,\\Omega$ at $20^\\circ\\text{C}$ and $5.4\\,\\Omega$ at $100^\\circ\\text{C}$. Assuming linear variation of resistance with temperature, at what temperature will its resistance become $6.0\\,\\Omega$?",
    options: [
      "$180^\\circ\\text{C}$",
      "$200^\\circ\\text{C}$",
      "$240^\\circ\\text{C}$",
      "$220^\\circ\\text{C}$"
    ],
    correctIndex: 3,
    explanation: "Since $\\Delta R \\propto \\Delta T$, $\\frac{6.0 - 5.0}{5.4 - 5.0} = \\frac{T - 20}{100 - 20} \\implies \\frac{1.0}{0.4} = \\frac{T - 20}{80} \\implies T - 20 = 200$, giving $T = 220^\\circ\\text{C}$.",
    difficulty: "Moderate",
    topic: "Temperature Dependence of Resistance",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-13",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two cells of EMFs $6\\,\\text{V}$ and $4\\,\\text{V}$ with internal resistances $2\\,\\Omega$ and $1\\,\\Omega$ respectively are connected in parallel with like poles joined together. This combination is connected across an external resistor $R = 4\\,\\Omega$. What is the current flowing through the $4\\,\\Omega$ resistor?",
    options: [
      "$0.5\\,\\text{A}$",
      "$1.0\\,\\text{A}$",
      "$1.5\\,\\text{A}$",
      "$2.0\\,\\text{A}$"
    ],
    correctIndex: 1,
    explanation: "Equivalent EMF is $E_{\\text{eq}} = \\frac{6/2 + 4/1}{1/2 + 1/1} = \\frac{7}{3/2} = \\frac{14}{3}\\,\\text{V}$ and $r_{\\text{eq}} = \\frac{2 \\times 1}{2 + 1} = \\frac{2}{3}\\,\\Omega$. Thus $I = \\frac{E_{\\text{eq}}}{R + r_{\\text{eq}}} = \\frac{14/3}{4 + 2/3} = 1.0\\,\\text{A}$.",
    difficulty: "Tricky",
    topic: "Cells in Parallel & Kirchhoff's Rules",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-14",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a meter bridge experiment, an unknown resistance $R_1$ in the left gap and a standard resistance $R_2 = 12\\,\\Omega$ in the right gap give a null point at $40\\,\\text{cm}$ from the left end. When $R_1$ is shunted with an equal resistance $R_1$, the new null point from the left end shifts to:",
    options: [
      "$20\\,\\text{cm}$",
      "$30\\,\\text{cm}$",
      "$50\\,\\text{cm}$",
      "$25\\,\\text{cm}$"
    ],
    correctIndex: 3,
    explanation: "Initially, $\\frac{R_1}{12} = \\frac{40}{60} \\implies R_1 = 8\\,\\Omega$. Shunting $R_1$ with an equal resistance reduces the left-gap resistance to $R_1' = 4\\,\\Omega$. Then $\\frac{l'}{100 - l'} = \\frac{4}{12} = \\frac{1}{3} \\implies l' = 25\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Meter Bridge & Wheatstone Balance",
    source: "GUJCET PYQ Pattern"
  },

  // =========================================================================
  // Chapter 4: Moving Charges and Magnetism (phy-4) - 4 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-15",
    subject: "physics",
    chapterId: "phy-4",
    question: "A proton enters a uniform magnetic field $B = 0.2\\,\\text{T}$ with speed $v = 4.0 \\times 10^5\\,\\text{m/s}$ at an angle of $60^\\circ$ to the field direction. Taking the specific charge of a proton as $\\frac{e}{m} = 1.0 \\times 10^8\\,\\text{C/kg}$ and $\\pi \\approx 3.14$, the pitch of its helical path is approximately:",
    options: [
      "$6.28\\,\\text{cm}$",
      "$12.56\\,\\text{cm}$",
      "$10.88\\,\\text{cm}$",
      "$3.14\\,\\text{cm}$"
    ],
    correctIndex: 0,
    explanation: "Time period $T = \\frac{2\\pi m}{eB} = \\frac{2\\pi}{(1.0 \\times 10^8)(0.2)} = \\pi \\times 10^{-7}\\,\\text{s}$, and $v_\\parallel = v\\cos 60^\\circ = 2.0 \\times 10^5\\,\\text{m/s}$. Thus pitch $p = v_\\parallel T = 2\\pi \\times 10^{-2}\\,\\text{m} \\approx 6.28\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Helical Motion in Magnetic Field",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-16",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two long parallel straight conductors separated by $10\\,\\text{cm}$ carry steady currents of $5\\,\\text{A}$ and $12\\,\\text{A}$ in opposite directions. The magnetic force per unit length acting on each conductor is: ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$1.2 \\times 10^{-4}\\,\\text{N/m}$ (attractive)",
      "$6.0 \\times 10^{-5}\\,\\text{N/m}$ (repulsive)",
      "$1.2 \\times 10^{-4}\\,\\text{N/m}$ (repulsive)",
      "$2.4 \\times 10^{-4}\\,\\text{N/m}$ (attractive)"
    ],
    correctIndex: 2,
    explanation: "Force per unit length is $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{2 \\times 10^{-7} \\times 5 \\times 12}{0.10} = 1.2 \\times 10^{-4}\\,\\text{N/m}$. Since the currents flow in opposite directions, the force is repulsive.",
    difficulty: "Easy",
    topic: "Force Between Parallel Conductors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-17",
    subject: "physics",
    chapterId: "phy-4",
    question: "A very long wire carrying a steady current $I$ is bent into a hairpin U-shape consisting of two long parallel straight segments separated by distance $2R$, joined smoothly at one end by a semi-circular arc of radius $R$. The magnitude of the magnetic field at the centre of the semi-circular arc is:",
    options: [
      "$\\frac{\\mu_0 I}{4R}$",
      "$\\frac{\\mu_0 I(\\pi + 2)}{4\\pi R}$",
      "$\\frac{\\mu_0 I(\\pi - 2)}{4\\pi R}$",
      "$\\frac{\\mu_0 I(\\pi + 1)}{2\\pi R}$"
    ],
    correctIndex: 1,
    explanation: "Each semi-infinite straight segment lies at perpendicular distance $R$ from the centre and contributes $\\frac{\\mu_0 I}{4\\pi R}$ in the same sense as the semi-circular arc ($\\frac{\\mu_0 I}{4R}$). Summing gives $B = \\frac{\\mu_0 I}{4R} + 2\\left(\\frac{\\mu_0 I}{4\\pi R}\\right) = \\frac{\\mu_0 I(\\pi + 2)}{4\\pi R}$.",
    difficulty: "Tricky",
    topic: "Biot-Savart Law & Bent Wire",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-18",
    subject: "physics",
    chapterId: "phy-4",
    question: "Three long, straight, coplanar parallel wires $A$, $B$, and $C$ are arranged sequentially with equal spacing of $10\\,\\text{cm}$ between adjacent wires. Wires $A$, $B$, and $C$ carry steady currents of $10\\,\\text{A}$ (upward), $20\\,\\text{A}$ (upward), and $30\\,\\text{A}$ (downward), respectively. The magnitude of the net magnetic force per unit length on the middle wire $B$ is: ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$8.0 \\times 10^{-4}\\,\\text{N/m}$",
      "$1.2 \\times 10^{-3}\\,\\text{N/m}$",
      "$4.0 \\times 10^{-4}\\,\\text{N/m}$",
      "$1.6 \\times 10^{-3}\\,\\text{N/m}$"
    ],
    correctIndex: 3,
    explanation: "Wire $A$ attracts $B$ toward $A$ with $f_{BA} = \\frac{2 \\times 10^{-7}(10)(20)}{0.10} = 4.0 \\times 10^{-4}\\,\\text{N/m}$, and wire $C$ repels $B$ also toward $A$ with $f_{BC} = \\frac{2 \\times 10^{-7}(30)(20)}{0.10} = 1.2 \\times 10^{-3}\\,\\text{N/m}$. Since both act in the same direction, $f_{\\text{net}} = 4.0 \\times 10^{-4} + 12.0 \\times 10^{-4} = 1.6 \\times 10^{-3}\\,\\text{N/m}$.",
    difficulty: "Moderate",
    topic: "Force Between Coplanar Parallel Wires",
    source: "GUJCET PYQ Pattern"
  },

  // =========================================================================
  // Chapter 5: Magnetism and Matter (phy-5) - 2 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-19",
    subject: "physics",
    chapterId: "phy-5",
    question: "Which of the following correctly describes the magnetic susceptibility $\\chi$ of a diamagnetic substance and its dependence on absolute temperature $T$?",
    options: [
      "Small, negative, and independent of temperature",
      "Small, positive, and inversely proportional to $T$",
      "Large, positive, and decreases above Curie temperature",
      "Small, negative, and inversely proportional to $T$"
    ],
    correctIndex: 0,
    explanation: "Diamagnetic materials develop a weak magnetization opposite to the applied field, so $-1 \\le \\chi < 0$ (small and negative), and $\\chi$ is independent of temperature.",
    difficulty: "Easy",
    topic: "Diamagnetism & Susceptibility",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-20",
    subject: "physics",
    chapterId: "phy-5",
    question: "A short bar magnet of magnetic moment $M = 2.0\\,\\text{J/T}$ is placed with its axis at $60^\\circ$ to a uniform magnetic field $B = 0.4\\,\\text{T}$. The external work required to rotate the magnet slowly from this position to its most unstable equilibrium position ($\\theta = 180^\\circ$) is:",
    options: [
      "$0.4\\,\\text{J}$",
      "$0.8\\,\\text{J}$",
      "$1.2\\,\\text{J}$",
      "$1.6\\,\\text{J}$"
    ],
    correctIndex: 2,
    explanation: "Work done is $W = MB(\\cos\\theta_1 - \\cos\\theta_2) = (2.0)(0.4)(\\cos 60^\\circ - \\cos 180^\\circ) = 0.8(0.5 - (-1)) = 1.2\\,\\text{J}$.",
    difficulty: "Moderate",
    topic: "Bar Magnet Potential Energy",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =========================================================================
  // Chapter 6: Electromagnetic Induction (phy-6) - 3 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-21",
    subject: "physics",
    chapterId: "phy-6",
    question: "A rectangular conducting loop of width $l = 0.50\\,\\text{m}$ and resistance $R = 2.5\\,\\Omega$ is pulled steadily out of a uniform perpendicular magnetic field $B = 0.40\\,\\text{T}$ at constant speed $v = 5.0\\,\\text{m/s}$ (with the side of length $l$ parallel to the field boundary). The thermal power dissipated in the loop is:",
    options: [
      "$0.20\\,\\text{W}$",
      "$0.40\\,\\text{W}$",
      "$0.80\\,\\text{W}$",
      "$2.50\\,\\text{W}$"
    ],
    correctIndex: 1,
    explanation: "The induced EMF is $\\varepsilon = Blv = (0.40)(0.50)(5.0) = 1.0\\,\\text{V}$. Therefore, the rate of Joule heating is $P = \\frac{\\varepsilon^2}{R} = \\frac{(1.0)^2}{2.5} = 0.40\\,\\text{W}$.",
    difficulty: "Moderate",
    topic: "Motional EMF & Energy Conservation",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-22",
    subject: "physics",
    chapterId: "phy-6",
    question: "Two long coaxial solenoids of equal length $l$ have radii $r_1$ and $r_2$ ($r_1 < r_2$) and total turns $N_1$ and $N_2$, respectively. If the radius $r_1$ of the inner solenoid is doubled (keeping $r_1 < r_2$, $l$, $N_1$, and $N_2$ unchanged), the mutual inductance $M$ between the solenoids becomes:",
    options: [
      "Half",
      "Double",
      "Unchanged",
      "Four times"
    ],
    correctIndex: 3,
    explanation: "For two long coaxial solenoids, $M = \\frac{\\mu_0 N_1 N_2 \\pi r_1^2}{l}$, which depends on the cross-sectional area $\\pi r_1^2$ of the inner solenoid. Doubling $r_1$ makes $M$ four times larger.",
    difficulty: "Tricky",
    topic: "Mutual Inductance of Solenoids",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-23",
    subject: "physics",
    chapterId: "phy-6",
    question: "A circular coil of $50$ turns, area $2.0 \\times 10^{-2}\\,\\text{m}^2$, and total resistance $10\\,\\Omega$ is placed perpendicular to a uniform magnetic field of $0.4\\,\\text{T}$. If the coil is flipped by $180^\\circ$ in $0.2\\,\\text{s}$, the total charge flowing through the coil is:",
    options: [
      "$80\\,\\text{mC}$",
      "$40\\,\\text{mC}$",
      "$160\\,\\text{mC}$",
      "$20\\,\\text{mC}$"
    ],
    correctIndex: 0,
    explanation: "Induced charge is $q = \\frac{|\\Delta\\Phi|}{R} = \\frac{2NBA}{R} = \\frac{2 \\times 50 \\times 0.4 \\times 2.0 \\times 10^{-2}}{10} = 0.08\\,\\text{C} = 80\\,\\text{mC}$, independent of the time taken.",
    difficulty: "Easy",
    topic: "Faraday's Law & Induced Charge",
    source: "GUJCET PYQ Pattern"
  },

  // =========================================================================
  // Chapter 7: Alternating Current (phy-7) - 4 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-24",
    subject: "physics",
    chapterId: "phy-7",
    question: "A series $LCR$ circuit with $L = 0.25\\,\\text{H}$, $C = 4.0\\,\\mu\\text{F}$, and $R = 10\\,\\Omega$ is connected to a variable-frequency AC source. What are the angular bandwidth ($\\Delta\\omega$ between the half-power points) and the resonant angular frequency $\\omega_0$ respectively?",
    options: [
      "$20\\,\\text{rad/s},\\; 1000\\,\\text{rad/s}$",
      "$40\\,\\text{rad/s},\\; 500\\,\\text{rad/s}$",
      "$40\\,\\text{rad/s},\\; 1000\\,\\text{rad/s}$",
      "$80\\,\\text{rad/s},\\; 1000\\,\\text{rad/s}$"
    ],
    correctIndex: 2,
    explanation: "The resonant angular frequency is $\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{0.25 \\times 4.0 \\times 10^{-6}}} = 1000\\,\\text{rad/s}$, and the angular bandwidth is $\\Delta\\omega = \\frac{R}{L} = \\frac{10}{0.25} = 40\\,\\text{rad/s}$.",
    difficulty: "Moderate",
    topic: "Resonance Frequency & Bandwidth",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-25",
    subject: "physics",
    chapterId: "phy-7",
    question: "An AC source of $V_{\\text{rms}} = 250\\,\\text{V}$ is connected across a series $RL$ circuit having resistance $R = 30\\,\\Omega$ and inductive reactance $X_L = 40\\,\\Omega$. The average power consumed by the circuit is:",
    options: [
      "$1250\\,\\text{W}$",
      "$750\\,\\text{W}$",
      "$1000\\,\\text{W}$",
      "$625\\,\\text{W}$"
    ],
    correctIndex: 1,
    explanation: "Impedance $Z = \\sqrt{30^2 + 40^2} = 50\\,\\Omega$, so $I_{\\text{rms}} = \\frac{250}{50} = 5\\,\\text{A}$. Power consumed is $P = I_{\\text{rms}}^2 R = 5^2 \\times 30 = 750\\,\\text{W}$.",
    difficulty: "Easy",
    topic: "AC Power & Impedance",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-26",
    subject: "physics",
    chapterId: "phy-7",
    question: "In a series $LCR$ circuit connected to a $50\\,\\text{Hz}$ AC source, the RMS voltages across $R$, $L$, and $C$ are $40\\,\\text{V}$, $100\\,\\text{V}$, and $70\\,\\text{V}$ respectively. The RMS voltage of the source and the power factor of the circuit are respectively:",
    options: [
      "$50\\,\\text{V},\\; 0.6$",
      "$70\\,\\text{V},\\; 0.8$",
      "$210\\,\\text{V},\\; 0.5$",
      "$50\\,\\text{V},\\; 0.8$"
    ],
    correctIndex: 3,
    explanation: "The source RMS voltage is $V = \\sqrt{V_R^2 + (V_L - V_C)^2} = \\sqrt{40^2 + (100 - 70)^2} = 50\\,\\text{V}$. The power factor is $\\cos\\phi = \\frac{V_R}{V} = \\frac{40}{50} = 0.8$.",
    difficulty: "Tricky",
    topic: "Phasor Sum & Power Factor",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-27",
    subject: "physics",
    chapterId: "phy-7",
    question: "A step-down transformer operates on a $2200\\,\\text{V}$ AC line and supplies $20\\,\\text{A}$ at $110\\,\\text{V}$ to a load. If the efficiency of the transformer is $80\\%$, the current drawn from the primary line is:",
    options: [
      "$1.25\\,\\text{A}$",
      "$1.00\\,\\text{A}$",
      "$0.80\\,\\text{A}$",
      "$2.50\\,\\text{A}$"
    ],
    correctIndex: 0,
    explanation: "Output power $P_{\\text{out}} = V_s I_s = 110 \\times 20 = 2200\\,\\text{W}$. Using $\\eta = \\frac{P_{\\text{out}}}{V_p I_p}$, we get $0.80 = \\frac{2200}{2200 \\cdot I_p} \\implies I_p = \\frac{1}{0.80} = 1.25\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Transformer Efficiency",
    source: "GUJCET PYQ Pattern"
  },

  // =========================================================================
  // Chapter 8: Electromagnetic Waves (phy-8) - 2 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-28",
    subject: "physics",
    chapterId: "phy-8",
    question: "A plane electromagnetic wave propagates along the $+z$-axis in vacuum. At a certain instant and location, the electric field is $\\vec{E} = 120\\,\\hat{i}\\,\\text{V/m}$. What is the magnetic field $\\vec{B}$ at that instant? ($c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: [
      "$-4.0 \\times 10^{-7}\\,\\hat{j}\\,\\text{T}$",
      "$4.0 \\times 10^{-7}\\,\\hat{k}\\,\\text{T}$",
      "$4.0 \\times 10^{-7}\\,\\hat{j}\\,\\text{T}$",
      "$3.6 \\times 10^{10}\\,\\hat{j}\\,\\text{T}$"
    ],
    correctIndex: 2,
    explanation: "Magnitude $B = \\frac{E}{c} = \\frac{120}{3 \\times 10^8} = 4.0 \\times 10^{-7}\\,\\text{T}$. Since $\\vec{E} \\times \\vec{B}$ points along the propagation direction $+\\hat{k}$ and $\\hat{i} \\times \\hat{j} = \\hat{k}$, $\\vec{B} = 4.0 \\times 10^{-7}\\,\\hat{j}\\,\\text{T}$.",
    difficulty: "Easy",
    topic: "E/B Ratio & Wave Propagation",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-29",
    subject: "physics",
    chapterId: "phy-8",
    question: "Which of the following sequences arranges electromagnetic waves in strictly INCREASING order of their frequencies?",
    options: [
      "X-rays $<$ Ultraviolet $<$ Infrared $<$ Microwaves",
      "Microwaves $<$ Infrared $<$ Ultraviolet $<$ X-rays",
      "Infrared $<$ Microwaves $<$ X-rays $<$ Ultraviolet",
      "Radio waves $<$ Ultraviolet $<$ Infrared $<$ Gamma rays"
    ],
    correctIndex: 1,
    explanation: "In the electromagnetic spectrum, frequency increases in the order: Radio waves $<$ Microwaves $<$ Infrared $<$ Visible $<$ Ultraviolet $<$ X-rays $<$ Gamma rays.",
    difficulty: "Easy",
    topic: "Electromagnetic Spectrum Order",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =========================================================================
  // Chapter 9: Ray Optics and Optical Instruments (phy-9) - 5 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-30",
    subject: "physics",
    chapterId: "phy-9",
    question: "A biconvex glass lens ($\\mu_g = 1.5$) has a focal length of $20\\,\\text{cm}$ in air. When completely immersed in water of refractive index $\\mu_w = 4/3$, its new focal length becomes:",
    options: [
      "$40\\,\\text{cm}$",
      "$60\\,\\text{cm}$",
      "$100\\,\\text{cm}$",
      "$80\\,\\text{cm}$"
    ],
    correctIndex: 3,
    explanation: "By the Lens Maker's formula, $\\frac{f_w}{f_a} = \\frac{\\mu_g - 1}{(\\mu_g/\\mu_w) - 1} = \\frac{1.5 - 1}{(1.5 / (4/3)) - 1} = \\frac{0.5}{9/8 - 1} = 4$. Thus $f_w = 4 \\times 20\\,\\text{cm} = 80\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Lens Maker's Formula",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-31",
    subject: "physics",
    chapterId: "phy-9",
    question: "A ray of light passes through an equilateral glass prism ($A = 60^\\circ$) such that the angle of incidence equals the angle of emergence, each being $\\frac{3}{4}$ of the prism angle. The angle of minimum deviation $\\delta_m$ and refractive index $\\mu$ of the prism are respectively:",
    options: [
      "$30^\\circ,\\; \\sqrt{2}$",
      "$45^\\circ,\\; \\sqrt{2}$",
      "$30^\\circ,\\; 1.5$",
      "$60^\\circ,\\; \\sqrt{3}$"
    ],
    correctIndex: 0,
    explanation: "Here $i = e = \\frac{3}{4}(60^\\circ) = 45^\\circ$, so $\\delta_m = 2i - A = 90^\\circ - 60^\\circ = 30^\\circ$. Then $\\mu = \\frac{\\sin((A+\\delta_m)/2)}{\\sin(A/2)} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\sqrt{2}$.",
    difficulty: "Moderate",
    topic: "Prism Minimum Deviation",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-32",
    subject: "physics",
    chapterId: "phy-9",
    question: "An astronomical refracting telescope has an objective lens of focal length $120\\,\\text{cm}$ and an eyepiece of focal length $4\\,\\text{cm}$. In normal adjustment (final image at infinity), the magnifying power and tube length of the telescope are respectively:",
    options: [
      "$30,\\; 116\\,\\text{cm}$",
      "$480,\\; 124\\,\\text{cm}$",
      "$30,\\; 124\\,\\text{cm}$",
      "$25,\\; 120\\,\\text{cm}$"
    ],
    correctIndex: 2,
    explanation: "In normal adjustment, magnifying power is $m = \\frac{f_o}{f_e} = \\frac{120}{4} = 30$ and the length of the telescope tube is $L = f_o + f_e = 120 + 4 = 124\\,\\text{cm}$.",
    difficulty: "Easy",
    topic: "Astronomical Telescope",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-33",
    subject: "physics",
    chapterId: "phy-9",
    question: "In a compound microscope, an object is placed at $2.5\\,\\text{cm}$ in front of an objective of focal length $2.0\\,\\text{cm}$. If the eyepiece has a focal length of $5.0\\,\\text{cm}$ and the final image is formed at infinity, the magnifying power of the microscope (for $D = 25\\,\\text{cm}$) is:",
    options: [
      "$16$",
      "$20$",
      "$24$",
      "$25$"
    ],
    correctIndex: 1,
    explanation: "For the objective, $\\frac{1}{v_o} = \\frac{1}{2.0} - \\frac{1}{2.5} = 0.1\\,\\text{cm}^{-1} \\implies v_o = 10\\,\\text{cm}$, so $|m_o| = \\frac{v_o}{|u_o|} = \\frac{10}{2.5} = 4$. With the final image at infinity, $m_e = \\frac{D}{f_e} = \\frac{25}{5} = 5$, giving $M = 4 \\times 5 = 20$.",
    difficulty: "Tricky",
    topic: "Compound Microscope",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-34",
    subject: "physics",
    chapterId: "phy-9",
    question: "A ray of light is incident at an angle $i$ on one face of a glass prism of refracting angle $A = 75^\\circ$ and refractive index $\\mu = \\sqrt{2}$. What is the minimum angle of incidence $i_{\\min}$ so that the ray can emerge from the second face without suffering total internal reflection?",
    options: [
      "$30^\\circ$",
      "$60^\\circ$",
      "$75^\\circ$",
      "$45^\\circ$"
    ],
    correctIndex: 3,
    explanation: "Critical angle is $i_c = \\sin^{-1}(1/\\sqrt{2}) = 45^\\circ$. For grazing emergence, $r_2 = i_c = 45^\\circ$, so $r_1 = A - r_2 = 75^\\circ - 45^\\circ = 30^\\circ$. By Snell's law, $\\sin i_{\\min} = \\sqrt{2}\\sin 30^\\circ = \\frac{1}{\\sqrt{2}} \\implies i_{\\min} = 45^\\circ$.",
    difficulty: "Moderate",
    topic: "Prism Critical Emergence Condition",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =========================================================================
  // Chapter 10: Wave Optics (phy-10) - 3 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-35",
    subject: "physics",
    chapterId: "phy-10",
    question: "In Young's double-slit experiment performed in air, the angular fringe width on a distant screen is $0.20^\\circ$ for light of wavelength $600\\,\\text{nm}$. If the entire setup is immersed in water of refractive index $\\mu = 4/3$, the new angular fringe width is:",
    options: [
      "$0.15^\\circ$",
      "$0.20^\\circ$",
      "$0.27^\\circ$",
      "$0.10^\\circ$"
    ],
    correctIndex: 0,
    explanation: "In a medium of refractive index $\\mu$, the wavelength decreases to $\\lambda' = \\lambda/\\mu$, so the angular fringe width $\\theta = \\lambda'/d$ becomes $\\theta_w = \\frac{\\theta_a}{\\mu} = \\frac{0.20^\\circ}{4/3} = 0.15^\\circ$.",
    difficulty: "Moderate",
    topic: "YDSE in Liquid Medium",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-36",
    subject: "physics",
    chapterId: "phy-10",
    question: "Unpolarized light in air is incident on a flat glass plate at the polarizing (Brewster) angle of $60^\\circ$. The angle of refraction inside the glass and the refractive index of the glass are respectively:",
    options: [
      "$60^\\circ,\\; \\sqrt{3}$",
      "$30^\\circ,\\; \\frac{1}{\\sqrt{3}}$",
      "$30^\\circ,\\; \\sqrt{3}$",
      "$45^\\circ,\\; 1.5$"
    ],
    correctIndex: 2,
    explanation: "At Brewster's angle, the reflected and refracted rays are perpendicular, so $i_p + r = 90^\\circ \\implies r = 30^\\circ$, and by Brewster's law $\\mu = \\tan i_p = \\tan 60^\\circ = \\sqrt{3}$.",
    difficulty: "Easy",
    topic: "Polarization & Brewster's Law",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-PHY-37",
    subject: "physics",
    chapterId: "phy-10",
    question: "Light of wavelength $600\\,\\text{nm}$ is incident normally on a single slit of width $0.2\\,\\text{mm}$, and the diffraction pattern is observed on a screen $1.5\\,\\text{m}$ away. The linear width of the central maximum (distance between first minima on either side) is:",
    options: [
      "$4.5\\,\\text{mm}$",
      "$9.0\\,\\text{mm}$",
      "$6.0\\,\\text{mm}$",
      "$18.0\\,\\text{mm}$"
    ],
    correctIndex: 1,
    explanation: "The linear width of the central diffraction maximum is $W = \\frac{2\\lambda D}{a} = \\frac{2 \\times (600 \\times 10^{-9}) \\times 1.5}{0.2 \\times 10^{-3}} = 9.0 \\times 10^{-3}\\,\\text{m} = 9.0\\,\\text{mm}$.",
    difficulty: "Tricky",
    topic: "Single-Slit Diffraction",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =========================================================================
  // Chapter 11: Dual Nature of Radiation and Matter (phy-11) - 3 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-38",
    subject: "physics",
    chapterId: "phy-11",
    question: "An electron and a proton have the same de Broglie wavelength $\\lambda$. The ratio of the kinetic energy of the electron to that of the proton ($K_e / K_p$) is:",
    options: [
      "$1 : 1$",
      "$m_e : m_p$",
      "$\\sqrt{m_p} : \\sqrt{m_e}$",
      "$m_p : m_e$"
    ],
    correctIndex: 3,
    explanation: "From $\\lambda = \\frac{h}{\\sqrt{2mK}}$, we have $K = \\frac{h^2}{2m\\lambda^2}$. For equal $\\lambda$, $K \\propto \\frac{1}{m}$, so $\\frac{K_e}{K_p} = \\frac{m_p}{m_e}$.",
    difficulty: "Moderate",
    topic: "de Broglie Wavelength",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-39",
    subject: "physics",
    chapterId: "phy-11",
    question: "In a photoelectric experiment, stopping potential $V_0$ is plotted against incident light frequency $\\nu$ for two metals $A$ and $B$ having work functions $\\phi_A = 2.1\\,\\text{eV}$ and $\\phi_B = 4.2\\,\\text{eV}$. The ratio of the slope of the $V_0\\text{--}\\nu$ graph for metal $A$ to that for metal $B$ is:",
    options: [
      "$1 : 1$",
      "$1 : 2$",
      "$2 : 1$",
      "$1 : 4$"
    ],
    correctIndex: 0,
    explanation: "From Einstein's equation $V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\phi_0}{e}$, the slope $\\frac{h}{e}$ is a universal constant independent of the metal, so the ratio is $1 : 1$.",
    difficulty: "Easy",
    topic: "Photoelectric Effect Graph",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-40",
    subject: "physics",
    chapterId: "phy-11",
    question: "Monochromatic radiation of wavelength $200\\,\\text{nm}$ is incident on a metal surface whose work function is $4.2\\,\\text{eV}$. Taking $hc = 1240\\,\\text{eV}\\cdot\\text{nm}$, the stopping potential for the emitted photoelectrons is:",
    options: [
      "$6.2\\,\\text{V}$",
      "$4.2\\,\\text{V}$",
      "$2.0\\,\\text{V}$",
      "$1.0\\,\\text{V}$"
    ],
    correctIndex: 2,
    explanation: "Incident photon energy is $E = \\frac{hc}{\\lambda} = \\frac{1240}{200} = 6.2\\,\\text{eV}$. Maximum kinetic energy is $eV_0 = E - \\phi_0 = 6.2 - 4.2 = 2.0\\,\\text{eV}$, so $V_0 = 2.0\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Einstein's Photoelectric Equation",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =========================================================================
  // Chapter 12: Atoms (phy-12) - 3 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-41",
    subject: "physics",
    chapterId: "phy-12",
    question: "An electron revolves in the third excited state of a hydrogen atom. According to de Broglie's explanation of Bohr's quantization condition, how many complete de Broglie standing waves fit along the circumference of this orbit?",
    options: [
      "$3$",
      "$4$",
      "$8$",
      "$16$"
    ],
    correctIndex: 1,
    explanation: "The third excited state corresponds to $n = 4$. From de Broglie's standing-wave condition $2\\pi r_n = n\\lambda$, exactly $4$ complete de Broglie wavelengths fit along the orbit circumference.",
    difficulty: "Easy",
    topic: "de Broglie Standing Waves in Bohr Orbit",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-42",
    subject: "physics",
    chapterId: "phy-12",
    question: "In a hydrogen atom, what is the minimum energy required to excite an electron from its first excited state ($n = 2$) to its third excited state ($n = 4$)? (Take ground state energy $E_1 = -13.6\\,\\text{eV}$)",
    options: [
      "$1.89\\,\\text{eV}$",
      "$10.20\\,\\text{eV}$",
      "$12.75\\,\\text{eV}$",
      "$2.55\\,\\text{eV}$"
    ],
    correctIndex: 3,
    explanation: "With $E_n = -\\frac{13.6}{n^2}\\,\\text{eV}$, we have $E_2 = -3.40\\,\\text{eV}$ and $E_4 = -0.85\\,\\text{eV}$. Thus the minimum excitation energy is $\\Delta E = E_4 - E_2 = -0.85 - (-3.40) = 2.55\\,\\text{eV}$.",
    difficulty: "Moderate",
    topic: "Hydrogen Excitation Energy",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-43",
    subject: "physics",
    chapterId: "phy-12",
    question: "When an electron in a hydrogen atom jumps from the $n = 3$ orbit to the $n = 1$ orbit, how do its kinetic energy ($K$) and electrostatic potential energy ($U$) change?",
    options: [
      "$K$ increases and $U$ decreases",
      "$K$ decreases and $U$ increases",
      "Both $K$ and $U$ increase",
      "Both $K$ and $U$ decrease"
    ],
    correctIndex: 0,
    explanation: "In the $n$-th Bohr orbit, $K_n = +\\frac{13.6}{n^2}\\,\\text{eV}$ and $U_n = -\\frac{27.2}{n^2}\\,\\text{eV}$. Going from $n = 3$ to $n = 1$, $K$ increases (becomes more positive) while $U$ decreases (becomes more negative).",
    difficulty: "Tricky",
    topic: "Energy in Bohr Orbit",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =========================================================================
  // Chapter 13: Nuclei (phy-13) - 3 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-44",
    subject: "physics",
    chapterId: "phy-13",
    question: "Two nuclei have mass numbers $27$ and $125$. The ratios of their nuclear radii $R_1 : R_2$ and their nuclear densities $\\rho_1 : \\rho_2$ are respectively:",
    options: [
      "$3 : 5,\\; 27 : 125$",
      "$9 : 25,\\; 1 : 1$",
      "$3 : 5,\\; 1 : 1$",
      "$27 : 125,\\; 1 : 1$"
    ],
    correctIndex: 2,
    explanation: "Nuclear radius $R = R_0 A^{1/3}$ gives $\\frac{R_1}{R_2} = \\left(\\frac{27}{125}\\right)^{1/3} = \\frac{3}{5}$. Nuclear density is independent of mass number $A$, so $\\rho_1 : \\rho_2 = 1 : 1$.",
    difficulty: "Easy",
    topic: "Nuclear Radius & Density",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-45",
    subject: "physics",
    chapterId: "phy-13",
    question: "A radioactive sample has a half-life of $12\\,\\text{hours}$. Starting from an initial activity of $640\\,\\text{Bq}$, after how much time will the activity drop to $40\\,\\text{Bq}$?",
    options: [
      "$36\\,\\text{hours}$",
      "$48\\,\\text{hours}$",
      "$60\\,\\text{hours}$",
      "$24\\,\\text{hours}$"
    ],
    correctIndex: 1,
    explanation: "Using $A = A_0 \\left(\\frac{1}{2}\\right)^n$, we have $\\frac{40}{640} = \\frac{1}{16} = \\left(\\frac{1}{2}\\right)^4$, so $n = 4$ half-lives. Elapsed time is $t = 4 \\times 12 = 48\\,\\text{hours}$.",
    difficulty: "Moderate",
    topic: "Radioactive Decay & Half-Life",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-46",
    subject: "physics",
    chapterId: "phy-13",
    question: "In a fission reaction, a parent nucleus of mass number $200$ and binding energy per nucleon $7.5\\,\\text{MeV}$ splits into two daughter nuclei, each of mass number $100$ and binding energy per nucleon $8.3\\,\\text{MeV}$. The energy released ($Q$-value) in this reaction is:",
    options: [
      "$80\\,\\text{MeV}$",
      "$320\\,\\text{MeV}$",
      "$16\\,\\text{MeV}$",
      "$160\\,\\text{MeV}$"
    ],
    correctIndex: 3,
    explanation: "$Q = \\text{BE}_{\\text{products}} - \\text{BE}_{\\text{reactant}} = (2 \\times 100 \\times 8.3) - (200 \\times 7.5) = 1660 - 1500 = 160\\,\\text{MeV}$.",
    difficulty: "Tricky",
    topic: "Binding Energy & Q-Value",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =========================================================================
  // Chapter 14: Semiconductor Electronics (phy-14) - 4 Questions
  // =========================================================================
  {
    id: "D20261217-PHY-47",
    subject: "physics",
    chapterId: "phy-14",
    question: "Which of the following correctly identifies the biasing conditions under which a photodiode and a Light Emitting Diode (LED) are normally operated?",
    options: [
      "Photodiode in reverse bias; LED in forward bias",
      "Photodiode in forward bias; LED in reverse bias",
      "Both photodiode and LED in forward bias",
      "Both photodiode and LED in reverse bias"
    ],
    correctIndex: 0,
    explanation: "A photodiode is operated in reverse bias so that fractional changes in reverse current caused by photogenerated minority carriers are easily detected, whereas an LED is operated in forward bias for radiative electron-hole recombination.",
    difficulty: "Moderate",
    topic: "Optoelectronic Junction Devices",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-48",
    subject: "physics",
    chapterId: "phy-14",
    question: "An AC mains supply of frequency $50\\,\\text{Hz}$ is fed to a centre-tapped full-wave rectifier using two silicon diodes. The fundamental ripple frequency of the rectified output voltage is:",
    options: [
      "$25\\,\\text{Hz}$",
      "$50\\,\\text{Hz}$",
      "$100\\,\\text{Hz}$",
      "$200\\,\\text{Hz}$"
    ],
    correctIndex: 2,
    explanation: "A full-wave rectifier produces two output pulses per AC input cycle, so the fundamental ripple frequency is $2f_{\\text{in}} = 2 \\times 50 = 100\\,\\text{Hz}$.",
    difficulty: "Easy",
    topic: "Full-Wave Rectifier",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-49",
    subject: "physics",
    chapterId: "phy-14",
    question: "Two inputs $A$ and $B$ are first inverted using two separate NOT gates (formed by shorting the inputs of NAND gates), and the resulting outputs are fed to a third NAND gate. The overall logic circuit behaves as:",
    options: [
      "An AND gate",
      "An OR gate",
      "A NOR gate",
      "An XOR gate"
    ],
    correctIndex: 1,
    explanation: "The output is $Y = \\overline{\\overline{A} \\cdot \\overline{B}}$. By De Morgan's theorem, $Y = \\overline{\\overline{A}} + \\overline{\\overline{B}} = A + B$, which is the Boolean expression for an OR gate.",
    difficulty: "Tricky",
    topic: "NAND Gate Combinations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-PHY-50",
    subject: "physics",
    chapterId: "phy-14",
    question: "Pure silicon has an intrinsic carrier concentration $n_i = 1.5 \\times 10^{16}\\,\\text{m}^{-3}$ at room temperature. It is doped with phosphorus atoms at a concentration of $4.5 \\times 10^{22}\\,\\text{m}^{-3}$. Assuming complete ionization, the hole concentration $n_h$ in the doped silicon is:",
    options: [
      "$1.5 \\times 10^{16}\\,\\text{m}^{-3}$",
      "$3.0 \\times 10^{6}\\,\\text{m}^{-3}$",
      "$4.5 \\times 10^{22}\\,\\text{m}^{-3}$",
      "$5.0 \\times 10^{9}\\,\\text{m}^{-3}$"
    ],
    correctIndex: 3,
    explanation: "Phosphorus is a pentavalent donor, so $n_e \\approx N_d = 4.5 \\times 10^{22}\\,\\text{m}^{-3}$. By the mass action law $n_e n_h = n_i^2$, $n_h = \\frac{(1.5 \\times 10^{16})^2}{4.5 \\times 10^{22}} = \\frac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = 5.0 \\times 10^9\\,\\text{m}^{-3}$.",
    difficulty: "Moderate",
    topic: "Extrinsic Semiconductors",
    source: "Self-Made GUJCET 2027 Expected"
  }
];
