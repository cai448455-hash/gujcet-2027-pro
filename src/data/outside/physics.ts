import { Question } from '../../types/exam';

export const OUTSIDE_PHYSICS: Question[] = [
  // =========================================================================
  // Chapter 1: Electric Charges and Fields (phy-1)
  // =========================================================================
  {
    id: "OUT-PHY-01-01",
    subject: "physics",
    chapterId: "phy-1",
    question: "Which statement accurately describes the graph of the magnitude of electric field $E$ versus distance $r$ from the centre of a uniformly charged thin spherical shell of radius $R$ and total charge $+Q$?",
    options: [
      "$E$ increases linearly with $r$ for $r < R$ and decreases as $1/r^2$ for $r > R$.",
      "$E = 0$ everywhere for $r < R$, jumps discontinuously to $\\frac{Q}{4\\pi\\varepsilon_0 R^2}$ at $r = R^+$, and decreases as $1/r^2$ for $r > R$.",
      "$E$ is constant and non-zero for $r < R$ and decreases as $1/r$ for $r > R$.",
      "$E = 0$ for $r < R$ and remains constant at $\\frac{Q}{4\\pi\\varepsilon_0 R^2}$ for all $r > R$."
    ],
    correctIndex: 1,
    explanation: "By Gauss's law, a Gaussian sphere of radius $r < R$ encloses zero charge, so $E = 0$ inside the shell. Just outside the surface ($r = R^+$), the field jumps discontinuously to $\\frac{Q}{4\\pi\\varepsilon_0 R^2}$, and for $r > R$ it behaves like a point charge at the centre: $E(r) = \\frac{Q}{4\\pi\\varepsilon_0 r^2} \\propto \\frac{1}{r^2}$.",
    difficulty: "Easy",
    topic: "Gauss's Law & Graphical Analysis",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-01-02",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two point charges $q_1$ and $q_2$ are placed in vacuum. If $12$ electric field lines originate from $q_1$, of which $8$ terminate on $q_2$ and the remaining $4$ extend to infinity, what is the ratio $\\frac{q_1}{q_2}$?",
    options: [
      "$+\\frac{3}{2}$",
      "$-\\frac{2}{3}$",
      "$-\\frac{3}{2}$",
      "$-3$"
    ],
    correctIndex: 2,
    explanation: "Field lines originate on positive charges ($q_1 > 0$) and terminate on negative charges ($q_2 < 0$). Because the number of field lines originating from or terminating on a charge is proportional to its magnitude, $\\frac{|q_1|}{|q_2|} = \\frac{12}{8} = \\frac{3}{2}$. Including the opposite signs gives $\\frac{q_1}{q_2} = -\\frac{3}{2}$.",
    difficulty: "Easy",
    topic: "Electric Field Lines",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-01-03",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two identical pith balls, each of mass $m$ and carrying equal charge $q$, are suspended from a common point by light insulating threads of length $L$. In equilibrium, each thread makes a small angle $\\theta$ with the vertical ($\\sin\\theta \\approx \\tan\\theta$). How does the equilibrium separation $x$ between the balls depend on $q$?",
    options: [
      "$x \\propto q^{2/3}$",
      "$x \\propto q$",
      "$x \\propto q^{1/2}$",
      "$x \\propto q^{1/3}$"
    ],
    correctIndex: 0,
    explanation: "For equilibrium of each ball, $T\\sin\\theta = \\frac{kq^2}{x^2}$ and $T\\cos\\theta = mg$, giving $\\tan\\theta = \\frac{kq^2}{mgx^2}$. For small $\\theta$, $\\tan\\theta \\approx \\sin\\theta = \\frac{x}{2L}$. Equating the two gives $\\frac{x}{2L} = \\frac{kq^2}{mgx^2} \\implies x^3 = \\frac{2kLq^2}{mg}$, hence $x \\propto q^{2/3}$.",
    difficulty: "Moderate",
    topic: "Coulomb's Law & Mechanical Equilibrium",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-01-04",
    subject: "physics",
    chapterId: "phy-1",
    question: "A uniform electric field $\\vec{E} = E_0\\hat{j}$ passes through an open hemispherical bowl of radius $R$ whose flat circular rim lies in the $xz$-plane (with the curved dome extending into $y > 0$). What is the magnitude of the electric flux through the curved hemispherical surface?",
    options: [
      "$2\\pi R^2 E_0$",
      "$4\\pi R^2 E_0$",
      "$0$",
      "$\\pi R^2 E_0$"
    ],
    correctIndex: 3,
    explanation: "Consider a closed surface formed by the curved hemisphere plus its flat circular base in the $xz$-plane. Since there is no charge enclosed, $\\Phi_{\\text{curved}} + \\Phi_{\\text{base}} = 0$. The flux entering through the flat base of area $\\pi R^2$ perpendicular to $\\vec{E} = E_0\\hat{j}$ has magnitude $\\pi R^2 E_0$, so the flux emerging through the curved surface is also $\\pi R^2 E_0$.",
    difficulty: "Moderate",
    topic: "Electric Flux & Gauss's Law",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-01-05",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two identical point charges $+Q$ are fixed at $(-a, 0)$ and $(+a, 0)$. A small bead of mass $m$ and charge $-q$ is constrained to move along the $y$-axis. For small displacements $y \\ll a$ from the origin, what is the angular frequency $\\omega$ of simple harmonic oscillation of the bead?",
    options: [
      "$\\sqrt{\\frac{Qq}{4\\pi\\varepsilon_0 m a^3}}$",
      "$\\sqrt{\\frac{Qq}{\\pi\\varepsilon_0 m a^3}}$",
      "$\\sqrt{\\frac{Qq}{2\\pi\\varepsilon_0 m a^3}}$",
      "$\\sqrt{\\frac{Qq}{2\\pi\\varepsilon_0 m a^2}}$"
    ],
    correctIndex: 2,
    explanation: "At displacement $y$ along the $y$-axis, the horizontal force components cancel and the net restoring force is $F_y = -2\\left(\\frac{1}{4\\pi\\varepsilon_0}\\frac{Qq}{a^2 + y^2}\\right)\\frac{y}{\\sqrt{a^2 + y^2}}$. For $y \\ll a$, $F_y \\approx -\\left(\\frac{Qq}{2\\pi\\varepsilon_0 a^3}\\right)y = -ky$. Hence $\\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{Qq}{2\\pi\\varepsilon_0 m a^3}}$.",
    difficulty: "Tricky",
    topic: "Superposition & SHM",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-01-06",
    subject: "physics",
    chapterId: "phy-1",
    question: "A non-conducting solid sphere of radius $R$ has a radially varying volume charge density $\\rho(r) = \\rho_0\\left(\\frac{r}{R}\\right)$ for $r \\le R$. At what distance $r$ ($0 < r < R$) from the centre is the electric field magnitude equal to $\\frac{1}{4}$ of its value at the surface $r = R$?",
    options: [
      "$\\frac{R}{2}$",
      "$\\frac{R}{4}$",
      "$\\frac{R}{\\sqrt{2}}$",
      "$\\frac{R}{2^{1/3}}$"
    ],
    correctIndex: 0,
    explanation: "The charge enclosed within radius $r \\le R$ is $q_{\\text{enc}}(r) = \\int_0^r \\rho_0\\left(\\frac{r'}{R}\\right)4\\pi r'^2\\,dr' = \\frac{\\pi\\rho_0 r^4}{R}$. By Gauss's law, $E(r) = \\frac{q_{\\text{enc}}(r)}{4\\pi\\varepsilon_0 r^2} = \\frac{\\rho_0 r^2}{4\\varepsilon_0 R} \\propto r^2$. Setting $E(r) = \\frac{1}{4}E(R)$ gives $\\left(\\frac{r}{R}\\right)^2 = \\frac{1}{4}$, so $r = \\frac{R}{2}$.",
    difficulty: "Tricky",
    topic: "Gauss's Law for Non-Uniform Density",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 2: Electrostatic Potential and Capacitance (phy-2)
  // =========================================================================
  {
    id: "OUT-PHY-02-01",
    subject: "physics",
    chapterId: "phy-2",
    question: "Four equipotential planes parallel to the $yz$-plane are located at $x = 1\\,\\text{m}, 2\\,\\text{m}, 3\\,\\text{m}, 4\\,\\text{m}$ and have potentials $20\\,\\text{V}, 15\\,\\text{V}, 10\\,\\text{V}, 5\\,\\text{V}$ respectively. What is the electric field vector $\\vec{E}$ in this region?",
    options: [
      "$-5\\hat{i}\\,\\text{V/m}$",
      "$+5\\hat{j}\\,\\text{V/m}$",
      "$+5\\hat{i}\\,\\text{V/m}$",
      "$+20\\hat{i}\\,\\text{V/m}$"
    ],
    correctIndex: 2,
    explanation: "Since the potential depends only on $x$ and decreases uniformly by $5\\,\\text{V}$ per metre along $+x$, $\\vec{E} = -\\frac{dV}{dx}\\hat{i} = -\\left(\\frac{15 - 20}{2 - 1}\\right)\\hat{i} = +5\\hat{i}\\,\\text{V/m}$. Electric field always points from higher potential to lower potential.",
    difficulty: "Easy",
    topic: "Equipotential Surfaces & Field",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-02-02",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate air capacitor is connected to a DC battery of constant voltage $V$ and stores electrostatic energy $U$. Keeping the battery connected, the separation between the plates is slowly doubled. What is the new energy stored in the capacitor?",
    options: [
      "$2U$",
      "$4U$",
      "$\\frac{U}{4}$",
      "$\\frac{U}{2}$"
    ],
    correctIndex: 3,
    explanation: "Doubling the plate separation halves the capacitance ($C' = C/2$). Because the battery remains connected, the potential difference $V$ stays constant. Thus $U' = \\frac{1}{2}C'V^2 = \\frac{1}{2}\\left(\\frac{C}{2}\\right)V^2 = \\frac{U}{2}$.",
    difficulty: "Easy",
    topic: "Energy in Capacitor with Battery",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-02-03",
    subject: "physics",
    chapterId: "phy-2",
    question: "Two concentric thin conducting spherical shells of radii $R$ and $2R$ carry net charges $+Q$ and $-3Q$ respectively. Taking the potential at infinity to be zero, what is the electrostatic potential of the inner shell?",
    options: [
      "$+\\frac{Q}{8\\pi\\varepsilon_0 R}$",
      "$-\\frac{Q}{8\\pi\\varepsilon_0 R}$",
      "$-\\frac{Q}{4\\pi\\varepsilon_0 R}$",
      "$-\\frac{3Q}{8\\pi\\varepsilon_0 R}$"
    ],
    correctIndex: 1,
    explanation: "The potential at the inner shell of radius $R$ is the sum of potentials due to its own charge $+Q$ and the outer shell's charge $-3Q$ (since the inner shell lies inside the outer shell of radius $2R$): $V_{\\text{inner}} = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{Q}{R} - \\frac{3Q}{2R}\\right) = -\\frac{Q}{8\\pi\\varepsilon_0 R}$.",
    difficulty: "Moderate",
    topic: "Potential of Concentric Shells",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-02-04",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate capacitor of plate area $A$, separation $d$, and air capacitance $C_0$ has its left half of area $A/2$ filled with a dielectric of constant $K_1 = 2$ and its right half of area $A/2$ filled with a dielectric of constant $K_2 = 4$ (both spanning the full plate separation $d$). What is the new capacitance?",
    options: [
      "$3C_0$",
      "$\\frac{8}{3}C_0$",
      "$6C_0$",
      "$\\frac{4}{3}C_0$"
    ],
    correctIndex: 0,
    explanation: "The two halves share the same potential difference across separation $d$, so they act as two capacitors in parallel, each of area $A/2$: $C = C_1 + C_2 = \\frac{K_1\\varepsilon_0 (A/2)}{d} + \\frac{K_2\\varepsilon_0 (A/2)}{d} = \\left(\\frac{K_1 + K_2}{2}\\right)C_0 = \\left(\\frac{2 + 4}{2}\\right)C_0 = 3C_0$.",
    difficulty: "Moderate",
    topic: "Parallel Dielectric Capacitor",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-02-05",
    subject: "physics",
    chapterId: "phy-2",
    question: "A $3\\,\\mu\\text{F}$ capacitor charged to $100\\,\\text{V}$ and a $6\\,\\mu\\text{F}$ capacitor charged to $20\\,\\text{V}$ are disconnected from their batteries and then connected in parallel with opposite polarities (positive plate of one joined to negative plate of the other). How much electrostatic energy is dissipated as heat during charge redistribution?",
    options: [
      "$1.8\\,\\text{mJ}$",
      "$6.4\\,\\text{mJ}$",
      "$16.2\\,\\text{mJ}$",
      "$14.4\\,\\text{mJ}$"
    ],
    correctIndex: 3,
    explanation: "Initial charges are $q_1 = 3 \\times 100 = 300\\,\\mu\\text{C}$ and $q_2 = 6 \\times 20 = 120\\,\\mu\\text{C}$. With opposite polarity connection, net charge is $q_{\\text{net}} = 300 - 120 = 180\\,\\mu\\text{C}$ across $C_{\\text{eq}} = 9\\,\\mu\\text{F}$, giving final voltage $V_f = 20\\,\\text{V}$. Energy lost is $\\Delta U = U_i - U_f = \\left[\\frac{1}{2}(3)(100)^2 + \\frac{1}{2}(6)(20)^2\\right] - \\frac{1}{2}(9)(20)^2 = 16200 - 1800 = 14400\\,\\mu\\text{J} = 14.4\\,\\text{mJ}$.",
    difficulty: "Tricky",
    topic: "Charge Sharing & Energy Loss",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-02-06",
    subject: "physics",
    chapterId: "phy-2",
    question: "A short electric dipole of dipole moment $\\vec{p} = p\\hat{i}$ is fixed at the origin. What is the work done by an external agent in slowly moving a point charge $+q_0$ from the point $(0, d, 0)$ to the point $(d, 0, 0)$ (where $d$ is much larger than the dipole length)?",
    options: [
      "$\\frac{q_0 p}{2\\pi\\varepsilon_0 d^2}$",
      "$\\frac{q_0 p}{4\\pi\\varepsilon_0 d^2}$",
      "$0$",
      "$-\\frac{q_0 p}{4\\pi\\varepsilon_0 d^2}$"
    ],
    correctIndex: 1,
    explanation: "The initial point $(0, d, 0)$ lies on the equatorial plane of the dipole, so $V_i = 0$. The final point $(d, 0, 0)$ lies on the positive axial line ($\\theta = 0^\\circ$), where $V_f = \\frac{p}{4\\pi\\varepsilon_0 d^2}$. Work done by the external agent is $W_{\\text{ext}} = q_0(V_f - V_i) = \\frac{q_0 p}{4\\pi\\varepsilon_0 d^2}$.",
    difficulty: "Tricky",
    topic: "Dipole Potential & Work Done",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 3: Current Electricity (phy-3)
  // =========================================================================
  {
    id: "OUT-PHY-03-01",
    subject: "physics",
    chapterId: "phy-3",
    question: "For two ohmic metallic wires $A$ and $B$, the $I$-$V$ characteristics are plotted with current $I$ on the vertical axis and voltage $V$ on the horizontal axis using identical scales. If line $A$ makes an angle of $60^\\circ$ and line $B$ makes an angle of $30^\\circ$ with the $V$-axis, what is the ratio of their resistances $R_A : R_B$?",
    options: [
      "$1 : 3$",
      "$3 : 1$",
      "$1 : \\sqrt{3}$",
      "$\\sqrt{3} : 1$"
    ],
    correctIndex: 0,
    explanation: "On an $I$-$V$ plot with $I$ on the $y$-axis and $V$ on the $x$-axis, the slope is $\\frac{I}{V} = \\frac{1}{R} = \\tan\\theta$. Therefore, $\\frac{R_A}{R_B} = \\frac{\\tan 30^\\circ}{\\tan 60^\\circ} = \\frac{1/\\sqrt{3}}{\\sqrt{3}} = \\frac{1}{3}$.",
    difficulty: "Easy",
    topic: "Ohm's Law & Graphical Slope",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-03-02",
    subject: "physics",
    chapterId: "phy-3",
    question: "A steady current $I$ flows through a solid metallic conductor of non-uniform circular cross-section whose radius increases uniformly from $r$ at end $P$ to $2r$ at end $Q$. What is the ratio of the drift speed of free electrons at $P$ to that at $Q$ ($v_{d,P} : v_{d,Q}$)?",
    options: [
      "$1 : 4$",
      "$2 : 1$",
      "$1 : 2$",
      "$4 : 1$"
    ],
    correctIndex: 3,
    explanation: "In steady state, the current $I = n e A v_d$ is the same at every cross-section, and free electron density $n$ is constant for the metal. Thus $v_d \\propto \\frac{1}{A} \\propto \\frac{1}{r^2}$, giving $\\frac{v_{d,P}}{v_{d,Q}} = \\left(\\frac{2r}{r}\\right)^2 = 4 : 1$.",
    difficulty: "Easy",
    topic: "Drift Velocity Continuity",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-03-03",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a meter bridge experiment, an unknown resistor $R$ is placed in the left gap and a $30\\,\\Omega$ resistor in the right gap, giving a null point at $40\\,\\text{cm}$ from the left end. When another resistor $X$ is connected in parallel across the $30\\,\\Omega$ resistor, the null point shifts to $50\\,\\text{cm}$ from the left end. What is the value of $X$?",
    options: [
      "$20\\,\\Omega$",
      "$40\\,\\Omega$",
      "$60\\,\\Omega$",
      "$30\\,\\Omega$"
    ],
    correctIndex: 2,
    explanation: "Initially, $\\frac{R}{30} = \\frac{40}{100 - 40} = \\frac{2}{3} \\implies R = 20\\,\\Omega$. When $X$ is placed in parallel with $30\\,\\Omega$, the null point at $50\\,\\text{cm}$ means the right-gap equivalent resistance equals $R = 20\\,\\Omega$. Hence $\\frac{30X}{30 + X} = 20 \\implies 30X = 600 + 20X \\implies X = 60\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Meter Bridge",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-03-04",
    subject: "physics",
    chapterId: "phy-3",
    question: "Three identical electric bulbs, each rated $P_0$ at voltage $V_0$, are connected across an ideal $V_0$ supply such that two bulbs are in parallel and this parallel pair is in series with the third bulb. What is the total power consumed by the three-bulb network?",
    options: [
      "$\\frac{1}{3}P_0$",
      "$\\frac{2}{3}P_0$",
      "$\\frac{3}{2}P_0$",
      "$3P_0$"
    ],
    correctIndex: 1,
    explanation: "Each bulb has resistance $R = \\frac{V_0^2}{P_0}$. The equivalent resistance of two bulbs in parallel in series with the third is $R_{\\text{eq}} = \\frac{R}{2} + R = \\frac{3}{2}R$. Across voltage $V_0$, total power is $P = \\frac{V_0^2}{R_{\\text{eq}}} = \\frac{2}{3}\\frac{V_0^2}{R} = \\frac{2}{3}P_0$.",
    difficulty: "Moderate",
    topic: "Electric Power in Networks",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-03-05",
    subject: "physics",
    chapterId: "phy-3",
    question: "In an unbalanced bridge $ACBD$, an ideal $18\\,\\text{V}$ battery is connected across nodes $A$ (positive) and $B$ (negative). The resistances are $R_{AC} = 3\\,\\Omega$, $R_{CB} = 6\\,\\Omega$, $R_{AD} = 6\\,\\Omega$, $R_{DB} = 3\\,\\Omega$, and a $2\\,\\Omega$ resistor bridges $C$ and $D$. What is the magnitude of the current flowing through the $2\\,\\Omega$ bridge resistor?",
    options: [
      "$2.0\\,\\text{A}$",
      "$0.5\\,\\text{A}$",
      "$1.0\\,\\text{A}$",
      "$1.5\\,\\text{A}$"
    ],
    correctIndex: 2,
    explanation: "Take $V_B = 0$ and $V_A = 18\\,\\text{V}$. By mirror symmetry of the bridge arms, $V_C + V_D = 18\\,\\text{V}$, so let $V_C = x$ and $V_D = 18 - x$. Applying KCL at node $C$: $\\frac{x - 18}{3} + \\frac{x}{6} + \\frac{x - (18 - x)}{2} = 0$. Multiplying by $6$ gives $2(x - 18) + x + 3(2x - 18) = 0 \\implies 9x = 90 \\implies x = 10\\,\\text{V}$ and $V_D = 8\\,\\text{V}$. Thus $I_{CD} = \\frac{10 - 8}{2} = 1.0\\,\\text{A}$.",
    difficulty: "Tricky",
    topic: "Kirchhoff's Rules & Unbalanced Bridge",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-03-06",
    subject: "physics",
    chapterId: "phy-3",
    question: "A $12\\,\\text{V}$ ideal DC battery is connected in series with a $2\\,\\Omega$ resistor and a parallel combination of two branches: Branch $1$ contains a $4\\,\\Omega$ resistor, and Branch $2$ contains a $6\\,\\Omega$ resistor in series with an initially uncharged $3\\,\\mu\\text{F}$ capacitor. In the steady state, what is the charge stored on the capacitor?",
    options: [
      "$36\\,\\mu\\text{C}$",
      "$18\\,\\mu\\text{C}$",
      "$12\\,\\mu\\text{C}$",
      "$24\\,\\mu\\text{C}$"
    ],
    correctIndex: 3,
    explanation: "In the DC steady state, the capacitor acts as an open circuit, so zero current flows through Branch $2$ (and zero potential drop occurs across the $6\\,\\Omega$ resistor). The steady current $I = \\frac{12}{2 + 4} = 2\\,\\text{A}$ flows through the $2\\,\\Omega$ and $4\\,\\Omega$ resistors. The voltage across Branch $1$ (and hence across the capacitor) is $V_C = I \\times 4 = 8\\,\\text{V}$, giving $q = CV_C = 3 \\times 8 = 24\\,\\mu\\text{C}$.",
    difficulty: "Tricky",
    topic: "Steady-State RC Circuit",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 4: Moving Charges and Magnetism (phy-4)
  // =========================================================================
  {
    id: "OUT-PHY-04-01",
    subject: "physics",
    chapterId: "phy-4",
    question: "An alpha particle enters a uniform magnetic field $\\vec{B}$ with kinetic energy $K_0$ at an angle of $45^\\circ$ to the field lines and executes a helical path. After completing half a revolution, what is the change in its kinetic energy?",
    options: [
      "$K_0 / 2$",
      "$0$",
      "$K_0 / \\sqrt{2}$",
      "$K_0$"
    ],
    correctIndex: 1,
    explanation: "The magnetic Lorentz force $\\vec{F}_B = q(\\vec{v} \\times \\vec{B})$ is always perpendicular to the instantaneous velocity $\\vec{v}$, so it performs zero work on the charged particle. By the work-energy theorem, its speed and kinetic energy remain strictly constant ($\\Delta K = 0$).",
    difficulty: "Easy",
    topic: "Lorentz Magnetic Force & Work",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-04-02",
    subject: "physics",
    chapterId: "phy-4",
    question: "A long hollow cylindrical copper pipe of inner radius $a$ and outer radius $b$ carries a steady current $I$ uniformly distributed across its metallic wall ($a \\le r \\le b$). What is the magnitude of the magnetic field at a point inside the hollow central cavity at a radial distance $r < a$ from the axis?",
    options: [
      "$\\frac{\\mu_0 I r}{2\\pi(b^2 - a^2)}$",
      "$\\frac{\\mu_0 I}{2\\pi r}$",
      "$\\frac{\\mu_0 I}{2\\pi a}$",
      "$0$"
    ],
    correctIndex: 3,
    explanation: "Applying Ampere's circuital law to a circular loop of radius $r < a$ coaxial with the pipe inside the hollow cavity, the enclosed current is $I_{\\text{enc}} = 0$. By cylindrical symmetry, $B(2\\pi r) = \\mu_0(0) \\implies B = 0$.",
    difficulty: "Easy",
    topic: "Ampere's Circuital Law",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-04-03",
    subject: "physics",
    chapterId: "phy-4",
    question: "A long thin wire is bent at a right angle at the origin $(0, 0, 0)$: one semi-infinite arm lies along the $+x$ axis carrying current $I$ toward the origin, and the other semi-infinite arm lies along the $+y$ axis carrying current $I$ away from the origin. What is the magnitude of the magnetic field at the point $(0, -d, 0)$?",
    options: [
      "$\\frac{\\mu_0 I}{4\\pi d}$",
      "$\\frac{\\mu_0 I}{2\\pi d}$",
      "$\\frac{\\mu_0 I}{\\sqrt{2}\\pi d}$",
      "$0$"
    ],
    correctIndex: 0,
    explanation: "The point $(0, -d, 0)$ lies directly along the line of the $+y$ arm, so the $+y$ arm contributes zero magnetic field ($\\vec{dl} \\times \\vec{r} = 0$). For the semi-infinite $+x$ arm ending at the origin, the point is at perpendicular distance $d$ from the end, so by the Biot-Savart law $B = \\frac{\\mu_0 I}{4\\pi d}(\\sin 90^\\circ + \\sin 0^\\circ) = \\frac{\\mu_0 I}{4\\pi d}$.",
    difficulty: "Moderate",
    topic: "Biot-Savart Law",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-04-04",
    subject: "physics",
    chapterId: "phy-4",
    question: "A proton and a deuteron ($m_d = 2m_p$, $q_d = q_p$) are accelerated from rest through the same electrostatic potential difference $V$ and then enter a uniform magnetic field perpendicular to their velocities. What is the ratio of the radii of their circular paths $R_p : R_d$?",
    options: [
      "$1 : 2$",
      "$2 : 1$",
      "$1 : \\sqrt{2}$",
      "$\\sqrt{2} : 1$"
    ],
    correctIndex: 2,
    explanation: "After acceleration through potential $V$, $K = qV = \\frac{p^2}{2m} \\implies p = \\sqrt{2mqV}$. The circular radius in field $B$ is $R = \\frac{p}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}}$. Since $q_p = q_d$ and $V, B$ are identical, $R \\propto \\sqrt{m}$, giving $R_p : R_d = 1 : \\sqrt{2}$.",
    difficulty: "Moderate",
    topic: "Circular Motion in Magnetic Field",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-04-05",
    subject: "physics",
    chapterId: "phy-4",
    question: "A rigid square conducting loop of side $a$ and mass $m$ carrying current $I$ is suspended from its top horizontal edge (which acts as a frictionless hinge) in a uniform vertically upward magnetic field $\\vec{B}$. In equilibrium, the plane of the loop makes an angle $\\theta$ with the vertical. What is $\\tan\\theta$?",
    options: [
      "$\\frac{2IaB}{mg}$",
      "$\\frac{IaB}{mg}$",
      "$\\frac{IaB}{2mg}$",
      "$\\frac{mg}{2IaB}$"
    ],
    correctIndex: 0,
    explanation: "The weight $mg$ acts at the centre of mass at distance $a/2$ from the hinge, giving a restoring gravitational torque $\\tau_g = mg\\left(\\frac{a}{2}\\right)\\sin\\theta$. The magnetic moment $M = Ia^2$ is perpendicular to the loop plane and makes an angle $(90^\\circ - \\theta)$ with vertical $\\vec{B}$, producing a deflecting torque $\\tau_B = MB\\sin(90^\\circ - \\theta) = Ia^2 B\\cos\\theta$. Equating $\\tau_g = \\tau_B$ yields $\\tan\\theta = \\frac{2IaB}{mg}$.",
    difficulty: "Tricky",
    topic: "Torque on Current Loop",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-04-06",
    subject: "physics",
    chapterId: "phy-4",
    question: "A galvanometer of coil resistance $G = 90\\,\\Omega$ gives full-scale deflection for $I_g = 1\\,\\text{mA}$. It is first converted into a $0\\text{–}10\\,\\text{mA}$ ammeter by connecting a shunt $S$. Later, to extend the range of this converted ammeter to $0\\text{–}100\\,\\text{mA}$, an additional external shunt $S'$ is connected across its terminals. What is the value of $S'$?",
    options: [
      "$10\\,\\Omega$",
      "$1\\,\\Omega$",
      "$0.9\\,\\Omega$",
      "$9\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "First, $S = \\frac{I_g G}{I_1 - I_g} = \\frac{1 \\times 90}{10 - 1} = 10\\,\\Omega$. The net resistance of the $10\\,\\text{mA}$ ammeter is $R_A = \\frac{GS}{G + S} = \\frac{90 \\times 10}{100} = 9\\,\\Omega$. To extend $R_A$ from $I_1 = 10\\,\\text{mA}$ to $I_2 = 100\\,\\text{mA}$, the external shunt required is $S' = \\frac{I_1 R_A}{I_2 - I_1} = \\frac{10 \\times 9}{100 - 10} = 1\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Multi-Stage Ammeter Conversion",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 5: Magnetism and Matter (phy-5)
  // =========================================================================
  {
    id: "OUT-PHY-05-01",
    subject: "physics",
    chapterId: "phy-5",
    question: "At constant room temperature, the magnetization $M$ versus magnetizing field intensity $H$ graph for a specimen is a straight line passing through the origin with a very small negative slope. The specimen is:",
    options: [
      "Paramagnetic",
      "Ferromagnetic",
      "Diamagnetic",
      "Superconducting with infinite susceptibility"
    ],
    correctIndex: 2,
    explanation: "Since $M = \\chi H$, the slope of the $M$-$H$ curve equals the magnetic susceptibility $\\chi$. A small, constant negative susceptibility ($-10^{-5}$ to $-10^{-9}$) is the signature of a diamagnetic material.",
    difficulty: "Easy",
    topic: "Magnetic Susceptibility Graph",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-05-02",
    subject: "physics",
    chapterId: "phy-5",
    question: "A closed Gaussian cylindrical surface encloses a permanent bar magnet of dipole moment $\\vec{M}$, while a long straight wire carrying steady current $I$ passes straight through both flat end-faces of the cylinder. What is the net magnetic flux leaving this closed surface?",
    options: [
      "$0$",
      "$\\mu_0 I$",
      "$\\mu_0 M$",
      "$\\mu_0(I + M)$"
    ],
    correctIndex: 0,
    explanation: "By Gauss's law for magnetism, $\\oint \\vec{B}\\cdot d\\vec{A} = 0$ for any closed surface regardless of the magnets or steady currents inside or passing through it, because magnetic monopoles do not exist and magnetic field lines always form closed loops.",
    difficulty: "Easy",
    topic: "Gauss's Law in Magnetism",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-05-03",
    subject: "physics",
    chapterId: "phy-5",
    question: "Two identical short bar magnets, each of magnetic dipole moment $M$, are placed perpendicular to each other with their centres coinciding in a cross ($+$) configuration. What is the magnitude of the net magnetic field at a point on the axis of one magnet at a large distance $r$ from the common centre?",
    options: [
      "$\\frac{\\mu_0 M}{4\\pi r^3}$",
      "$\\frac{\\mu_0 \\sqrt{5} M}{4\\pi r^3}$",
      "$\\frac{\\mu_0 \\sqrt{3} M}{4\\pi r^3}$",
      "$\\frac{3\\mu_0 M}{4\\pi r^3}$"
    ],
    correctIndex: 1,
    explanation: "The point lies on the axial line of the first magnet, giving $B_1 = \\frac{\\mu_0}{4\\pi}\\frac{2M}{r^3}$ along its axis, and on the equatorial line of the second magnet, giving $B_2 = \\frac{\\mu_0}{4\\pi}\\frac{M}{r^3}$ perpendicular to $B_1$. Thus $B_{\\text{net}} = \\sqrt{B_1^2 + B_2^2} = \\frac{\\mu_0 M}{4\\pi r^3}\\sqrt{2^2 + 1^2} = \\frac{\\mu_0 \\sqrt{5} M}{4\\pi r^3}$.",
    difficulty: "Moderate",
    topic: "Superposition of Magnetic Dipoles",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-05-04",
    subject: "physics",
    chapterId: "phy-5",
    question: "A long air-core solenoid produces an internal magnetic field $B_0 = 2.0\\,\\text{mT}$ for a fixed current. When its interior is completely filled with a paramagnetic alloy of susceptibility $\\chi = 4 \\times 10^{-3}$ at the same current, what is the percentage increase in the magnetic field inside the solenoid?",
    options: [
      "$4\\%$",
      "$0.04\\%$",
      "$40\\%$",
      "$0.4\\%$"
    ],
    correctIndex: 3,
    explanation: "With the core inserted at constant $H$, $B = \\mu_r B_0 = (1 + \\chi)B_0$. The fractional increase is $\\frac{B - B_0}{B_0} = \\chi = 4 \\times 10^{-3}$, which equals $4 \\times 10^{-3} \\times 100\\% = 0.4\\%$.",
    difficulty: "Moderate",
    topic: "Magnetization & Permeability",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-05-05",
    subject: "physics",
    chapterId: "phy-5",
    question: "A short bar magnet of dipole moment $M = 1.6\\,\\text{A}\\cdot\\text{m}^2$ is placed with its north pole pointing south in a uniform horizontal external magnetic field $B_{\\text{ext}} = 4 \\times 10^{-5}\\,\\text{T}$ directed northward. Taking $\\frac{\\mu_0}{4\\pi} = 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$, at what distance from the centre of the magnet on its axial line are the null points located?",
    options: [
      "$10\\,\\text{cm}$",
      "$40\\,\\text{cm}$",
      "$20\\,\\text{cm}$",
      "$25\\,\\text{cm}$"
    ],
    correctIndex: 2,
    explanation: "On the axial line of the magnet, its own field $\\vec{B}_{\\text{mag}}$ points in the direction of $\\vec{M}$ (southward), directly opposing the northward $B_{\\text{ext}}$. At a null point, $\\frac{\\mu_0}{4\\pi}\\frac{2M}{r^3} = B_{\\text{ext}} \\implies r^3 = \\frac{10^{-7} \\times 2 \\times 1.6}{4 \\times 10^{-5}} = 8 \\times 10^{-3}\\,\\text{m}^3$, so $r = 0.2\\,\\text{m} = 20\\,\\text{cm}$.",
    difficulty: "Tricky",
    topic: "Null Points of Bar Magnet",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-05-06",
    subject: "physics",
    chapterId: "phy-5",
    question: "A uniform rectangular bar magnet of length $L$ and magnetic moment $M$ executes small angular oscillations in a uniform horizontal magnetic field $B$ with time period $T$. If the magnet is cut transversely into $3$ identical pieces (each of length $L/3$), what will be the time period of oscillation of one small piece in the same field $B$?",
    options: [
      "$\\frac{T}{3}$",
      "$\\frac{T}{9}$",
      "$\\frac{T}{\\sqrt{3}}$",
      "$3T$"
    ],
    correctIndex: 0,
    explanation: "Each piece has mass $m' = m/3$ and length $L' = L/3$, so its moment of inertia is $I' = \\frac{1}{12}\\left(\\frac{m}{3}\\right)\\left(\\frac{L}{3}\\right)^2 = \\frac{I}{27}$, while its magnetic moment becomes $M' = \\frac{M}{3}$. Since $T = 2\\pi\\sqrt{\\frac{I}{MB}}$, the new period is $T' = 2\\pi\\sqrt{\\frac{I/27}{(M/3)B}} = \\frac{T}{3}$.",
    difficulty: "Tricky",
    topic: "Oscillation Magnetometer",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 6: Electromagnetic Induction (phy-6)
  // =========================================================================
  {
    id: "OUT-PHY-06-01",
    subject: "physics",
    chapterId: "phy-6",
    question: "A horizontal flat copper ring falls freely under gravity directly toward the north pole of a vertically held bar magnet placed below it (north pole facing upward). As viewed from above, what is the direction of the induced current in the ring, and how does its downward acceleration $a$ compare with $g$?",
    options: [
      "Anticlockwise; $a < g$",
      "Clockwise; $a > g$",
      "Anticlockwise; $a > g$",
      "Clockwise; $a < g$"
    ],
    correctIndex: 3,
    explanation: "As the ring approaches the upward-facing north pole, the upward magnetic flux through it increases. By Lenz's law, the induced current produces a downward magnetic field to oppose this increase, which corresponds to a clockwise current when viewed from above (making the lower face a north pole). Repulsion between the two north poles exerts an upward force, so $a < g$.",
    difficulty: "Easy",
    topic: "Lenz's Law & Mechanical Effect",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-06-02",
    subject: "physics",
    chapterId: "phy-6",
    question: "The magnetic flux $\\Phi(t)$ linked with a single-turn coil rises linearly from $0$ to $0.6\\,\\text{Wb}$ during $t = 0$ to $t = 2\\,\\text{s}$ and then falls linearly back to $0$ during $t = 2\\,\\text{s}$ to $t = 5\\,\\text{s}$. What is the ratio of the magnitudes of induced EMF in the first interval to that in the second interval ($|e_1| : |e_2|$)?",
    options: [
      "$2 : 3$",
      "$3 : 2$",
      "$1 : 1$",
      "$5 : 2$"
    ],
    correctIndex: 1,
    explanation: "The magnitude of induced EMF is $|e| = \\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right|$. Thus $|e_1| = \\frac{0.6}{2} = 0.3\\,\\text{V}$ and $|e_2| = \\frac{0.6}{3} = 0.2\\,\\text{V}$, giving $|e_1| : |e_2| = 3 : 2$.",
    difficulty: "Easy",
    topic: "Faraday's Law & Flux Graph",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-06-03",
    subject: "physics",
    chapterId: "phy-6",
    question: "A straight conducting rod of length $L$ lies perpendicular to an infinitely long straight wire carrying a steady current $I$, with its nearer end at a distance $L$ from the wire and farther end at $2L$. If the rod moves parallel to the wire at a constant speed $v$, what is the magnitude of the motional EMF induced across its ends?",
    options: [
      "$\\frac{\\mu_0 I v}{2\\pi}\\ln 2$",
      "$\\frac{\\mu_0 I v}{2\\pi}$",
      "$\\frac{\\mu_0 I v}{4\\pi}\\ln 2$",
      "$\\frac{\\mu_0 I v}{2\\pi}\\ln 3$"
    ],
    correctIndex: 0,
    explanation: "At distance $r$ from the wire, the magnetic field is $B(r) = \\frac{\\mu_0 I}{2\\pi r}$, perpendicular to both the rod and $\\vec{v}$. Integrating the elemental EMF $de = v B(r)\\,dr$ from $r = L$ to $r = 2L$ gives $e = \\int_L^{2L} \\frac{\\mu_0 I v}{2\\pi r}\\,dr = \\frac{\\mu_0 I v}{2\\pi}\\ln\\left(\\frac{2L}{L}\\right) = \\frac{\\mu_0 I v}{2\\pi}\\ln 2$.",
    difficulty: "Moderate",
    topic: "Motional EMF in Non-Uniform Field",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-06-04",
    subject: "physics",
    chapterId: "phy-6",
    question: "Two coils of self-inductances $L_1 = 4\\,\\text{mH}$ and $L_2 = 9\\,\\text{mH}$ with mutual inductance $M = 2\\,\\text{mH}$ are connected in series such that their magnetic fluxes oppose each other. What is the effective self-inductance of the series combination?",
    options: [
      "$17\\,\\text{mH}$",
      "$13\\,\\text{mH}$",
      "$9\\,\\text{mH}$",
      "$11\\,\\text{mH}$"
    ],
    correctIndex: 2,
    explanation: "When two mutually coupled coils are connected in series with opposing fluxes, their effective inductance is $L_{\\text{eq}} = L_1 + L_2 - 2M = 4 + 9 - 2(2) = 9\\,\\text{mH}$.",
    difficulty: "Moderate",
    topic: "Series Combination of Coupled Inductors",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-06-05",
    subject: "physics",
    chapterId: "phy-6",
    question: "Two long frictionless parallel conducting rails separated by $L = 1\\,\\text{m}$ are inclined at $\\theta = 30^\\circ$ to the horizontal and joined at the top by a $R = 2\\,\\Omega$ resistor. A uniform vertically upward magnetic field $B = 1\\,\\text{T}$ pervades the region. A conducting rod of mass $m = 0.3\\,\\text{kg}$ slides down the rails from rest. What is its terminal speed? ($g = 10\\,\\text{m/s}^2$)",
    options: [
      "$3\\,\\text{m/s}$",
      "$4\\,\\text{m/s}$",
      "$2\\,\\text{m/s}$",
      "$6\\,\\text{m/s}$"
    ],
    correctIndex: 1,
    explanation: "Since $\\vec{B}$ is vertical, the component perpendicular to the plane of the rails is $B\\cos\\theta$, so the motional EMF is $e = B L v\\cos\\theta$ and $I = \\frac{BLv\\cos\\theta}{R}$. The magnetic force $ILB$ is horizontal, and its component up the incline is $ILB\\cos\\theta = \\frac{B^2 L^2 v\\cos^2\\theta}{R}$. At terminal speed, $\\frac{B^2 L^2 v_T\\cos^2\\theta}{R} = mg\\sin\\theta \\implies v_T = \\frac{mgR\\sin 30^\\circ}{B^2 L^2 \\cos^2 30^\\circ} = \\frac{0.3 \\times 10 \\times 2 \\times (1/2)}{1 \\times 1 \\times (3/4)} = 4\\,\\text{m/s}$.",
    difficulty: "Tricky",
    topic: "Terminal Speed on Inclined Rails",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-06-06",
    subject: "physics",
    chapterId: "phy-6",
    question: "A tiny circular loop of radius $r = 2\\,\\text{cm}$ and resistance $R = 4\\,\\Omega$ is placed concentrically and coplanarly at the centre of a large circular loop of radius $a = 1\\,\\text{m}$ ($r \\ll a$). If the current in the outer loop is reversed from $+10\\,\\text{A}$ to $-10\\,\\text{A}$, what is the total charge circulating through the inner loop? ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$2\\pi^2 \\times 10^{-10}\\,\\text{C}$",
      "$4\\pi \\times 10^{-10}\\,\\text{C}$",
      "$2\\pi \\times 10^{-9}\\,\\text{C}$",
      "$4\\pi^2 \\times 10^{-10}\\,\\text{C}$"
    ],
    correctIndex: 3,
    explanation: "The magnetic field at the centre of the outer loop is $B = \\frac{\\mu_0 I}{2a}$, so flux through the inner loop is $\\Phi = B(\\pi r^2) = \\frac{\\mu_0 \\pi r^2 I}{2a}$. Reversing $I$ from $+10\\,\\text{A}$ to $-10\\,\\text{A}$ gives $\\Delta I = 20\\,\\text{A}$. Total induced charge is $q = \\frac{|\\Delta\\Phi|}{R} = \\frac{\\mu_0 \\pi r^2 \\Delta I}{2aR} = \\frac{(4\\pi \\times 10^{-7})\\pi (2 \\times 10^{-2})^2 (20)}{2(1)(4)} = 4\\pi^2 \\times 10^{-10}\\,\\text{C}$.",
    difficulty: "Tricky",
    topic: "Mutual Inductance & Induced Charge",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 7: Alternating Current (phy-7)
  // =========================================================================
  {
    id: "OUT-PHY-07-01",
    subject: "physics",
    chapterId: "phy-7",
    question: "A pure capacitor $C$ is connected across an AC source of fixed RMS voltage $V$ and variable frequency $f$. If the frequency $f$ is tripled, how do the capacitive reactance $X_C$ and the RMS current $I_{\\text{rms}}$ change?",
    options: [
      "$X_C$ becomes one-third and $I_{\\text{rms}}$ triples.",
      "$X_C$ triples and $I_{\\text{rms}}$ becomes one-third.",
      "$X_C$ becomes one-ninth and $I_{\\text{rms}}$ becomes $9$ times.",
      "$X_C$ becomes one-third and $I_{\\text{rms}}$ remains unchanged."
    ],
    correctIndex: 0,
    explanation: "Capacitive reactance $X_C = \\frac{1}{2\\pi f C}$ is inversely proportional to frequency $f$, so tripling $f$ reduces $X_C$ to $\\frac{1}{3}$ of its initial value. Since $I_{\\text{rms}} = \\frac{V}{X_C} = 2\\pi f C V$, the RMS current triples.",
    difficulty: "Easy",
    topic: "Capacitive Reactance & Frequency",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-07-02",
    subject: "physics",
    chapterId: "phy-7",
    question: "Two series LCR circuits $A$ and $B$ have identical inductance $L$ and capacitance $C$ (hence the same resonant frequency $\\omega_0$), but different resistances $R_A$ and $R_B$. On the current-amplitude versus angular frequency plot, curve $A$ exhibits a sharper and taller resonance peak than curve $B$. Which relation is correct?",
    options: [
      "$R_A > R_B$ and $Q_A > Q_B$",
      "$R_A < R_B$ and $Q_A < Q_B$",
      "$R_A < R_B$ and $Q_A > Q_B$",
      "$R_A > R_B$ and $Q_A < Q_B$"
    ],
    correctIndex: 2,
    explanation: "At resonance, current amplitude is $I_{\\max} = V_0 / R$, so a taller peak implies smaller resistance ($R_A < R_B$). The quality factor $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$ measures sharpness of resonance, so smaller $R$ yields a higher $Q$-factor ($Q_A > Q_B$).",
    difficulty: "Easy",
    topic: "Resonance Curve & Quality Factor",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-07-03",
    subject: "physics",
    chapterId: "phy-7",
    question: "A practical choke coil (an inductor $L$ with internal resistance $r$) draws an RMS current of $2\\,\\text{A}$ and dissipates $240\\,\\text{W}$ of average power when connected to a $200\\,\\text{V}$ AC supply. What are the values of $r$ and the inductive reactance $X_L$ of the coil?",
    options: [
      "$r = 80\\,\\Omega,\\; X_L = 60\\,\\Omega$",
      "$r = 40\\,\\Omega,\\; X_L = 80\\,\\Omega$",
      "$r = 60\\,\\Omega,\\; X_L = 100\\,\\Omega$",
      "$r = 60\\,\\Omega,\\; X_L = 80\\,\\Omega$"
    ],
    correctIndex: 3,
    explanation: "Average power is dissipated only in the resistance $r$: $P = I^2 r \\implies 240 = (2)^2 r \\implies r = 60\\,\\Omega$. The total impedance is $Z = \\frac{V}{I} = \\frac{200}{2} = 100\\,\\Omega$. Hence $X_L = \\sqrt{Z^2 - r^2} = \\sqrt{100^2 - 60^2} = 80\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "RL Circuit & Power Dissipation",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-07-04",
    subject: "physics",
    chapterId: "phy-7",
    question: "A series LCR circuit with $L = 0.2\\,\\text{H}$ and $R = 10\\,\\Omega$ resonates at an angular frequency $\\omega_0 = 500\\,\\text{rad/s}$. What is the bandwidth $\\Delta\\omega$ (separation between the two half-power angular frequencies)?",
    options: [
      "$100\\,\\text{rad/s}$",
      "$50\\,\\text{rad/s}$",
      "$25\\,\\text{rad/s}$",
      "$10\\,\\text{rad/s}$"
    ],
    correctIndex: 1,
    explanation: "In a series LCR circuit, the angular frequency bandwidth between the two half-power points is $\\Delta\\omega = \\frac{R}{L} = \\frac{10}{0.2} = 50\\,\\text{rad/s}$ (corresponding to $Q = \\omega_0/\\Delta\\omega = 10$).",
    difficulty: "Moderate",
    topic: "Bandwidth & Half-Power Frequencies",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-07-05",
    subject: "physics",
    chapterId: "phy-7",
    question: "A series RL circuit has $R = 30\\,\\Omega$ and $X_L = 40\\,\\Omega$ when connected to a $200\\,\\text{V}, 50\\,\\text{Hz}$ AC source. What capacitance $C$ must be connected in series with the RL circuit to raise its power factor to unity?",
    options: [
      "$\\frac{500}{\\pi}\\,\\mu\\text{F}$",
      "$\\frac{125}{\\pi}\\,\\mu\\text{F}$",
      "$\\frac{250}{\\pi}\\,\\mu\\text{F}$",
      "$\\frac{100}{\\pi}\\,\\mu\\text{F}$"
    ],
    correctIndex: 2,
    explanation: "Unity power factor ($\\cos\\phi = 1$) occurs at resonance when $X_C = X_L = 40\\,\\Omega$. Using $X_C = \\frac{1}{2\\pi f C}$, we get $C = \\frac{1}{2\\pi (50)(40)} = \\frac{1}{4000\\pi}\\,\\text{F} = \\frac{10^6}{4000\\pi}\\,\\mu\\text{F} = \\frac{250}{\\pi}\\,\\mu\\text{F}$.",
    difficulty: "Tricky",
    topic: "Power Factor Correction",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-07-06",
    subject: "physics",
    chapterId: "phy-7",
    question: "A sinusoidal alternating voltage $V(t) = V_0\\sin(\\omega t)$ is passed through an ideal half-wave rectifier so that the positive half-cycles appear unchanged across a load resistor $R$ while the negative half-cycles are blocked ($V = 0$). What is the RMS voltage across $R$?",
    options: [
      "$\\frac{V_0}{2}$",
      "$\\frac{V_0}{\\sqrt{2}}$",
      "$\\frac{V_0}{\\pi}$",
      "$\\frac{V_0}{2\\sqrt{2}}$"
    ],
    correctIndex: 0,
    explanation: "Over one full period $T$, the mean square voltage is $V_{\\text{rms}}^2 = \\frac{1}{T}\\int_0^{T/2} V_0^2\\sin^2(\\omega t)\\,dt + 0 = \\frac{1}{2}\\left(\\frac{V_0^2}{2}\\right) = \\frac{V_0^2}{4}$. Taking the square root gives $V_{\\text{rms}} = \\frac{V_0}{2}$.",
    difficulty: "Tricky",
    topic: "RMS Value of Half-Wave AC",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 8: Electromagnetic Waves (phy-8)
  // =========================================================================
  {
    id: "OUT-PHY-08-01",
    subject: "physics",
    chapterId: "phy-8",
    question: "At a given instant and position, the electric field vector of a plane electromagnetic wave points along the $+y$ axis and the magnetic field vector points along the $-z$ axis. In which direction is the wave propagating?",
    options: [
      "$+x$ axis",
      "$-x$ axis",
      "$+z$ axis",
      "$-y$ axis"
    ],
    correctIndex: 1,
    explanation: "The direction of propagation of a plane electromagnetic wave is along $\\vec{E} \\times \\vec{B}$. Here $\\hat{j} \\times (-\\hat{k}) = -\\hat{i}$, so the wave propagates along the negative $x$-axis.",
    difficulty: "Easy",
    topic: "Propagation Direction of EM Waves",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-08-02",
    subject: "physics",
    chapterId: "phy-8",
    question: "A parallel plate air capacitor is being charged by a steady DC current $I = 2.5\\,\\text{A}$ flowing through the connecting wires. What are the conduction current in the air gap between the plates and the displacement current in the air gap, respectively?",
    options: [
      "$2.5\\,\\text{A}$ and $0\\,\\text{A}$",
      "$2.5\\,\\text{A}$ and $2.5\\,\\text{A}$",
      "$0\\,\\text{A}$ and $5.0\\,\\text{A}$",
      "$0\\,\\text{A}$ and $2.5\\,\\text{A}$"
    ],
    correctIndex: 3,
    explanation: "No free charges cross the air gap between the plates, so the conduction current inside the gap is $0\\,\\text{A}$. By Ampere-Maxwell continuity ($I_c + I_d = \\text{constant}$), the displacement current inside the gap equals the charging conduction current in the wires, $2.5\\,\\text{A}$.",
    difficulty: "Easy",
    topic: "Conduction vs Displacement Current",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-08-03",
    subject: "physics",
    chapterId: "phy-8",
    question: "A parallel plate air capacitor has square plates of side $10\\,\\text{cm}$. If the uniform electric field between the plates increases linearly with time at the rate $\\frac{dE}{dt} = 1.0 \\times 10^{11}\\,\\text{V/(m}\\cdot\\text{s)}$, what is the displacement current between the plates? ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{C}^2\\cdot\\text{N}^{-1}\\cdot\\text{m}^{-2}$)",
    options: [
      "$0.885\\,\\text{mA}$",
      "$88.5\\,\\text{mA}$",
      "$8.85\\,\\text{mA}$",
      "$8.85\\,\\mu\\text{A}$"
    ],
    correctIndex: 2,
    explanation: "Plate area $A = (0.1\\,\\text{m})^2 = 10^{-2}\\,\\text{m}^2$. The displacement current is $I_d = \\varepsilon_0 A\\frac{dE}{dt} = (8.85 \\times 10^{-12})(10^{-2})(1.0 \\times 10^{11}) = 8.85 \\times 10^{-3}\\,\\text{A} = 8.85\\,\\text{mA}$.",
    difficulty: "Moderate",
    topic: "Displacement Current Calculation",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-08-04",
    subject: "physics",
    chapterId: "phy-8",
    question: "The magnetic field of a plane electromagnetic wave travelling through a non-magnetic dielectric medium is given by $B_z = 4 \\times 10^{-8}\\sin(4 \\times 10^6 y - 8 \\times 10^{14} t)\\,\\text{T}$ (in SI units). What is the refractive index of the medium?",
    options: [
      "$1.5$",
      "$1.33$",
      "$2.0$",
      "$1.25$"
    ],
    correctIndex: 0,
    explanation: "From the wave expression, $k = 4 \\times 10^6\\,\\text{m}^{-1}$ and $\\omega = 8 \\times 10^{14}\\,\\text{rad/s}$. The wave speed in the medium is $v = \\frac{\\omega}{k} = \\frac{8 \\times 10^{14}}{4 \\times 10^6} = 2 \\times 10^8\\,\\text{m/s}$, so the refractive index is $n = \\frac{c}{v} = \\frac{3 \\times 10^8}{2 \\times 10^8} = 1.5$.",
    difficulty: "Moderate",
    topic: "EM Wave in Dielectric Medium",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-08-05",
    subject: "physics",
    chapterId: "phy-8",
    question: "A parallel beam of electromagnetic radiation of intensity $I = 600\\,\\text{W/m}^2$ falls normally on a flat plate of area $A = 0.5\\,\\text{m}^2$ that reflects $50\\%$ of the incident energy and absorbs the remaining $50\\%$. What is the radiation force exerted on the plate?",
    options: [
      "$1.0\\,\\mu\\text{N}$",
      "$2.0\\,\\mu\\text{N}$",
      "$0.5\\,\\mu\\text{N}$",
      "$1.5\\,\\mu\\text{N}$"
    ],
    correctIndex: 3,
    explanation: "If fraction $r = 0.5$ is reflected and $(1 - r) = 0.5$ is absorbed, the absorbed momentum transfer per second is $(1 - r)\\frac{IA}{c}$ and the reflected momentum transfer per second is $r\\frac{2IA}{c}$. Total radiation force is $F = (1 + r)\\frac{IA}{c} = 1.5 \\times \\frac{600 \\times 0.5}{3 \\times 10^8} = 1.5 \\times 10^{-6}\\,\\text{N} = 1.5\\,\\mu\\text{N}$.",
    difficulty: "Tricky",
    topic: "Radiation Force on Partially Reflecting Surface",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-08-06",
    subject: "physics",
    chapterId: "phy-8",
    question: "A parallel plate capacitor with circular plates of radius $R$ carries a uniform displacement current $I_d$. The induced magnetic field attains its maximum magnitude $B_{\\max}$ at the rim $r = R$. At which two radial distances $r$ from the central axis does the magnetic field equal $\\frac{1}{2}B_{\\max}$?",
    options: [
      "$\\frac{R}{4}$ and $4R$",
      "$\\frac{R}{2}$ and $2R$",
      "$\\frac{R}{\\sqrt{2}}$ and $\\sqrt{2}R$",
      "$\\frac{R}{2}$ only"
    ],
    correctIndex: 1,
    explanation: "Inside the capacitor ($r \\le R$), $B(r) = \\frac{\\mu_0 I_d r}{2\\pi R^2} = B_{\\max}\\left(\\frac{r}{R}\\right)$, which equals $\\frac{1}{2}B_{\\max}$ at $r = \\frac{R}{2}$. Outside the plates ($r \\ge R$), $B(r) = \\frac{\\mu_0 I_d}{2\\pi r} = B_{\\max}\\left(\\frac{R}{r}\\right)$, which equals $\\frac{1}{2}B_{\\max}$ at $r = 2R$.",
    difficulty: "Tricky",
    topic: "Induced Magnetic Field Profile",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 9: Ray Optics and Optical Instruments (phy-9)
  // =========================================================================
  {
    id: "OUT-PHY-09-01",
    subject: "physics",
    chapterId: "phy-9",
    question: "Using the standard Cartesian sign convention for a thin converging lens of focal length $f$, if $\\frac{1}{v}$ is plotted on the vertical axis against $\\frac{1}{u}$ on the horizontal axis for real images, what are the slope and the vertical-axis intercept of the resulting straight line?",
    options: [
      "Slope $= -1$, intercept $= +\\frac{1}{f}$",
      "Slope $= +1$, intercept $= -\\frac{1}{f}$",
      "Slope $= -1$, intercept $= -\\frac{1}{f}$",
      "Slope $= +1$, intercept $= +\\frac{1}{f}$"
    ],
    correctIndex: 3,
    explanation: "The thin lens formula in Cartesian sign convention is $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$, which rearranges to $\\frac{1}{v} = (1)\\left(\\frac{1}{u}\\right) + \\frac{1}{f}$. Comparing with $y = mx + c$ gives slope $+1$ and vertical intercept $+\\frac{1}{f}$.",
    difficulty: "Easy",
    topic: "Thin Lens Graph",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-09-02",
    subject: "physics",
    chapterId: "phy-9",
    question: "What is the minimum possible separation between a real object and its real image formed by a thin convex lens of focal length $f = 15\\,\\text{cm}$?",
    options: [
      "$60\\,\\text{cm}$",
      "$30\\,\\text{cm}$",
      "$45\\,\\text{cm}$",
      "$15\\,\\text{cm}$"
    ],
    correctIndex: 0,
    explanation: "For a real image formed by a convex lens, the object-to-image distance $D = |u| + v$ attains its minimum value $D_{\\min} = 4f$ when $|u| = v = 2f$. Thus $D_{\\min} = 4 \\times 15 = 60\\,\\text{cm}$.",
    difficulty: "Easy",
    topic: "Real Object-Image Minimum Distance",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-09-03",
    subject: "physics",
    chapterId: "phy-9",
    question: "A thin equiconvex glass lens ($\\mu_g = 1.5$) has a focal length of $+20\\,\\text{cm}$ in air. When completely immersed in a transparent liquid of refractive index $\\mu_l = 1.6$, what is its new focal length?",
    options: [
      "$+160\\,\\text{cm}$",
      "$-80\\,\\text{cm}$",
      "$-160\\,\\text{cm}$",
      "$-32\\,\\text{cm}$"
    ],
    correctIndex: 2,
    explanation: "From the lens maker formula in air, $\\frac{1}{f_a} = (\\mu_g - 1)\\left(\\frac{2}{R}\\right) \\implies \\frac{1}{20} = 0.5\\left(\\frac{2}{R}\\right)$, so $\\frac{2}{R} = \\frac{1}{10}\\,\\text{cm}^{-1}$. In the liquid, $\\frac{1}{f_l} = \\left(\\frac{\\mu_g}{\\mu_l} - 1\\right)\\left(\\frac{2}{R}\\right) = \\left(\\frac{1.5}{1.6} - 1\\right)\\left(\\frac{1}{10}\\right) = -\\frac{1}{160}\\,\\text{cm}^{-1}$, giving $f_l = -160\\,\\text{cm}$ (behaves as a diverging lens).",
    difficulty: "Moderate",
    topic: "Lens Maker Formula in Liquid",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-09-04",
    subject: "physics",
    chapterId: "phy-9",
    question: "A step-index cylindrical optical fibre has a glass core of refractive index $\\mu_1 = 1.5$ surrounded by a cladding of refractive index $\\mu_2 = 1.2$. A light ray in air enters the flat end-face of the core at angle of incidence $i$. What is the maximum angle $i$ (acceptance angle) for which the ray undergoes total internal reflection at the core-cladding boundary?",
    options: [
      "$\\sin^{-1}(0.6)$",
      "$\\sin^{-1}(0.9)$",
      "$\\sin^{-1}(0.8)$",
      "$\\sin^{-1}(0.75)$"
    ],
    correctIndex: 1,
    explanation: "At the core-cladding interface, the critical angle $C$ satisfies $\\sin C = \\frac{\\mu_2}{\\mu_1} = \\frac{1.2}{1.5} = 0.8$. If the refracted angle at the end-face is $r$, the angle of incidence at the wall is $90^\\circ - r \\ge C$, so $\\cos r \\ge 0.8 \\implies \\sin r \\le 0.6$. By Snell's law at the air-core face, $\\sin i_{\\max} = \\mu_1 \\sin r_{\\max} = 1.5 \\times 0.6 = 0.9$.",
    difficulty: "Moderate",
    topic: "Optical Fibre & Total Internal Reflection",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-09-05",
    subject: "physics",
    chapterId: "phy-9",
    question: "A glass prism of refractive index $\\mu = \\sqrt{2}$ and refracting angle $A = 30^\\circ$ has one of its two refracting faces silvered. At what angle of incidence $i$ must a light ray strike the unsilvered face so that, after refraction and reflection at the silvered face, it retraces its exact path?",
    options: [
      "$45^\\circ$",
      "$30^\\circ$",
      "$60^\\circ$",
      "$90^\\circ$"
    ],
    correctIndex: 0,
    explanation: "To retrace its path, the ray must strike the silvered face normally, meaning $r_2 = 0^\\circ$. Using $r_1 + r_2 = A$, we get $r_1 = A = 30^\\circ$. Applying Snell's law at the first face gives $\\sin i = \\mu\\sin r_1 = \\sqrt{2}\\sin 30^\\circ = \\frac{1}{\\sqrt{2}} \\implies i = 45^\\circ$.",
    difficulty: "Tricky",
    topic: "Silvered Prism Refraction",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-09-06",
    subject: "physics",
    chapterId: "phy-9",
    question: "A thin convex lens of focal length $+20\\,\\text{cm}$ and a thin concave lens of focal length $-20\\,\\text{cm}$ are placed coaxially $10\\,\\text{cm}$ apart. A parallel beam of light is incident along the principal axis first on the convex lens. Where does the final emergent beam focus?",
    options: [
      "At infinity (emerges as a parallel beam)",
      "$40\\,\\text{cm}$ behind the concave lens",
      "$10\\,\\text{cm}$ in front of the concave lens",
      "$20\\,\\text{cm}$ behind the concave lens"
    ],
    correctIndex: 3,
    explanation: "The convex lens ($f_1 = +20\\,\\text{cm}$) converges the parallel beam toward a point $20\\,\\text{cm}$ behind it, which lies $20 - 10 = 10\\,\\text{cm}$ behind the concave lens. Acting as a virtual object ($u_2 = +10\\,\\text{cm}$) for the concave lens ($f_2 = -20\\,\\text{cm}$), $\\frac{1}{v_2} = \\frac{1}{f_2} + \\frac{1}{u_2} = -\\frac{1}{20} + \\frac{1}{10} = +\\frac{1}{20}$, so the beam focuses $20\\,\\text{cm}$ behind the concave lens.",
    difficulty: "Tricky",
    topic: "Separated Lens Combination",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 10: Wave Optics (phy-10)
  // =========================================================================
  {
    id: "OUT-PHY-10-01",
    subject: "physics",
    chapterId: "phy-10",
    question: "In a Young's double-slit experiment using monochromatic light of wavelength $\\lambda$, what is the ratio of the intensity $I_P$ at a screen point where the path difference is $\\frac{\\lambda}{3}$ to the central maximum intensity $I_{\\max}$?",
    options: [
      "$\\frac{1}{2}$",
      "$\\frac{3}{4}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{3}$"
    ],
    correctIndex: 2,
    explanation: "A path difference of $\\Delta x = \\frac{\\lambda}{3}$ corresponds to a phase difference $\\phi = \\frac{2\\pi}{\\lambda}\\left(\\frac{\\lambda}{3}\\right) = \\frac{2\\pi}{3}$. Thus $\\frac{I_P}{I_{\\max}} = \\cos^2\\left(\\frac{\\phi}{2}\\right) = \\cos^2\\left(\\frac{\\pi}{3}\\right) = \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$.",
    difficulty: "Easy",
    topic: "Interference Phase & Intensity",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-10-02",
    subject: "physics",
    chapterId: "phy-10",
    question: "Monochromatic light of wavelength $600\\,\\text{nm}$ is incident normally on a single slit of width $0.2\\,\\text{mm}$. What is the linear width of the central diffraction maximum on a screen placed $2\\,\\text{m}$ away?",
    options: [
      "$12\\,\\text{mm}$",
      "$6\\,\\text{mm}$",
      "$3\\,\\text{mm}$",
      "$24\\,\\text{mm}$"
    ],
    correctIndex: 0,
    explanation: "The linear width of the central maximum between the two first-order minima is $W = \\frac{2\\lambda D}{a} = \\frac{2 \\times (600 \\times 10^{-9}) \\times 2}{0.2 \\times 10^{-3}} = 1.2 \\times 10^{-2}\\,\\text{m} = 12\\,\\text{mm}$.",
    difficulty: "Easy",
    topic: "Single Slit Diffraction",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-10-03",
    subject: "physics",
    chapterId: "phy-10",
    question: "In a Young's double-slit setup, the individual light intensities reaching the screen from the two slits are in the ratio $9 : 1$. What is the ratio of the maximum intensity to the minimum intensity ($I_{\\max} : I_{\\min}$) in the interference pattern?",
    options: [
      "$9 : 1$",
      "$5 : 4$",
      "$16 : 9$",
      "$4 : 1$"
    ],
    correctIndex: 3,
    explanation: "Since intensity is proportional to the square of amplitude, $\\frac{I_1}{I_2} = \\frac{9}{1} \\implies \\frac{a_1}{a_2} = \\frac{3}{1}$. Therefore $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2 = \\left(\\frac{3 + 1}{3 - 1}\\right)^2 = 4 : 1$.",
    difficulty: "Moderate",
    topic: "Interference Contrast",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-10-04",
    subject: "physics",
    chapterId: "phy-10",
    question: "Unpolarized light in air is incident on a transparent glass slab at the Brewster polarizing angle $i_B = 60^\\circ$. What is the critical angle $i_c$ for total internal reflection at the glass-air interface?",
    options: [
      "$30^\\circ$",
      "$\\sin^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)$",
      "$\\sin^{-1}\\left(\\frac{1}{2}\\right)$",
      "$\\cos^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)$"
    ],
    correctIndex: 1,
    explanation: "By Brewster's law, the refractive index of the glass is $\\mu = \\tan i_B = \\tan 60^\\circ = \\sqrt{3}$. For total internal reflection from glass to air, $\\sin i_c = \\frac{1}{\\mu} = \\frac{1}{\\sqrt{3}}$, so $i_c = \\sin^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)$.",
    difficulty: "Moderate",
    topic: "Brewster's Law & Critical Angle",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-10-05",
    subject: "physics",
    chapterId: "phy-10",
    question: "In a Young's double-slit experiment with slit separation $d = 1.5\\,\\text{mm}$ and screen distance $D = 1.5\\,\\text{m}$, white light spanning wavelengths from $400\\,\\text{nm}$ to $750\\,\\text{nm}$ is incident on the slits. Which wavelength in this visible range is missing (forms a dark fringe) at a point on the screen directly opposite one of the slits ($y = d/2$)?",
    options: [
      "$600\\,\\text{nm}$",
      "$450\\,\\text{nm}$",
      "$500\\,\\text{nm}$",
      "$700\\,\\text{nm}$"
    ],
    correctIndex: 2,
    explanation: "At $y = d/2$, the path difference is $\\Delta x = \\frac{yd}{D} = \\frac{d^2}{2D} = \\frac{(1.5 \\times 10^{-3})^2}{2 \\times 1.5} = 750\\,\\text{nm}$. Destructive interference occurs when $\\Delta x = (2n - 1)\\frac{\\lambda}{2} \\implies \\lambda = \\frac{1500\\,\\text{nm}}{2n - 1}$. Testing integers gives $1500\\,\\text{nm}$ ($n = 1$), $500\\,\\text{nm}$ ($n = 2$), and $300\\,\\text{nm}$ ($n = 3$). Only $500\\,\\text{nm}$ lies in $400\\text{–}750\\,\\text{nm}$.",
    difficulty: "Tricky",
    topic: "Missing Wavelengths in White-Light YDSE",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-10-06",
    subject: "physics",
    chapterId: "phy-10",
    question: "Unpolarized light of intensity $I_0$ passes successively through three polaroids $P_1, P_2,$ and $P_3$, with the pass axis of $P_3$ perpendicular to that of $P_1$. If the emerging intensity after $P_3$ is $\\frac{3}{32}I_0$, what is the acute angle $\\theta$ between the pass axes of $P_1$ and $P_2$ (choose the smaller acute value)?",
    options: [
      "$45^\\circ$",
      "$30^\\circ$",
      "$15^\\circ$",
      "$22.5^\\circ$"
    ],
    correctIndex: 1,
    explanation: "After $P_1$, $I_1 = \\frac{I_0}{2}$. After $P_2$, $I_2 = \\frac{I_0}{2}\\cos^2\\theta$. Since $P_3$ is at $(90^\\circ - \\theta)$ to $P_2$, $I_3 = I_2\\cos^2(90^\\circ - \\theta) = \\frac{I_0}{2}\\cos^2\\theta\\sin^2\\theta = \\frac{I_0}{8}\\sin^2(2\\theta)$. Setting $\\frac{I_0}{8}\\sin^2(2\\theta) = \\frac{3}{32}I_0$ gives $\\sin(2\\theta) = \\frac{\\sqrt{3}}{2}$, so $2\\theta = 60^\\circ \\implies \\theta = 30^\\circ$ (or $60^\\circ$).",
    difficulty: "Tricky",
    topic: "Malus' Law with Crossed Polaroids",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 11: Dual Nature of Radiation and Matter (phy-11)
  // =========================================================================
  {
    id: "OUT-PHY-11-01",
    subject: "physics",
    chapterId: "phy-11",
    question: "When maximum kinetic energy $K_{\\max}$ of photoelectrons is plotted on the vertical axis against incident frequency $\\nu$ on the horizontal axis for two metals $A$ and $B$, the resulting lines are parallel, with the $x$-intercept for $A$ smaller than that for $B$. Which conclusion is correct?",
    options: [
      "Metal $A$ has a greater work function than metal $B$, and the slopes differ.",
      "Both lines have the same slope $h$, and metal $A$ has a smaller work function than metal $B$.",
      "Both lines have slope $h/e$, and metal $B$ has a smaller work function than metal $A$.",
      "Metal $A$ emits faster photoelectrons only at higher intensities."
    ],
    correctIndex: 1,
    explanation: "From Einstein's equation $K_{\\max} = h\\nu - \\phi_0$, the slope of the $K_{\\max}$ vs $\\nu$ graph is Planck's constant $h$ (universal for all metals), and the frequency intercept is $\\nu_0 = \\phi_0/h$. A smaller $\\nu_0$ for metal $A$ means $\\phi_{0,A} < \\phi_{0,B}$.",
    difficulty: "Easy",
    topic: "Photoelectric Graph Interpretation",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-11-02",
    subject: "physics",
    chapterId: "phy-11",
    question: "An electron and a proton are moving such that both possess the exact same de Broglie wavelength $\\lambda$. What is the ratio of the linear momentum of the electron to that of the proton ($p_e : p_p$)?",
    options: [
      "$m_e : m_p$",
      "$\\sqrt{m_e} : \\sqrt{m_p}$",
      "$1 : 1$",
      "$m_p : m_e$"
    ],
    correctIndex: 2,
    explanation: "By de Broglie's relation $\\lambda = \\frac{h}{p}$, linear momentum depends solely on wavelength ($p = h/\\lambda$) and is independent of particle mass. Equal wavelengths imply equal momenta, so $p_e : p_p = 1 : 1$.",
    difficulty: "Easy",
    topic: "de Broglie Momentum Relation",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-11-03",
    subject: "physics",
    chapterId: "phy-11",
    question: "When monochromatic light of wavelength $\\lambda$ strikes a photosensitive surface, the stopping potential is $3V_0$. When light of wavelength $2\\lambda$ strikes the same surface, the stopping potential drops to $V_0$. What is the threshold wavelength $\\lambda_0$ of the surface?",
    options: [
      "$4\\lambda$",
      "$3\\lambda$",
      "$\\frac{5}{2}\\lambda$",
      "$6\\lambda$"
    ],
    correctIndex: 0,
    explanation: "From $eV_s = \\frac{hc}{\\lambda} - \\frac{hc}{\\lambda_0}$, we have $3eV_0 = \\frac{hc}{\\lambda} - \\frac{hc}{\\lambda_0}$ and $eV_0 = \\frac{hc}{2\\lambda} - \\frac{hc}{\\lambda_0}$. Multiplying the second equation by $3$ and subtracting the first gives $0 = \\frac{3hc}{2\\lambda} - \\frac{hc}{\\lambda} - \\frac{2hc}{\\lambda_0} \\implies \\frac{2}{\\lambda_0} = \\frac{1}{2\\lambda} \\implies \\lambda_0 = 4\\lambda$.",
    difficulty: "Moderate",
    topic: "Threshold Wavelength from Stopping Potentials",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-11-04",
    subject: "physics",
    chapterId: "phy-11",
    question: "A $6.0\\,\\text{mW}$ monochromatic laser beam of wavelength $663\\,\\text{nm}$ is incident normally on a flat surface. Taking $h = 6.63 \\times 10^{-34}\\,\\text{J}\\cdot\\text{s}$ and $c = 3 \\times 10^8\\,\\text{m/s}$, how many photons strike the surface per second?",
    options: [
      "$3.0 \\times 10^{16}$",
      "$1.8 \\times 10^{16}$",
      "$2.0 \\times 10^{15}$",
      "$2.0 \\times 10^{16}$"
    ],
    correctIndex: 3,
    explanation: "Energy of one photon is $E = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{663 \\times 10^{-9}} = 3 \\times 10^{-19}\\,\\text{J}$. The photon flux is $N = \\frac{P}{E} = \\frac{6.0 \\times 10^{-3}}{3 \\times 10^{-19}} = 2.0 \\times 10^{16}\\,\\text{photons/s}$.",
    difficulty: "Moderate",
    topic: "Photon Flux",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-11-05",
    subject: "physics",
    chapterId: "phy-11",
    question: "If the kinetic energy of a non-relativistic free electron is increased by $125\\%$, by what percentage does its de Broglie wavelength decrease?",
    options: [
      "$50\\%$",
      "$33.33\\%$",
      "$55.56\\%$",
      "$25\\%$"
    ],
    correctIndex: 1,
    explanation: "Increasing kinetic energy by $125\\%$ gives $K_2 = 2.25 K_1 = \\frac{9}{4}K_1$. Since $\\lambda = \\frac{h}{\\sqrt{2mK}} \\propto K^{-1/2}$, we get $\\frac{\\lambda_2}{\\lambda_1} = \\sqrt{\\frac{4}{9}} = \\frac{2}{3}$. Thus the percentage decrease is $\\frac{\\lambda_1 - \\lambda_2}{\\lambda_1} \\times 100\\% = \\frac{1}{3} \\times 100\\% = 33.33\\%$.",
    difficulty: "Tricky",
    topic: "de Broglie Wavelength Scaling",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-11-06",
    subject: "physics",
    chapterId: "phy-11",
    question: "Monochromatic photons of energy $5.0\\,\\text{eV}$ fall on a metal plate of work function $2.5\\,\\text{eV}$ placed in a uniform transverse magnetic field $B$. The fastest emitted photoelectrons trace a circular path of radius $R$. If the incident photon energy is raised to $7.5\\,\\text{eV}$ in the same magnetic field $B$, what is the new maximum circular radius $R'$?",
    options: [
      "$2R$",
      "$1.5R$",
      "$\\sqrt{2}R$",
      "$\\sqrt{3}R$"
    ],
    correctIndex: 2,
    explanation: "Using $K_{\\max} = E_{\\text{photon}} - \\phi_0$, initially $K_1 = 5.0 - 2.5 = 2.5\\,\\text{eV}$, and with $7.5\\,\\text{eV}$ photons, $K_2 = 7.5 - 2.5 = 5.0\\,\\text{eV} = 2K_1$. The cyclotron radius is $R = \\frac{mv_{\\max}}{eB} = \\frac{\\sqrt{2mK_{\\max}}}{eB} \\propto \\sqrt{K_{\\max}}$. Hence $R' = \\sqrt{2}R$.",
    difficulty: "Tricky",
    topic: "Photoelectric Effect & Magnetic Deflection",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 12: Atoms (phy-12)
  // =========================================================================
  {
    id: "OUT-PHY-12-01",
    subject: "physics",
    chapterId: "phy-12",
    question: "In the first excited state ($n = 2$) of a hydrogen atom, the total energy of the electron is $-3.4\\,\\text{eV}$. What are its kinetic energy $K$ and electrostatic potential energy $U$, respectively?",
    options: [
      "$+6.8\\,\\text{eV}$ and $-3.4\\,\\text{eV}$",
      "$+1.7\\,\\text{eV}$ and $-5.1\\,\\text{eV}$",
      "$+3.4\\,\\text{eV}$ and $-3.4\\,\\text{eV}$",
      "$+3.4\\,\\text{eV}$ and $-6.8\\,\\text{eV}$"
    ],
    correctIndex: 3,
    explanation: "In a circular Bohr orbit under Coulomb attraction, $K = -E$ and $U = 2E$. With $E = -3.4\\,\\text{eV}$, we obtain $K = +3.4\\,\\text{eV}$ and $U = -6.8\\,\\text{eV}$.",
    difficulty: "Easy",
    topic: "Bohr Orbit Energies",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-12-02",
    subject: "physics",
    chapterId: "phy-12",
    question: "According to Bohr's model of the hydrogen atom, how do the angular speed $\\omega_n$ and orbital angular momentum $L_n$ of the electron in the $n$-th stationary state depend on the principal quantum number $n$?",
    options: [
      "$\\omega_n \\propto n^{-3}$ and $L_n \\propto n$",
      "$\\omega_n \\propto n^{-2}$ and $L_n \\propto n$",
      "$\\omega_n \\propto n^{-3}$ and $L_n \\propto n^2$",
      "$\\omega_n \\propto n^{-1}$ and $L_n \\propto n$"
    ],
    correctIndex: 0,
    explanation: "In Bohr's model, $v_n \\propto n^{-1}$ and $r_n \\propto n^2$, so angular speed $\\omega_n = \\frac{v_n}{r_n} \\propto n^{-3}$. By Bohr's quantization postulate, $L_n = \\frac{nh}{2\\pi} \\propto n$.",
    difficulty: "Easy",
    topic: "Bohr Quantization Scaling",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-12-03",
    subject: "physics",
    chapterId: "phy-12",
    question: "Hydrogen atoms initially in their ground state ($E_1 = -13.6\\,\\text{eV}$) absorb monochromatic photons of energy $12.75\\,\\text{eV}$. How many distinct spectral emission lines are possible when these excited atoms return to the ground state?",
    options: [
      "$3$",
      "$4$",
      "$6$",
      "$10$"
    ],
    correctIndex: 2,
    explanation: "After absorbing $12.75\\,\\text{eV}$, the atom's energy becomes $E_n = -13.6 + 12.75 = -0.85\\,\\text{eV} = -\\frac{13.6}{n^2} \\implies n^2 = 16 \\implies n = 4$. The number of possible emission lines from $n = 4$ is $\\frac{n(n - 1)}{2} = \\frac{4 \\times 3}{2} = 6$.",
    difficulty: "Moderate",
    topic: "Excitation & Emission Lines",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-12-04",
    subject: "physics",
    chapterId: "phy-12",
    question: "Which electronic transition in a singly ionized helium atom ($\\text{He}^+,\\; Z = 2$) emits a photon of the exact same wavelength as the first line of the Lyman series ($n = 2 \\to n = 1$) of hydrogen?",
    options: [
      "$n = 3 \\to n = 1$",
      "$n = 4 \\to n = 2$",
      "$n = 2 \\to n = 1$",
      "$n = 6 \\to n = 3$"
    ],
    correctIndex: 1,
    explanation: "For hydrogen ($Z = 1$), $\\frac{1}{\\lambda} = R\\left(\\frac{1}{1^2} - \\frac{1}{2^2}\\right)$. For $\\text{He}^+$ ($Z = 2$), $\\frac{1}{\\lambda} = 4R\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right) = R\\left(\\frac{1}{(n_1/2)^2} - \\frac{1}{(n_2/2)^2}\\right)$. Equating terms gives $n_1 = 2$ and $n_2 = 4$, i.e., $n = 4 \\to n = 2$.",
    difficulty: "Moderate",
    topic: "Hydrogen-Like Ion Spectra",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-12-05",
    subject: "physics",
    chapterId: "phy-12",
    question: "A stationary hydrogen atom of mass $M = 1.67 \\times 10^{-27}\\,\\text{kg}$ makes a transition from $n = 2$ to $n = 1$, emitting a photon of energy $\\Delta E = 10.2\\,\\text{eV}$. Neglecting the tiny recoil correction to $\\Delta E$, what is the recoil speed of the hydrogen atom? ($1\\,\\text{eV} = 1.6 \\times 10^{-19}\\,\\text{J}$, $c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: [
      "$1.63\\,\\text{m/s}$",
      "$6.52\\,\\text{m/s}$",
      "$0.33\\,\\text{m/s}$",
      "$3.26\\,\\text{m/s}$"
    ],
    correctIndex: 3,
    explanation: "By conservation of linear momentum, $Mv = p_{\\text{photon}} = \\frac{\\Delta E}{c}$. Converting energy to joules gives $\\Delta E = 10.2 \\times 1.6 \\times 10^{-19} = 1.632 \\times 10^{-18}\\,\\text{J}$. Thus $v = \\frac{1.632 \\times 10^{-18}}{1.67 \\times 10^{-27} \\times 3 \\times 10^8} \\approx 3.26\\,\\text{m/s}$.",
    difficulty: "Tricky",
    topic: "Momentum Conservation in Atomic Emission",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-12-06",
    subject: "physics",
    chapterId: "phy-12",
    question: "Photons emitted during the $n = 3 \\to n = 1$ transition in hydrogen ($E_1 = -13.6\\,\\text{eV}$) fall on a metal cathode whose work function is $2.09\\,\\text{eV}$. What stopping potential is required to arrest the fastest emitted photoelectrons?",
    options: [
      "$10.0\\,\\text{V}$",
      "$12.09\\,\\text{V}$",
      "$8.11\\,\\text{V}$",
      "$11.51\\,\\text{V}$"
    ],
    correctIndex: 0,
    explanation: "For $n = 3 \\to n = 1$ in hydrogen, $E_3 = -\\frac{13.6}{9} \\approx -1.51\\,\\text{eV}$, so the emitted photon energy is $\\Delta E = E_3 - E_1 = -1.51 - (-13.6) = 12.09\\,\\text{eV}$. By Einstein's photoelectric equation, $eV_s = 12.09 - 2.09 = 10.0\\,\\text{eV}$, giving $V_s = 10.0\\,\\text{V}$.",
    difficulty: "Tricky",
    topic: "Bohr Transitions & Photoelectric Effect",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 13: Nuclei (phy-13)
  // =========================================================================
  {
    id: "OUT-PHY-13-01",
    subject: "physics",
    chapterId: "phy-13",
    question: "If the mass number of nucleus $X$ is $8$ times the mass number of nucleus $Y$, what are the ratios of their nuclear radii ($R_X : R_Y$) and nuclear mass densities ($\\rho_X : \\rho_Y$), respectively?",
    options: [
      "$8 : 1$ and $1 : 1$",
      "$2 : 1$ and $1 : 1$",
      "$2 : 1$ and $8 : 1$",
      "$4 : 1$ and $1 : 1$"
    ],
    correctIndex: 1,
    explanation: "Nuclear radius scales as $R = R_0 A^{1/3}$, so $\\frac{R_X}{R_Y} = 8^{1/3} = 2 : 1$. Because nuclear volume $V = \\frac{4}{3}\\pi R^3 \\propto A$ is directly proportional to mass number $A$, nuclear density $\\rho = \\frac{M}{V}$ is practically independent of $A$, giving $\\rho_X : \\rho_Y = 1 : 1$.",
    difficulty: "Easy",
    topic: "Nuclear Radius & Density",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-13-02",
    subject: "physics",
    chapterId: "phy-13",
    question: "Looking at the binding energy per nucleon ($BE/A$) versus mass number ($A$) curve, why do both fission of very heavy nuclei ($A \\approx 240$) and fusion of very light nuclei ($A \\le 4$) release energy?",
    options: [
      "Both reactions decrease the total binding energy of the nucleons.",
      "Total mass number $A$ decreases in both processes.",
      "Both processes form daughter nuclei closer to the middle peak ($A \\approx 50\\text{–}60$) with a higher $BE/A$.",
      "The strong nuclear force becomes repulsive for light nuclei."
    ],
    correctIndex: 2,
    explanation: "Energy is released ($Q > 0$) whenever the products have greater total binding energy than the reactants. Since $BE/A$ peaks around $A \\approx 56$, splitting heavy nuclei or fusing very light nuclei shifts nucleons toward higher $BE/A$ (more tightly bound states).",
    difficulty: "Easy",
    topic: "Binding Energy Curve",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-13-03",
    subject: "physics",
    chapterId: "phy-13",
    question: "In a nuclear reaction $A + B \\to C + D$, the mass numbers are $A_A = 10,\\; A_B = 10,\\; A_C = 12,\\; A_D = 8$, and the binding energies per nucleon are $7.0\\,\\text{MeV}$ for $A$ and $B$, and $8.5\\,\\text{MeV}$ for $C$ and $D$. What is the $Q$-value of this reaction?",
    options: [
      "$-30\\,\\text{MeV}$",
      "$+1.5\\,\\text{MeV}$",
      "$+15\\,\\text{MeV}$",
      "$+30\\,\\text{MeV}$"
    ],
    correctIndex: 3,
    explanation: "Total binding energy of reactants is $10(7.0) + 10(7.0) = 140\\,\\text{MeV}$. Total binding energy of products is $12(8.5) + 8(8.5) = 20(8.5) = 170\\,\\text{MeV}$. Therefore $Q = BE_{\\text{products}} - BE_{\\text{reactants}} = 170 - 140 = +30\\,\\text{MeV}$.",
    difficulty: "Moderate",
    topic: "Nuclear Reaction Q-Value",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-13-04",
    subject: "physics",
    chapterId: "phy-13",
    question: "A stationary heavy nucleus of mass number $240$ splits into two fragments of mass numbers $80$ and $160$, releasing a total kinetic energy of $180\\,\\text{MeV}$. Taking each fragment's mass to be proportional to its mass number, what is the kinetic energy of the lighter fragment?",
    options: [
      "$120\\,\\text{MeV}$",
      "$60\\,\\text{MeV}$",
      "$90\\,\\text{MeV}$",
      "$135\\,\\text{MeV}$"
    ],
    correctIndex: 0,
    explanation: "By momentum conservation from rest, the two fragments have equal momentum magnitudes ($p_1 = p_2$), so $K = \\frac{p^2}{2m} \\propto \\frac{1}{m}$. Thus $K_1 : K_2 = 160 : 80 = 2 : 1$, giving $K_{\\text{light}} = \\frac{2}{3} \\times 180 = 120\\,\\text{MeV}$.",
    difficulty: "Moderate",
    topic: "Momentum & Energy Partition in Fission",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-13-05",
    subject: "physics",
    chapterId: "phy-13",
    question: "A nuclear power plant generates $450\\,\\text{MW}$ of electrical power with an overall thermal-to-electrical conversion efficiency of $25\\%$. What total mass is converted into thermal energy in $1$ day ($86400\\,\\text{s}$)? ($c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: [
      "$0.432\\,\\text{g}$",
      "$17.28\\,\\text{g}$",
      "$1.728\\,\\text{g}$",
      "$0.864\\,\\text{g}$"
    ],
    correctIndex: 2,
    explanation: "Thermal power required is $P_{\\text{th}} = \\frac{450\\,\\text{MW}}{0.25} = 1800\\,\\text{MW} = 1.8 \\times 10^9\\,\\text{J/s}$. Total thermal energy generated in one day is $E = P_{\\text{th}} t = 1.8 \\times 10^9 \\times 86400 = 1.5552 \\times 10^{14}\\,\\text{J}$. Mass converted is $\\Delta m = \\frac{E}{c^2} = \\frac{1.5552 \\times 10^{14}}{9 \\times 10^{16}} = 1.728 \\times 10^{-3}\\,\\text{kg} = 1.728\\,\\text{g}$.",
    difficulty: "Tricky",
    topic: "Mass-Energy Conversion in Reactor",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-13-06",
    subject: "physics",
    chapterId: "phy-13",
    question: "An $\\alpha$-particle ($Z_1 = 2$) is fired head-on toward a stationary copper nucleus ($^{64}_{29}\\text{Cu}$, $Z_2 = 29$). Using the nuclear radius formula $R = R_0 A^{1/3}$ with $R_0 = 1.2\\,\\text{fm}$ (neglecting the $\\alpha$-particle's radius and target recoil, and taking $\\frac{e^2}{4\\pi\\varepsilon_0} = 1.44\\,\\text{MeV}\\cdot\\text{fm}$), what minimum kinetic energy must the $\\alpha$-particle have just to reach the nuclear surface?",
    options: [
      "$8.7\\,\\text{MeV}$",
      "$17.4\\,\\text{MeV}$",
      "$34.8\\,\\text{MeV}$",
      "$14.4\\,\\text{MeV}$"
    ],
    correctIndex: 1,
    explanation: "The radius of $^{64}_{29}\\text{Cu}$ is $R = 1.2 \\times (64)^{1/3} = 1.2 \\times 4 = 4.8\\,\\text{fm}$. Equating initial kinetic energy to electrostatic potential energy at distance $R$ gives $K_{\\min} = \\frac{Z_1 Z_2 e^2}{4\\pi\\varepsilon_0 R} = \\frac{2 \\times 29 \\times 1.44}{4.8} = 58 \\times 0.3 = 17.4\\,\\text{MeV}$.",
    difficulty: "Tricky",
    topic: "Nuclear Radius & Closest Approach",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 14: Semiconductor Electronics (phy-14)
  // =========================================================================
  {
    id: "OUT-PHY-14-01",
    subject: "physics",
    chapterId: "phy-14",
    question: "When the temperature of an intrinsic silicon crystal is raised from $300\\,\\text{K}$ to $360\\,\\text{K}$, how do its electrical conductivity $\\sigma$ and forbidden energy band gap $E_g$ behave?",
    options: [
      "$\\sigma$ increases markedly while $E_g$ remains practically unchanged.",
      "$\\sigma$ decreases while $E_g$ increases.",
      "$\\sigma$ increases markedly and $E_g$ doubles.",
      "Both $\\sigma$ and $E_g$ decrease significantly."
    ],
    correctIndex: 0,
    explanation: "In an intrinsic semiconductor, carrier concentration $n_i$ rises exponentially with temperature, causing conductivity $\\sigma$ to increase sharply. The band gap $E_g$ depends on the crystal lattice potential and stays essentially constant ($\\approx 1.1\\,\\text{eV}$ for Si).",
    difficulty: "Easy",
    topic: "Temperature Effect on Semiconductors",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-14-02",
    subject: "physics",
    chapterId: "phy-14",
    question: "A centre-tap full-wave rectifier is operated from a $50\\,\\text{Hz}$ AC mains supply. What is the fundamental ripple frequency of the unfiltered pulsating DC output voltage across the load resistor?",
    options: [
      "$25\\,\\text{Hz}$",
      "$50\\,\\text{Hz}$",
      "$100\\,\\text{Hz}$",
      "$200\\,\\text{Hz}$"
    ],
    correctIndex: 2,
    explanation: "A full-wave rectifier conducts during both positive and negative half-cycles of the AC input, producing two output pulses per input cycle. Hence the ripple frequency is $2f = 2 \\times 50 = 100\\,\\text{Hz}$.",
    difficulty: "Easy",
    topic: "Full-Wave Rectifier",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-14-03",
    subject: "physics",
    chapterId: "phy-14",
    question: "Pure silicon at $300\\,\\text{K}$ has intrinsic carrier concentration $n_i = 1.5 \\times 10^{16}\\,\\text{m}^{-3}$. It is uniformly doped with phosphorus donor atoms at concentration $N_D = 4.5 \\times 10^{22}\\,\\text{m}^{-3}$ (assume complete ionization). What is the equilibrium hole concentration $n_h$ in the doped crystal?",
    options: [
      "$1.5 \\times 10^{16}\\,\\text{m}^{-3}$",
      "$4.5 \\times 10^{22}\\,\\text{m}^{-3}$",
      "$3.0 \\times 10^{10}\\,\\text{m}^{-3}$",
      "$5.0 \\times 10^{9}\\,\\text{m}^{-3}$"
    ],
    correctIndex: 3,
    explanation: "Since $N_D \\gg n_i$, the electron concentration is $n_e \\approx N_D = 4.5 \\times 10^{22}\\,\\text{m}^{-3}$. By the mass action law $n_e n_h = n_i^2$, the hole concentration is $n_h = \\frac{(1.5 \\times 10^{16})^2}{4.5 \\times 10^{22}} = \\frac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = 5.0 \\times 10^{9}\\,\\text{m}^{-3}$.",
    difficulty: "Moderate",
    topic: "Extrinsic Carrier Concentration",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-14-04",
    subject: "physics",
    chapterId: "phy-14",
    question: "Two identical silicon diodes $D_1$ and $D_2$, each having a constant forward knee voltage of $0.7\\,\\text{V}$ and zero dynamic resistance, are connected in parallel with the same forward polarity across a series combination of a $10\\,\\text{V}$ ideal DC source and a $1.86\\,\\text{k}\\Omega$ resistor. What is the current flowing through the $1.86\\,\\text{k}\\Omega$ resistor?",
    options: [
      "$4.62\\,\\text{mA}$",
      "$5.0\\,\\text{mA}$",
      "$10.0\\,\\text{mA}$",
      "$2.5\\,\\text{mA}$"
    ],
    correctIndex: 1,
    explanation: "Because $D_1$ and $D_2$ are connected in parallel with identical $0.7\\,\\text{V}$ forward drops, the potential difference across the parallel diode branch is $0.7\\,\\text{V}$. Therefore the voltage across the series resistor is $10 - 0.7 = 9.3\\,\\text{V}$, and the resistor current is $I = \\frac{9.3\\,\\text{V}}{1.86\\,\\text{k}\\Omega} = 5.0\\,\\text{mA}$.",
    difficulty: "Moderate",
    topic: "Practical Diode Circuit",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-14-05",
    subject: "physics",
    chapterId: "phy-14",
    question: "A Zener diode of breakdown voltage $V_Z = 6\\,\\text{V}$ and maximum power dissipation rating $P_{Z,\\max} = 0.3\\,\\text{W}$ is used in a voltage regulator with a series resistor $R_s = 100\\,\\Omega$ and an unregulated input $V_{\\text{in}} = 12\\,\\text{V}$. What is the maximum safe load resistance $R_L$ that can be connected across the Zener diode without exceeding $P_{Z,\\max}$?",
    options: [
      "$100\\,\\Omega$",
      "$200\\,\\Omega$",
      "$600\\,\\Omega$",
      "$1200\\,\\Omega$"
    ],
    correctIndex: 2,
    explanation: "While regulating at $V_Z = 6\\,\\text{V}$, the current through $R_s$ is $I_s = \\frac{12 - 6}{100} = 60\\,\\text{mA}$. The maximum permissible Zener current is $I_{Z,\\max} = \\frac{P_{Z,\\max}}{V_Z} = \\frac{0.3}{6} = 50\\,\\text{mA}$. Thus the minimum required load current is $I_{L,\\min} = I_s - I_{Z,\\max} = 60 - 50 = 10\\,\\text{mA}$, giving $R_{L,\\max} = \\frac{V_Z}{I_{L,\\min}} = \\frac{6}{10 \\times 10^{-3}} = 600\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Zener Regulator Design Limits",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-14-06",
    subject: "physics",
    chapterId: "phy-14",
    question: "Inputs $A$ and $B$ are each passed through separate NOT gates and then fed into a two-input NAND gate. The output of this NAND gate is connected to both inputs of a second two-input NAND gate to produce the final output $Y$. Which single logic gate is this circuit equivalent to?",
    options: [
      "NOR gate",
      "AND gate",
      "OR gate",
      "XOR gate"
    ],
    correctIndex: 0,
    explanation: "The first NAND gate receives $\\overline{A}$ and $\\overline{B}$, so its output is $Y_1 = \\overline{\\overline{A}\\cdot\\overline{B}} = A + B$ (by De Morgan's theorem). The second NAND gate has tied inputs, acting as a NOT gate, so $Y = \\overline{Y_1} = \\overline{A + B}$, which is a NOR gate.",
    difficulty: "Tricky",
    topic: "Logic Gate Equivalence",
    source: "Outside Bank Exclusive"
  }
];
