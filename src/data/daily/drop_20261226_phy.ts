import { Question } from '../../types/exam';

export const DROP_20261226_PHY: Question[] = [
  {
    "id": "D20261226-PHY-2-01",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A $3\\,\\mu\\text{F}$ capacitor charged to $10\\text{ V}$ is disconnected and connected in parallel to an uncharged $6\\,\\mu\\text{F}$ capacitor. The electrostatic energy lost as heat is:",
    "options": [
      "$50\\,\\mu\\text{J}$",
      "$100\\,\\mu\\text{J}$",
      "$200\\,\\mu\\text{J}$",
      "$150\\,\\mu\\text{J}$"
    ],
    "correctIndex": 1,
    "explanation": "Energy loss $\\Delta U = \\frac{1}{2} \\frac{C_1 C_2}{C_1 + C_2}(V_1 - 0)^2 = \\frac{1}{2} \\cdot \\frac{3\\times 6}{9} \\cdot 10^2 = 100\\,\\mu\\text{J}$.",
    "difficulty": "Moderate",
    "topic": "Dielectrics & Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-3-01",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A uniform metallic wire of resistance $5\\,\\Omega$ is stretched uniformly at constant volume until its length becomes $2$ times its initial length. Its new resistance is:",
    "options": [
      "$10\\,\\Omega$",
      "$20\\,\\Omega$",
      "$15\\,\\Omega$",
      "$2.5\\,\\Omega$"
    ],
    "correctIndex": 1,
    "explanation": "At constant volume, $R \\propto L^2$, so $R' = n^2 R = 2^2 \\times 5 = 20\\,\\Omega$.",
    "difficulty": "Easy",
    "topic": "Drift Velocity & Ohm Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-3-02",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A cell of EMF $18\\text{ V}$ and internal resistance $2\\,\\Omega$ delivers current through an external $4\\,\\Omega$ resistor. What is the terminal potential difference across the cell?",
    "options": [
      "$9\\text{ V}$",
      "$6\\text{ V}$",
      "$18\\text{ V}$",
      "$12\\text{ V}$"
    ],
    "correctIndex": 3,
    "explanation": "Current $I = \\frac{E}{R + r} = \\frac{18}{6}\\text{ A}$, so terminal voltage $V = I R = 12\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Cells EMF & Internal Resistance",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-PHY-4-01",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A galvanometer of coil resistance $50\\,\\Omega$ is to be converted into an ammeter whose current range is $11$ times its full-scale deflection current $I_g$. The required parallel shunt resistance is:",
    "options": [
      "$500\\,\\Omega$",
      "$4.55\\,\\Omega$",
      "$5\\,\\Omega$",
      "$4.17\\,\\Omega$"
    ],
    "correctIndex": 2,
    "explanation": "For range $I = n I_g$, $S = \\frac{G}{n - 1} = \\frac{50}{10} = 5\\,\\Omega$.",
    "difficulty": "Moderate",
    "topic": "Galvanometer Conversion",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-5-01",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A paramagnetic salt follows Curie's law with magnetic susceptibility $2 \\times 10^{-4}$ at $250\\text{ K}$. Its susceptibility at $125\\text{ K}$ will be:",
    "options": [
      "$4 \\times 10^{-4}$",
      "$2 \\times 10^{-4}$",
      "$1 \\times 10^{-4}$",
      "$8 \\times 10^{-4}$"
    ],
    "correctIndex": 0,
    "explanation": "By Curie's law, $\\chi \\propto \\frac{1}{T}$, so $\\chi_2 = \\chi_1 \\frac{T_1}{T_2} = 2 \\times 10^{-4} \\times 2 = 4 \\times 10^{-4}$.",
    "difficulty": "Easy",
    "topic": "Magnetic Intensity & Susceptibility",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-6-01",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "A straight conductor of length $1\\text{ m}$ moves perpendicular to a uniform magnetic field of $0.4\\text{ T}$ at a steady speed of $8\\text{ m/s}$ perpendicular to its length. The induced motional EMF across its ends is:",
    "options": [
      "$1.6\\text{ V}$",
      "$3.2\\text{ V}$",
      "$6.4\\text{ V}$",
      "$8.4\\text{ V}$"
    ],
    "correctIndex": 1,
    "explanation": "Motional EMF $e = B l v = 0.4 \\times 1 \\times 8 = 3.2\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Motional EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-7-01",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "In a series $LCR$ AC circuit, $R = 15\\,\\Omega$ and $|X_L - X_C| = 20\\,\\Omega$. What is the power factor of the circuit?",
    "options": [
      "$0.3$",
      "$0.6$",
      "$0.8$",
      "$1.00$"
    ],
    "correctIndex": 1,
    "explanation": "Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2} = 25\\,\\Omega$, so power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{15}{25} \\approx 0.6$.",
    "difficulty": "Moderate",
    "topic": "Power Factor & RMS",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-8-01",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "The electric field amplitude of a plane electromagnetic wave travelling in vacuum is $E_0 = 120\\text{ V/m}$. Taking $c = 3 \\times 10^8\\text{ m/s}$, the corresponding magnetic field amplitude $B_0$ is:",
    "options": [
      "$40 \\times 10^{-8}\\text{ T}$",
      "$120 \\times 10^{-8}\\text{ T}$",
      "$40 \\times 10^{-6}\\text{ T}$",
      "$40 \\times 10^{-10}\\text{ T}$"
    ],
    "correctIndex": 0,
    "explanation": "In vacuum, $B_0 = \\frac{E_0}{c} = \\frac{120}{3 \\times 10^8} = 40 \\times 10^{-8}\\text{ T}$.",
    "difficulty": "Easy",
    "topic": "E/B Ratio & Energy Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-9-01",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "Two thin coaxial lenses of focal lengths $+15\\text{ cm}$ and $-20\\text{ cm}$ are placed in contact. What is the equivalent focal length of the combination?",
    "options": [
      "$-5\\text{ cm}$",
      "$-60\\text{ cm}$",
      "$\\frac{1}{60}\\text{ cm}$",
      "$60\\text{ cm}$"
    ],
    "correctIndex": 3,
    "explanation": "Using $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{15} + \\frac{1}{-20}$, we obtain $F = 60\\text{ cm}$.",
    "difficulty": "Easy",
    "topic": "Lens Maker Formula",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-10-01",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "In Young's double-slit experiment using monochromatic light of wavelength $500\\text{ nm}$, the slit separation is $1.5\\text{ mm}$ and the screen is placed $2\\text{ m}$ away. The fringe width is:",
    "options": [
      "$0\\text{ mm}$ (2)",
      "$0\\text{ mm}$ (1)",
      "$0\\text{ mm}$",
      "$0\\text{ mm}$ (3)"
    ],
    "correctIndex": 2,
    "explanation": "Fringe width $\\beta = \\frac{\\lambda D}{d} = \\frac{500\\times 10^{-9} \\times 2}{1.5\\times 10^{-3}} = 0\\text{ mm}$.",
    "difficulty": "Easy",
    "topic": "Young's Double Slit",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-11-01",
    "subject": "physics",
    "chapterId": "phy-11",
    "question": "Photons of energy $4.5\\text{ eV}$ fall on a metal surface whose work function is $2\\text{ eV}$. What stopping potential is needed to halt the most energetic photoelectrons?",
    "options": [
      "$1.25\\text{ V}$",
      "$6.5\\text{ V}$",
      "$2.5\\text{ V}$",
      "$4.5\\text{ V}$"
    ],
    "correctIndex": 2,
    "explanation": "By Einstein's photoelectric equation, $eV_0 = h\\nu - \\phi_0 = 4.5 - 2 = 2.5\\text{ eV}$, so $V_0 = 2.5\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Photoelectric Effect",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-13-01",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "Two stable nuclei have mass numbers $A_1 = 64$ and $A_2 = 216$. What is the ratio of their nuclear radii $R_1 / R_2$?",
    "options": [
      "$\\frac{3}{2}$",
      "$\\frac{4}{9}$",
      "$\\frac{8}{27}$",
      "$\\frac{2}{3}$"
    ],
    "correctIndex": 3,
    "explanation": "Nuclear radius $R = R_0 A^{1/3}$, so $\\frac{R_1}{R_2} = \\left(\\frac{64}{216}\\right)^{1/3} = \\frac{2}{3}$.",
    "difficulty": "Easy",
    "topic": "Nuclear Radius & Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-1-01",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "A point charge of $8.85\\text{ }\\mu\\text{C}$ is placed at the centre of a cube of edge length $15\\text{ cm}$. What is the electric flux through the entire closed cube? (Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2/\\text{N}\\cdot\\text{m}^2$)",
    "options": [
      "$1 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$2 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$0.17 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$0.33 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$"
    ],
    "correctIndex": 0,
    "explanation": "By Gauss's law, total flux is $\\Phi = q/\\varepsilon_0 = 1 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$. Total closed-surface flux is independent of side length.",
    "difficulty": "Easy",
    "topic": "Gauss's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-1-02",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "An electric dipole of moment $5 \\times 10^{-9}\\text{ C}\\cdot\\text{m}$ is aligned at $90^\\circ$ to a uniform electric field of $5 \\times 10^{5}\\text{ N/C}$. Calculate the magnitude of torque acting on the dipole.",
    "options": [
      "$10 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$50 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$12.5 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$25 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$"
    ],
    "correctIndex": 3,
    "explanation": "Torque $\\tau = pE\\sin\\theta = (5 \\times 10^{-9})(5 \\times 10^{5})\\sin 90^\\circ = 25 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$.",
    "difficulty": "Easy",
    "topic": "Dipole in Uniform Field",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-2-02",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A parallel plate capacitor is charged to store energy $18\\text{ }\\mu\\text{J}$. The battery stays connected and a dielectric slab of constant $K = 6$ is completely filled between the plates. The final electrostatic energy stored is:",
    "options": [
      "$648\\text{ }\\mu\\text{J}$",
      "$3\\text{ }\\mu\\text{J}$",
      "$108\\text{ }\\mu\\text{J}$",
      "$18\\text{ }\\mu\\text{J}$"
    ],
    "correctIndex": 2,
    "explanation": "Voltage stays constant, so $U' = \\frac{1}{2}(KC)V^2 = KU_0 = 6 \\times 18 = 108\\text{ }\\mu\\text{J}$.",
    "difficulty": "Tricky",
    "topic": "Dielectrics & Capacitor Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-2-03",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "How much work is required to rotate an electric dipole of dipole moment $2 \\times 10^{-8}\\text{ C}\\cdot\\text{m}$ from stable equilibrium ($\\theta = 0^\\circ$) to $\\theta = 60^\\circ$ inside a uniform field of $4 \\times 10^5\\text{ N/C}$?",
    "options": [
      "$16 \\times 10^{-3}\\text{ J}$",
      "$2 \\times 10^{-3}\\text{ J}$",
      "$4 \\times 10^{-3}\\text{ J}$",
      "$0\\text{ J}$"
    ],
    "correctIndex": 2,
    "explanation": "$W = pE(1 - \\cos\\theta) = (2 \\times 10^{-8})(4 \\times 10^5)(1 - \\cos 60^\\circ) = 4 \\times 10^{-3}\\text{ J}$.",
    "difficulty": "Moderate",
    "topic": "Dipole Potential Energy",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-PHY-2-04",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "Three identical capacitors each of capacitance $15\\text{ }\\mu\\text{F}$ are connected such that two are in series and this pair is placed in parallel with the third capacitor. The net capacitance is:",
    "options": [
      "$22.5\\text{ }\\mu\\text{F}$",
      "$10\\text{ }\\mu\\text{F}$",
      "$5\\text{ }\\mu\\text{F}$",
      "$45\\text{ }\\mu\\text{F}$"
    ],
    "correctIndex": 0,
    "explanation": "Two $15\\text{ }\\mu\\text{F}$ capacitors in series give $7.5\\text{ }\\mu\\text{F}$. In parallel with $15\\text{ }\\mu\\text{F}$, total $C_{\\text{eq}} = 7.5 + 15 = 22.5\\text{ }\\mu\\text{F}$.",
    "difficulty": "Easy",
    "topic": "Capacitor Combinations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-3-03",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "In a balanced Wheatstone bridge network, adjacent arms have resistances $P = 4\\text{ }\\Omega$, $Q = 12\\text{ }\\Omega$, and $R = 9\\text{ }\\Omega$. For zero galvanometer deflection, the fourth resistance $S$ must be:",
    "options": [
      "$54\\text{ }\\Omega$",
      "$7\\text{ }\\Omega$",
      "$3\\text{ }\\Omega$",
      "$27\\text{ }\\Omega$"
    ],
    "correctIndex": 3,
    "explanation": "At null deflection, $\\frac{P}{Q} = \\frac{R}{S} \\implies S = \\frac{Q \\cdot R}{P} = \\frac{12 \\times 9}{4} = 27\\text{ }\\Omega$.",
    "difficulty": "Easy",
    "topic": "Wheatstone Bridge",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-3-04",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "Two electric bulbs rated $60\\text{ W}, 220\\text{ V}$ and $80\\text{ W}, 220\\text{ V}$ are connected in series across a $220\\text{ V}$ supply. Total power consumed by the combination is:",
    "options": [
      "$140\\text{ W}$",
      "$20\\text{ W}$",
      "$70\\text{ W}$",
      "$34.3\\text{ W}$"
    ],
    "correctIndex": 3,
    "explanation": "In series across rated voltage, $P_{\\text{eq}} = \\frac{P_1 P_2}{P_1 + P_2} = \\frac{60 \\times 80}{140} = 34.3\\text{ W}$.",
    "difficulty": "Moderate",
    "topic": "Electrical Power & Circuits",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-3-05",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A platinum coil has resistance $40\\text{ }\\Omega$ at $0^\\circ\\text{C}$ and temperature coefficient of resistance $\\alpha = 0.004\\text{ }^\\circ\\text{C}^{-1}$. Its resistance at $100^\\circ\\text{C}$ is:",
    "options": [
      "$56\\text{ }\\Omega$",
      "$28.6\\text{ }\\Omega$",
      "$40.4\\text{ }\\Omega$",
      "$72\\text{ }\\Omega$"
    ],
    "correctIndex": 0,
    "explanation": "$R_T = R_0(1 + \\alpha\\Delta T) = 40(1 + 0.004 \\times 100) = 56\\text{ }\\Omega$.",
    "difficulty": "Easy",
    "topic": "Temperature Dependence of Resistivity",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-PHY-4-02",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "Two long parallel straight wires separated by $10\\text{ cm}$ carry currents $10\\text{ A}$ and $5\\text{ A}$ in the same direction. The attractive magnetic force per unit length between them is:",
    "options": [
      "$0.0002\\text{ N/m}$",
      "$0.0001\\text{ N/m}$",
      "$0.000001\\text{ N/m}$",
      "$0.00005\\text{ N/m}$"
    ],
    "correctIndex": 1,
    "explanation": "Force per unit length is $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{2 \\times 10^{-7} \\times 10 \\times 5}{0.1} = 0.0001\\text{ N/m}$.",
    "difficulty": "Moderate",
    "topic": "Force Between Parallel Conductors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-4-03",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A proton moving perpendicular to a magnetic field $B$ describes a circle of radius $6\\text{ cm}$. If its kinetic energy is increased $9$ times and the magnetic field is made $3$ times, the new orbital radius is:",
    "options": [
      "$18\\text{ cm}$",
      "$6\\text{ cm}$",
      "$54\\text{ cm}$",
      "$2\\text{ cm}$"
    ],
    "correctIndex": 1,
    "explanation": "Since $r = \\frac{\\sqrt{2mK}}{qB} \\propto \\frac{\\sqrt{K}}{B}$, $r' = 6 \\times \\frac{\\sqrt{9}}{3} = 6\\text{ cm}$.",
    "difficulty": "Moderate",
    "topic": "Lorentz Force & Circular Motion",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-5-02",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A bar magnet of magnetic dipole moment $4\\text{ A}\\cdot\\text{m}^2$ is oriented at $90^\\circ$ to a uniform magnetic field of $0.5\\text{ T}$. The magnitude of magnetic torque on it (in $\\text{N}\\cdot\\text{m}$ or $\\text{J}$) is:",
    "options": [
      "$2\\text{ J}$",
      "$8\\text{ J}$",
      "$1\\text{ J}$",
      "$4\\text{ J}$"
    ],
    "correctIndex": 0,
    "explanation": "$\\tau = MB\\sin\\theta = 4 \\times 0.5 \\times \\sin 90^\\circ = 2\\text{ N}\\cdot\\text{m}$.",
    "difficulty": "Easy",
    "topic": "Bar Magnet in Uniform Field",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-5-03",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A magnetic specimen has magnetic susceptibility $\\chi = -0.00042$. What is its relative permeability $\\mu_r$ and material classification?",
    "options": [
      "$0.99958$ (Paramagnetic)",
      "$0.00042$ (Diamagnetic)",
      "$1.00042$ (Ferromagnetic)",
      "$0.99958$ (Diamagnetic)"
    ],
    "correctIndex": 3,
    "explanation": "Using $\\mu_r = 1 + \\chi = 0.99958$. Because $\\chi$ is small and negative, the material is diamagnetic.",
    "difficulty": "Easy",
    "topic": "Dia, Para & Ferromagnetism",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-6-02",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "Magnetic flux linked with a closed coil of resistance $5\\text{ }\\Omega$ varies with time as $\\Phi = 5t^2 + 8t + 7\\text{ Wb}$. What is the magnitude of induced current at $t = 2\\text{ s}$?",
    "options": [
      "$28\\text{ A}$",
      "$8.6\\text{ A}$",
      "$4\\text{ A}$",
      "$5.6\\text{ A}$"
    ],
    "correctIndex": 3,
    "explanation": "Induced EMF $|\\varepsilon| = \\frac{d\\Phi}{dt} = 10t + 8 = 28\\text{ V}$ at $t = 2\\text{ s}$. Thus $I = \\frac{\\varepsilon}{R} = \\frac{28}{5} = 5.6\\text{ A}$.",
    "difficulty": "Moderate",
    "topic": "Faraday's Law of Induction",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-6-03",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "A solenoid coil of self-inductance $2\\text{ H}$ carries a steady current of $5\\text{ A}$. How much magnetic energy is stored in the inductor?",
    "options": [
      "$25\\text{ J}$",
      "$10\\text{ J}$",
      "$5\\text{ J}$",
      "$50\\text{ J}$"
    ],
    "correctIndex": 0,
    "explanation": "Magnetic energy stored is $U = \\frac{1}{2}LI^2 = \\frac{1}{2}(2)(5)^2 = 25\\text{ J}$.",
    "difficulty": "Easy",
    "topic": "Self & Mutual Inductance",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-7-02",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "An ideal transformer has $400$ turns in its primary coil and $2000$ turns in its secondary coil. If an AC RMS voltage of $220\\text{ V}$ is applied to the primary, the secondary RMS voltage is:",
    "options": [
      "$220\\text{ V}$",
      "$44\\text{ V}$",
      "$1100\\text{ V}$",
      "$2200\\text{ V}$"
    ],
    "correctIndex": 2,
    "explanation": "For an ideal transformer, $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} \\implies V_s = 220 \\times \\frac{2000}{400} = 1100\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Transformers",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-7-03",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "A series $LCR$ circuit has $L = 2\\text{ H}$, $C = 32\\text{ }\\mu\\text{F}$, and $R = 10\\text{ }\\Omega$. What is its quality factor ($Q$-factor) at resonance?",
    "options": [
      "$25$",
      "$2.5$",
      "$50$",
      "$12.5$"
    ],
    "correctIndex": 0,
    "explanation": "$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{10}\\sqrt{\\frac{2}{32 \\times 10^{-6}}} = 25$.",
    "difficulty": "Moderate",
    "topic": "Series LCR Resonance & Q-Factor",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-PHY-9-02",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "A thin glass prism of refracting angle $6^\\circ$ is made of material of refractive index $1.5$. What is the angle of minimum deviation produced by this prism?",
    "options": [
      "$9^\\circ$",
      "$6^\\circ$",
      "$1.5^\\circ$",
      "$3^\\circ$"
    ],
    "correctIndex": 3,
    "explanation": "For a small-angled prism, $\\delta_m = (n - 1)A = (1.5 - 1)(6^\\circ) = 3^\\circ$.",
    "difficulty": "Easy",
    "topic": "Prism Minimum Deviation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-10-02",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "Two coherent light waves in Young's double slit experiment have intensity ratio $25 : 1$. What is the ratio of maximum to minimum intensity $I_{\\max} : I_{\\min}$ in the interference pattern?",
    "options": [
      "6 : 4",
      "16 : 36",
      "36 : 16",
      "26 : 24"
    ],
    "correctIndex": 2,
    "explanation": "$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1/I_2} + 1}{\\sqrt{I_1/I_2} - 1}\\right)^2 = \\left(\\frac{5 + 1}{5 - 1}\\right)^2 = 36 : 16$.",
    "difficulty": "Moderate",
    "topic": "Interference Intensity Ratio",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-11-02",
    "subject": "physics",
    "chapterId": "phy-11",
    "question": "Monochromatic light has a wavelength of $620\\text{ nm}$. What is the energy of a single photon in electron-volts? (Take $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$)",
    "options": [
      "$4\\text{ eV}$",
      "$3.5\\text{ eV}$",
      "$1\\text{ eV}$",
      "$2\\text{ eV}$"
    ],
    "correctIndex": 3,
    "explanation": "Photon energy $E = \\frac{hc}{\\lambda} = \\frac{1240}{620} = 2\\text{ eV}$.",
    "difficulty": "Easy",
    "topic": "Photon Energy & Momentum",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-PHY-13-02",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "The mass defect of a nucleus of mass number $A = 10$ is $0.04\\text{ u}$. Taking $1\\text{ u} \\equiv 931.5\\text{ MeV}/c^2$, what is the total binding energy of this nucleus?",
    "options": [
      "$74.52\\text{ MeV}$",
      "$37.26\\text{ MeV}$",
      "$40\\text{ MeV}$",
      "$3.73\\text{ MeV}$"
    ],
    "correctIndex": 1,
    "explanation": "Total binding energy $BE = \\Delta m \\times 931.5 = 0.04 \\times 931.5 = 37.26\\text{ MeV}$.",
    "difficulty": "Easy",
    "topic": "Mass Defect & Binding Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-14-01",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A silicon diode (knee voltage $0.7\\text{ V}$) is connected in forward bias in series with a $300\\text{ }\\Omega$ resistor and a $4.7\\text{ V}$ DC battery. Calculate the circuit current:",
    "options": [
      "$16\\text{ mA}$",
      "$7\\text{ mA}$",
      "$26\\text{ mA}$",
      "$13\\text{ mA}$"
    ],
    "correctIndex": 3,
    "explanation": "Current $I = \\frac{V - V_\\gamma}{R} = \\frac{4.7 - 0.7}{300} = 13\\text{ mA}$.",
    "difficulty": "Moderate",
    "topic": "p-n Junction Forward Bias",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-PHY-1-03",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "Two point charges exert an electrostatic force of $18\\text{ N}$ in air. If one charge is made $2$ times and the separation is increased to $3$ times the original distance, the new force is:",
    "options": [
      "$12\\text{ N}$",
      "$324\\text{ N}$",
      "$4\\text{ N}$",
      "$3\\text{ N}$"
    ],
    "correctIndex": 2,
    "explanation": "By Coulomb's law, $F \\propto \\frac{q_1 q_2}{r^2}$, so $F' = F_0 \\cdot \\frac{2}{3^2} = 4\\text{ N}$.",
    "difficulty": "Easy",
    "topic": "Coulomb's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-1-04",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "At distance $r$ on the axial line of a short electric dipole, the electric field magnitude is $64\\text{ N/C}$. What is the electric field magnitude at distance $1r$ on its equatorial line?",
    "options": [
      "$32\\text{ N/C}$",
      "$128\\text{ N/C}$",
      "$16\\text{ N/C}$",
      "$64\\text{ N/C}$"
    ],
    "correctIndex": 0,
    "explanation": "For a short dipole, $E_{\\text{eq}}(r) = \\frac{E_{\\text{ax}}(r)}{2}$ and $E \\propto \\frac{1}{r^3}$, giving $E_{\\text{eq}}(1r) = \\frac{64}{2 \\cdot 1^3} = 32\\text{ N/C}$.",
    "difficulty": "Moderate",
    "topic": "Electric Field & Dipole",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-PHY-2-05",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A $4\\,\\mu\\text{F}$ capacitor charged to $40\\text{ V}$ is disconnected and connected in parallel to an uncharged $6\\,\\mu\\text{F}$ capacitor. The electrostatic energy lost as heat is:",
    "options": [
      "$3840\\,\\mu\\text{J}$",
      "$1920\\,\\mu\\text{J}$",
      "$3200\\,\\mu\\text{J}$",
      "$960\\,\\mu\\text{J}$"
    ],
    "correctIndex": 1,
    "explanation": "Energy loss $\\Delta U = \\frac{1}{2} \\frac{C_1 C_2}{C_1 + C_2}(V_1 - 0)^2 = \\frac{1}{2} \\cdot \\frac{4\\times 6}{10} \\cdot 40^2 = 1920\\,\\mu\\text{J}$.",
    "difficulty": "Moderate",
    "topic": "Dielectrics & Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-3-06",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A cell of EMF $18\\text{ V}$ and internal resistance $3\\,\\Omega$ delivers current through an external $5\\,\\Omega$ resistor. What is the terminal potential difference across the cell?",
    "options": [
      "$6.75\\text{ V}$",
      "$18\\text{ V}$",
      "$8.18\\text{ V}$",
      "$11.25\\text{ V}$"
    ],
    "correctIndex": 3,
    "explanation": "Current $I = \\frac{E}{R + r} = \\frac{18}{8}\\text{ A}$, so terminal voltage $V = I R = 11.25\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Cells EMF & Internal Resistance",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-PHY-5-04",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A paramagnetic salt follows Curie's law with magnetic susceptibility $3 \\times 10^{-4}$ at $250\\text{ K}$. Its susceptibility at $62.5\\text{ K}$ will be:",
    "options": [
      "$3 \\times 10^{-4}$",
      "$12 \\times 10^{-4}$",
      "$48 \\times 10^{-4}$",
      "$0.75 \\times 10^{-4}$"
    ],
    "correctIndex": 1,
    "explanation": "By Curie's law, $\\chi \\propto \\frac{1}{T}$, so $\\chi_2 = \\chi_1 \\frac{T_1}{T_2} = 3 \\times 10^{-4} \\times 4 = 12 \\times 10^{-4}$.",
    "difficulty": "Easy",
    "topic": "Magnetic Intensity & Susceptibility",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-7-04",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "In a series $LCR$ AC circuit, $R = 30\\,\\Omega$ and $|X_L - X_C| = 40\\,\\Omega$. What is the power factor of the circuit?",
    "options": [
      "$1.00$",
      "$0.6$",
      "$0.3$",
      "$0.8$"
    ],
    "correctIndex": 1,
    "explanation": "Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2} = 50\\,\\Omega$, so power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{30}{50} \\approx 0.6$.",
    "difficulty": "Moderate",
    "topic": "Power Factor & RMS",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-8-02",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "The electric field amplitude of a plane electromagnetic wave travelling in vacuum is $E_0 = 60\\text{ V/m}$. Taking $c = 3 \\times 10^8\\text{ m/s}$, the corresponding magnetic field amplitude $B_0$ is:",
    "options": [
      "$60 \\times 10^{-8}\\text{ T}$",
      "$20 \\times 10^{-10}\\text{ T}$",
      "$20 \\times 10^{-8}\\text{ T}$",
      "$20 \\times 10^{-6}\\text{ T}$"
    ],
    "correctIndex": 2,
    "explanation": "In vacuum, $B_0 = \\frac{E_0}{c} = \\frac{60}{3 \\times 10^8} = 20 \\times 10^{-8}\\text{ T}$.",
    "difficulty": "Easy",
    "topic": "E/B Ratio & Energy Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-9-03",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "Two thin coaxial lenses of focal lengths $+20\\text{ cm}$ and $-40\\text{ cm}$ are placed in contact. What is the equivalent focal length of the combination?",
    "options": [
      "$40\\text{ cm}$",
      "$-40\\text{ cm}$",
      "$\\frac{1}{40}\\text{ cm}$",
      "$-20\\text{ cm}$"
    ],
    "correctIndex": 0,
    "explanation": "Using $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{20} + \\frac{1}{-40}$, we obtain $F = 40\\text{ cm}$.",
    "difficulty": "Easy",
    "topic": "Lens Maker Formula",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-10-03",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "In Young's double-slit experiment using monochromatic light of wavelength $400\\text{ nm}$, the slit separation is $0.5\\text{ mm}$ and the screen is placed $1\\text{ m}$ away. The fringe width is:",
    "options": [
      "$0\\text{ mm}$ (3)",
      "$0\\text{ mm}$",
      "$0\\text{ mm}$ (1)",
      "$0\\text{ mm}$ (2)"
    ],
    "correctIndex": 1,
    "explanation": "Fringe width $\\beta = \\frac{\\lambda D}{d} = \\frac{400\\times 10^{-9} \\times 1}{0.5\\times 10^{-3}} = 0\\text{ mm}$.",
    "difficulty": "Easy",
    "topic": "Young's Double Slit",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-14-02",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A pure semiconductor has intrinsic carrier concentration $n_i = 2.5 \\times 10^{16}\\text{ m}^{-3}$. After pentavalent doping, the electron concentration becomes $n_e = 5 \\times 10^{22}\\text{ m}^{-3}$. What is the new hole concentration $n_h$?",
    "options": [
      "$2.5 \\times 10^{16}\\text{ m}^{-3}$",
      "$1.25 \\times 10^{10}\\text{ m}^{-3}$",
      "$0.5 \\times 10^{10}\\text{ m}^{-3}$",
      "$2 \\times 10^{10}\\text{ m}^{-3}$"
    ],
    "correctIndex": 1,
    "explanation": "By mass-action law, $n_e n_h = n_i^2 \\implies n_h = \\frac{(2.5 \\times 10^{16})^2}{5 \\times 10^{22}} = 1.25 \\times 10^{10}\\text{ m}^{-3}$.",
    "difficulty": "Moderate",
    "topic": "Intrinsic & Extrinsic Semiconductors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-PHY-1-05",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "An infinitely long straight wire carries uniform linear charge density $4\\text{ }\\mu\\text{C/m}$. What is the electric field at a perpendicular distance of $2\\text{ cm}$?",
    "options": [
      "$3.6 \\times 10^{6}\\text{ N/C}$",
      "$3.6 \\times 10^{5}\\text{ N/C}$",
      "$1.8 \\times 10^{6}\\text{ N/C}$",
      "$7.2 \\times 10^{6}\\text{ N/C}$"
    ],
    "correctIndex": 0,
    "explanation": "$E = \\frac{2k\\lambda}{r} = \\frac{2 \\times 9 \\times 10^9 \\times 4 \\times 10^{-6}}{0.02} = 3.6 \\times 10^{6}\\text{ N/C}$.",
    "difficulty": "Moderate",
    "topic": "Gauss's Law Line Charge",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-PHY-2-06",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "$64$ identical spherical liquid drops each charged to a potential of $12\\text{ V}$ coalesce to form a single large spherical drop. The electric potential of the resulting large drop is:",
    "options": [
      "$96\\text{ V}$",
      "$768\\text{ V}$",
      "$192\\text{ V}$",
      "$48\\text{ V}$"
    ],
    "correctIndex": 2,
    "explanation": "Big drop potential scales as $V' = n^{2/3}V = (64)^{2/3}(12) = 16 \\times 12 = 192\\text{ V}$.",
    "difficulty": "Moderate",
    "topic": "Electrostatic Potential of Drops",
    "source": "GUJCET PYQ Pattern"
  }
];
