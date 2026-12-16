import { Question } from '../../types/exam';

export const DAY1_PHY_6_10: Question[] = [
  // ============================================================================
  // CHAPTER 6: ELECTROMAGNETIC INDUCTION (phy-6) — 25 Questions
  // ============================================================================
  {
    id: "D1-PHY-06-01",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Magnetic Flux",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "What is the dimensional formula of magnetic flux $\\Phi_B$?",
    options: [
      "$[M^1 L^2 T^{-2} A^{-1}]$",
      "$[M^1 L^1 T^{-2} A^{-1}]$",
      "$[M^1 L^2 T^{-1} A^{-2}]$",
      "$[M^1 L^2 T^{-2} A^{-2}]$"
    ],
    correctIndex: 0,
    explanation: "Magnetic flux $\\Phi_B = B A = \\left(\\frac{F}{I l}\\right) A$. Thus $[\\Phi_B] = \\frac{[M^1 L^1 T^{-2}]}{[A^1 L^1]} [L^2] = [M^1 L^2 T^{-2} A^{-1}]$."
  },
  {
    id: "D1-PHY-06-02",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Magnetic Flux",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A circular coil of $50$ turns and cross-sectional area $0.2\\text{ m}^2$ is placed in a uniform magnetic field of $0.4\\text{ T}$ such that the plane of the coil makes an angle of $30^\\circ$ with the magnetic field. The total magnetic flux linkage with the coil is:",
    options: [
      "$4\\text{ Wb}$",
      "$2\\text{ Wb}$",
      "$2\\sqrt{3}\\text{ Wb}$",
      "$0.04\\text{ Wb}$"
    ],
    correctIndex: 1,
    explanation: "The angle between the area vector (normal to the plane) and the magnetic field is $\\theta = 90^\\circ - 30^\\circ = 60^\\circ$. Total flux linkage $N\\Phi_B = N B A \\cos 60^\\circ = 50 \\times 0.4 \\times 0.2 \\times 0.5 = 2\\text{ Wb}$."
  },
  {
    id: "D1-PHY-06-03",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Lenz's Law",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "Lenz's law of electromagnetic induction is a direct consequence of the law of conservation of:",
    options: [
      "Electric charge",
      "Linear momentum",
      "Energy",
      "Angular momentum"
    ],
    correctIndex: 2,
    explanation: "Lenz's law states that the induced current opposes the cause producing it; mechanical work must be done against this opposing force, which is converted into electrical energy, upholding conservation of energy."
  },
  {
    id: "D1-PHY-06-04",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Faraday's Law",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "The magnetic flux linked with a single-turn coil varies with time $t$ as $\\Phi(t) = (5t^2 + 10t + 5)\\text{ mWb}$. The magnitude of induced EMF in the coil at $t = 2\\text{ s}$ is:",
    options: [
      "$0.02\\text{ V}$",
      "$0.045\\text{ V}$",
      "$0.01\\text{ V}$",
      "$0.03\\text{ V}$"
    ],
    correctIndex: 3,
    explanation: "By Faraday's law, $|e| = \\left|\\frac{d\\Phi}{dt}\\right| = (10t + 10)\\text{ mV}$. At $t = 2\\text{ s}$, $|e| = 10(2) + 10 = 30\\text{ mV} = 0.03\\text{ V}$."
  },
  {
    id: "D1-PHY-06-05",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Faraday's Law & Induced Charge",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A coil of resistance $10\\,\\Omega$ and $100$ turns has a magnetic flux per turn changing uniformly from $8\\text{ mWb}$ to $2\\text{ mWb}$ in $0.02\\text{ s}$. The total charge that flows through the closed coil is:",
    options: [
      "$60\\text{ mC}$",
      "$6\\text{ mC}$",
      "$30\\text{ mC}$",
      "$120\\text{ mC}$"
    ],
    correctIndex: 0,
    explanation: "Induced charge $\\Delta q = \\frac{N |\\Delta\\Phi|}{R} = \\frac{100 \\times (8 - 2) \\times 10^{-3}}{10} = 0.06\\text{ C} = 60\\text{ mC}$, independent of the time taken."
  },
  {
    id: "D1-PHY-06-06",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Lenz's Law",
    difficulty: "Tricky",
    source: "GUJCET PYQ Pattern",
    question: "Two identical coaxial circular loops carry equal currents in the same sense. If the two loops are moved closer to each other, the current in each loop will:",
    options: [
      "Increase",
      "Decrease",
      "Remain unchanged",
      "First increase then decrease"
    ],
    correctIndex: 1,
    explanation: "As the loops approach each other, the magnetic flux linked with each loop increases. By Lenz's law, an induced current is produced in each loop opposing its original current, so the current in each loop decreases."
  },
  {
    id: "D1-PHY-06-07",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Motional EMF",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A straight horizontal conductor of length $2\\text{ m}$ falls freely from rest in a uniform horizontal magnetic field of $0.5\\text{ T}$ perpendicular to its length. What is the induced EMF across its ends after $2\\text{ s}$? (Take $g = 10\\text{ m/s}^2$)",
    options: [
      "$10\\text{ V}$",
      "$40\\text{ V}$",
      "$20\\text{ V}$",
      "$5\\text{ V}$"
    ],
    correctIndex: 2,
    explanation: "After $t = 2\\text{ s}$, speed $v = gt = 10 \\times 2 = 20\\text{ m/s}$. Motional EMF $e = B l v = 0.5 \\times 2 \\times 20 = 20\\text{ V}$."
  },
  {
    id: "D1-PHY-06-08",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Motional EMF (Rotation)",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "A conducting rod of length $1\\text{ m}$ rotates with a constant angular speed of $10\\text{ rad/s}$ about one of its ends in a plane perpendicular to a uniform magnetic field $B = 0.2\\text{ T}$. The EMF induced between its ends is:",
    options: [
      "$2.0\\text{ V}$",
      "$0.5\\text{ V}$",
      "$4.0\\text{ V}$",
      "$1.0\\text{ V}$"
    ],
    correctIndex: 3,
    explanation: "For a rod rotating about one end perpendicular to $B$, $e = \\frac{1}{2} B \\omega l^2 = \\frac{1}{2} \\times 0.2 \\times 10 \\times 1^2 = 1.0\\text{ V}$."
  },
  {
    id: "D1-PHY-06-09",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Motional EMF (Rotation)",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A conducting rod of length $L$ rotates with angular speed $\\omega$ about an axis passing through a point at a distance $L/3$ from one end, perpendicular to the rod and parallel to a uniform magnetic field $B$. The potential difference between the two ends of the rod is:",
    options: [
      "$\\frac{1}{6} B \\omega L^2$",
      "$\\frac{1}{2} B \\omega L^2$",
      "$\\frac{5}{18} B \\omega L^2$",
      "$\\frac{1}{9} B \\omega L^2$"
    ],
    correctIndex: 0,
    explanation: "The two ends are at distances $L/3$ and $2L/3$ from the pivot and develop potentials of the same sign relative to the pivot. Hence $|V_1 - V_2| = \\frac{1}{2} B \\omega \\left[(2L/3)^2 - (L/3)^2\\right] = \\frac{1}{2} B \\omega \\frac{3L^2}{9} = \\frac{1}{6} B \\omega L^2$."
  },
  {
    id: "D1-PHY-06-10",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Energy Consideration in EMI",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A rectangular loop of width $l$ and total resistance $R$ is pulled out of a uniform perpendicular magnetic field $B$ at a constant velocity $v$. The mechanical power required to pull the loop is:",
    options: [
      "$\\frac{B l v}{R}$",
      "$\\frac{B^2 l^2 v^2}{R}$",
      "$\\frac{B^2 l^2 v}{R}$",
      "$\\frac{B l v^2}{R}$"
    ],
    correctIndex: 1,
    explanation: "Induced current $I = \\frac{B l v}{R}$, magnetic retarding force $F = B I l = \\frac{B^2 l^2 v}{R}$, and mechanical power required $P = F v = \\frac{B^2 l^2 v^2}{R}$."
  },
  {
    id: "D1-PHY-06-11",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Lenz's Law",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "A strong bar magnet is dropped vertically through a very long vertical copper pipe. After falling some distance, the magnet attains a constant terminal velocity because its net acceleration becomes:",
    options: [
      "Equal to $g$",
      "Greater than $g$",
      "Zero",
      "Equal to $g/2$"
    ],
    correctIndex: 2,
    explanation: "As the magnet falls, induced currents in the copper pipe oppose its motion with a magnetic retarding force proportional to speed. At terminal velocity, this upward force balances $mg$, making net acceleration zero."
  },
  {
    id: "D1-PHY-06-12",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Self-Inductance",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "If the current in a coil of self-inductance $4\\text{ H}$ changes uniformly from $2\\text{ A}$ to $6\\text{ A}$ in $0.5\\text{ s}$, the magnitude of self-induced EMF across the coil is:",
    options: [
      "$8\\text{ V}$",
      "$16\\text{ V}$",
      "$64\\text{ V}$",
      "$32\\text{ V}$"
    ],
    correctIndex: 3,
    explanation: "$|e| = L \\left|\\frac{\\Delta I}{\\Delta t}\\right| = 4 \\times \\frac{6 - 2}{0.5} = 4 \\times 8 = 32\\text{ V}$."
  },
  {
    id: "D1-PHY-06-13",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Self-Inductance of a Solenoid",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Both the total number of turns $N$ and the length $l$ of a long air-core solenoid are doubled while keeping its cross-sectional area constant. Its self-inductance will:",
    options: [
      "Double",
      "Remain unchanged",
      "Become four times",
      "Halve"
    ],
    correctIndex: 0,
    explanation: "Self-inductance $L = \\frac{\\mu_0 N^2 A}{l}$. When $N' = 2N$ and $l' = 2l$, $L' = \\frac{\\mu_0 (2N)^2 A}{2l} = 2L$."
  },
  {
    id: "D1-PHY-06-14",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Magnetic Energy in Inductor",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "The magnetic energy stored in an inductor of inductance $200\\text{ mH}$ carrying a steady current of $5\\text{ A}$ is:",
    options: [
      "$5.0\\text{ J}$",
      "$2.5\\text{ J}$",
      "$1.25\\text{ J}$",
      "$0.5\\text{ J}$"
    ],
    correctIndex: 1,
    explanation: "Stored magnetic energy $U = \\frac{1}{2} L I^2 = \\frac{1}{2} \\times 0.2 \\times 5^2 = 2.5\\text{ J}$."
  },
  {
    id: "D1-PHY-06-15",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Magnetic Energy Density",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "The magnetic field inside a long current-carrying solenoid is $B = 4\\pi \\times 10^{-3}\\text{ T}$. What is the magnetic energy density inside the solenoid? ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T}\\cdot\\text{m/A}$)",
    options: [
      "$10\\pi\\text{ J/m}^3$",
      "$40\\pi\\text{ J/m}^3$",
      "$20\\pi\\text{ J/m}^3$",
      "$5\\pi\\text{ J/m}^3$"
    ],
    correctIndex: 2,
    explanation: "Magnetic energy density $u = \\frac{B^2}{2\\mu_0} = \\frac{(4\\pi \\times 10^{-3})^2}{2 \\times 4\\pi \\times 10^{-7}} = \\frac{16\\pi^2 \\times 10^{-6}}{8\\pi \\times 10^{-7}} = 20\\pi\\text{ J/m}^3$."
  },
  {
    id: "D1-PHY-06-16",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Combination of Inductors",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Two coils of self-inductances $L_1$ and $L_2$ are connected in series with mutual inductance $M$ between them such that their magnetic fluxes aid each other. The equivalent self-inductance of the combination is:",
    options: [
      "$L_1 + L_2 + M$",
      "$L_1 + L_2 - 2M$",
      "$L_1 + L_2 - M$",
      "$L_1 + L_2 + 2M$"
    ],
    correctIndex: 3,
    explanation: "When fluxes aid, total EMF is $e = -\\left[(L_1 + M)\\frac{dI}{dt} + (L_2 + M)\\frac{dI}{dt}\\right] = -(L_1 + L_2 + 2M)\\frac{dI}{dt}$, so $L_{\\text{eq}} = L_1 + L_2 + 2M$."
  },
  {
    id: "D1-PHY-06-17",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Mutual Inductance",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "Two coils have self-inductances $L_1 = 2\\text{ mH}$ and $L_2 = 8\\text{ mH}$. If the coefficient of coupling between them is $k = 0.5$, their mutual inductance $M$ is:",
    options: [
      "$2\\text{ mH}$",
      "$4\\text{ mH}$",
      "$8\\text{ mH}$",
      "$1\\text{ mH}$"
    ],
    correctIndex: 0,
    explanation: "Mutual inductance $M = k\\sqrt{L_1 L_2} = 0.5\\sqrt{2 \\times 8} = 0.5 \\times 4 = 2\\text{ mH}$."
  },
  {
    id: "D1-PHY-06-18",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Mutual Inductance",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "When the current in a primary coil drops from $5\\text{ A}$ to $0\\text{ A}$ in $10\\text{ ms}$, an average EMF of $15\\text{ V}$ is induced in a nearby secondary coil. The mutual inductance of the pair of coils is:",
    options: [
      "$3\\text{ mH}$",
      "$30\\text{ mH}$",
      "$75\\text{ mH}$",
      "$300\\text{ mH}$"
    ],
    correctIndex: 1,
    explanation: "$M = \\frac{|e_2|}{|\\Delta I_1 / \\Delta t|} = \\frac{15}{5 / (10 \\times 10^{-3})} = \\frac{15}{500} = 0.03\\text{ H} = 30\\text{ mH}$."
  },
  {
    id: "D1-PHY-06-19",
    subject: "physics",
    chapterId: "phy-6",
    topic: "AC Generator",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "During one complete rotation of a rectangular armature coil in a uniform magnetic field, how many times does the induced EMF reverse its direction?",
    options: [
      "Once",
      "Four times",
      "Twice",
      "Zero times"
    ],
    correctIndex: 2,
    explanation: "Induced EMF $e = e_0 \\sin(\\omega t)$ changes sign every half-revolution ($\\Delta(\\omega t) = \\pi$), so it reverses direction twice in one full rotation."
  },
  {
    id: "D1-PHY-06-20",
    subject: "physics",
    chapterId: "phy-6",
    topic: "AC Generator",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "An AC generator consists of a coil of $100$ turns and area $0.1\\text{ m}^2$ rotating at an angular speed of $60\\text{ rad/s}$ in a uniform magnetic field of $0.5\\text{ T}$. If the total resistance of the circuit is $150\\,\\Omega$, the peak current is:",
    options: [
      "$1.5\\text{ A}$",
      "$3.0\\text{ A}$",
      "$4.0\\text{ A}$",
      "$2.0\\text{ A}$"
    ],
    correctIndex: 3,
    explanation: "Peak EMF $e_0 = N B A \\omega = 100 \\times 0.5 \\times 0.1 \\times 60 = 300\\text{ V}$. Peak current $I_0 = \\frac{e_0}{R} = \\frac{300}{150} = 2.0\\text{ A}$."
  },
  {
    id: "D1-PHY-06-21",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Magnetic Flux & Faraday's Law",
    difficulty: "Tricky",
    source: "GUJCET PYQ Pattern",
    question: "A square conducting loop of side $a$ lies in the $xy$-plane. A spatially uniform, time-varying magnetic field $\\vec{B} = B_0 t(\\hat{i} + \\hat{j} + \\hat{k})$ is switched on. The magnitude of induced EMF in the loop is:",
    options: [
      "$B_0 a^2$",
      "$\\sqrt{3} B_0 a^2$",
      "$3 B_0 a^2$",
      "$0$"
    ],
    correctIndex: 0,
    explanation: "The area vector of the loop in the $xy$-plane is $\\vec{A} = a^2\\hat{k}$. Thus $\\Phi = \\vec{B}\\cdot\\vec{A} = B_0 a^2 t$, and $|e| = \\frac{d\\Phi}{dt} = B_0 a^2$."
  },
  {
    id: "D1-PHY-06-22",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Self-Inductance",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "In electromagnetism, which physical quantity acts as the analogue of mass (inertia) in mechanics?",
    options: [
      "Capacitance",
      "Self-inductance",
      "Resistance",
      "Magnetic flux"
    ],
    correctIndex: 1,
    explanation: "Self-inductance opposes any change in electric current just as mass (inertia) opposes any change in velocity, and magnetic energy $\\frac{1}{2}LI^2$ mirrors kinetic energy $\\frac{1}{2}mv^2$."
  },
  {
    id: "D1-PHY-06-23",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Faraday's Law",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A circular wire ring of radius $r$ is placed inside a solenoid such that the normal to the ring makes an angle of $60^\\circ$ with the solenoid axis. If the magnetic field inside increases at a uniform rate $k\\text{ T/s}$, the induced EMF in the ring is:",
    options: [
      "$\\pi r^2 k$",
      "$\\frac{\\sqrt{3}}{2}\\pi r^2 k$",
      "$\\frac{1}{2}\\pi r^2 k$",
      "$2\\pi r^2 k$"
    ],
    correctIndex: 2,
    explanation: "$\\Phi = B (\\pi r^2) \\cos 60^\\circ = \\frac{1}{2}\\pi r^2 B$. Hence $|e| = \\frac{d\\Phi}{dt} = \\frac{1}{2}\\pi r^2 \\frac{dB}{dt} = \\frac{1}{2}\\pi r^2 k$."
  },
  {
    id: "D1-PHY-06-24",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Self-Inductance",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "The current through a coil of self-inductance $5\\text{ H}$ varies with time as $I = 2\\sin(100t)\\text{ A}$. The maximum magnitude of induced EMF across the coil is:",
    options: [
      "$10\\text{ V}$",
      "$200\\text{ V}$",
      "$500\\text{ V}$",
      "$1000\\text{ V}$"
    ],
    correctIndex: 3,
    explanation: "$e = -L\\frac{dI}{dt} = -5 \\times 2 \\times 100 \\cos(100t) = -1000\\cos(100t)\\text{ V}$. Hence $|e|_{\\max} = 1000\\text{ V}$."
  },
  {
    id: "D1-PHY-06-25",
    subject: "physics",
    chapterId: "phy-6",
    topic: "Lenz's Law",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "The North pole of a bar magnet is pushed toward a stationary closed conducting loop along its axis. Looking from the side of the magnet, the direction of induced current in the loop is:",
    options: [
      "Anticlockwise",
      "Clockwise",
      "Alternating clockwise and anticlockwise",
      "Zero"
    ],
    correctIndex: 0,
    explanation: "To oppose the approaching North pole, the face of the loop towards the magnet develops a North polarity, which corresponds to an anticlockwise current when viewed from the magnet's side."
  },

  // ============================================================================
  // CHAPTER 7: ALTERNATING CURRENT (phy-7) — 25 Questions
  // ============================================================================
  {
    id: "D1-PHY-07-01",
    subject: "physics",
    chapterId: "phy-7",
    topic: "RMS and Peak Values",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "Domestic AC supply in India is rated at $220\\text{ V}, 50\\text{ Hz}$. The peak value of this alternating voltage is approximately:",
    options: [
      "$220\\text{ V}$",
      "$311\\text{ V}$",
      "$156\\text{ V}$",
      "$440\\text{ V}$"
    ],
    correctIndex: 1,
    explanation: "The rated value is the RMS value $V_{\\text{rms}} = 220\\text{ V}$. Peak voltage $V_0 = V_{\\text{rms}}\\sqrt{2} = 220 \\times 1.414 \\approx 311\\text{ V}$."
  },
  {
    id: "D1-PHY-07-02",
    subject: "physics",
    chapterId: "phy-7",
    topic: "RMS Value & Frequency",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "An alternating current is represented by $I = 10\\sqrt{2}\\sin(100\\pi t)\\text{ A}$. Its RMS value and frequency are respectively:",
    options: [
      "$10\\sqrt{2}\\text{ A}, 50\\text{ Hz}$",
      "$10\\text{ A}, 100\\text{ Hz}$",
      "$10\\text{ A}, 50\\text{ Hz}$",
      "$20\\text{ A}, 50\\text{ Hz}$"
    ],
    correctIndex: 2,
    explanation: "$I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}} = \\frac{10\\sqrt{2}}{\\sqrt{2}} = 10\\text{ A}$, and $\\omega = 2\\pi f = 100\\pi \\Rightarrow f = 50\\text{ Hz}$."
  },
  {
    id: "D1-PHY-07-03",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Average Value of AC",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "What is the average value of a sinusoidal alternating current $I = I_0\\sin(\\omega t)$ over one positive half-cycle?",
    options: [
      "$\\frac{I_0}{\\sqrt{2}}$",
      "$\\frac{I_0}{\\pi}$",
      "$0$",
      "$\\frac{2I_0}{\\pi}$"
    ],
    correctIndex: 3,
    explanation: "$I_{\\text{avg}} = \\frac{1}{T/2}\\int_0^{T/2} I_0\\sin(\\omega t)\\,dt = \\frac{2I_0}{\\pi} \\approx 0.637 I_0$."
  },
  {
    id: "D1-PHY-07-04",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Purely Inductive AC Circuit",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "In an AC circuit containing a pure inductor only, the alternating current:",
    options: [
      "Lags behind the applied voltage by $\\pi/2$ radians",
      "Leads the applied voltage by $\\pi/2$ radians",
      "Is in phase with the applied voltage",
      "Lags behind the applied voltage by $\\pi$ radians"
    ],
    correctIndex: 0,
    explanation: "In a pure inductor, back EMF opposes current change, causing current to lag behind the applied voltage by $\\pi/2$ radians ($90^\\circ$)."
  },
  {
    id: "D1-PHY-07-05",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Capacitive Reactance",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A capacitor of capacitance $\\frac{100}{\\pi}\\,\\mu\\text{F}$ is connected to a $50\\text{ Hz}$ AC supply. Its capacitive reactance $X_C$ is:",
    options: [
      "$50\\,\\Omega$",
      "$100\\,\\Omega$",
      "$200\\,\\Omega$",
      "$10\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "$X_C = \\frac{1}{2\\pi f C} = \\frac{1}{2\\pi \\times 50 \\times \\frac{100}{\\pi}\\times 10^{-6}} = \\frac{1}{10^{-2}} = 100\\,\\Omega$."
  },
  {
    id: "D1-PHY-07-06",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Reactance vs Frequency",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "If the frequency of an AC source is doubled, then the inductive reactance $X_L$ and capacitive reactance $X_C$ respectively:",
    options: [
      "Halve, double",
      "Both double",
      "Double, halve",
      "Both halve"
    ],
    correctIndex: 2,
    explanation: "Since $X_L = 2\\pi f L \\propto f$ and $X_C = \\frac{1}{2\\pi f C} \\propto \\frac{1}{f}$, doubling $f$ doubles $X_L$ and halves $X_C$."
  },
  {
    id: "D1-PHY-07-07",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Inductive Reactance",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "A pure inductor of inductance $\\frac{0.5}{\\pi}\\text{ H}$ is connected to a $200\\text{ V}, 50\\text{ Hz}$ AC source. The RMS current flowing through the inductor is:",
    options: [
      "$2\\text{ A}$",
      "$8\\text{ A}$",
      "$1\\text{ A}$",
      "$4\\text{ A}$"
    ],
    correctIndex: 3,
    explanation: "$X_L = 2\\pi f L = 2\\pi \\times 50 \\times \\frac{0.5}{\\pi} = 50\\,\\Omega$. Hence $I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{X_L} = \\frac{200}{50} = 4\\text{ A}$."
  },
  {
    id: "D1-PHY-07-08",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Series LCR Impedance",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "In a series LCR circuit, $R = 30\\,\\Omega$, $X_L = 60\\,\\Omega$, and $X_C = 20\\,\\Omega$. The impedance $Z$ of the circuit is:",
    options: [
      "$50\\,\\Omega$",
      "$70\\,\\Omega$",
      "$110\\,\\Omega$",
      "$40\\,\\Omega$"
    ],
    correctIndex: 0,
    explanation: "$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{30^2 + (60 - 20)^2} = \\sqrt{900 + 1600} = 50\\,\\Omega$."
  },
  {
    id: "D1-PHY-07-09",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Phase Angle in LCR",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "In a series LCR circuit, $R = 40\\,\\Omega$, $X_L = 80\\,\\Omega$, and $X_C = 40\\,\\Omega$. The phase difference between the applied voltage and current is:",
    options: [
      "$30^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$90^\\circ$"
    ],
    correctIndex: 1,
    explanation: "$\\tan\\phi = \\frac{X_L - X_C}{R} = \\frac{80 - 40}{40} = 1 \\Rightarrow \\phi = 45^\\circ$ (voltage leads current)."
  },
  {
    id: "D1-PHY-07-10",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Phasor Sum of Voltages",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "In a series LCR circuit connected to an AC supply, the RMS voltages measured across the resistor, inductor, and capacitor are $120\\text{ V}$, $200\\text{ V}$, and $40\\text{ V}$ respectively. The RMS voltage of the AC source is:",
    options: [
      "$360\\text{ V}$",
      "$280\\text{ V}$",
      "$200\\text{ V}$",
      "$160\\text{ V}$"
    ],
    correctIndex: 2,
    explanation: "Because $V_L$ and $V_C$ are $180^\\circ$ out of phase and perpendicular to $V_R$, $V = \\sqrt{V_R^2 + (V_L - V_C)^2} = \\sqrt{120^2 + (200 - 40)^2} = \\sqrt{14400 + 25600} = 200\\text{ V}$."
  },
  {
    id: "D1-PHY-07-11",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Series LCR Resonance",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "At resonance in a series LCR circuit, the power factor of the circuit is:",
    options: [
      "$0$",
      "$0.5$",
      "$0.707$",
      "$1$"
    ],
    correctIndex: 3,
    explanation: "At resonance, $X_L = X_C$, so $Z = R$ and phase angle $\\phi = 0$. Therefore power factor $\\cos\\phi = \\frac{R}{Z} = 1$."
  },
  {
    id: "D1-PHY-07-12",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Resonant Angular Frequency",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "A series LCR circuit has $L = 1\\text{ mH}$ and $C = 10\\,\\mu\\text{F}$. Its resonant angular frequency $\\omega_0$ is:",
    options: [
      "$10^4\\text{ rad/s}$",
      "$10^3\\text{ rad/s}$",
      "$10^5\\text{ rad/s}$",
      "$10^2\\text{ rad/s}$"
    ],
    correctIndex: 0,
    explanation: "$\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{10^{-3} \\times 10 \\times 10^{-6}}} = \\frac{1}{\\sqrt{10^{-8}}} = 10^4\\text{ rad/s}$."
  },
  {
    id: "D1-PHY-07-13",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Series LCR Resonance",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "In a series LCR circuit at resonance, if the capacitance $C$ is increased to $4C$, then to keep the resonant frequency unchanged, the inductance $L$ must be changed to:",
    options: [
      "$4L$",
      "$L/4$",
      "$L/2$",
      "$2L$"
    ],
    correctIndex: 1,
    explanation: "Since $\\omega_0 = \\frac{1}{\\sqrt{LC}}$, keeping $\\omega_0$ constant requires $L'C' = LC$. With $C' = 4C$, we need $L' = L/4$."
  },
  {
    id: "D1-PHY-07-14",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Power in AC Circuits",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "What is the average power dissipated over one complete cycle in a purely capacitive AC circuit?",
    options: [
      "$\\frac{1}{2} V_0 I_0$",
      "$V_{\\text{rms}} I_{\\text{rms}}$",
      "Zero",
      "$\\frac{1}{2} C V_0^2$"
    ],
    correctIndex: 2,
    explanation: "For a pure capacitor, phase difference $\\phi = \\pi/2$, so average power $P = V_{\\text{rms}} I_{\\text{rms}} \\cos(\\pi/2) = 0$."
  },
  {
    id: "D1-PHY-07-15",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Power in AC Circuits",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "In an AC circuit, the instantaneous voltage and current are $V = 100\\sin(100t)\\text{ V}$ and $I = 10\\sin(100t + \\pi/3)\\text{ A}$. The average power consumed by the circuit is:",
    options: [
      "$500\\text{ W}$",
      "$1000\\text{ W}$",
      "$250\\sqrt{3}\\text{ W}$",
      "$250\\text{ W}$"
    ],
    correctIndex: 3,
    explanation: "$P = \\frac{1}{2} V_0 I_0 \\cos\\phi = \\frac{1}{2} \\times 100 \\times 10 \\times \\cos(\\pi/3) = 500 \\times 0.5 = 250\\text{ W}$."
  },
  {
    id: "D1-PHY-07-16",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Power Factor",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A $60\\,\\Omega$ resistor and an inductor of reactance $80\\,\\Omega$ are connected in series across an AC supply. The power factor of this LR circuit is:",
    options: [
      "$0.6$",
      "$0.8$",
      "$0.75$",
      "$0.5$"
    ],
    correctIndex: 0,
    explanation: "Impedance $Z = \\sqrt{R^2 + X_L^2} = \\sqrt{60^2 + 80^2} = 100\\,\\Omega$. Power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{60}{100} = 0.6$."
  },
  {
    id: "D1-PHY-07-17",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Wattless Current",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "An AC circuit draws an RMS current of $10\\text{ A}$ from a $200\\text{ V}$ supply at a lagging power factor of $0.8$. The RMS value of the wattless component of current is:",
    options: [
      "$8\\text{ A}$",
      "$6\\text{ A}$",
      "$10\\text{ A}$",
      "$4\\text{ A}$"
    ],
    correctIndex: 1,
    explanation: "Given $\\cos\\phi = 0.8 \\Rightarrow \\sin\\phi = \\sqrt{1 - 0.8^2} = 0.6$. Wattless current component is $I_{\\text{rms}}\\sin\\phi = 10 \\times 0.6 = 6\\text{ A}$."
  },
  {
    id: "D1-PHY-07-18",
    subject: "physics",
    chapterId: "phy-7",
    topic: "RMS Value of Superposed AC",
    difficulty: "Tricky",
    source: "GUJCET PYQ Pattern",
    question: "The RMS value of an alternating current given by $I(t) = 3\\sin(\\omega t) + 4\\cos(\\omega t)\\text{ A}$ is:",
    options: [
      "$5\\text{ A}$",
      "$\\frac{7}{\\sqrt{2}}\\text{ A}$",
      "$\\frac{5}{\\sqrt{2}}\\text{ A}$",
      "$3.5\\text{ A}$"
    ],
    correctIndex: 2,
    explanation: "Writing $3\\sin(\\omega t) + 4\\cos(\\omega t) = 5\\sin(\\omega t + \\theta)$, the peak current is $I_0 = \\sqrt{3^2 + 4^2} = 5\\text{ A}$. Thus $I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}} = \\frac{5}{\\sqrt{2}}\\text{ A}$."
  },
  {
    id: "D1-PHY-07-19",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Transformers",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "A transformer works on the principle of:",
    options: [
      "Self-induction",
      "Joule heating",
      "Electrostatic induction",
      "Mutual induction"
    ],
    correctIndex: 3,
    explanation: "A transformer transfers electrical energy from a primary coil to a secondary coil via changing magnetic flux linked between them, which is mutual induction."
  },
  {
    id: "D1-PHY-07-20",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Transformers",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "An ideal step-down transformer has turns ratio $N_p : N_s = 20 : 1$. If the primary is connected to $220\\text{ V}$ AC and the secondary delivers $2\\text{ A}$ to a load, the primary current is:",
    options: [
      "$0.1\\text{ A}$",
      "$40\\text{ A}$",
      "$0.2\\text{ A}$",
      "$1.0\\text{ A}$"
    ],
    correctIndex: 0,
    explanation: "For an ideal transformer, $\\frac{I_p}{I_s} = \\frac{N_s}{N_p} \\Rightarrow I_p = 2 \\times \\frac{1}{20} = 0.1\\text{ A}$."
  },
  {
    id: "D1-PHY-07-21",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Transformer Efficiency",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A step-up transformer operates on a $220\\text{ V}$ line and supplies a load current of $2\\text{ A}$ at $1100\\text{ V}$. If the efficiency of the transformer is $80\\%$, the current drawn from the $220\\text{ V}$ supply is:",
    options: [
      "$10.0\\text{ A}$",
      "$12.5\\text{ A}$",
      "$8.0\\text{ A}$",
      "$15.0\\text{ A}$"
    ],
    correctIndex: 1,
    explanation: "Output power $P_{\\text{out}} = 1100 \\times 2 = 2200\\text{ W}$. Input power $P_{\\text{in}} = \\frac{P_{\\text{out}}}{\\eta} = \\frac{2200}{0.8} = 2750\\text{ W}$. Primary current $I_p = \\frac{2750}{220} = 12.5\\text{ A}$."
  },
  {
    id: "D1-PHY-07-22",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Energy Losses in Transformers",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Why is the soft-iron core of a transformer made of thin insulated laminations?",
    options: [
      "To reduce hysteresis loss",
      "To reduce flux leakage",
      "To reduce eddy current loss",
      "To reduce copper loss"
    ],
    correctIndex: 2,
    explanation: "Laminating the core increases electrical resistance across the core thickness, breaking up large eddy current loops and minimizing eddy current heating loss."
  },
  {
    id: "D1-PHY-07-23",
    subject: "physics",
    chapterId: "phy-7",
    topic: "High Voltage Transmission",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Electrical power is transmitted over long distances at very high voltages primarily because:",
    options: [
      "High voltage travels faster through cables",
      "Transformers work only at high voltage",
      "Line resistance decreases at high voltage",
      "It reduces current for the same power, minimizing $I^2 R$ heat loss"
    ],
    correctIndex: 3,
    explanation: "For a fixed power $P = VI$, stepping up voltage $V$ lowers line current $I = P/V$, reducing transmission line Joule loss $P_{\\text{loss}} = I^2 R = \\frac{P^2 R}{V^2}$."
  },
  {
    id: "D1-PHY-07-24",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Choke Coil / LR Circuit",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "An electric bulb and an air-core choke coil are connected in series to an AC mains supply. If a soft iron rod is inserted inside the choke coil, the brightness of the bulb will:",
    options: [
      "Decrease",
      "Increase",
      "Remain unaffected",
      "First increase then become zero"
    ],
    correctIndex: 0,
    explanation: "Inserting a soft iron core increases the inductance $L$ and hence inductive reactance $X_L = \\omega L$, increasing total impedance $Z$. This reduces the current, so the bulb glows dimmer."
  },
  {
    id: "D1-PHY-07-25",
    subject: "physics",
    chapterId: "phy-7",
    topic: "Transformers",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "A transformer cannot be used to step up or step down a steady DC voltage because:",
    options: [
      "DC destroys the insulation of the windings",
      "Steady DC produces constant magnetic flux, so no EMF is induced in the secondary",
      "DC cannot pass through a soft iron core",
      "Secondary resistance becomes infinite for DC"
    ],
    correctIndex: 1,
    explanation: "Steady DC produces a constant magnetic field and constant flux through the secondary coil ($d\\Phi/dt = 0$), so by Faraday's law, zero EMF is induced."
  },

  // ============================================================================
  // CHAPTER 8: ELECTROMAGNETIC WAVES (phy-8) — 25 Questions
  // ============================================================================
  {
    id: "D1-PHY-08-01",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Displacement Current",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "The SI unit and dimensional formula of displacement current $I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$ are identical to those of:",
    options: [
      "Electric flux",
      "Electric field",
      "Conduction electric current",
      "Magnetic flux"
    ],
    correctIndex: 2,
    explanation: "Displacement current has the SI unit ampere (A) and dimensional formula $[A^1]$, the same as conventional conduction current."
  },
  {
    id: "D1-PHY-08-02",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Displacement Current",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "A parallel-plate capacitor of capacitance $2\\,\\mu\\text{F}$ is being charged such that the potential difference across its plates increases at a rate of $10^5\\text{ V/s}$. The displacement current between the plates is:",
    options: [
      "$0.02\\text{ A}$",
      "$2.0\\text{ A}$",
      "$0.5\\text{ A}$",
      "$0.2\\text{ A}$"
    ],
    correctIndex: 3,
    explanation: "In a charging capacitor, $I_d = I_c = C\\frac{dV}{dt} = 2 \\times 10^{-6} \\times 10^5 = 0.2\\text{ A}$."
  },
  {
    id: "D1-PHY-08-03",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Displacement Current",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "The electric field between the plates of a parallel-plate capacitor of plate area $0.05\\text{ m}^2$ is changing at a rate of $4 \\times 10^{11}\\text{ V/(m}\\cdot\\text{s)}$. The displacement current between the plates is: ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$)",
    options: [
      "$0.177\\text{ A}$",
      "$1.77\\text{ A}$",
      "$0.354\\text{ A}$",
      "$0.0885\\text{ A}$"
    ],
    correctIndex: 0,
    explanation: "$I_d = \\varepsilon_0 A \\frac{dE}{dt} = 8.85 \\times 10^{-12} \\times 0.05 \\times 4 \\times 10^{11} = 8.85 \\times 0.02 = 0.177\\text{ A}$."
  },
  {
    id: "D1-PHY-08-04",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Sources of EM Waves",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "Electromagnetic waves are generated by:",
    options: [
      "Stationary electric charges",
      "Accelerated electric charges",
      "Charges moving with uniform velocity",
      "Static magnetic poles"
    ],
    correctIndex: 1,
    explanation: "According to Maxwell's theory, an accelerating charge radiates electromagnetic waves because it produces time-varying electric and magnetic fields."
  },
  {
    id: "D1-PHY-08-05",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Speed of EM Waves",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "Which of the following combinations represents the speed of electromagnetic waves in vacuum?",
    options: [
      "$\\sqrt{\\mu_0 \\varepsilon_0}$",
      "$\\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}$",
      "$\\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$",
      "$\\frac{1}{\\mu_0 \\varepsilon_0}$"
    ],
    correctIndex: 2,
    explanation: "From Maxwell's equations in free space, the speed of light is $c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3 \\times 10^8\\text{ m/s}$."
  },
  {
    id: "D1-PHY-08-06",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Speed of EM Waves in Medium",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "An electromagnetic wave propagates through a non-magnetic transparent medium ($\\mu_r = 1$) having relative permittivity $\\varepsilon_r = 2.25$. The speed of the wave in this medium is:",
    options: [
      "$1.5 \\times 10^8\\text{ m/s}$",
      "$2.5 \\times 10^8\\text{ m/s}$",
      "$1.33 \\times 10^8\\text{ m/s}$",
      "$2.0 \\times 10^8\\text{ m/s}$"
    ],
    correctIndex: 3,
    explanation: "$v = \\frac{c}{\\sqrt{\\mu_r \\varepsilon_r}} = \\frac{3 \\times 10^8}{\\sqrt{1 \\times 2.25}} = \\frac{3 \\times 10^8}{1.5} = 2.0 \\times 10^8\\text{ m/s}$."
  },
  {
    id: "D1-PHY-08-07",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Nature of EM Waves",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "In a plane electromagnetic wave travelling in vacuum, the phase difference between the oscillating electric field $\\vec{E}$ and magnetic field $\\vec{B}$ is:",
    options: [
      "$0$",
      "$\\frac{\\pi}{2}$",
      "$\\pi$",
      "$\\frac{\\pi}{4}$"
    ],
    correctIndex: 0,
    explanation: "In a plane EM wave, $\\vec{E}$ and $\\vec{B}$ attain their maxima and minima simultaneously at the same space-time points, so their phase difference is zero."
  },
  {
    id: "D1-PHY-08-08",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Direction of Propagation",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "A plane electromagnetic wave propagates along the $+z$ direction. At a given instant, the electric field $\\vec{E}$ points along the $+x$ direction. At that instant, the magnetic field $\\vec{B}$ points along:",
    options: [
      "$-y$ direction",
      "$+y$ direction",
      "$-x$ direction",
      "$+z$ direction"
    ],
    correctIndex: 1,
    explanation: "The direction of propagation is given by $\\vec{E} \\times \\vec{B}$. Since $\\hat{i} \\times \\hat{j} = \\hat{k}$, $\\vec{B}$ must point along the $+y$ direction."
  },
  {
    id: "D1-PHY-08-09",
    subject: "physics",
    chapterId: "phy-8",
    topic: "E/B Ratio",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "In a plane electromagnetic wave, the electric field oscillates sinusoidally with an amplitude of $48\\text{ V/m}$. The amplitude of the oscillating magnetic field is:",
    options: [
      "$1.6 \\times 10^{-8}\\text{ T}$",
      "$1.44 \\times 10^{10}\\text{ T}$",
      "$1.6 \\times 10^{-7}\\text{ T}$",
      "$6.25 \\times 10^{6}\\text{ T}$"
    ],
    correctIndex: 2,
    explanation: "$B_0 = \\frac{E_0}{c} = \\frac{48}{3 \\times 10^8} = 1.6 \\times 10^{-7}\\text{ T}$."
  },
  {
    id: "D1-PHY-08-10",
    subject: "physics",
    chapterId: "phy-8",
    topic: "EM Wave Equation",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "The electric field of a plane EM wave in vacuum is given by $E_y = 60\\sin(200\\pi x + 6\\pi \\times 10^{10} t)\\text{ V/m}$. Its wavelength and direction of propagation are:",
    options: [
      "$1\\text{ cm}$, $+x$ direction",
      "$2\\text{ cm}$, $-x$ direction",
      "$0.5\\text{ cm}$, $+x$ direction",
      "$1\\text{ cm}$, $-x$ direction"
    ],
    correctIndex: 3,
    explanation: "Comparing with $\\sin(kx + \\omega t)$, the $+$ sign indicates propagation along $-x$ direction. Here $k = 200\\pi\\text{ m}^{-1}$, so $\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi}{200\\pi} = 0.01\\text{ m} = 1\\text{ cm}$."
  },
  {
    id: "D1-PHY-08-11",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Energy Density",
    difficulty: "Tricky",
    source: "GUJCET PYQ Pattern",
    question: "In a plane electromagnetic wave travelling in free space, the ratio of average electric energy density $u_E$ to average magnetic energy density $u_B$ is:",
    options: [
      "$1 : 1$",
      "$c : 1$",
      "$1 : c$",
      "$2 : 1$"
    ],
    correctIndex: 0,
    explanation: "Since $E = cB$ and $c^2 = \\frac{1}{\\mu_0\\varepsilon_0}$, we have $u_E = \\frac{1}{2}\\varepsilon_0 E_{\\text{rms}}^2 = \\frac{1}{2}\\varepsilon_0 c^2 B_{\\text{rms}}^2 = \\frac{B_{\\text{rms}}^2}{2\\mu_0} = u_B$, so $u_E : u_B = 1 : 1$."
  },
  {
    id: "D1-PHY-08-12",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Energy Density",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "The RMS value of the electric field of light coming from the Sun is $720\\text{ N/C}$. The average total energy density of this electromagnetic wave is: ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$)",
    options: [
      "$2.29 \\times 10^{-6}\\text{ J/m}^3$",
      "$4.59 \\times 10^{-6}\\text{ J/m}^3$",
      "$6.37 \\times 10^{-9}\\text{ J/m}^3$",
      "$9.18 \\times 10^{-6}\\text{ J/m}^3$"
    ],
    correctIndex: 1,
    explanation: "Total average energy density $u_{\\text{avg}} = u_E + u_B = 2 u_E = \\varepsilon_0 E_{\\text{rms}}^2 = 8.85 \\times 10^{-12} \\times 720^2 \\approx 4.59 \\times 10^{-6}\\text{ J/m}^3$."
  },
  {
    id: "D1-PHY-08-13",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Momentum & Radiation Pressure",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Light with an energy flux of $18\\text{ W/cm}^2$ falls normally on a completely absorbing surface of area $20\\text{ cm}^2$ for $30\\text{ minutes}$. The total momentum delivered to the surface is:",
    options: [
      "$1.08 \\times 10^{-3}\\text{ kg}\\cdot\\text{m/s}$",
      "$4.32 \\times 10^{-3}\\text{ kg}\\cdot\\text{m/s}$",
      "$2.16 \\times 10^{-3}\\text{ kg}\\cdot\\text{m/s}$",
      "$6.48 \\times 10^{-3}\\text{ kg}\\cdot\\text{m/s}$"
    ],
    correctIndex: 2,
    explanation: "Total energy absorbed $U = I A t = 18 \\times 20 \\times (30 \\times 60) = 6.48 \\times 10^5\\text{ J}$. Momentum delivered $p = \\frac{U}{c} = \\frac{6.48 \\times 10^5}{3 \\times 10^8} = 2.16 \\times 10^{-3}\\text{ kg}\\cdot\\text{m/s}$."
  },
  {
    id: "D1-PHY-08-14",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Radiation Pressure",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A parallel beam of light of intensity $I$ is incident normally on a perfectly reflecting plane mirror. The radiation pressure exerted on the mirror is:",
    options: [
      "$\\frac{I}{c}$",
      "$\\frac{I}{2c}$",
      "$\\frac{3I}{c}$",
      "$\\frac{2I}{c}$"
    ],
    correctIndex: 3,
    explanation: "Upon perfect reflection at normal incidence, momentum reverses direction, doubling the momentum transfer per unit time per unit area; hence radiation pressure $P = \\frac{2I}{c}$."
  },
  {
    id: "D1-PHY-08-15",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Electromagnetic Spectrum",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "Which of the following gives the correct increasing order of wavelength in the electromagnetic spectrum?",
    options: [
      "Gamma rays < Ultraviolet rays < Infrared rays < Microwaves",
      "Microwaves < Infrared rays < Ultraviolet rays < Gamma rays",
      "Ultraviolet rays < Gamma rays < Infrared rays < Microwaves",
      "Gamma rays < Infrared rays < Ultraviolet rays < Microwaves"
    ],
    correctIndex: 0,
    explanation: "Wavelength increases from Gamma rays ($<10^{-3}\\text{ nm}$) $\\rightarrow$ UV ($1\\text{ nm}$–$400\\text{ nm}$) $\\rightarrow$ IR ($700\\text{ nm}$–$1\\text{ mm}$) $\\rightarrow$ Microwaves ($1\\text{ mm}$–$0.1\\text{ m}$)."
  },
  {
    id: "D1-PHY-08-16",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Applications of EM Waves",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "Which part of the electromagnetic spectrum is used in RADAR systems for aircraft navigation?",
    options: [
      "Ultraviolet rays",
      "Microwaves",
      "Infrared waves",
      "X-rays"
    ],
    correctIndex: 1,
    explanation: "Microwaves have short wavelengths suitable for directional beams and penetrate clouds/fog, making them ideal for RADAR systems."
  },
  {
    id: "D1-PHY-08-17",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Applications of EM Waves",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "Which electromagnetic waves play the primary role in maintaining Earth's warmth via the greenhouse effect?",
    options: [
      "Ultraviolet rays",
      "Gamma rays",
      "Infrared waves",
      "Radio waves"
    ],
    correctIndex: 2,
    explanation: "Greenhouse gases like $\\text{CO}_2$ and water vapour trap outgoing infrared radiation emitted by Earth's warm surface, keeping the lower atmosphere warm."
  },
  {
    id: "D1-PHY-08-18",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Electromagnetic Spectrum",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Which harmful solar radiation is largely absorbed by the ozone layer in Earth's upper atmosphere?",
    options: [
      "Infrared radiation",
      "Visible light",
      "Microwaves",
      "Ultraviolet radiation"
    ],
    correctIndex: 3,
    explanation: "Stratospheric ozone absorbs most of the harmful solar ultraviolet (UV) radiation, protecting living organisms."
  },
  {
    id: "D1-PHY-08-19",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Visible Spectrum",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "The approximate wavelength range of the visible spectrum to which the human eye is sensitive is:",
    options: [
      "$400\\text{ nm}$ to $700\\text{ nm}$",
      "$100\\text{ nm}$ to $400\\text{ nm}$",
      "$700\\text{ nm}$ to $1400\\text{ nm}$",
      "$1\\text{ nm}$ to $100\\text{ nm}$"
    ],
    correctIndex: 0,
    explanation: "Visible light spans roughly from violet ($\\sim 400\\text{ nm}$) to red ($\\sim 700\\text{ nm}$)."
  },
  {
    id: "D1-PHY-08-20",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Production of EM Waves",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "Which electromagnetic waves are produced when high-energy electrons are suddenly decelerated by striking a heavy metal target?",
    options: [
      "Microwaves",
      "X-rays",
      "Infrared rays",
      "Radio waves"
    ],
    correctIndex: 1,
    explanation: "X-rays are produced in an X-ray tube by bombarding a high-atomic-number metal target with fast-moving electrons."
  },
  {
    id: "D1-PHY-08-21",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Production of EM Waves",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Microwaves are commonly produced using special vacuum tubes and semiconductor devices such as:",
    options: [
      "LC oscillators with iron cores",
      "Incandescent tungsten lamps",
      "Klystrons, magnetrons, and Gunn diodes",
      "Nuclear reactors"
    ],
    correctIndex: 2,
    explanation: "Because microwaves have frequencies in the GHz range, they are generated by klystron valves, magnetrons, and Gunn diodes."
  },
  {
    id: "D1-PHY-08-22",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Electromagnetic Spectrum",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Which electromagnetic waves have the shortest wavelength and are emitted during radioactive nuclear reactions?",
    options: [
      "X-rays",
      "Ultraviolet rays",
      "Microwaves",
      "Gamma rays"
    ],
    correctIndex: 3,
    explanation: "Gamma ($\\gamma$) rays lie at the high-frequency, shortest-wavelength end of the EM spectrum and originate from nuclear transitions."
  },
  {
    id: "D1-PHY-08-23",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Intensity of EM Waves",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A $100\\text{ W}$ point bulb converts $5\\%$ of electrical energy into visible light emitted isotropically. The intensity of visible light at a distance of $1\\text{ m}$ from the bulb is:",
    options: [
      "$\\frac{5}{4\\pi}\\text{ W/m}^2$",
      "$\\frac{100}{4\\pi}\\text{ W/m}^2$",
      "$\\frac{5}{\\pi}\\text{ W/m}^2$",
      "$\\frac{5}{2\\pi}\\text{ W/m}^2$"
    ],
    correctIndex: 0,
    explanation: "Visible radiant power $P = 0.05 \\times 100 = 5\\text{ W}$. At distance $r = 1\\text{ m}$, intensity $I = \\frac{P}{4\\pi r^2} = \\frac{5}{4\\pi(1)^2} = \\frac{5}{4\\pi}\\text{ W/m}^2$."
  },
  {
    id: "D1-PHY-08-24",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Properties of EM Waves",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "Which of the following statements about electromagnetic waves is INCORRECT?",
    options: [
      "They are transverse in nature",
      "They are deflected by static electric and magnetic fields",
      "They travel in vacuum with speed $c$",
      "They carry both energy and momentum"
    ],
    correctIndex: 1,
    explanation: "Electromagnetic waves carry no net electric charge, so they are NOT deflected by external electric or magnetic fields."
  },
  {
    id: "D1-PHY-08-25",
    subject: "physics",
    chapterId: "phy-8",
    topic: "Ampere-Maxwell Law",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A parallel-plate capacitor with circular plates of radius $R$ is being charged by a constant current $I$. The magnetic field at a point between the plates at radial distance $r < R$ from the axis is:",
    options: [
      "$\\frac{\\mu_0 I}{2\\pi r}$",
      "$\\frac{\\mu_0 I}{2\\pi R}$",
      "$\\frac{\\mu_0 I r}{2\\pi R^2}$",
      "Zero"
    ],
    correctIndex: 2,
    explanation: "Enclosed displacement current inside radius $r$ is $I_{d,\\text{enc}} = I\\frac{\\pi r^2}{\\pi R^2} = I\\frac{r^2}{R^2}$. By Ampere-Maxwell law, $B(2\\pi r) = \\mu_0 I\\frac{r^2}{R^2} \\Rightarrow B = \\frac{\\mu_0 I r}{2\\pi R^2}$."
  },

  // ============================================================================
  // CHAPTER 9: RAY OPTICS AND OPTICAL INSTRUMENTS (phy-9) — 25 Questions
  // ============================================================================
  {
    id: "D1-PHY-09-01",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Spherical Mirrors",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "An object is placed at a distance of $30\\text{ cm}$ in front of a concave mirror of focal length $20\\text{ cm}$. The image formed is:",
    options: [
      "Virtual, $60\\text{ cm}$ behind the mirror",
      "Real, $12\\text{ cm}$ in front of the mirror",
      "Virtual, $12\\text{ cm}$ behind the mirror",
      "Real, $60\\text{ cm}$ in front of the mirror"
    ],
    correctIndex: 3,
    explanation: "Using $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ with $u = -30\\text{ cm}$ and $f = -20\\text{ cm}$: $\\frac{1}{v} = -\\frac{1}{20} + \\frac{1}{30} = -\\frac{1}{60} \\Rightarrow v = -60\\text{ cm}$ (real, inverted, $60\\text{ cm}$ in front)."
  },
  {
    id: "D1-PHY-09-02",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Spherical Mirrors",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A convex mirror of focal length $15\\text{ cm}$ forms an image whose linear size is one-third the size of the object. The distance of the object from the mirror is:",
    options: [
      "$30\\text{ cm}$",
      "$45\\text{ cm}$",
      "$15\\text{ cm}$",
      "$60\\text{ cm}$"
    ],
    correctIndex: 0,
    explanation: "For a convex mirror, image is virtual and erect, so $m = +\\frac{1}{3} = -\\frac{v}{u} \\Rightarrow v = -\\frac{u}{3}$. Substituting into $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ gives $-\\frac{3}{u} + \\frac{1}{u} = \\frac{1}{15} \\Rightarrow u = -30\\text{ cm}$."
  },
  {
    id: "D1-PHY-09-03",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Refraction & Apparent Depth",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "A tank is filled with water ($n = 4/3$) to a height of $16\\text{ cm}$. When viewed normally from above, the apparent depth of a needle lying at the bottom of the tank is:",
    options: [
      "$10\\text{ cm}$",
      "$12\\text{ cm}$",
      "$21.3\\text{ cm}$",
      "$8\\text{ cm}$"
    ],
    correctIndex: 1,
    explanation: "Apparent depth $d_{\\text{app}} = \\frac{d_{\\text{real}}}{n} = \\frac{16}{4/3} = 12\\text{ cm}$."
  },
  {
    id: "D1-PHY-09-04",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Total Internal Reflection",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "If the critical angle for a glass-air interface is $45^\\circ$, the refractive index of the glass is:",
    options: [
      "$1.5$",
      "$2$",
      "$\\sqrt{2}$",
      "$\\frac{1}{\\sqrt{2}}$"
    ],
    correctIndex: 2,
    explanation: "At critical angle $i_c = 45^\\circ$, $\\sin i_c = \\frac{1}{n} \\Rightarrow n = \\frac{1}{\\sin 45^\\circ} = \\sqrt{2}$."
  },
  {
    id: "D1-PHY-09-05",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Total Internal Reflection",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A point source of light is placed at the bottom of a tank filled to depth $h$ with a liquid of refractive index $\\sqrt{2}$. The radius of the circular patch on the liquid surface through which light emerges into air is:",
    options: [
      "$\\frac{h}{\\sqrt{2}}$",
      "$\\sqrt{2} h$",
      "$2h$",
      "$h$"
    ],
    correctIndex: 3,
    explanation: "$\\sin i_c = \\frac{1}{n} = \\frac{1}{\\sqrt{2}} \\Rightarrow i_c = 45^\\circ$. Radius of the circular exit patch is $r = h \\tan i_c = h \\tan 45^\\circ = h$."
  },
  {
    id: "D1-PHY-09-06",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Total Internal Reflection",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Optical fibres transmit light signals over long distances with negligible attenuation using the principle of:",
    options: [
      "Total internal reflection",
      "Diffraction",
      "Polarisation",
      "Dispersion"
    ],
    correctIndex: 0,
    explanation: "Optical fibres consist of a high-index core surrounded by a lower-index cladding, guiding light via repeated total internal reflections."
  },
  {
    id: "D1-PHY-09-07",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Refraction at Spherical Surface",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "Light from a point source in air ($n_1 = 1$) falls on a convex spherical glass surface ($n_2 = 1.5$, radius of curvature $R = 20\\text{ cm}$). If the source is $100\\text{ cm}$ in front of the glass surface, at what distance inside the glass is the image formed?",
    options: [
      "$50\\text{ cm}$",
      "$100\\text{ cm}$",
      "$150\\text{ cm}$",
      "$200\\text{ cm}$"
    ],
    correctIndex: 1,
    explanation: "Using $\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$ with $u = -100\\text{ cm}, R = +20\\text{ cm}$: $\\frac{1.5}{v} + \\frac{1}{100} = \\frac{0.5}{20} = \\frac{1}{40} \\Rightarrow \\frac{1.5}{v} = \\frac{3}{200} \\Rightarrow v = +100\\text{ cm}$."
  },
  {
    id: "D1-PHY-09-08",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Lens Maker's Formula",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "A biconvex lens made of glass ($n = 1.5$) has radii of curvature $20\\text{ cm}$ and $20\\text{ cm}$. Its focal length in air is:",
    options: [
      "$10\\text{ cm}$",
      "$40\\text{ cm}$",
      "$20\\text{ cm}$",
      "$30\\text{ cm}$"
    ],
    correctIndex: 2,
    explanation: "$\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = (1.5 - 1)\\left(\\frac{1}{20} - \\frac{1}{-20}\\right) = 0.5 \\times \\frac{2}{20} = \\frac{1}{20} \\Rightarrow f = +20\\text{ cm}$."
  },
  {
    id: "D1-PHY-09-09",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Lens in a Liquid",
    difficulty: "Tricky",
    source: "GUJCET PYQ Pattern",
    question: "A convex lens of glass ($n_g = 1.5$) has a focal length of $20\\text{ cm}$ in air. When immersed completely in a transparent liquid of refractive index $n_l = 1.6$, the lens behaves as a:",
    options: [
      "Converging lens of focal length $160\\text{ cm}$",
      "Converging lens of focal length $80\\text{ cm}$",
      "Diverging lens of focal length $80\\text{ cm}$",
      "Diverging lens of focal length $160\\text{ cm}$"
    ],
    correctIndex: 3,
    explanation: "$\\frac{f_l}{f_a} = \\frac{n_g - 1}{(n_g/n_l) - 1} = \\frac{0.5}{(1.5/1.6) - 1} = \\frac{0.5}{-0.1/1.6} = -8 \\Rightarrow f_l = -160\\text{ cm}$, so it acts as a diverging lens of focal length $160\\text{ cm}$."
  },
  {
    id: "D1-PHY-09-10",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Lens in Water",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A convex glass lens ($n_g = 1.5$) has focal length $20\\text{ cm}$ in air. When immersed in water ($n_w = 4/3$), its new focal length becomes:",
    options: [
      "$80\\text{ cm}$",
      "$40\\text{ cm}$",
      "$60\\text{ cm}$",
      "$20\\text{ cm}$"
    ],
    correctIndex: 0,
    explanation: "$f_w = f_a \\cdot \\frac{n_g - 1}{(n_g / n_w) - 1} = 20 \\times \\frac{0.5}{(1.5 \\times 3/4) - 1} = 20 \\times \\frac{0.5}{9/8 - 1} = 20 \\times 4 = 80\\text{ cm}$."
  },
  {
    id: "D1-PHY-09-11",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Combination of Thin Lenses",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "Two thin lenses of powers $+4.0\\text{ D}$ and $-1.5\\text{ D}$ are placed in contact coaxially. The focal length of the combination is:",
    options: [
      "$+25\\text{ cm}$",
      "$+40\\text{ cm}$",
      "$-40\\text{ cm}$",
      "$+50\\text{ cm}$"
    ],
    correctIndex: 1,
    explanation: "Net power $P = P_1 + P_2 = 4.0 - 1.5 = +2.5\\text{ D}$. Focal length $f = \\frac{1}{P} = \\frac{1}{2.5} = 0.4\\text{ m} = +40\\text{ cm}$."
  },
  {
    id: "D1-PHY-09-12",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Image Formation by Lenses",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A convex lens forms a sharp real image of a candle flame on a screen. If the upper half of the lens is covered with opaque black paper:",
    options: [
      "The upper half of the image disappears",
      "The lower half of the image disappears",
      "The complete image is formed with reduced brightness",
      "No image is formed on the screen"
    ],
    correctIndex: 2,
    explanation: "Every part of the lens forms a complete image of the object. Blocking half the aperture reduces the light energy transmitted, so the full image remains intact with half the intensity."
  },
  {
    id: "D1-PHY-09-13",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Cutting a Lens",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "An equiconvex lens of focal length $20\\text{ cm}$ is cut along a plane perpendicular to its principal axis into two identical plano-convex lenses. The focal length of each plano-convex lens is:",
    options: [
      "$10\\text{ cm}$",
      "$20\\text{ cm}$",
      "$30\\text{ cm}$",
      "$40\\text{ cm}$"
    ],
    correctIndex: 3,
    explanation: "For the equiconvex lens, $\\frac{1}{f} = \\frac{2(n-1)}{R}$. For each plano-convex half ($R_2 = \\infty$), $\\frac{1}{f'} = \\frac{n-1}{R} = \\frac{1}{2f} \\Rightarrow f' = 2f = 40\\text{ cm}$."
  },
  {
    id: "D1-PHY-09-14",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Prism Formula",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "For an equilateral glass prism ($A = 60^\\circ$), the angle of minimum deviation is $\\delta_m = 30^\\circ$. The refractive index of the prism material is:",
    options: [
      "$\\sqrt{2}$",
      "$1.5$",
      "$\\sqrt{3}$",
      "$1.33$"
    ],
    correctIndex: 0,
    explanation: "$n = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\frac{1/\\sqrt{2}}{1/2} = \\sqrt{2}$."
  },
  {
    id: "D1-PHY-09-15",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Refraction through Prism",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "When a light ray passes symmetrically (at minimum deviation) through an equilateral prism of angle $A = 60^\\circ$, the angle of refraction inside the prism at the first face is:",
    options: [
      "$60^\\circ$",
      "$30^\\circ$",
      "$45^\\circ$",
      "$15^\\circ$"
    ],
    correctIndex: 1,
    explanation: "At minimum deviation, $r_1 = r_2 = r$, and $r_1 + r_2 = A \\Rightarrow r = \\frac{A}{2} = \\frac{60^\\circ}{2} = 30^\\circ$."
  },
  {
    id: "D1-PHY-09-16",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Thin Prism",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A thin prism of refracting angle $6^\\circ$ is made of glass of refractive index $1.5$. The deviation produced by this prism is:",
    options: [
      "$1.5^\\circ$",
      "$6^\\circ$",
      "$3^\\circ$",
      "$9^\\circ$"
    ],
    correctIndex: 2,
    explanation: "For a thin prism, $\\delta = (n - 1)A = (1.5 - 1) \\times 6^\\circ = 3^\\circ$."
  },
  {
    id: "D1-PHY-09-17",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Refraction through Prism",
    difficulty: "Tricky",
    source: "GUJCET PYQ Pattern",
    question: "A ray of light is incident at $45^\\circ$ on one face of a prism of refracting angle $A = 75^\\circ$ and refractive index $n = \\sqrt{2}$. The total angle of deviation produced by the prism is:",
    options: [
      "$30^\\circ$",
      "$45^\\circ$",
      "$75^\\circ$",
      "$60^\\circ$"
    ],
    correctIndex: 3,
    explanation: "By Snell's law, $\\sin 45^\\circ = \\sqrt{2}\\sin r_1 \\Rightarrow r_1 = 30^\\circ$. Then $r_2 = A - r_1 = 75^\\circ - 30^\\circ = 45^\\circ$. At the second face, $\\sin e = \\sqrt{2}\\sin 45^\\circ = 1 \\Rightarrow e = 90^\\circ$. Hence $\\delta = i + e - A = 45^\\circ + 90^\\circ - 75^\\circ = 60^\\circ$."
  },
  {
    id: "D1-PHY-09-18",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Simple Microscope",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "A simple microscope uses a convex lens of focal length $5\\text{ cm}$. Its magnifying power when the final image is formed at the least distance of distinct vision ($D = 25\\text{ cm}$) is:",
    options: [
      "$6$",
      "$5$",
      "$4$",
      "$25$"
    ],
    correctIndex: 0,
    explanation: "When the image is at $D$, $m = 1 + \\frac{D}{f} = 1 + \\frac{25}{5} = 6$."
  },
  {
    id: "D1-PHY-09-19",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Compound Microscope",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A compound microscope has an objective of focal length $2\\text{ cm}$, an eyepiece of focal length $5\\text{ cm}$, and a tube length of $20\\text{ cm}$. Its approximate magnifying power when the final image is at infinity ($D = 25\\text{ cm}$) is:",
    options: [
      "$40$",
      "$50$",
      "$60$",
      "$25$"
    ],
    correctIndex: 1,
    explanation: "For final image at infinity, $m \\approx \\frac{L}{f_o}\\cdot\\frac{D}{f_e} = \\frac{20}{2} \\times \\frac{25}{5} = 10 \\times 5 = 50$."
  },
  {
    id: "D1-PHY-09-20",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Astronomical Telescope",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "An astronomical refracting telescope in normal adjustment has an objective of focal length $100\\text{ cm}$ and an eyepiece of focal length $5\\text{ cm}$. Its magnifying power and tube length are respectively:",
    options: [
      "$20, 95\\text{ cm}$",
      "$500, 105\\text{ cm}$",
      "$20, 105\\text{ cm}$",
      "$25, 100\\text{ cm}$"
    ],
    correctIndex: 2,
    explanation: "In normal adjustment (final image at infinity), magnifying power $m = \\frac{f_o}{f_e} = \\frac{100}{5} = 20$, and tube length $L = f_o + f_e = 100 + 5 = 105\\text{ cm}$."
  },
  {
    id: "D1-PHY-09-21",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Reflecting Telescope",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Which is a major advantage of a reflecting telescope over a refracting telescope?",
    options: [
      "Higher chromatic aberration",
      "Greater absorption of light in glass",
      "Smaller aperture size",
      "Complete freedom from chromatic aberration"
    ],
    correctIndex: 3,
    explanation: "Since reflection laws do not depend on wavelength, a mirror objective eliminates chromatic aberration completely and can also eliminate spherical aberration using a parabolic profile."
  },
  {
    id: "D1-PHY-09-22",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Displacement Method for Lens",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A luminous object and a screen are separated by $100\\text{ cm}$. A convex lens of focal length $21\\text{ cm}$ forms a sharp real image on the screen for two positions of the lens. The distance between these two positions is:",
    options: [
      "$40\\text{ cm}$",
      "$20\\text{ cm}$",
      "$50\\text{ cm}$",
      "$60\\text{ cm}$"
    ],
    correctIndex: 0,
    explanation: "By the displacement method, $d = \\sqrt{D^2 - 4Df} = \\sqrt{100^2 - 4(100)(21)} = \\sqrt{10000 - 8400} = \\sqrt{1600} = 40\\text{ cm}$."
  },
  {
    id: "D1-PHY-09-23",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Power of Lens Combination",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "A convex lens of focal length $25\\text{ cm}$ is placed in contact with a concave lens of focal length $50\\text{ cm}$. The net power of the combination is:",
    options: [
      "$+6\\text{ D}$",
      "$+2\\text{ D}$",
      "$-2\\text{ D}$",
      "$+4\\text{ D}$"
    ],
    correctIndex: 1,
    explanation: "$P_1 = \\frac{100}{25} = +4\\text{ D}$ and $P_2 = -\\frac{100}{50} = -2\\text{ D}$. Net power $P = P_1 + P_2 = +2\\text{ D}$."
  },
  {
    id: "D1-PHY-09-24",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Apparent Depth",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "An air bubble inside a glass slab ($n = 1.5$) appears at a depth of $6\\text{ cm}$ when viewed normally from one face, and at $4\\text{ cm}$ when viewed from the opposite parallel face. The actual thickness of the glass slab is:",
    options: [
      "$10\\text{ cm}$",
      "$12\\text{ cm}$",
      "$15\\text{ cm}$",
      "$20\\text{ cm}$"
    ],
    correctIndex: 2,
    explanation: "Actual depths from the two faces are $n d_1$ and $n d_2$. Total thickness $t = n(d_1 + d_2) = 1.5(6 + 4) = 15\\text{ cm}$."
  },
  {
    id: "D1-PHY-09-25",
    subject: "physics",
    chapterId: "phy-9",
    topic: "Plane Mirror Reflection",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A plane mirror moves directly towards a stationary object at a speed of $5\\text{ m/s}$. The speed of the image relative to the stationary object is:",
    options: [
      "$5\\text{ m/s}$",
      "$2.5\\text{ m/s}$",
      "$15\\text{ m/s}$",
      "$10\\text{ m/s}$"
    ],
    correctIndex: 3,
    explanation: "If the mirror is at distance $x$ from the stationary object, the image is at $2x$ from the object. Thus $\\frac{d(2x)}{dt} = 2\\frac{dx}{dt} = 2 \\times 5 = 10\\text{ m/s}$ towards the object."
  },

  // ============================================================================
  // CHAPTER 10: WAVE OPTICS (phy-10) — 25 Questions
  // ============================================================================
  {
    id: "D1-PHY-10-01",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Huygens' Principle",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "What is the shape of the wavefront emerging from a point source of light at a finite distance in a homogeneous, isotropic medium?",
    options: [
      "Spherical",
      "Cylindrical",
      "Planar",
      "Elliptical"
    ],
    correctIndex: 0,
    explanation: "Light travels with equal speed in all directions in an isotropic medium, so all points reached at time $t$ lie on a sphere centred at the point source."
  },
  {
    id: "D1-PHY-10-02",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Wavefront",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "According to wave theory, the phase difference between any two points lying on the same wavefront is:",
    options: [
      "$\\pi$",
      "Zero",
      "$\\frac{\\pi}{2}$",
      "$2\\pi$"
    ],
    correctIndex: 1,
    explanation: "By definition, a wavefront is a locus of all points in the medium oscillating in the same phase, so the phase difference between any two points on it is zero."
  },
  {
    id: "D1-PHY-10-03",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Refraction of Light Waves",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "Monochromatic light of wavelength $600\\text{ nm}$ in air enters glass of refractive index $1.5$. Its wavelength and frequency inside the glass are respectively:",
    options: [
      "$600\\text{ nm}, 5 \\times 10^{14}\\text{ Hz}$",
      "$900\\text{ nm}, 3.3 \\times 10^{14}\\text{ Hz}$",
      "$400\\text{ nm}, 5 \\times 10^{14}\\text{ Hz}$",
      "$400\\text{ nm}, 7.5 \\times 10^{14}\\text{ Hz}$"
    ],
    correctIndex: 2,
    explanation: "Frequency remains unchanged upon refraction: $f = \\frac{c}{\\lambda} = \\frac{3 \\times 10^8}{600 \\times 10^{-9}} = 5 \\times 10^{14}\\text{ Hz}$. Wavelength decreases to $\\lambda' = \\frac{\\lambda}{n} = \\frac{600}{1.5} = 400\\text{ nm}$."
  },
  {
    id: "D1-PHY-10-04",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Interference Intensity",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "Two coherent monochromatic beams of light of intensities $I$ and $4I$ interfere. The maximum and minimum intensities in the resulting pattern are respectively:",
    options: [
      "$5I$ and $3I$",
      "$9I$ and $3I$",
      "$5I$ and $I$",
      "$9I$ and $I$"
    ],
    correctIndex: 3,
    explanation: "$I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2 = (\\sqrt{I} + 2\\sqrt{I})^2 = 9I$, and $I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2 = (\\sqrt{I} - 2\\sqrt{I})^2 = I$."
  },
  {
    id: "D1-PHY-10-05",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Interference Amplitude Ratio",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "In an interference pattern, the ratio of maximum intensity to minimum intensity is $25 : 9$. What is the ratio of the amplitudes of the two interfering waves?",
    options: [
      "$4 : 1$",
      "$5 : 3$",
      "$16 : 1$",
      "$8 : 1$"
    ],
    correctIndex: 0,
    explanation: "$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2 = \\frac{25}{9} \\Rightarrow \\frac{a_1 + a_2}{a_1 - a_2} = \\frac{5}{3} \\Rightarrow 3a_1 + 3a_2 = 5a_1 - 5a_2 \\Rightarrow \\frac{a_1}{a_2} = \\frac{4}{1}$."
  },
  {
    id: "D1-PHY-10-06",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Interference & Path Difference",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Two coherent light waves, each of intensity $I_0$, interfere at a point on a screen where their path difference is $\\lambda/3$. The resultant intensity at that point is:",
    options: [
      "$2I_0$",
      "$I_0$",
      "$3I_0$",
      "$4I_0$"
    ],
    correctIndex: 1,
    explanation: "Phase difference $\\phi = \\frac{2\\pi}{\\lambda}\\cdot\\frac{\\lambda}{3} = \\frac{2\\pi}{3}$. Resultant intensity $I = 4I_0\\cos^2(\\phi/2) = 4I_0\\cos^2(\\pi/3) = 4I_0(1/4) = I_0$."
  },
  {
    id: "D1-PHY-10-07",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Young's Double Slit Experiment",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "In Young's double slit experiment, if the separation between the two slits is halved and the distance between the slits and the screen is doubled, the fringe width becomes:",
    options: [
      "Unchanged",
      "Double",
      "Four times",
      "One-fourth"
    ],
    correctIndex: 2,
    explanation: "Fringe width $\\beta = \\frac{\\lambda D}{d}$. With $D' = 2D$ and $d' = d/2$, $\\beta' = \\frac{\\lambda (2D)}{d/2} = 4\\beta$."
  },
  {
    id: "D1-PHY-10-08",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Young's Double Slit Experiment",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "In Young's double slit experiment, the slits are $0.2\\text{ mm}$ apart and the screen is placed $1.5\\text{ m}$ away. If the distance of the fourth bright fringe from the central bright fringe is $1.8\\text{ cm}$, the wavelength of light used is:",
    options: [
      "$450\\text{ nm}$",
      "$500\\text{ nm}$",
      "$720\\text{ nm}$",
      "$600\\text{ nm}$"
    ],
    correctIndex: 3,
    explanation: "$y_4 = \\frac{4\\lambda D}{d} \\Rightarrow \\lambda = \\frac{y_4 d}{4 D} = \\frac{1.8 \\times 10^{-2} \\times 0.2 \\times 10^{-3}}{4 \\times 1.5} = 6 \\times 10^{-7}\\text{ m} = 600\\text{ nm}$."
  },
  {
    id: "D1-PHY-10-09",
    subject: "physics",
    chapterId: "phy-10",
    topic: "YDSE in Liquid Medium",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A Young's double slit setup produces fringes of width $1.2\\text{ mm}$ in air. If the entire apparatus is immersed in water ($n = 4/3$), the new fringe width will be:",
    options: [
      "$0.9\\text{ mm}$",
      "$1.6\\text{ mm}$",
      "$1.2\\text{ mm}$",
      "$0.6\\text{ mm}$"
    ],
    correctIndex: 0,
    explanation: "In a medium of refractive index $n$, wavelength becomes $\\lambda/n$, so fringe width $\\beta' = \\frac{\\beta}{n} = \\frac{1.2}{4/3} = 0.9\\text{ mm}$."
  },
  {
    id: "D1-PHY-10-10",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Angular Fringe Width",
    difficulty: "Tricky",
    source: "GUJCET PYQ Pattern",
    question: "In a double-slit experiment, the angular width of a fringe is $0.2^\\circ$ on a screen $1\\text{ m}$ away. If the entire experimental apparatus is immersed in water ($n = 4/3$), the new angular width of the fringe will be:",
    options: [
      "$0.2^\\circ$",
      "$0.15^\\circ$",
      "$0.27^\\circ$",
      "$0.10^\\circ$"
    ],
    correctIndex: 1,
    explanation: "Angular fringe width $\\theta = \\frac{\\lambda}{d}$. In water, $\\lambda' = \\frac{\\lambda}{n}$, so $\\theta' = \\frac{\\theta}{n} = \\frac{0.2^\\circ}{4/3} = 0.15^\\circ$."
  },
  {
    id: "D1-PHY-10-11",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Coincidence of Fringes in YDSE",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Light consisting of two wavelengths $\\lambda_1 = 600\\text{ nm}$ and $\\lambda_2 = 450\\text{ nm}$ is used in a YDSE with $d = 1\\text{ mm}$ and $D = 1\\text{ m}$. The least distance from the central maximum where bright fringes of both wavelengths coincide is:",
    options: [
      "$0.9\\text{ mm}$",
      "$2.4\\text{ mm}$",
      "$1.8\\text{ mm}$",
      "$3.6\\text{ mm}$"
    ],
    correctIndex: 2,
    explanation: "Coincidence occurs when $n_1 \\lambda_1 = n_2 \\lambda_2 \\Rightarrow \\frac{n_1}{n_2} = \\frac{450}{600} = \\frac{3}{4}$. Least $n_1 = 3$, giving $y = \\frac{3 \\lambda_1 D}{d} = \\frac{3 \\times 600 \\times 10^{-9} \\times 1}{10^{-3}} = 1.8\\text{ mm}$."
  },
  {
    id: "D1-PHY-10-12",
    subject: "physics",
    chapterId: "phy-10",
    topic: "YDSE with White Light",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "When monochromatic light in Young's double slit experiment is replaced by white light, what is observed at the centre of the screen?",
    options: [
      "Complete darkness",
      "A central violet fringe",
      "Uniform white illumination everywhere",
      "A central white fringe bordered by a few coloured fringes"
    ],
    correctIndex: 3,
    explanation: "At the central point, path difference is zero for all wavelengths, so all colours interfere constructively to form a white fringe surrounded by a few coloured fringes."
  },
  {
    id: "D1-PHY-10-13",
    subject: "physics",
    chapterId: "phy-10",
    topic: "YDSE Dark Fringes",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "In Young's double slit experiment, what is the phase difference between the two interfering waves at the position of the 3rd dark fringe from the central maximum?",
    options: [
      "$5\\pi\\text{ rad}$",
      "$3\\pi\\text{ rad}$",
      "$6\\pi\\text{ rad}$",
      "$2.5\\pi\\text{ rad}$"
    ],
    correctIndex: 0,
    explanation: "The $n$-th dark fringe occurs at path difference $(2n - 1)\\frac{\\lambda}{2}$. For $n = 3$, $\\Delta x = \\frac{5\\lambda}{2}$, corresponding to phase difference $\\phi = \\frac{2\\pi}{\\lambda}\\cdot\\frac{5\\lambda}{2} = 5\\pi\\text{ rad}$."
  },
  {
    id: "D1-PHY-10-14",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Single-Slit Diffraction",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "In Fraunhofer diffraction due to a single slit of width $a$, the angular position $\\theta$ of the first minimum for wavelength $\\lambda$ satisfies:",
    options: [
      "$a\\sin\\theta = \\frac{\\lambda}{2}$",
      "$a\\sin\\theta = \\lambda$",
      "$a\\sin\\theta = \\frac{3\\lambda}{2}$",
      "$a\\cos\\theta = \\lambda$"
    ],
    correctIndex: 1,
    explanation: "Minima in single-slit diffraction occur at $a\\sin\\theta = n\\lambda$ ($n = 1, 2, 3, \\dots$); hence the first minimum is at $a\\sin\\theta = \\lambda$."
  },
  {
    id: "D1-PHY-10-15",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Single-Slit Diffraction",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "Light of wavelength $500\\text{ nm}$ is incident normally on a single slit of width $0.25\\text{ mm}$. The linear width of the central diffraction maximum on a screen placed $2\\text{ m}$ away is:",
    options: [
      "$4\\text{ mm}$",
      "$2\\text{ mm}$",
      "$8\\text{ mm}$",
      "$16\\text{ mm}$"
    ],
    correctIndex: 2,
    explanation: "Width of central maximum $W = \\frac{2\\lambda D}{a} = \\frac{2 \\times 500 \\times 10^{-9} \\times 2}{0.25 \\times 10^{-3}} = \\frac{2 \\times 10^{-6}}{0.25 \\times 10^{-3}} = 8 \\times 10^{-3}\\text{ m} = 8\\text{ mm}$."
  },
  {
    id: "D1-PHY-10-16",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Single-Slit Diffraction",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "If the slit width $a$ in a single-slit diffraction experiment is doubled while keeping wavelength and screen distance fixed, the angular width of the central maximum:",
    options: [
      "Doubles",
      "Becomes four times",
      "Remains unchanged",
      "Halves"
    ],
    correctIndex: 3,
    explanation: "Angular width of the central maximum is $2\\theta = \\frac{2\\lambda}{a}$, which is inversely proportional to slit width $a$. Doubling $a$ halves the angular width."
  },
  {
    id: "D1-PHY-10-17",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Polarisation",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Which optical phenomenon confirms the transverse nature of light waves?",
    options: [
      "Polarisation",
      "Interference",
      "Diffraction",
      "Refraction"
    ],
    correctIndex: 0,
    explanation: "Interference, diffraction, and refraction occur in both longitudinal and transverse waves, whereas polarisation is exhibited exclusively by transverse waves."
  },
  {
    id: "D1-PHY-10-18",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Polaroids",
    difficulty: "Easy",
    source: "GUJCET PYQ Pattern",
    question: "Unpolarised light of intensity $I_0$ is incident on an ideal polaroid sheet. The intensity of the transmitted linearly polarised light is:",
    options: [
      "$I_0$",
      "$\\frac{I_0}{2}$",
      "$\\frac{I_0}{4}$",
      "Zero"
    ],
    correctIndex: 1,
    explanation: "Since the average value of $\\cos^2\\theta$ over all orientations of the electric field in unpolarised light is $\\frac{1}{2}$, the transmitted intensity is $\\frac{I_0}{2}$."
  },
  {
    id: "D1-PHY-10-19",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Malus' Law",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "Unpolarised light of intensity $I_0$ passes successively through two polaroids whose pass-axes are inclined at $60^\\circ$ to each other. The intensity of the emergent light is:",
    options: [
      "$\\frac{I_0}{4}$",
      "$\\frac{3I_0}{8}$",
      "$\\frac{I_0}{8}$",
      "$\\frac{I_0}{16}$"
    ],
    correctIndex: 2,
    explanation: "After the first polaroid, $I_1 = \\frac{I_0}{2}$. By Malus' law, after the second polaroid, $I_2 = I_1\\cos^2 60^\\circ = \\frac{I_0}{2} \\times \\left(\\frac{1}{2}\\right)^2 = \\frac{I_0}{8}$."
  },
  {
    id: "D1-PHY-10-20",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Malus' Law",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Two polaroids $P_1$ and $P_2$ are crossed (axes at $90^\\circ$). A third polaroid $P_3$ is placed between them with its pass-axis at $45^\\circ$ to both. If unpolarised light of intensity $I_0$ is incident on $P_1$, the intensity emerging from $P_2$ is:",
    options: [
      "Zero",
      "$\\frac{I_0}{4}$",
      "$\\frac{I_0}{16}$",
      "$\\frac{I_0}{8}$"
    ],
    correctIndex: 3,
    explanation: "After $P_1$: $I_1 = \\frac{I_0}{2}$. After $P_3$: $I_3 = \\frac{I_0}{2}\\cos^2 45^\\circ = \\frac{I_0}{4}$. After $P_2$: $I_2 = \\frac{I_0}{4}\\cos^2 45^\\circ = \\frac{I_0}{8}$."
  },
  {
    id: "D1-PHY-10-21",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Huygens' Principle & Refraction",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "According to Huygens' wave theory, when a light wave passes from a rarer medium to a denser medium:",
    options: [
      "Both speed and wavelength decrease, while frequency remains unchanged",
      "Speed decreases and frequency decreases, while wavelength remains unchanged",
      "Speed increases and wavelength increases, while frequency remains unchanged",
      "Speed decreases and wavelength increases"
    ],
    correctIndex: 0,
    explanation: "In a denser medium ($n > 1$), wave speed $v = c/n$ and wavelength $\\lambda' = \\lambda/n$ both decrease, while frequency $f$ stays constant."
  },
  {
    id: "D1-PHY-10-22",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Fresnel Distance",
    difficulty: "Moderate",
    source: "GUJCET PYQ Pattern",
    question: "For what distance is ray optics a good approximation when the aperture is $3\\text{ mm}$ wide and the wavelength of light is $500\\text{ nm}$?",
    options: [
      "$9\\text{ m}$",
      "$18\\text{ m}$",
      "$36\\text{ m}$",
      "$6\\text{ m}$"
    ],
    correctIndex: 1,
    explanation: "Fresnel distance $z_F = \\frac{a^2}{\\lambda} = \\frac{(3 \\times 10^{-3})^2}{500 \\times 10^{-9}} = \\frac{9 \\times 10^{-6}}{5 \\times 10^{-7}} = 18\\text{ m}$."
  },
  {
    id: "D1-PHY-10-23",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Coherent Sources",
    difficulty: "Easy",
    source: "Self-Made GUJCET 2027 Daily",
    question: "Sustained interference fringes are NOT observed with light from two independent sodium lamps because:",
    options: [
      "Sodium lamps emit white light",
      "Their wavelengths are too small",
      "Their phase difference changes rapidly and randomly with time",
      "Light from two lamps cannot overlap"
    ],
    correctIndex: 2,
    explanation: "Independent light sources emit wave trains from billions of atoms independently, so their relative phase fluctuates rapidly ($\\sim 10^{-8}\\text{ s}$), making them incoherent."
  },
  {
    id: "D1-PHY-10-24",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Interference Intensity",
    difficulty: "Moderate",
    source: "Self-Made GUJCET 2027 Daily",
    question: "In Young's double slit experiment with two identical slits, the intensity at the central bright fringe is $I_0$. If one of the slits is closed, the intensity at the same point on the screen becomes:",
    options: [
      "$I_0$",
      "$\\frac{I_0}{2}$",
      "Zero",
      "$\\frac{I_0}{4}$"
    ],
    correctIndex: 3,
    explanation: "If each slit alone produces intensity $I_1$, the central constructive interference maximum has $I_0 = 4I_1$. Closing one slit leaves intensity $I_1 = \\frac{I_0}{4}$."
  },
  {
    id: "D1-PHY-10-25",
    subject: "physics",
    chapterId: "phy-10",
    topic: "Fringe Shift in YDSE",
    difficulty: "Tricky",
    source: "Self-Made GUJCET 2027 Daily",
    question: "A thin transparent plate of thickness $t$ and refractive index $n$ is placed in the path of one of the interfering beams in YDSE (fringe width $\\beta$, wavelength $\\lambda$). The fringe pattern shifts on the screen by a distance:",
    options: [
      "$\\frac{\\beta}{\\lambda}(n - 1)t$",
      "$\\frac{\\beta}{\\lambda} n t$",
      "$\\frac{\\lambda}{\\beta}(n - 1)t$",
      "$\\frac{\\beta}{\\lambda}(n + 1)t$"
    ],
    correctIndex: 0,
    explanation: "Introducing the plate adds an extra optical path difference $\\Delta x = (n - 1)t$, shifting the pattern by $\\Delta N = \\frac{(n-1)t}{\\lambda}$ fringes, i.e. linear shift $\\Delta y = \\Delta N\\cdot\\beta = \\frac{\\beta}{\\lambda}(n - 1)t$."
  }
];
