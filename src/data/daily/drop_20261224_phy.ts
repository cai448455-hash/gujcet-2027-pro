import { Question } from '../../types/exam';

export const DROP_20261224_PHY: Question[] = [
  {
    "id": "D20261224-PHY-1-01",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "Two point charges exert an electrostatic force of $16\\text{ N}$ in air. If one charge is made $2$ times and the separation is increased to $3$ times the original distance, the new force is:",
    "options": [
      "$10.67\\text{ N}$",
      "$288\\text{ N}$",
      "$2.67\\text{ N}$",
      "$3.56\\text{ N}$"
    ],
    "correctIndex": 3,
    "explanation": "By Coulomb's law, $F \\propto \\frac{q_1 q_2}{r^2}$, so $F' = F_0 \\cdot \\frac{2}{3^2} = 3.56\\text{ N}$.",
    "difficulty": "Easy",
    "topic": "Coulomb's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-1-02",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "At distance $r$ on the axial line of a short electric dipole, the electric field magnitude is $54\\text{ N/C}$. What is the electric field magnitude at distance $1r$ on its equatorial line?",
    "options": [
      "$27\\text{ N/C}$",
      "$108\\text{ N/C}$",
      "$13.5\\text{ N/C}$",
      "$54\\text{ N/C}$"
    ],
    "correctIndex": 0,
    "explanation": "For a short dipole, $E_{\\text{eq}}(r) = \\frac{E_{\\text{ax}}(r)}{2}$ and $E \\propto \\frac{1}{r^3}$, giving $E_{\\text{eq}}(1r) = \\frac{54}{2 \\cdot 1^3} = 27\\text{ N/C}$.",
    "difficulty": "Moderate",
    "topic": "Electric Field & Dipole",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-PHY-2-01",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A $6\\,\\mu\\text{F}$ capacitor charged to $20\\text{ V}$ is disconnected and connected in parallel to an uncharged $8\\,\\mu\\text{F}$ capacitor. The electrostatic energy lost as heat is:",
    "options": [
      "$1371.42\\,\\mu\\text{J}$",
      "$685.71\\,\\mu\\text{J}$",
      "$1200\\,\\mu\\text{J}$",
      "$342.86\\,\\mu\\text{J}$"
    ],
    "correctIndex": 1,
    "explanation": "Energy loss $\\Delta U = \\frac{1}{2} \\frac{C_1 C_2}{C_1 + C_2}(V_1 - 0)^2 = \\frac{1}{2} \\cdot \\frac{6\\times 8}{14} \\cdot 20^2 = 685.71\\,\\mu\\text{J}$.",
    "difficulty": "Moderate",
    "topic": "Dielectrics & Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-3-01",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A uniform metallic wire of resistance $10\\,\\Omega$ is stretched uniformly at constant volume until its length becomes $4$ times its initial length. Its new resistance is:",
    "options": [
      "$160\\,\\Omega$",
      "$40\\,\\Omega$",
      "$2.5\\,\\Omega$",
      "$80\\,\\Omega$"
    ],
    "correctIndex": 0,
    "explanation": "At constant volume, $R \\propto L^2$, so $R' = n^2 R = 4^2 \\times 10 = 160\\,\\Omega$.",
    "difficulty": "Easy",
    "topic": "Drift Velocity & Ohm Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-3-02",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A cell of EMF $10\\text{ V}$ and internal resistance $2\\,\\Omega$ delivers current through an external $4\\,\\Omega$ resistor. What is the terminal potential difference across the cell?",
    "options": [
      "$6.67\\text{ V}$",
      "$3.33\\text{ V}$",
      "$5\\text{ V}$",
      "$10\\text{ V}$"
    ],
    "correctIndex": 0,
    "explanation": "Current $I = \\frac{E}{R + r} = \\frac{10}{6}\\text{ A}$, so terminal voltage $V = I R = 6.67\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Cells EMF & Internal Resistance",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-PHY-4-01",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A galvanometer of coil resistance $100\\,\\Omega$ is to be converted into an ammeter whose current range is $11$ times its full-scale deflection current $I_g$. The required parallel shunt resistance is:",
    "options": [
      "$1000\\,\\Omega$",
      "$9.09\\,\\Omega$",
      "$8.33\\,\\Omega$",
      "$10\\,\\Omega$"
    ],
    "correctIndex": 3,
    "explanation": "For range $I = n I_g$, $S = \\frac{G}{n - 1} = \\frac{100}{10} = 10\\,\\Omega$.",
    "difficulty": "Moderate",
    "topic": "Galvanometer Conversion",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-5-01",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A paramagnetic salt follows Curie's law with magnetic susceptibility $1.2 \\times 10^{-4}$ at $200\\text{ K}$. Its susceptibility at $50\\text{ K}$ will be:",
    "options": [
      "$1.2 \\times 10^{-4}$",
      "$19.2 \\times 10^{-4}$",
      "$0.3 \\times 10^{-4}$",
      "$4.8 \\times 10^{-4}$"
    ],
    "correctIndex": 3,
    "explanation": "By Curie's law, $\\chi \\propto \\frac{1}{T}$, so $\\chi_2 = \\chi_1 \\frac{T_1}{T_2} = 1.2 \\times 10^{-4} \\times 4 = 4.8 \\times 10^{-4}$.",
    "difficulty": "Easy",
    "topic": "Magnetic Intensity & Susceptibility",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-6-01",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "A straight conductor of length $1.5\\text{ m}$ moves perpendicular to a uniform magnetic field of $0.8\\text{ T}$ at a steady speed of $6\\text{ m/s}$ perpendicular to its length. The induced motional EMF across its ends is:",
    "options": [
      "$3.6\\text{ V}$",
      "$7.2\\text{ V}$",
      "$14.4\\text{ V}$",
      "$3.2\\text{ V}$"
    ],
    "correctIndex": 1,
    "explanation": "Motional EMF $e = B l v = 0.8 \\times 1.5 \\times 6 = 7.2\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Motional EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-7-01",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "In a series $LCR$ AC circuit, $R = 12\\,\\Omega$ and $|X_L - X_C| = 15\\,\\Omega$. What is the power factor of the circuit?",
    "options": [
      "$0.31$",
      "$0.78$",
      "$1.00$",
      "$0.62$"
    ],
    "correctIndex": 3,
    "explanation": "Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2} = 19.21\\,\\Omega$, so power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{12}{19.21} \\approx 0.62$.",
    "difficulty": "Moderate",
    "topic": "Power Factor & RMS",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-8-01",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "The electric field amplitude of a plane electromagnetic wave travelling in vacuum is $E_0 = 240\\text{ V/m}$. Taking $c = 3 \\times 10^8\\text{ m/s}$, the corresponding magnetic field amplitude $B_0$ is:",
    "options": [
      "$80 \\times 10^{-6}\\text{ T}$",
      "$240 \\times 10^{-8}\\text{ T}$",
      "$80 \\times 10^{-10}\\text{ T}$",
      "$80 \\times 10^{-8}\\text{ T}$"
    ],
    "correctIndex": 3,
    "explanation": "In vacuum, $B_0 = \\frac{E_0}{c} = \\frac{240}{3 \\times 10^8} = 80 \\times 10^{-8}\\text{ T}$.",
    "difficulty": "Easy",
    "topic": "E/B Ratio & Energy Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-10-01",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "In Young's double-slit experiment using monochromatic light of wavelength $500\\text{ nm}$, the slit separation is $1\\text{ mm}$ and the screen is placed $1.5\\text{ m}$ away. The fringe width is:",
    "options": [
      "$0\\text{ mm}$",
      "$0\\text{ mm}$ (2)",
      "$0\\text{ mm}$ (1)",
      "$0\\text{ mm}$ (3)"
    ],
    "correctIndex": 0,
    "explanation": "Fringe width $\\beta = \\frac{\\lambda D}{d} = \\frac{500\\times 10^{-9} \\times 1.5}{1\\times 10^{-3}} = 0\\text{ mm}$.",
    "difficulty": "Easy",
    "topic": "Young's Double Slit",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-11-01",
    "subject": "physics",
    "chapterId": "phy-11",
    "question": "Photons of energy $6.2\\text{ eV}$ fall on a metal surface whose work function is $1.8\\text{ eV}$. What stopping potential is needed to halt the most energetic photoelectrons?",
    "options": [
      "$6.2\\text{ V}$",
      "$8\\text{ V}$",
      "$2.2\\text{ V}$",
      "$4.4\\text{ V}$"
    ],
    "correctIndex": 3,
    "explanation": "By Einstein's photoelectric equation, $eV_0 = h\\nu - \\phi_0 = 6.2 - 1.8 = 4.4\\text{ eV}$, so $V_0 = 4.4\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Photoelectric Effect",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-14-01",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A pure semiconductor has intrinsic carrier concentration $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$. After pentavalent doping, the electron concentration becomes $n_e = 9 \\times 10^{22}\\text{ m}^{-3}$. What is the new hole concentration $n_h$?",
    "options": [
      "$6 \\times 10^{10}\\text{ m}^{-3}$",
      "$0.25 \\times 10^{10}\\text{ m}^{-3}$",
      "$0.17 \\times 10^{10}\\text{ m}^{-3}$",
      "$1.5 \\times 10^{16}\\text{ m}^{-3}$"
    ],
    "correctIndex": 1,
    "explanation": "By mass-action law, $n_e n_h = n_i^2 \\implies n_h = \\frac{(1.5 \\times 10^{16})^2}{9 \\times 10^{22}} = 0.25 \\times 10^{10}\\text{ m}^{-3}$.",
    "difficulty": "Moderate",
    "topic": "Intrinsic & Extrinsic Semiconductors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-1-03",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "An electric dipole of moment $4 \\times 10^{-9}\\text{ C}\\cdot\\text{m}$ is aligned at $30^\\circ$ to a uniform electric field of $4 \\times 10^{5}\\text{ N/C}$. Calculate the magnitude of torque acting on the dipole.",
    "options": [
      "$16 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$8 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$8 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$ (1)",
      "$4 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$"
    ],
    "correctIndex": 1,
    "explanation": "Torque $\\tau = pE\\sin\\theta = (4 \\times 10^{-9})(4 \\times 10^{5})\\sin 30^\\circ = 8 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$.",
    "difficulty": "Easy",
    "topic": "Dipole in Uniform Field",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-1-04",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "An infinitely long straight wire carries uniform linear charge density $2\\text{ }\\mu\\text{C/m}$. What is the electric field at a perpendicular distance of $3\\text{ cm}$?",
    "options": [
      "$2.4 \\times 10^{6}\\text{ N/C}$",
      "$0.6 \\times 10^{6}\\text{ N/C}$",
      "$1.2 \\times 10^{6}\\text{ N/C}$",
      "$1.2 \\times 10^{5}\\text{ N/C}$"
    ],
    "correctIndex": 2,
    "explanation": "$E = \\frac{2k\\lambda}{r} = \\frac{2 \\times 9 \\times 10^9 \\times 2 \\times 10^{-6}}{0.03} = 1.2 \\times 10^{6}\\text{ N/C}$.",
    "difficulty": "Moderate",
    "topic": "Gauss's Law Line Charge",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-PHY-2-02",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "$8$ identical spherical liquid drops each charged to a potential of $15\\text{ V}$ coalesce to form a single large spherical drop. The electric potential of the resulting large drop is:",
    "options": [
      "$120\\text{ V}$",
      "$30\\text{ V}$",
      "$240\\text{ V}$",
      "$60\\text{ V}$"
    ],
    "correctIndex": 3,
    "explanation": "Big drop potential scales as $V' = n^{2/3}V = (8)^{2/3}(15) = 4 \\times 15 = 60\\text{ V}$.",
    "difficulty": "Moderate",
    "topic": "Electrostatic Potential of Drops",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-2-03",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A parallel plate capacitor is charged to store energy $30\\text{ }\\mu\\text{J}$. The battery is disconnected and then a dielectric slab of constant $K = 2$ is completely filled between the plates. The final electrostatic energy stored is:",
    "options": [
      "$60\\text{ }\\mu\\text{J}$",
      "$15\\text{ }\\mu\\text{J}$",
      "$30\\text{ }\\mu\\text{J}$",
      "$120\\text{ }\\mu\\text{J}$"
    ],
    "correctIndex": 1,
    "explanation": "Charge remains constant, so $U' = \\frac{Q^2}{2KC} = \\frac{U_0}{K} = \\frac{30}{2} = 15\\text{ }\\mu\\text{J}$.",
    "difficulty": "Tricky",
    "topic": "Dielectrics & Capacitor Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-3-03",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "Free electrons in a copper wire of diameter $d$ have drift speed $2.4\\text{ mm/s}$ for current $I$. In another copper wire of diameter $2d$ carrying current $3I$, the drift speed is:",
    "options": [
      "$0.8\\text{ mm/s}$",
      "$3.6\\text{ mm/s}$",
      "$1.8\\text{ mm/s}$",
      "$14.4\\text{ mm/s}$"
    ],
    "correctIndex": 2,
    "explanation": "Since $v_d = \\frac{I}{neA} \\propto \\frac{I}{d^2}$, $v_d' = 2.4 \\times \\frac{3}{2^2} = 1.8\\text{ mm/s}$.",
    "difficulty": "Moderate",
    "topic": "Drift Velocity & Current Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-3-04",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "In a balanced Wheatstone bridge network, adjacent arms have resistances $P = 4\\text{ }\\Omega$, $Q = 12\\text{ }\\Omega$, and $R = 15\\text{ }\\Omega$. For zero galvanometer deflection, the fourth resistance $S$ must be:",
    "options": [
      "$45\\text{ }\\Omega$",
      "$5\\text{ }\\Omega$",
      "$1\\text{ }\\Omega$",
      "$90\\text{ }\\Omega$"
    ],
    "correctIndex": 0,
    "explanation": "At null deflection, $\\frac{P}{Q} = \\frac{R}{S} \\implies S = \\frac{Q \\cdot R}{P} = \\frac{12 \\times 15}{4} = 45\\text{ }\\Omega$.",
    "difficulty": "Easy",
    "topic": "Wheatstone Bridge",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-3-05",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "Two electric bulbs rated $40\\text{ W}, 220\\text{ V}$ and $80\\text{ W}, 220\\text{ V}$ are connected in series across a $220\\text{ V}$ supply. Total power consumed by the combination is:",
    "options": [
      "$26.7\\text{ W}$",
      "$60\\text{ W}$",
      "$120\\text{ W}$",
      "$40\\text{ W}$"
    ],
    "correctIndex": 0,
    "explanation": "In series across rated voltage, $P_{\\text{eq}} = \\frac{P_1 P_2}{P_1 + P_2} = \\frac{40 \\times 80}{120} = 26.7\\text{ W}$.",
    "difficulty": "Moderate",
    "topic": "Electrical Power & Circuits",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-3-06",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A platinum coil has resistance $40\\text{ }\\Omega$ at $0^\\circ\\text{C}$ and temperature coefficient of resistance $\\alpha = 0.004\\text{ }^\\circ\\text{C}^{-1}$. Its resistance at $200^\\circ\\text{C}$ is:",
    "options": [
      "$104\\text{ }\\Omega$",
      "$72\\text{ }\\Omega$",
      "$40.8\\text{ }\\Omega$",
      "$22.2\\text{ }\\Omega$"
    ],
    "correctIndex": 1,
    "explanation": "$R_T = R_0(1 + \\alpha\\Delta T) = 40(1 + 0.004 \\times 200) = 72\\text{ }\\Omega$.",
    "difficulty": "Easy",
    "topic": "Temperature Dependence of Resistivity",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-PHY-4-02",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "Two long parallel straight wires separated by $10\\text{ cm}$ carry currents $10\\text{ A}$ and $10\\text{ A}$ in the same direction. The attractive magnetic force per unit length between them is:",
    "options": [
      "$0.0002\\text{ N/m}$",
      "$0.0004\\text{ N/m}$",
      "$0.0001\\text{ N/m}$",
      "$0.000002\\text{ N/m}$"
    ],
    "correctIndex": 0,
    "explanation": "Force per unit length is $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{2 \\times 10^{-7} \\times 10 \\times 10}{0.1} = 0.0002\\text{ N/m}$.",
    "difficulty": "Moderate",
    "topic": "Force Between Parallel Conductors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-4-03",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A flat circular coil of $50$ turns and radius $20\\text{ cm}$ carries a steady current of $2\\text{ A}$. The magnetic field at its centre is:",
    "options": [
      "$10\\pi \\times 10^{-5}\\text{ T}$",
      "$20\\pi \\times 10^{-5}\\text{ T}$",
      "$10 \\times 10^{-5}\\text{ T}$",
      "$5\\pi \\times 10^{-5}\\text{ T}$"
    ],
    "correctIndex": 0,
    "explanation": "$B = \\frac{\\mu_0 N I}{2R} = \\frac{4\\pi \\times 10^{-7} \\times 50 \\times 2}{2 \\times 20 \\times 10^{-2}} = 10\\pi \\times 10^{-5}\\text{ T}$.",
    "difficulty": "Easy",
    "topic": "Biot-Savart Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-4-04",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A proton moving perpendicular to a magnetic field $B$ describes a circle of radius $5\\text{ cm}$. If its kinetic energy is increased $16$ times and the magnetic field is made $2$ times, the new orbital radius is:",
    "options": [
      "$10\\text{ cm}$",
      "$2.5\\text{ cm}$",
      "$40\\text{ cm}$",
      "$80\\text{ cm}$"
    ],
    "correctIndex": 0,
    "explanation": "Since $r = \\frac{\\sqrt{2mK}}{qB} \\propto \\frac{\\sqrt{K}}{B}$, $r' = 5 \\times \\frac{\\sqrt{16}}{2} = 10\\text{ cm}$.",
    "difficulty": "Moderate",
    "topic": "Lorentz Force & Circular Motion",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-4-05",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A long straight solenoid has $25$ turns per centimetre and carries a current of $3\\text{ A}$. What is the magnetic field magnitude well inside the solenoid?",
    "options": [
      "$1.5\\pi\\text{ mT}$",
      "$6\\pi\\text{ mT}$",
      "$3\\pi\\text{ mT}$",
      "$3\\text{ mT}$"
    ],
    "correctIndex": 2,
    "explanation": "With $n = 2500\\text{ turns/m}$, $B = \\mu_0 n I = 4\\pi \\times 10^{-7} \\times 2500 \\times 3 = 3\\pi \\times 10^{-3}\\text{ T} = 3\\pi\\text{ mT}$.",
    "difficulty": "Easy",
    "topic": "Ampere's Circuital Law",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-PHY-5-02",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A bar magnet of magnetic dipole moment $2\\text{ A}\\cdot\\text{m}^2$ is oriented at $90^\\circ$ to a uniform magnetic field of $0.4\\text{ T}$. The magnitude of magnetic torque on it (in $\\text{N}\\cdot\\text{m}$ or $\\text{J}$) is:",
    "options": [
      "$1.6\\text{ J}$",
      "$0.4\\text{ J}$",
      "$5\\text{ J}$",
      "$0.8\\text{ J}$"
    ],
    "correctIndex": 3,
    "explanation": "$\\tau = MB\\sin\\theta = 2 \\times 0.4 \\times \\sin 90^\\circ = 0.8\\text{ N}\\cdot\\text{m}$.",
    "difficulty": "Easy",
    "topic": "Bar Magnet in Uniform Field",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-6-02",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "Magnetic flux linked with a closed coil of resistance $2\\text{ }\\Omega$ varies with time as $\\Phi = 3t^2 + 6t + 10\\text{ Wb}$. What is the magnitude of induced current at $t = 4\\text{ s}$?",
    "options": [
      "$41\\text{ A}$",
      "$12\\text{ A}$",
      "$30\\text{ A}$",
      "$15\\text{ A}$"
    ],
    "correctIndex": 3,
    "explanation": "Induced EMF $|\\varepsilon| = \\frac{d\\Phi}{dt} = 6t + 6 = 30\\text{ V}$ at $t = 4\\text{ s}$. Thus $I = \\frac{\\varepsilon}{R} = \\frac{30}{2} = 15\\text{ A}$.",
    "difficulty": "Moderate",
    "topic": "Faraday's Law of Induction",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-6-03",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "A solenoid coil of self-inductance $2\\text{ H}$ carries a steady current of $3\\text{ A}$. How much magnetic energy is stored in the inductor?",
    "options": [
      "$9\\text{ J}$",
      "$18\\text{ J}$",
      "$3\\text{ J}$",
      "$6\\text{ J}$"
    ],
    "correctIndex": 0,
    "explanation": "Magnetic energy stored is $U = \\frac{1}{2}LI^2 = \\frac{1}{2}(2)(3)^2 = 9\\text{ J}$.",
    "difficulty": "Easy",
    "topic": "Self & Mutual Inductance",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-7-02",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "An ideal transformer has $400$ turns in its primary coil and $2000$ turns in its secondary coil. If an AC RMS voltage of $200\\text{ V}$ is applied to the primary, the secondary RMS voltage is:",
    "options": [
      "$1000\\text{ V}$",
      "$200\\text{ V}$",
      "$2000\\text{ V}$",
      "$40\\text{ V}$"
    ],
    "correctIndex": 0,
    "explanation": "For an ideal transformer, $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} \\implies V_s = 200 \\times \\frac{2000}{400} = 1000\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Transformers",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-7-03",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "A series $LCR$ circuit has $L = 4\\text{ H}$, $C = 32\\text{ }\\mu\\text{F}$, and $R = 20\\text{ }\\Omega$. What is its quality factor ($Q$-factor) at resonance?",
    "options": [
      "$1.77$",
      "$17.7$",
      "$8.8$",
      "$35.4$"
    ],
    "correctIndex": 1,
    "explanation": "$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{20}\\sqrt{\\frac{4}{32 \\times 10^{-6}}} = 17.7$.",
    "difficulty": "Moderate",
    "topic": "Series LCR Resonance & Q-Factor",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-PHY-8-02",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "A parallel plate capacitor of capacitance $5\\text{ }\\mu\\text{F}$ is charged so that the potential across its plates rises uniformly at $50\\text{ V/s}$. The displacement current between the plates is:",
    "options": [
      "$0.5\\text{ mA}$",
      "$2.5\\text{ mA}$",
      "$0.25\\text{ mA}$",
      "$0.125\\text{ mA}$"
    ],
    "correctIndex": 2,
    "explanation": "Displacement current equals conduction current: $I_d = C\\frac{dV}{dt} = (5 \\times 10^{-6})(50) = 0.25\\text{ mA}$.",
    "difficulty": "Moderate",
    "topic": "Displacement Current",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-9-01",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "A thin glass convex lens ($n_g = 1.5$) has focal length $15\\text{ cm}$ in air. When immersed completely in a transparent liquid of refractive index $1.25$, its new focal length becomes:",
    "options": [
      "$60\\text{ cm}$",
      "$30\\text{ cm}$",
      "$37.5\\text{ cm}$",
      "$6\\text{ cm}$"
    ],
    "correctIndex": 2,
    "explanation": "By Lens Maker's formula, $\\frac{f_l}{f_a} = \\frac{n_g - 1}{(n_g/n_l) - 1} = \\frac{0.5}{1.2 - 1} = 2.5 \\implies f_l = 37.5\\text{ cm}$.",
    "difficulty": "Moderate",
    "topic": "Lens Maker's Formula",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-9-02",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "A thin glass prism of refracting angle $8^\\circ$ is made of material of refractive index $1.65$. What is the angle of minimum deviation produced by this prism?",
    "options": [
      "$2.6^\\circ$",
      "$10.4^\\circ$",
      "$5.2^\\circ$",
      "$13.2^\\circ$"
    ],
    "correctIndex": 2,
    "explanation": "For a small-angled prism, $\\delta_m = (n - 1)A = (1.65 - 1)(8^\\circ) = 5.2^\\circ$.",
    "difficulty": "Easy",
    "topic": "Prism Minimum Deviation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-10-02",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "Two coherent light waves in Young's double slit experiment have intensity ratio $16 : 1$. What is the ratio of maximum to minimum intensity $I_{\\max} : I_{\\min}$ in the interference pattern?",
    "options": [
      "9 : 25",
      "17 : 15",
      "25 : 9",
      "5 : 3"
    ],
    "correctIndex": 2,
    "explanation": "$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1/I_2} + 1}{\\sqrt{I_1/I_2} - 1}\\right)^2 = \\left(\\frac{4 + 1}{4 - 1}\\right)^2 = 25 : 9$.",
    "difficulty": "Moderate",
    "topic": "Interference Intensity Ratio",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-10-03",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "Light of wavelength $650\\text{ nm}$ falls normally on a single slit of width $0.5\\text{ mm}$. Find the linear width of the central diffraction maximum on a screen $1\\text{ m}$ away.",
    "options": [
      "$26\\text{ mm}$",
      "$5.2\\text{ mm}$",
      "$1.3\\text{ mm}$",
      "$2.6\\text{ mm}$"
    ],
    "correctIndex": 3,
    "explanation": "Linear width of central maximum is $W = \\frac{2\\lambda D}{a} = \\frac{2 \\times 650 \\times 10^{-9} \\times 1}{0.5 \\times 10^{-3}} = 2.6\\text{ mm}$.",
    "difficulty": "Moderate",
    "topic": "Single-Slit Diffraction",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-13-01",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "The mass defect of a nucleus of mass number $A = 20$ is $0.1\\text{ u}$. Taking $1\\text{ u} \\equiv 931.5\\text{ MeV}/c^2$, what is the total binding energy of this nucleus?",
    "options": [
      "$186.3\\text{ MeV}$",
      "$93.15\\text{ MeV}$",
      "$4.66\\text{ MeV}$",
      "$100\\text{ MeV}$"
    ],
    "correctIndex": 1,
    "explanation": "Total binding energy $BE = \\Delta m \\times 931.5 = 0.1 \\times 931.5 = 93.15\\text{ MeV}$.",
    "difficulty": "Easy",
    "topic": "Mass Defect & Binding Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-13-02",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "Two stable nuclei have mass numbers $A_1 = 16$ and $A_2 = 56$. The ratio of their nuclear mass densities $\\rho_1 : \\rho_2$ is:",
    "options": [
      "$1 : 1$",
      "$16 : 56$",
      "$56 : 16$",
      "$2.5 : 3.8$"
    ],
    "correctIndex": 0,
    "explanation": "Nuclear radius $R = R_0 A^{1/3}$ makes nuclear volume proportional to $A$, so nuclear density $\\rho = \\frac{M}{V}$ is constant and independent of mass number $A$ ($1 : 1$).",
    "difficulty": "Easy",
    "topic": "Nuclear Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-14-02",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A silicon diode (knee voltage $0.7\\text{ V}$) is connected in forward bias in series with a $500\\text{ }\\Omega$ resistor and a $4.7\\text{ V}$ DC battery. Calculate the circuit current:",
    "options": [
      "$16\\text{ mA}$",
      "$4\\text{ mA}$",
      "$9\\text{ mA}$",
      "$8\\text{ mA}$"
    ],
    "correctIndex": 3,
    "explanation": "Current $I = \\frac{V - V_\\gamma}{R} = \\frac{4.7 - 0.7}{500} = 8\\text{ mA}$.",
    "difficulty": "Moderate",
    "topic": "p-n Junction Forward Bias",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-PHY-1-05",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "Two point charges exert an electrostatic force of $64\\text{ N}$ in air. If one charge is made $3$ times and the separation is increased to $2$ times the original distance, the new force is:",
    "options": [
      "$48\\text{ N}$",
      "$10.67\\text{ N}$",
      "$96\\text{ N}$",
      "$768\\text{ N}$"
    ],
    "correctIndex": 0,
    "explanation": "By Coulomb's law, $F \\propto \\frac{q_1 q_2}{r^2}$, so $F' = F_0 \\cdot \\frac{3}{2^2} = 48\\text{ N}$.",
    "difficulty": "Easy",
    "topic": "Coulomb's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-1-06",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "At distance $r$ on the axial line of a short electric dipole, the electric field magnitude is $128\\text{ N/C}$. What is the electric field magnitude at distance $2r$ on its equatorial line?",
    "options": [
      "$256\\text{ N/C}$",
      "$8\\text{ N/C}$",
      "$8\\text{ N/C}$ (1)",
      "$16\\text{ N/C}$"
    ],
    "correctIndex": 1,
    "explanation": "For a short dipole, $E_{\\text{eq}}(r) = \\frac{E_{\\text{ax}}(r)}{2}$ and $E \\propto \\frac{1}{r^3}$, giving $E_{\\text{eq}}(2r) = \\frac{128}{2 \\cdot 2^3} = 8\\text{ N/C}$.",
    "difficulty": "Moderate",
    "topic": "Electric Field & Dipole",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-PHY-2-04",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A $6\\,\\mu\\text{F}$ capacitor charged to $50\\text{ V}$ is disconnected and connected in parallel to an uncharged $4\\,\\mu\\text{F}$ capacitor. The electrostatic energy lost as heat is:",
    "options": [
      "$7500\\,\\mu\\text{J}$",
      "$6000\\,\\mu\\text{J}$",
      "$1500\\,\\mu\\text{J}$",
      "$3000\\,\\mu\\text{J}$"
    ],
    "correctIndex": 3,
    "explanation": "Energy loss $\\Delta U = \\frac{1}{2} \\frac{C_1 C_2}{C_1 + C_2}(V_1 - 0)^2 = \\frac{1}{2} \\cdot \\frac{6\\times 4}{10} \\cdot 50^2 = 3000\\,\\mu\\text{J}$.",
    "difficulty": "Moderate",
    "topic": "Dielectrics & Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-3-07",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A uniform metallic wire of resistance $12\\,\\Omega$ is stretched uniformly at constant volume until its length becomes $2$ times its initial length. Its new resistance is:",
    "options": [
      "$6\\,\\Omega$",
      "$24\\,\\Omega$",
      "$48\\,\\Omega$",
      "$36\\,\\Omega$"
    ],
    "correctIndex": 2,
    "explanation": "At constant volume, $R \\propto L^2$, so $R' = n^2 R = 2^2 \\times 12 = 48\\,\\Omega$.",
    "difficulty": "Easy",
    "topic": "Drift Velocity & Ohm Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-3-08",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A cell of EMF $6\\text{ V}$ and internal resistance $3\\,\\Omega$ delivers current through an external $11\\,\\Omega$ resistor. What is the terminal potential difference across the cell?",
    "options": [
      "$3.88\\text{ V}$",
      "$4.71\\text{ V}$",
      "$1.29\\text{ V}$",
      "$6\\text{ V}$"
    ],
    "correctIndex": 1,
    "explanation": "Current $I = \\frac{E}{R + r} = \\frac{6}{14}\\text{ A}$, so terminal voltage $V = I R = 4.71\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Cells EMF & Internal Resistance",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-PHY-5-03",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A paramagnetic salt follows Curie's law with magnetic susceptibility $3 \\times 10^{-4}$ at $300\\text{ K}$. Its susceptibility at $150\\text{ K}$ will be:",
    "options": [
      "$3 \\times 10^{-4}$",
      "$12 \\times 10^{-4}$",
      "$6 \\times 10^{-4}$",
      "$1.5 \\times 10^{-4}$"
    ],
    "correctIndex": 2,
    "explanation": "By Curie's law, $\\chi \\propto \\frac{1}{T}$, so $\\chi_2 = \\chi_1 \\frac{T_1}{T_2} = 3 \\times 10^{-4} \\times 2 = 6 \\times 10^{-4}$.",
    "difficulty": "Easy",
    "topic": "Magnetic Intensity & Susceptibility",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-PHY-6-04",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "A straight conductor of length $0.5\\text{ m}$ moves perpendicular to a uniform magnetic field of $0.5\\text{ T}$ at a steady speed of $8\\text{ m/s}$ perpendicular to its length. The induced motional EMF across its ends is:",
    "options": [
      "$8\\text{ V}$",
      "$2\\text{ V}$",
      "$4\\text{ V}$",
      "$1\\text{ V}$"
    ],
    "correctIndex": 1,
    "explanation": "Motional EMF $e = B l v = 0.5 \\times 0.5 \\times 8 = 2\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Motional EMF",
    "source": "GUJCET PYQ Pattern"
  }
];
