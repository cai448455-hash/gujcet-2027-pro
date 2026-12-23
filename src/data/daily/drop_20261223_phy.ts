import { Question } from '../../types/exam';

export const DROP_20261223_PHY: Question[] = [
  {
    "id": "D20261223-PHY-14-01",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A silicon diode (knee voltage $0.7\\text{ V}$) is connected in forward bias in series with a $500\\text{ }\\Omega$ resistor and a $3.7\\text{ V}$ DC battery. Calculate the circuit current:",
    "options": [
      "$12\\text{ mA}$",
      "$7\\text{ mA}$",
      "$6\\text{ mA}$",
      "$3\\text{ mA}$"
    ],
    "correctIndex": 2,
    "explanation": "Current $I = \\frac{V - V_\\gamma}{R} = \\frac{3.7 - 0.7}{500} = 6\\text{ mA}$.",
    "difficulty": "Moderate",
    "topic": "p-n Junction Forward Bias",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-PHY-1-01",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "Two point charges exert an electrostatic force of $72\\text{ N}$ in air. If one charge is made $2$ times and the separation is increased to $2$ times the original distance, the new force is:",
    "options": [
      "$18\\text{ N}$",
      "$72\\text{ N}$",
      "$576\\text{ N}$",
      "$36\\text{ N}$"
    ],
    "correctIndex": 3,
    "explanation": "By Coulomb's law, $F \\propto \\frac{q_1 q_2}{r^2}$, so $F' = F_0 \\cdot \\frac{2}{2^2} = 36\\text{ N}$.",
    "difficulty": "Easy",
    "topic": "Coulomb's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-1-02",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "At distance $r$ on the axial line of a short electric dipole, the electric field magnitude is $96\\text{ N/C}$. What is the electric field magnitude at distance $1r$ on its equatorial line?",
    "options": [
      "$192\\text{ N/C}$",
      "$48\\text{ N/C}$",
      "$96\\text{ N/C}$",
      "$24\\text{ N/C}$"
    ],
    "correctIndex": 1,
    "explanation": "For a short dipole, $E_{\\text{eq}}(r) = \\frac{E_{\\text{ax}}(r)}{2}$ and $E \\propto \\frac{1}{r^3}$, giving $E_{\\text{eq}}(1r) = \\frac{96}{2 \\cdot 1^3} = 48\\text{ N/C}$.",
    "difficulty": "Moderate",
    "topic": "Electric Field & Dipole",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-PHY-2-01",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A $3\\,\\mu\\text{F}$ capacitor charged to $10\\text{ V}$ is disconnected and connected in parallel to an uncharged $2\\,\\mu\\text{F}$ capacitor. The electrostatic energy lost as heat is:",
    "options": [
      "$30\\,\\mu\\text{J}$",
      "$150\\,\\mu\\text{J}$",
      "$60\\,\\mu\\text{J}$",
      "$120\\,\\mu\\text{J}$"
    ],
    "correctIndex": 2,
    "explanation": "Energy loss $\\Delta U = \\frac{1}{2} \\frac{C_1 C_2}{C_1 + C_2}(V_1 - 0)^2 = \\frac{1}{2} \\cdot \\frac{3\\times 2}{5} \\cdot 10^2 = 60\\,\\mu\\text{J}$.",
    "difficulty": "Moderate",
    "topic": "Dielectrics & Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-3-01",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A uniform metallic wire of resistance $12\\,\\Omega$ is stretched uniformly at constant volume until its length becomes $4$ times its initial length. Its new resistance is:",
    "options": [
      "$3\\,\\Omega$",
      "$192\\,\\Omega$",
      "$96\\,\\Omega$",
      "$48\\,\\Omega$"
    ],
    "correctIndex": 1,
    "explanation": "At constant volume, $R \\propto L^2$, so $R' = n^2 R = 4^2 \\times 12 = 192\\,\\Omega$.",
    "difficulty": "Easy",
    "topic": "Drift Velocity & Ohm Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-3-02",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A cell of EMF $10\\text{ V}$ and internal resistance $2\\,\\Omega$ delivers current through an external $11\\,\\Omega$ resistor. What is the terminal potential difference across the cell?",
    "options": [
      "$1.54\\text{ V}$",
      "$8.46\\text{ V}$",
      "$10\\text{ V}$",
      "$7.33\\text{ V}$"
    ],
    "correctIndex": 1,
    "explanation": "Current $I = \\frac{E}{R + r} = \\frac{10}{13}\\text{ A}$, so terminal voltage $V = I R = 8.46\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Cells EMF & Internal Resistance",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-PHY-5-01",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A paramagnetic salt follows Curie's law with magnetic susceptibility $3 \\times 10^{-4}$ at $300\\text{ K}$. Its susceptibility at $100\\text{ K}$ will be:",
    "options": [
      "$9 \\times 10^{-4}$",
      "$27 \\times 10^{-4}$",
      "$3 \\times 10^{-4}$",
      "$1 \\times 10^{-4}$"
    ],
    "correctIndex": 0,
    "explanation": "By Curie's law, $\\chi \\propto \\frac{1}{T}$, so $\\chi_2 = \\chi_1 \\frac{T_1}{T_2} = 3 \\times 10^{-4} \\times 3 = 9 \\times 10^{-4}$.",
    "difficulty": "Easy",
    "topic": "Magnetic Intensity & Susceptibility",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-6-01",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "A straight conductor of length $1\\text{ m}$ moves perpendicular to a uniform magnetic field of $0.5\\text{ T}$ at a steady speed of $6\\text{ m/s}$ perpendicular to its length. The induced motional EMF across its ends is:",
    "options": [
      "$6.5\\text{ V}$",
      "$6\\text{ V}$",
      "$3\\text{ V}$",
      "$1.5\\text{ V}$"
    ],
    "correctIndex": 2,
    "explanation": "Motional EMF $e = B l v = 0.5 \\times 1 \\times 6 = 3\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Motional EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-7-01",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "In a series $LCR$ AC circuit, $R = 30\\,\\Omega$ and $|X_L - X_C| = 10\\,\\Omega$. What is the power factor of the circuit?",
    "options": [
      "$0.47$",
      "$0.95$",
      "$0.32$",
      "$1.00$"
    ],
    "correctIndex": 1,
    "explanation": "Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2} = 31.62\\,\\Omega$, so power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{30}{31.62} \\approx 0.95$.",
    "difficulty": "Moderate",
    "topic": "Power Factor & RMS",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-8-01",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "The electric field amplitude of a plane electromagnetic wave travelling in vacuum is $E_0 = 180\\text{ V/m}$. Taking $c = 3 \\times 10^8\\text{ m/s}$, the corresponding magnetic field amplitude $B_0$ is:",
    "options": [
      "$60 \\times 10^{-10}\\text{ T}$",
      "$180 \\times 10^{-8}\\text{ T}$",
      "$60 \\times 10^{-6}\\text{ T}$",
      "$60 \\times 10^{-8}\\text{ T}$"
    ],
    "correctIndex": 3,
    "explanation": "In vacuum, $B_0 = \\frac{E_0}{c} = \\frac{180}{3 \\times 10^8} = 60 \\times 10^{-8}\\text{ T}$.",
    "difficulty": "Easy",
    "topic": "E/B Ratio & Energy Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-9-01",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "Two thin coaxial lenses of focal lengths $+15\\text{ cm}$ and $+60\\text{ cm}$ are placed in contact. What is the equivalent focal length of the combination?",
    "options": [
      "$75\\text{ cm}$",
      "$\\frac{1}{12}\\text{ cm}$",
      "$12\\text{ cm}$",
      "$-12\\text{ cm}$"
    ],
    "correctIndex": 2,
    "explanation": "Using $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{15} + \\frac{1}{60}$, we obtain $F = 12\\text{ cm}$.",
    "difficulty": "Easy",
    "topic": "Lens Maker Formula",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-10-01",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "In Young's double-slit experiment using monochromatic light of wavelength $500\\text{ nm}$, the slit separation is $1\\text{ mm}$ and the screen is placed $1\\text{ m}$ away. The fringe width is:",
    "options": [
      "$0\\text{ mm}$ (3)",
      "$0\\text{ mm}$ (1)",
      "$0\\text{ mm}$ (2)",
      "$0\\text{ mm}$"
    ],
    "correctIndex": 3,
    "explanation": "Fringe width $\\beta = \\frac{\\lambda D}{d} = \\frac{500\\times 10^{-9} \\times 1}{1\\times 10^{-3}} = 0\\text{ mm}$.",
    "difficulty": "Easy",
    "topic": "Young's Double Slit",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-11-01",
    "subject": "physics",
    "chapterId": "phy-11",
    "question": "Photons of energy $5.6\\text{ eV}$ fall on a metal surface whose work function is $1.8\\text{ eV}$. What stopping potential is needed to halt the most energetic photoelectrons?",
    "options": [
      "$5.6\\text{ V}$",
      "$1.9\\text{ V}$",
      "$3.8\\text{ V}$",
      "$7.4\\text{ V}$"
    ],
    "correctIndex": 2,
    "explanation": "By Einstein's photoelectric equation, $eV_0 = h\\nu - \\phi_0 = 5.6 - 1.8 = 3.8\\text{ eV}$, so $V_0 = 3.8\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Photoelectric Effect",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-12-01",
    "subject": "physics",
    "chapterId": "phy-12",
    "question": "If the first Bohr orbit radius of hydrogen is $0.53\\text{ \\AA}$, what is the radius of the $n = 3$ stationary orbit?",
    "options": [
      "$0.059\\text{ \\AA}$",
      "$8.48\\text{ \\AA}$",
      "$1.59\\text{ \\AA}$",
      "$4.77\\text{ \\AA}$"
    ],
    "correctIndex": 3,
    "explanation": "In Bohr's model, $r_n = n^2 r_1 = 3^2 \\times 0.53 = 4.77\\text{ \\AA}$.",
    "difficulty": "Easy",
    "topic": "Bohr Model & Radius",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-13-01",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "Two stable nuclei have mass numbers $A_1 = 8$ and $A_2 = 27$. What is the ratio of their nuclear radii $R_1 / R_2$?",
    "options": [
      "$\\frac{8}{27}$",
      "$\\frac{3}{2}$",
      "$\\frac{4}{9}$",
      "$\\frac{2}{3}$"
    ],
    "correctIndex": 3,
    "explanation": "Nuclear radius $R = R_0 A^{1/3}$, so $\\frac{R_1}{R_2} = \\left(\\frac{8}{27}\\right)^{1/3} = \\frac{2}{3}$.",
    "difficulty": "Easy",
    "topic": "Nuclear Radius & Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-14-02",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A pure semiconductor has intrinsic carrier concentration $n_i = 2 \\times 10^{16}\\text{ m}^{-3}$. After pentavalent doping, the electron concentration becomes $n_e = 6 \\times 10^{22}\\text{ m}^{-3}$. What is the new hole concentration $n_h$?",
    "options": [
      "$0.67 \\times 10^{10}\\text{ m}^{-3}$",
      "$3 \\times 10^{10}\\text{ m}^{-3}$",
      "$2 \\times 10^{16}\\text{ m}^{-3}$",
      "$0.33 \\times 10^{10}\\text{ m}^{-3}$"
    ],
    "correctIndex": 0,
    "explanation": "By mass-action law, $n_e n_h = n_i^2 \\implies n_h = \\frac{(2 \\times 10^{16})^2}{6 \\times 10^{22}} = 0.67 \\times 10^{10}\\text{ m}^{-3}$.",
    "difficulty": "Moderate",
    "topic": "Intrinsic & Extrinsic Semiconductors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-1-03",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "A point charge of $35.4\\text{ }\\mu\\text{C}$ is placed at the centre of a cube of edge length $20\\text{ cm}$. What is the electric flux through the entire closed cube? (Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2/\\text{N}\\cdot\\text{m}^2$)",
    "options": [
      "$0.67 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$8 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$1.33 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$4 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$"
    ],
    "correctIndex": 3,
    "explanation": "By Gauss's law, total flux is $\\Phi = q/\\varepsilon_0 = 4 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$. Total closed-surface flux is independent of side length.",
    "difficulty": "Easy",
    "topic": "Gauss's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-1-04",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "An electric dipole of moment $3 \\times 10^{-9}\\text{ C}\\cdot\\text{m}$ is aligned at $30^\\circ$ to a uniform electric field of $3 \\times 10^{5}\\text{ N/C}$. Calculate the magnitude of torque acting on the dipole.",
    "options": [
      "$6 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$9 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$4.5 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$2.25 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$"
    ],
    "correctIndex": 2,
    "explanation": "Torque $\\tau = pE\\sin\\theta = (3 \\times 10^{-9})(3 \\times 10^{5})\\sin 30^\\circ = 4.5 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$.",
    "difficulty": "Easy",
    "topic": "Dipole in Uniform Field",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-1-05",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "An infinitely long straight wire carries uniform linear charge density $8\\text{ }\\mu\\text{C/m}$. What is the electric field at a perpendicular distance of $3\\text{ cm}$?",
    "options": [
      "$9.6 \\times 10^{6}\\text{ N/C}$",
      "$4.8 \\times 10^{6}\\text{ N/C}$",
      "$4.8 \\times 10^{5}\\text{ N/C}$",
      "$2.4 \\times 10^{6}\\text{ N/C}$"
    ],
    "correctIndex": 1,
    "explanation": "$E = \\frac{2k\\lambda}{r} = \\frac{2 \\times 9 \\times 10^9 \\times 8 \\times 10^{-6}}{0.03} = 4.8 \\times 10^{6}\\text{ N/C}$.",
    "difficulty": "Moderate",
    "topic": "Gauss's Law Line Charge",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-PHY-2-02",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "$8$ identical spherical liquid drops each charged to a potential of $5\\text{ V}$ coalesce to form a single large spherical drop. The electric potential of the resulting large drop is:",
    "options": [
      "$40\\text{ V}$",
      "$10\\text{ V}$",
      "$80\\text{ V}$",
      "$20\\text{ V}$"
    ],
    "correctIndex": 3,
    "explanation": "Big drop potential scales as $V' = n^{2/3}V = (8)^{2/3}(5) = 4 \\times 5 = 20\\text{ V}$.",
    "difficulty": "Moderate",
    "topic": "Electrostatic Potential of Drops",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-2-03",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A parallel plate capacitor is charged to store energy $12\\text{ }\\mu\\text{J}$. The battery stays connected and a dielectric slab of constant $K = 4$ is completely filled between the plates. The final electrostatic energy stored is:",
    "options": [
      "$3\\text{ }\\mu\\text{J}$",
      "$48\\text{ }\\mu\\text{J}$",
      "$12\\text{ }\\mu\\text{J}$",
      "$192\\text{ }\\mu\\text{J}$"
    ],
    "correctIndex": 1,
    "explanation": "Voltage stays constant, so $U' = \\frac{1}{2}(KC)V^2 = KU_0 = 4 \\times 12 = 48\\text{ }\\mu\\text{J}$.",
    "difficulty": "Tricky",
    "topic": "Dielectrics & Capacitor Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-2-04",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "How much work is required to rotate an electric dipole of dipole moment $2 \\times 10^{-8}\\text{ C}\\cdot\\text{m}$ from stable equilibrium ($\\theta = 0^\\circ$) to $\\theta = 90^\\circ$ inside a uniform field of $4 \\times 10^5\\text{ N/C}$?",
    "options": [
      "$8 \\times 10^{-3}\\text{ J}$",
      "$16 \\times 10^{-3}\\text{ J}$",
      "$4 \\times 10^{-3}\\text{ J}$",
      "$0\\text{ J}$"
    ],
    "correctIndex": 0,
    "explanation": "$W = pE(1 - \\cos\\theta) = (2 \\times 10^{-8})(4 \\times 10^5)(1 - \\cos 90^\\circ) = 8 \\times 10^{-3}\\text{ J}$.",
    "difficulty": "Moderate",
    "topic": "Dipole Potential Energy",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-PHY-3-03",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "Free electrons in a copper wire of diameter $d$ have drift speed $1.2\\text{ mm/s}$ for current $I$. In another copper wire of diameter $2d$ carrying current $4I$, the drift speed is:",
    "options": [
      "$9.6\\text{ mm/s}$",
      "$2.4\\text{ mm/s}$",
      "$0.3\\text{ mm/s}$",
      "$1.2\\text{ mm/s}$"
    ],
    "correctIndex": 3,
    "explanation": "Since $v_d = \\frac{I}{neA} \\propto \\frac{I}{d^2}$, $v_d' = 1.2 \\times \\frac{4}{2^2} = 1.2\\text{ mm/s}$.",
    "difficulty": "Moderate",
    "topic": "Drift Velocity & Current Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-3-04",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "In a balanced Wheatstone bridge network, adjacent arms have resistances $P = 6\\text{ }\\Omega$, $Q = 8\\text{ }\\Omega$, and $R = 5\\text{ }\\Omega$. For zero galvanometer deflection, the fourth resistance $S$ must be:",
    "options": [
      "$9\\text{ }\\Omega$",
      "$13.333333333333334\\text{ }\\Omega$",
      "$6.666666666666667\\text{ }\\Omega$",
      "$3.75\\text{ }\\Omega$"
    ],
    "correctIndex": 2,
    "explanation": "At null deflection, $\\frac{P}{Q} = \\frac{R}{S} \\implies S = \\frac{Q \\cdot R}{P} = \\frac{8 \\times 5}{6} = 6.666666666666667\\text{ }\\Omega$.",
    "difficulty": "Easy",
    "topic": "Wheatstone Bridge",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-3-05",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "Two electric bulbs rated $60\\text{ W}, 220\\text{ V}$ and $120\\text{ W}, 220\\text{ V}$ are connected in series across a $220\\text{ V}$ supply. Total power consumed by the combination is:",
    "options": [
      "$180\\text{ W}$",
      "$90\\text{ W}$",
      "$60\\text{ W}$",
      "$40\\text{ W}$"
    ],
    "correctIndex": 3,
    "explanation": "In series across rated voltage, $P_{\\text{eq}} = \\frac{P_1 P_2}{P_1 + P_2} = \\frac{60 \\times 120}{180} = 40\\text{ W}$.",
    "difficulty": "Moderate",
    "topic": "Electrical Power & Circuits",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-3-06",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A platinum coil has resistance $10\\text{ }\\Omega$ at $0^\\circ\\text{C}$ and temperature coefficient of resistance $\\alpha = 0.004\\text{ }^\\circ\\text{C}^{-1}$. Its resistance at $100^\\circ\\text{C}$ is:",
    "options": [
      "$14\\text{ }\\Omega$",
      "$18\\text{ }\\Omega$",
      "$7.1\\text{ }\\Omega$",
      "$10.4\\text{ }\\Omega$"
    ],
    "correctIndex": 0,
    "explanation": "$R_T = R_0(1 + \\alpha\\Delta T) = 10(1 + 0.004 \\times 100) = 14\\text{ }\\Omega$.",
    "difficulty": "Easy",
    "topic": "Temperature Dependence of Resistivity",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-PHY-4-01",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "Two long parallel straight wires separated by $4\\text{ cm}$ carry currents $8\\text{ A}$ and $15\\text{ A}$ in the same direction. The attractive magnetic force per unit length between them is:",
    "options": [
      "$0.0003\\text{ N/m}$",
      "$0.0006\\text{ N/m}$",
      "$0.0012\\text{ N/m}$",
      "$0.000006\\text{ N/m}$"
    ],
    "correctIndex": 1,
    "explanation": "Force per unit length is $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{2 \\times 10^{-7} \\times 8 \\times 15}{0.04} = 0.0006\\text{ N/m}$.",
    "difficulty": "Moderate",
    "topic": "Force Between Parallel Conductors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-4-02",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A flat circular coil of $100$ turns and radius $20\\text{ cm}$ carries a steady current of $4\\text{ A}$. The magnetic field at its centre is:",
    "options": [
      "$40 \\times 10^{-5}\\text{ T}$",
      "$20\\pi \\times 10^{-5}\\text{ T}$",
      "$80\\pi \\times 10^{-5}\\text{ T}$",
      "$40\\pi \\times 10^{-5}\\text{ T}$"
    ],
    "correctIndex": 3,
    "explanation": "$B = \\frac{\\mu_0 N I}{2R} = \\frac{4\\pi \\times 10^{-7} \\times 100 \\times 4}{2 \\times 20 \\times 10^{-2}} = 40\\pi \\times 10^{-5}\\text{ T}$.",
    "difficulty": "Easy",
    "topic": "Biot-Savart Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-4-03",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A proton moving perpendicular to a magnetic field $B$ describes a circle of radius $5\\text{ cm}$. If its kinetic energy is increased $9$ times and the magnetic field is made $3$ times, the new orbital radius is:",
    "options": [
      "$45\\text{ cm}$",
      "$1.7\\text{ cm}$",
      "$5\\text{ cm}$",
      "$15\\text{ cm}$"
    ],
    "correctIndex": 2,
    "explanation": "Since $r = \\frac{\\sqrt{2mK}}{qB} \\propto \\frac{\\sqrt{K}}{B}$, $r' = 5 \\times \\frac{\\sqrt{9}}{3} = 5\\text{ cm}$.",
    "difficulty": "Moderate",
    "topic": "Lorentz Force & Circular Motion",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-4-04",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A long straight solenoid has $20$ turns per centimetre and carries a current of $2\\text{ A}$. What is the magnetic field magnitude well inside the solenoid?",
    "options": [
      "$3.2\\pi\\text{ mT}$",
      "$0.8\\pi\\text{ mT}$",
      "$1.6\\pi\\text{ mT}$",
      "$1.6\\text{ mT}$"
    ],
    "correctIndex": 2,
    "explanation": "With $n = 2000\\text{ turns/m}$, $B = \\mu_0 n I = 4\\pi \\times 10^{-7} \\times 2000 \\times 2 = 1.6\\pi \\times 10^{-3}\\text{ T} = 1.6\\pi\\text{ mT}$.",
    "difficulty": "Easy",
    "topic": "Ampere's Circuital Law",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-PHY-5-02",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A bar magnet of magnetic dipole moment $3\\text{ A}\\cdot\\text{m}^2$ is oriented at $30^\\circ$ to a uniform magnetic field of $0.2\\text{ T}$. The magnitude of magnetic torque on it (in $\\text{N}\\cdot\\text{m}$ or $\\text{J}$) is:",
    "options": [
      "$0.6\\text{ J}$",
      "$1.2\\text{ J}$",
      "$15\\text{ J}$",
      "$0.3\\text{ J}$"
    ],
    "correctIndex": 3,
    "explanation": "$\\tau = MB\\sin\\theta = 3 \\times 0.2 \\times \\sin 30^\\circ = 0.3\\text{ N}\\cdot\\text{m}$.",
    "difficulty": "Easy",
    "topic": "Bar Magnet in Uniform Field",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-6-02",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "Magnetic flux linked with a closed coil of resistance $5\\text{ }\\Omega$ varies with time as $\\Phi = 4t^2 + 5t + 10\\text{ Wb}$. What is the magnitude of induced current at $t = 3\\text{ s}$?",
    "options": [
      "$12.2\\text{ A}$",
      "$5.8\\text{ A}$",
      "$29\\text{ A}$",
      "$4.8\\text{ A}$"
    ],
    "correctIndex": 1,
    "explanation": "Induced EMF $|\\varepsilon| = \\frac{d\\Phi}{dt} = 8t + 5 = 29\\text{ V}$ at $t = 3\\text{ s}$. Thus $I = \\frac{\\varepsilon}{R} = \\frac{29}{5} = 5.8\\text{ A}$.",
    "difficulty": "Moderate",
    "topic": "Faraday's Law of Induction",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-6-03",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "A solenoid coil of self-inductance $2\\text{ H}$ carries a steady current of $4\\text{ A}$. How much magnetic energy is stored in the inductor?",
    "options": [
      "$8\\text{ J}$",
      "$16\\text{ J}$",
      "$4\\text{ J}$",
      "$32\\text{ J}$"
    ],
    "correctIndex": 1,
    "explanation": "Magnetic energy stored is $U = \\frac{1}{2}LI^2 = \\frac{1}{2}(2)(4)^2 = 16\\text{ J}$.",
    "difficulty": "Easy",
    "topic": "Self & Mutual Inductance",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-7-02",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "An ideal transformer has $200$ turns in its primary coil and $800$ turns in its secondary coil. If an AC RMS voltage of $200\\text{ V}$ is applied to the primary, the secondary RMS voltage is:",
    "options": [
      "$800\\text{ V}$",
      "$1600\\text{ V}$",
      "$200\\text{ V}$",
      "$50\\text{ V}$"
    ],
    "correctIndex": 0,
    "explanation": "For an ideal transformer, $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} \\implies V_s = 200 \\times \\frac{800}{200} = 800\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Transformers",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-7-03",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "A series $LCR$ circuit has $L = 2\\text{ H}$, $C = 8\\text{ }\\mu\\text{F}$, and $R = 40\\text{ }\\Omega$. What is its quality factor ($Q$-factor) at resonance?",
    "options": [
      "$12.5$",
      "$6.3$",
      "$25$",
      "$1.25$"
    ],
    "correctIndex": 0,
    "explanation": "$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{40}\\sqrt{\\frac{2}{8 \\times 10^{-6}}} = 12.5$.",
    "difficulty": "Moderate",
    "topic": "Series LCR Resonance & Q-Factor",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-PHY-8-02",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "A parallel plate capacitor of capacitance $2\\text{ }\\mu\\text{F}$ is charged so that the potential across its plates rises uniformly at $150\\text{ V/s}$. The displacement current between the plates is:",
    "options": [
      "$3\\text{ mA}$",
      "$0.15\\text{ mA}$",
      "$0.6\\text{ mA}$",
      "$0.3\\text{ mA}$"
    ],
    "correctIndex": 3,
    "explanation": "Displacement current equals conduction current: $I_d = C\\frac{dV}{dt} = (2 \\times 10^{-6})(150) = 0.3\\text{ mA}$.",
    "difficulty": "Moderate",
    "topic": "Displacement Current",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-8-03",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "An electromagnetic wave propagates in vacuum at frequency $30\\text{ MHz}$. Its wavelength in free space is:",
    "options": [
      "$5\\text{ m}$",
      "$10\\text{ m}$",
      "$100\\text{ m}$",
      "$0.3\\text{ m}$"
    ],
    "correctIndex": 1,
    "explanation": "Using $c = \\nu\\lambda$, $\\lambda = \\frac{3 \\times 10^8}{30 \\times 10^6} = 10\\text{ m}$.",
    "difficulty": "Easy",
    "topic": "EM Wave Speed & Spectrum",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-9-02",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "A thin glass prism of refracting angle $6^\\circ$ is made of material of refractive index $1.65$. What is the angle of minimum deviation produced by this prism?",
    "options": [
      "$1.95^\\circ$",
      "$3.9^\\circ$",
      "$9.9^\\circ$",
      "$7.8^\\circ$"
    ],
    "correctIndex": 1,
    "explanation": "For a small-angled prism, $\\delta_m = (n - 1)A = (1.65 - 1)(6^\\circ) = 3.9^\\circ$.",
    "difficulty": "Easy",
    "topic": "Prism Minimum Deviation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-9-03",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "If the critical angle for total internal reflection from a transparent medium to air is $\\sin^{-1}(0.6)$, what is the refractive index of the medium?",
    "options": [
      "$2.5$",
      "$0.6$",
      "$1.67$",
      "$1.6$"
    ],
    "correctIndex": 2,
    "explanation": "Since $\\sin C = \\frac{1}{n}$, the refractive index is $n = \\frac{1}{0.6} = 1.67$.",
    "difficulty": "Easy",
    "topic": "Total Internal Reflection",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-11-02",
    "subject": "physics",
    "chapterId": "phy-11",
    "question": "An electron is accelerated from rest through a potential difference of $400\\text{ V}$. What is its associated de Broglie wavelength?",
    "options": [
      "$1.226\\text{ \\AA}$",
      "$0.031\\text{ \\AA}$",
      "$245.4\\text{ \\AA}$",
      "$0.613\\text{ \\AA}$"
    ],
    "correctIndex": 3,
    "explanation": "For an electron, $\\lambda = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA} = \\frac{12.27}{\\sqrt{400}} = 0.613\\text{ \\AA}$.",
    "difficulty": "Easy",
    "topic": "de Broglie Wavelength",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-11-03",
    "subject": "physics",
    "chapterId": "phy-11",
    "question": "Monochromatic light has a wavelength of $400\\text{ nm}$. What is the energy of a single photon in electron-volts? (Take $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$)",
    "options": [
      "$4.6\\text{ eV}$",
      "$3.1\\text{ eV}$",
      "$1.55\\text{ eV}$",
      "$6.2\\text{ eV}$"
    ],
    "correctIndex": 1,
    "explanation": "Photon energy $E = \\frac{hc}{\\lambda} = \\frac{1240}{400} = 3.1\\text{ eV}$.",
    "difficulty": "Easy",
    "topic": "Photon Energy & Momentum",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-PHY-12-02",
    "subject": "physics",
    "chapterId": "phy-12",
    "question": "How much excitation energy is required to raise a hydrogen atom from its ground state ($n = 1$) to the $n = 2$ stationary state?",
    "options": [
      "$5.1\\text{ eV}$",
      "$10.2\\text{ eV}$",
      "$3.4\\text{ eV}$",
      "$13.6\\text{ eV}$"
    ],
    "correctIndex": 1,
    "explanation": "$E_1 = -13.6\\text{ eV}$ and $E_2 = -\\frac{13.6}{2^2} = -3.4\\text{ eV}$. Excitation energy $\\Delta E = E_2 - E_1 = 10.2\\text{ eV}$.",
    "difficulty": "Easy",
    "topic": "Bohr Energy Levels",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-12-03",
    "subject": "physics",
    "chapterId": "phy-12",
    "question": "A sample of hydrogen atoms is excited to the $n = 6$ energy level. How many distinct emission spectral lines are possible as electrons de-excite down to the ground state?",
    "options": [
      "$15$",
      "$21$",
      "$36$",
      "$5$"
    ],
    "correctIndex": 0,
    "explanation": "Maximum number of distinct emission lines is $\\frac{n(n - 1)}{2} = \\frac{6(5)}{2} = 15$.",
    "difficulty": "Easy",
    "topic": "Hydrogen Spectral Series",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-13-02",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "Two stable nuclei have mass numbers $A_1 = 16$ and $A_2 = 125$. The ratio of their nuclear mass densities $\\rho_1 : \\rho_2$ is:",
    "options": [
      "$16 : 125$",
      "$2.5 : 5$",
      "$1 : 1$",
      "$125 : 16$"
    ],
    "correctIndex": 2,
    "explanation": "Nuclear radius $R = R_0 A^{1/3}$ makes nuclear volume proportional to $A$, so nuclear density $\\rho = \\frac{M}{V}$ is constant and independent of mass number $A$ ($1 : 1$).",
    "difficulty": "Easy",
    "topic": "Nuclear Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-PHY-14-03",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A p-n junction full-wave rectifier operates with a sinusoidal AC mains frequency of $100\\text{ Hz}$. What is the fundamental ripple frequency in the output voltage?",
    "options": [
      "$200\\text{ Hz}$",
      "$50\\text{ Hz}$",
      "$400\\text{ Hz}$",
      "$100\\text{ Hz}$"
    ],
    "correctIndex": 0,
    "explanation": "A full-wave rectifier utilizes both half-cycles, doubling the output ripple frequency to $2f = 200\\text{ Hz}$.",
    "difficulty": "Easy",
    "topic": "Rectifiers",
    "source": "GUJCET PYQ Pattern"
  }
];
