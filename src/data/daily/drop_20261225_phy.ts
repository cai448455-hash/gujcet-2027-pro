import { Question } from '../../types/exam';

export const DROP_20261225_PHY: Question[] = [
  {
    "id": "D20261225-PHY-1-01",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "At distance $r$ on the axial line of a short electric dipole, the electric field magnitude is $40\\text{ N/C}$. What is the electric field magnitude at distance $1r$ on its equatorial line?",
    "options": [
      "$40\\text{ N/C}$",
      "$20\\text{ N/C}$",
      "$80\\text{ N/C}$",
      "$10\\text{ N/C}$"
    ],
    "correctIndex": 1,
    "explanation": "For a short dipole, $E_{\\text{eq}}(r) = \\frac{E_{\\text{ax}}(r)}{2}$ and $E \\propto \\frac{1}{r^3}$, giving $E_{\\text{eq}}(1r) = \\frac{40}{2 \\cdot 1^3} = 20\\text{ N/C}$.",
    "difficulty": "Moderate",
    "topic": "Electric Field & Dipole",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261225-PHY-2-01",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A $2\\,\\mu\\text{F}$ capacitor charged to $10\\text{ V}$ is disconnected and connected in parallel to an uncharged $8\\,\\mu\\text{F}$ capacitor. The electrostatic energy lost as heat is:",
    "options": [
      "$100\\,\\mu\\text{J}$",
      "$40\\,\\mu\\text{J}$",
      "$160\\,\\mu\\text{J}$",
      "$80\\,\\mu\\text{J}$"
    ],
    "correctIndex": 3,
    "explanation": "Energy loss $\\Delta U = \\frac{1}{2} \\frac{C_1 C_2}{C_1 + C_2}(V_1 - 0)^2 = \\frac{1}{2} \\cdot \\frac{2\\times 8}{10} \\cdot 10^2 = 80\\,\\mu\\text{J}$.",
    "difficulty": "Moderate",
    "topic": "Dielectrics & Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-3-01",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A uniform metallic wire of resistance $15\\,\\Omega$ is stretched uniformly at constant volume until its length becomes $4$ times its initial length. Its new resistance is:",
    "options": [
      "$60\\,\\Omega$",
      "$120\\,\\Omega$",
      "$240\\,\\Omega$",
      "$3.75\\,\\Omega$"
    ],
    "correctIndex": 2,
    "explanation": "At constant volume, $R \\propto L^2$, so $R' = n^2 R = 4^2 \\times 15 = 240\\,\\Omega$.",
    "difficulty": "Easy",
    "topic": "Drift Velocity & Ohm Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-5-01",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A paramagnetic salt follows Curie's law with magnetic susceptibility $3 \\times 10^{-4}$ at $200\\text{ K}$. Its susceptibility at $100\\text{ K}$ will be:",
    "options": [
      "$12 \\times 10^{-4}$",
      "$6 \\times 10^{-4}$",
      "$3 \\times 10^{-4}$",
      "$1.5 \\times 10^{-4}$"
    ],
    "correctIndex": 1,
    "explanation": "By Curie's law, $\\chi \\propto \\frac{1}{T}$, so $\\chi_2 = \\chi_1 \\frac{T_1}{T_2} = 3 \\times 10^{-4} \\times 2 = 6 \\times 10^{-4}$.",
    "difficulty": "Easy",
    "topic": "Magnetic Intensity & Susceptibility",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-6-01",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "A straight conductor of length $1.5\\text{ m}$ moves perpendicular to a uniform magnetic field of $0.2\\text{ T}$ at a steady speed of $5\\text{ m/s}$ perpendicular to its length. The induced motional EMF across its ends is:",
    "options": [
      "$0.67\\text{ V}$",
      "$0.75\\text{ V}$",
      "$1.5\\text{ V}$",
      "$3\\text{ V}$"
    ],
    "correctIndex": 2,
    "explanation": "Motional EMF $e = B l v = 0.2 \\times 1.5 \\times 5 = 1.5\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Motional EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-8-01",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "The electric field amplitude of a plane electromagnetic wave travelling in vacuum is $E_0 = 150\\text{ V/m}$. Taking $c = 3 \\times 10^8\\text{ m/s}$, the corresponding magnetic field amplitude $B_0$ is:",
    "options": [
      "$150 \\times 10^{-8}\\text{ T}$",
      "$50 \\times 10^{-6}\\text{ T}$",
      "$50 \\times 10^{-10}\\text{ T}$",
      "$50 \\times 10^{-8}\\text{ T}$"
    ],
    "correctIndex": 3,
    "explanation": "In vacuum, $B_0 = \\frac{E_0}{c} = \\frac{150}{3 \\times 10^8} = 50 \\times 10^{-8}\\text{ T}$.",
    "difficulty": "Easy",
    "topic": "E/B Ratio & Energy Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-9-01",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "Two thin coaxial lenses of focal lengths $+20\\text{ cm}$ and $+30\\text{ cm}$ are placed in contact. What is the equivalent focal length of the combination?",
    "options": [
      "$-12\\text{ cm}$",
      "$50\\text{ cm}$",
      "$12\\text{ cm}$",
      "$\\frac{1}{12}\\text{ cm}$"
    ],
    "correctIndex": 2,
    "explanation": "Using $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{20} + \\frac{1}{30}$, we obtain $F = 12\\text{ cm}$.",
    "difficulty": "Easy",
    "topic": "Lens Maker Formula",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-10-01",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "In Young's double-slit experiment using monochromatic light of wavelength $400\\text{ nm}$, the slit separation is $1\\text{ mm}$ and the screen is placed $2\\text{ m}$ away. The fringe width is:",
    "options": [
      "$0\\text{ mm}$ (2)",
      "$0\\text{ mm}$",
      "$0\\text{ mm}$ (3)",
      "$0\\text{ mm}$ (1)"
    ],
    "correctIndex": 1,
    "explanation": "Fringe width $\\beta = \\frac{\\lambda D}{d} = \\frac{400\\times 10^{-9} \\times 2}{1\\times 10^{-3}} = 0\\text{ mm}$.",
    "difficulty": "Easy",
    "topic": "Young's Double Slit",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-11-01",
    "subject": "physics",
    "chapterId": "phy-11",
    "question": "Photons of energy $3.8\\text{ eV}$ fall on a metal surface whose work function is $1.8\\text{ eV}$. What stopping potential is needed to halt the most energetic photoelectrons?",
    "options": [
      "$1\\text{ V}$",
      "$5.6\\text{ V}$",
      "$2\\text{ V}$",
      "$3.8\\text{ V}$"
    ],
    "correctIndex": 2,
    "explanation": "By Einstein's photoelectric equation, $eV_0 = h\\nu - \\phi_0 = 3.8 - 1.8 = 2\\text{ eV}$, so $V_0 = 2\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Photoelectric Effect",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-13-01",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "Two stable nuclei have mass numbers $A_1 = 8$ and $A_2 = 216$. What is the ratio of their nuclear radii $R_1 / R_2$?",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{1}{27}$",
      "$3$",
      "$\\frac{1}{9}$"
    ],
    "correctIndex": 0,
    "explanation": "Nuclear radius $R = R_0 A^{1/3}$, so $\\frac{R_1}{R_2} = \\left(\\frac{8}{216}\\right)^{1/3} = \\frac{1}{3}$.",
    "difficulty": "Easy",
    "topic": "Nuclear Radius & Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-14-01",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A pure semiconductor has intrinsic carrier concentration $n_i = 2 \\times 10^{16}\\text{ m}^{-3}$. After pentavalent doping, the electron concentration becomes $n_e = 9 \\times 10^{22}\\text{ m}^{-3}$. What is the new hole concentration $n_h$?",
    "options": [
      "$0.22 \\times 10^{10}\\text{ m}^{-3}$",
      "$0.44 \\times 10^{10}\\text{ m}^{-3}$",
      "$4.5 \\times 10^{10}\\text{ m}^{-3}$",
      "$2 \\times 10^{16}\\text{ m}^{-3}$"
    ],
    "correctIndex": 1,
    "explanation": "By mass-action law, $n_e n_h = n_i^2 \\implies n_h = \\frac{(2 \\times 10^{16})^2}{9 \\times 10^{22}} = 0.44 \\times 10^{10}\\text{ m}^{-3}$.",
    "difficulty": "Moderate",
    "topic": "Intrinsic & Extrinsic Semiconductors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-1-02",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "A point charge of $8.85\\text{ }\\mu\\text{C}$ is placed at the centre of a cube of edge length $25\\text{ cm}$. What is the electric flux through the entire closed cube? (Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2/\\text{N}\\cdot\\text{m}^2$)",
    "options": [
      "$1 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$0.33 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$0.17 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$2 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$"
    ],
    "correctIndex": 0,
    "explanation": "By Gauss's law, total flux is $\\Phi = q/\\varepsilon_0 = 1 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$. Total closed-surface flux is independent of side length.",
    "difficulty": "Easy",
    "topic": "Gauss's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-1-03",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "An electric dipole of moment $3 \\times 10^{-9}\\text{ C}\\cdot\\text{m}$ is aligned at $90^\\circ$ to a uniform electric field of $3 \\times 10^{5}\\text{ N/C}$. Calculate the magnitude of torque acting on the dipole.",
    "options": [
      "$18 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$9 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$4.5 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$6 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$"
    ],
    "correctIndex": 1,
    "explanation": "Torque $\\tau = pE\\sin\\theta = (3 \\times 10^{-9})(3 \\times 10^{5})\\sin 90^\\circ = 9 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$.",
    "difficulty": "Easy",
    "topic": "Dipole in Uniform Field",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-1-04",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "An infinitely long straight wire carries uniform linear charge density $4\\text{ }\\mu\\text{C/m}$. What is the electric field at a perpendicular distance of $3\\text{ cm}$?",
    "options": [
      "$2.4 \\times 10^{6}\\text{ N/C}$",
      "$2.4 \\times 10^{5}\\text{ N/C}$",
      "$4.8 \\times 10^{6}\\text{ N/C}$",
      "$1.2 \\times 10^{6}\\text{ N/C}$"
    ],
    "correctIndex": 0,
    "explanation": "$E = \\frac{2k\\lambda}{r} = \\frac{2 \\times 9 \\times 10^9 \\times 4 \\times 10^{-6}}{0.03} = 2.4 \\times 10^{6}\\text{ N/C}$.",
    "difficulty": "Moderate",
    "topic": "Gauss's Law Line Charge",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261225-PHY-2-02",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A parallel plate capacitor is charged to store energy $18\\text{ }\\mu\\text{J}$. The battery is disconnected and then a dielectric slab of constant $K = 2$ is completely filled between the plates. The final electrostatic energy stored is:",
    "options": [
      "$36\\text{ }\\mu\\text{J}$",
      "$18\\text{ }\\mu\\text{J}$",
      "$72\\text{ }\\mu\\text{J}$",
      "$9\\text{ }\\mu\\text{J}$"
    ],
    "correctIndex": 3,
    "explanation": "Charge remains constant, so $U' = \\frac{Q^2}{2KC} = \\frac{U_0}{K} = \\frac{18}{2} = 9\\text{ }\\mu\\text{J}$.",
    "difficulty": "Tricky",
    "topic": "Dielectrics & Capacitor Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-2-03",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "How much work is required to rotate an electric dipole of dipole moment $5 \\times 10^{-8}\\text{ C}\\cdot\\text{m}$ from stable equilibrium ($\\theta = 0^\\circ$) to $\\theta = 60^\\circ$ inside a uniform field of $3 \\times 10^5\\text{ N/C}$?",
    "options": [
      "$7.5 \\times 10^{-3}\\text{ J}$",
      "$3.75 \\times 10^{-3}\\text{ J}$",
      "$0\\text{ J}$",
      "$30 \\times 10^{-3}\\text{ J}$"
    ],
    "correctIndex": 0,
    "explanation": "$W = pE(1 - \\cos\\theta) = (5 \\times 10^{-8})(3 \\times 10^5)(1 - \\cos 60^\\circ) = 7.5 \\times 10^{-3}\\text{ J}$.",
    "difficulty": "Moderate",
    "topic": "Dipole Potential Energy",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261225-PHY-3-02",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "Free electrons in a copper wire of diameter $d$ have drift speed $2\\text{ mm/s}$ for current $I$. In another copper wire of diameter $2d$ carrying current $3I$, the drift speed is:",
    "options": [
      "$1.5\\text{ mm/s}$",
      "$0.67\\text{ mm/s}$",
      "$3\\text{ mm/s}$",
      "$12\\text{ mm/s}$"
    ],
    "correctIndex": 0,
    "explanation": "Since $v_d = \\frac{I}{neA} \\propto \\frac{I}{d^2}$, $v_d' = 2 \\times \\frac{3}{2^2} = 1.5\\text{ mm/s}$.",
    "difficulty": "Moderate",
    "topic": "Drift Velocity & Current Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-3-03",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "In a balanced Wheatstone bridge network, adjacent arms have resistances $P = 10\\text{ }\\Omega$, $Q = 8\\text{ }\\Omega$, and $R = 15\\text{ }\\Omega$. For zero galvanometer deflection, the fourth resistance $S$ must be:",
    "options": [
      "$12\\text{ }\\Omega$",
      "$3\\text{ }\\Omega$",
      "$24\\text{ }\\Omega$",
      "$18.75\\text{ }\\Omega$"
    ],
    "correctIndex": 0,
    "explanation": "At null deflection, $\\frac{P}{Q} = \\frac{R}{S} \\implies S = \\frac{Q \\cdot R}{P} = \\frac{8 \\times 15}{10} = 12\\text{ }\\Omega$.",
    "difficulty": "Easy",
    "topic": "Wheatstone Bridge",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-3-04",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "Two electric bulbs rated $40\\text{ W}, 220\\text{ V}$ and $120\\text{ W}, 220\\text{ V}$ are connected in series across a $220\\text{ V}$ supply. Total power consumed by the combination is:",
    "options": [
      "$30\\text{ W}$",
      "$160\\text{ W}$",
      "$40\\text{ W}$",
      "$80\\text{ W}$"
    ],
    "correctIndex": 0,
    "explanation": "In series across rated voltage, $P_{\\text{eq}} = \\frac{P_1 P_2}{P_1 + P_2} = \\frac{40 \\times 120}{160} = 30\\text{ W}$.",
    "difficulty": "Moderate",
    "topic": "Electrical Power & Circuits",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-3-05",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A platinum coil has resistance $40\\text{ }\\Omega$ at $0^\\circ\\text{C}$ and temperature coefficient of resistance $\\alpha = 0.004\\text{ }^\\circ\\text{C}^{-1}$. Its resistance at $50^\\circ\\text{C}$ is:",
    "options": [
      "$33.3\\text{ }\\Omega$",
      "$48\\text{ }\\Omega$",
      "$56\\text{ }\\Omega$",
      "$40.2\\text{ }\\Omega$"
    ],
    "correctIndex": 1,
    "explanation": "$R_T = R_0(1 + \\alpha\\Delta T) = 40(1 + 0.004 \\times 50) = 48\\text{ }\\Omega$.",
    "difficulty": "Easy",
    "topic": "Temperature Dependence of Resistivity",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261225-PHY-4-01",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "Two long parallel straight wires separated by $2\\text{ cm}$ carry currents $6\\text{ A}$ and $5\\text{ A}$ in the same direction. The attractive magnetic force per unit length between them is:",
    "options": [
      "$0.00015\\text{ N/m}$",
      "$0.000003\\text{ N/m}$",
      "$0.0006\\text{ N/m}$",
      "$0.0003\\text{ N/m}$"
    ],
    "correctIndex": 3,
    "explanation": "Force per unit length is $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{2 \\times 10^{-7} \\times 6 \\times 5}{0.02} = 0.0003\\text{ N/m}$.",
    "difficulty": "Moderate",
    "topic": "Force Between Parallel Conductors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-5-02",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A bar magnet of magnetic dipole moment $5\\text{ A}\\cdot\\text{m}^2$ is oriented at $30^\\circ$ to a uniform magnetic field of $0.4\\text{ T}$. The magnitude of magnetic torque on it (in $\\text{N}\\cdot\\text{m}$ or $\\text{J}$) is:",
    "options": [
      "$4\\text{ J}$",
      "$1\\text{ J}$",
      "$12.5\\text{ J}$",
      "$2\\text{ J}$"
    ],
    "correctIndex": 1,
    "explanation": "$\\tau = MB\\sin\\theta = 5 \\times 0.4 \\times \\sin 30^\\circ = 1\\text{ N}\\cdot\\text{m}$.",
    "difficulty": "Easy",
    "topic": "Bar Magnet in Uniform Field",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-5-03",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A magnetic specimen has magnetic susceptibility $\\chi = -0.00018$. What is its relative permeability $\\mu_r$ and material classification?",
    "options": [
      "$0.00018$ (Diamagnetic)",
      "$0.99982$ (Diamagnetic)",
      "$0.99982$ (Paramagnetic)",
      "$1.00018$ (Ferromagnetic)"
    ],
    "correctIndex": 1,
    "explanation": "Using $\\mu_r = 1 + \\chi = 0.99982$. Because $\\chi$ is small and negative, the material is diamagnetic.",
    "difficulty": "Easy",
    "topic": "Dia, Para & Ferromagnetism",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-6-02",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "Magnetic flux linked with a closed coil of resistance $4\\text{ }\\Omega$ varies with time as $\\Phi = 4t^2 + 8t + 7\\text{ Wb}$. What is the magnitude of induced current at $t = 4\\text{ s}$?",
    "options": [
      "$25.75\\text{ A}$",
      "$40\\text{ A}$",
      "$10\\text{ A}$",
      "$8\\text{ A}$"
    ],
    "correctIndex": 2,
    "explanation": "Induced EMF $|\\varepsilon| = \\frac{d\\Phi}{dt} = 8t + 8 = 40\\text{ V}$ at $t = 4\\text{ s}$. Thus $I = \\frac{\\varepsilon}{R} = \\frac{40}{4} = 10\\text{ A}$.",
    "difficulty": "Moderate",
    "topic": "Faraday's Law of Induction",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-7-01",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "A series $LCR$ circuit has $L = 8\\text{ H}$, $C = 2\\text{ }\\mu\\text{F}$, and $R = 40\\text{ }\\Omega$. What is its quality factor ($Q$-factor) at resonance?",
    "options": [
      "$100$",
      "$5$",
      "$25$",
      "$50$"
    ],
    "correctIndex": 3,
    "explanation": "$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{40}\\sqrt{\\frac{8}{2 \\times 10^{-6}}} = 50$.",
    "difficulty": "Moderate",
    "topic": "Series LCR Resonance & Q-Factor",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261225-PHY-8-02",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "An electromagnetic wave propagates in vacuum at frequency $60\\text{ MHz}$. Its wavelength in free space is:",
    "options": [
      "$5\\text{ m}$",
      "$2.5\\text{ m}$",
      "$20\\text{ m}$",
      "$50\\text{ m}$"
    ],
    "correctIndex": 0,
    "explanation": "Using $c = \\nu\\lambda$, $\\lambda = \\frac{3 \\times 10^8}{60 \\times 10^6} = 5\\text{ m}$.",
    "difficulty": "Easy",
    "topic": "EM Wave Speed & Spectrum",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-9-02",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "A thin glass prism of refracting angle $4^\\circ$ is made of material of refractive index $1.5$. What is the angle of minimum deviation produced by this prism?",
    "options": [
      "$6^\\circ$",
      "$1^\\circ$",
      "$2^\\circ$",
      "$4^\\circ$"
    ],
    "correctIndex": 2,
    "explanation": "For a small-angled prism, $\\delta_m = (n - 1)A = (1.5 - 1)(4^\\circ) = 2^\\circ$.",
    "difficulty": "Easy",
    "topic": "Prism Minimum Deviation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-10-02",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "Light of wavelength $500\\text{ nm}$ falls normally on a single slit of width $0.2\\text{ mm}$. Find the linear width of the central diffraction maximum on a screen $2\\text{ m}$ away.",
    "options": [
      "$10\\text{ mm}$",
      "$100\\text{ mm}$",
      "$20\\text{ mm}$",
      "$5\\text{ mm}$"
    ],
    "correctIndex": 0,
    "explanation": "Linear width of central maximum is $W = \\frac{2\\lambda D}{a} = \\frac{2 \\times 500 \\times 10^{-9} \\times 2}{0.2 \\times 10^{-3}} = 10\\text{ mm}$.",
    "difficulty": "Moderate",
    "topic": "Single-Slit Diffraction",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-12-01",
    "subject": "physics",
    "chapterId": "phy-12",
    "question": "A sample of hydrogen atoms is excited to the $n = 7$ energy level. How many distinct emission spectral lines are possible as electrons de-excite down to the ground state?",
    "options": [
      "$21$",
      "$28$",
      "$6$",
      "$49$"
    ],
    "correctIndex": 0,
    "explanation": "Maximum number of distinct emission lines is $\\frac{n(n - 1)}{2} = \\frac{7(6)}{2} = 21$.",
    "difficulty": "Easy",
    "topic": "Hydrogen Spectral Series",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-13-02",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "The mass defect of a nucleus of mass number $A = 20$ is $0.05\\text{ u}$. Taking $1\\text{ u} \\equiv 931.5\\text{ MeV}/c^2$, what is the total binding energy of this nucleus?",
    "options": [
      "$46.58\\text{ MeV}$",
      "$50\\text{ MeV}$",
      "$93.16\\text{ MeV}$",
      "$2.33\\text{ MeV}$"
    ],
    "correctIndex": 0,
    "explanation": "Total binding energy $BE = \\Delta m \\times 931.5 = 0.05 \\times 931.5 = 46.58\\text{ MeV}$.",
    "difficulty": "Easy",
    "topic": "Mass Defect & Binding Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-13-03",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "Two stable nuclei have mass numbers $A_1 = 27$ and $A_2 = 64$. The ratio of their nuclear mass densities $\\rho_1 : \\rho_2$ is:",
    "options": [
      "$3 : 4$",
      "$1 : 1$",
      "$27 : 64$",
      "$64 : 27$"
    ],
    "correctIndex": 1,
    "explanation": "Nuclear radius $R = R_0 A^{1/3}$ makes nuclear volume proportional to $A$, so nuclear density $\\rho = \\frac{M}{V}$ is constant and independent of mass number $A$ ($1 : 1$).",
    "difficulty": "Easy",
    "topic": "Nuclear Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-14-02",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A silicon diode (knee voltage $0.7\\text{ V}$) is connected in forward bias in series with a $100\\text{ }\\Omega$ resistor and a $6.7\\text{ V}$ DC battery. Calculate the circuit current:",
    "options": [
      "$67\\text{ mA}$",
      "$30\\text{ mA}$",
      "$120\\text{ mA}$",
      "$60\\text{ mA}$"
    ],
    "correctIndex": 3,
    "explanation": "Current $I = \\frac{V - V_\\gamma}{R} = \\frac{6.7 - 0.7}{100} = 60\\text{ mA}$.",
    "difficulty": "Moderate",
    "topic": "p-n Junction Forward Bias",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261225-PHY-2-04",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A $4\\,\\mu\\text{F}$ capacitor charged to $50\\text{ V}$ is disconnected and connected in parallel to an uncharged $8\\,\\mu\\text{F}$ capacitor. The electrostatic energy lost as heat is:",
    "options": [
      "$3333.33\\,\\mu\\text{J}$",
      "$1666.66\\,\\mu\\text{J}$",
      "$5000\\,\\mu\\text{J}$",
      "$6666.66\\,\\mu\\text{J}$"
    ],
    "correctIndex": 0,
    "explanation": "Energy loss $\\Delta U = \\frac{1}{2} \\frac{C_1 C_2}{C_1 + C_2}(V_1 - 0)^2 = \\frac{1}{2} \\cdot \\frac{4\\times 8}{12} \\cdot 50^2 = 3333.33\\,\\mu\\text{J}$.",
    "difficulty": "Moderate",
    "topic": "Dielectrics & Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-3-06",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A uniform metallic wire of resistance $20\\,\\Omega$ is stretched uniformly at constant volume until its length becomes $2$ times its initial length. Its new resistance is:",
    "options": [
      "$60\\,\\Omega$",
      "$40\\,\\Omega$",
      "$80\\,\\Omega$",
      "$10\\,\\Omega$"
    ],
    "correctIndex": 2,
    "explanation": "At constant volume, $R \\propto L^2$, so $R' = n^2 R = 2^2 \\times 20 = 80\\,\\Omega$.",
    "difficulty": "Easy",
    "topic": "Drift Velocity & Ohm Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-3-07",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A cell of EMF $15\\text{ V}$ and internal resistance $3\\,\\Omega$ delivers current through an external $9\\,\\Omega$ resistor. What is the terminal potential difference across the cell?",
    "options": [
      "$3.75\\text{ V}$",
      "$15\\text{ V}$",
      "$9\\text{ V}$",
      "$11.25\\text{ V}$"
    ],
    "correctIndex": 3,
    "explanation": "Current $I = \\frac{E}{R + r} = \\frac{15}{12}\\text{ A}$, so terminal voltage $V = I R = 11.25\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Cells EMF & Internal Resistance",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261225-PHY-4-02",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A galvanometer of coil resistance $99\\,\\Omega$ is to be converted into an ammeter whose current range is $25$ times its full-scale deflection current $I_g$. The required parallel shunt resistance is:",
    "options": [
      "$2376\\,\\Omega$",
      "$4.13\\,\\Omega$",
      "$3.96\\,\\Omega$",
      "$3.81\\,\\Omega$"
    ],
    "correctIndex": 1,
    "explanation": "For range $I = n I_g$, $S = \\frac{G}{n - 1} = \\frac{99}{24} = 4.13\\,\\Omega$.",
    "difficulty": "Moderate",
    "topic": "Galvanometer Conversion",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-5-04",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A paramagnetic salt follows Curie's law with magnetic susceptibility $2 \\times 10^{-4}$ at $300\\text{ K}$. Its susceptibility at $100\\text{ K}$ will be:",
    "options": [
      "$0.67 \\times 10^{-4}$",
      "$2 \\times 10^{-4}$",
      "$6 \\times 10^{-4}$",
      "$18 \\times 10^{-4}$"
    ],
    "correctIndex": 2,
    "explanation": "By Curie's law, $\\chi \\propto \\frac{1}{T}$, so $\\chi_2 = \\chi_1 \\frac{T_1}{T_2} = 2 \\times 10^{-4} \\times 3 = 6 \\times 10^{-4}$.",
    "difficulty": "Easy",
    "topic": "Magnetic Intensity & Susceptibility",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-6-03",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "A straight conductor of length $1\\text{ m}$ moves perpendicular to a uniform magnetic field of $0.8\\text{ T}$ at a steady speed of $5\\text{ m/s}$ perpendicular to its length. The induced motional EMF across its ends is:",
    "options": [
      "$4\\text{ V}$",
      "$5.8\\text{ V}$",
      "$2\\text{ V}$",
      "$8\\text{ V}$"
    ],
    "correctIndex": 0,
    "explanation": "Motional EMF $e = B l v = 0.8 \\times 1 \\times 5 = 4\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Motional EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-7-02",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "In a series $LCR$ AC circuit, $R = 40\\,\\Omega$ and $|X_L - X_C| = 15\\,\\Omega$. What is the power factor of the circuit?",
    "options": [
      "$0.94$",
      "$0.47$",
      "$1.00$",
      "$0.35$"
    ],
    "correctIndex": 0,
    "explanation": "Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2} = 42.72\\,\\Omega$, so power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{40}{42.72} \\approx 0.94$.",
    "difficulty": "Moderate",
    "topic": "Power Factor & RMS",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-8-03",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "The electric field amplitude of a plane electromagnetic wave travelling in vacuum is $E_0 = 300\\text{ V/m}$. Taking $c = 3 \\times 10^8\\text{ m/s}$, the corresponding magnetic field amplitude $B_0$ is:",
    "options": [
      "$300 \\times 10^{-8}\\text{ T}$",
      "$100 \\times 10^{-10}\\text{ T}$",
      "$100 \\times 10^{-8}\\text{ T}$",
      "$100 \\times 10^{-6}\\text{ T}$"
    ],
    "correctIndex": 2,
    "explanation": "In vacuum, $B_0 = \\frac{E_0}{c} = \\frac{300}{3 \\times 10^8} = 100 \\times 10^{-8}\\text{ T}$.",
    "difficulty": "Easy",
    "topic": "E/B Ratio & Energy Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-9-03",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "Two thin coaxial lenses of focal lengths $+10\\text{ cm}$ and $-40\\text{ cm}$ are placed in contact. What is the equivalent focal length of the combination?",
    "options": [
      "$\\frac{40}{3}\\text{ cm}$",
      "$\\frac{3}{40}\\text{ cm}$",
      "$-30\\text{ cm}$",
      "$-\\frac{40}{3}\\text{ cm}$"
    ],
    "correctIndex": 0,
    "explanation": "Using $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{10} + \\frac{1}{-40}$, we obtain $F = \\frac{40}{3}\\text{ cm}$.",
    "difficulty": "Easy",
    "topic": "Lens Maker Formula",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-10-03",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "In Young's double-slit experiment using monochromatic light of wavelength $400\\text{ nm}$, the slit separation is $2\\text{ mm}$ and the screen is placed $2\\text{ m}$ away. The fringe width is:",
    "options": [
      "$0\\text{ mm}$ (1)",
      "$0\\text{ mm}$ (2)",
      "$0\\text{ mm}$ (3)",
      "$0\\text{ mm}$"
    ],
    "correctIndex": 3,
    "explanation": "Fringe width $\\beta = \\frac{\\lambda D}{d} = \\frac{400\\times 10^{-9} \\times 2}{2\\times 10^{-3}} = 0\\text{ mm}$.",
    "difficulty": "Easy",
    "topic": "Young's Double Slit",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-11-02",
    "subject": "physics",
    "chapterId": "phy-11",
    "question": "Photons of energy $5\\text{ eV}$ fall on a metal surface whose work function is $1.8\\text{ eV}$. What stopping potential is needed to halt the most energetic photoelectrons?",
    "options": [
      "$5\\text{ V}$",
      "$3.2\\text{ V}$",
      "$1.6\\text{ V}$",
      "$6.8\\text{ V}$"
    ],
    "correctIndex": 1,
    "explanation": "By Einstein's photoelectric equation, $eV_0 = h\\nu - \\phi_0 = 5 - 1.8 = 3.2\\text{ eV}$, so $V_0 = 3.2\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Photoelectric Effect",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-12-02",
    "subject": "physics",
    "chapterId": "phy-12",
    "question": "If the first Bohr orbit radius of hydrogen is $0.53\\text{ \\AA}$, what is the radius of the $n = 4$ stationary orbit?",
    "options": [
      "$0.033\\text{ \\AA}$",
      "$13.25\\text{ \\AA}$",
      "$2.12\\text{ \\AA}$",
      "$8.48\\text{ \\AA}$"
    ],
    "correctIndex": 3,
    "explanation": "In Bohr's model, $r_n = n^2 r_1 = 4^2 \\times 0.53 = 8.48\\text{ \\AA}$.",
    "difficulty": "Easy",
    "topic": "Bohr Model & Radius",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-PHY-13-04",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "Two stable nuclei have mass numbers $A_1 = 64$ and $A_2 = 64$. What is the ratio of their nuclear radii $R_1 / R_2$?",
    "options": [
      "$1$ (3)",
      "$1$",
      "$1$ (1)",
      "$1$ (2)"
    ],
    "correctIndex": 1,
    "explanation": "Nuclear radius $R = R_0 A^{1/3}$, so $\\frac{R_1}{R_2} = \\left(\\frac{64}{64}\\right)^{1/3} = 1$.",
    "difficulty": "Easy",
    "topic": "Nuclear Radius & Density",
    "source": "GUJCET PYQ Pattern"
  }
];
