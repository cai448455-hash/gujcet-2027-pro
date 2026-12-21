import { Question } from '../../types/exam';

export const DROP_20261221_PHY: Question[] = [
  {
    "id": "D20261221-PHY-7-01",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "In a series $LCR$ AC circuit, $R = 20\\,\\Omega$ and $|X_L - X_C| = 40\\,\\Omega$. What is the power factor of the circuit?",
    "options": [
      "$0.23$",
      "$1.00$",
      "$0.89$",
      "$0.45$"
    ],
    "correctIndex": 3,
    "explanation": "Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2} = 44.72\\,\\Omega$, so power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{20}{44.72} \\approx 0.45$.",
    "difficulty": "Moderate",
    "topic": "Power Factor & RMS",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-8-01",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "The electric field amplitude of a plane electromagnetic wave travelling in vacuum is $E_0 = 90\\text{ V/m}$. Taking $c = 3 \\times 10^8\\text{ m/s}$, the corresponding magnetic field amplitude $B_0$ is:",
    "options": [
      "$30 \\times 10^{-6}\\text{ T}$",
      "$30 \\times 10^{-8}\\text{ T}$",
      "$30 \\times 10^{-10}\\text{ T}$",
      "$90 \\times 10^{-8}\\text{ T}$"
    ],
    "correctIndex": 1,
    "explanation": "In vacuum, $B_0 = \\frac{E_0}{c} = \\frac{90}{3 \\times 10^8} = 30 \\times 10^{-8}\\text{ T}$.",
    "difficulty": "Easy",
    "topic": "E/B Ratio & Energy Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-9-01",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "Two thin coaxial lenses of focal lengths $+10\\text{ cm}$ and $+60\\text{ cm}$ are placed in contact. What is the equivalent focal length of the combination?",
    "options": [
      "$-\\frac{60}{7}\\text{ cm}$",
      "$\\frac{7}{60}\\text{ cm}$",
      "$70\\text{ cm}$",
      "$\\frac{60}{7}\\text{ cm}$"
    ],
    "correctIndex": 3,
    "explanation": "Using $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{10} + \\frac{1}{60}$, we obtain $F = \\frac{60}{7}\\text{ cm}$.",
    "difficulty": "Easy",
    "topic": "Lens Maker Formula",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-10-01",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "In Young's double-slit experiment using monochromatic light of wavelength $500\\text{ nm}$, the slit separation is $1.5\\text{ mm}$ and the screen is placed $1.5\\text{ m}$ away. The fringe width is:",
    "options": [
      "$0\\text{ mm}$ (1)",
      "$0\\text{ mm}$",
      "$0\\text{ mm}$ (2)",
      "$0\\text{ mm}$ (3)"
    ],
    "correctIndex": 1,
    "explanation": "Fringe width $\\beta = \\frac{\\lambda D}{d} = \\frac{500\\times 10^{-9} \\times 1.5}{1.5\\times 10^{-3}} = 0\\text{ mm}$.",
    "difficulty": "Easy",
    "topic": "Young's Double Slit",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-11-01",
    "subject": "physics",
    "chapterId": "phy-11",
    "question": "Photons of energy $6.2\\text{ eV}$ fall on a metal surface whose work function is $2.5\\text{ eV}$. What stopping potential is needed to halt the most energetic photoelectrons?",
    "options": [
      "$3.7\\text{ V}$",
      "$6.2\\text{ V}$",
      "$1.85\\text{ V}$",
      "$8.7\\text{ V}$"
    ],
    "correctIndex": 0,
    "explanation": "By Einstein's photoelectric equation, $eV_0 = h\\nu - \\phi_0 = 6.2 - 2.5 = 3.7\\text{ eV}$, so $V_0 = 3.7\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Photoelectric Effect",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-12-01",
    "subject": "physics",
    "chapterId": "phy-12",
    "question": "If the first Bohr orbit radius of hydrogen is $0.53\\text{ \\AA}$, what is the radius of the $n = 5$ stationary orbit?",
    "options": [
      "$2.65\\text{ \\AA}$",
      "$13.25\\text{ \\AA}$",
      "$19.08\\text{ \\AA}$",
      "$0.021\\text{ \\AA}$"
    ],
    "correctIndex": 1,
    "explanation": "In Bohr's model, $r_n = n^2 r_1 = 5^2 \\times 0.53 = 13.25\\text{ \\AA}$.",
    "difficulty": "Easy",
    "topic": "Bohr Model & Radius",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-14-01",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A pure semiconductor has intrinsic carrier concentration $n_i = 2.5 \\times 10^{16}\\text{ m}^{-3}$. After pentavalent doping, the electron concentration becomes $n_e = 4.5 \\times 10^{22}\\text{ m}^{-3}$. What is the new hole concentration $n_h$?",
    "options": [
      "$2.5 \\times 10^{16}\\text{ m}^{-3}$",
      "$1.8 \\times 10^{10}\\text{ m}^{-3}$",
      "$0.56 \\times 10^{10}\\text{ m}^{-3}$",
      "$1.39 \\times 10^{10}\\text{ m}^{-3}$"
    ],
    "correctIndex": 3,
    "explanation": "By mass-action law, $n_e n_h = n_i^2 \\implies n_h = \\frac{(2.5 \\times 10^{16})^2}{4.5 \\times 10^{22}} = 1.39 \\times 10^{10}\\text{ m}^{-3}$.",
    "difficulty": "Moderate",
    "topic": "Intrinsic & Extrinsic Semiconductors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-1-01",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "A point charge of $44.25\\text{ }\\mu\\text{C}$ is placed at the centre of a cube of edge length $15\\text{ cm}$. What is the electric flux through the entire closed cube? (Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2/\\text{N}\\cdot\\text{m}^2$)",
    "options": [
      "$0.83 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$1.67 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$10 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$",
      "$5 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$"
    ],
    "correctIndex": 3,
    "explanation": "By Gauss's law, total flux is $\\Phi = q/\\varepsilon_0 = 5 \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$. Total closed-surface flux is independent of side length.",
    "difficulty": "Easy",
    "topic": "Gauss's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-1-02",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "An electric dipole of moment $6 \\times 10^{-9}\\text{ C}\\cdot\\text{m}$ is aligned at $30^\\circ$ to a uniform electric field of $3 \\times 10^{5}\\text{ N/C}$. Calculate the magnitude of torque acting on the dipole.",
    "options": [
      "$18 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$9 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$ (1)",
      "$9 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$",
      "$4.5 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$"
    ],
    "correctIndex": 2,
    "explanation": "Torque $\\tau = pE\\sin\\theta = (6 \\times 10^{-9})(3 \\times 10^{5})\\sin 30^\\circ = 9 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$.",
    "difficulty": "Easy",
    "topic": "Dipole in Uniform Field",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-2-01",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "$125$ identical spherical liquid drops each charged to a potential of $15\\text{ V}$ coalesce to form a single large spherical drop. The electric potential of the resulting large drop is:",
    "options": [
      "$75\\text{ V}$",
      "$188\\text{ V}$",
      "$375\\text{ V}$",
      "$1875\\text{ V}$"
    ],
    "correctIndex": 2,
    "explanation": "Big drop potential scales as $V' = n^{2/3}V = (125)^{2/3}(15) = 25 \\times 15 = 375\\text{ V}$.",
    "difficulty": "Moderate",
    "topic": "Electrostatic Potential of Drops",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-2-02",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A parallel plate capacitor is charged to store energy $36\\text{ }\\mu\\text{J}$. The battery is disconnected and then a dielectric slab of constant $K = 4$ is completely filled between the plates. The final electrostatic energy stored is:",
    "options": [
      "$9\\text{ }\\mu\\text{J}$",
      "$576\\text{ }\\mu\\text{J}$",
      "$36\\text{ }\\mu\\text{J}$",
      "$144\\text{ }\\mu\\text{J}$"
    ],
    "correctIndex": 0,
    "explanation": "Charge remains constant, so $U' = \\frac{Q^2}{2KC} = \\frac{U_0}{K} = \\frac{36}{4} = 9\\text{ }\\mu\\text{J}$.",
    "difficulty": "Tricky",
    "topic": "Dielectrics & Capacitor Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-2-03",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "How much work is required to rotate an electric dipole of dipole moment $4 \\times 10^{-8}\\text{ C}\\cdot\\text{m}$ from stable equilibrium ($\\theta = 0^\\circ$) to $\\theta = 90^\\circ$ inside a uniform field of $3 \\times 10^5\\text{ N/C}$?",
    "options": [
      "$0\\text{ J}$",
      "$6 \\times 10^{-3}\\text{ J}$",
      "$12 \\times 10^{-3}\\text{ J}$",
      "$24 \\times 10^{-3}\\text{ J}$"
    ],
    "correctIndex": 2,
    "explanation": "$W = pE(1 - \\cos\\theta) = (4 \\times 10^{-8})(3 \\times 10^5)(1 - \\cos 90^\\circ) = 12 \\times 10^{-3}\\text{ J}$.",
    "difficulty": "Moderate",
    "topic": "Dipole Potential Energy",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261221-PHY-2-04",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "Three identical capacitors each of capacitance $9\\text{ }\\mu\\text{F}$ are connected such that two are in series and this pair is placed in parallel with the third capacitor. The net capacitance is:",
    "options": [
      "$13.5\\text{ }\\mu\\text{F}$",
      "$6\\text{ }\\mu\\text{F}$",
      "$27\\text{ }\\mu\\text{F}$",
      "$3\\text{ }\\mu\\text{F}$"
    ],
    "correctIndex": 0,
    "explanation": "Two $9\\text{ }\\mu\\text{F}$ capacitors in series give $4.5\\text{ }\\mu\\text{F}$. In parallel with $9\\text{ }\\mu\\text{F}$, total $C_{\\text{eq}} = 4.5 + 9 = 13.5\\text{ }\\mu\\text{F}$.",
    "difficulty": "Easy",
    "topic": "Capacitor Combinations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-3-01",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "Free electrons in a copper wire of diameter $d$ have drift speed $3.2\\text{ mm/s}$ for current $I$. In another copper wire of diameter $2d$ carrying current $3I$, the drift speed is:",
    "options": [
      "$4.8\\text{ mm/s}$",
      "$2.4\\text{ mm/s}$",
      "$1.07\\text{ mm/s}$",
      "$19.2\\text{ mm/s}$"
    ],
    "correctIndex": 1,
    "explanation": "Since $v_d = \\frac{I}{neA} \\propto \\frac{I}{d^2}$, $v_d' = 3.2 \\times \\frac{3}{2^2} = 2.4\\text{ mm/s}$.",
    "difficulty": "Moderate",
    "topic": "Drift Velocity & Current Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-3-02",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "In a balanced Wheatstone bridge network, adjacent arms have resistances $P = 4\\text{ }\\Omega$, $Q = 8\\text{ }\\Omega$, and $R = 15\\text{ }\\Omega$. For zero galvanometer deflection, the fourth resistance $S$ must be:",
    "options": [
      "$30\\text{ }\\Omega$",
      "$-3\\text{ }\\Omega$",
      "$7.5\\text{ }\\Omega$",
      "$60\\text{ }\\Omega$"
    ],
    "correctIndex": 0,
    "explanation": "At null deflection, $\\frac{P}{Q} = \\frac{R}{S} \\implies S = \\frac{Q \\cdot R}{P} = \\frac{8 \\times 15}{4} = 30\\text{ }\\Omega$.",
    "difficulty": "Easy",
    "topic": "Wheatstone Bridge",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-3-03",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A platinum coil has resistance $20\\text{ }\\Omega$ at $0^\\circ\\text{C}$ and temperature coefficient of resistance $\\alpha = 0.004\\text{ }^\\circ\\text{C}^{-1}$. Its resistance at $150^\\circ\\text{C}$ is:",
    "options": [
      "$12.5\\text{ }\\Omega$",
      "$32\\text{ }\\Omega$",
      "$44\\text{ }\\Omega$",
      "$20.6\\text{ }\\Omega$"
    ],
    "correctIndex": 1,
    "explanation": "$R_T = R_0(1 + \\alpha\\Delta T) = 20(1 + 0.004 \\times 150) = 32\\text{ }\\Omega$.",
    "difficulty": "Easy",
    "topic": "Temperature Dependence of Resistivity",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261221-PHY-4-01",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A proton moving perpendicular to a magnetic field $B$ describes a circle of radius $2\\text{ cm}$. If its kinetic energy is increased $9$ times and the magnetic field is made $3$ times, the new orbital radius is:",
    "options": [
      "$2\\text{ cm}$",
      "$18\\text{ cm}$",
      "$6\\text{ cm}$",
      "$0.7\\text{ cm}$"
    ],
    "correctIndex": 0,
    "explanation": "Since $r = \\frac{\\sqrt{2mK}}{qB} \\propto \\frac{\\sqrt{K}}{B}$, $r' = 2 \\times \\frac{\\sqrt{9}}{3} = 2\\text{ cm}$.",
    "difficulty": "Moderate",
    "topic": "Lorentz Force & Circular Motion",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-4-02",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A long straight solenoid has $10$ turns per centimetre and carries a current of $2\\text{ A}$. What is the magnetic field magnitude well inside the solenoid?",
    "options": [
      "$0.4\\pi\\text{ mT}$",
      "$1.6\\pi\\text{ mT}$",
      "$0.8\\text{ mT}$",
      "$0.8\\pi\\text{ mT}$"
    ],
    "correctIndex": 3,
    "explanation": "With $n = 1000\\text{ turns/m}$, $B = \\mu_0 n I = 4\\pi \\times 10^{-7} \\times 1000 \\times 2 = 0.8\\pi \\times 10^{-3}\\text{ T} = 0.8\\pi\\text{ mT}$.",
    "difficulty": "Easy",
    "topic": "Ampere's Circuital Law",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261221-PHY-5-01",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A bar magnet of magnetic dipole moment $2\\text{ A}\\cdot\\text{m}^2$ is oriented at $90^\\circ$ to a uniform magnetic field of $0.2\\text{ T}$. The magnitude of magnetic torque on it (in $\\text{N}\\cdot\\text{m}$ or $\\text{J}$) is:",
    "options": [
      "$0.2\\text{ J}$",
      "$0.4\\text{ J}$",
      "$0.8\\text{ J}$",
      "$10\\text{ J}$"
    ],
    "correctIndex": 1,
    "explanation": "$\\tau = MB\\sin\\theta = 2 \\times 0.2 \\times \\sin 90^\\circ = 0.4\\text{ N}\\cdot\\text{m}$.",
    "difficulty": "Easy",
    "topic": "Bar Magnet in Uniform Field",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-5-02",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A magnetic specimen has magnetic susceptibility $\\chi = 0.00024$. What is its relative permeability $\\mu_r$ and material classification?",
    "options": [
      "$1.00024$ (Paramagnetic)",
      "$0.00024$ (Ferromagnetic)",
      "$0.99976$ (Diamagnetic)",
      "$1.00024$ (Diamagnetic)"
    ],
    "correctIndex": 0,
    "explanation": "Using $\\mu_r = 1 + \\chi = 1.00024$. Because $\\chi$ is small and positive, the material is paramagnetic.",
    "difficulty": "Easy",
    "topic": "Dia, Para & Ferromagnetism",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-6-01",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "A solenoid coil of self-inductance $8\\text{ H}$ carries a steady current of $4\\text{ A}$. How much magnetic energy is stored in the inductor?",
    "options": [
      "$64\\text{ J}$",
      "$32\\text{ J}$",
      "$16\\text{ J}$",
      "$128\\text{ J}$"
    ],
    "correctIndex": 0,
    "explanation": "Magnetic energy stored is $U = \\frac{1}{2}LI^2 = \\frac{1}{2}(8)(4)^2 = 64\\text{ J}$.",
    "difficulty": "Easy",
    "topic": "Self & Mutual Inductance",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-7-02",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "An ideal transformer has $200$ turns in its primary coil and $1000$ turns in its secondary coil. If an AC RMS voltage of $110\\text{ V}$ is applied to the primary, the secondary RMS voltage is:",
    "options": [
      "$1100\\text{ V}$",
      "$22\\text{ V}$",
      "$550\\text{ V}$",
      "$110\\text{ V}$"
    ],
    "correctIndex": 2,
    "explanation": "For an ideal transformer, $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} \\implies V_s = 110 \\times \\frac{1000}{200} = 550\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Transformers",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-8-02",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "A parallel plate capacitor of capacitance $4\\text{ }\\mu\\text{F}$ is charged so that the potential across its plates rises uniformly at $200\\text{ V/s}$. The displacement current between the plates is:",
    "options": [
      "$0.8\\text{ mA}$",
      "$1.6\\text{ mA}$",
      "$8\\text{ mA}$",
      "$0.4\\text{ mA}$"
    ],
    "correctIndex": 0,
    "explanation": "Displacement current equals conduction current: $I_d = C\\frac{dV}{dt} = (4 \\times 10^{-6})(200) = 0.8\\text{ mA}$.",
    "difficulty": "Moderate",
    "topic": "Displacement Current",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-8-03",
    "subject": "physics",
    "chapterId": "phy-8",
    "question": "An electromagnetic wave propagates in vacuum at frequency $100\\text{ MHz}$. Its wavelength in free space is:",
    "options": [
      "$30\\text{ m}$",
      "$3\\text{ m}$",
      "$33.33\\text{ m}$",
      "$1.5\\text{ m}$"
    ],
    "correctIndex": 1,
    "explanation": "Using $c = \\nu\\lambda$, $\\lambda = \\frac{3 \\times 10^8}{100 \\times 10^6} = 3\\text{ m}$.",
    "difficulty": "Easy",
    "topic": "EM Wave Speed & Spectrum",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-9-02",
    "subject": "physics",
    "chapterId": "phy-9",
    "question": "If the critical angle for total internal reflection from a transparent medium to air is $\\sin^{-1}(0.75)$, what is the refractive index of the medium?",
    "options": [
      "$0.75$",
      "$1.33$",
      "$1.75$",
      "$2$"
    ],
    "correctIndex": 1,
    "explanation": "Since $\\sin C = \\frac{1}{n}$, the refractive index is $n = \\frac{1}{0.75} = 1.33$.",
    "difficulty": "Easy",
    "topic": "Total Internal Reflection",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-10-02",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "Two coherent light waves in Young's double slit experiment have intensity ratio $9 : 1$. What is the ratio of maximum to minimum intensity $I_{\\max} : I_{\\min}$ in the interference pattern?",
    "options": [
      "16 : 4",
      "10 : 8",
      "4 : 2",
      "4 : 16"
    ],
    "correctIndex": 0,
    "explanation": "$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1/I_2} + 1}{\\sqrt{I_1/I_2} - 1}\\right)^2 = \\left(\\frac{3 + 1}{3 - 1}\\right)^2 = 16 : 4$.",
    "difficulty": "Moderate",
    "topic": "Interference Intensity Ratio",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-10-03",
    "subject": "physics",
    "chapterId": "phy-10",
    "question": "Light of wavelength $600\\text{ nm}$ falls normally on a single slit of width $0.2\\text{ mm}$. Find the linear width of the central diffraction maximum on a screen $2\\text{ m}$ away.",
    "options": [
      "$12\\text{ mm}$",
      "$120\\text{ mm}$",
      "$24\\text{ mm}$",
      "$6\\text{ mm}$"
    ],
    "correctIndex": 0,
    "explanation": "Linear width of central maximum is $W = \\frac{2\\lambda D}{a} = \\frac{2 \\times 600 \\times 10^{-9} \\times 2}{0.2 \\times 10^{-3}} = 12\\text{ mm}$.",
    "difficulty": "Moderate",
    "topic": "Single-Slit Diffraction",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-11-02",
    "subject": "physics",
    "chapterId": "phy-11",
    "question": "An electron is accelerated from rest through a potential difference of $900\\text{ V}$. What is its associated de Broglie wavelength?",
    "options": [
      "$0.409\\text{ \\AA}$",
      "$0.818\\text{ \\AA}$",
      "$368.1\\text{ \\AA}$",
      "$0.014\\text{ \\AA}$"
    ],
    "correctIndex": 0,
    "explanation": "For an electron, $\\lambda = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA} = \\frac{12.27}{\\sqrt{900}} = 0.409\\text{ \\AA}$.",
    "difficulty": "Easy",
    "topic": "de Broglie Wavelength",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-11-03",
    "subject": "physics",
    "chapterId": "phy-11",
    "question": "Monochromatic light has a wavelength of $310\\text{ nm}$. What is the energy of a single photon in electron-volts? (Take $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$)",
    "options": [
      "$5.5\\text{ eV}$",
      "$4\\text{ eV}$",
      "$2\\text{ eV}$",
      "$8\\text{ eV}$"
    ],
    "correctIndex": 1,
    "explanation": "Photon energy $E = \\frac{hc}{\\lambda} = \\frac{1240}{310} = 4\\text{ eV}$.",
    "difficulty": "Easy",
    "topic": "Photon Energy & Momentum",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261221-PHY-12-02",
    "subject": "physics",
    "chapterId": "phy-12",
    "question": "How much excitation energy is required to raise a hydrogen atom from its ground state ($n = 1$) to the $n = 4$ stationary state?",
    "options": [
      "$6.38\\text{ eV}$",
      "$0.85\\text{ eV}$",
      "$12.75\\text{ eV}$",
      "$13.6\\text{ eV}$"
    ],
    "correctIndex": 2,
    "explanation": "$E_1 = -13.6\\text{ eV}$ and $E_4 = -\\frac{13.6}{4^2} = -0.85\\text{ eV}$. Excitation energy $\\Delta E = E_4 - E_1 = 12.75\\text{ eV}$.",
    "difficulty": "Easy",
    "topic": "Bohr Energy Levels",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-12-03",
    "subject": "physics",
    "chapterId": "phy-12",
    "question": "A sample of hydrogen atoms is excited to the $n = 5$ energy level. How many distinct emission spectral lines are possible as electrons de-excite down to the ground state?",
    "options": [
      "$10$",
      "$4$",
      "$25$",
      "$15$"
    ],
    "correctIndex": 0,
    "explanation": "Maximum number of distinct emission lines is $\\frac{n(n - 1)}{2} = \\frac{5(4)}{2} = 10$.",
    "difficulty": "Easy",
    "topic": "Hydrogen Spectral Series",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-13-01",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "The mass defect of a nucleus of mass number $A = 16$ is $0.02\\text{ u}$. Taking $1\\text{ u} \\equiv 931.5\\text{ MeV}/c^2$, what is the total binding energy of this nucleus?",
    "options": [
      "$18.63\\text{ MeV}$",
      "$37.26\\text{ MeV}$",
      "$20\\text{ MeV}$",
      "$1.16\\text{ MeV}$"
    ],
    "correctIndex": 0,
    "explanation": "Total binding energy $BE = \\Delta m \\times 931.5 = 0.02 \\times 931.5 = 18.63\\text{ MeV}$.",
    "difficulty": "Easy",
    "topic": "Mass Defect & Binding Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-13-02",
    "subject": "physics",
    "chapterId": "phy-13",
    "question": "Two stable nuclei have mass numbers $A_1 = 12$ and $A_2 = 125$. The ratio of their nuclear mass densities $\\rho_1 : \\rho_2$ is:",
    "options": [
      "$12 : 125$",
      "$2.3 : 5$",
      "$1 : 1$",
      "$125 : 12$"
    ],
    "correctIndex": 2,
    "explanation": "Nuclear radius $R = R_0 A^{1/3}$ makes nuclear volume proportional to $A$, so nuclear density $\\rho = \\frac{M}{V}$ is constant and independent of mass number $A$ ($1 : 1$).",
    "difficulty": "Easy",
    "topic": "Nuclear Density",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-14-02",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A p-n junction full-wave rectifier operates with a sinusoidal AC mains frequency of $60\\text{ Hz}$. What is the fundamental ripple frequency in the output voltage?",
    "options": [
      "$240\\text{ Hz}$",
      "$60\\text{ Hz}$",
      "$30\\text{ Hz}$",
      "$120\\text{ Hz}$"
    ],
    "correctIndex": 3,
    "explanation": "A full-wave rectifier utilizes both half-cycles, doubling the output ripple frequency to $2f = 120\\text{ Hz}$.",
    "difficulty": "Easy",
    "topic": "Rectifiers",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-14-03",
    "subject": "physics",
    "chapterId": "phy-14",
    "question": "A silicon diode (knee voltage $0.7\\text{ V}$) is connected in forward bias in series with a $100\\text{ }\\Omega$ resistor and a $4.7\\text{ V}$ DC battery. Calculate the circuit current:",
    "options": [
      "$80\\text{ mA}$",
      "$47\\text{ mA}$",
      "$40\\text{ mA}$",
      "$20\\text{ mA}$"
    ],
    "correctIndex": 2,
    "explanation": "Current $I = \\frac{V - V_\\gamma}{R} = \\frac{4.7 - 0.7}{100} = 40\\text{ mA}$.",
    "difficulty": "Moderate",
    "topic": "p-n Junction Forward Bias",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261221-PHY-1-03",
    "subject": "physics",
    "chapterId": "phy-1",
    "question": "Two point charges exert an electrostatic force of $64\\text{ N}$ in air. If one charge is made $2$ times and the separation is increased to $3$ times the original distance, the new force is:",
    "options": [
      "$42.67\\text{ N}$",
      "$10.67\\text{ N}$",
      "$1152\\text{ N}$",
      "$14.22\\text{ N}$"
    ],
    "correctIndex": 3,
    "explanation": "By Coulomb's law, $F \\propto \\frac{q_1 q_2}{r^2}$, so $F' = F_0 \\cdot \\frac{2}{3^2} = 14.22\\text{ N}$.",
    "difficulty": "Easy",
    "topic": "Coulomb's Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-2-05",
    "subject": "physics",
    "chapterId": "phy-2",
    "question": "A $6\\,\\mu\\text{F}$ capacitor charged to $20\\text{ V}$ is disconnected and connected in parallel to an uncharged $6\\,\\mu\\text{F}$ capacitor. The electrostatic energy lost as heat is:",
    "options": [
      "$0\\,\\mu\\text{J}$",
      "$1200\\,\\mu\\text{J}$",
      "$300\\,\\mu\\text{J}$",
      "$600\\,\\mu\\text{J}$"
    ],
    "correctIndex": 3,
    "explanation": "Energy loss $\\Delta U = \\frac{1}{2} \\frac{C_1 C_2}{C_1 + C_2}(V_1 - 0)^2 = \\frac{1}{2} \\cdot \\frac{6\\times 6}{12} \\cdot 20^2 = 600\\,\\mu\\text{J}$.",
    "difficulty": "Moderate",
    "topic": "Dielectrics & Energy",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-3-04",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A uniform metallic wire of resistance $10\\,\\Omega$ is stretched uniformly at constant volume until its length becomes $5$ times its initial length. Its new resistance is:",
    "options": [
      "$250\\,\\Omega$",
      "$2\\,\\Omega$",
      "$100\\,\\Omega$",
      "$50\\,\\Omega$"
    ],
    "correctIndex": 0,
    "explanation": "At constant volume, $R \\propto L^2$, so $R' = n^2 R = 5^2 \\times 10 = 250\\,\\Omega$.",
    "difficulty": "Easy",
    "topic": "Drift Velocity & Ohm Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-3-05",
    "subject": "physics",
    "chapterId": "phy-3",
    "question": "A cell of EMF $24\\text{ V}$ and internal resistance $3\\,\\Omega$ delivers current through an external $4\\,\\Omega$ resistor. What is the terminal potential difference across the cell?",
    "options": [
      "$13.71\\text{ V}$",
      "$10.29\\text{ V}$",
      "$24\\text{ V}$",
      "$9.6\\text{ V}$"
    ],
    "correctIndex": 0,
    "explanation": "Current $I = \\frac{E}{R + r} = \\frac{24}{7}\\text{ A}$, so terminal voltage $V = I R = 13.71\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Cells EMF & Internal Resistance",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261221-PHY-4-03",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A galvanometer of coil resistance $45\\,\\Omega$ is to be converted into an ammeter whose current range is $5$ times its full-scale deflection current $I_g$. The required parallel shunt resistance is:",
    "options": [
      "$7.5\\,\\Omega$",
      "$11.25\\,\\Omega$",
      "$9\\,\\Omega$",
      "$180\\,\\Omega$"
    ],
    "correctIndex": 1,
    "explanation": "For range $I = n I_g$, $S = \\frac{G}{n - 1} = \\frac{45}{4} = 11.25\\,\\Omega$.",
    "difficulty": "Moderate",
    "topic": "Galvanometer Conversion",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-5-03",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A paramagnetic salt follows Curie's law with magnetic susceptibility $3 \\times 10^{-4}$ at $250\\text{ K}$. Its susceptibility at $125\\text{ K}$ will be:",
    "options": [
      "$12 \\times 10^{-4}$",
      "$6 \\times 10^{-4}$",
      "$1.5 \\times 10^{-4}$",
      "$3 \\times 10^{-4}$"
    ],
    "correctIndex": 1,
    "explanation": "By Curie's law, $\\chi \\propto \\frac{1}{T}$, so $\\chi_2 = \\chi_1 \\frac{T_1}{T_2} = 3 \\times 10^{-4} \\times 2 = 6 \\times 10^{-4}$.",
    "difficulty": "Easy",
    "topic": "Magnetic Intensity & Susceptibility",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-6-02",
    "subject": "physics",
    "chapterId": "phy-6",
    "question": "A straight conductor of length $0.5\\text{ m}$ moves perpendicular to a uniform magnetic field of $0.4\\text{ T}$ at a steady speed of $5\\text{ m/s}$ perpendicular to its length. The induced motional EMF across its ends is:",
    "options": [
      "$2\\text{ V}$",
      "$1\\text{ V}$",
      "$4\\text{ V}$",
      "$0.5\\text{ V}$"
    ],
    "correctIndex": 1,
    "explanation": "Motional EMF $e = B l v = 0.4 \\times 0.5 \\times 5 = 1\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Motional EMF",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-4-04",
    "subject": "physics",
    "chapterId": "phy-4",
    "question": "A flat circular coil of $100$ turns and radius $5\\text{ cm}$ carries a steady current of $2\\text{ A}$. The magnetic field at its centre is:",
    "options": [
      "$40\\pi \\times 10^{-5}\\text{ T}$",
      "$80\\pi \\times 10^{-5}\\text{ T}$",
      "$80 \\times 10^{-5}\\text{ T}$",
      "$160\\pi \\times 10^{-5}\\text{ T}$"
    ],
    "correctIndex": 1,
    "explanation": "$B = \\frac{\\mu_0 N I}{2R} = \\frac{4\\pi \\times 10^{-7} \\times 100 \\times 2}{2 \\times 5 \\times 10^{-2}} = 80\\pi \\times 10^{-5}\\text{ T}$.",
    "difficulty": "Easy",
    "topic": "Biot-Savart Law",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-7-03",
    "subject": "physics",
    "chapterId": "phy-7",
    "question": "An ideal transformer has $100$ turns in its primary coil and $500$ turns in its secondary coil. If an AC RMS voltage of $220\\text{ V}$ is applied to the primary, the secondary RMS voltage is:",
    "options": [
      "$2200\\text{ V}$",
      "$44\\text{ V}$",
      "$1100\\text{ V}$",
      "$220\\text{ V}$"
    ],
    "correctIndex": 2,
    "explanation": "For an ideal transformer, $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} \\implies V_s = 220 \\times \\frac{500}{100} = 1100\\text{ V}$.",
    "difficulty": "Easy",
    "topic": "Transformers",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-PHY-5-04",
    "subject": "physics",
    "chapterId": "phy-5",
    "question": "A paramagnetic salt follows Curie's law with magnetic susceptibility $2 \\times 10^{-4}$ at $200\\text{ K}$. Its susceptibility at $100\\text{ K}$ will be:",
    "options": [
      "$2 \\times 10^{-4}$",
      "$4 \\times 10^{-4}$",
      "$1 \\times 10^{-4}$",
      "$8 \\times 10^{-4}$"
    ],
    "correctIndex": 1,
    "explanation": "By Curie's law, $\\chi \\propto \\frac{1}{T}$, so $\\chi_2 = \\chi_1 \\frac{T_1}{T_2} = 2 \\times 10^{-4} \\times 2 = 4 \\times 10^{-4}$.",
    "difficulty": "Easy",
    "topic": "Magnetic Intensity & Susceptibility",
    "source": "GUJCET PYQ Pattern"
  }
];
