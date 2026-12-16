import { Question } from "../../types/exam";

export const PHYSICS_EXT_PART2: Question[] = [
  // =========================================================================
  // Chapter 6: Electromagnetic Induction (phy-6) — 35 Questions (16..50)
  // =========================================================================
  {
    id: "PHY-06-16",
    subject: "physics",
    chapterId: "phy-6",
    question: "The dimensional formula of magnetic flux $\\Phi_B$ is:",
    options: [
      "$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^{-1}]$",
      "$[\\text{M}^1\\text{L}^2\\text{T}^{-1}\\text{A}^{-2}]$",
      "$[\\text{M}^1\\text{L}^1\\text{T}^{-2}\\text{A}^{-1}]$",
      "$[\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^{-2}]$",
    ],
    correctIndex: 0,
    explanation:
      "Since $\\Phi_B = B A$ and $F = I l B$, we have $[\\Phi_B] = \\frac{[F][A]}{[I][l]} = \\frac{[\\text{MLT}^{-2}][\\text{L}^2]}{[\\text{A}][\\text{L}]} = [\\text{M}^1\\text{L}^2\\text{T}^{-2}\\text{A}^{-1}]$.",
    difficulty: "Easy",
    topic: "Magnetic Flux",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-06-17",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A flat coil of $50$ turns and cross-sectional area $0.2\\,\\text{m}^2$ is placed with its plane perpendicular to a uniform magnetic field of $0.5\\,\\text{T}$. The total magnetic flux linkage ($N\\Phi_B$) with the coil is:",
    options: ["$0.1\\,\\text{Wb}$", "$10\\,\\text{Wb}$", "$5\\,\\text{Wb}$", "$2.5\\,\\text{Wb}$"],
    correctIndex: 2,
    explanation:
      "Because the plane is perpendicular to $\\vec{B}$, $\\theta = 0^\\circ$. Thus $N\\Phi_B = NBA = 50 \\times 0.5 \\times 0.2 = 5\\,\\text{Wb}$.",
    difficulty: "Easy",
    topic: "Magnetic Flux Linkage",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-18",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A bar magnet with its north pole facing a stationary circular wire loop is pulled rapidly away from the loop along its axis. As viewed from the magnet's side, the induced current in the loop flows:",
    options: [
      "Anticlockwise, forming a north pole on the magnet side",
      "Clockwise, forming a south pole on the magnet side",
      "Anticlockwise, forming a south pole on the magnet side",
      "Zero, because the magnet moves away",
    ],
    correctIndex: 1,
    explanation:
      "By Lenz's law, the loop opposes the withdrawal of the north pole by developing a south pole on the face toward the magnet to attract it back. A south pole corresponds to a clockwise current when viewed from the magnet side.",
    difficulty: "Easy",
    topic: "Lenz's Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-06-19",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A square copper loop of side $10\\,\\text{cm}$ and resistance $2\\,\\Omega$ moves with a constant velocity of $2\\,\\text{m/s}$ while remaining completely inside a large uniform magnetic field of $0.5\\,\\text{T}$ perpendicular to its plane. The induced current in the loop is:",
    options: ["$50\\,\\text{mA}$", "$25\\,\\text{mA}$", "$100\\,\\text{mA}$", "$0\\,\\text{A}$"],
    correctIndex: 3,
    explanation:
      "Because the entire loop remains inside a uniform magnetic field with constant orientation, the magnetic flux $\\Phi_B = BA$ does not change with time, so $\\varepsilon = -\\frac{d\\Phi_B}{dt} = 0$ and the induced current is $0\\,\\text{A}$.",
    difficulty: "Easy",
    topic: "Faraday's Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-06-20",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A straight metal rod of length $2\\,\\text{m}$ held horizontally along the east-west direction falls freely under gravity. At the instant its downward speed is $10\\,\\text{m/s}$, what is the motional EMF induced across its ends if the horizontal component of Earth's magnetic field is $3 \\times 10^{-5}\\,\\text{T}$?",
    options: ["$0.6\\,\\text{mV}$", "$0.3\\,\\text{mV}$", "$6.0\\,\\text{mV}$", "$1.5\\,\\text{mV}$"],
    correctIndex: 0,
    explanation:
      "The rod, its downward velocity, and the north-south horizontal magnetic field $B_H$ are mutually perpendicular. Hence $\\varepsilon = B_H l v = (3 \\times 10^{-5})(2)(10) = 6 \\times 10^{-4}\\,\\text{V} = 0.6\\,\\text{mV}$.",
    difficulty: "Easy",
    topic: "Motional EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-06-21",
    subject: "physics",
    chapterId: "phy-6",
    question: "In electromagnetism, self-inductance $L$ plays a role analogous to which mechanical quantity?",
    options: ["Force", "Momentum", "Mass (inertia)", "Displacement"],
    correctIndex: 2,
    explanation:
      "Self-inductance opposes any change in electric current just as mass (inertia) opposes any change in velocity, and magnetic energy $\\frac{1}{2}LI^2$ is analogous to kinetic energy $\\frac{1}{2}mv^2$.",
    difficulty: "Easy",
    topic: "Self-Inductance",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-22",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "Two inductors of self-inductances $3\\,\\text{H}$ and $6\\,\\text{H}$ are connected in parallel with negligible mutual inductance between them. Their equivalent inductance is:",
    options: ["$9\\,\\text{H}$", "$2\\,\\text{H}$", "$4.5\\,\\text{H}$", "$1.5\\,\\text{H}$"],
    correctIndex: 1,
    explanation:
      "For uncoupled inductors in parallel, $\\frac{1}{L_{\\text{eq}}} = \\frac{1}{L_1} + \\frac{1}{L_2} = \\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$, so $L_{\\text{eq}} = 2\\,\\text{H}$.",
    difficulty: "Easy",
    topic: "Combination of Inductors",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-23",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "The magnetic energy density $u_B$ (energy stored per unit volume) in free space where the magnetic field is $B$ is given by:",
    options: [
      "$\\frac{1}{2}\\mu_0 B^2$",
      "$\\frac{B^2}{\\mu_0}$",
      "$\\frac{B}{2\\mu_0}$",
      "$\\frac{B^2}{2\\mu_0}$",
    ],
    correctIndex: 3,
    explanation:
      "In vacuum, the magnetic energy stored per unit volume is $u_B = \\frac{B^2}{2\\mu_0}$.",
    difficulty: "Easy",
    topic: "Magnetic Energy Density",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-06-24",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "An inductor of self-inductance $2\\,\\text{H}$ carries a steady current of $3\\,\\text{A}$. If the current is reduced to $1.5\\,\\text{A}$, the magnetic energy stored in the inductor becomes:",
    options: ["$2.25\\,\\text{J}$", "$4.50\\,\\text{J}$", "$9.00\\,\\text{J}$", "$1.125\\,\\text{J}$"],
    correctIndex: 0,
    explanation:
      "Magnetic energy $U = \\frac{1}{2}LI^2 = \\frac{1}{2}(2)(1.5)^2 = 2.25\\,\\text{J}$.",
    difficulty: "Easy",
    topic: "Magnetic Energy in Inductor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-25",
    subject: "physics",
    chapterId: "phy-6",
    question: "Which of the following changes does NOT alter the self-inductance of an air-core solenoid?",
    options: [
      "Doubling the number of turns per unit length",
      "Increasing the cross-sectional area",
      "Doubling the current flowing through it",
      "Inserting a soft-iron core inside it",
    ],
    correctIndex: 2,
    explanation:
      "Self-inductance $L = \\mu_0 \\mu_r n^2 A l$ depends solely on geometry and core permeability, not on the current flowing through the solenoid.",
    difficulty: "Easy",
    topic: "Self-Inductance of Solenoid",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-26",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "When the axial separation between two coaxial current-carrying coils is increased, their mutual inductance:",
    options: [
      "Increases",
      "Decreases",
      "Remains unchanged",
      "First increases and then becomes zero",
    ],
    correctIndex: 1,
    explanation:
      "As the separation between the coils increases, a smaller fraction of the magnetic flux produced by one coil links with the other, so their mutual inductance decreases.",
    difficulty: "Easy",
    topic: "Mutual Inductance",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-27",
    subject: "physics",
    chapterId: "phy-6",
    question: "An electric AC generator works on the principle of electromagnetic induction and converts:",
    options: [
      "Electrical energy into mechanical energy",
      "Chemical energy into electrical energy",
      "Thermal energy into magnetic energy",
      "Mechanical energy into electrical energy",
    ],
    correctIndex: 3,
    explanation:
      "Rotating the armature coil in a magnetic field requires mechanical work, which electromagnetic induction converts into alternating electrical energy.",
    difficulty: "Easy",
    topic: "AC Generator",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-06-28",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A circular coil of $50$ turns and radius $10\\,\\text{cm}$ lies with its plane perpendicular to a uniform magnetic field of $0.2\\,\\text{T}$. If it is rotated through $180^\\circ$ about a diameter in $0.1\\,\\text{s}$, the magnitude of the average induced EMF is:",
    options: ["$2\\pi\\,\\text{V}$", "$\\pi\\,\\text{V}$", "$4\\pi\\,\\text{V}$", "$0.2\\pi\\,\\text{V}$"],
    correctIndex: 0,
    explanation:
      "Area $A = \\pi(0.1)^2 = 0.01\\pi\\,\\text{m}^2$. Rotating by $180^\\circ$ reverses flux from $+BA$ to $-BA$, so $|\\Delta\\Phi| = 2BA$. Thus $|\\varepsilon_{\\text{avg}}| = N\\frac{2BA}{\\Delta t} = 50 \\times \\frac{2 \\times 0.2 \\times 0.01\\pi}{0.1} = 2\\pi\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Faraday's Law",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-06-29",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A thin insulated wire of fixed total length is tightly wound into a long single-layer solenoid of radius $R$ and length $l$, giving self-inductance $L_1$. If the exact same wire is rewound into a long single-layer solenoid of radius $R/2$ and the same length $l$, what is its new self-inductance $L_2$?",
    options: ["$\\frac{L_1}{2}$", "$2L_1$", "$L_1$", "$4L_1$"],
    correctIndex: 2,
    explanation:
      "Wire length $N(2\\pi R) = N'\\left(2\\pi\\frac{R}{2}\\right) \\implies N' = 2N$, while area $A' = \\pi(R/2)^2 = \\frac{A}{4}$. Since $L = \\frac{\\mu_0 N^2 A}{l}$, we get $L_2 = \\frac{\\mu_0 (2N)^2 (A/4)}{l} = L_1$.",
    difficulty: "Moderate",
    topic: "Self-Inductance of Solenoid",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-30",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "When the current in a coil reverses uniformly from $+4\\,\\text{A}$ to $-4\\,\\text{A}$ in $0.05\\,\\text{s}$, an average EMF of $16\\,\\text{V}$ is induced in it. The self-inductance of the coil is:",
    options: ["$200\\,\\text{mH}$", "$100\\,\\text{mH}$", "$50\\,\\text{mH}$", "$400\\,\\text{mH}$"],
    correctIndex: 1,
    explanation:
      "Here $|\\Delta I| = |{-4} - 4| = 8\\,\\text{A}$. Using $|\\varepsilon| = L\\frac{|\\Delta I|}{\\Delta t}$, we get $L = \\frac{16 \\times 0.05}{8} = 0.1\\,\\text{H} = 100\\,\\text{mH}$.",
    difficulty: "Moderate",
    topic: "Self-Inductance",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-06-31",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A rectangular coil of $20$ turns, area $0.05\\,\\text{m}^2$, and resistance $10\\,\\Omega$ is placed perpendicular to a time-varying magnetic field $B(t) = 0.4e^{-2t}\\,\\text{T}$. The magnitude of the induced current at $t = 0\\,\\text{s}$ is:",
    options: ["$40\\,\\text{mA}$", "$160\\,\\text{mA}$", "$20\\,\\text{mA}$", "$80\\,\\text{mA}$"],
    correctIndex: 3,
    explanation:
      "Induced EMF $|\\varepsilon(t)| = NA\\left|\\frac{dB}{dt}\\right| = 20 \\times 0.05 \\times 0.8e^{-2t} = 0.8e^{-2t}\\,\\text{V}$. At $t = 0$, $|\\varepsilon| = 0.8\\,\\text{V}$, so $I = \\frac{0.8}{10} = 0.08\\,\\text{A} = 80\\,\\text{mA}$.",
    difficulty: "Moderate",
    topic: "Instantaneous Induced Current",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-32",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A metallic wheel with $8$ spokes, each of length $0.5\\,\\text{m}$, is rotated at $120\\,\\text{rpm}$ in a plane normal to the horizontal component of Earth's magnetic field $B_H = 0.4 \\times 10^{-4}\\,\\text{T}$. The EMF induced between the axle and the rim is:",
    options: [
      "$2\\pi \\times 10^{-5}\\,\\text{V}$",
      "$16\\pi \\times 10^{-5}\\,\\text{V}$",
      "$\\pi \\times 10^{-5}\\,\\text{V}$",
      "$4\\pi \\times 10^{-5}\\,\\text{V}$",
    ],
    correctIndex: 0,
    explanation:
      "Angular speed $\\omega = 2\\pi f = 2\\pi\\left(\\frac{120}{60}\\right) = 4\\pi\\,\\text{rad/s}$. All spokes are in parallel between axle and rim, so $\\varepsilon = \\frac{1}{2}B_H\\omega L^2 = 0.5(0.4 \\times 10^{-4})(4\\pi)(0.5)^2 = 2\\pi \\times 10^{-5}\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Rotational Motional EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-06-33",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A jet plane flies horizontally toward the west at $1800\\,\\text{km/h}$. What is the potential difference developed between the tips of its wings of span $25\\,\\text{m}$ if Earth's magnetic field at the location is $5 \\times 10^{-4}\\,\\text{T}$ and the angle of dip is $30^\\circ$?",
    options: ["$6.25\\,\\text{V}$", "$5.41\\,\\text{V}$", "$3.125\\,\\text{V}$", "$1.56\\,\\text{V}$"],
    correctIndex: 2,
    explanation:
      "Speed $v = 1800 \\times \\frac{5}{18} = 500\\,\\text{m/s}$. The wings cut the vertical component $B_V = B\\sin 30^\\circ = 2.5 \\times 10^{-4}\\,\\text{T}$. Hence $\\varepsilon = B_V l v = (2.5 \\times 10^{-4})(25)(500) = 3.125\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Motional EMF",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-06-34",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "Two coils of self-inductances $L_1 = 6\\,\\text{mH}$ and $L_2 = 12\\,\\text{mH}$ have mutual inductance $M = 3\\,\\text{mH}$ and are connected in series with their magnetic fluxes aiding each other. The equivalent self-inductance is:",
    options: ["$12\\,\\text{mH}$", "$24\\,\\text{mH}$", "$18\\,\\text{mH}$", "$21\\,\\text{mH}$"],
    correctIndex: 1,
    explanation:
      "For series-aiding coupled inductors, $L_{\\text{eq}} = L_1 + L_2 + 2M = 6 + 12 + 2(3) = 24\\,\\text{mH}$.",
    difficulty: "Moderate",
    topic: "Series Coupled Inductors",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-35",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A long solenoid of cross-sectional area $20\\,\\text{cm}^2$ carries a steady current that sets up a uniform magnetic field of $0.2\\,\\text{T}$ inside its air core. The magnetic energy stored per unit length of the solenoid is: ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: [
      "$\\frac{50}{\\pi}\\,\\text{J/m}$",
      "$\\frac{200}{\\pi}\\,\\text{J/m}$",
      "$\\frac{25}{\\pi}\\,\\text{J/m}$",
      "$\\frac{100}{\\pi}\\,\\text{J/m}$",
    ],
    correctIndex: 3,
    explanation:
      "Energy per unit length $\\frac{U}{l} = u_B A = \\frac{B^2}{2\\mu_0}A = \\frac{(0.2)^2 (20 \\times 10^{-4})}{2(4\\pi \\times 10^{-7})} = \\frac{8 \\times 10^{-5}}{8\\pi \\times 10^{-7}} = \\frac{100}{\\pi}\\,\\text{J/m}$.",
    difficulty: "Moderate",
    topic: "Magnetic Energy Density",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-36",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A long air-core solenoid of length $50\\,\\text{cm}$, cross-sectional area $40\\,\\text{cm}^2$, and $500$ turns has a $10$-turn secondary coil wound closely around its midpoint. What is the mutual inductance of the pair? ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: ["$16\\pi\\,\\mu\\text{H}$", "$8\\pi\\,\\mu\\text{H}$", "$32\\pi\\,\\mu\\text{H}$", "$4\\pi\\,\\mu\\text{H}$"],
    correctIndex: 0,
    explanation:
      "Mutual inductance $M = \\frac{\\mu_0 N_1 N_2 A}{l} = \\frac{(4\\pi \\times 10^{-7})(500)(10)(40 \\times 10^{-4})}{0.5} = 16\\pi \\times 10^{-6}\\,\\text{H} = 16\\pi\\,\\mu\\text{H}$.",
    difficulty: "Moderate",
    topic: "Mutual Inductance of Solenoids",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-37",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A square wire loop of side $10\\,\\text{cm}$ and resistance $2\\,\\Omega$ is placed perpendicular to a magnetic field that increases uniformly from $0.1\\,\\text{T}$ to $0.5\\,\\text{T}$ in $0.02\\,\\text{s}$. The total thermal energy dissipated in the loop during this interval is:",
    options: ["$0.2\\,\\text{mJ}$", "$0.8\\,\\text{mJ}$", "$0.4\\,\\text{mJ}$", "$4.0\\,\\text{mJ}$"],
    correctIndex: 2,
    explanation:
      "Area $A = (0.1)^2 = 0.01\\,\\text{m}^2$, so $|\\varepsilon| = A\\frac{\\Delta B}{\\Delta t} = 0.01 \\times \\frac{0.4}{0.02} = 0.2\\,\\text{V}$. Heat dissipated $H = \\frac{\\varepsilon^2}{R}\\Delta t = \\frac{(0.2)^2}{2}(0.02) = 4 \\times 10^{-4}\\,\\text{J} = 0.4\\,\\text{mJ}$.",
    difficulty: "Moderate",
    topic: "Joule Heating by Induced Current",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-38",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A straight conducting rod of length $0.4\\,\\text{m}$ oriented along the $y$-axis moves with velocity $\\vec{v} = 5\\hat{i}\\,\\text{m/s}$ in a uniform magnetic field $\\vec{B} = 0.5\\hat{k}\\,\\text{T}$. The potential difference across the rod and the end at higher potential are:",
    options: [
      "$1.0\\,\\text{V}$, $+y$ end at higher potential",
      "$1.0\\,\\text{V}$, $-y$ end at higher potential",
      "$2.0\\,\\text{V}$, $-y$ end at higher potential",
      "$2.0\\,\\text{V}$, $+y$ end at higher potential",
    ],
    correctIndex: 1,
    explanation:
      "Free positive charges experience Lorentz force $\\vec{F} = q(\\vec{v} \\times \\vec{B}) = q(5\\hat{i} \\times 0.5\\hat{k}) = -2.5q\\hat{j}$, pushing positive charge toward the $-y$ end. Magnitude $\\Delta V = Blv = 0.5 \\times 0.4 \\times 5 = 1.0\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Polarity of Motional EMF",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-39",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "When a steady current of $2\\,\\text{A}$ flows through a $100$-turn coil, a magnetic flux of $4 \\times 10^{-4}\\,\\text{Wb}$ passes through each turn. The self-inductance of the coil is:",
    options: ["$40\\,\\text{mH}$", "$10\\,\\text{mH}$", "$80\\,\\text{mH}$", "$20\\,\\text{mH}$"],
    correctIndex: 3,
    explanation:
      "Using $N\\Phi_B = LI$, we obtain $L = \\frac{100 \\times 4 \\times 10^{-4}}{2} = 0.02\\,\\text{H} = 20\\,\\text{mH}$.",
    difficulty: "Moderate",
    topic: "Self-Inductance",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-40",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A square loop of side $20\\,\\text{cm}$ and resistance $4\\,\\Omega$ is being pulled out of a uniform perpendicular magnetic field of $2\\,\\text{T}$ at a constant speed of $2\\,\\text{m/s}$. While one side is inside the field, the mechanical power required to maintain this motion is:",
    options: ["$0.16\\,\\text{W}$", "$0.32\\,\\text{W}$", "$0.08\\,\\text{W}$", "$0.64\\,\\text{W}$"],
    correctIndex: 0,
    explanation:
      "Induced EMF $\\varepsilon = Blv = 2 \\times 0.2 \\times 2 = 0.8\\,\\text{V}$. By energy conservation, mechanical power equals electrical power dissipated: $P = \\frac{\\varepsilon^2}{R} = \\frac{0.64}{4} = 0.16\\,\\text{W}$.",
    difficulty: "Moderate",
    topic: "Power in Motional EMF",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-41",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A coil of self-inductance $0.5\\,\\text{H}$ and resistance $10\\,\\Omega$ is connected to a $20\\,\\text{V}$ DC battery through a switch. Immediately after the switch is closed ($t = 0$), the initial rate of growth of current $\\frac{dI}{dt}$ is:",
    options: ["$20\\,\\text{A/s}$", "$10\\,\\text{A/s}$", "$40\\,\\text{A/s}$", "$2\\,\\text{A/s}$"],
    correctIndex: 2,
    explanation:
      "At $t = 0$, the current $I = 0$, so $IR = 0$ and the entire battery voltage drops across the inductor: $V = L\\frac{dI}{dt} \\implies \\frac{dI}{dt} = \\frac{20}{0.5} = 40\\,\\text{A/s}$.",
    difficulty: "Moderate",
    topic: "LR Circuit Transient",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-42",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "An AC generator coil of $200$ turns and area $0.02\\,\\text{m}^2$ rotates at $50\\,\\text{Hz}$ in a uniform magnetic field of $0.05\\,\\text{T}$ perpendicular to the axis of rotation. What is the RMS EMF generated?",
    options: [
      "$20\\pi\\,\\text{V}$",
      "$10\\sqrt{2}\\pi\\,\\text{V}$",
      "$10\\pi\\,\\text{V}$",
      "$20\\sqrt{2}\\pi\\,\\text{V}$",
    ],
    correctIndex: 1,
    explanation:
      "Peak EMF $\\varepsilon_0 = NBA(2\\pi f) = 200 \\times 0.05 \\times 0.02 \\times 100\\pi = 20\\pi\\,\\text{V}$. Thus $\\varepsilon_{\\text{rms}} = \\frac{\\varepsilon_0}{\\sqrt{2}} = 10\\sqrt{2}\\pi\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "AC Generator",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-43",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A circular conducting loop of radius $r$ and resistance $R$ lies perpendicular to a spatially uniform magnetic field $B(t) = B_0\\sin(\\omega t)$. What is the average thermal power dissipated in the loop over one complete cycle?",
    options: [
      "$\\frac{\\pi^2 r^4 B_0^2 \\omega^2}{R}$",
      "$\\frac{\\pi r^4 B_0^2 \\omega^2}{2R}$",
      "$\\frac{\\pi^2 r^2 B_0^2 \\omega^2}{2R}$",
      "$\\frac{\\pi^2 r^4 B_0^2 \\omega^2}{2R}$",
    ],
    correctIndex: 3,
    explanation:
      "Flux $\\Phi = \\pi r^2 B_0\\sin(\\omega t)$, so $\\varepsilon = -\\frac{d\\Phi}{dt} = -\\pi r^2 B_0 \\omega\\cos(\\omega t)$ with peak $\\varepsilon_0 = \\pi r^2 B_0 \\omega$. Average power $P_{\\text{avg}} = \\frac{\\varepsilon_0^2}{2R} = \\frac{\\pi^2 r^4 B_0^2 \\omega^2}{2R}$.",
    difficulty: "Tricky",
    topic: "Time-Varying Flux & Power",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-44",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A straight conducting rod of length $L = 1\\,\\text{m}$ rotates in a horizontal plane at $\\omega = 20\\,\\text{rad/s}$ about a vertical axis passing through a point at distance $L/4$ from one end, in a uniform vertical magnetic field $B = 0.2\\,\\text{T}$. The magnitude of the potential difference between the two ends of the rod is:",
    options: ["$1.0\\,\\text{V}$", "$2.0\\,\\text{V}$", "$1.25\\,\\text{V}$", "$0.5\\,\\text{V}$"],
    correctIndex: 0,
    explanation:
      "The segments of lengths $3L/4$ and $L/4$ on opposite sides of the pivot generate opposing EMFs relative to the ends: $|\\Delta V| = \\frac{1}{2}B\\omega\\left[\\left(\\frac{3L}{4}\\right)^2 - \\left(\\frac{L}{4}\\right)^2\\right] = \\frac{1}{4}B\\omega L^2 = \\frac{1}{4}(0.2)(20)(1)^2 = 1.0\\,\\text{V}$.",
    difficulty: "Tricky",
    topic: "Rotational Motional EMF",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-45",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A closed coil of $100$ turns, cross-sectional area $5 \\times 10^{-3}\\,\\text{m}^2$, and total resistance $10\\,\\Omega$ is placed perpendicular to a uniform magnetic field $B$. When the coil is flipped by $180^\\circ$, a total charge of $4\\,\\text{mC}$ flows through it. The magnitude of $B$ is:",
    options: ["$0.08\\,\\text{T}$", "$0.02\\,\\text{T}$", "$0.04\\,\\text{T}$", "$0.40\\,\\text{T}$"],
    correctIndex: 2,
    explanation:
      "Flipping by $180^\\circ$ produces $|\\Delta\\Phi| = 2BA$. Using $q = \\frac{N|\\Delta\\Phi|}{R} = \\frac{2NBA}{R}$, we obtain $B = \\frac{qR}{2NA} = \\frac{(4 \\times 10^{-3})(10)}{2(100)(5 \\times 10^{-3})} = 0.04\\,\\text{T}$.",
    difficulty: "Tricky",
    topic: "Induced Charge",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-06-46",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "Two coaxial circular loops of radii $R$ and $r$ ($r \\ll R$) are separated by an axial distance $x = \\sqrt{3}R$. Their mutual inductance $M$ is approximately:",
    options: [
      "$\\frac{\\mu_0 \\pi r^2}{2R}$",
      "$\\frac{\\mu_0 \\pi r^2}{16R}$",
      "$\\frac{\\mu_0 \\pi r^2}{8R}$",
      "$\\frac{\\mu_0 \\pi r^2}{4R}$",
    ],
    correctIndex: 1,
    explanation:
      "On the axis of the large loop at $x = \\sqrt{3}R$, $B = \\frac{\\mu_0 R^2 I}{2(R^2 + 3R^2)^{3/2}} = \\frac{\\mu_0 I}{16R}$. Flux through the small loop is $\\Phi \\approx B(\\pi r^2) = \\frac{\\mu_0 \\pi r^2}{16R}I$, so $M = \\frac{\\mu_0 \\pi r^2}{16R}$.",
    difficulty: "Tricky",
    topic: "Mutual Inductance of Coaxial Loops",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-47",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A conducting bar of mass $0.1\\,\\text{kg}$ slides without friction along two horizontal parallel rails separated by $0.5\\,\\text{m}$ and joined at one end by a $2\\,\\Omega$ resistor. A uniform vertical magnetic field of $0.4\\,\\text{T}$ exists everywhere. If the bar is projected with initial speed $5\\,\\text{m/s}$, how far does it travel before stopping?",
    options: ["$12.5\\,\\text{m}$", "$50\\,\\text{m}$", "$10\\,\\text{m}$", "$25\\,\\text{m}$"],
    correctIndex: 3,
    explanation:
      "Retarding magnetic force $F = -\\frac{B^2 L^2}{R}v = mv\\frac{dv}{dx} \\implies \\frac{dv}{dx} = -\\frac{B^2 L^2}{mR}$. Integrating from $v_0$ to $0$ gives $x_{\\max} = \\frac{mRv_0}{B^2 L^2} = \\frac{0.1 \\times 2 \\times 5}{(0.4)^2(0.5)^2} = \\frac{1.0}{0.04} = 25\\,\\text{m}$.",
    difficulty: "Tricky",
    topic: "Magnetic Braking & Motional EMF",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-48",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A rectangular wire frame of dimensions $20\\,\\text{cm} \\times 10\\,\\text{cm}$ and resistance $2\\,\\Omega$ moves along its longer side at a constant speed of $1\\,\\text{m/s}$ straight across a uniform perpendicular magnetic field region ($B = 0.5\\,\\text{T}$) of width $30\\,\\text{cm}$. The total heat generated in the frame from entry to complete exit is:",
    options: ["$0.50\\,\\text{mJ}$", "$0.25\\,\\text{mJ}$", "$0.75\\,\\text{mJ}$", "$1.00\\,\\text{mJ}$"],
    correctIndex: 0,
    explanation:
      "While entering ($0.2\\,\\text{m}$ in $0.2\\,\\text{s}$), $\\varepsilon = B(0.1)v = 0.05\\,\\text{V}$, so heat $= \\frac{\\varepsilon^2}{R}t = \\frac{0.0025}{2}(0.2) = 0.25\\,\\text{mJ}$. Inside the field, flux is constant ($0$ heat). Exiting produces another $0.25\\,\\text{mJ}$, giving $0.50\\,\\text{mJ}$ total.",
    difficulty: "Tricky",
    topic: "Energy Conservation in EMI",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-49",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A coil of self-inductance $L = 0.2\\,\\text{H}$ and resistance $R = 4\\,\\Omega$ carries an instantaneous current of $3\\,\\text{A}$ flowing from terminal $A$ to terminal $B$. If the current is decreasing at the rate of $10\\,\\text{A/s}$, what is the potential difference $V_A - V_B$?",
    options: ["$+14\\,\\text{V}$", "$+10\\,\\text{V}$", "$-10\\,\\text{V}$", "$+2\\,\\text{V}$"],
    correctIndex: 1,
    explanation:
      "Applying Kirchhoff's rule from $A$ to $B$ in the direction of current: $V_A - IR - L\\frac{dI}{dt} = V_B$. With $I = 3\\,\\text{A}$ and $\\frac{dI}{dt} = -10\\,\\text{A/s}$, $V_A - V_B = (3)(4) + 0.2(-10) = 12 - 2 = +10\\,\\text{V}$.",
    difficulty: "Tricky",
    topic: "Kirchhoff's Law with Inductor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-06-50",
    subject: "physics",
    chapterId: "phy-6",
    question:
      "A rigid conducting wire bent into a semicircle of radius $R$ lies in the $xy$-plane with its diameter along the $x$-axis. It moves with uniform velocity $\\vec{v} = v\\hat{j}$ in a uniform magnetic field $\\vec{B} = B\\hat{k}$. The magnitude of the motional EMF induced between its two ends is:",
    options: ["$\\pi B R v$", "$B R v$", "$2 B R v$", "$0$"],
    correctIndex: 2,
    explanation:
      "For a curved conductor moving in a uniform magnetic field, the motional EMF equals that of a straight conductor joining its endpoints. Here the effective length perpendicular to both $\\vec{v}$ and $\\vec{B}$ is $2R$, so $\\varepsilon = 2BRv$.",
    difficulty: "Tricky",
    topic: "Motional EMF of Curved Conductor",
    source: "GUJCET PYQ Pattern",
  },

  // =========================================================================
  // Chapter 7: Alternating Current (phy-7) — 35 Questions (16..50)
  // =========================================================================
  {
    id: "PHY-07-16",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "An AC ammeter reads $5\\,\\text{A}$ in a sinusoidal alternating current circuit. The peak value of the current is approximately:",
    options: ["$5.00\\,\\text{A}$", "$7.07\\,\\text{A}$", "$3.54\\,\\text{A}$", "$10.0\\,\\text{A}$"],
    correctIndex: 1,
    explanation:
      "AC ammeters measure RMS current, so $I_0 = \\sqrt{2}I_{\\text{rms}} = 5\\sqrt{2} \\approx 7.07\\,\\text{A}$.",
    difficulty: "Easy",
    topic: "RMS and Peak Values",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-17",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "The average value of a pure sinusoidal alternating current $I = I_0\\sin(\\omega t)$ over one complete cycle is:",
    options: ["$\\frac{2I_0}{\\pi}$", "$\\frac{I_0}{\\sqrt{2}}$", "$\\frac{I_0}{2}$", "$0$"],
    correctIndex: 3,
    explanation:
      "Because the positive and negative half-cycles of a sinusoidal wave are identical in magnitude and opposite in sign, the average over one complete period $T$ is $0$.",
    difficulty: "Easy",
    topic: "Average Value of AC",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-18",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "In a purely resistive AC circuit, the phase difference between the instantaneous current and the applied alternating voltage is:",
    options: ["$0$", "$\\frac{\\pi}{2}$", "$\\pi$", "$\\frac{\\pi}{4}$"],
    correctIndex: 0,
    explanation:
      "For a pure resistor, $I = \\frac{V_0}{R}\\sin(\\omega t)$ when $V = V_0\\sin(\\omega t)$, so current and voltage are in the same phase ($\\phi = 0$).",
    difficulty: "Easy",
    topic: "Purely Resistive AC Circuit",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-19",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "When the frequency of an AC source connected across a pure inductor is doubled, the inductive reactance $X_L$:",
    options: ["Halves", "Remains unchanged", "Doubles", "Becomes four times"],
    correctIndex: 2,
    explanation:
      "Inductive reactance $X_L = 2\\pi f L$ is directly proportional to frequency $f$, so doubling $f$ doubles $X_L$.",
    difficulty: "Easy",
    topic: "Inductive Reactance",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-20",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "A pure capacitor blocks steady direct current (DC) in steady state because for DC ($f = 0$), its capacitive reactance $X_C$ is:",
    options: ["Zero", "Infinite", "Equal to $C$", "Equal to $1/C$"],
    correctIndex: 1,
    explanation:
      "Capacitive reactance $X_C = \\frac{1}{2\\pi f C}$. For steady DC, $f = 0$, which makes $X_C \\to \\infty$.",
    difficulty: "Easy",
    topic: "Capacitive Reactance",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-21",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "The average power dissipated over one complete cycle in a purely capacitive AC circuit connected to a source $V = V_0\\sin(\\omega t)$ is:",
    options: [
      "$V_{\\text{rms}} I_{\\text{rms}}$",
      "$\\frac{1}{2} V_0 I_0$",
      "$I_{\\text{rms}}^2 X_C$",
      "$0$",
    ],
    correctIndex: 3,
    explanation:
      "In a pure capacitor, current leads voltage by $\\phi = \\frac{\\pi}{2}$, so the power factor $\\cos\\phi = \\cos 90^\\circ = 0$ and average power $P = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi = 0$.",
    difficulty: "Easy",
    topic: "Power in Pure Capacitor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-22",
    subject: "physics",
    chapterId: "phy-7",
    question: "At resonance in a series LCR circuit, the power factor $\\cos\\phi$ equals:",
    options: ["$1$", "$0$", "$0.5$", "$\\frac{1}{\\sqrt{2}}$"],
    correctIndex: 0,
    explanation:
      "At resonance, $X_L = X_C$, so impedance $Z = R$ and phase angle $\\phi = 0$. Hence $\\cos\\phi = \\frac{R}{Z} = 1$.",
    difficulty: "Easy",
    topic: "LCR Series Resonance",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-23",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "In a series LCR AC circuit, if the capacitive reactance exceeds the inductive reactance ($X_C > X_L$), then the circuit is predominantly capacitive and the current:",
    options: [
      "Lags behind the applied voltage",
      "Is in phase with the applied voltage",
      "Leads the applied voltage",
      "Is always zero",
    ],
    correctIndex: 2,
    explanation:
      "When $X_C > X_L$, the net voltage across the reactive elements is capacitive, so the current leads the applied voltage by phase angle $\\phi = \\tan^{-1}\\left(\\frac{X_C - X_L}{R}\\right)$.",
    difficulty: "Easy",
    topic: "Phasor Relation in LCR",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-24",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "Which of the following quantities remains unchanged between the primary and secondary coils of an ideal transformer?",
    options: ["RMS voltage", "Frequency", "RMS current", "Magnetic flux per unit current"],
    correctIndex: 1,
    explanation:
      "A transformer alters voltage and current according to the turns ratio, while the alternating frequency of the secondary output remains identical to that of the primary input.",
    difficulty: "Easy",
    topic: "Transformers",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-25",
    subject: "physics",
    chapterId: "phy-7",
    question: "The iron core of a practical transformer is made of thin laminated sheets insulated from each other primarily to minimize:",
    options: [
      "Copper loss",
      "Flux leakage",
      "Hysteresis loss",
      "Eddy current loss",
    ],
    correctIndex: 3,
    explanation:
      "Laminating the core increases electrical resistance perpendicular to the induced circulating loops, greatly reducing eddy current heating losses.",
    difficulty: "Easy",
    topic: "Transformer Losses",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-26",
    subject: "physics",
    chapterId: "phy-7",
    question: "In SI units, the dimensional equivalent of the quantity $\\sqrt{LC}$ (where $L$ is inductance and $C$ is capacitance) is:",
    options: ["Second ($\\text{s}$)", "Hertz ($\\text{Hz}$)", "Ohm ($\\Omega$)", "Weber ($\\text{Wb}$)"],
    correctIndex: 0,
    explanation:
      "Since resonant angular frequency is $\\omega_r = \\frac{1}{\\sqrt{LC}}$ in $\\text{rad/s}$, $\\sqrt{LC} = \\frac{1}{\\omega_r}$ has the unit of time, i.e., second ($\\text{s}$).",
    difficulty: "Easy",
    topic: "LCR Resonance",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-27",
    subject: "physics",
    chapterId: "phy-7",
    question: "Soft iron is preferred for transformer cores mainly because it possesses:",
    options: [
      "Low permeability and high retentivity",
      "High coercivity and wide hysteresis loop",
      "High permeability and narrow hysteresis loop (low hysteresis loss)",
      "High electrical conductivity and low permeability",
    ],
    correctIndex: 2,
    explanation:
      "Soft iron offers high magnetic permeability to concentrate flux and a narrow hysteresis loop so that energy lost per magnetization cycle is minimal.",
    difficulty: "Easy",
    topic: "Transformer Core",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-28",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "An alternating current is given by $I(t) = 10\\sin(100\\pi t)\\,\\text{A}$. What is the shortest time taken by the current to rise from $0$ to its RMS value?",
    options: ["$5.0\\,\\text{ms}$", "$2.5\\,\\text{ms}$", "$10.0\\,\\text{ms}$", "$1.25\\,\\text{ms}$"],
    correctIndex: 1,
    explanation:
      "The RMS value is $I_{\\text{rms}} = \\frac{10}{\\sqrt{2}} = 5\\sqrt{2}\\,\\text{A}$. Setting $10\\sin(100\\pi t) = 5\\sqrt{2}$ gives $\\sin(100\\pi t) = \\frac{1}{\\sqrt{2}} \\implies 100\\pi t = \\frac{\\pi}{4} \\implies t = \\frac{1}{400}\\,\\text{s} = 2.5\\,\\text{ms}$.",
    difficulty: "Moderate",
    topic: "Instantaneous AC Value",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-29",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "A pure $100\\,\\Omega$ resistor is connected to a $220\\,\\text{V}, 50\\,\\text{Hz}$ AC mains supply. The average power consumed by the resistor over one full cycle is:",
    options: ["$242\\,\\text{W}$", "$968\\,\\text{W}$", "$220\\,\\text{W}$", "$484\\,\\text{W}$"],
    correctIndex: 3,
    explanation:
      "Average power in a pure resistor is $P = \\frac{V_{\\text{rms}}^2}{R} = \\frac{220^2}{100} = \\frac{48400}{100} = 484\\,\\text{W}$.",
    difficulty: "Moderate",
    topic: "Power in Resistive AC Circuit",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-30",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "A pure inductor of inductance $70\\,\\text{mH}$ is connected across a $220\\,\\text{V}, 50\\,\\text{Hz}$ AC source. Taking $\\pi = \\frac{22}{7}$, what is the RMS current flowing through the inductor?",
    options: ["$10\\,\\text{A}$", "$5\\,\\text{A}$", "$14.1\\,\\text{A}$", "$22\\,\\text{A}$"],
    correctIndex: 0,
    explanation:
      "Inductive reactance $X_L = 2\\pi f L = 2 \\times \\frac{22}{7} \\times 50 \\times 0.070 = 22\\,\\Omega$. Hence $I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_L} = \\frac{220}{22} = 10\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Purely Inductive AC Circuit",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-31",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "A series RC circuit containing a $40\\,\\Omega$ resistor and a capacitor of reactance $30\\,\\Omega$ is connected to a $200\\,\\text{V}$ RMS AC source. The RMS current and power factor of the circuit are respectively:",
    options: [
      "$4\\,\\text{A}$ and $0.6$",
      "$5\\,\\text{A}$ and $0.8$",
      "$4\\,\\text{A}$ and $0.8$",
      "$2.86\\,\\text{A}$ and $0.6$",
    ],
    correctIndex: 2,
    explanation:
      "Impedance $Z = \\sqrt{R^2 + X_C^2} = \\sqrt{40^2 + 30^2} = 50\\,\\Omega$. Thus $I_{\\text{rms}} = \\frac{200}{50} = 4\\,\\text{A}$ and power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{40}{50} = 0.8$.",
    difficulty: "Moderate",
    topic: "Series RC Circuit",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-32",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "In a series LCR circuit at a frequency of $50\\,\\text{Hz}$, the inductive reactance is $20\\,\\Omega$ and the capacitive reactance is $80\\,\\Omega$. At what frequency will this circuit resonate?",
    options: ["$25\\,\\text{Hz}$", "$100\\,\\text{Hz}$", "$200\\,\\text{Hz}$", "$75\\,\\text{Hz}$"],
    correctIndex: 1,
    explanation:
      "Since $X_L \\propto f$ and $X_C \\propto \\frac{1}{f}$, at resonance frequency $f_r$: $\\left(\\frac{f_r}{50}\\right)(20) = \\left(\\frac{50}{f_r}\\right)(80) \\implies f_r^2 = 2500 \\times 4 = 10000 \\implies f_r = 100\\,\\text{Hz}$.",
    difficulty: "Moderate",
    topic: "LCR Series Resonance",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-33",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "A series LCR circuit has $L = 1.8\\,\\text{H}$, $C = 5\\,\\mu\\text{F}$, and $R = 15\\,\\Omega$. What is the quality factor ($Q$-factor) of the circuit at resonance?",
    options: ["$20$", "$60$", "$30$", "$40$"],
    correctIndex: 3,
    explanation:
      "Quality factor $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{15}\\sqrt{\\frac{1.8}{5 \\times 10^{-6}}} = \\frac{1}{15}\\sqrt{36 \\times 10^4} = \\frac{600}{15} = 40$.",
    difficulty: "Moderate",
    topic: "Quality Factor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-34",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "An alternating voltage $V = 200\\sqrt{2}\\sin(100t)\\,\\text{V}$ is applied across a $1\\,\\mu\\text{F}$ capacitor in series with an AC ammeter. What is the reading of the ammeter?",
    options: ["$20\\,\\text{mA}$", "$28.3\\,\\text{mA}$", "$200\\,\\text{mA}$", "$2.0\\,\\text{mA}$"],
    correctIndex: 0,
    explanation:
      "Here $V_{\\text{rms}} = \\frac{200\\sqrt{2}}{\\sqrt{2}} = 200\\,\\text{V}$ and $X_C = \\frac{1}{\\omega C} = \\frac{1}{100 \\times 10^{-6}} = 10^4\\,\\Omega$. Thus $I_{\\text{rms}} = \\frac{200}{10^4} = 0.02\\,\\text{A} = 20\\,\\text{mA}$.",
    difficulty: "Moderate",
    topic: "Purely Capacitive AC Circuit",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-35",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "An alternating voltage $V = 100\\sin(100t)\\,\\text{V}$ is connected across a series combination of $R = 10\\,\\Omega$ and $L = 0.1\\,\\text{H}$. The peak current in the circuit is:",
    options: ["$10\\,\\text{A}$", "$5\\,\\text{A}$", "$5\\sqrt{2}\\,\\text{A}$", "$10\\sqrt{2}\\,\\text{A}$"],
    correctIndex: 2,
    explanation:
      "Inductive reactance $X_L = \\omega L = 100 \\times 0.1 = 10\\,\\Omega$, so impedance $Z = \\sqrt{10^2 + 10^2} = 10\\sqrt{2}\\,\\Omega$. Peak current $I_0 = \\frac{V_0}{Z} = \\frac{100}{10\\sqrt{2}} = 5\\sqrt{2}\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Series LR Circuit",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-36",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "An electric lamp rated $100\\,\\text{W}$ at $100\\,\\text{V}$ DC is to be operated at its normal brightness from a $200\\,\\text{V}, 50\\,\\text{Hz}$ AC source using an ideal pure choke coil in series. The required inductive reactance $X_L$ of the choke is:",
    options: ["$100\\,\\Omega$", "$100\\sqrt{3}\\,\\Omega$", "$200\\,\\Omega$", "$50\\sqrt{3}\\,\\Omega$"],
    correctIndex: 1,
    explanation:
      "Lamp resistance $R = \\frac{V^2}{P} = \\frac{100^2}{100} = 100\\,\\Omega$ and rated current $I = \\frac{100}{100} = 1\\,\\text{A}$. On $200\\,\\text{V}$ AC, total impedance $Z = \\frac{200}{1} = 200\\,\\Omega$, so $X_L = \\sqrt{Z^2 - R^2} = \\sqrt{200^2 - 100^2} = 100\\sqrt{3}\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Choke Coil in AC",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-37",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "An ideal step-down transformer steps down a $2200\\,\\text{V}$ AC supply to $220\\,\\text{V}$. If the primary winding has $4000$ turns, the number of turns in the secondary winding is:",
    options: ["$40000$", "$40$", "$200$", "$400$"],
    correctIndex: 3,
    explanation:
      "Using the turns ratio $\\frac{N_s}{N_p} = \\frac{V_s}{V_p}$, we get $N_s = 4000 \\times \\frac{220}{2200} = 400$ turns.",
    difficulty: "Moderate",
    topic: "Transformers",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-38",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "In a series LCR circuit, the RMS voltages across the resistor, inductor, and capacitor are $30\\,\\text{V}$, $60\\,\\text{V}$, and $20\\,\\text{V}$ respectively. The power factor of the circuit is:",
    options: ["$0.6$", "$0.8$", "$0.5$", "$0.75$"],
    correctIndex: 0,
    explanation:
      "Net supply voltage $V = \\sqrt{V_R^2 + (V_L - V_C)^2} = \\sqrt{30^2 + (60 - 20)^2} = 50\\,\\text{V}$. Power factor $\\cos\\phi = \\frac{V_R}{V} = \\frac{30}{50} = 0.6$.",
    difficulty: "Moderate",
    topic: "Power Factor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-39",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "A capacitor $C$ and a $100\\,\\Omega$ resistor are connected in series across an AC supply. If the power factor of the circuit is $\\frac{1}{\\sqrt{2}}$, what is the capacitive reactance $X_C$?",
    options: ["$50\\,\\Omega$", "$100\\sqrt{2}\\,\\Omega$", "$100\\,\\Omega$", "$50\\sqrt{2}\\,\\Omega$"],
    correctIndex: 2,
    explanation:
      "Power factor $\\cos\\phi = \\frac{R}{\\sqrt{R^2 + X_C^2}} = \\frac{1}{\\sqrt{2}} \\implies R^2 + X_C^2 = 2R^2 \\implies X_C = R = 100\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Power Factor in RC Circuit",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-40",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "The primary of an ideal transformer is connected to a $240\\,\\text{V}$ AC mains and draws $0.25\\,\\text{A}$ when a resistive lamp is connected to the secondary at $12\\,\\text{V}$. The current flowing through the lamp is:",
    options: ["$0.0125\\,\\text{A}$", "$5.0\\,\\text{A}$", "$2.5\\,\\text{A}$", "$10.0\\,\\text{A}$"],
    correctIndex: 1,
    explanation:
      "For an ideal transformer, $V_p I_p = V_s I_s \\implies I_s = \\frac{240 \\times 0.25}{12} = 5.0\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Ideal Transformer",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-41",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "A series LCR circuit with $R = 6\\,\\Omega$, $X_L = 12\\,\\Omega$, and $X_C = 4\\,\\Omega$ is connected to a $100\\,\\text{V}$ RMS AC supply. What is the average power dissipated in the circuit?",
    options: ["$1000\\,\\text{W}$", "$800\\,\\text{W}$", "$1667\\,\\text{W}$", "$600\\,\\text{W}$"],
    correctIndex: 3,
    explanation:
      "Impedance $Z = \\sqrt{6^2 + (12 - 4)^2} = 10\\,\\Omega$, so $I_{\\text{rms}} = \\frac{100}{10} = 10\\,\\text{A}$. Power dissipated $P = I_{\\text{rms}}^2 R = 10^2 \\times 6 = 600\\,\\text{W}$.",
    difficulty: "Moderate",
    topic: "Power in Series LCR",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-42",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "A series LCR circuit resonates at $500\\,\\text{Hz}$. If its inductance $L$ is made $4$ times its initial value while keeping $C$ unchanged, the new resonant frequency becomes:",
    options: ["$250\\,\\text{Hz}$", "$125\\,\\text{Hz}$", "$1000\\,\\text{Hz}$", "$2000\\,\\text{Hz}$"],
    correctIndex: 0,
    explanation:
      "Resonant frequency $f_r = \\frac{1}{2\\pi\\sqrt{LC}} \\propto \\frac{1}{\\sqrt{L}}$. Increasing $L$ by a factor of $4$ halves the resonant frequency to $\\frac{500}{2} = 250\\,\\text{Hz}$.",
    difficulty: "Moderate",
    topic: "LCR Series Resonance",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-43",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "When a $100\\,\\text{V}$ DC source is connected across a coil, it draws a steady current of $5\\,\\text{A}$. When a $100\\,\\text{V}$ RMS, $50\\,\\text{Hz}$ AC source is connected across the same coil, the RMS current drops to $4\\,\\text{A}$. What is the inductive reactance $X_L$ of the coil at $50\\,\\text{Hz}$?",
    options: ["$20\\,\\Omega$", "$25\\,\\Omega$", "$15\\,\\Omega$", "$5\\,\\Omega$"],
    correctIndex: 2,
    explanation:
      "With DC, $X_L = 0$, so $R = \\frac{100}{5} = 20\\,\\Omega$. With AC, $Z = \\frac{100}{4} = 25\\,\\Omega$. Hence $X_L = \\sqrt{Z^2 - R^2} = \\sqrt{25^2 - 20^2} = 15\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Coil Impedance in DC vs AC",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-07-44",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "Electric power of $22\\,\\text{kW}$ is transmitted through cables of total resistance $0.5\\,\\Omega$. By what percentage does the resistive line power loss ($I^2 R$) decrease if the transmission voltage is raised from $220\\,\\text{V}$ to $2200\\,\\text{V}$?",
    options: ["$90\\%$", "$99\\%$", "$95\\%$", "$10\\%$"],
    correctIndex: 1,
    explanation:
      "For fixed power $P$, current $I = P/V$, so line loss $I^2 R \\propto \\frac{1}{V^2}$. Raising voltage by a factor of $10$ reduces line loss by a factor of $100$ (to $1\\%$ of the original loss), a $99\\%$ reduction.",
    difficulty: "Tricky",
    topic: "High-Voltage AC Transmission",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-45",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "When an alternating voltage $V(t) = 100\\sin(100t)\\,\\text{V}$ is applied across a two-element series circuit, the resulting current is $I(t) = 10\\sin\\left(100t + \\frac{\\pi}{3}\\right)\\,\\text{A}$. The resistance $R$ and the net reactance of the circuit are:",
    options: [
      "$R = 5\\,\\Omega$, net inductive reactance $5\\sqrt{3}\\,\\Omega$",
      "$R = 5\\sqrt{3}\\,\\Omega$, net capacitive reactance $5\\,\\Omega$",
      "$R = 10\\,\\Omega$, net capacitive reactance $10\\sqrt{3}\\,\\Omega$",
      "$R = 5\\,\\Omega$, net capacitive reactance $5\\sqrt{3}\\,\\Omega$",
    ],
    correctIndex: 3,
    explanation:
      "Current leads voltage by $\\phi = \\frac{\\pi}{3} = 60^\\circ$, so the circuit is net capacitive with impedance $Z = \\frac{100}{10} = 10\\,\\Omega$. Thus $R = Z\\cos 60^\\circ = 5\\,\\Omega$ and $X_C - X_L = Z\\sin 60^\\circ = 5\\sqrt{3}\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Impedance from Waveform",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-46",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "A series LCR circuit with $L = 0.2\\,\\text{H}$ and $C = 5\\,\\mu\\text{F}$ is connected to a variable-frequency $200\\,\\text{V}$ RMS AC source. If the maximum RMS current observed at resonance is $10\\,\\text{A}$, what is the $Q$-factor of the circuit?",
    options: ["$10$", "$20$", "$5$", "$40$"],
    correctIndex: 0,
    explanation:
      "At resonance, $Z = R$, so $R = \\frac{V}{I_{\\max}} = \\frac{200}{10} = 20\\,\\Omega$. Then $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{20}\\sqrt{\\frac{0.2}{5 \\times 10^{-6}}} = \\frac{200}{20} = 10$.",
    difficulty: "Tricky",
    topic: "Quality Factor & Resonance",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-47",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "A series LCR circuit has $R = 200\\,\\Omega$, $L = 0.1\\,\\text{H}$, and $C = 10\\,\\mu\\text{F}$. What is the ratio of the impedance of the circuit at $\\omega = 500\\,\\text{rad/s}$ to its impedance at resonance?",
    options: ["$1.50$", "$1.25$", "$0.80$", "$2.00$"],
    correctIndex: 1,
    explanation:
      "At $\\omega = 500\\,\\text{rad/s}$, $X_L = 500(0.1) = 50\\,\\Omega$ and $X_C = \\frac{1}{500 \\times 10^{-5}} = 200\\,\\Omega$, giving $Z = \\sqrt{200^2 + (50 - 200)^2} = 250\\,\\Omega$. At resonance, $Z_r = R = 200\\,\\Omega$, so $\\frac{Z}{Z_r} = \\frac{250}{200} = 1.25$.",
    difficulty: "Tricky",
    topic: "Off-Resonance Impedance",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-48",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "An alternating current varies with time as $I(t) = 4\\sin(\\omega t) + 3\\cos(\\omega t)\\,\\text{A}$. The RMS value of this current is:",
    options: [
      "$5.0\\,\\text{A}$",
      "$3.5\\,\\text{A}$",
      "$\\frac{7}{\\sqrt{2}}\\,\\text{A}$",
      "$2.5\\sqrt{2}\\,\\text{A}$",
    ],
    correctIndex: 3,
    explanation:
      "Combining orthogonal harmonics gives $I(t) = \\sqrt{4^2 + 3^2}\\sin(\\omega t + \\alpha) = 5\\sin(\\omega t + \\alpha)\\,\\text{A}$. Hence $I_{\\text{rms}} = \\frac{5}{\\sqrt{2}} = 2.5\\sqrt{2}\\,\\text{A}$.",
    difficulty: "Tricky",
    topic: "RMS of Combined Harmonics",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-49",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "An ideal transformer has $100$ primary turns and $500$ secondary turns. Its primary is connected to a $200\\,\\text{V}$ AC source, while a $1000\\,\\Omega$ load resistor is connected across the secondary. What is the effective resistance ($V_p / I_p$) presented to the primary source?",
    options: ["$40\\,\\Omega$", "$200\\,\\Omega$", "$5000\\,\\Omega$", "$25000\\,\\Omega$"],
    correctIndex: 0,
    explanation:
      "Secondary voltage $V_s = 200\\left(\\frac{500}{100}\\right) = 1000\\,\\text{V}$, so $I_s = \\frac{1000}{1000} = 1\\,\\text{A}$. Primary current $I_p = 1\\left(\\frac{500}{100}\\right) = 5\\,\\text{A}$, giving effective resistance $R_{\\text{eff}} = \\frac{200}{5} = 40\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Impedance Matching in Transformer",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-07-50",
    subject: "physics",
    chapterId: "phy-7",
    question:
      "A series RL circuit connected to a fixed AC voltage source has a power factor of $0.6$. When an appropriate capacitor is added in series (without changing the source voltage or frequency), the power factor rises to $1.0$. By what factor does the average power dissipated in the circuit increase?",
    options: ["$\\frac{5}{3}$", "$\\frac{16}{9}$", "$\\frac{25}{9}$", "$\\frac{9}{25}$"],
    correctIndex: 2,
    explanation:
      "Average power $P = \\frac{V^2 R}{Z^2} = \\frac{V^2}{R}\\left(\\frac{R}{Z}\\right)^2 = \\frac{V^2}{R}\\cos^2\\phi$. Since $V$ and $R$ are constant, $\\frac{P_2}{P_1} = \\left(\\frac{1.0}{0.6}\\right)^2 = \\frac{25}{9}$.",
    difficulty: "Tricky",
    topic: "Power Factor Improvement",
    source: "Self-Made GUJCET 2027",
  },

  // =========================================================================
  // Chapter 8: Electromagnetic Waves (phy-8) — 35 Questions (16..50)
  // =========================================================================
  {
    id: "PHY-08-16",
    subject: "physics",
    chapterId: "phy-8",
    question: "Electromagnetic waves are fundamentally produced by:",
    options: [
      "Stationary electric charges",
      "Charges moving with uniform velocity",
      "Accelerating (or oscillating) electric charges",
      "Steady direct currents in a straight wire",
    ],
    correctIndex: 2,
    explanation:
      "Stationary charges create only static electric fields and steady currents create static magnetic fields; an accelerating or oscillating charge radiates electromagnetic waves.",
    difficulty: "Easy",
    topic: "Source of EM Waves",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-17",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "In a plane electromagnetic wave travelling in vacuum, the phase difference between the oscillating electric field vector $\\vec{E}$ and magnetic field vector $\\vec{B}$ is:",
    options: ["$0$", "$\\frac{\\pi}{2}$", "$\\pi$", "$\\frac{\\pi}{4}$"],
    correctIndex: 0,
    explanation:
      "Both $\\vec{E}$ and $\\vec{B}$ attain their maxima and zeroes at the exact same positions and instants, so they oscillate in phase (phase difference $= 0$).",
    difficulty: "Easy",
    topic: "Nature of EM Waves",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-18",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "Which part of the electromagnetic spectrum is strongly absorbed by the ozone layer in Earth's upper atmosphere?",
    options: ["Radio waves", "Microwaves", "Infrared rays", "Ultraviolet rays"],
    correctIndex: 3,
    explanation:
      "The stratospheric ozone layer absorbs harmful solar ultraviolet (UV) radiation, protecting living organisms on Earth.",
    difficulty: "Easy",
    topic: "EM Spectrum Applications",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-19",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "Which electromagnetic waves are often called 'heat waves' because they are readily absorbed by water molecules and raise thermal agitation?",
    options: ["Ultraviolet waves", "Infrared waves", "Gamma rays", "X-rays"],
    correctIndex: 1,
    explanation:
      "Infrared waves match the vibrational frequencies of water and other molecules, producing heating effects when absorbed.",
    difficulty: "Easy",
    topic: "EM Spectrum Applications",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-20",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "In the Ampere-Maxwell law $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_c + \\varepsilon_0\\frac{d\\Phi_E}{dt}\\right)$, the term $\\varepsilon_0\\frac{d\\Phi_E}{dt}$ has the same SI unit as:",
    options: ["Electric current ($\\text{A}$)", "Electric flux ($\\text{V}\\cdot\\text{m}$)", "Magnetic field ($\\text{T}$)", "Electric potential ($\\text{V}$)"],
    correctIndex: 0,
    explanation:
      "The term $\\varepsilon_0\\frac{d\\Phi_E}{dt}$ is the displacement current $I_d$, which adds directly to conduction current $I_c$ and has the SI unit ampere ($\\text{A}$).",
    difficulty: "Easy",
    topic: "Displacement Current",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-21",
    subject: "physics",
    chapterId: "phy-8",
    question: "Which of the following statements about electromagnetic waves in vacuum is INCORRECT?",
    options: [
      "They carry both energy and linear momentum.",
      "They travel at a constant speed $c$ regardless of wavelength.",
      "They are deflected by uniform static electric and magnetic fields.",
      "They exert radiation pressure on absorbing or reflecting surfaces.",
    ],
    correctIndex: 2,
    explanation:
      "Electromagnetic waves are uncharged disturbances in the fields themselves, so they are not deflected by static electric or magnetic fields.",
    difficulty: "Easy",
    topic: "Properties of EM Waves",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-22",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "Which option arranges the following electromagnetic radiations in strictly INCREASING order of frequency?",
    options: [
      "X-rays $<$ Visible light $<$ Microwaves $<$ Radio waves",
      "Radio waves $<$ Visible light $<$ Microwaves $<$ X-rays",
      "Microwaves $<$ Radio waves $<$ Visible light $<$ X-rays",
      "Radio waves $<$ Microwaves $<$ Visible light $<$ X-rays",
    ],
    correctIndex: 3,
    explanation:
      "Frequency increases from long-wavelength radio waves to microwaves, then infrared, visible light, ultraviolet, X-rays, and gamma rays.",
    difficulty: "Easy",
    topic: "EM Spectrum Order",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-23",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "Which electromagnetic radiation is used in water purifiers to kill bacteria and in LASIK eye surgery due to its ability to be focused into very narrow beams?",
    options: ["Infrared rays", "Ultraviolet rays", "Microwaves", "Radio waves"],
    correctIndex: 1,
    explanation:
      "Ultraviolet (UV) radiation has short wavelengths suitable for high-precision LASIK corneal reshaping and germicidal disinfection in water purifiers.",
    difficulty: "Easy",
    topic: "EM Spectrum Applications",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-24",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A plane electromagnetic wave travels in vacuum with a frequency of $30\\,\\text{MHz}$. Its wavelength is: ($c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: ["$10\\,\\text{m}$", "$1.0\\,\\text{m}$", "$100\\,\\text{m}$", "$0.1\\,\\text{m}$"],
    correctIndex: 0,
    explanation:
      "Wavelength $\\lambda = \\frac{c}{\\nu} = \\frac{3 \\times 10^8}{30 \\times 10^6} = 10\\,\\text{m}$.",
    difficulty: "Easy",
    topic: "Speed, Frequency & Wavelength",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-25",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "Which electromagnetic waves are produced when high-energy electrons are suddenly decelerated upon hitting a high-atomic-number metal target?",
    options: ["Gamma rays", "Microwaves", "Ultraviolet rays", "X-rays"],
    correctIndex: 3,
    explanation:
      "Bombarding a heavy metal target with fast electrons produces X-rays (bremsstrahlung and characteristic inner-shell transitions).",
    difficulty: "Easy",
    topic: "Production of EM Waves",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-26",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "In a plane electromagnetic wave propagating through free space, the ratio of the instantaneous electric field magnitude $E$ to the instantaneous magnetic field magnitude $B$ equals:",
    options: ["$\\frac{1}{c}$", "$c$", "$c^2$", "$\\sqrt{\\mu_0 \\varepsilon_0}$"],
    correctIndex: 1,
    explanation:
      "In vacuum, $E = cB$ at every instant and point, so $\\frac{E}{B} = c$.",
    difficulty: "Easy",
    topic: "E/B Ratio",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-27",
    subject: "physics",
    chapterId: "phy-8",
    question: "Household television remote controls and thermal imaging cameras primarily utilize:",
    options: ["Microwaves", "Ultraviolet rays", "Infrared rays", "Radio waves"],
    correctIndex: 2,
    explanation:
      "Infrared LEDs are used in TV remote controls, and thermal cameras detect infrared radiation emitted by warm objects.",
    difficulty: "Easy",
    topic: "EM Spectrum Applications",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-28",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "The magnetic field amplitude of a plane electromagnetic wave in vacuum is $B_0 = 2.0 \\times 10^{-7}\\,\\text{T}$. The RMS value of its electric field is: ($c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: ["$60\\,\\text{V/m}$", "$60\\sqrt{2}\\,\\text{V/m}$", "$30\\,\\text{V/m}$", "$30\\sqrt{2}\\,\\text{V/m}$"],
    correctIndex: 3,
    explanation:
      "Peak electric field $E_0 = c B_0 = (3 \\times 10^8)(2.0 \\times 10^{-7}) = 60\\,\\text{V/m}$. Hence $E_{\\text{rms}} = \\frac{E_0}{\\sqrt{2}} = 30\\sqrt{2}\\,\\text{V/m}$.",
    difficulty: "Moderate",
    topic: "E/B Ratio & RMS Field",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-29",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A plane electromagnetic wave in vacuum has an electric field given by $\\vec{E} = 120\\sin(1.2 \\times 10^7 z - 3.6 \\times 10^{15} t)\\hat{i}\\,\\text{V/m}$. Which expression represents the associated magnetic field $\\vec{B}$?",
    options: [
      "$4 \\times 10^{-7}\\sin(1.2 \\times 10^7 z - 3.6 \\times 10^{15} t)\\hat{j}\\,\\text{T}$",
      "$4 \\times 10^{-7}\\sin(1.2 \\times 10^7 z - 3.6 \\times 10^{15} t)\\hat{k}\\,\\text{T}$",
      "$-4 \\times 10^{-7}\\sin(1.2 \\times 10^7 z - 3.6 \\times 10^{15} t)\\hat{j}\\,\\text{T}$",
      "$3.6 \\times 10^{-6}\\sin(1.2 \\times 10^7 z - 3.6 \\times 10^{15} t)\\hat{j}\\,\\text{T}$",
    ],
    correctIndex: 0,
    explanation:
      "Here $B_0 = \\frac{E_0}{c} = \\frac{120}{3 \\times 10^8} = 4 \\times 10^{-7}\\,\\text{T}$. The wave propagates along $+z$ ($\\hat{k}$). Since $\\vec{E} \\times \\vec{B}$ must point along $+\\hat{k}$ and $\\hat{i} \\times \\hat{j} = \\hat{k}$, $\\vec{B}$ points along $+\\hat{j}$.",
    difficulty: "Moderate",
    topic: "Wave Equation of EM Wave",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-30",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A $25\\,\\text{MHz}$ plane electromagnetic wave travels in free space along the $+x$-direction. At a certain point and instant, $\\vec{E} = 6.3\\hat{j}\\,\\text{V/m}$. What is $\\vec{B}$ at that point and instant?",
    options: [
      "$2.1 \\times 10^{-8}\\hat{j}\\,\\text{T}$",
      "$2.1 \\times 10^{-8}\\hat{k}\\,\\text{T}$",
      "$-2.1 \\times 10^{-8}\\hat{k}\\,\\text{T}$",
      "$1.89 \\times 10^9\\hat{k}\\,\\text{T}$",
    ],
    correctIndex: 1,
    explanation:
      "Magnitude $B = \\frac{E}{c} = \\frac{6.3}{3 \\times 10^8} = 2.1 \\times 10^{-8}\\,\\text{T}$. Because $\\hat{j} \\times \\hat{k} = \\hat{i}$ (direction of propagation $+x$), $\\vec{B} = 2.1 \\times 10^{-8}\\hat{k}\\,\\text{T}$.",
    difficulty: "Moderate",
    topic: "Direction and Magnitude of B",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-31",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A parallel plate capacitor of capacitance $10\\,\\mu\\text{F}$ is connected to an AC source of RMS voltage $200\\,\\text{V}$ and angular frequency $500\\,\\text{rad/s}$. What is the RMS displacement current between its plates?",
    options: ["$0.5\\,\\text{A}$", "$2.0\\,\\text{A}$", "$1.0\\,\\text{A}$", "$0\\,\\text{A}$"],
    correctIndex: 2,
    explanation:
      "By continuity of current, the RMS displacement current inside the capacitor equals the RMS conduction current in the leads: $I_{d,\\text{rms}} = \\omega C V_{\\text{rms}} = (500)(10 \\times 10^{-6})(200) = 1.0\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "AC Displacement Current",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-32",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "In a plane electromagnetic wave in vacuum, the RMS electric field is $100\\,\\text{V/m}$. What is the total average energy density of the wave? ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{C}^2\\text{N}^{-1}\\text{m}^{-2}$)",
    options: [
      "$4.425 \\times 10^{-8}\\,\\text{J/m}^3$",
      "$1.77 \\times 10^{-7}\\,\\text{J/m}^3$",
      "$8.85 \\times 10^{-10}\\,\\text{J/m}^3$",
      "$8.85 \\times 10^{-8}\\,\\text{J/m}^3$",
    ],
    correctIndex: 3,
    explanation:
      "Because electric and magnetic energy densities contribute equally, total average energy density is $u = 2u_E = \\varepsilon_0 E_{\\text{rms}}^2 = (8.85 \\times 10^{-12})(100)^2 = 8.85 \\times 10^{-8}\\,\\text{J/m}^3$.",
    difficulty: "Moderate",
    topic: "Energy Density of EM Waves",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-33",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A parallel beam of electromagnetic radiation of intensity $1.5 \\times 10^3\\,\\text{W/m}^2$ falls normally on a flat completely absorbing surface of area $2.0\\,\\text{m}^2$. The radiation pressure exerted on the surface is: ($c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: ["$5.0\\,\\mu\\text{Pa}$", "$10.0\\,\\mu\\text{Pa}$", "$2.5\\,\\mu\\text{Pa}$", "$15.0\\,\\mu\\text{Pa}$"],
    correctIndex: 0,
    explanation:
      "For normal incidence on a completely absorbing surface, radiation pressure $P_r = \\frac{I}{c} = \\frac{1.5 \\times 10^3}{3 \\times 10^8} = 5.0 \\times 10^{-6}\\,\\text{Pa} = 5.0\\,\\mu\\text{Pa}$.",
    difficulty: "Moderate",
    topic: "Radiation Pressure",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-34",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "An electromagnetic wave of frequency $3 \\times 10^{10}\\,\\text{Hz}$ travels from vacuum into a non-magnetic glass slab of refractive index $1.5$. What is its wavelength inside the glass?",
    options: ["$1.50\\,\\text{cm}$", "$0.67\\,\\text{cm}$", "$1.00\\,\\text{cm}$", "$0.50\\,\\text{cm}$"],
    correctIndex: 1,
    explanation:
      "In vacuum, $\\lambda_0 = \\frac{c}{\\nu} = \\frac{3 \\times 10^8}{3 \\times 10^{10}} = 1.0\\,\\text{cm}$. Inside the medium of index $n = 1.5$, frequency is unchanged while speed becomes $c/n$, so $\\lambda = \\frac{\\lambda_0}{n} = \\frac{1.0}{1.5} \\approx 0.67\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "EM Wave in Medium",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-35",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A parallel plate air capacitor has plate area $0.02\\,\\text{m}^2$ and plate separation $2\\,\\text{mm}$. If the potential difference across it rises uniformly at $\\frac{dV}{dt} = 10^6\\,\\text{V/s}$, the displacement current between the plates is: ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{SI}$)",
    options: ["$8.85\\,\\mu\\text{A}$", "$44.25\\,\\mu\\text{A}$", "$177\\,\\mu\\text{A}$", "$88.5\\,\\mu\\text{A}$"],
    correctIndex: 3,
    explanation:
      "Capacitance $C = \\frac{\\varepsilon_0 A}{d} = \\frac{(8.85 \\times 10^{-12})(0.02)}{2 \\times 10^{-3}} = 8.85 \\times 10^{-11}\\,\\text{F}$. Thus $I_d = C\\frac{dV}{dt} = (8.85 \\times 10^{-11})(10^6) = 88.5\\,\\mu\\text{A}$.",
    difficulty: "Moderate",
    topic: "Displacement Current",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-36",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A plane electromagnetic wave travelling in free space has an average intensity of $53.1\\,\\text{W/m}^2$. What is the amplitude $E_0$ of its electric field? ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{SI}$, $c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: ["$200\\,\\text{V/m}$", "$100\\,\\text{V/m}$", "$400\\,\\text{V/m}$", "$141.4\\,\\text{V/m}$"],
    correctIndex: 0,
    explanation:
      "Intensity $I = \\frac{1}{2}\\varepsilon_0 c E_0^2 \\implies E_0 = \\sqrt{\\frac{2I}{\\varepsilon_0 c}} = \\sqrt{\\frac{2 \\times 53.1}{8.85 \\times 10^{-12} \\times 3 \\times 10^8}} = \\sqrt{40000} = 200\\,\\text{V/m}$.",
    difficulty: "Moderate",
    topic: "Intensity and Amplitude",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-37",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "An AM radio station broadcasts at a frequency of $1000\\,\\text{kHz}$. The wavelength of the broadcast waves and their spectral band are respectively:",
    options: [
      "$30\\,\\text{m}$, Microwaves",
      "$300\\,\\text{m}$, Microwaves",
      "$300\\,\\text{m}$, Radio waves",
      "$3000\\,\\text{m}$, Radio waves",
    ],
    correctIndex: 2,
    explanation:
      "Wavelength $\\lambda = \\frac{3 \\times 10^8}{1000 \\times 10^3} = 300\\,\\text{m}$, which lies in the radio wave region of the electromagnetic spectrum.",
    difficulty: "Moderate",
    topic: "EM Spectrum",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-38",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A charged particle oscillates about its equilibrium position at a frequency of $10^9\\,\\text{Hz}$. The frequency and wavelength (in vacuum) of the electromagnetic waves radiated by it are:",
    options: [
      "$10^9\\,\\text{Hz}$ and $3.0\\,\\text{m}$",
      "$10^9\\,\\text{Hz}$ and $0.3\\,\\text{m}$",
      "$3 \\times 10^8\\,\\text{Hz}$ and $0.3\\,\\text{m}$",
      "$10^9\\,\\text{Hz}$ and $0.03\\,\\text{m}$",
    ],
    correctIndex: 1,
    explanation:
      "The frequency of the emitted EM wave equals the oscillation frequency of the source ($10^9\\,\\text{Hz}$), and $\\lambda = \\frac{c}{\\nu} = \\frac{3 \\times 10^8}{10^9} = 0.3\\,\\text{m}$.",
    difficulty: "Moderate",
    topic: "Production of EM Waves",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-08-39",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "In a plane electromagnetic wave propagating in vacuum, what fraction of the total average energy density is stored in the electric field?",
    options: ["$1.0$", "$0.25$", "$0.75$", "$0.5$"],
    correctIndex: 3,
    explanation:
      "Since average electric energy density equals average magnetic energy density ($u_E = u_B$), the electric field carries exactly half ($0.5$) of the total energy density.",
    difficulty: "Moderate",
    topic: "Energy Density",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-40",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A laser pulse delivering $15\\,\\text{J}$ of energy in $0.5\\,\\text{ms}$ is completely absorbed at normal incidence by a stationary target. The average radiation force exerted on the target during the pulse is: ($c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: ["$0.1\\,\\text{mN}$", "$0.2\\,\\text{mN}$", "$0.05\\,\\text{mN}$", "$1.0\\,\\text{mN}$"],
    correctIndex: 0,
    explanation:
      "Momentum transferred $p = \\frac{U}{c} = \\frac{15}{3 \\times 10^8} = 5 \\times 10^{-8}\\,\\text{kg}\\cdot\\text{m/s}$. Average force $F = \\frac{p}{\\Delta t} = \\frac{5 \\times 10^{-8}}{0.5 \\times 10^{-3}} = 10^{-4}\\,\\text{N} = 0.1\\,\\text{mN}$.",
    difficulty: "Moderate",
    topic: "Radiation Momentum and Force",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-41",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "An electromagnetic wave propagates through a medium having relative permittivity $\\varepsilon_r = 2.25$ and relative permeability $\\mu_r = 4$. The speed of the wave in this medium is:",
    options: [
      "$1.5 \\times 10^8\\,\\text{m/s}$",
      "$1.0 \\times 10^8\\,\\text{m/s}$",
      "$2.0 \\times 10^8\\,\\text{m/s}$",
      "$0.75 \\times 10^8\\,\\text{m/s}$",
    ],
    correctIndex: 1,
    explanation:
      "Wave speed in the medium is $v = \\frac{c}{\\sqrt{\\mu_r \\varepsilon_r}} = \\frac{3 \\times 10^8}{\\sqrt{4 \\times 2.25}} = \\frac{3 \\times 10^8}{3} = 1.0 \\times 10^8\\,\\text{m/s}$.",
    difficulty: "Moderate",
    topic: "EM Wave Speed in Medium",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-42",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "The magnetic field of a plane electromagnetic wave in vacuum is given by $B_x = 0$, $B_y = 3 \\times 10^{-8}\\cos(kz + \\omega t)\\,\\text{T}$, $B_z = 0$. Along which direction does the wave propagate, and along which axis does its electric field oscillate?",
    options: [
      "Propagates along $+z$-axis; $\\vec{E}$ oscillates along $x$-axis",
      "Propagates along $-z$-axis; $\\vec{E}$ oscillates along $y$-axis",
      "Propagates along $-z$-axis; $\\vec{E}$ oscillates along $x$-axis",
      "Propagates along $-y$-axis; $\\vec{E}$ oscillates along $z$-axis",
    ],
    correctIndex: 2,
    explanation:
      "The phase argument $(kz + \\omega t)$ indicates propagation along the $-z$-axis ($-\\hat{k}$). Since $\\vec{B}$ oscillates along $y$ ($\\hat{j}$) and $\\vec{E} \\times \\vec{B}$ is along $-\\hat{k}$, $\\vec{E}$ must oscillate along the $x$-axis.",
    difficulty: "Moderate",
    topic: "Wave Propagation & Polarization",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-43",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A plane electromagnetic wave propagates inside a non-magnetic dielectric medium ($\\mu_r = 1$) of refractive index $n = 2$. If the electric field amplitude inside the medium is $E_0 = 60\\,\\text{V/m}$, what is the magnetic field amplitude $B_0$ inside the medium?",
    options: [
      "$2.0 \\times 10^{-7}\\,\\text{T}$",
      "$1.0 \\times 10^{-7}\\,\\text{T}$",
      "$3.0 \\times 10^{-7}\\,\\text{T}$",
      "$4.0 \\times 10^{-7}\\,\\text{T}$",
    ],
    correctIndex: 3,
    explanation:
      "Inside a medium where the wave travels at speed $v = \\frac{c}{n} = \\frac{3 \\times 10^8}{2} = 1.5 \\times 10^8\\,\\text{m/s}$, Faraday's law gives $\\frac{E_0}{B_0} = v$, so $B_0 = \\frac{60}{1.5 \\times 10^8} = 4.0 \\times 10^{-7}\\,\\text{T}$.",
    difficulty: "Tricky",
    topic: "EM Wave in Dielectric Medium",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-44",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A parallel plate capacitor with circular plates of radius $R = 10\\,\\text{cm}$ is being charged by a steady current $I = 2.0\\,\\text{A}$. What is the magnitude of the induced magnetic field in the mid-plane between the plates at a radial distance $r = 20\\,\\text{cm}$ from the central axis? ($\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$)",
    options: ["$2.0\\,\\mu\\text{T}$", "$1.0\\,\\mu\\text{T}$", "$4.0\\,\\mu\\text{T}$", "$0.5\\,\\mu\\text{T}$"],
    correctIndex: 0,
    explanation:
      "Since $r = 20\\,\\text{cm} > R = 10\\,\\text{cm}$, the circular Amperian loop encloses the entire displacement current $I_d = I = 2.0\\,\\text{A}$. Thus $B = \\frac{\\mu_0 I}{2\\pi r} = \\frac{(4\\pi \\times 10^{-7})(2.0)}{2\\pi(0.20)} = 2.0 \\times 10^{-6}\\,\\text{T} = 2.0\\,\\mu\\text{T}$.",
    difficulty: "Tricky",
    topic: "Magnetic Field of Displacement Current",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-45",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A parallel plate air capacitor with circular plates of radius $R$ and separation $d$ is connected to an AC source of fixed peak voltage $V_0$ and angular frequency $\\omega$, producing a peak displacement current $I_{d0}$. If the plate radius is doubled to $2R$ and the separation is halved to $d/2$, the new peak displacement current becomes:",
    options: ["$4 I_{d0}$", "$8 I_{d0}$", "$2 I_{d0}$", "$16 I_{d0}$"],
    correctIndex: 1,
    explanation:
      "Plate area $A = \\pi R^2$ increases $4$ times and $d$ halves, so capacitance $C = \\frac{\\varepsilon_0 A}{d}$ increases by a factor of $4 \\times 2 = 8$. Since $I_{d0} = \\omega C V_0$, the peak displacement current becomes $8 I_{d0}$.",
    difficulty: "Tricky",
    topic: "Displacement Current Scaling",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-46",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "An isotropic point source radiates electromagnetic waves with an average power of $1.2\\pi\\,\\text{W}$. What is the radiation pressure on a small perfectly reflecting mirror placed normal to the waves at a distance of $2\\,\\text{m}$ from the source? ($c = 3 \\times 10^8\\,\\text{m/s}$)",
    options: [
      "$2.5 \\times 10^{-10}\\,\\text{Pa}$",
      "$1.0 \\times 10^{-9}\\,\\text{Pa}$",
      "$5.0 \\times 10^{-10}\\,\\text{Pa}$",
      "$2.0 \\times 10^{-9}\\,\\text{Pa}$",
    ],
    correctIndex: 2,
    explanation:
      "Intensity at $r = 2\\,\\text{m}$ is $I = \\frac{P}{4\\pi r^2} = \\frac{1.2\\pi}{4\\pi(4)} = 0.075\\,\\text{W/m}^2$. For a perfect reflector, $P_r = \\frac{2I}{c} = \\frac{2 \\times 0.075}{3 \\times 10^8} = 5.0 \\times 10^{-10}\\,\\text{Pa}$.",
    difficulty: "Tricky",
    topic: "Radiation Pressure from Point Source",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-47",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A parallel plate capacitor with circular plates of radius $R$ carries a spatially uniform displacement current density inside the air gap. Let $B_1$ be the induced magnetic field magnitude at radial distance $r = R/3$ and $B_2$ be the induced magnetic field magnitude at $r = 3R$. What is the ratio $B_1 : B_2$?",
    options: ["$1 : 9$", "$9 : 1$", "$1 : 3$", "$1 : 1$"],
    correctIndex: 3,
    explanation:
      "Inside ($r < R$), $B_1 = \\frac{\\mu_0 I_d (R/3)}{2\\pi R^2} = \\frac{\\mu_0 I_d}{6\\pi R}$. Outside ($r > R$), $B_2 = \\frac{\\mu_0 I_d}{2\\pi (3R)} = \\frac{\\mu_0 I_d}{6\\pi R}$. Hence $B_1 : B_2 = 1 : 1$.",
    difficulty: "Tricky",
    topic: "Magnetic Field Profile in Capacitor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-48",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A parallel beam of electromagnetic radiation having uniform average energy density $u$ is incident on a completely absorbing black solid sphere of radius $R$. What is the net radiation force exerted on the sphere?",
    options: ["$\\pi R^2 u$", "$4\\pi R^2 u$", "$2\\pi R^2 u$", "$\\frac{4}{3}\\pi R^2 u$"],
    correctIndex: 0,
    explanation:
      "The sphere intercepts energy across its projected cross-sectional area $\\pi R^2$ at power $P = I(\\pi R^2) = (uc)(\\pi R^2)$. For complete absorption, radiation force $F = \\frac{P}{c} = \\pi R^2 u$.",
    difficulty: "Tricky",
    topic: "Radiation Force on Sphere",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-49",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "An AC voltage $V(t) = 100\\sin(200t)\\,\\text{V}$ is applied across a parallel plate air capacitor of plate area $0.1\\,\\text{m}^2$ and separation $8.85\\,\\text{mm}$. The peak displacement current between the plates is: ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{SI}$)",
    options: ["$1.0\\,\\mu\\text{A}$", "$2.0\\,\\mu\\text{A}$", "$0.5\\,\\mu\\text{A}$", "$4.0\\,\\mu\\text{A}$"],
    correctIndex: 1,
    explanation:
      "Capacitance $C = \\frac{\\varepsilon_0 A}{d} = \\frac{(8.85 \\times 10^{-12})(0.1)}{8.85 \\times 10^{-3}} = 10^{-10}\\,\\text{F}$. Peak displacement current $I_{d0} = C\\omega V_0 = (10^{-10})(200)(100) = 2 \\times 10^{-6}\\,\\text{A} = 2.0\\,\\mu\\text{A}$.",
    difficulty: "Tricky",
    topic: "AC Displacement Current",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-08-50",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "For a plane electromagnetic wave propagating in free space with electric field amplitude $E_0$, what is the ratio of the maximum instantaneous total energy density to the time-averaged total energy density?",
    options: ["$1 : 1$", "$4 : 1$", "$2 : 1$", "$1 : 2$"],
    correctIndex: 2,
    explanation:
      "Instantaneous total energy density is $u(t) = \\varepsilon_0 E^2 = \\varepsilon_0 E_0^2 \\cos^2(kx - \\omega t)$, whose peak is $\\varepsilon_0 E_0^2$. Since the time average of $\\cos^2$ is $\\frac{1}{2}$, the time-averaged energy density is $\\frac{1}{2}\\varepsilon_0 E_0^2$, giving a ratio of $2 : 1$.",
    difficulty: "Tricky",
    topic: "Instantaneous vs Average Energy Density",
    source: "Self-Made GUJCET 2027",
  },
];
