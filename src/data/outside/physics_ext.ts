import { Question } from '../../types/exam';

export const OUTSIDE_PHYSICS_EXT: Question[] = [
  // =========================================================================
  // Chapter 1: Electric Charges and Fields (phy-1)
  // =========================================================================
  {
    id: "OUT-PHY-01-07",
    subject: "physics",
    chapterId: "phy-1",
    question: "Three identical isolated metal spheres $A$, $B$, and $C$ initially carry charges $+8Q$, $-2Q$, and $0$ respectively. First sphere $A$ touches sphere $C$ and is separated; then sphere $B$ touches sphere $C$ and is separated. What is the final charge on sphere $C$?",
    options: [
      "$+Q$",
      "$+2Q$",
      "$+3Q$",
      "$-Q$"
    ],
    correctIndex: 0,
    explanation: "When identical conducting spheres touch, total charge divides equally between them. After $A$ ($+8Q$) touches $C$ ($0$), each gets $\\frac{8Q + 0}{2} = +4Q$. Next, when $B$ ($-2Q$) touches $C$ ($+4Q$), each gets $\\frac{-2Q + 4Q}{2} = +Q$.",
    difficulty: "Easy",
    topic: "Charge Conservation & Conduction",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-01-08",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electric dipole of dipole moment $\\vec{p}$ is placed in a uniform electric field $\\vec{E}$. When the angle between $\\vec{p}$ and $\\vec{E}$ is $180^\\circ$, the torque $\\tau$ and net force $F$ acting on the dipole are respectively:",
    options: [
      "$\\tau = pE,\\; F = 0$",
      "$\\tau = 0,\\; F = 0$ (unstable equilibrium)",
      "$\\tau = 0,\\; F = 0$ (stable equilibrium)",
      "$\\tau = 0,\\; F = 2qE$"
    ],
    correctIndex: 1,
    explanation: "In a uniform electric field, the forces $+q\\vec{E}$ and $-q\\vec{E}$ on the two charges are equal and opposite, so the net force $F = 0$. The torque is $\\tau = pE\\sin 180^\\circ = 0$. Because potential energy $U = -pE\\cos 180^\\circ = +pE$ is maximum, this orientation is unstable equilibrium.",
    difficulty: "Easy",
    topic: "Electric Dipole in Uniform Field",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-01-09",
    subject: "physics",
    chapterId: "phy-1",
    question: "A point charge $+q$ is located at the centre of a closed Gaussian sphere of radius $R$. If the radius of the Gaussian sphere is tripled to $3R$, how does the total outward electric flux $\\Phi_E$ through the sphere change?",
    options: [
      "Decreases to $\\frac{1}{9}\\Phi_E$",
      "Increases to $3\\Phi_E$",
      "Remains unchanged",
      "Decreases to $\\frac{1}{3}\\Phi_E$"
    ],
    correctIndex: 2,
    explanation: "By Gauss's law, the total electric flux through any closed surface depends only on the enclosed charge: $\\Phi_E = \\frac{q}{\\varepsilon_0}$. Changing the radius of the Gaussian sphere does not alter the enclosed charge, so the flux remains unchanged.",
    difficulty: "Easy",
    topic: "Gauss's Law",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-01-10",
    subject: "physics",
    chapterId: "phy-1",
    question: "Three identical point charges, each $+q$, are placed at the three vertices of an equilateral triangle of side $a$ in vacuum. What is the magnitude of the net electrostatic force acting on any one of the charges?",
    options: [
      "$\\frac{q^2}{4\\pi\\varepsilon_0 a^2}$",
      "$\\frac{2q^2}{4\\pi\\varepsilon_0 a^2}$",
      "$\\frac{q^2}{2\\pi\\varepsilon_0 a^2}$",
      "$\\frac{\\sqrt{3}q^2}{4\\pi\\varepsilon_0 a^2}$"
    ],
    correctIndex: 3,
    explanation: "Any chosen charge experiences two repulsive forces of equal magnitude $F = \\frac{q^2}{4\\pi\\varepsilon_0 a^2}$ inclined at $60^\\circ$ to each other. Their resultant is $F_{\\text{net}} = \\sqrt{F^2 + F^2 + 2F^2\\cos 60^\\circ} = \\sqrt{3}F = \\frac{\\sqrt{3}q^2}{4\\pi\\varepsilon_0 a^2}$.",
    difficulty: "Moderate",
    topic: "Coulomb's Law & Superposition",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-01-11",
    subject: "physics",
    chapterId: "phy-1",
    question: "At a large distance $r$ from the centre of a short electric dipole, the electric field on its axial line is $\\vec{E}_1$. What is the electric field $\\vec{E}_2$ at a point on its equatorial line at distance $2r$ from the dipole centre?",
    options: [
      "$-\\frac{\\vec{E}_1}{16}$",
      "$+\\frac{\\vec{E}_1}{16}$",
      "$-\\frac{\\vec{E}_1}{8}$",
      "$-\\frac{\\vec{E}_1}{4}$"
    ],
    correctIndex: 0,
    explanation: "For a short dipole, $\\vec{E}_1 = \\frac{2k\\vec{p}}{r^3}$ along $\\vec{p}$, while on the equatorial line at distance $2r$, $\\vec{E}_2 = -\\frac{k\\vec{p}}{(2r)^3} = -\\frac{k\\vec{p}}{8r^3} = -\\frac{\\vec{E}_1}{16}$.",
    difficulty: "Moderate",
    topic: "Electric Dipole Field",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-01-12",
    subject: "physics",
    chapterId: "phy-1",
    question: "A point charge $q = 8.854\\,\\mu\\text{C}$ is held at a height $\\frac{a}{2}$ directly above the centre of a horizontal square of side $a$. What is the electric flux passing through the square? (Take $\\varepsilon_0 = 8.854 \\times 10^{-12}\\,\\text{C}^2\\text{N}^{-1}\\text{m}^{-2}$)",
    options: [
      "$1.0 \\times 10^6\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$",
      "$1.67 \\times 10^5\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$",
      "$3.33 \\times 10^5\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$",
      "$5.0 \\times 10^5\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$"
    ],
    correctIndex: 1,
    explanation: "Imagine a cube of side $a$ surrounding the charge $q$ at its centre, so the given square forms one of the six symmetric faces. By Gauss's law, the flux through one face is $\\Phi = \\frac{q}{6\\varepsilon_0} = \\frac{8.854 \\times 10^{-6}}{6 \\times 8.854 \\times 10^{-12}} = \\frac{10^6}{6} \\approx 1.67 \\times 10^5\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$.",
    difficulty: "Moderate",
    topic: "Gauss's Law Symmetry",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-01-13",
    subject: "physics",
    chapterId: "phy-1",
    question: "A thin circular ring of radius $R$ carries a uniform total charge $+Q$. At what distance $x$ along its axis from the centre of the ring is the magnitude of the electric field maximum?",
    options: [
      "$x = R$",
      "$x = \\frac{R}{2}$",
      "$x = \\frac{R}{\\sqrt{2}}$",
      "$x = \\sqrt{2}R$"
    ],
    correctIndex: 2,
    explanation: "The axial electric field of a uniformly charged ring is $E(x) = \\frac{kQx}{(R^2 + x^2)^{3/2}}$. Setting $\\frac{dE}{dx} = 0$ gives $(R^2 + x^2) - 3x^2 = 0 \\implies 2x^2 = R^2$, so $x = \\frac{R}{\\sqrt{2}}$.",
    difficulty: "Moderate",
    topic: "Electric Field of Charged Ring",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-01-14",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two free point charges $+4q$ and $+q$ are separated by a distance $d$. A third point charge $Q$ is placed on the line joining them such that all three charges remain in static equilibrium. What must be the value and position of $Q$ measured from $+4q$?",
    options: [
      "$Q = +\\frac{4q}{9}$ at $\\frac{2d}{3}$ from $+4q$",
      "$Q = -\\frac{4q}{9}$ at $\\frac{d}{3}$ from $+4q$",
      "$Q = -\\frac{2q}{3}$ at $\\frac{2d}{3}$ from $+4q$",
      "$Q = -\\frac{4q}{9}$ at $\\frac{2d}{3}$ from $+4q$"
    ],
    correctIndex: 3,
    explanation: "For $Q$ to be in equilibrium, it must lie between $+4q$ and $+q$ at distance $x$ from $+4q$ such that $\\frac{4q}{x^2} = \\frac{q}{(d-x)^2} \\implies 2(d-x) = x \\implies x = \\frac{2d}{3}$. For $+q$ to also be in equilibrium, $Q$ must be negative and $\\frac{4q^2}{d^2} = \\frac{q|Q|}{(d/3)^2} = \\frac{9q|Q|}{d^2}$, yielding $Q = -\\frac{4q}{9}$.",
    difficulty: "Tricky",
    topic: "Electrostatic Equilibrium of System",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-01-15",
    subject: "physics",
    chapterId: "phy-1",
    question: "A long solid insulating cylinder of radius $a$ carries a uniform volume charge density $\\rho$, and is surrounded coaxially by a thin grounded conducting cylindrical shell of radius $b$ ($b > a$). What is the magnitude of the electric field at a radial distance $r$ where $a < r < b$?",
    options: [
      "$\\frac{\\rho a^2}{2\\varepsilon_0 r}$",
      "$\\frac{\\rho r}{2\\varepsilon_0}$",
      "$\\frac{\\rho(r^2 - a^2)}{2\\varepsilon_0 r}$",
      "$0$"
    ],
    correctIndex: 0,
    explanation: "Consider a coaxial Gaussian cylinder of radius $r$ ($a < r < b$) and length $L$. The enclosed charge is $q_{\\text{enc}} = \\rho(\\pi a^2 L)$. Applying Gauss's law, $E(2\\pi r L) = \\frac{\\rho\\pi a^2 L}{\\varepsilon_0}$, which gives $E = \\frac{\\rho a^2}{2\\varepsilon_0 r}$.",
    difficulty: "Tricky",
    topic: "Gauss's Law (Cylindrical Symmetry)",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-01-16",
    subject: "physics",
    chapterId: "phy-1",
    question: "A closed right circular cylinder of cross-sectional area $A = 0.02\\,\\text{m}^2$ has its axis along the $+x$-axis with its flat circular end faces at $x = 0.5\\,\\text{m}$ and $x = 1.0\\,\\text{m}$. If the electric field in this region is $\\vec{E} = (200x^2)\\hat{i}\\,\\text{N/C}$, what is the net charge enclosed inside the cylinder?",
    options: [
      "$2.0\\,\\varepsilon_0$",
      "$3.0\\,\\varepsilon_0$",
      "$4.0\\,\\varepsilon_0$",
      "$5.0\\,\\varepsilon_0$"
    ],
    correctIndex: 1,
    explanation: "Flux through the curved surface is zero because $\\vec{E}$ is parallel to the axis. At the left face ($x = 0.5\\,\\text{m}$), $\\Phi_1 = -E(0.5)A = -200(0.25)(0.02) = -1.0\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$. At the right face ($x = 1.0\\,\\text{m}$), $\\Phi_2 = +E(1.0)A = +200(1.0)(0.02) = +4.0\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$. Net flux is $\\Phi = 3.0\\,\\text{N}\\cdot\\text{m}^2/\\text{C}$, so $q_{\\text{enc}} = \\varepsilon_0\\Phi = 3.0\\,\\varepsilon_0$.",
    difficulty: "Tricky",
    topic: "Gauss's Law in Non-Uniform Field",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 2: Electrostatic Potential and Capacitance (phy-2)
  // =========================================================================
  {
    id: "OUT-PHY-02-07",
    subject: "physics",
    chapterId: "phy-2",
    question: "Which of the following statements is ALWAYS true for equipotential surfaces in an electrostatic field?",
    options: [
      "Two equipotential surfaces can intersect wherever the electric field is non-zero.",
      "Equipotential surfaces are always concentric spheres regardless of the charge distribution.",
      "Zero work is done by the electrostatic field in moving a test charge between any two points on the same equipotential surface.",
      "The electric field vector at any point is tangential to the equipotential surface passing through that point."
    ],
    correctIndex: 2,
    explanation: "Every point on an equipotential surface has the same electric potential ($\\Delta V = 0$), so the electrostatic work $W = q\\Delta V = 0$. Electric field lines are always perpendicular (normal) to equipotential surfaces, and two surfaces with different potentials can never intersect.",
    difficulty: "Easy",
    topic: "Equipotential Surfaces",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-02-08",
    subject: "physics",
    chapterId: "phy-2",
    question: "What is the electrostatic capacitance of an isolated conducting sphere of radius $9\\,\\text{cm}$ placed in air? (Take $\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\,\\text{N}\\cdot\\text{m}^2\\text{C}^{-2}$)",
    options: [
      "$1\\,\\text{pF}$",
      "$9\\,\\text{pF}$",
      "$100\\,\\text{pF}$",
      "$10\\,\\text{pF}$"
    ],
    correctIndex: 3,
    explanation: "The capacitance of an isolated conducting sphere of radius $R$ in air is $C = 4\\pi\\varepsilon_0 R = \\frac{0.09}{9 \\times 10^9} = 10^{-11}\\,\\text{F} = 10\\,\\text{pF}$.",
    difficulty: "Easy",
    topic: "Capacitance of Spherical Conductor",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-02-09",
    subject: "physics",
    chapterId: "phy-2",
    question: "A hollow conducting spherical shell of radius $12\\,\\text{cm}$ carries a total charge of $+2.4\\,\\mu\\text{C}$. If the electrostatic potential on its surface is $V_0$, what is the potential at an interior point $4\\,\\text{cm}$ from its centre?",
    options: [
      "$V_0$",
      "$3V_0$",
      "$\\frac{V_0}{3}$",
      "$0$"
    ],
    correctIndex: 0,
    explanation: "Inside a uniformly charged conducting spherical shell, the electric field is zero everywhere ($E = 0$). Because $E = -\\frac{dV}{dr} = 0$, the electrostatic potential remains constant throughout the interior and equals the surface potential $V_0$.",
    difficulty: "Easy",
    topic: "Electrostatic Potential of Conductors",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-02-10",
    subject: "physics",
    chapterId: "phy-2",
    question: "A short electric dipole has dipole moment $p = 2 \\times 10^{-8}\\,\\text{C}\\cdot\\text{m}$. What is the electric potential at a point located $30\\,\\text{cm}$ from the centre of the dipole along a line making an angle of $60^\\circ$ with the dipole axis? (Take $\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\,\\text{N}\\cdot\\text{m}^2\\text{C}^{-2}$)",
    options: [
      "$500\\,\\text{V}$",
      "$1000\\,\\text{V}$",
      "$2000\\,\\text{V}$",
      "$1732\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "For a short dipole, $V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2} = \\frac{9 \\times 10^9 \\times 2 \\times 10^{-8} \\times \\cos 60^\\circ}{(0.3)^2} = \\frac{180 \\times 0.5}{0.09} = 1000\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Potential due to Electric Dipole",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-02-11",
    subject: "physics",
    chapterId: "phy-2",
    question: "Five identical capacitors, each of capacitance $4\\,\\mu\\text{F}$, are connected in a Wheatstone bridge configuration $ACBD$, where $C_{AC} = C_{CB} = C_{AD} = C_{DB} = 4\\,\\mu\\text{F}$ and the central bridge capacitor $C_{CD} = 4\\,\\mu\\text{F}$ connects $C$ and $D$. What is the equivalent capacitance between terminals $A$ and $B$?",
    options: [
      "$2\\,\\mu\\text{F}$",
      "$8\\,\\mu\\text{F}$",
      "$4\\,\\mu\\text{F}$",
      "$5\\,\\mu\\text{F}$"
    ],
    correctIndex: 2,
    explanation: "Since $\\frac{C_{AC}}{C_{CB}} = \\frac{C_{AD}}{C_{DB}} = 1$, the bridge is balanced and nodes $C$ and $D$ remain at the same potential. No charge enters $C_{CD}$, leaving two parallel branches of two $4\\,\\mu\\text{F}$ capacitors in series. Each branch has capacitance $2\\,\\mu\\text{F}$, so $C_{\\text{eq}} = 2 + 2 = 4\\,\\mu\\text{F}$.",
    difficulty: "Moderate",
    topic: "Combination of Capacitors",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-02-12",
    subject: "physics",
    chapterId: "phy-2",
    question: "Two capacitors $C_1 = 2\\,\\mu\\text{F}$ (maximum safe voltage rating $200\\,\\text{V}$) and $C_2 = 4\\,\\mu\\text{F}$ (maximum safe voltage rating $150\\,\\text{V}$) are connected in series. What is the maximum safe DC voltage that can be applied across this series combination?",
    options: [
      "$350\\,\\text{V}$",
      "$200\\,\\text{V}$",
      "$250\\,\\text{V}$",
      "$300\\,\\text{V}$"
    ],
    correctIndex: 3,
    explanation: "The maximum allowable charges are $Q_{1,\\max} = C_1 V_{1,\\max} = 400\\,\\mu\\text{C}$ and $Q_{2,\\max} = C_2 V_{2,\\max} = 600\\,\\mu\\text{C}$. In series both carry equal charge, so the circuit limit is $Q_{\\max} = 400\\,\\mu\\text{C}$. The corresponding voltages are $V_1 = 200\\,\\text{V}$ and $V_2 = \\frac{400}{4} = 100\\,\\text{V}$, giving $V_{\\max} = 300\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Series Capacitors & Voltage Rating",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-02-13",
    subject: "physics",
    chapterId: "phy-2",
    question: "Four point charges $+q, -q, +q$, and $-q$ are placed sequentially at the four corners of a square of side $a$. What is the total electrostatic potential energy of this four-charge system?",
    options: [
      "$-\\frac{q^2}{4\\pi\\varepsilon_0 a}(4 - \\sqrt{2})$",
      "$-\\frac{q^2}{4\\pi\\varepsilon_0 a}(4 + \\sqrt{2})$",
      "$+\\frac{q^2}{4\\pi\\varepsilon_0 a}(4 - \\sqrt{2})$",
      "$-\\frac{2q^2}{4\\pi\\varepsilon_0 a}(2 - \\sqrt{2})$"
    ],
    correctIndex: 0,
    explanation: "There are $4$ adjacent pairs of opposite charges separated by $a$, contributing $-4\\frac{kq^2}{a}$, and $2$ diagonal pairs of like charges separated by $\\sqrt{2}a$, contributing $+2\\frac{kq^2}{\\sqrt{2}a} = +\\frac{\\sqrt{2}kq^2}{a}$. Summing gives $U = -\\frac{q^2}{4\\pi\\varepsilon_0 a}(4 - \\sqrt{2})$.",
    difficulty: "Moderate",
    topic: "Electrostatic Potential Energy",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-02-14",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate air capacitor of plate area $A$, plate separation $d$, and capacitance $C_0$ is filled completely with two dielectric slabs of dielectric constants $K_1 = 2$ and $K_2 = 6$, each occupying half of the plate area ($A/2$) and the full plate separation $d$. What is the ratio $\\frac{C}{C_0}$ of the new capacitance to the original capacitance?",
    options: [
      "$3$",
      "$4$",
      "$8$",
      "$\\frac{3}{2}$"
    ],
    correctIndex: 1,
    explanation: "Since both halves experience the same potential difference across thickness $d$, they act as two capacitors in parallel, each of area $A/2$: $C = \\frac{K_1\\varepsilon_0(A/2)}{d} + \\frac{K_2\\varepsilon_0(A/2)}{d} = \\frac{K_1 + K_2}{2}C_0 = \\frac{2 + 6}{2}C_0 = 4C_0$.",
    difficulty: "Tricky",
    topic: "Parallel Plate Capacitor with Dielectrics",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-02-15",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate air capacitor of plate area $A$ carries charges $+Q$ and $-Q$ on its two plates. What is the magnitude of the attractive electrostatic force between the two plates?",
    options: [
      "$\\frac{Q^2}{A\\varepsilon_0}$",
      "$\\frac{Q^2}{4A\\varepsilon_0}$",
      "$\\frac{Q^2}{2A\\varepsilon_0}$",
      "$\\frac{2Q^2}{A\\varepsilon_0}$"
    ],
    correctIndex: 2,
    explanation: "Each plate produces a uniform electric field $E_1 = \\frac{\\sigma}{2\\varepsilon_0} = \\frac{Q}{2A\\varepsilon_0}$ at the position of the other plate. Thus the force exerted on the plate of charge $Q$ is $F = Q E_1 = \\frac{Q^2}{2A\\varepsilon_0}$.",
    difficulty: "Tricky",
    topic: "Energy & Force in Parallel Plate Capacitor",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-02-16",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate air capacitor of capacitance $C_0$ is connected to an ideal battery of constant EMF $V$. Keeping the battery connected, an external agent slowly pulls the plates apart until the plate separation doubles. What is the mechanical work $W_{\\text{ext}}$ done by the external agent?",
    options: [
      "$+\\frac{1}{2}C_0 V^2$",
      "$-\\frac{1}{4}C_0 V^2$",
      "$-\\frac{1}{2}C_0 V^2$",
      "$+\\frac{1}{4}C_0 V^2$"
    ],
    correctIndex: 3,
    explanation: "When separation doubles, $C_f = \\frac{C_0}{2}$, so stored energy changes by $\\Delta U = \\frac{1}{2}\\left(\\frac{C_0}{2}\\right)V^2 - \\frac{1}{2}C_0 V^2 = -\\frac{1}{4}C_0 V^2$. Charge $\\Delta Q = C_f V - C_0 V = -\\frac{1}{2}C_0 V$ flows back into the battery, so $W_{\\text{battery}} = \\Delta Q\\cdot V = -\\frac{1}{2}C_0 V^2$. By energy conservation, $W_{\\text{ext}} = \\Delta U - W_{\\text{battery}} = -\\frac{1}{4}C_0 V^2 - (-\\frac{1}{2}C_0 V^2) = +\\frac{1}{4}C_0 V^2$.",
    difficulty: "Tricky",
    topic: "Work & Energy Conservation in Capacitors",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 3: Current Electricity (phy-3)
  // =========================================================================
  {
    id: "OUT-PHY-03-07",
    subject: "physics",
    chapterId: "phy-3",
    question: "The electric current through a cross-section of a wire varies with time $t$ (in seconds) as $I(t) = (2 + 3t^2)\\,\\text{A}$. How much total electric charge flows through that cross-section between $t = 0$ and $t = 2\\,\\text{s}$?",
    options: [
      "$12\\,\\text{C}$",
      "$10\\,\\text{C}$",
      "$14\\,\\text{C}$",
      "$8\\,\\text{C}$"
    ],
    correctIndex: 0,
    explanation: "The total charge transferred is $Q = \\int_0^2 I(t)\\,dt = \\int_0^2 (2 + 3t^2)\\,dt = \\left[2t + t^3\\right]_0^2 = 4 + 8 = 12\\,\\text{C}$.",
    difficulty: "Easy",
    topic: "Electric Current",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-03-08",
    subject: "physics",
    chapterId: "phy-3",
    question: "In terms of free electron number density $n$, electron mass $m$, electron charge $e$, and average relaxation time $\\tau$, the electrical resistivity $\\rho$ of a metallic conductor is given by:",
    options: [
      "$\\frac{ne^2\\tau}{m}$",
      "$\\frac{m}{ne^2\\tau}$",
      "$\\frac{m\\tau}{ne^2}$",
      "$\\frac{me}{n\\tau^2}$"
    ],
    correctIndex: 1,
    explanation: "From the Drude model, electrical conductivity is $\\sigma = \\frac{ne^2\\tau}{m}$, so electrical resistivity is its reciprocal: $\\rho = \\frac{1}{\\sigma} = \\frac{m}{ne^2\\tau}$.",
    difficulty: "Easy",
    topic: "Drift Velocity & Resistivity",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-03-09",
    subject: "physics",
    chapterId: "phy-3",
    question: "Which of the following elements exhibits a strongly non-linear $V$-$I$ characteristic (does NOT obey Ohm's law) even at constant ambient temperature?",
    options: [
      "Standard manganin wire resistor",
      "Constantan laboratory coil",
      "Gallium arsenide ($\\text{GaAs}$) semiconductor diode",
      "Pure copper wire carrying small steady currents at $20^\\circ\\text{C}$"
    ],
    correctIndex: 2,
    explanation: "Semiconductor devices such as $\\text{GaAs}$ diodes have non-linear $V$-$I$ curves (and $\\text{GaAs}$ even shows a negative differential resistance region), violating Ohm's law even at fixed temperature.",
    difficulty: "Easy",
    topic: "Limitations of Ohm's Law",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-03-10",
    subject: "physics",
    chapterId: "phy-3",
    question: "A uniform solid rectangular metallic block has dimensions $1\\,\\text{cm} \\times 2\\,\\text{cm} \\times 4\\,\\text{cm}$. What is the ratio of its maximum resistance $R_{\\max}$ to its minimum resistance $R_{\\min}$ measured between opposite parallel faces?",
    options: [
      "$4 : 1$",
      "$8 : 1$",
      "$12 : 1$",
      "$16 : 1$"
    ],
    correctIndex: 3,
    explanation: "Using $R = \\rho\\frac{L}{A}$, $R_{\\max}$ occurs along the longest length $L = 4\\,\\text{cm}$ with smallest area $A = 1 \\times 2 = 2\\,\\text{cm}^2$, giving $R_{\\max} = 2\\rho\\,\\text{cm}^{-1}$. $R_{\\min}$ occurs along $L = 1\\,\\text{cm}$ with largest area $A = 2 \\times 4 = 8\\,\\text{cm}^2$, giving $R_{\\min} = \\frac{\\rho}{8}\\,\\text{cm}^{-1}$. Hence $\\frac{R_{\\max}}{R_{\\min}} = \\frac{2}{1/8} = 16 : 1$.",
    difficulty: "Moderate",
    topic: "Resistance & Geometry",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-03-11",
    subject: "physics",
    chapterId: "phy-3",
    question: "$24$ identical cells, each of EMF $1.5\\,\\text{V}$ and internal resistance $r = 0.5\\,\\Omega$, are arranged in $m$ parallel rows with $n$ cells in series in each row ($mn = 24$) to deliver maximum current through an external load $R = 3\\,\\Omega$. What are the values of $n$ and $m$?",
    options: [
      "$n = 12,\\; m = 2$",
      "$n = 8,\\; m = 3$",
      "$n = 6,\\; m = 4$",
      "$n = 24,\\; m = 1$"
    ],
    correctIndex: 0,
    explanation: "For maximum current in mixed grouping, the equivalent internal resistance must equal the external resistance: $\\frac{nr}{m} = R \\implies \\frac{0.5n}{m} = 3 \\implies n = 6m$. Since $mn = 24$, we get $6m^2 = 24 \\implies m = 2$ and $n = 12$.",
    difficulty: "Moderate",
    topic: "Mixed Grouping of Cells",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-03-12",
    subject: "physics",
    chapterId: "phy-3",
    question: "A $100\\,\\text{W}, 220\\,\\text{V}$ electric heater and a $400\\,\\text{W}, 220\\,\\text{V}$ electric heater are connected in parallel across a $110\\,\\text{V}$ DC supply. What is the total electrical power dissipated by both heaters together?",
    options: [
      "$250\\,\\text{W}$",
      "$125\\,\\text{W}$",
      "$100\\,\\text{W}$",
      "$500\\,\\text{W}$"
    ],
    correctIndex: 1,
    explanation: "In parallel across $220\\,\\text{V}$, the combined rated power would be $P_{\\text{rated}} = 100 + 400 = 500\\,\\text{W}$. Since $P = \\frac{V^2}{R} \\propto V^2$ and the applied voltage is halved ($110\\,\\text{V} = \\frac{220}{2}\\,\\text{V}$), total power reduces by a factor of $4$: $P = \\frac{500}{4} = 125\\,\\text{W}$.",
    difficulty: "Moderate",
    topic: "Electrical Power",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-03-13",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a single-loop circuit $ABCDA$, an ideal $20\\,\\text{V}$ cell (positive terminal at $A$, negative at $D$) is connected to a $4\\,\\Omega$ resistor between $A$ and $B$, a $6\\,\\Omega$ resistor between $B$ and $C$, and an ideal $10\\,\\text{V}$ cell between $C$ and $D$ (positive terminal at $C$, negative at $D$). If node $D$ is grounded ($V_D = 0\\,\\text{V}$), what is the electric potential at node $B$?",
    options: [
      "$12\\,\\text{V}$",
      "$14\\,\\text{V}$",
      "$16\\,\\text{V}$",
      "$18\\,\\text{V}$"
    ],
    correctIndex: 2,
    explanation: "With $V_D = 0\\,\\text{V}$, $V_A = +20\\,\\text{V}$ and $V_C = +10\\,\\text{V}$. The loop current flowing from $A$ through $B$ to $C$ is $I = \\frac{20 - 10}{4 + 6} = 1\\,\\text{A}$. Therefore, $V_B = V_A - I(4\\,\\Omega) = 20 - 4 = 16\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Kirchhoff's Loop Rule",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-03-14",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a meter bridge experiment with a $100\\,\\text{cm}$ uniform wire, the null point is found at $l_1 = 40\\,\\text{cm}$ from the left end with an unknown resistor $X$ in the left gap and resistor $Y$ in the right gap. When a $10\\,\\Omega$ resistor is connected in series with $X$, the null point shifts to $l_2 = 60\\,\\text{cm}$ from the left end. What is the resistance $X$?",
    options: [
      "$12\\,\\Omega$",
      "$6\\,\\Omega$",
      "$10\\,\\Omega$",
      "$8\\,\\Omega$"
    ],
    correctIndex: 3,
    explanation: "Initially, $\\frac{X}{Y} = \\frac{40}{60} = \\frac{2}{3} \\implies Y = \\frac{3}{2}X$. After adding $10\\,\\Omega$ in series with $X$, $\\frac{X + 10}{Y} = \\frac{60}{40} = \\frac{3}{2} \\implies X + 10 = \\frac{3}{2}Y = \\frac{9}{4}X$. Thus $\\frac{5}{4}X = 10 \\implies X = 8\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Meter Bridge",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-03-15",
    subject: "physics",
    chapterId: "phy-3",
    question: "An infinite resistor ladder is formed by repeating sections, where each section consists of a $2\\,\\Omega$ series resistor along the top rail followed by a $2\\,\\Omega$ shunt resistor across the two rails. What is the equivalent resistance between the input terminals of the infinite ladder?",
    options: [
      "$(1 + \\sqrt{5})\\,\\Omega$",
      "$(\\sqrt{5} - 1)\\,\\Omega$",
      "$(2 + \\sqrt{3})\\,\\Omega$",
      "$4\\,\\Omega$"
    ],
    correctIndex: 0,
    explanation: "Because the ladder is infinite, removing the first section leaves the remaining network with the same equivalent resistance $R_{\\text{eq}}$. Thus $R_{\\text{eq}} = 2 + \\frac{2R_{\\text{eq}}}{2 + R_{\\text{eq}}}$, which simplifies to $R_{\\text{eq}}^2 - 2R_{\\text{eq}} - 4 = 0$. Taking the positive root gives $R_{\\text{eq}} = \\frac{2 + \\sqrt{20}}{2} = (1 + \\sqrt{5})\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Infinite Resistor Networks",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-03-16",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two resistors $R_1$ and $R_2$ have temperature coefficients of resistance $\\alpha_1 = +0.004\\,\\text{K}^{-1}$ and $\\alpha_2 = -0.001\\,\\text{K}^{-1}$ respectively at $0^\\circ\\text{C}$. If their series combination must have an equivalent resistance independent of small temperature changes, what should be the ratio $\\frac{R_1}{R_2}$ at $0^\\circ\\text{C}$?",
    options: [
      "$4 : 1$",
      "$1 : 4$",
      "$1 : 2$",
      "$2 : 1$"
    ],
    correctIndex: 1,
    explanation: "The series resistance at temperature change $\\Delta T$ is $R_s = (R_1 + R_2) + (R_1\\alpha_1 + R_2\\alpha_2)\\Delta T$. For $R_s$ to remain constant, $R_1\\alpha_1 + R_2\\alpha_2 = 0 \\implies \\frac{R_1}{R_2} = -\\frac{\\alpha_2}{\\alpha_1} = \\frac{0.001}{0.004} = \\frac{1}{4}$.",
    difficulty: "Tricky",
    topic: "Temperature Dependence of Resistance",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 4: Moving Charges and Magnetism (phy-4)
  // =========================================================================
  {
    id: "OUT-PHY-04-07",
    subject: "physics",
    chapterId: "phy-4",
    question: "A particle of mass $m$ and charge $+q$ enters a region of uniform magnetic field $\\vec{B}$ with initial speed $v_0$. Neglecting radiation losses, after moving inside the magnetic field for time $t$, its speed $v$ satisfies:",
    options: [
      "$v > v_0$ because the magnetic force accelerates the charge",
      "$v < v_0$ because the magnetic force opposes motion",
      "$v = v_0$ because the magnetic force is always perpendicular to velocity",
      "$v = v_0\\cos\\theta$ where $\\theta$ is the angle between $\\vec{v}_0$ and $\\vec{B}$"
    ],
    correctIndex: 2,
    explanation: "The magnetic Lorentz force $\\vec{F}_m = q(\\vec{v} \\times \\vec{B})$ is always perpendicular to the instantaneous velocity $\\vec{v}$, so it does zero mechanical work ($\\vec{F}_m \\cdot \\vec{v} = 0$). Hence kinetic energy and speed remain strictly constant: $v = v_0$.",
    difficulty: "Easy",
    topic: "Lorentz Magnetic Force",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-04-08",
    subject: "physics",
    chapterId: "phy-4",
    question: "A proton moves in a circular path perpendicular to a uniform magnetic field $B$ with time period $T$. If the kinetic energy of the proton is quadrupled while keeping $B$ unchanged, the new time period of revolution will be:",
    options: [
      "$2T$",
      "$4T$",
      "$\\frac{T}{2}$",
      "$T$"
    ],
    correctIndex: 3,
    explanation: "In a uniform magnetic field, the cyclotron time period is $T = \\frac{2\\pi m}{qB}$, which is independent of the particle's speed, orbital radius, and kinetic energy (non-relativistic). Thus the period remains $T$.",
    difficulty: "Easy",
    topic: "Cyclotron Time Period",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-04-09",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two long straight parallel conductors $P$ and $Q$ carry steady currents $I_1$ and $I_2$ ($I_1 \\ne I_2$) in opposite directions. The magnetic force between the two wires is:",
    options: [
      "Repulsive, with equal magnitude on both wires",
      "Attractive, with equal magnitude on both wires",
      "Repulsive, with a larger force on the wire carrying the smaller current",
      "Zero, because their magnetic fields cancel"
    ],
    correctIndex: 0,
    explanation: "Parallel conductors carrying currents in opposite directions repel each other. By Newton's third law (and symmetrically from $F/L = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$), the force magnitude acting on each wire is identical.",
    difficulty: "Easy",
    topic: "Force Between Parallel Currents",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-04-10",
    subject: "physics",
    chapterId: "phy-4",
    question: "A thin wire carrying a steady current $I = 12\\,\\text{A}$ is bent into a circular arc of radius $R = \\pi\\,\\text{cm}$ subtending an angle of $60^\\circ$ at its centre $O$, with two straight radial leads extending away from $O$. What is the magnitude of the magnetic field at $O$? ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$20\\,\\mu\\text{T}$",
      "$40\\,\\mu\\text{T}$",
      "$60\\,\\mu\\text{T}$",
      "$120\\,\\mu\\text{T}$"
    ],
    correctIndex: 1,
    explanation: "The straight radial segments lie along lines passing through $O$, so they produce zero magnetic field at $O$. The arc subtending $\\theta = 60^\\circ = \\frac{\\pi}{3}\\,\\text{rad}$ produces $B = \\frac{\\mu_0 I \\theta}{4\\pi R} = \\frac{(4\\pi \\times 10^{-7})(12)(\\pi/3)}{4\\pi(\\pi \\times 10^{-2})} = 4 \\times 10^{-5}\\,\\text{T} = 40\\,\\mu\\text{T}$.",
    difficulty: "Moderate",
    topic: "Biot-Savart Law (Circular Arc)",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-04-11",
    subject: "physics",
    chapterId: "phy-4",
    question: "A semicircular conducting wire of radius $R$ carrying a steady current $I$ lies in the $xy$-plane with its endpoints at $(-R, 0)$ and $(+R, 0)$. A uniform magnetic field $\\vec{B} = B_0\\hat{k}$ is applied perpendicular to the plane. What is the magnitude of the net magnetic force on the wire?",
    options: [
      "$\\pi I R B_0$",
      "$I R B_0$",
      "$2 I R B_0$",
      "$0$"
    ],
    correctIndex: 2,
    explanation: "The magnetic force on an arbitrary curved current-carrying wire in a uniform magnetic field equals the force on a straight wire joining its endpoints: $\\vec{F} = I(\\vec{L}_{\\text{eff}} \\times \\vec{B})$. Here $L_{\\text{eff}} = 2R$ perpendicular to $\\vec{B}$, so $F = 2IRB_0$.",
    difficulty: "Moderate",
    topic: "Magnetic Force on Curved Conductor",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-04-12",
    subject: "physics",
    chapterId: "phy-4",
    question: "If the number of turns in the coil of a moving-coil galvanometer is doubled while keeping the magnetic field, coil area, torsional constant, and wire material and cross-sectional area unchanged (so coil resistance also doubles), how do the current sensitivity $I_s$ and voltage sensitivity $V_s$ change?",
    options: [
      "Both $I_s$ and $V_s$ double.",
      "$I_s$ remains unchanged and $V_s$ halves.",
      "Both $I_s$ and $V_s$ remain unchanged.",
      "$I_s$ doubles and $V_s$ remains unchanged."
    ],
    correctIndex: 3,
    explanation: "Current sensitivity is $I_s = \\frac{\\theta}{I} = \\frac{NBA}{k}$, which doubles when $N$ is doubled. Voltage sensitivity is $V_s = \\frac{\\theta}{V} = \\frac{I_s}{R} = \\frac{NBA}{kR}$; since both $N$ and $R$ double, $V_s$ remains unchanged.",
    difficulty: "Moderate",
    topic: "Moving Coil Galvanometer Sensitivity",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-04-13",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two long straight parallel wires separated by $20\\,\\text{cm}$ carry steady currents $I_1 = 6\\,\\text{A}$ and $I_2 = 10\\,\\text{A}$ in the same direction. At what distance from the $6\\,\\text{A}$ wire, in the region between the wires, is the resultant magnetic field zero?",
    options: [
      "$7.5\\,\\text{cm}$",
      "$12.5\\,\\text{cm}$",
      "$8.0\\,\\text{cm}$",
      "$10.0\\,\\text{cm}$"
    ],
    correctIndex: 0,
    explanation: "Between two wires carrying same-direction currents, their magnetic fields oppose each other. For zero net field at distance $x$ from the $6\\,\\text{A}$ wire, $\\frac{\\mu_0 I_1}{2\\pi x} = \\frac{\\mu_0 I_2}{2\\pi(20 - x)} \\implies \\frac{6}{x} = \\frac{10}{20 - x} \\implies 120 - 6x = 10x \\implies x = 7.5\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Magnetic Field of Parallel Wires",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-04-14",
    subject: "physics",
    chapterId: "phy-4",
    question: "A long straight solid cylindrical wire of radius $R$ carries a steady current $I$ uniformly distributed across its cross-section. What is the ratio $\\frac{B_1}{B_2}$ of the magnetic field $B_1$ at radial distance $r_1 = \\frac{R}{3}$ inside the wire to the magnetic field $B_2$ at radial distance $r_2 = 3R$ outside the wire?",
    options: [
      "$1 : 3$",
      "$1 : 1$",
      "$3 : 1$",
      "$1 : 9$"
    ],
    correctIndex: 1,
    explanation: "By Ampere's circuital law, inside a uniform wire ($r_1 < R$), $B_1 = \\frac{\\mu_0 I r_1}{2\\pi R^2} = \\frac{\\mu_0 I (R/3)}{2\\pi R^2} = \\frac{\\mu_0 I}{6\\pi R}$. Outside ($r_2 > R$), $B_2 = \\frac{\\mu_0 I}{2\\pi r_2} = \\frac{\\mu_0 I}{2\\pi(3R)} = \\frac{\\mu_0 I}{6\\pi R}$. Hence $\\frac{B_1}{B_2} = 1 : 1$.",
    difficulty: "Tricky",
    topic: "Ampere's Circuital Law",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-04-15",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two identical circular coils $A$ and $B$, each of radius $R$ and $N$ turns, are mounted concentrically with their planes mutually perpendicular. If coil $A$ carries current $I$ and coil $B$ carries current $\\sqrt{3}I$, what is the magnitude of the resultant magnetic field at their common centre?",
    options: [
      "$\\frac{\\mu_0 N I}{2R}$",
      "$\\frac{\\sqrt{3}\\mu_0 N I}{2R}$",
      "$\\frac{\\mu_0 N I}{R}$",
      "$\\frac{2\\mu_0 N I}{R}$"
    ],
    correctIndex: 2,
    explanation: "The fields at the centre are perpendicular to each other with magnitudes $B_A = \\frac{\\mu_0 N I}{2R}$ and $B_B = \\frac{\\mu_0 N (\\sqrt{3}I)}{2R} = \\sqrt{3}B_A$. Their resultant is $B = \\sqrt{B_A^2 + B_B^2} = \\sqrt{B_A^2 + 3B_A^2} = 2B_A = \\frac{\\mu_0 N I}{R}$.",
    difficulty: "Tricky",
    topic: "Superposition of Circular Coil Fields",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-04-16",
    subject: "physics",
    chapterId: "phy-4",
    question: "A rectangular loop of width $b = 10\\,\\text{cm}$ and length $a = 20\\,\\text{cm}$ carrying current $I_2 = 5\\,\\text{A}$ lies coplanar with an infinitely long straight wire carrying current $I_1 = 10\\,\\text{A}$. The longer sides (length $a$) are parallel to the straight wire, with the nearer side at distance $d = 2\\,\\text{cm}$ carrying current in the same direction as $I_1$. What is the net magnetic force on the loop? ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$1.0 \\times 10^{-4}\\,\\text{N}$ away from the wire",
      "$1.67 \\times 10^{-5}\\,\\text{N}$ towards the wire",
      "$8.33 \\times 10^{-5}\\,\\text{N}$ away from the wire",
      "$8.33 \\times 10^{-5}\\,\\text{N}$ towards the wire"
    ],
    correctIndex: 3,
    explanation: "Forces on the two $10\\,\\text{cm}$ sides cancel by symmetry. On the nearer $20\\,\\text{cm}$ side ($d_1 = 0.02\\,\\text{m}$), the force is attractive: $F_1 = \\frac{\\mu_0 I_1 I_2 a}{2\\pi d_1} = \\frac{2 \\times 10^{-7} \\times 10 \\times 5 \\times 0.2}{0.02} = 1.0 \\times 10^{-4}\\,\\text{N}$. On the farther side ($d_2 = 0.12\\,\\text{m}$), the force is repulsive: $F_2 = \\frac{1.0 \\times 10^{-4}}{6} \\approx 1.67 \\times 10^{-5}\\,\\text{N}$. Net force $F_{\\text{net}} = F_1 - F_2 \\approx 8.33 \\times 10^{-5}\\,\\text{N}$ towards the wire.",
    difficulty: "Tricky",
    topic: "Force on Current Loop Near Straight Wire",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 5: Magnetism and Matter (phy-5)
  // =========================================================================
  {
    id: "OUT-PHY-05-07",
    subject: "physics",
    chapterId: "phy-5",
    question: "A uniform bar magnet of magnetic dipole moment $M$ is cut transversely (perpendicular to its magnetic axis) into two equal halves. What are the pole strength and magnetic dipole moment of each half?",
    options: [
      "Pole strength unchanged; dipole moment $\\frac{M}{2}$",
      "Pole strength halved; dipole moment $\\frac{M}{2}$",
      "Pole strength halved; dipole moment $\\frac{M}{4}$",
      "Pole strength unchanged; dipole moment $M$"
    ],
    correctIndex: 0,
    explanation: "Cutting a bar magnet perpendicular to its axis preserves the cross-sectional area (hence pole strength $q_m$ remains unchanged) while halving its magnetic length from $2l$ to $l$. Thus the new dipole moment is $M' = q_m l = \\frac{M}{2}$.",
    difficulty: "Easy",
    topic: "Bar Magnet & Magnetic Dipole Moment",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-05-08",
    subject: "physics",
    chapterId: "phy-5",
    question: "Inside a magnetized material, the magnetic field $\\vec{B}$, magnetizing field intensity $\\vec{H}$, and magnetization $\\vec{M}$ are related in SI units by:",
    options: [
      "$\\vec{B} = \\mu_0\\vec{H} + \\vec{M}$",
      "$\\vec{B} = \\mu_0(\\vec{H} + \\vec{M})$",
      "$\\vec{B} = \\mu_0(\\vec{H} - \\vec{M})$",
      "$\\vec{H} = \\mu_0(\\vec{B} + \\vec{M})$"
    ],
    correctIndex: 1,
    explanation: "By definition of magnetizing field intensity $\\vec{H} = \\frac{\\vec{B}}{\\mu_0} - \\vec{M}$, rearranging gives the fundamental SI relation $\\vec{B} = \\mu_0(\\vec{H} + \\vec{M})$.",
    difficulty: "Easy",
    topic: "Magnetization & Magnetic Intensity",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-05-09",
    subject: "physics",
    chapterId: "phy-5",
    question: "Which of the following substances has a small, negative, and temperature-independent magnetic susceptibility $\\chi$?",
    options: [
      "Aluminium",
      "Soft iron",
      "Bismuth",
      "Oxygen"
    ],
    correctIndex: 2,
    explanation: "Bismuth is a diamagnetic material, characterized by small negative magnetic susceptibility ($\\chi < 0$) that does not depend on temperature. Aluminium and oxygen are paramagnetic ($\\chi > 0$), while soft iron is ferromagnetic.",
    difficulty: "Easy",
    topic: "Classification of Magnetic Materials",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-05-10",
    subject: "physics",
    chapterId: "phy-5",
    question: "A paramagnetic sample has magnetic susceptibility $\\chi = 1.5 \\times 10^{-3}$ at $300\\,\\text{K}$. When it is placed inside a solenoid producing a magnetizing field intensity $H = 4 \\times 10^4\\,\\text{A/m}$, what is the magnetization $M$ induced in the sample?",
    options: [
      "$6\\,\\text{A/m}$",
      "$600\\,\\text{A/m}$",
      "$15\\,\\text{A/m}$",
      "$60\\,\\text{A/m}$"
    ],
    correctIndex: 3,
    explanation: "For a linear isotropic magnetic medium, magnetization is $M = \\chi H = (1.5 \\times 10^{-3})(4 \\times 10^4) = 60\\,\\text{A/m}$.",
    difficulty: "Moderate",
    topic: "Susceptibility & Magnetization",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-05-11",
    subject: "physics",
    chapterId: "phy-5",
    question: "A short bar magnet of magnetic moment $M = 2.0\\,\\text{A}\\cdot\\text{m}^2$ is oriented at an angle of $60^\\circ$ to a uniform magnetic field $B = 0.2\\,\\text{T}$. How much work is required by an external agent to slowly rotate it from $60^\\circ$ to $90^\\circ$ with respect to the field?",
    options: [
      "$0.20\\,\\text{J}$",
      "$0.40\\,\\text{J}$",
      "$0.10\\,\\text{J}$",
      "$0.35\\,\\text{J}$"
    ],
    correctIndex: 0,
    explanation: "The work required to rotate a magnetic dipole from $\\theta_1$ to $\\theta_2$ is $W = MB(\\cos\\theta_1 - \\cos\\theta_2) = (2.0)(0.2)(\\cos 60^\\circ - \\cos 90^\\circ) = 0.4(0.5 - 0) = 0.20\\,\\text{J}$.",
    difficulty: "Moderate",
    topic: "Potential Energy of Magnetic Dipole",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-05-12",
    subject: "physics",
    chapterId: "phy-5",
    question: "A short bar magnet produces a magnetic field of $4 \\times 10^{-5}\\,\\text{T}$ at an axial point $20\\,\\text{cm}$ away from its centre. What is the magnitude of the magnetic field at an equatorial point $10\\,\\text{cm}$ away from its centre?",
    options: [
      "$8 \\times 10^{-5}\\,\\text{T}$",
      "$1.6 \\times 10^{-4}\\,\\text{T}$",
      "$3.2 \\times 10^{-4}\\,\\text{T}$",
      "$2 \\times 10^{-5}\\,\\text{T}$"
    ],
    correctIndex: 1,
    explanation: "Since $B_{\\text{axial}}(r_1) = \\frac{\\mu_0}{4\\pi}\\frac{2M}{r_1^3}$ and $B_{\\text{eq}}(r_2) = \\frac{\\mu_0}{4\\pi}\\frac{M}{r_2^3}$, we have $\\frac{B_{\\text{eq}}(10)}{B_{\\text{axial}}(20)} = \\frac{1}{2}\\left(\\frac{20}{10}\\right)^3 = 4$. Thus $B_{\\text{eq}}(10) = 4 \\times (4 \\times 10^{-5}) = 1.6 \\times 10^{-4}\\,\\text{T}$.",
    difficulty: "Moderate",
    topic: "Magnetic Field of Short Bar Magnet",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-05-13",
    subject: "physics",
    chapterId: "phy-5",
    question: "A paramagnetic specimen has magnetic susceptibility $\\chi = 0.006$ at $27^\\circ\\text{C}$. If the specimen is cooled to $-73^\\circ\\text{C}$, what is its new magnetic susceptibility according to Curie's law?",
    options: [
      "$0.004$",
      "$0.012$",
      "$0.009$",
      "$0.002$"
    ],
    correctIndex: 2,
    explanation: "By Curie's law, $\\chi \\propto \\frac{1}{T}$ where $T$ is absolute temperature in Kelvin. Here $T_1 = 27 + 273 = 300\\,\\text{K}$ and $T_2 = -73 + 273 = 200\\,\\text{K}$, so $\\chi_2 = 0.006 \\times \\frac{300}{200} = 0.009$.",
    difficulty: "Moderate",
    topic: "Curie's Law",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-05-14",
    subject: "physics",
    chapterId: "phy-5",
    question: "Two short bar magnets with magnetic dipole moments $\\vec{M}_1$ and $\\vec{M}_2$ of magnitudes $M$ and $2M$ respectively are rigidly fixed such that the angle between the vectors $\\vec{M}_1$ and $\\vec{M}_2$ is $60^\\circ$. What is the magnitude of the resultant magnetic dipole moment of the system?",
    options: [
      "$\\sqrt{3}\\,M$",
      "$\\sqrt{5}\\,M$",
      "$3M$",
      "$\\sqrt{7}\\,M$"
    ],
    correctIndex: 3,
    explanation: "Magnetic dipole moments add as vectors: $M_{\\text{net}} = \\sqrt{M^2 + (2M)^2 + 2(M)(2M)\\cos 60^\\circ} = \\sqrt{M^2 + 4M^2 + 2M^2} = \\sqrt{7}\\,M$.",
    difficulty: "Tricky",
    topic: "Vector Addition of Magnetic Moments",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-05-15",
    subject: "physics",
    chapterId: "phy-5",
    question: "Which pair of magnetic hysteresis properties is most desirable for a ferromagnetic material used to make a permanent magnet?",
    options: [
      "High retentivity and high coercivity",
      "Low retentivity and low coercivity",
      "High retentivity and low coercivity",
      "Low retentivity and high coercivity"
    ],
    correctIndex: 0,
    explanation: "A permanent magnet must retain strong magnetization after the magnetizing field is removed (high retentivity) and resist demagnetization by stray magnetic fields, mechanical shocks, or temperature fluctuations (high coercivity).",
    difficulty: "Tricky",
    topic: "Ferromagnetism & Permanent Magnets",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-05-16",
    subject: "physics",
    chapterId: "phy-5",
    question: "A toroidal solenoid of mean circumference $0.5\\,\\text{m}$ has $1000$ turns wound around a ferromagnetic ring of relative permeability $\\mu_r = 500$ and cross-sectional area $4\\,\\text{cm}^2$. When a steady current of $0.5\\,\\text{A}$ flows in the winding, what is the magnetic flux through the cross-section of the ring? ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$5.02 \\times 10^{-7}\\,\\text{Wb}$",
      "$2.51 \\times 10^{-4}\\,\\text{Wb}$",
      "$6.28 \\times 10^{-4}\\,\\text{Wb}$",
      "$1.26 \\times 10^{-4}\\,\\text{Wb}$"
    ],
    correctIndex: 1,
    explanation: "Turn density is $n = \\frac{1000}{0.5} = 2000\\,\\text{m}^{-1}$, so $H = nI = 2000 \\times 0.5 = 1000\\,\\text{A/m}$. The magnetic field in the core is $B = \\mu_0\\mu_r H = (4\\pi \\times 10^{-7})(500)(1000) = 0.2\\pi\\,\\text{T}$. Therefore, the flux is $\\Phi = BA = (0.2\\pi)(4 \\times 10^{-4}) = 8\\pi \\times 10^{-5}\\,\\text{Wb} \\approx 2.51 \\times 10^{-4}\\,\\text{Wb}$.",
    difficulty: "Tricky",
    topic: "Magnetic Field & Flux in Ferromagnetic Core",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 6: Electromagnetic Induction (phy-6)
  // =========================================================================
  {
    id: "OUT-PHY-06-07",
    subject: "physics",
    chapterId: "phy-6",
    question: "Which of the following correctly states the SI unit and dimensional formula of magnetic flux $\\Phi_B$?",
    options: [
      "$\\text{tesla}$; $[M^1 L^0 T^{-2} A^{-1}]$",
      "$\\text{weber}$; $[M^1 L^2 T^{-2} A^{-2}]$",
      "$\\text{weber}$; $[M^1 L^2 T^{-2} A^{-1}]$",
      "$\\text{henry}$; $[M^1 L^2 T^{-2} A^{-2}]$"
    ],
    correctIndex: 2,
    explanation: "The SI unit of magnetic flux is the weber ($\\text{Wb} = \\text{T}\\cdot\\text{m}^2$). Since $B = \\frac{F}{IL}$, its dimensions are $[M^1 L^0 T^{-2} A^{-1}]$; multiplying by area $[L^2]$ gives $[\\Phi_B] = [M^1 L^2 T^{-2} A^{-1}]$.",
    difficulty: "Easy",
    topic: "Magnetic Flux & Dimensions",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-06-08",
    subject: "physics",
    chapterId: "phy-6",
    question: "A circular conducting loop lies flat in the plane of the page. A uniform magnetic field pointing perpendicularly into the page decreases steadily with time. According to Lenz's law, the induced current in the loop flows:",
    options: [
      "Counter-clockwise",
      "With zero magnitude because the loop is stationary",
      "Alternating between clockwise and counter-clockwise",
      "Clockwise"
    ],
    correctIndex: 3,
    explanation: "By Lenz's law, the induced current opposes the decrease in inward magnetic flux by generating its own magnetic field pointing into the page. By the right-hand thumb rule, a clockwise current produces an inward magnetic field.",
    difficulty: "Easy",
    topic: "Lenz's Law",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-06-09",
    subject: "physics",
    chapterId: "phy-6",
    question: "In a region of free space carrying a magnetic field of magnitude $B$, the magnetic energy density (energy stored per unit volume) $u_B$ is given by:",
    options: [
      "$\\frac{B^2}{2\\mu_0}$",
      "$\\frac{1}{2}\\mu_0 B^2$",
      "$\\frac{B^2}{\\mu_0}$",
      "$\\frac{2B^2}{\\mu_0}$"
    ],
    correctIndex: 0,
    explanation: "Considering a long air-core solenoid, $U = \\frac{1}{2}LI^2 = \\frac{1}{2}(\\mu_0 n^2 A l)\\left(\\frac{B}{\\mu_0 n}\\right)^2 = \\frac{B^2}{2\\mu_0}(Al)$, so the magnetic energy density is $u_B = \\frac{B^2}{2\\mu_0}$.",
    difficulty: "Easy",
    topic: "Magnetic Energy Density",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-06-10",
    subject: "physics",
    chapterId: "phy-6",
    question: "An aircraft with a metallic wingspan of $30\\,\\text{m}$ flies horizontally due north at $200\\,\\text{m/s}$ in a region where Earth's magnetic field is $5.0 \\times 10^{-5}\\,\\text{T}$ and the angle of dip is $30^\\circ$. What is the motional EMF induced between the two wingtips?",
    options: [
      "$0.30\\,\\text{V}$",
      "$0.15\\,\\text{V}$",
      "$0.26\\,\\text{V}$",
      "$0\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "A horizontal wingspan flying horizontally cuts only the vertical component of Earth's magnetic field, $B_V = B\\sin\\delta = (5.0 \\times 10^{-5})\\sin 30^\\circ = 2.5 \\times 10^{-5}\\,\\text{T}$. Therefore, $\\varepsilon = B_V L v = (2.5 \\times 10^{-5})(30)(200) = 0.15\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Motional EMF",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-06-11",
    subject: "physics",
    chapterId: "phy-6",
    question: "A metallic wheel with $10$ radial spokes, each of length $0.5\\,\\text{m}$, rotates at $120\\,\\text{rpm}$ in a plane perpendicular to a uniform magnetic field $B = 0.4\\,\\text{T}$. What is the induced EMF between the central axle and the outer metallic rim?",
    options: [
      "$6.28\\,\\text{V}$",
      "$1.256\\,\\text{V}$",
      "$0.628\\,\\text{V}$",
      "$0.314\\,\\text{V}$"
    ],
    correctIndex: 2,
    explanation: "All $10$ spokes are connected in parallel between the axle and the rim, so the potential difference equals the EMF induced across a single rotating spoke: $\\varepsilon = \\frac{1}{2}B\\omega L^2$. Here $\\omega = 2\\pi\\left(\\frac{120}{60}\\right) = 4\\pi\\,\\text{rad/s}$, giving $\\varepsilon = \\frac{1}{2}(0.4)(4\\pi)(0.5)^2 = 0.2\\pi\\,\\text{V} \\approx 0.628\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Rotational Motional EMF",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-06-12",
    subject: "physics",
    chapterId: "phy-6",
    question: "A long air-core primary solenoid of length $1.0\\,\\text{m}$, cross-sectional area $20\\,\\text{cm}^2$, and $1000$ turns has a short secondary coil of $200$ turns wound tightly around its central section. What is the mutual inductance of the pair? ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$0.251\\,\\text{mH}$",
      "$1.005\\,\\text{mH}$",
      "$5.03\\,\\text{mH}$",
      "$0.503\\,\\text{mH}$"
    ],
    correctIndex: 3,
    explanation: "The mutual inductance of two coaxial solenoids is $M = \\frac{\\mu_0 N_1 N_2 A}{l_1} = \\frac{(4\\pi \\times 10^{-7})(1000)(200)(20 \\times 10^{-4})}{1.0} = 1.6\\pi \\times 10^{-4}\\,\\text{H} \\approx 0.503\\,\\text{mH}$.",
    difficulty: "Moderate",
    topic: "Mutual Inductance",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-06-13",
    subject: "physics",
    chapterId: "phy-6",
    question: "A circular coil of $50$ turns and area $0.04\\,\\text{m}^2$ is placed with its plane perpendicular to a uniform magnetic field $B = 0.5\\,\\text{T}$. If the coil is rotated by $180^\\circ$ about a diameter in $0.1\\,\\text{s}$, what is the magnitude of the average induced EMF?",
    options: [
      "$20\\,\\text{V}$",
      "$10\\,\\text{V}$",
      "$40\\,\\text{V}$",
      "$5\\,\\text{V}$"
    ],
    correctIndex: 0,
    explanation: "The total flux linkage reverses from $+NBA$ to $-NBA$, so $|\\Delta\\Phi_{\\text{total}}| = 2NBA = 2(50)(0.5)(0.04) = 2.0\\,\\text{Wb}$. Thus the average induced EMF magnitude is $|\\varepsilon_{\\text{avg}}| = \\frac{|\\Delta\\Phi_{\\text{total}}|}{\\Delta t} = \\frac{2.0}{0.1} = 20\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Faraday's Law",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-06-14",
    subject: "physics",
    chapterId: "phy-6",
    question: "Two inductors of self-inductances $L_1 = 6\\,\\text{mH}$ and $L_2 = 12\\,\\text{mH}$, placed far apart so mutual inductance is negligible, are connected in parallel. If a total steady current of $9\\,\\text{A}$ enters the parallel combination, what is the total magnetic energy stored in the two inductors?",
    options: [
      "$0.324\\,\\text{J}$",
      "$0.162\\,\\text{J}$",
      "$0.729\\,\\text{J}$",
      "$0.081\\,\\text{J}$"
    ],
    correctIndex: 1,
    explanation: "With zero mutual inductance, the equivalent inductance in parallel is $L_{\\text{eq}} = \\frac{L_1 L_2}{L_1 + L_2} = \\frac{6 \\times 12}{6 + 12} = 4\\,\\text{mH}$. The total stored magnetic energy is $U = \\frac{1}{2}L_{\\text{eq}}I^2 = \\frac{1}{2}(4 \\times 10^{-3})(9)^2 = 0.162\\,\\text{J}$.",
    difficulty: "Tricky",
    topic: "Combination of Inductors & Stored Energy",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-06-15",
    subject: "physics",
    chapterId: "phy-6",
    question: "A rigid square wire loop of side $a = 10\\,\\text{cm}$ and resistance $R = 2\\,\\Omega$ moves in the $xy$-plane at constant velocity $\\vec{v} = 4\\hat{i}\\,\\text{m/s}$ into a region $x \\ge 0$ containing a uniform magnetic field $\\vec{B} = 0.5\\hat{k}\\,\\text{T}$. At the instant when half of the loop has entered the magnetic field, what is the Joule heating power dissipated in the loop?",
    options: [
      "$10\\,\\text{mW}$",
      "$40\\,\\text{mW}$",
      "$20\\,\\text{mW}$",
      "$5\\,\\text{mW}$"
    ],
    correctIndex: 2,
    explanation: "At this instant, only the leading vertical side of length $a = 0.1\\,\\text{m}$ is inside the magnetic field, generating motional EMF $\\varepsilon = Bav = (0.5)(0.1)(4) = 0.2\\,\\text{V}$. The trailing side is still outside ($B = 0$). Therefore, the power dissipated is $P = \\frac{\\varepsilon^2}{R} = \\frac{(0.2)^2}{2} = 0.02\\,\\text{W} = 20\\,\\text{mW}$.",
    difficulty: "Tricky",
    topic: "Motional EMF & Power Dissipation",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-06-16",
    subject: "physics",
    chapterId: "phy-6",
    question: "The current through a coil of self-inductance $L = 20\\,\\text{mH}$ varies with time $t$ (in seconds) as $I(t) = (4t^2 - 8t + 5)\\,\\text{A}$. At what time $t$ is the self-induced EMF zero, and what is the magnitude of the induced EMF at $t = 2\\,\\text{s}$?",
    options: [
      "$t = 0\\,\\text{s};\\; 0.16\\,\\text{V}$",
      "$t = 1\\,\\text{s};\\; 0.08\\,\\text{V}$",
      "$t = 2\\,\\text{s};\\; 0.16\\,\\text{V}$",
      "$t = 1\\,\\text{s};\\; 0.16\\,\\text{V}$"
    ],
    correctIndex: 3,
    explanation: "The self-induced EMF is $\\varepsilon = -L\\frac{dI}{dt} = -0.02(8t - 8)$. It vanishes when $8t - 8 = 0 \\implies t = 1\\,\\text{s}$. At $t = 2\\,\\text{s}$, $|\\varepsilon| = 0.02|8(2) - 8| = 0.02 \\times 8 = 0.16\\,\\text{V}$.",
    difficulty: "Tricky",
    topic: "Self-Inductance",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 7: Alternating Current (phy-7)
  // =========================================================================
  {
    id: "OUT-PHY-07-07",
    subject: "physics",
    chapterId: "phy-7",
    question: "An alternating voltage $V = V_0\\sin(\\omega t)$ is applied across a pure resistor $R$. What is the average power dissipated in the resistor over one complete AC cycle?",
    options: [
      "$\\frac{V_0^2}{2R}$",
      "$\\frac{V_0^2}{R}$",
      "$\\frac{V_0^2}{\\sqrt{2}R}$",
      "$0$"
    ],
    correctIndex: 0,
    explanation: "In a pure resistor, voltage and current are in phase ($\\cos\\phi = 1$), so $P_{\\text{avg}} = \\frac{V_{\\text{rms}}^2}{R} = \\frac{(V_0/\\sqrt{2})^2}{R} = \\frac{V_0^2}{2R}$.",
    difficulty: "Easy",
    topic: "AC Across Pure Resistor",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-07-08",
    subject: "physics",
    chapterId: "phy-7",
    question: "A pure inductor of inductance $L = 0.5\\,\\text{H}$ is connected across a $50\\,\\text{Hz}$ AC mains supply. What is its inductive reactance $X_L$? (Take $\\pi = 3.14$)",
    options: [
      "$78.5\\,\\Omega$",
      "$157\\,\\Omega$",
      "$314\\,\\Omega$",
      "$50\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "Inductive reactance is $X_L = 2\\pi f L = 2 \\times 3.14 \\times 50 \\times 0.5 = 157\\,\\Omega$.",
    difficulty: "Easy",
    topic: "Inductive Reactance",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-07-09",
    subject: "physics",
    chapterId: "phy-7",
    question: "Which design measure is specifically adopted in practical power transformers to minimize energy losses due to eddy currents in the core?",
    options: [
      "Using thick copper wire for both primary and secondary windings",
      "Selecting a core material with a very narrow hysteresis loop",
      "Building the iron core from thin, mutually insulated laminated sheets",
      "Winding the secondary coil directly on top of the primary coil"
    ],
    correctIndex: 2,
    explanation: "Laminating the core with thin, insulated silicon-steel sheets restricts the cross-sectional paths available for induced eddy currents and greatly increases electrical resistance perpendicular to the laminations, minimizing $I^2R$ eddy-current losses.",
    difficulty: "Easy",
    topic: "Transformers & Losses",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-07-10",
    subject: "physics",
    chapterId: "phy-7",
    question: "A resistor $R = 40\\,\\Omega$ and a capacitor of capacitive reactance $X_C = 30\\,\\Omega$ are connected in series across a $200\\,\\text{V}$ (RMS) AC supply. What are the RMS current in the circuit and the power factor?",
    options: [
      "$4\\,\\text{A},\\; 0.6$",
      "$2.86\\,\\text{A},\\; 0.8$",
      "$5\\,\\text{A},\\; 0.8$",
      "$4\\,\\text{A},\\; 0.8$"
    ],
    correctIndex: 3,
    explanation: "The impedance of the series RC circuit is $Z = \\sqrt{R^2 + X_C^2} = \\sqrt{40^2 + 30^2} = 50\\,\\Omega$. Thus $I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z} = \\frac{200}{50} = 4\\,\\text{A}$, and the power factor is $\\cos\\phi = \\frac{R}{Z} = \\frac{40}{50} = 0.8$.",
    difficulty: "Moderate",
    topic: "Series RC AC Circuit",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-07-11",
    subject: "physics",
    chapterId: "phy-7",
    question: "A series LCR circuit having $R = 10\\,\\Omega$, $L = 0.4\\,\\text{H}$, and $C = 10\\,\\mu\\text{F}$ is connected across a variable-frequency $100\\,\\text{V}$ (RMS) AC source tuned to resonance. What is the RMS voltage across the inductor at resonance?",
    options: [
      "$2000\\,\\text{V}$",
      "$100\\,\\text{V}$",
      "$1000\\,\\text{V}$",
      "$200\\,\\text{V}$"
    ],
    correctIndex: 0,
    explanation: "At resonance, $\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{0.4 \\times 10 \\times 10^{-6}}} = 500\\,\\text{rad/s}$ and $I_{\\text{rms}} = \\frac{V}{R} = \\frac{100}{10} = 10\\,\\text{A}$. Since $X_L = \\omega_0 L = 500 \\times 0.4 = 200\\,\\Omega$, the voltage across the inductor is $V_L = I_{\\text{rms}} X_L = 10 \\times 200 = 2000\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Series LCR Resonance",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-07-12",
    subject: "physics",
    chapterId: "phy-7",
    question: "In an ideal $LC$ oscillating circuit with $L = 20\\,\\text{mH}$ and $C = 50\\,\\mu\\text{F}$, the capacitor is initially given a charge $Q_0 = 400\\,\\mu\\text{C}$ and allowed to discharge through the inductor. What is the maximum current $I_0$ attained in the circuit?",
    options: [
      "$0.2\\,\\text{A}$",
      "$0.4\\,\\text{A}$",
      "$0.8\\,\\text{A}$",
      "$4.0\\,\\text{A}$"
    ],
    correctIndex: 1,
    explanation: "The angular frequency of $LC$ oscillations is $\\omega = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{(20 \\times 10^{-3})(50 \\times 10^{-6})}} = \\frac{1}{\\sqrt{10^{-6}}} = 1000\\,\\text{rad/s}$. Thus the peak current is $I_0 = \\omega Q_0 = 1000 \\times (400 \\times 10^{-6}) = 0.4\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "LC Oscillations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-07-13",
    subject: "physics",
    chapterId: "phy-7",
    question: "An alternating current is represented by $I(t) = 10\\sqrt{2}\\sin\\left(100\\pi t + \\frac{\\pi}{4}\\right)\\,\\text{A}$. What is the RMS current, and what is the minimum time required for the current to go from zero to its positive peak value?",
    options: [
      "$10\\sqrt{2}\\,\\text{A},\\; 5\\,\\text{ms}$",
      "$10\\,\\text{A},\\; 10\\,\\text{ms}$",
      "$10\\,\\text{A},\\; 5\\,\\text{ms}$",
      "$10\\,\\text{A},\\; 2.5\\,\\text{ms}$"
    ],
    correctIndex: 2,
    explanation: "Here $I_0 = 10\\sqrt{2}\\,\\text{A}$, so $I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}} = 10\\,\\text{A}$. With $\\omega = 100\\pi\\,\\text{rad/s}$, the time period is $T = \\frac{2\\pi}{\\omega} = \\frac{1}{50}\\,\\text{s} = 20\\,\\text{ms}$. The time from zero to positive peak is $\\frac{T}{4} = 5\\,\\text{ms}$.",
    difficulty: "Moderate",
    topic: "RMS Value & AC Waveform",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-07-14",
    subject: "physics",
    chapterId: "phy-7",
    question: "In a series LCR circuit connected to a $220\\,\\text{V}, 50\\,\\text{Hz}$ AC source, when only the capacitor is short-circuited, the current lags the applied voltage by $60^\\circ$. When only the inductor is short-circuited, the current leads the applied voltage by $60^\\circ$. If $R = 50\\,\\Omega$, what is the average power dissipated in the complete LCR circuit?",
    options: [
      "$484\\,\\text{W}$",
      "$242\\,\\text{W}$",
      "$1936\\,\\text{W}$",
      "$968\\,\\text{W}$"
    ],
    correctIndex: 3,
    explanation: "Removing $C$ gives $\\frac{X_L}{R} = \\tan 60^\\circ$, and removing $L$ gives $\\frac{X_C}{R} = \\tan 60^\\circ$, which means $X_L = X_C$. Thus the full LCR circuit is at resonance ($Z = R = 50\\,\\Omega$, $\\cos\\phi = 1$), and the power dissipated is $P = \\frac{V_{\\text{rms}}^2}{R} = \\frac{220^2}{50} = 968\\,\\text{W}$.",
    difficulty: "Tricky",
    topic: "Phase Relations & Power in LCR Circuit",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-07-15",
    subject: "physics",
    chapterId: "phy-7",
    question: "An electrical power plant transmits $440\\,\\text{kW}$ of power at unity power factor to a town through transmission lines of total resistance $10\\,\\Omega$. How much $I^2R$ power loss in the lines is saved by stepping up the transmission voltage from $11\\,\\text{kV}$ to $22\\,\\text{kV}$?",
    options: [
      "$12\\,\\text{kW}$",
      "$8\\,\\text{kW}$",
      "$4\\,\\text{kW}$",
      "$16\\,\\text{kW}$"
    ],
    correctIndex: 0,
    explanation: "At $11\\,\\text{kV}$, the line current is $I_1 = \\frac{440\\,\\text{kW}}{11\\,\\text{kV}} = 40\\,\\text{A}$ and line loss is $P_1 = I_1^2 R = (40)^2(10) = 16\\,\\text{kW}$. At $22\\,\\text{kV}$, $I_2 = 20\\,\\text{A}$ and $P_2 = (20)^2(10) = 4\\,\\text{kW}$. Power loss saved is $16 - 4 = 12\\,\\text{kW}$.",
    difficulty: "Tricky",
    topic: "High-Voltage Power Transmission",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-07-16",
    subject: "physics",
    chapterId: "phy-7",
    question: "An electric lamp rated $100\\,\\text{W}, 100\\,\\text{V}$ (purely resistive) is connected in series with an ideal inductor $L$ across a $200\\,\\text{V}, \\frac{50}{\\pi}\\,\\text{Hz}$ AC supply so that the lamp operates at its exact rated power. What is the value of inductance $L$?",
    options: [
      "$1.0\\,\\text{H}$",
      "$\\sqrt{3}\\,\\text{H}$",
      "$2.0\\,\\text{H}$",
      "$\\frac{1}{\\sqrt{3}}\\,\\text{H}$"
    ],
    correctIndex: 1,
    explanation: "The lamp has resistance $R = \\frac{V^2}{P} = \\frac{100^2}{100} = 100\\,\\Omega$ and rated current $I = \\frac{P}{V} = 1\\,\\text{A}$. On a $200\\,\\text{V}$ supply, $I = 1\\,\\text{A}$ requires total impedance $Z = \\frac{200}{1} = 200\\,\\Omega$, so $X_L = \\sqrt{Z^2 - R^2} = \\sqrt{200^2 - 100^2} = 100\\sqrt{3}\\,\\Omega$. With $\\omega = 2\\pi\\left(\\frac{50}{\\pi}\\right) = 100\\,\\text{rad/s}$, we obtain $L = \\frac{X_L}{\\omega} = \\sqrt{3}\\,\\text{H}$.",
    difficulty: "Tricky",
    topic: "AC Series RL Design",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 8: Electromagnetic Waves (phy-8)
  // =========================================================================
  {
    id: "OUT-PHY-08-07",
    subject: "physics",
    chapterId: "phy-8",
    question: "According to Maxwell's theory of electromagnetism, electromagnetic waves are generated by:",
    options: [
      "Stationary electric charges",
      "Electric charges moving with uniform velocity in a straight line",
      "Accelerated electric charges",
      "Steady direct currents in a straight conductor"
    ],
    correctIndex: 2,
    explanation: "Stationary charges produce only electrostatic fields, and charges moving at constant velocity produce steady electric and magnetic fields without radiation. Only accelerated (or oscillating) charges radiate electromagnetic waves.",
    difficulty: "Easy",
    topic: "Origin of Electromagnetic Waves",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-08-08",
    subject: "physics",
    chapterId: "phy-8",
    question: "Which part of the electromagnetic spectrum is commonly used in television remote-control switches and physiotherapy heat lamps?",
    options: [
      "Ultraviolet rays",
      "X-rays",
      "Microwaves",
      "Infrared waves"
    ],
    correctIndex: 3,
    explanation: "Infrared waves are widely used in short-range remote controls (LED transmitters) and, because they are readily absorbed by water molecules causing heating, in physical therapy heat lamps.",
    difficulty: "Easy",
    topic: "Electromagnetic Spectrum",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-08-09",
    subject: "physics",
    chapterId: "phy-8",
    question: "For a plane electromagnetic wave propagating in vacuum, which statement accurately describes the electric field $\\vec{E}$ and magnetic field $\\vec{B}$?",
    options: [
      "They oscillate in phase, are mutually perpendicular and perpendicular to propagation, with $E_0 = cB_0$.",
      "They oscillate with a phase difference of $\\frac{\\pi}{2}$, are mutually perpendicular, with $E_0 = cB_0$.",
      "They oscillate in phase, are parallel to the direction of propagation, with $B_0 = cE_0$.",
      "They oscillate with a phase difference of $\\pi$, are mutually perpendicular, with $E_0 = \\frac{B_0}{c}$."
    ],
    correctIndex: 0,
    explanation: "In a vacuum plane EM wave, $\\vec{E}$ and $\\vec{B}$ reach their maxima and zeros simultaneously (zero phase difference), are perpendicular to each other and to $\\vec{E}\\times\\vec{B}$, and satisfy $E_0 = cB_0$.",
    difficulty: "Easy",
    topic: "Properties of EM Waves",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-08-10",
    subject: "physics",
    chapterId: "phy-8",
    question: "A plane electromagnetic wave propagating in vacuum has a peak electric field $E_0 = 60\\,\\text{V/m}$. What is the total average electromagnetic energy density $u_{\\text{avg}}$ of this wave? ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{C}^2\\text{N}^{-1}\\text{m}^{-2}$)",
    options: [
      "$7.97 \\times 10^{-9}\\,\\text{J/m}^3$",
      "$1.59 \\times 10^{-8}\\,\\text{J/m}^3$",
      "$3.19 \\times 10^{-8}\\,\\text{J/m}^3$",
      "$5.31 \\times 10^{-10}\\,\\text{J/m}^3$"
    ],
    correctIndex: 1,
    explanation: "Because electric and magnetic energy densities contribute equally ($u_E = u_B$), the total average energy density is $u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{1}{2}(8.85 \\times 10^{-12})(60)^2 = 1.593 \\times 10^{-8}\\,\\text{J/m}^3$.",
    difficulty: "Moderate",
    topic: "Energy Density of EM Waves",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-08-11",
    subject: "physics",
    chapterId: "phy-8",
    question: "A parallel plate air capacitor has circular plates of radius $10\\,\\text{cm}$ separated by $2\\,\\text{mm}$. If the potential difference across the plates increases at a constant rate of $10^6\\,\\text{V/s}$, what is the magnitude of the displacement current between the plates? ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{F/m}$, $\\pi = 3.14$)",
    options: [
      "$0.278\\,\\text{mA}$",
      "$0.070\\,\\text{mA}$",
      "$0.139\\,\\text{mA}$",
      "$1.39\\,\\text{mA}$"
    ],
    correctIndex: 2,
    explanation: "The capacitance is $C = \\frac{\\varepsilon_0\\pi r^2}{d} = \\frac{(8.85 \\times 10^{-12})(3.14)(0.1)^2}{2 \\times 10^{-3}} \\approx 1.389 \\times 10^{-10}\\,\\text{F}$. Hence $I_d = C\\frac{dV}{dt} = (1.389 \\times 10^{-10})(10^6) \\approx 0.139\\,\\text{mA}$.",
    difficulty: "Moderate",
    topic: "Displacement Current",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-08-12",
    subject: "physics",
    chapterId: "phy-8",
    question: "A plane electromagnetic wave travelling in free space has a peak electric field of $E_0 = 200\\,\\text{V/m}$. What is the intensity $I$ of this wave? ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{F/m}$, $c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: [
      "$26.55\\,\\text{W/m}^2$",
      "$106.2\\,\\text{W/m}^2$",
      "$13.28\\,\\text{W/m}^2$",
      "$53.1\\,\\text{W/m}^2$"
    ],
    correctIndex: 3,
    explanation: "The intensity (average energy flux) of a plane EM wave in vacuum is $I = \\frac{1}{2}c\\varepsilon_0 E_0^2 = \\frac{1}{2}(3 \\times 10^8)(8.85 \\times 10^{-12})(200)^2 = 53.1\\,\\text{W/m}^2$.",
    difficulty: "Moderate",
    topic: "Intensity of EM Waves",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-08-13",
    subject: "physics",
    chapterId: "phy-8",
    question: "Monochromatic light of frequency $5.0 \\times 10^{14}\\,\\text{Hz}$ enters from vacuum into a transparent non-magnetic medium ($\\mu_r = 1$) of refractive index $n = 1.5$. What are its frequency and wavelength inside the medium?",
    options: [
      "$5.0 \\times 10^{14}\\,\\text{Hz}$ and $400\\,\\text{nm}$",
      "$3.33 \\times 10^{14}\\,\\text{Hz}$ and $600\\,\\text{nm}$",
      "$5.0 \\times 10^{14}\\,\\text{Hz}$ and $900\\,\\text{nm}$",
      "$7.5 \\times 10^{14}\\,\\text{Hz}$ and $400\\,\\text{nm}$"
    ],
    correctIndex: 0,
    explanation: "Frequency is determined by the source and stays constant at $5.0 \\times 10^{14}\\,\\text{Hz}$. In vacuum $\\lambda_0 = \\frac{3 \\times 10^8}{5.0 \\times 10^{14}} = 600\\,\\text{nm}$, so inside the medium $\\lambda = \\frac{\\lambda_0}{n} = \\frac{600}{1.5} = 400\\,\\text{nm}$.",
    difficulty: "Moderate",
    topic: "EM Waves in Dielectrics",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-08-14",
    subject: "physics",
    chapterId: "phy-8",
    question: "The electric field of a plane electromagnetic wave in vacuum is described by $\\vec{E} = 30\\cos\\left(2\\pi \\times 10^8 t - \\frac{2\\pi}{3}z\\right)\\hat{j}\\,\\text{V/m}$. What is the corresponding magnetic field vector $\\vec{B}$? ($c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: [
      "$10^{-7}\\cos\\left(2\\pi \\times 10^8 t - \\frac{2\\pi}{3}z\\right)\\hat{i}\\,\\text{T}$",
      "$-10^{-7}\\cos\\left(2\\pi \\times 10^8 t - \\frac{2\\pi}{3}z\\right)\\hat{i}\\,\\text{T}$",
      "$-10^{-7}\\cos\\left(2\\pi \\times 10^8 t - \\frac{2\\pi}{3}z\\right)\\hat{k}\\,\\text{T}$",
      "$9 \\times 10^9\\cos\\left(2\\pi \\times 10^8 t - \\frac{2\\pi}{3}z\\right)\\hat{i}\\,\\text{T}$"
    ],
    correctIndex: 1,
    explanation: "The phase $(\\omega t - kz)$ indicates propagation along $+\\hat{k}$. For $\\vec{E} \\times \\vec{B}$ to point along $+\\hat{k}$ when $\\vec{E}$ is along $+\\hat{j}$, $\\vec{B}$ must point along $-\\hat{i}$ since $\\hat{j} \\times (-\\hat{i}) = +\\hat{k}$. Its amplitude is $B_0 = \\frac{E_0}{c} = \\frac{30}{3 \\times 10^8} = 10^{-7}\\,\\text{T}$.",
    difficulty: "Tricky",
    topic: "Wave Equation of EM Waves",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-08-15",
    subject: "physics",
    chapterId: "phy-8",
    question: "A parallel plate capacitor with circular plates of radius $R = 5\\,\\text{cm}$ is charged by a steady current $I = 2.0\\,\\text{A}$. What is the magnitude of the induced magnetic field at a point between the plates at radial distance $r = 2\\,\\text{cm}$ from the central axis? ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$1.6\\,\\mu\\text{T}$",
      "$8.0\\,\\mu\\text{T}$",
      "$3.2\\,\\mu\\text{T}$",
      "$20.0\\,\\mu\\text{T}$"
    ],
    correctIndex: 2,
    explanation: "Using the Ampere-Maxwell law for a circular loop of radius $r < R$, the enclosed displacement current is $I_{d,\\text{enc}} = I\\left(\\frac{r^2}{R^2}\\right)$. Thus $B(2\\pi r) = \\mu_0 I\\frac{r^2}{R^2} \\implies B = \\frac{\\mu_0 I r}{2\\pi R^2} = \\frac{(4\\pi \\times 10^{-7})(2.0)(0.02)}{2\\pi(0.05)^2} = 3.2 \\times 10^{-6}\\,\\text{T} = 3.2\\,\\mu\\text{T}$.",
    difficulty: "Tricky",
    topic: "Ampere-Maxwell Law",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-08-16",
    subject: "physics",
    chapterId: "phy-8",
    question: "An isotropic point source radiates electromagnetic waves uniformly in free space with an average power of $30\\,\\text{W}$. What is the RMS electric field $E_{\\text{rms}}$ at a distance of $3\\,\\text{m}$ from the source? ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$, $c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: [
      "$5\\,\\text{V/m}$",
      "$10\\sqrt{2}\\,\\text{V/m}$",
      "$30\\,\\text{V/m}$",
      "$10\\,\\text{V/m}$"
    ],
    correctIndex: 3,
    explanation: "The wave intensity at distance $r = 3\\,\\text{m}$ is $I = \\frac{P}{4\\pi r^2} = \\frac{30}{4\\pi(9)} = \\frac{5}{6\\pi}\\,\\text{W/m}^2$. Using $I = c\\varepsilon_0 E_{\\text{rms}}^2 = \\frac{E_{\\text{rms}}^2}{\\mu_0 c}$, we obtain $E_{\\text{rms}}^2 = I\\mu_0 c = \\left(\\frac{5}{6\\pi}\\right)(4\\pi \\times 10^{-7})(3 \\times 10^8) = 100\\,\\text{V}^2/\\text{m}^2$, so $E_{\\text{rms}} = 10\\,\\text{V/m}$.",
    difficulty: "Tricky",
    topic: "Intensity & Electric Field Amplitude",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 9: Ray Optics and Optical Instruments (phy-9)
  // =========================================================================
  {
    id: "OUT-PHY-09-07",
    subject: "physics",
    chapterId: "phy-9",
    question: "A real object placed in front of a spherical mirror produces a virtual, erect, and magnified image. The mirror and object position must be:",
    options: [
      "A concave mirror with the object placed between its pole and principal focus",
      "A convex mirror with the object placed between its pole and principal focus",
      "A concave mirror with the object placed beyond its centre of curvature",
      "A plane mirror at any finite distance"
    ],
    correctIndex: 0,
    explanation: "A concave mirror forms a virtual, erect, and enlarged image when the real object is located within its focal length (between the pole and principal focus). A convex mirror always forms a diminished virtual image of a real object.",
    difficulty: "Easy",
    topic: "Spherical Mirrors",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-09-08",
    subject: "physics",
    chapterId: "phy-9",
    question: "An equiconcave glass lens has a focal length of $-25\\,\\text{cm}$ in air. What is its optical power?",
    options: [
      "$+4.0\\,\\text{D}$",
      "$-4.0\\,\\text{D}$",
      "$-0.04\\,\\text{D}$",
      "$-2.5\\,\\text{D}$"
    ],
    correctIndex: 1,
    explanation: "Optical power in dioptres is $P = \\frac{1}{f(\\text{in m})} = \\frac{1}{-0.25\\,\\text{m}} = -4.0\\,\\text{D}$.",
    difficulty: "Easy",
    topic: "Power of a Lens",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-09-09",
    subject: "physics",
    chapterId: "phy-9",
    question: "Total internal reflection (TIR) occurs at the boundary between two transparent media when light travels from:",
    options: [
      "An optically rarer medium to a denser medium at an angle of incidence less than the critical angle",
      "An optically rarer medium to a denser medium at an angle of incidence greater than the critical angle",
      "An optically denser medium to a rarer medium at an angle of incidence greater than the critical angle",
      "An optically denser medium to a rarer medium at normal incidence"
    ],
    correctIndex: 2,
    explanation: "TIR requires two necessary conditions: light must be travelling from an optically denser medium toward a rarer medium, and the angle of incidence must exceed the critical angle $i_c = \\sin^{-1}(\\mu_{\\text{rarer}}/\\mu_{\\text{denser}})$.",
    difficulty: "Easy",
    topic: "Total Internal Reflection",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-09-10",
    subject: "physics",
    chapterId: "phy-9",
    question: "A convexo-concave (meniscus) glass lens of refractive index $\\mu = 1.5$ has radii of curvature $R_1 = +20\\,\\text{cm}$ and $R_2 = +60\\,\\text{cm}$. What is the focal length of this lens in air?",
    options: [
      "$+30\\,\\text{cm}$",
      "$+40\\,\\text{cm}$",
      "$-60\\,\\text{cm}$",
      "$+60\\,\\text{cm}$"
    ],
    correctIndex: 3,
    explanation: "By the lens maker's formula, $\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = (1.5 - 1)\\left(\\frac{1}{20} - \\frac{1}{60}\\right) = 0.5\\left(\\frac{2}{60}\\right) = \\frac{1}{60}\\,\\text{cm}^{-1}$, so $f = +60\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Lens Maker's Formula",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-09-11",
    subject: "physics",
    chapterId: "phy-9",
    question: "The refractive indices of glass and water relative to air are $\\frac{3}{2}$ and $\\frac{4}{3}$ respectively. What is the critical angle for a light ray travelling from glass into water?",
    options: [
      "$\\sin^{-1}\\left(\\frac{8}{9}\\right)$",
      "$\\sin^{-1}\\left(\\frac{3}{4}\\right)$",
      "$\\sin^{-1}\\left(\\frac{2}{3}\\right)$",
      "$\\sin^{-1}\\left(\\frac{9}{8}\\right)$"
    ],
    correctIndex: 0,
    explanation: "For a ray passing from glass ($\\mu_g = 3/2$) to water ($\\mu_w = 4/3$), Snell's law at the critical angle gives $\\mu_g\\sin i_c = \\mu_w\\sin 90^\\circ$, so $\\sin i_c = \\frac{4/3}{3/2} = \\frac{8}{9}$, i.e., $i_c = \\sin^{-1}\\left(\\frac{8}{9}\\right)$.",
    difficulty: "Moderate",
    topic: "Critical Angle at Interface",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-09-12",
    subject: "physics",
    chapterId: "phy-9",
    question: "A small ink dot on a paper is viewed vertically from above through a glass slab of thickness $9\\,\\text{cm}$ ($\\mu_g = 1.5$) covered by a $4\\,\\text{cm}$ thick layer of water ($\\mu_w = \\frac{4}{3}$). What is the total apparent upward shift of the dot?",
    options: [
      "$3\\,\\text{cm}$",
      "$4\\,\\text{cm}$",
      "$5\\,\\text{cm}$",
      "$9\\,\\text{cm}$"
    ],
    correctIndex: 1,
    explanation: "For normal viewing through parallel slabs, total apparent shift is the sum of individual shifts: $\\Delta y = t_g\\left(1 - \\frac{1}{\\mu_g}\\right) + t_w\\left(1 - \\frac{1}{\\mu_w}\\right) = 9\\left(1 - \\frac{2}{3}\\right) + 4\\left(1 - \\frac{3}{4}\\right) = 3 + 1 = 4\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Apparent Depth & Normal Shift",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-09-13",
    subject: "physics",
    chapterId: "phy-9",
    question: "An astronomical refracting telescope has an objective of focal length $150\\,\\text{cm}$ and an eyepiece of focal length $5\\,\\text{cm}$. When the final image is formed at the least distance of distinct vision $D = 25\\,\\text{cm}$, what are the magnitude of its magnifying power and the length of the telescope tube?",
    options: [
      "$30;\\; 155\\,\\text{cm}$",
      "$36;\\; 155\\,\\text{cm}$",
      "$36;\\; 154.17\\,\\text{cm}$",
      "$30;\\; 154.17\\,\\text{cm}$"
    ],
    correctIndex: 2,
    explanation: "At near point $D = 25\\,\\text{cm}$, $|m| = \\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right) = \\frac{150}{5}\\left(1 + \\frac{5}{25}\\right) = 30 \\times 1.2 = 36$. For the eyepiece, $\\frac{1}{-25} - \\frac{1}{u_e} = \\frac{1}{5} \\implies |u_e| = \\frac{25}{6} \\approx 4.17\\,\\text{cm}$, so tube length is $L = f_o + |u_e| = 150 + 4.17 = 154.17\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Astronomical Telescope",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-09-14",
    subject: "physics",
    chapterId: "phy-9",
    question: "A biconvex lens made of glass ($\\mu_g = 1.5$) has a focal length of $+15\\,\\text{cm}$ in air. When completely immersed in carbon disulphide ($\\mu_l = 1.65$), what is its new focal length?",
    options: [
      "$+82.5\\,\\text{cm}$",
      "$-165\\,\\text{cm}$",
      "$-30\\,\\text{cm}$",
      "$-82.5\\,\\text{cm}$"
    ],
    correctIndex: 3,
    explanation: "Using $\\frac{f_l}{f_a} = \\frac{\\mu_g - 1}{(\\mu_g/\\mu_l) - 1} = \\frac{1.5 - 1}{(1.5/1.65) - 1} = \\frac{0.5}{-0.15/1.65} = -5.5$, we get $f_l = -5.5 \\times 15 = -82.5\\,\\text{cm}$. Because $\\mu_l > \\mu_g$, the converging glass lens behaves as a diverging lens.",
    difficulty: "Tricky",
    topic: "Lens Immersed in Liquid",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-09-15",
    subject: "physics",
    chapterId: "phy-9",
    question: "A glass prism has refractive index $\\mu = \\sqrt{2}$ in air. What is the minimum refracting angle $A$ of the prism above which NO ray of light incident at any angle on the first face can emerge from the second face?",
    options: [
      "$90^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$120^\\circ$"
    ],
    correctIndex: 0,
    explanation: "The critical angle for glass-air is $i_c = \\sin^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right) = 45^\\circ$. Inside the prism, $r_1 \\le i_c$ for any incident ray, and for no ray to emerge we require $r_2 = A - r_1 > i_c$ even at maximum $r_1 = i_c$. Hence the limiting prism angle is $A = 2i_c = 90^\\circ$.",
    difficulty: "Tricky",
    topic: "Prism & Total Internal Reflection",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-09-16",
    subject: "physics",
    chapterId: "phy-9",
    question: "An equiconvex glass lens ($\\mu_g = 1.5$) of focal length $20\\,\\text{cm}$ rests horizontally on a plane mirror, and a pin held $20\\,\\text{cm}$ above the lens coincides with its own inverted image. When a thin layer of transparent liquid fills the space between the lower surface of the lens and the mirror, the pin must be raised to $25\\,\\text{cm}$ above the lens to regain coincidence. What is the refractive index of the liquid?",
    options: [
      "$1.33$",
      "$1.20$",
      "$1.25$",
      "$1.40$"
    ],
    correctIndex: 1,
    explanation: "For the equiconvex lens, $\\frac{1}{20} = (1.5 - 1)\\frac{2}{R} \\implies R = 20\\,\\text{cm}$. The liquid forms a plano-concave lens of focal length $f_l$ given by $\\frac{1}{f_l} = (\\mu_l - 1)\\left(-\\frac{1}{20}\\right)$. For the combined focal length $F = 25\\,\\text{cm}$, $\\frac{1}{25} = \\frac{1}{20} - \\frac{\\mu_l - 1}{20} \\implies \\frac{\\mu_l - 1}{20} = \\frac{1}{100} \\implies \\mu_l = 1.20$.",
    difficulty: "Tricky",
    topic: "Combination of Lens & Liquid Lens",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 10: Wave Optics (phy-10)
  // =========================================================================
  {
    id: "OUT-PHY-10-07",
    subject: "physics",
    chapterId: "phy-10",
    question: "Why do two independent sodium lamps fail to produce a steady, observable interference pattern on a screen?",
    options: [
      "Sodium lamps emit polychromatic light spanning all visible wavelengths.",
      "The intensities of two sodium lamps cannot be matched accurately.",
      "Light waves from independent sources do not maintain a constant phase relationship over time.",
      "Light emitted by sodium lamps is completely plane-polarized."
    ],
    correctIndex: 2,
    explanation: "Atoms in independent light sources emit wave trains with random, rapidly fluctuating phase jumps (on timescales of $\\sim 10^{-8}\\,\\text{s}$), so the two sources are incoherent and the interference pattern shifts too fast for observation.",
    difficulty: "Easy",
    topic: "Coherent Sources",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-10-08",
    subject: "physics",
    chapterId: "phy-10",
    question: "When a plane monochromatic light wavefront passes from air into glass of refractive index $n = 1.5$, how do its frequency, speed, and wavelength change?",
    options: [
      "Speed increases and wavelength decreases.",
      "Frequency decreases and wavelength remains unchanged.",
      "Speed remains unchanged and frequency increases.",
      "Frequency remains unchanged while speed and wavelength decrease by a factor of $1.5$."
    ],
    correctIndex: 3,
    explanation: "During refraction across a boundary, the wave frequency $f$ stays constant. Since $v = \\frac{c}{n}$ and $\\lambda = \\frac{\\lambda_0}{n}$, both speed and wavelength decrease by the factor $n = 1.5$.",
    difficulty: "Easy",
    topic: "Huygens' Principle & Refraction",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-10-09",
    subject: "physics",
    chapterId: "phy-10",
    question: "In a Fraunhofer single-slit diffraction experiment, if the slit width $a$ is halved while keeping wavelength $\\lambda$ and screen distance $D$ unchanged, the linear width of the central bright maximum on the screen:",
    options: [
      "Doubles",
      "Halves",
      "Becomes four times",
      "Remains unchanged"
    ],
    correctIndex: 0,
    explanation: "The linear width of the central diffraction maximum between the first minima on either side is $W = \\frac{2\\lambda D}{a}$. Halving $a$ doubles $W$.",
    difficulty: "Easy",
    topic: "Single Slit Diffraction",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-10-10",
    subject: "physics",
    chapterId: "phy-10",
    question: "In a Young's double-slit experiment with slit separation $d = 0.5\\,\\text{mm}$, screen distance $D = 1.0\\,\\text{m}$, and wavelength $\\lambda = 500\\,\\text{nm}$, what is the linear distance on the screen between the $3\\text{rd}$ bright fringe on one side of the central maximum and the $2\\text{nd}$ dark fringe on the opposite side?",
    options: [
      "$3.5\\,\\text{mm}$",
      "$4.5\\,\\text{mm}$",
      "$5.0\\,\\text{mm}$",
      "$1.5\\,\\text{mm}$"
    ],
    correctIndex: 1,
    explanation: "The fringe width is $\\beta = \\frac{\\lambda D}{d} = \\frac{(500 \\times 10^{-9})(1.0)}{0.5 \\times 10^{-3}} = 1.0\\,\\text{mm}$. The $3\\text{rd}$ bright fringe is at $+3\\beta = +3.0\\,\\text{mm}$, and the $2\\text{nd}$ dark fringe on the opposite side is at $-1.5\\beta = -1.5\\,\\text{mm}$. The separation between them is $3.0 + 1.5 = 4.5\\,\\text{mm}$.",
    difficulty: "Moderate",
    topic: "Young's Double-Slit Fringe Positions",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-10-11",
    subject: "physics",
    chapterId: "phy-10",
    question: "In an interference pattern formed by two coherent light waves, the ratio of maximum intensity to minimum intensity is $25 : 9$. What is the ratio of the individual intensities $I_1 : I_2$ of the two waves?",
    options: [
      "$5 : 3$",
      "$4 : 1$",
      "$16 : 1$",
      "$25 : 9$"
    ],
    correctIndex: 2,
    explanation: "Since $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2 = \\frac{25}{9}$, taking the square root gives $\\frac{a_1 + a_2}{a_1 - a_2} = \\frac{5}{3}$, which solves to $\\frac{a_1}{a_2} = 4$. Therefore, $\\frac{I_1}{I_2} = \\left(\\frac{a_1}{a_2}\\right)^2 = 16 : 1$.",
    difficulty: "Moderate",
    topic: "Interference Intensity Ratio",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-10-12",
    subject: "physics",
    chapterId: "phy-10",
    question: "Monochromatic light of wavelength $600\\,\\text{nm}$ is incident normally on a single slit of width $0.3\\,\\text{mm}$, and the diffraction pattern is observed on a screen $1.5\\,\\text{m}$ away. What is the distance of the first secondary maximum from the centre of the central maximum?",
    options: [
      "$3.0\\,\\text{mm}$",
      "$6.0\\,\\text{mm}$",
      "$1.5\\,\\text{mm}$",
      "$4.5\\,\\text{mm}$"
    ],
    correctIndex: 3,
    explanation: "The first secondary maximum in single-slit diffraction occurs at path difference $a\\sin\\theta \\approx \\frac{3\\lambda}{2}$, giving $y = \\frac{3\\lambda D}{2a} = \\frac{3(600 \\times 10^{-9})(1.5)}{2(0.3 \\times 10^{-3})} = 4.5 \\times 10^{-3}\\,\\text{m} = 4.5\\,\\text{mm}$.",
    difficulty: "Moderate",
    topic: "Single Slit Secondary Maxima",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-10-13",
    subject: "physics",
    chapterId: "phy-10",
    question: "Unpolarized light of intensity $I_0$ passes successively through two polaroids $P_1$ and $P_2$. If the intensity of the light emerging from $P_2$ is $\\frac{3}{8}I_0$, what is the acute angle between the pass-axes of $P_1$ and $P_2$?",
    options: [
      "$30^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$37^\\circ$"
    ],
    correctIndex: 0,
    explanation: "After passing through $P_1$, the unpolarized beam becomes linearly polarized with intensity $\\frac{I_0}{2}$. By Malus's law, the intensity after $P_2$ is $\\frac{I_0}{2}\\cos^2\\theta = \\frac{3}{8}I_0 \\implies \\cos^2\\theta = \\frac{3}{4} \\implies \\cos\\theta = \\frac{\\sqrt{3}}{2}$, so $\\theta = 30^\\circ$.",
    difficulty: "Moderate",
    topic: "Malus's Law",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-10-14",
    subject: "physics",
    chapterId: "phy-10",
    question: "In a Young's double-slit experiment using two identical slits, the intensity at the central maximum is $I_0$. If one of the slits is completely covered with opaque paper, what is the new intensity at that same point on the screen?",
    options: [
      "$\\frac{I_0}{2}$",
      "$\\frac{I_0}{4}$",
      "$I_0$",
      "$\\frac{I_0}{8}$"
    ],
    correctIndex: 1,
    explanation: "With two identical slits each producing amplitude $a$ (intensity $I_1 = a^2$), constructive interference at the central maximum gives $I_0 = (a + a)^2 = 4a^2$. Covering one slit leaves intensity $a^2 = \\frac{I_0}{4}$.",
    difficulty: "Tricky",
    topic: "Coherent Addition of Amplitudes",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-10-15",
    subject: "physics",
    chapterId: "phy-10",
    question: "In a Young's double-slit experiment illuminated by white light (wavelengths $400\\,\\text{nm}$ to $750\\,\\text{nm}$), the slit separation is $d = 1.2\\,\\text{mm}$ and the screen is at $D = 1.0\\,\\text{m}$. Which visible wavelength is missing at a point on the screen directly in front of one of the slits ($y = \\frac{d}{2} = 0.6\\,\\text{mm}$)?",
    options: [
      "$600\\,\\text{nm}$",
      "$540\\,\\text{nm}$",
      "$480\\,\\text{nm}$",
      "$720\\,\\text{nm}$"
    ],
    correctIndex: 2,
    explanation: "At $y = \\frac{d}{2} = 0.6\\,\\text{mm}$, the path difference is $\\Delta = \\frac{yd}{D} = \\frac{(0.6 \\times 10^{-3})(1.2 \\times 10^{-3})}{1.0} = 720\\,\\text{nm}$. Destructive interference occurs when $\\Delta = (2n - 1)\\frac{\\lambda}{2} \\implies \\lambda = \\frac{1440}{2n - 1}\\,\\text{nm}$. For $n = 2$, $\\lambda = \\frac{1440}{3} = 480\\,\\text{nm}$, which is the only value in the visible range $400\\text{--}750\\,\\text{nm}$.",
    difficulty: "Tricky",
    topic: "White Light Interference & Missing Wavelengths",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-10-16",
    subject: "physics",
    chapterId: "phy-10",
    question: "Unpolarized light of intensity $I_0$ is incident on a polaroid $P_1$, followed by a crossed polaroid $P_2$ (pass-axis at $90^\\circ$ to $P_1$). A middle polaroid $P_3$ placed between $P_1$ and $P_2$ is rotated through one full revolution ($360^\\circ$) in its own plane. What is the maximum transmitted intensity emerging from $P_2$, and how many times is this maximum reached during one complete revolution of $P_3$?",
    options: [
      "$\\frac{I_0}{4};\\; 2$ times",
      "$\\frac{I_0}{8};\\; 2$ times",
      "$\\frac{I_0}{16};\\; 4$ times",
      "$\\frac{I_0}{8};\\; 4$ times"
    ],
    correctIndex: 3,
    explanation: "If $P_3$ makes angle $\\theta$ with $P_1$, it makes $(90^\\circ - \\theta)$ with $P_2$. By Malus's law, $I_{\\text{out}} = \\frac{I_0}{2}\\cos^2\\theta\\sin^2\\theta = \\frac{I_0}{8}\\sin^2(2\\theta)$. The maximum intensity is $\\frac{I_0}{8}$ whenever $\\sin^2(2\\theta) = 1$, which occurs at $\\theta = 45^\\circ, 135^\\circ, 225^\\circ, 315^\\circ$ ($4$ times per revolution).",
    difficulty: "Tricky",
    topic: "Rotating Polarizer & Malus's Law",
    source: "Outside Bank Exclusive"
  },
];
