import { Question } from '../../types/exam';

export const PHYSICS_EXT_PART1: Question[] = [
  // =========================================================================
  // Chapter 1: Electric Charges and Fields (phy-1) — 35 Questions
  // =========================================================================
  {
    id: "PHY-01-16",
    subject: "physics",
    chapterId: "phy-1",
    question: "What is the dimensional formula of permittivity of free space $\\varepsilon_0$?",
    options: [
      "$[M^1 L^3 T^{-4} A^{-2}]$",
      "$[M^{-1} L^{-3} T^4 A^2]$",
      "$[M^{-1} L^{-3} T^2 A^2]$",
      "$[M^1 L^{-3} T^4 A^{-2}]$"
    ],
    correctIndex: 1,
    explanation: "From Coulomb's law, $\\varepsilon_0 = \\frac{q_1 q_2}{4\\pi F r^2}$. Substituting $[q] = [AT]$, $[F] = [MLT^{-2}]$, and $[r^2] = [L^2]$ gives $[\\varepsilon_0] = \\frac{[A^2 T^2]}{[MLT^{-2}][L^2]} = [M^{-1} L^{-3} T^4 A^2]$.",
    difficulty: "Easy",
    topic: "Coulomb's Law & Dimensions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-17",
    subject: "physics",
    chapterId: "phy-1",
    question: "When an initially neutral isolated metal sphere is given a negative charge $-Q$ by transferring electrons onto it, what happens to its mass?",
    options: [
      "Its mass remains strictly unchanged.",
      "Its mass decreases slightly because electrons repel each other.",
      "Its mass increases slightly by $\\frac{Q}{e}m_e$.",
      "Its mass decreases slightly by $\\frac{Q}{e}m_e$."
    ],
    correctIndex: 2,
    explanation: "Charging a body negatively requires adding $n = \\frac{Q}{e}$ electrons to it. Since each electron has a finite rest mass $m_e$, the mass of the sphere increases by $\\Delta m = n m_e = \\frac{Q}{e}m_e$.",
    difficulty: "Easy",
    topic: "Electric Charge & Mass",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-18",
    subject: "physics",
    chapterId: "phy-1",
    question: "What is the ratio of the electrostatic force between two $\\alpha$-particles to that between two protons separated by the same distance in vacuum?",
    options: [
      "$4 : 1$",
      "$2 : 1$",
      "$1 : 4$",
      "$16 : 1$"
    ],
    correctIndex: 0,
    explanation: "An $\\alpha$-particle carries charge $q_\\alpha = +2e$, whereas a proton carries $q_p = +e$. At the same separation $r$, $F \\propto q_1 q_2$, so $\\frac{F_{\\alpha\\alpha}}{F_{pp}} = \\frac{(2e)(2e)}{e \\cdot e} = 4 : 1$.",
    difficulty: "Easy",
    topic: "Coulomb's Law",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-19",
    subject: "physics",
    chapterId: "phy-1",
    question: "What are the SI unit and conventional direction of the electric dipole moment vector $\\vec{p}$?",
    options: [
      "$\\text{C}\\cdot\\text{m}^{-1}$, directed from $+q$ to $-q$",
      "$\\text{C}\\cdot\\text{m}$, directed from $+q$ to $-q$",
      "$\\text{N}\\cdot\\text{m}\\cdot\\text{C}^{-1}$, directed from $-q$ to $+q$",
      "$\\text{C}\\cdot\\text{m}$, directed from $-q$ to $+q$"
    ],
    correctIndex: 3,
    explanation: "Electric dipole moment is $\\vec{p} = q(2\\vec{a})$, having SI unit $\\text{C}\\cdot\\text{m}$ and directed by convention from the negative charge $-q$ toward the positive charge $+q$.",
    difficulty: "Easy",
    topic: "Electric Dipole",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-20",
    subject: "physics",
    chapterId: "phy-1",
    question: "For a short electric dipole, what is the ratio of the magnitude of the electric field on its axial line to that on its equatorial line at the same distance $r$, and what is the angle between these two field vectors?",
    options: [
      "$2 : 1$, $0^\\circ$",
      "$2 : 1$, $180^\\circ$",
      "$1 : 2$, $180^\\circ$",
      "$2 : 1$, $90^\\circ$"
    ],
    correctIndex: 1,
    explanation: "For a short dipole, $\\vec{E}_{\\text{axial}} = \\frac{2\\vec{p}}{4\\pi\\varepsilon_0 r^3}$ (along $\\vec{p}$) and $\\vec{E}_{\\text{eq}} = -\\frac{\\vec{p}}{4\\pi\\varepsilon_0 r^3}$ (opposite to $\\vec{p}$). Hence the magnitude ratio is $2 : 1$ and the angle between them is $180^\\circ$.",
    difficulty: "Easy",
    topic: "Electric Dipole Field",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-21",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electric dipole of moment $\\vec{p}$ is placed in a uniform electric field $\\vec{E}$ at an angle of $30^\\circ$ with $\\vec{E}$. Which statement about the net force and net torque on the dipole is correct?",
    options: [
      "Net force is zero; net torque has magnitude $\\frac{1}{2}pE$.",
      "Net force is $qE$; net torque has magnitude $\\frac{1}{2}pE$.",
      "Net force is zero; net torque has magnitude $\\frac{\\sqrt{3}}{2}pE$.",
      "Both net force and net torque are zero."
    ],
    correctIndex: 0,
    explanation: "In a uniform electric field, forces $+q\\vec{E}$ and $-q\\vec{E}$ on the two charges are equal and opposite, so net force is zero. Torque magnitude is $\\tau = pE\\sin 30^\\circ = \\frac{1}{2}pE$.",
    difficulty: "Easy",
    topic: "Dipole in Uniform Field",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-22",
    subject: "physics",
    chapterId: "phy-1",
    question: "Six identical point charges, each $+q$, are placed at the six vertices of a regular hexagon of side $a$. What is the magnitude of the net electric field at the centre of the hexagon?",
    options: [
      "$\\frac{6q}{4\\pi\\varepsilon_0 a^2}$",
      "$\\frac{q}{4\\pi\\varepsilon_0 a^2}$",
      "$0$",
      "$\\frac{3q}{2\\pi\\varepsilon_0 a^2}$"
    ],
    correctIndex: 2,
    explanation: "By symmetry, opposite pairs of equal charges at the vertices of a regular hexagon produce equal and opposite electric fields at the centre, so their vector sum is zero.",
    difficulty: "Easy",
    topic: "Superposition Principle",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-23",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two isolated conducting spheres of radii $2\\,\\text{cm}$ and $6\\,\\text{cm}$ carry equal charges $+Q$ distributed uniformly over their surfaces. What is the ratio of their surface charge densities $\\sigma_1 : \\sigma_2$?",
    options: [
      "$1 : 9$",
      "$3 : 1$",
      "$1 : 3$",
      "$9 : 1$"
    ],
    correctIndex: 3,
    explanation: "Surface charge density is $\\sigma = \\frac{Q}{4\\pi R^2}$. For equal charges, $\\sigma \\propto \\frac{1}{R^2}$, giving $\\frac{\\sigma_1}{\\sigma_2} = \\left(\\frac{R_2}{R_1}\\right)^2 = \\left(\\frac{6}{2}\\right)^2 = 9 : 1$.",
    difficulty: "Easy",
    topic: "Continuous Charge Distribution",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-24",
    subject: "physics",
    chapterId: "phy-1",
    question: "A closed spherical surface encloses three electric dipoles, each of dipole moment $p$. What is the total outward electric flux through this closed surface?",
    options: [
      "$\\frac{3p}{\\varepsilon_0}$",
      "$0$",
      "$\\frac{6q}{\\varepsilon_0}$",
      "$\\frac{p}{\\varepsilon_0}$"
    ],
    correctIndex: 1,
    explanation: "Each electric dipole has net charge $+q + (-q) = 0$. Thus the net charge enclosed by the surface is $q_{\\text{enc}} = 0$, and by Gauss's law $\\Phi_E = \\frac{q_{\\text{enc}}}{\\varepsilon_0} = 0$.",
    difficulty: "Easy",
    topic: "Gauss's Law",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-25",
    subject: "physics",
    chapterId: "phy-1",
    question: "A very large, thin flat non-conducting sheet carries a uniform surface charge density $\\sigma = 17.7\\,\\text{nC/m}^2$. Taking $\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{C}^2\\cdot\\text{N}^{-1}\\cdot\\text{m}^{-2}$, what is the magnitude of the electric field at a perpendicular distance of $20\\,\\text{cm}$ from the sheet?",
    options: [
      "$1000\\,\\text{N/C}$",
      "$2000\\,\\text{N/C}$",
      "$500\\,\\text{N/C}$",
      "$250\\,\\text{N/C}$"
    ],
    correctIndex: 0,
    explanation: "For an infinite plane sheet, the electric field is uniform and independent of distance: $E = \\frac{\\sigma}{2\\varepsilon_0} = \\frac{17.7 \\times 10^{-9}}{2 \\times 8.85 \\times 10^{-12}} = 1000\\,\\text{N/C}$.",
    difficulty: "Easy",
    topic: "Gauss's Law: Plane Sheet",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-26",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electron is placed in a uniform electric field $\\vec{E}$ directed vertically downward. What is the direction of the electrostatic force acting on the electron?",
    options: [
      "Vertically downward",
      "Horizontal",
      "Vertically upward",
      "Zero"
    ],
    correctIndex: 2,
    explanation: "Since the electron carries a negative charge ($q = -e$), the force $\\vec{F} = q\\vec{E} = -e\\vec{E}$ acts opposite to $\\vec{E}$, i.e., vertically upward.",
    difficulty: "Easy",
    topic: "Electric Field & Force",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-27",
    subject: "physics",
    chapterId: "phy-1",
    question: "A point charge $+q$ is enclosed at the centre of a spherical Gaussian surface of radius $R$, producing electric flux $\\Phi$ through the surface. If the radius of the Gaussian sphere is doubled to $2R$, what is the new electric flux through it?",
    options: [
      "$\\frac{\\Phi}{4}$",
      "$2\\Phi$",
      "$4\\Phi$",
      "$\\Phi$"
    ],
    correctIndex: 3,
    explanation: "By Gauss's law, electric flux $\\Phi = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$ depends only on the enclosed charge and not on the radius or shape of the closed Gaussian surface.",
    difficulty: "Easy",
    topic: "Gauss's Law",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-28",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two point charges $+9q$ and $-q$ are fixed at a distance $d$ apart. At what point on the line joining them is the net electric field zero?",
    options: [
      "At $d/4$ from $-q$, between the charges",
      "At $d/2$ from $-q$, outside the segment on the side of $-q$",
      "At $d/2$ from $+9q$, outside the segment on the side of $+9q$",
      "At $3d/4$ from $+9q$, between the charges"
    ],
    correctIndex: 1,
    explanation: "For opposite charges, the null point lies outside the segment, nearer to the smaller-magnitude charge $-q$. Let its distance from $-q$ be $x$: $\\frac{k(9q)}{(d + x)^2} = \\frac{kq}{x^2} \\implies d + x = 3x \\implies x = \\frac{d}{2}$ on the side of $-q$.",
    difficulty: "Moderate",
    topic: "Null Point of Electric Field",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-29",
    subject: "physics",
    chapterId: "phy-1",
    question: "Four point charges $+q, +q, -q,$ and $-q$ are placed respectively at the corners $A, B, C,$ and $D$ of a square $ABCD$ of side $a$. What is the magnitude of the net electric field at the centre of the square?",
    options: [
      "$\\frac{\\sqrt{2}\\,q}{\\pi\\varepsilon_0 a^2}$",
      "$\\frac{q}{\\pi\\varepsilon_0 a^2}$",
      "$\\frac{q}{2\\pi\\varepsilon_0 a^2}$",
      "$0$"
    ],
    correctIndex: 0,
    explanation: "Each corner is at distance $r = \\frac{a}{\\sqrt{2}}$ from the centre. Fields from $A(+q)$ and $C(-q)$ add along diagonal $AC$ to give $\\frac{2kq}{r^2} = \\frac{q}{\\pi\\varepsilon_0 a^2}$. Similarly, $B(+q)$ and $D(-q)$ give $\\frac{q}{\\pi\\varepsilon_0 a^2}$ along diagonal $BD$, perpendicular to $AC$. The resultant is $\\sqrt{2}\\left(\\frac{q}{\\pi\\varepsilon_0 a^2}\\right) = \\frac{\\sqrt{2}\\,q}{\\pi\\varepsilon_0 a^2}$.",
    difficulty: "Moderate",
    topic: "Superposition of Electric Fields",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-30",
    subject: "physics",
    chapterId: "phy-1",
    question: "A thin ring of radius $R$ carries a uniformly distributed charge $Q$. At what distance $x$ along the axis of the ring from its centre is the magnitude of the electric field maximum?",
    options: [
      "$x = 0$",
      "$x = R$",
      "$x = \\frac{R}{\\sqrt{2}}$",
      "$x = \\sqrt{2}R$"
    ],
    correctIndex: 2,
    explanation: "On the axis of a charged ring, $E(x) = \\frac{kQx}{(R^2 + x^2)^{3/2}}$. Setting $\\frac{dE}{dx} = 0$ yields $R^2 + x^2 - 3x^2 = 0 \\implies x = \\frac{R}{\\sqrt{2}}$.",
    difficulty: "Moderate",
    topic: "Electric Field of Charged Ring",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-31",
    subject: "physics",
    chapterId: "phy-1",
    question: "A total charge $Q$ is divided into two point charges $q$ and $(Q - q)$ placed at a fixed separation $r$. For what value of $q$ is the electrostatic repulsive force between them maximum?",
    options: [
      "$\\frac{Q}{4}$",
      "$\\frac{Q}{3}$",
      "$\\frac{2Q}{3}$",
      "$\\frac{Q}{2}$"
    ],
    correctIndex: 3,
    explanation: "The force is $F = \\frac{k q(Q - q)}{r^2}$. Maximizing $q(Q - q)$ by setting $\\frac{d}{dq}(qQ - q^2) = 0$ gives $Q - 2q = 0 \\implies q = \\frac{Q}{2}$.",
    difficulty: "Moderate",
    topic: "Coulomb's Law Optimization",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-32",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electric dipole placed at an angle of $30^\\circ$ with a uniform electric field of magnitude $2 \\times 10^5\\,\\text{N/C}$ experiences a torque of $4\\,\\text{N}\\cdot\\text{m}$. What is the dipole moment of the dipole?",
    options: [
      "$2 \\times 10^{-5}\\,\\text{C}\\cdot\\text{m}$",
      "$4 \\times 10^{-5}\\,\\text{C}\\cdot\\text{m}$",
      "$8 \\times 10^{-5}\\,\\text{C}\\cdot\\text{m}$",
      "$4 \\times 10^{-4}\\,\\text{C}\\cdot\\text{m}$"
    ],
    correctIndex: 1,
    explanation: "Using $\\tau = pE\\sin\\theta$, we get $p = \\frac{\\tau}{E\\sin 30^\\circ} = \\frac{4}{2 \\times 10^5 \\times 0.5} = 4 \\times 10^{-5}\\,\\text{C}\\cdot\\text{m}$.",
    difficulty: "Moderate",
    topic: "Torque on Electric Dipole",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-33",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electric dipole of dipole moment $p$ and moment of inertia $I$ is free to rotate about its centre in a uniform electric field $E$. What is the time period of small angular oscillations about its stable equilibrium position?",
    options: [
      "$2\\pi\\sqrt{\\frac{I}{pE}}$",
      "$2\\pi\\sqrt{\\frac{pE}{I}}$",
      "$2\\pi\\sqrt{\\frac{2I}{pE}}$",
      "$\\pi\\sqrt{\\frac{I}{pE}}$"
    ],
    correctIndex: 0,
    explanation: "For small angular displacement $\\theta$, the restoring torque is $\\tau = -pE\\sin\\theta \\approx -(pE)\\theta = I\\alpha$. Thus angular frequency $\\omega = \\sqrt{\\frac{pE}{I}}$ and time period $T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{I}{pE}}$.",
    difficulty: "Moderate",
    topic: "Dipole Oscillations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-34",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electron and a proton are released from rest in the same uniform electric field (neglecting gravity) and each travels through the same distance $h$ along the field direction. What is the ratio of the time taken by the proton to that taken by the electron ($t_p : t_e$)?",
    options: [
      "$1 : 1$",
      "$\\frac{m_p}{m_e}$",
      "$\\sqrt{\\frac{m_p}{m_e}}$",
      "$\\sqrt{\\frac{m_e}{m_p}}$"
    ],
    correctIndex: 2,
    explanation: "Both have charge magnitude $e$, so $a = \\frac{eE}{m}$. From $h = \\frac{1}{2}at^2$, $t = \\sqrt{\\frac{2hm}{eE}} \\propto \\sqrt{m}$. Hence $\\frac{t_p}{t_e} = \\sqrt{\\frac{m_p}{m_e}}$.",
    difficulty: "Moderate",
    topic: "Motion of Charge in Electric Field",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-35",
    subject: "physics",
    chapterId: "phy-1",
    question: "A uniform electric field $\\vec{E} = (3\\hat{i} + 4\\hat{j} + 5\\hat{k})\\,\\text{N/C}$ exists in a region. What is the magnitude of the electric flux through a flat surface of area $0.4\\,\\text{m}^2$ lying in the $yz$-plane?",
    options: [
      "$1.6\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$",
      "$2.0\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$",
      "$4.8\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$",
      "$1.2\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$"
    ],
    correctIndex: 3,
    explanation: "A flat surface in the $yz$-plane has area vector $\\vec{A} = 0.4\\hat{i}\\,\\text{m}^2$. Therefore, $\\Phi_E = \\vec{E}\\cdot\\vec{A} = (3\\hat{i} + 4\\hat{j} + 5\\hat{k})\\cdot(0.4\\hat{i}) = 1.2\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$.",
    difficulty: "Moderate",
    topic: "Electric Flux",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-36",
    subject: "physics",
    chapterId: "phy-1",
    question: "A thin non-conducting wire bent into a semicircle of radius $R$ carries a uniform linear charge density $+\\lambda$. What is the magnitude of the electric field at the centre of the semicircular arc?",
    options: [
      "$\\frac{\\lambda}{4\\pi\\varepsilon_0 R}$",
      "$\\frac{\\lambda}{2\\pi\\varepsilon_0 R}$",
      "$\\frac{\\lambda}{\\pi\\varepsilon_0 R}$",
      "$\\frac{\\lambda}{2\\varepsilon_0 R}$"
    ],
    correctIndex: 1,
    explanation: "By symmetry along the bisector, $E = \\int_0^\\pi \\frac{k\\lambda R\\,d\\theta}{R^2}\\sin\\theta = \\frac{2k\\lambda}{R} = \\frac{2\\lambda}{4\\pi\\varepsilon_0 R} = \\frac{\\lambda}{2\\pi\\varepsilon_0 R}$.",
    difficulty: "Moderate",
    topic: "Electric Field of Continuous Arc",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-37",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two large, thin parallel non-conducting plane sheets carry uniform surface charge densities $+\\sigma$ and $+3\\sigma$. What is the ratio of the electric field magnitude in the region between the sheets to that in the region outside either sheet?",
    options: [
      "$1 : 2$",
      "$2 : 1$",
      "$1 : 4$",
      "$1 : 3$"
    ],
    correctIndex: 0,
    explanation: "Between the sheets, the two fields oppose each other: $E_{\\text{in}} = \\frac{3\\sigma}{2\\varepsilon_0} - \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0}$. Outside, they add up: $E_{\\text{out}} = \\frac{3\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{2\\sigma}{\\varepsilon_0}$. Thus $E_{\\text{in}} : E_{\\text{out}} = 1 : 2$.",
    difficulty: "Moderate",
    topic: "Gauss's Law: Parallel Sheets",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-38",
    subject: "physics",
    chapterId: "phy-1",
    question: "A particle of mass $1\\,\\text{g}$ and charge $2\\,\\mu\\text{C}$ is projected horizontally with speed $10\\,\\text{m/s}$ into a uniform vertically downward electric field of $5000\\,\\text{N/C}$. Neglecting gravity, what is its vertical deflection after covering a horizontal distance of $2\\,\\text{m}$?",
    options: [
      "$10\\,\\text{cm}$",
      "$40\\,\\text{cm}$",
      "$20\\,\\text{cm}$",
      "$5\\,\\text{cm}$"
    ],
    correctIndex: 2,
    explanation: "Time of flight $t = \\frac{x}{v_0} = \\frac{2}{10} = 0.2\\,\\text{s}$. Downward acceleration $a = \\frac{qE}{m} = \\frac{2 \\times 10^{-6} \\times 5000}{10^{-3}} = 10\\,\\text{m/s}^2$. Vertical deflection $y = \\frac{1}{2}at^2 = \\frac{1}{2}(10)(0.2)^2 = 0.2\\,\\text{m} = 20\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Projectile in Electric Field",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-39",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two concentric thin conducting spherical shells of radii $R$ and $2R$ carry net charges $+2Q$ and $-Q$ respectively. What is the ratio of the electric field magnitude at $r = 1.5R$ to that at $r = 3R$ from the common centre?",
    options: [
      "$2 : 1$",
      "$4 : 1$",
      "$9 : 4$",
      "$8 : 1$"
    ],
    correctIndex: 3,
    explanation: "At $r = 1.5R$, $q_{\\text{enc}} = +2Q$, so $E_1 = \\frac{k(2Q)}{(1.5R)^2} = \\frac{8kQ}{9R^2}$. At $r = 3R$, $q_{\\text{enc}} = 2Q - Q = Q$, so $E_2 = \\frac{kQ}{(3R)^2} = \\frac{kQ}{9R^2}$. Hence $E_1 : E_2 = 8 : 1$.",
    difficulty: "Moderate",
    topic: "Gauss's Law: Concentric Shells",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-40",
    subject: "physics",
    chapterId: "phy-1",
    question: "A point charge $+q$ is placed on the axis of a flat circular disc of radius $R$ at a distance $R$ from the centre of the disc. What is the magnitude of the electric flux passing through the disc?",
    options: [
      "$\\frac{q}{2\\varepsilon_0}\\left(1 - \\frac{1}{2}\\right)$",
      "$\\frac{q}{2\\varepsilon_0}\\left(1 - \\frac{1}{\\sqrt{2}}\\right)$",
      "$\\frac{q}{4\\varepsilon_0}$",
      "$\\frac{q}{\\sqrt{2}\\varepsilon_0}$"
    ],
    correctIndex: 1,
    explanation: "The half-angle subtended by the disc at the charge is $\\theta = \\tan^{-1}(R/R) = 45^\\circ$. Flux through a circular disc subtending half-angle $\\theta$ is $\\Phi = \\frac{q}{2\\varepsilon_0}(1 - \\cos\\theta) = \\frac{q}{2\\varepsilon_0}\\left(1 - \\frac{1}{\\sqrt{2}}\\right)$.",
    difficulty: "Moderate",
    topic: "Electric Flux & Solid Angle",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-41",
    subject: "physics",
    chapterId: "phy-1",
    question: "A non-conducting solid sphere of radius $R$ carries a uniform volume charge density $\\rho$. What is the ratio of the electric field at distance $r = R/2$ from the centre to that at distance $r = 2R$?",
    options: [
      "$2 : 1$",
      "$1 : 2$",
      "$4 : 1$",
      "$1 : 4$"
    ],
    correctIndex: 0,
    explanation: "Inside ($r < R$), $E_{\\text{in}} = \\frac{\\rho r}{3\\varepsilon_0}$, so at $r = R/2$, $E_1 = \\frac{\\rho R}{6\\varepsilon_0}$. Outside ($r > R$), $E_{\\text{out}} = \\frac{\\rho R^3}{3\\varepsilon_0 r^2}$, so at $r = 2R$, $E_2 = \\frac{\\rho R}{12\\varepsilon_0}$. Thus $E_1 : E_2 = 2 : 1$.",
    difficulty: "Moderate",
    topic: "Gauss's Law: Solid Sphere",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-42",
    subject: "physics",
    chapterId: "phy-1",
    question: "A point charge $+q$ is placed just inside the centre of one face of a closed cube of side $a$. What is the total electric flux passing through the other five faces of the cube?",
    options: [
      "$\\frac{q}{6\\varepsilon_0}$",
      "$\\frac{5q}{6\\varepsilon_0}$",
      "$\\frac{q}{2\\varepsilon_0}$",
      "$\\frac{q}{\\varepsilon_0}$"
    ],
    correctIndex: 2,
    explanation: "By symmetry, if the charge is at the centre of a face, half of the field lines ($\\frac{q}{2\\varepsilon_0}$) exit directly through that face and the remaining half ($\\frac{q}{2\\varepsilon_0}$) pass through the other five faces.",
    difficulty: "Moderate",
    topic: "Gauss's Law Symmetry",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-43",
    subject: "physics",
    chapterId: "phy-1",
    question: "Three equal point charges, each $+q$, are placed at the vertices of an equilateral triangle of side $a$. What point charge $Q$ must be placed at the centroid of the triangle so that all four charges remain in equilibrium?",
    options: [
      "$-\\frac{q}{3}$",
      "$+\\frac{q}{\\sqrt{3}}$",
      "$-\\frac{q}{2}$",
      "$-\\frac{q}{\\sqrt{3}}$"
    ],
    correctIndex: 3,
    explanation: "The centroid is at distance $r = \\frac{a}{\\sqrt{3}}$ from each vertex. By symmetry, $Q$ is already in equilibrium. On any corner $+q$, the outward resultant from the other two $+q$ charges is $\\sqrt{3}\\frac{kq^2}{a^2}$. Balancing this with $Q$ at $r = a/\\sqrt{3}$ gives $\\frac{kq|Q|}{(a/\\sqrt{3})^2} = \\sqrt{3}\\frac{kq^2}{a^2} \\implies Q = -\\frac{q}{\\sqrt{3}}$.",
    difficulty: "Tricky",
    topic: "Equilibrium of Charge System",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-01-44",
    subject: "physics",
    chapterId: "phy-1",
    question: "A short electric dipole of dipole moment $\\vec{p} = p\\hat{i}$ is placed in a non-uniform electric field given by $\\vec{E} = \\alpha x\\hat{i}$ (where $\\alpha > 0$ is a constant). What is the net electrostatic force acting on the dipole?",
    options: [
      "$0$",
      "$p\\alpha\\hat{i}$",
      "$-p\\alpha\\hat{i}$",
      "$2p\\alpha\\hat{i}$"
    ],
    correctIndex: 1,
    explanation: "In a non-uniform field parallel to $\\vec{p}$, the net force on a short dipole is $F_x = p\\frac{dE_x}{dx} = p\\alpha$ along $+\\hat{i}$.",
    difficulty: "Tricky",
    topic: "Dipole in Non-Uniform Field",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-45",
    subject: "physics",
    chapterId: "phy-1",
    question: "A charged oil drop of mass $m$ is held stationary in a uniform vertical electric field $\\vec{E}$. If the direction of the electric field is suddenly reversed while keeping its magnitude unchanged, what will be the instantaneous acceleration of the oil drop?",
    options: [
      "$2g$ downward",
      "$g$ downward",
      "$0$",
      "$g$ upward"
    ],
    correctIndex: 0,
    explanation: "Initially the upward electric force balances weight: $qE = mg$. Reversing $\\vec{E}$ makes the electric force point downward, so net downward force is $mg + qE = 2mg$, giving acceleration $a = 2g$ downward.",
    difficulty: "Tricky",
    topic: "Equilibrium in Electric Field",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-46",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two identical small charged spheres of material density $2.4\\,\\text{g/cm}^3$ are suspended from a common point by light threads and hang at an angle $\\theta$ with the vertical in air. When immersed completely in a liquid dielectric of density $0.8\\,\\text{g/cm}^3$, the angle $\\theta$ remains unchanged. What is the dielectric constant $K$ of the liquid?",
    options: [
      "$3.0$",
      "$2.0$",
      "$1.5$",
      "$1.2$"
    ],
    correctIndex: 2,
    explanation: "In air, $\\tan\\theta = \\frac{F_e}{mg}$. In the liquid, $F_e' = \\frac{F_e}{K}$ and effective weight is $mg\\left(1 - \\frac{\\sigma}{\\rho}\\right)$. Equating $\\tan\\theta$ gives $K = \\frac{\\rho}{\\rho - \\sigma} = \\frac{2.4}{2.4 - 0.8} = 1.5$.",
    difficulty: "Tricky",
    topic: "Coulomb's Law in Dielectric",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-47",
    subject: "physics",
    chapterId: "phy-1",
    question: "A short electric dipole is placed at the origin along the $+x$-axis. At a point $(r, \\theta)$ in the $xy$-plane (where $\\theta$ is the polar angle from the $+x$-axis), the resultant electric field vector is perpendicular to the dipole axis. What is the value of $\\tan\\theta$?",
    options: [
      "$1$",
      "$\\frac{1}{\\sqrt{2}}$",
      "$\\sqrt{3}$",
      "$\\sqrt{2}$"
    ],
    correctIndex: 3,
    explanation: "The electric field makes an angle $\\alpha$ with the radial vector where $\\tan\\alpha = \\frac{1}{2}\\tan\\theta$, so its angle with the $+x$-axis is $\\theta + \\alpha$. For the field to be perpendicular to the $+x$-axis, $\\theta + \\alpha = 90^\\circ \\implies \\tan\\alpha = \\cot\\theta$. Thus $\\frac{1}{2}\\tan\\theta = \\frac{1}{\\tan\\theta} \\implies \\tan\\theta = \\sqrt{2}$.",
    difficulty: "Tricky",
    topic: "Electric Dipole Field Direction",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-48",
    subject: "physics",
    chapterId: "phy-1",
    question: "In a region, the electric field is $\\vec{E} = (2x + 3)\\hat{i}\\,\\text{N/C}$ (with $x$ in metres). A closed right circular cylinder of cross-sectional area $0.5\\,\\text{m}^2$ lies with its axis along the $x$-axis from $x = 1\\,\\text{m}$ to $x = 3\\,\\text{m}$. What is the net charge enclosed inside the cylinder?",
    options: [
      "$4\\varepsilon_0$",
      "$2\\varepsilon_0$",
      "$\\varepsilon_0$",
      "$4.5\\varepsilon_0$"
    ],
    correctIndex: 1,
    explanation: "Flux through the curved surface is zero. At $x = 1\\,\\text{m}$, $E_1 = 5\\,\\text{N/C}$ enters the left face ($\\Phi_1 = -5 \\times 0.5 = -2.5$). At $x = 3\\,\\text{m}$, $E_2 = 9\\,\\text{N/C}$ leaves the right face ($\\Phi_2 = +9 \\times 0.5 = +4.5$). Net flux $\\Phi_{\\text{net}} = 2.0\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$, so $q_{\\text{enc}} = 2\\varepsilon_0$.",
    difficulty: "Tricky",
    topic: "Gauss's Law in Non-Uniform Field",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-49",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two free point charges $+q$ and $+4q$ are separated by a distance $d$. Where and what third point charge $Q$ should be placed so that the entire system of three charges is in equilibrium?",
    options: [
      "$Q = -\\frac{4}{9}q$ at distance $\\frac{d}{3}$ from $+q$",
      "$Q = +\\frac{4}{9}q$ at distance $\\frac{d}{3}$ from $+q$",
      "$Q = -\\frac{4}{9}q$ at distance $\\frac{d}{3}$ from $+4q$",
      "$Q = -\\frac{2}{3}q$ at distance $\\frac{d}{3}$ from $+q$"
    ],
    correctIndex: 0,
    explanation: "Equilibrium of $Q$ requires it to be at $x = \\frac{d}{3}$ from $+q$. For $+q$ to also be in equilibrium, $\\frac{kq(4q)}{d^2} + \\frac{kqQ}{(d/3)^2} = 0 \\implies 4q + 9Q = 0 \\implies Q = -\\frac{4}{9}q$ (which automatically balances $+4q$ as well).",
    difficulty: "Tricky",
    topic: "Equilibrium of Three Charges",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-01-50",
    subject: "physics",
    chapterId: "phy-1",
    question: "A thin non-conducting ring of radius $R$ carries a uniform positive charge $Q$. A very small segment of arc length $\\Delta l$ ($\\Delta l \\ll R$) is removed from the ring. What is the magnitude of the electric field at the centre of the ring?",
    options: [
      "$\\frac{Q\\,\\Delta l}{4\\pi\\varepsilon_0 R^3}$",
      "$\\frac{Q\\,\\Delta l}{4\\pi^2\\varepsilon_0 R^3}$",
      "$\\frac{Q\\,\\Delta l}{8\\pi^2\\varepsilon_0 R^3}$",
      "$0$"
    ],
    correctIndex: 2,
    explanation: "Before removal, the net field at the centre was zero, meaning the remaining part exerts a field equal and opposite to that of the removed segment of charge $\\Delta q = \\frac{Q}{2\\pi R}\\Delta l$. Thus $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{\\Delta q}{R^2} = \\frac{Q\\,\\Delta l}{8\\pi^2\\varepsilon_0 R^3}$.",
    difficulty: "Tricky",
    topic: "Superposition & Symmetry",
    source: "Self-Made GUJCET 2027"
  },

  // =========================================================================
  // Chapter 2: Electrostatic Potential and Capacitance (phy-2) — 35 Questions
  // =========================================================================
  {
    id: "PHY-02-16",
    subject: "physics",
    chapterId: "phy-2",
    question: "What is the dimensional formula of electrostatic potential?",
    options: [
      "$[M^1 L^2 T^{-2} A^{-1}]$",
      "$[M^1 L^2 T^{-3} A^{-1}]$",
      "$[M^1 L^1 T^{-3} A^{-1}]$",
      "$[M^{-1} L^2 T^{-3} A^1]$"
    ],
    correctIndex: 1,
    explanation: "Electrostatic potential $V = \\frac{W}{q}$, so $[V] = \\frac{[ML^2 T^{-2}]}{[AT]} = [M^1 L^2 T^{-3} A^{-1}]$.",
    difficulty: "Easy",
    topic: "Electrostatic Potential Dimensions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-17",
    subject: "physics",
    chapterId: "phy-2",
    question: "An $\\alpha$-particle is accelerated from rest through a potential difference of $500\\,\\text{V}$. What is the kinetic energy gained by the $\\alpha$-particle?",
    options: [
      "$1.6 \\times 10^{-16}\\,\\text{J}$",
      "$8.0 \\times 10^{-17}\\,\\text{J}$",
      "$500\\,\\text{eV}$",
      "$3.2 \\times 10^{-16}\\,\\text{J}$"
    ],
    correctIndex: 0,
    explanation: "An $\\alpha$-particle has charge $q = +2e$. Thus $K = qV = 2(1.6 \\times 10^{-19})(500) = 1.6 \\times 10^{-16}\\,\\text{J}$ ($= 1000\\,\\text{eV}$).",
    difficulty: "Easy",
    topic: "Electrostatic Potential & Energy",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-18",
    subject: "physics",
    chapterId: "phy-2",
    question: "What is the angle between an electric field line and an equipotential surface at their point of intersection?",
    options: [
      "$0^\\circ$",
      "$45^\\circ$",
      "$90^\\circ$",
      "$180^\\circ$"
    ],
    correctIndex: 2,
    explanation: "Since no work is done in moving a charge along an equipotential surface ($dW = q\\vec{E}\\cdot d\\vec{r} = 0$), the electric field $\\vec{E}$ must always be perpendicular ($90^\\circ$) to the equipotential surface.",
    difficulty: "Easy",
    topic: "Equipotential Surfaces",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-19",
    subject: "physics",
    chapterId: "phy-2",
    question: "What would be the radius of an isolated spherical conductor in air whose capacitance is $1\\,\\mu\\text{F}$?",
    options: [
      "$9\\,\\text{m}$",
      "$90\\,\\text{km}$",
      "$1\\,\\text{km}$",
      "$9\\,\\text{km}$"
    ],
    correctIndex: 3,
    explanation: "For an isolated sphere, $C = 4\\pi\\varepsilon_0 R \\implies R = \\frac{C}{4\\pi\\varepsilon_0} = (9 \\times 10^9)(10^{-6}) = 9000\\,\\text{m} = 9\\,\\text{km}$.",
    difficulty: "Easy",
    topic: "Capacitance of Spherical Conductor",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-20",
    subject: "physics",
    chapterId: "phy-2",
    question: "A hollow conducting spherical shell of radius $R$ is charged to a surface potential of $+50\\,\\text{V}$. What are the electric field magnitude and potential at a point at distance $R/2$ from its centre?",
    options: [
      "$E = 0,\\; V = 25\\,\\text{V}$",
      "$E = 0,\\; V = 50\\,\\text{V}$",
      "$E = 100/R,\\; V = 50\\,\\text{V}$",
      "$E = 0,\\; V = 0$"
    ],
    correctIndex: 1,
    explanation: "Inside a hollow conducting shell, the electric field is zero everywhere, so the electrostatic potential remains constant and equal to its surface value of $+50\\,\\text{V}$.",
    difficulty: "Easy",
    topic: "Electrostatics of Conductors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-21",
    subject: "physics",
    chapterId: "phy-2",
    question: "Which of the following substances consists of polar molecules (possessing a permanent electric dipole moment)?",
    options: [
      "$\\text{H}_2\\text{O}$",
      "$\\text{CO}_2$",
      "$\\text{CH}_4$",
      "$\\text{O}_2$"
    ],
    correctIndex: 0,
    explanation: "Water ($\\text{H}_2\\text{O}$) has a bent asymmetric molecular geometry, giving it a permanent electric dipole moment, whereas $\\text{CO}_2$, $\\text{CH}_4$, and $\\text{O}_2$ are symmetric non-polar molecules.",
    difficulty: "Easy",
    topic: "Dielectrics and Polarisation",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-22",
    subject: "physics",
    chapterId: "phy-2",
    question: "What is the SI unit of dielectric strength of an insulating medium?",
    options: [
      "$\\text{C}\\cdot\\text{m}^{-2}$",
      "$\\text{F}\\cdot\\text{m}^{-1}$",
      "$\\text{V}\\cdot\\text{m}^{-1}$",
      "Dimensionless"
    ],
    correctIndex: 2,
    explanation: "Dielectric strength is the maximum electric field intensity that a dielectric medium can withstand without electrical breakdown, so its SI unit is $\\text{V}\\cdot\\text{m}^{-1}$ (same as electric field).",
    difficulty: "Easy",
    topic: "Dielectric Strength",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-23",
    subject: "physics",
    chapterId: "phy-2",
    question: "What is the ratio of the equivalent capacitance of $n$ identical capacitors connected in parallel to their equivalent capacitance when connected in series?",
    options: [
      "$n$",
      "$\\frac{1}{n^2}$",
      "$2n$",
      "$n^2$"
    ],
    correctIndex: 3,
    explanation: "In parallel, $C_p = nC$. In series, $C_s = \\frac{C}{n}$. Therefore, $\\frac{C_p}{C_s} = \\frac{nC}{C/n} = n^2$.",
    difficulty: "Easy",
    topic: "Combination of Capacitors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-24",
    subject: "physics",
    chapterId: "phy-2",
    question: "How much work is done by an external agent in slowly moving a point charge of $+2\\,\\mu\\text{C}$ from a point at potential $-10\\,\\text{V}$ to a point at potential $+30\\,\\text{V}$?",
    options: [
      "$80\\,\\mu\\text{J}$",
      "$40\\,\\mu\\text{J}$",
      "$-80\\,\\mu\\text{J}$",
      "$60\\,\\mu\\text{J}$"
    ],
    correctIndex: 0,
    explanation: "Work done $W = q(V_f - V_i) = (2 \\times 10^{-6})[30 - (-10)] = 80 \\times 10^{-6}\\,\\text{J} = 80\\,\\mu\\text{J}$.",
    difficulty: "Easy",
    topic: "Potential Difference & Work",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-25",
    subject: "physics",
    chapterId: "phy-2",
    question: "On a graph of charge $Q$ (vertical axis) versus potential difference $V$ (horizontal axis) for two capacitors $A$ and $B$, the straight line for $A$ makes an angle of $60^\\circ$ with the $V$-axis while that for $B$ makes an angle of $30^\\circ$. What is the ratio $C_A : C_B$?",
    options: [
      "$1 : 3$",
      "$3 : 1$",
      "$\\sqrt{3} : 1$",
      "$1 : \\sqrt{3}$"
    ],
    correctIndex: 1,
    explanation: "On a $Q$-$V$ plot, the slope equals $Q/V = C = \\tan\\theta$. Thus $\\frac{C_A}{C_B} = \\frac{\\tan 60^\\circ}{\\tan 30^\\circ} = \\frac{\\sqrt{3}}{1/\\sqrt{3}} = 3 : 1$.",
    difficulty: "Easy",
    topic: "Capacitance Graphical Analysis",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-26",
    subject: "physics",
    chapterId: "phy-2",
    question: "A conducting sphere of radius $10\\,\\text{cm}$ carries a charge of $+2\\,\\mu\\text{C}$. What is the electrostatic potential at a point $5\\,\\text{cm}$ from its centre?",
    options: [
      "$3.6 \\times 10^5\\,\\text{V}$",
      "$9.0 \\times 10^4\\,\\text{V}$",
      "$1.8 \\times 10^5\\,\\text{V}$",
      "$0$"
    ],
    correctIndex: 2,
    explanation: "Since $r = 5\\,\\text{cm} < R = 10\\,\\text{cm}$, the point lies inside the conducting sphere where potential equals the surface potential: $V = \\frac{kq}{R} = \\frac{9 \\times 10^9 \\times 2 \\times 10^{-6}}{0.1} = 1.8 \\times 10^5\\,\\text{V}$.",
    difficulty: "Easy",
    topic: "Potential of Conducting Sphere",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-27",
    subject: "physics",
    chapterId: "phy-2",
    question: "A capacitor acquires a charge of $400\\,\\mu\\text{C}$ when connected across a $50\\,\\text{V}$ battery. How much electrostatic energy is stored in the capacitor?",
    options: [
      "$20\\,\\text{mJ}$",
      "$5\\,\\text{mJ}$",
      "$40\\,\\text{mJ}$",
      "$10\\,\\text{mJ}$"
    ],
    correctIndex: 3,
    explanation: "Energy stored $U = \\frac{1}{2}QV = \\frac{1}{2}(400 \\times 10^{-6})(50) = 10^{-2}\\,\\text{J} = 10\\,\\text{mJ}$.",
    difficulty: "Easy",
    topic: "Energy Stored in Capacitor",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-28",
    subject: "physics",
    chapterId: "phy-2",
    question: "A short electric dipole has dipole moment $p = 2 \\times 10^{-8}\\,\\text{C}\\cdot\\text{m}$. What is the electrostatic potential at a distance of $0.3\\,\\text{m}$ from its centre along a line making an angle of $60^\\circ$ with the dipole axis?",
    options: [
      "$1000\\,\\text{V}$",
      "$2000\\,\\text{V}$",
      "$1732\\,\\text{V}$",
      "$500\\,\\text{V}$"
    ],
    correctIndex: 0,
    explanation: "$V = \\frac{kp\\cos\\theta}{r^2} = \\frac{(9 \\times 10^9)(2 \\times 10^{-8})\\cos 60^\\circ}{(0.3)^2} = \\frac{180 \\times 0.5}{0.09} = 1000\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Potential Due to Dipole",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-29",
    subject: "physics",
    chapterId: "phy-2",
    question: "Four point charges $+2\\,\\mu\\text{C}, -3\\,\\mu\\text{C}, +4\\,\\mu\\text{C},$ and $-1\\,\\mu\\text{C}$ are placed at the four corners of a square whose diagonals are $2\\,\\text{m}$ long. What is the net electrostatic potential at the centre of the square?",
    options: [
      "$9.0 \\times 10^3\\,\\text{V}$",
      "$1.8 \\times 10^4\\,\\text{V}$",
      "$3.6 \\times 10^4\\,\\text{V}$",
      "$0$"
    ],
    correctIndex: 1,
    explanation: "Each corner is at distance $r = 1\\,\\text{m}$ from the centre. By scalar superposition, $V = \\frac{k\\sum q_i}{r} = \\frac{9 \\times 10^9 \\times (2 - 3 + 4 - 1) \\times 10^{-6}}{1} = 1.8 \\times 10^4\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Potential Due to System of Charges",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-30",
    subject: "physics",
    chapterId: "phy-2",
    question: "An electric dipole of moment $p = 5 \\times 10^{-6}\\,\\text{C}\\cdot\\text{m}$ is placed in a uniform electric field $E = 4 \\times 10^4\\,\\text{N/C}$. How much work is done by an external agent in slowly rotating it from $\\theta = 60^\\circ$ to $\\theta = 180^\\circ$?",
    options: [
      "$0.10\\,\\text{J}$",
      "$0.20\\,\\text{J}$",
      "$0.30\\,\\text{J}$",
      "$0.40\\,\\text{J}$"
    ],
    correctIndex: 2,
    explanation: "$W = pE(\\cos 60^\\circ - \\cos 180^\\circ) = (5 \\times 10^{-6})(4 \\times 10^4)[0.5 - (-1)] = 0.20 \\times 1.5 = 0.30\\,\\text{J}$.",
    difficulty: "Moderate",
    topic: "Dipole Potential Energy",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-31",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate air capacitor is connected to a DC battery of constant voltage $V$. While the battery remains connected, a dielectric slab of constant $K = 3$ is inserted to completely fill the space between the plates. How do the charge $Q$ and stored energy $U$ change?",
    options: [
      "Both $Q$ and $U$ decrease by a factor of $3$.",
      "$Q$ triples, while $U$ remains unchanged.",
      "$Q$ remains unchanged, while $U$ triples.",
      "Both $Q$ and $U$ become $3$ times their initial values."
    ],
    correctIndex: 3,
    explanation: "With the battery connected, $V$ stays constant and capacitance becomes $C' = KC_0 = 3C_0$. Therefore, $Q' = C'V = 3Q_0$ and $U' = \\frac{1}{2}C'V^2 = 3U_0$.",
    difficulty: "Moderate",
    topic: "Effect of Dielectric on Capacitor",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-32",
    subject: "physics",
    chapterId: "phy-2",
    question: "You are given three capacitors, each of capacitance $6\\,\\mu\\text{F}$. Which combination yields an equivalent capacitance of $4\\,\\mu\\text{F}$?",
    options: [
      "Two in parallel, connected in series with the third",
      "Two in series, connected in parallel with the third",
      "All three connected in series",
      "All three connected in parallel"
    ],
    correctIndex: 0,
    explanation: "Connecting two $6\\,\\mu\\text{F}$ capacitors in parallel gives $12\\,\\mu\\text{F}$. Placing this in series with the third $6\\,\\mu\\text{F}$ capacitor yields $C_{\\text{eq}} = \\frac{12 \\times 6}{12 + 6} = 4\\,\\mu\\text{F}$.",
    difficulty: "Moderate",
    topic: "Combination of Capacitors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-33",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate capacitor of plate separation $d$ and original air capacitance $C_0$ is completely filled with two dielectric slabs placed in series, each of thickness $d/2$, having dielectric constants $K_1 = 2$ and $K_2 = 6$. What is the new capacitance?",
    options: [
      "$4C_0$",
      "$3C_0$",
      "$\\frac{8}{3}C_0$",
      "$\\frac{3}{2}C_0$"
    ],
    correctIndex: 1,
    explanation: "The two halves of thickness $d/2$ act in series, each with $C_1 = 2K_1 C_0$ and $C_2 = 2K_2 C_0$. Thus $C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2} = \\frac{2K_1 K_2}{K_1 + K_2}C_0 = \\frac{2(2)(6)}{2 + 6}C_0 = 3C_0$.",
    difficulty: "Moderate",
    topic: "Series Dielectric Capacitor",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-34",
    subject: "physics",
    chapterId: "phy-2",
    question: "A $4\\,\\mu\\text{F}$ capacitor and a $2\\,\\mu\\text{F}$ capacitor are connected in parallel, and this combination is connected in series with a $3\\,\\mu\\text{F}$ capacitor across an $18\\,\\text{V}$ DC supply. What is the charge stored on the $4\\,\\mu\\text{F}$ capacitor?",
    options: [
      "$12\\,\\mu\\text{C}$",
      "$36\\,\\mu\\text{C}$",
      "$24\\,\\mu\\text{C}$",
      "$72\\,\\mu\\text{C}$"
    ],
    correctIndex: 2,
    explanation: "The parallel group has $C_p = 4 + 2 = 6\\,\\mu\\text{F}$. In series with $3\\,\\mu\\text{F}$, $C_{\\text{eq}} = \\frac{6 \\times 3}{6 + 3} = 2\\,\\mu\\text{F}$, so total charge $Q = 2 \\times 18 = 36\\,\\mu\\text{C}$. Voltage across the parallel group is $V_p = \\frac{36}{6} = 6\\,\\text{V}$, hence charge on $4\\,\\mu\\text{F}$ is $q_4 = 4 \\times 6 = 24\\,\\mu\\text{C}$.",
    difficulty: "Moderate",
    topic: "Mixed Capacitor Network",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-35",
    subject: "physics",
    chapterId: "phy-2",
    question: "In a region of uniform electric field $\\vec{E} = (20\\hat{i} + 30\\hat{j})\\,\\text{V/m}$, the electrostatic potential at the origin $(0, 0)$ is $+100\\,\\text{V}$. What is the potential at the point $(2\\,\\text{m}, 1\\,\\text{m})$?",
    options: [
      "$+170\\,\\text{V}$",
      "$-70\\,\\text{V}$",
      "$+50\\,\\text{V}$",
      "$+30\\,\\text{V}$"
    ],
    correctIndex: 3,
    explanation: "$V_P - V_O = -\\vec{E}\\cdot\\Delta\\vec{r} = -(20\\hat{i} + 30\\hat{j})\\cdot(2\\hat{i} + 1\\hat{j}) = -(40 + 30) = -70\\,\\text{V}$. Thus $V_P = 100 - 70 = +30\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Relation Between Field and Potential",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-36",
    subject: "physics",
    chapterId: "phy-2",
    question: "A thin ring of radius $R$ carries a total charge $Q$ distributed uniformly over its circumference. What is the electrostatic potential at a point on its axis at distance $x = \\sqrt{3}R$ from the centre?",
    options: [
      "$\\frac{Q}{8\\pi\\varepsilon_0 R}$",
      "$\\frac{Q}{4\\pi\\varepsilon_0 R}$",
      "$\\frac{Q}{16\\pi\\varepsilon_0 R}$",
      "$\\frac{\\sqrt{3}Q}{8\\pi\\varepsilon_0 R}$"
    ],
    correctIndex: 0,
    explanation: "Every element of the ring is at distance $\\sqrt{R^2 + x^2} = \\sqrt{R^2 + 3R^2} = 2R$ from the axial point. Hence $V = \\frac{Q}{4\\pi\\varepsilon_0 (2R)} = \\frac{Q}{8\\pi\\varepsilon_0 R}$.",
    difficulty: "Moderate",
    topic: "Potential Due to Charged Ring",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-37",
    subject: "physics",
    chapterId: "phy-2",
    question: "Four identical point charges, each $+q$, are placed at the four corners of a square of side $a$. What is the total electrostatic potential energy of this four-charge configuration?",
    options: [
      "$\\frac{4q^2}{4\\pi\\varepsilon_0 a}$",
      "$\\frac{q^2}{4\\pi\\varepsilon_0 a}\\left(4 + \\sqrt{2}\\right)$",
      "$\\frac{q^2}{4\\pi\\varepsilon_0 a}\\left(4 + \\frac{1}{\\sqrt{2}}\\right)$",
      "$\\frac{2\\sqrt{2}\\,q^2}{4\\pi\\varepsilon_0 a}$"
    ],
    correctIndex: 1,
    explanation: "There are $4$ adjacent pairs of separation $a$ and $2$ diagonal pairs of separation $\\sqrt{2}a$. Summing over all $6$ pairs gives $U = \\frac{q^2}{4\\pi\\varepsilon_0}\\left(\\frac{4}{a} + \\frac{2}{\\sqrt{2}a}\\right) = \\frac{q^2}{4\\pi\\varepsilon_0 a}(4 + \\sqrt{2})$.",
    difficulty: "Moderate",
    topic: "Potential Energy of Charge System",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-38",
    subject: "physics",
    chapterId: "phy-2",
    question: "An isolated conducting sphere of radius $10\\,\\text{cm}$ charged to a potential of $100\\,\\text{V}$ is connected by a long thin conducting wire to an uncharged conducting sphere of radius $15\\,\\text{cm}$. What is the common potential of the two spheres after charge redistribution?",
    options: [
      "$50\\,\\text{V}$",
      "$60\\,\\text{V}$",
      "$40\\,\\text{V}$",
      "$25\\,\\text{V}$"
    ],
    correctIndex: 2,
    explanation: "Since capacitance $C \\propto R$, common potential $V_{\\text{com}} = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2} = \\frac{R_1 V_1}{R_1 + R_2} = \\frac{10 \\times 100}{10 + 15} = 40\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Sharing of Charge Between Conductors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-39",
    subject: "physics",
    chapterId: "phy-2",
    question: "What is the magnitude of the electrostatic force of attraction between the two plates of a parallel plate air capacitor of capacitance $C$ and plate separation $d$ when charged to a potential difference $V$?",
    options: [
      "$\\frac{CV^2}{d}$",
      "$\\frac{2CV^2}{d}$",
      "$\\frac{CV}{2d}$",
      "$\\frac{CV^2}{2d}$"
    ],
    correctIndex: 3,
    explanation: "Each plate creates field $E/2 = \\frac{V}{2d}$ at the location of the other plate carrying charge $Q = CV$. Thus $F = Q\\left(\\frac{E}{2}\\right) = (CV)\\left(\\frac{V}{2d}\\right) = \\frac{CV^2}{2d}$.",
    difficulty: "Moderate",
    topic: "Force Between Capacitor Plates",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-40",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate air capacitor of plate separation $d$ has capacitance $10\\,\\mu\\text{F}$. A thin flat copper slab of thickness $t = d/3$ is inserted parallel to the plates without touching either plate. What is the new capacitance?",
    options: [
      "$15\\,\\mu\\text{F}$",
      "$30\\,\\mu\\text{F}$",
      "$6.7\\,\\mu\\text{F}$",
      "$20\\,\\mu\\text{F}$"
    ],
    correctIndex: 0,
    explanation: "For a metallic slab ($K \\to \\infty$) of thickness $t$, $C = \\frac{\\varepsilon_0 A}{d - t} = \\frac{C_0}{1 - t/d} = \\frac{10}{1 - 1/3} = 15\\,\\mu\\text{F}$.",
    difficulty: "Moderate",
    topic: "Capacitor with Conducting Slab",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-41",
    subject: "physics",
    chapterId: "phy-2",
    question: "Two capacitors $C_1 = 2\\,\\mu\\text{F}$ (maximum safe voltage $600\\,\\text{V}$) and $C_2 = 3\\,\\mu\\text{F}$ (maximum safe voltage $300\\,\\text{V}$) are connected in series. What is the maximum safe voltage that can be applied across the series combination?",
    options: [
      "$900\\,\\text{V}$",
      "$750\\,\\text{V}$",
      "$600\\,\\text{V}$",
      "$450\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "Maximum charge each can hold is $Q_1 = 2 \\times 600 = 1200\\,\\mu\\text{C}$ and $Q_2 = 3 \\times 300 = 900\\,\\mu\\text{C}$. In series both hold the same charge, so $Q_{\\max} = 900\\,\\mu\\text{C}$. With $C_{\\text{eq}} = \\frac{2 \\times 3}{2 + 3} = 1.2\\,\\mu\\text{F}$, $V_{\\max} = \\frac{900}{1.2} = 750\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Breakdown Voltage of Capacitors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-42",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate capacitor carries free surface charge density $\\sigma = 8\\,\\mu\\text{C/m}^2$ on its plates and is completely filled with a dielectric slab of dielectric constant $K = 4$. What is the magnitude of the bound (induced) surface charge density $\\sigma_b$ on the faces of the dielectric?",
    options: [
      "$2\\,\\mu\\text{C/m}^2$",
      "$4\\,\\mu\\text{C/m}^2$",
      "$6\\,\\mu\\text{C/m}^2$",
      "$8\\,\\mu\\text{C/m}^2$"
    ],
    correctIndex: 2,
    explanation: "The induced bound charge density on the dielectric face is $\\sigma_b = \\sigma\\left(1 - \\frac{1}{K}\\right) = 8\\left(1 - \\frac{1}{4}\\right) = 6\\,\\mu\\text{C/m}^2$.",
    difficulty: "Moderate",
    topic: "Dielectric Polarization",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-43",
    subject: "physics",
    chapterId: "phy-2",
    question: "In a capacitor bridge network $ABCD$ with input terminals $A$ and $C$, the arms $AB, BC, AD,$ and $DC$ contain capacitances $2\\,\\mu\\text{F}, 4\\,\\mu\\text{F}, 3\\,\\mu\\text{F},$ and $6\\,\\mu\\text{F}$ respectively, while a $10\\,\\mu\\text{F}$ capacitor is connected between $B$ and $D$. What is the equivalent capacitance between $A$ and $C$?",
    options: [
      "$5\\,\\mu\\text{F}$",
      "$\\frac{15}{4}\\,\\mu\\text{F}$",
      "$\\frac{8}{3}\\,\\mu\\text{F}$",
      "$\\frac{10}{3}\\,\\mu\\text{F}$"
    ],
    correctIndex: 3,
    explanation: "Since $\\frac{C_{AB}}{C_{BC}} = \\frac{2}{4} = \\frac{3}{6} = \\frac{C_{AD}}{C_{DC}}$, the Wheatstone bridge is balanced and $V_B = V_D$, so the $10\\,\\mu\\text{F}$ capacitor carries zero charge. Upper branch: $\\frac{2 \\times 4}{2 + 4} = \\frac{4}{3}\\,\\mu\\text{F}$; lower branch: $\\frac{3 \\times 6}{3 + 6} = 2\\,\\mu\\text{F}$. In parallel, $C_{\\text{eq}} = \\frac{4}{3} + 2 = \\frac{10}{3}\\,\\mu\\text{F}$.",
    difficulty: "Tricky",
    topic: "Capacitor Wheatstone Bridge",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-44",
    subject: "physics",
    chapterId: "phy-2",
    question: "Four identical large parallel metallic plates, each of area $A$, are arranged at equal consecutive separations $d$. Plates $1$ and $3$ are joined to terminal $X$, while plates $2$ and $4$ are joined to terminal $Y$. What is the equivalent capacitance between $X$ and $Y$?",
    options: [
      "$\\frac{3\\varepsilon_0 A}{d}$",
      "$\\frac{2\\varepsilon_0 A}{d}$",
      "$\\frac{4\\varepsilon_0 A}{d}$",
      "$\\frac{3\\varepsilon_0 A}{2d}$"
    ],
    correctIndex: 0,
    explanation: "The three gaps (between plates $1$-$2$, $2$-$3$, and $3$-$4$) each lie between terminals $X$ and $Y$. Hence they act as three identical capacitors of capacitance $\\frac{\\varepsilon_0 A}{d}$ connected in parallel, giving $C_{XY} = \\frac{3\\varepsilon_0 A}{d}$.",
    difficulty: "Tricky",
    topic: "Parallel Metallic Plates",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-45",
    subject: "physics",
    chapterId: "phy-2",
    question: "Two point charges $+q$ and $-2q$ are fixed at $(-a, 0)$ and $(+a, 0)$ respectively in the $xy$-plane. What is the locus of all points in the $xy$-plane where the net electrostatic potential is zero?",
    options: [
      "A straight line $x = -a/3$",
      "A circle centred at $(-\\frac{5a}{3}, 0)$ of radius $\\frac{4a}{3}$",
      "A circle centred at $(+\\frac{5a}{3}, 0)$ of radius $\\frac{4a}{3}$",
      "A circle centred at the origin of radius $a$"
    ],
    correctIndex: 1,
    explanation: "Setting $V = 0$ gives $\\frac{q}{\\sqrt{(x+a)^2 + y^2}} = \\frac{2q}{\\sqrt{(x-a)^2 + y^2}} \\implies 4[(x+a)^2 + y^2] = (x-a)^2 + y^2 \\implies 3x^2 + 3y^2 + 10ax + 3a^2 = 0$, which simplifies to $\\left(x + \\frac{5a}{3}\\right)^2 + y^2 = \\left(\\frac{4a}{3}\\right)^2$.",
    difficulty: "Tricky",
    topic: "Zero Potential Equipotential Locus",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-46",
    subject: "physics",
    chapterId: "phy-2",
    question: "A non-conducting solid sphere of radius $R$ carries a total charge $Q$ distributed uniformly throughout its volume. What is the ratio of the electrostatic potential at its centre to that on its surface?",
    options: [
      "$1 : 1$",
      "$2 : 1$",
      "$3 : 2$",
      "$2 : 3$"
    ],
    correctIndex: 2,
    explanation: "For a uniformly charged solid sphere, $V_{\\text{centre}} = \\frac{3}{2}\\frac{Q}{4\\pi\\varepsilon_0 R}$ and $V_{\\text{surface}} = \\frac{Q}{4\\pi\\varepsilon_0 R}$, giving $V_{\\text{centre}} : V_{\\text{surface}} = 3 : 2$.",
    difficulty: "Tricky",
    topic: "Potential of Solid Sphere",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-02-47",
    subject: "physics",
    chapterId: "phy-2",
    question: "A $2\\,\\mu\\text{F}$ capacitor is charged to $100\\,\\text{V}$, disconnected from the battery, and then connected in parallel with an uncharged capacitor $C$. If the final total electrostatic energy of the system is one-third of the initial energy, what is the value of $C$?",
    options: [
      "$1\\,\\mu\\text{F}$",
      "$2\\,\\mu\\text{F}$",
      "$6\\,\\mu\\text{F}$",
      "$4\\,\\mu\\text{F}$"
    ],
    correctIndex: 3,
    explanation: "Since total charge $Q = C_1 V_0$ is conserved, $\\frac{U_f}{U_i} = \\frac{Q^2 / [2(C_1 + C)]}{Q^2 / (2C_1)} = \\frac{C_1}{C_1 + C}$. Setting $\\frac{2}{2 + C} = \\frac{1}{3}$ yields $C = 4\\,\\mu\\text{F}$.",
    difficulty: "Tricky",
    topic: "Energy Redistribution in Capacitors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-48",
    subject: "physics",
    chapterId: "phy-2",
    question: "An infinite ladder network is constructed from identical repeating sections, where each section consists of a series capacitor of capacitance $2C$ followed by a shunt (parallel) capacitor of capacitance $C$. What is the equivalent capacitance between the input terminals?",
    options: [
      "$C$",
      "$2C$",
      "$\\frac{\\sqrt{5} - 1}{2}C$",
      "$\\frac{3}{2}C$"
    ],
    correctIndex: 0,
    explanation: "Let the equivalent capacitance be $C_{\\text{eq}}$. Adding one section puts $C_{\\text{eq}}$ in parallel with $C$ (giving $C + C_{\\text{eq}}$), and this is in series with $2C$: $C_{\\text{eq}} = \\frac{2C(C + C_{\\text{eq}})}{3C + C_{\\text{eq}}} \\implies C_{\\text{eq}}^2 + C\\,C_{\\text{eq}} - 2C^2 = 0 \\implies C_{\\text{eq}} = C$ (taking the positive root).",
    difficulty: "Tricky",
    topic: "Infinite Capacitor Ladder",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-49",
    subject: "physics",
    chapterId: "phy-2",
    question: "Three concentric thin spherical conducting shells of radii $a, b,$ and $c$ ($a < b < c$) carry uniform surface charge densities $+\\sigma, -\\sigma,$ and $+\\sigma$ respectively. Taking potential at infinity as zero, what is the electrostatic potential of the outermost shell of radius $c$?",
    options: [
      "$\\frac{\\sigma}{\\varepsilon_0}(a - b + c)$",
      "$\\frac{\\sigma}{\\varepsilon_0 c}(a^2 - b^2 + c^2)$",
      "$\\frac{\\sigma}{\\varepsilon_0 c}(a^2 + b^2 + c^2)$",
      "$\\frac{\\sigma c}{\\varepsilon_0}$"
    ],
    correctIndex: 1,
    explanation: "The total charge on the three shells is $Q_{\\text{tot}} = 4\\pi\\sigma(a^2 - b^2 + c^2)$. At radius $c$, all three shells contribute as point charges at the centre, so $V_c = \\frac{Q_{\\text{tot}}}{4\\pi\\varepsilon_0 c} = \\frac{\\sigma}{\\varepsilon_0 c}(a^2 - b^2 + c^2)$.",
    difficulty: "Tricky",
    topic: "Potential of Concentric Shells",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-02-50",
    subject: "physics",
    chapterId: "phy-2",
    question: "A short electric dipole of dipole moment $p$ is fixed at the origin. A point charge $+q_0$ is moved slowly along a circular arc of radius $r$ centred at the origin from angular position $\\theta = 0^\\circ$ (positive axial line) to $\\theta = 120^\\circ$. What is the work done by the external agent?",
    options: [
      "$\\frac{3 p q_0}{8\\pi\\varepsilon_0 r^2}$",
      "$-\\frac{p q_0}{8\\pi\\varepsilon_0 r^2}$",
      "$-\\frac{3 p q_0}{8\\pi\\varepsilon_0 r^2}$",
      "$-\\frac{p q_0}{4\\pi\\varepsilon_0 r^2}$"
    ],
    correctIndex: 2,
    explanation: "$V_1 = \\frac{p\\cos 0^\\circ}{4\\pi\\varepsilon_0 r^2} = \\frac{p}{4\\pi\\varepsilon_0 r^2}$ and $V_2 = \\frac{p\\cos 120^\\circ}{4\\pi\\varepsilon_0 r^2} = -\\frac{p}{8\\pi\\varepsilon_0 r^2}$. Thus $W_{\\text{ext}} = q_0(V_2 - V_1) = -\\frac{3 p q_0}{8\\pi\\varepsilon_0 r^2}$.",
    difficulty: "Tricky",
    topic: "Dipole Potential & Work Done",
    source: "Self-Made GUJCET 2027"
  },

  // =========================================================================
  // Chapter 3: Current Electricity (phy-3) — 35 Questions
  // =========================================================================
  {
    id: "PHY-03-16",
    subject: "physics",
    chapterId: "phy-3",
    question: "According to the microscopic theory of conduction in metals, electrical conductivity is given by $\\sigma = \\frac{n e^2 \\tau}{m}$. As the temperature of a pure metal increases, what happens to the average relaxation time $\\tau$ of free electrons?",
    options: [
      "It increases because electrons move faster.",
      "It decreases due to more frequent collisions with vibrating lattice ions.",
      "It remains constant because $n$ is constant.",
      "It first increases and then decreases."
    ],
    correctIndex: 1,
    explanation: "At higher temperatures, the thermal agitation of positive metal ions increases, causing conduction electrons to collide more frequently and reducing the average relaxation time $\\tau$.",
    difficulty: "Easy",
    topic: "Microscopic Ohm's Law",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-17",
    subject: "physics",
    chapterId: "phy-3",
    question: "The electric current through a cross-section of a wire varies with time as $I(t) = (2t + 3)\\,\\text{A}$ (where $t$ is in seconds). How much total charge flows through the cross-section from $t = 0$ to $t = 2\\,\\text{s}$?",
    options: [
      "$10\\,\\text{C}$",
      "$7\\,\\text{C}$",
      "$14\\,\\text{C}$",
      "$6\\,\\text{C}$"
    ],
    correctIndex: 0,
    explanation: "Total charge $q = \\int_0^2 I(t)\\,dt = \\int_0^2 (2t + 3)\\,dt = \\left[t^2 + 3t\\right]_0^2 = 4 + 6 = 10\\,\\text{C}$.",
    difficulty: "Easy",
    topic: "Electric Current",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-18",
    subject: "physics",
    chapterId: "phy-3",
    question: "Which statement correctly distinguishes electric current $I$ from current density $\\vec{J}$?",
    options: [
      "Both $I$ and $\\vec{J}$ are vector quantities.",
      "$I$ is a vector while $\\vec{J}$ is a scalar with SI unit $\\text{A}\\cdot\\text{m}^{-2}$.",
      "$I$ is a scalar while $\\vec{J}$ is a vector with SI unit $\\text{A}\\cdot\\text{m}^{-2}$.",
      "Both $I$ and $\\vec{J}$ are scalar quantities."
    ],
    correctIndex: 2,
    explanation: "Electric current $I$ is a scalar quantity (in $\\text{A}$), whereas current density $\\vec{J}$ is a vector directed along the flow of positive charge (in $\\text{A}\\cdot\\text{m}^{-2}$).",
    difficulty: "Easy",
    topic: "Current Density",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-19",
    subject: "physics",
    chapterId: "phy-3",
    question: "Why are alloys such as Manganin and Constantan widely used to construct standard wire-bound resistors?",
    options: [
      "They have very low resistivity and high temperature coefficient of resistance.",
      "They have zero resistivity at room temperature.",
      "Their resistance decreases rapidly with rising temperature.",
      "They have high resistivity and a very small temperature coefficient of resistance."
    ],
    correctIndex: 3,
    explanation: "Manganin and Constantan possess high resistivity (compact coils) and negligible temperature coefficient $\\alpha$, so their resistance stays nearly constant over temperature variations.",
    difficulty: "Easy",
    topic: "Resistivity of Alloys",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-20",
    subject: "physics",
    chapterId: "phy-3",
    question: "What is the dimensional formula of electrical resistivity $\\rho$?",
    options: [
      "$[M^1 L^2 T^{-3} A^{-2}]$",
      "$[M^1 L^3 T^{-3} A^{-2}]$",
      "$[M^1 L^3 T^{-2} A^{-2}]$",
      "$[M^{-1} L^{-3} T^3 A^2]$"
    ],
    correctIndex: 1,
    explanation: "From $R = \\frac{V}{I} = \\frac{W}{qI}$, $[R] = \\frac{[ML^2 T^{-2}]}{[AT][A]} = [ML^2 T^{-3} A^{-2}]$. Since $\\rho = \\frac{RA}{l}$, $[\\rho] = [ML^2 T^{-3} A^{-2}][L] = [M^1 L^3 T^{-3} A^{-2}]$.",
    difficulty: "Easy",
    topic: "Resistivity Dimensions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-21",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two cylindrical copper wires have their lengths in the ratio $1 : 2$ and their radii in the ratio $2 : 1$. What is the ratio of their electrical resistances $R_1 : R_2$?",
    options: [
      "$1 : 8$",
      "$8 : 1$",
      "$1 : 4$",
      "$2 : 1$"
    ],
    correctIndex: 0,
    explanation: "Since both wires are of copper (same $\\rho$), $R = \\frac{\\rho l}{\\pi r^2} \\implies \\frac{R_1}{R_2} = \\left(\\frac{l_1}{l_2}\\right)\\left(\\frac{r_2}{r_1}\\right)^2 = \\left(\\frac{1}{2}\\right)\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{8}$.",
    difficulty: "Easy",
    topic: "Resistance of Wires",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-22",
    subject: "physics",
    chapterId: "phy-3",
    question: "Which modification will increase the internal resistance $r$ of a galvanic cell?",
    options: [
      "Increasing the surface area of the electrodes immersed in the electrolyte",
      "Decreasing the distance between the two electrodes",
      "Increasing the separation between the two electrodes",
      "Connecting a smaller external resistor across the cell"
    ],
    correctIndex: 2,
    explanation: "Internal resistance of a cell is directly proportional to the separation between the electrodes and inversely proportional to their immersed area; it does not depend on the external circuit.",
    difficulty: "Easy",
    topic: "Internal Resistance of Cell",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-23",
    subject: "physics",
    chapterId: "phy-3",
    question: "An isolated cell shows an open-circuit potential difference of $1.5\\,\\text{V}$ across its terminals. When its terminals are directly short-circuited by a thick copper wire of negligible resistance, a steady current of $3.0\\,\\text{A}$ flows. What is the internal resistance of the cell?",
    options: [
      "$4.5\\,\\Omega$",
      "$2.0\\,\\Omega$",
      "$1.5\\,\\Omega$",
      "$0.5\\,\\Omega$"
    ],
    correctIndex: 3,
    explanation: "Open-circuit voltage equals EMF $E = 1.5\\,\\text{V}$. On short-circuiting ($R = 0$), $I_{\\text{sc}} = \\frac{E}{r} \\implies r = \\frac{1.5}{3.0} = 0.5\\,\\Omega$.",
    difficulty: "Easy",
    topic: "EMF and Internal Resistance",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-24",
    subject: "physics",
    chapterId: "phy-3",
    question: "A steady current of $2\\,\\text{A}$ flows through a $10\\,\\Omega$ resistor for $5\\,\\text{s}$. How much thermal energy is dissipated in the resistor?",
    options: [
      "$200\\,\\text{J}$",
      "$100\\,\\text{J}$",
      "$40\\,\\text{J}$",
      "$400\\,\\text{J}$"
    ],
    correctIndex: 0,
    explanation: "By Joule's law of heating, $H = I^2 R t = (2)^2 \\times 10 \\times 5 = 200\\,\\text{J}$.",
    difficulty: "Easy",
    topic: "Joule Heating",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-25",
    subject: "physics",
    chapterId: "phy-3",
    question: "Which material exhibits a region of negative differential resistance (where current decreases as applied voltage increases) on its $I$-$V$ characteristic curve?",
    options: [
      "Nichrome",
      "Gallium arsenide ($\\text{GaAs}$)",
      "Copper",
      "Manganin"
    ],
    correctIndex: 1,
    explanation: "Gallium arsenide ($\\text{GaAs}$) is a non-ohmic semiconductor material whose $I$-$V$ characteristic has a non-linear region with negative slope (negative differential resistance).",
    difficulty: "Easy",
    topic: "Limitations of Ohm's Law",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-26",
    subject: "physics",
    chapterId: "phy-3",
    question: "Five identical resistors, each of resistance $R$, are first connected in series to give equivalent resistance $R_s$, and then connected in parallel to give equivalent resistance $R_p$. What is the ratio $R_s : R_p$?",
    options: [
      "$5 : 1$",
      "$1 : 25$",
      "$25 : 1$",
      "$10 : 1$"
    ],
    correctIndex: 2,
    explanation: "For $n = 5$ identical resistors, $R_s = 5R$ and $R_p = \\frac{R}{5}$, giving $\\frac{R_s}{R_p} = \\frac{5R}{R/5} = 25 : 1$.",
    difficulty: "Easy",
    topic: "Combination of Resistors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-27",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a hydrogen discharge tube, $3 \\times 10^{18}$ protons move from left to right and $2 \\times 10^{18}$ electrons move from right to left across a given cross-section every second. What is the magnitude of the net electric current through the cross-section?",
    options: [
      "$0.16\\,\\text{A}$",
      "$0.48\\,\\text{A}$",
      "$0.32\\,\\text{A}$",
      "$0.80\\,\\text{A}$"
    ],
    correctIndex: 3,
    explanation: "Protons moving right and electrons moving left both constitute conventional current from left to right: $I = (n_p + n_e)e = (3 \\times 10^{18} + 2 \\times 10^{18})(1.6 \\times 10^{-19}) = 0.80\\,\\text{A}$.",
    difficulty: "Easy",
    topic: "Electric Current",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-28",
    subject: "physics",
    chapterId: "phy-3",
    question: "A uniform wire of total resistance $24\\,\\Omega$ is bent to form a closed equilateral triangle $ABC$. What is the equivalent resistance between the two vertices $A$ and $B$?",
    options: [
      "$8\\,\\Omega$",
      "$\\frac{16}{3}\\,\\Omega$",
      "$12\\,\\Omega$",
      "$6\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "Each side of the triangle has resistance $8\\,\\Omega$. Between $A$ and $B$, side $AB$ ($8\\,\\Omega$) is in parallel with the series path $ACB$ ($8 + 8 = 16\\,\\Omega$): $R_{AB} = \\frac{8 \\times 16}{8 + 16} = \\frac{16}{3}\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Combination of Resistors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-29",
    subject: "physics",
    chapterId: "phy-3",
    question: "A metallic wire of resistance $20\\,\\Omega$ is stretched uniformly so that its length increases by $10\\%$ at constant volume. What is the new resistance of the wire?",
    options: [
      "$24.2\\,\\Omega$",
      "$22.0\\,\\Omega$",
      "$24.0\\,\\Omega$",
      "$21.0\\,\\Omega$"
    ],
    correctIndex: 0,
    explanation: "At constant volume ($A'l' = Al$), $R \\propto l^2$. With $l' = 1.1\\,l$, $R' = (1.1)^2 R = 1.21 \\times 20 = 24.2\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Resistance and Stretching",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-30",
    subject: "physics",
    chapterId: "phy-3",
    question: "For a cell connected to a variable load, the straight-line graph of terminal potential difference $V$ (vertical axis) versus current $I$ (horizontal axis) has a $V$-intercept of $6.0\\,\\text{V}$ and an $I$-intercept of $3.0\\,\\text{A}$. What are the EMF $E$ and internal resistance $r$ of the cell?",
    options: [
      "$E = 6.0\\,\\text{V},\\; r = 0.5\\,\\Omega$",
      "$E = 3.0\\,\\text{V},\\; r = 2.0\\,\\Omega$",
      "$E = 6.0\\,\\text{V},\\; r = 2.0\\,\\Omega$",
      "$E = 18\\,\\text{V},\\; r = 2.0\\,\\Omega$"
    ],
    correctIndex: 2,
    explanation: "From $V = E - Ir$, the $V$-intercept ($I = 0$) gives $E = 6.0\\,\\text{V}$, and the magnitude of the slope equals $r = \\frac{6.0}{3.0} = 2.0\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Cell Characteristic Graph",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-31",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two resistors $R_1 = 4\\,\\Omega$ and $R_2 = 12\\,\\Omega$ are connected across the same ideal DC voltage source $V$, first in series (total power $P_s$) and then in parallel (total power $P_p$). What is the ratio $P_p : P_s$?",
    options: [
      "$3 : 16$",
      "$4 : 1$",
      "$8 : 3$",
      "$16 : 3$"
    ],
    correctIndex: 3,
    explanation: "$R_s = 4 + 12 = 16\\,\\Omega$ and $R_p = \\frac{4 \\times 12}{4 + 12} = 3\\,\\Omega$. Across fixed voltage $V$, $P = \\frac{V^2}{R}$, so $\\frac{P_p}{P_s} = \\frac{R_s}{R_p} = \\frac{16}{3}$.",
    difficulty: "Moderate",
    topic: "Electrical Power",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-32",
    subject: "physics",
    chapterId: "phy-3",
    question: "A potential difference of $5\\,\\text{V}$ is maintained across a uniform copper wire of length $2\\,\\text{m}$. If the free electrons acquire a drift speed of $1.0 \\times 10^{-3}\\,\\text{m/s}$, what is the mobility of electrons in the wire?",
    options: [
      "$2.5 \\times 10^{-4}\\,\\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$",
      "$4.0 \\times 10^{-4}\\,\\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$",
      "$2.0 \\times 10^{-4}\\,\\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$",
      "$4.0 \\times 10^{-3}\\,\\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$"
    ],
    correctIndex: 1,
    explanation: "Electric field $E = \\frac{V}{L} = \\frac{5}{2} = 2.5\\,\\text{V/m}$. Mobility $\\mu = \\frac{v_d}{E} = \\frac{1.0 \\times 10^{-3}}{2.5} = 4.0 \\times 10^{-4}\\,\\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$.",
    difficulty: "Moderate",
    topic: "Mobility & Drift Velocity",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-33",
    subject: "physics",
    chapterId: "phy-3",
    question: "A solid rectangular metallic block has dimensions $1\\,\\text{cm} \\times 2\\,\\text{cm} \\times 4\\,\\text{cm}$. What is the ratio of the maximum resistance to the minimum resistance between pairs of opposite parallel faces of the block?",
    options: [
      "$16 : 1$",
      "$4 : 1$",
      "$8 : 1$",
      "$2 : 1$"
    ],
    correctIndex: 0,
    explanation: "Maximum resistance occurs along the longest length ($l = 4\\,\\text{cm}, A = 1 \\times 2 = 2\\,\\text{cm}^2$): $R_{\\max} = \\rho\\frac{4}{2} = 2\\rho$. Minimum resistance occurs along the shortest length ($l = 1\\,\\text{cm}, A = 2 \\times 4 = 8\\,\\text{cm}^2$): $R_{\\min} = \\rho\\frac{1}{8}$. Hence $R_{\\max} : R_{\\min} = 16 : 1$.",
    difficulty: "Moderate",
    topic: "Resistivity & Geometry",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-34",
    subject: "physics",
    chapterId: "phy-3",
    question: "$24$ identical cells, each of EMF $2\\,\\text{V}$ and internal resistance $0.5\\,\\Omega$, are arranged in $m$ parallel rows of $n$ series cells per row ($mn = 24$) to deliver maximum current to an external resistor $R = 3\\,\\Omega$. What are $n$ and $m$?",
    options: [
      "$n = 6,\\; m = 4$",
      "$n = 8,\\; m = 3$",
      "$n = 12,\\; m = 2$",
      "$n = 24,\\; m = 1$"
    ],
    correctIndex: 2,
    explanation: "For maximum current in mixed grouping, total internal resistance equals load resistance: $\\frac{nr}{m} = R \\implies \\frac{0.5n}{m} = 3 \\implies n = 6m$. Since $mn = 24$, $6m^2 = 24 \\implies m = 2$ and $n = 12$.",
    difficulty: "Moderate",
    topic: "Mixed Grouping of Cells",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-35",
    subject: "physics",
    chapterId: "phy-3",
    question: "Electrical power $P$ is transmitted over long cables of total resistance $R_c$ at a voltage $V$. If the transmission voltage is stepped up to $5V$ while delivering the same power $P$, the Joule power loss in the transmission cables becomes:",
    options: [
      "$5$ times smaller",
      "$25$ times larger",
      "$5$ times larger",
      "$25$ times smaller"
    ],
    correctIndex: 3,
    explanation: "Line current is $I = \\frac{P}{V}$, so cable power loss is $P_{\\text{loss}} = I^2 R_c = \\frac{P^2 R_c}{V^2} \\propto \\frac{1}{V^2}$. Increasing $V$ by a factor of $5$ reduces power loss by a factor of $5^2 = 25$.",
    difficulty: "Moderate",
    topic: "Power Transmission Loss",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-36",
    subject: "physics",
    chapterId: "phy-3",
    question: "Three terminals held at potentials $V_A = 12\\,\\text{V}$, $V_B = 6\\,\\text{V}$, and $V_C = 0\\,\\text{V}$ are connected to a single junction $O$ through resistors of $2\\,\\Omega$, $3\\,\\Omega$, and $6\\,\\Omega$ respectively. What is the steady-state potential $V_O$ at junction $O$?",
    options: [
      "$6\\,\\text{V}$",
      "$8\\,\\text{V}$",
      "$9\\,\\text{V}$",
      "$7\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "By Kirchhoff's junction rule at $O$, $\\frac{V_O - 12}{2} + \\frac{V_O - 6}{3} + \\frac{V_O - 0}{6} = 0$. Multiplying by $6$ gives $3(V_O - 12) + 2(V_O - 6) + V_O = 0 \\implies 6V_O = 48 \\implies V_O = 8\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Kirchhoff's Junction Rule",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-37",
    subject: "physics",
    chapterId: "phy-3",
    question: "An electric kettle has two heating coils. When connected individually to the same AC mains, coil $1$ boils a fixed amount of water in $10\\,\\text{min}$ and coil $2$ boils it in $15\\,\\text{min}$. How long will it take to boil the same amount of water if both coils are connected in parallel across the same mains?",
    options: [
      "$6\\,\\text{min}$",
      "$12.5\\,\\text{min}$",
      "$25\\,\\text{min}$",
      "$5\\,\\text{min}$"
    ],
    correctIndex: 0,
    explanation: "In parallel across fixed voltage $V$, powers add: $P = P_1 + P_2$. Since required heat $H = P t$ is constant, $\\frac{1}{t_p} = \\frac{1}{t_1} + \\frac{1}{t_2} = \\frac{1}{10} + \\frac{1}{15} = \\frac{1}{6} \\implies t_p = 6\\,\\text{min}$.",
    difficulty: "Moderate",
    topic: "Joule Heating & Power",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-38",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a meter bridge, a resistor $R$ in the left gap and a resistor $S$ in the right gap give a null point at $40\\,\\text{cm}$ from the left end. When a $12\\,\\Omega$ resistor is connected in series with $R$ in the left gap, the null point shifts to $60\\,\\text{cm}$ from the left end. What is the value of $S$?",
    options: [
      "$9.6\\,\\Omega$",
      "$12.0\\,\\Omega$",
      "$14.4\\,\\Omega$",
      "$18.0\\,\\Omega$"
    ],
    correctIndex: 2,
    explanation: "Initially, $\\frac{R}{S} = \\frac{40}{60} = \\frac{2}{3}$. After adding $12\\,\\Omega$ in series with $R$, $\\frac{R + 12}{S} = \\frac{60}{40} = \\frac{3}{2}$. Subtracting the two gives $\\frac{12}{S} = \\frac{3}{2} - \\frac{2}{3} = \\frac{5}{6} \\implies S = \\frac{72}{5} = 14.4\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Meter Bridge",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-39",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two cells with EMFs $E_1 = 9\\,\\text{V}, r_1 = 2\\,\\Omega$ and $E_2 = 3\\,\\text{V}, r_2 = 1\\,\\Omega$ are connected in parallel with opposite polarities (positive terminal of cell $1$ joined to negative terminal of cell $2$). What is the magnitude of the equivalent EMF of this combination?",
    options: [
      "$5.0\\,\\text{V}$",
      "$3.0\\,\\text{V}$",
      "$6.0\\,\\text{V}$",
      "$1.0\\,\\text{V}$"
    ],
    correctIndex: 3,
    explanation: "For cells in parallel with opposite polarities, $E_{\\text{eq}} = \\frac{|E_1 r_2 - E_2 r_1|}{r_1 + r_2} = \\frac{|9(1) - 3(2)|}{2 + 1} = \\frac{3}{3} = 1.0\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Cells in Parallel",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-40",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a resistor bridge $ACBD$ connected across terminals $A$ and $B$, the resistances are $R_{AC} = 10\\,\\Omega$, $R_{CB} = 20\\,\\Omega$, $R_{AD} = 5\\,\\Omega$, $R_{DB} = 10\\,\\Omega$, and a $50\\,\\Omega$ resistor bridges $C$ and $D$. What is the equivalent resistance between $A$ and $B$?",
    options: [
      "$15\\,\\Omega$",
      "$10\\,\\Omega$",
      "$20\\,\\Omega$",
      "$45\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "Since $\\frac{R_{AC}}{R_{CB}} = \\frac{10}{20} = \\frac{5}{10} = \\frac{R_{AD}}{R_{DB}}$, the bridge is balanced and the $50\\,\\Omega$ resistor carries zero current. Upper branch $= 30\\,\\Omega$, lower branch $= 15\\,\\Omega$, so $R_{AB} = \\frac{30 \\times 15}{30 + 15} = 10\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Wheatstone Bridge",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-41",
    subject: "physics",
    chapterId: "phy-3",
    question: "A carbon resistor ($R_1$ at $0^\\circ\\text{C}$, $\\alpha_1 = -5 \\times 10^{-4}\\,{^\\circ\\text{C}}^{-1}$) is connected in series with a nichrome resistor ($R_2 = 20\\,\\Omega$ at $0^\\circ\\text{C}$, $\\alpha_2 = +4 \\times 10^{-4}\\,{^\\circ\\text{C}}^{-1}$). What should be the value of $R_1$ so that the total series resistance is independent of temperature?",
    options: [
      "$16\\,\\Omega$",
      "$25\\,\\Omega$",
      "$10\\,\\Omega$",
      "$20\\,\\Omega$"
    ],
    correctIndex: 0,
    explanation: "For zero net temperature variation, $\\Delta R_1 + \\Delta R_2 = 0 \\implies R_1\\alpha_1 + R_2\\alpha_2 = 0$. Thus $R_1 = -R_2\\frac{\\alpha_2}{\\alpha_1} = 20 \\times \\frac{4 \\times 10^{-4}}{5 \\times 10^{-4}} = 16\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Temperature Dependence of Resistance",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-42",
    subject: "physics",
    chapterId: "phy-3",
    question: "A cell of EMF $E$ and internal resistance $r$ delivers the exact same power to an external resistor $R_1 = 4\\,\\Omega$ as it does when connected to an external resistor $R_2 = 9\\,\\Omega$. What is the internal resistance $r$ of the cell?",
    options: [
      "$6.5\\,\\Omega$",
      "$5.0\\,\\Omega$",
      "$6.0\\,\\Omega$",
      "$2.5\\,\\Omega$"
    ],
    correctIndex: 2,
    explanation: "Equating $P_1 = \\frac{E^2 R_1}{(R_1 + r)^2} = \\frac{E^2 R_2}{(R_2 + r)^2}$ simplifies to $r^2 = R_1 R_2$. Hence $r = \\sqrt{4 \\times 9} = 6.0\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Electrical Power & Internal Resistance",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-43",
    subject: "physics",
    chapterId: "phy-3",
    question: "An infinite resistor ladder is constructed from identical repeating sections, where each section has a $1\\,\\Omega$ resistor in the upper series line followed by a $2\\,\\Omega$ resistor in the vertical shunt branch. What is the equivalent resistance between the input terminals?",
    options: [
      "$1.5\\,\\Omega$",
      "$3.0\\,\\Omega$",
      "$2.5\\,\\Omega$",
      "$2.0\\,\\Omega$"
    ],
    correctIndex: 3,
    explanation: "Let the equivalent resistance be $R$. Adding one section gives $R = 1 + \\frac{2R}{2 + R} \\implies R^2 + 2R = 2 + R + 2R \\implies R^2 - R - 2 = 0 \\implies (R - 2)(R + 1) = 0$. Taking the positive root gives $R = 2.0\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Infinite Resistor Ladder",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-44",
    subject: "physics",
    chapterId: "phy-3",
    question: "A uniform wire of total resistance $16\\,\\Omega$ is bent into a closed circle. Two points $P$ and $Q$ on the circumference subtend an angle of $90^\\circ$ at the centre of the circle. What is the equivalent resistance between $P$ and $Q$?",
    options: [
      "$4\\,\\Omega$",
      "$3\\,\\Omega$",
      "$6\\,\\Omega$",
      "$2\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "The $90^\\circ$ arc has one-fourth of the total resistance ($R_1 = 4\\,\\Omega$) and the remaining $270^\\circ$ arc has $R_2 = 12\\,\\Omega$. Connected in parallel between $P$ and $Q$, $R_{PQ} = \\frac{4 \\times 12}{4 + 12} = 3\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Combination of Resistors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-45",
    subject: "physics",
    chapterId: "phy-3",
    question: "A cell of EMF $E$ and internal resistance $r$ supplies power to an external variable resistor $R$. When the power delivered to $R$ is $75\\%$ of the maximum possible power deliverable by the cell, what are the two possible values of circuit efficiency $\\eta = \\frac{R}{R + r}$?",
    options: [
      "$25\\%$ and $75\\%$",
      "$30\\%$ and $70\\%$",
      "$50\\%$ and $75\\%$",
      "$20\\%$ and $80\\%$"
    ],
    correctIndex: 0,
    explanation: "Setting $\\frac{E^2 R}{(R + r)^2} = \\frac{3}{4}\\left(\\frac{E^2}{4r}\\right)$ gives $3R^2 - 10Rr + 3r^2 = 0 \\implies R = 3r$ or $R = \\frac{r}{3}$. The corresponding efficiencies $\\eta = \\frac{R}{R + r}$ are $\\frac{3r}{4r} = 75\\%$ and $\\frac{r/3}{4r/3} = 25\\%$.",
    difficulty: "Tricky",
    topic: "Maximum Power & Efficiency",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-46",
    subject: "physics",
    chapterId: "phy-3",
    question: "A solid cylindrical rod of length $L$ and uniform cross-sectional area $A$ has a resistivity that varies linearly along its axis $x$ ($0 \\le x \\le L$) as $\\rho(x) = \\rho_0\\left(1 + \\frac{x}{L}\\right)$. What is the total electrical resistance of the rod?",
    options: [
      "$\\frac{2\\rho_0 L}{A}$",
      "$\\frac{\\rho_0 L}{A}$",
      "$\\frac{3\\rho_0 L}{2A}$",
      "$\\frac{3\\rho_0 L}{A}$"
    ],
    correctIndex: 2,
    explanation: "Integrating elemental slabs $dR = \\frac{\\rho(x)\\,dx}{A}$ from $0$ to $L$: $R = \\frac{\\rho_0}{A}\\int_0^L \\left(1 + \\frac{x}{L}\\right)dx = \\frac{\\rho_0}{A}\\left(L + \\frac{L}{2}\\right) = \\frac{3\\rho_0 L}{2A}$.",
    difficulty: "Tricky",
    topic: "Non-Uniform Resistivity",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-47",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two electric bulbs $B_1$ (rated $40\\,\\text{W}, 220\\,\\text{V}$) and $B_2$ (rated $100\\,\\text{W}, 220\\,\\text{V}$) are connected in series across a $440\\,\\text{V}$ supply. Assuming constant filament resistances, what happens?",
    options: [
      "Neither bulb fuses.",
      "Both bulbs fuse immediately.",
      "Only the $100\\,\\text{W}$ bulb fuses.",
      "Only the $40\\,\\text{W}$ bulb fuses."
    ],
    correctIndex: 3,
    explanation: "Resistances are in the ratio $R_1 : R_2 = \\frac{1}{40} : \\frac{1}{100} = 5 : 2$. Across $440\\,\\text{V}$ in series, $V_1 = \\frac{5}{7} \\times 440 \\approx 314.3\\,\\text{V} > 220\\,\\text{V}$ while $V_2 = \\frac{2}{7} \\times 440 \\approx 125.7\\,\\text{V} < 220\\,\\text{V}$. Thus only the $40\\,\\text{W}$ bulb fuses.",
    difficulty: "Tricky",
    topic: "Rated Power & Series Connection",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-03-48",
    subject: "physics",
    chapterId: "phy-3",
    question: "A $10\\,\\text{V}$ ideal cell in series with a $1\\,\\Omega$ resistor and a $4\\,\\text{V}$ ideal cell in series with a $2\\,\\Omega$ resistor are connected in parallel (with both positive terminals joined to node $A$ and both negative terminals joined to node $B$). A $2\\,\\Omega$ load resistor is connected directly between $A$ and $B$. What is the current through the $2\\,\\Omega$ load resistor?",
    options: [
      "$2.0\\,\\text{A}$",
      "$3.0\\,\\text{A}$",
      "$4.0\\,\\text{A}$",
      "$1.5\\,\\text{A}$"
    ],
    correctIndex: 1,
    explanation: "Taking $V_B = 0$ and applying KCL at node $A$: $\\frac{V_A - 10}{1} + \\frac{V_A - 4}{2} + \\frac{V_A}{2} = 0 \\implies 2(V_A - 10) + (V_A - 4) + V_A = 0 \\implies 4V_A = 24 \\implies V_A = 6\\,\\text{V}$. Thus current in the $2\\,\\Omega$ load is $I = \\frac{6}{2} = 3.0\\,\\text{A}$.",
    difficulty: "Tricky",
    topic: "Kirchhoff's Multi-Branch Circuit",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-49",
    subject: "physics",
    chapterId: "phy-3",
    question: "Six identical resistors, each of resistance $6\\,\\Omega$, are connected along the six edges of a regular tetrahedron $ABCD$. What is the equivalent resistance between vertices $A$ and $B$?",
    options: [
      "$3\\,\\Omega$",
      "$2\\,\\Omega$",
      "$4\\,\\Omega$",
      "$6\\,\\Omega$"
    ],
    correctIndex: 0,
    explanation: "By symmetry, vertices $C$ and $D$ are at the same potential ($V_C = V_D$), so edge $CD$ carries zero current and can be removed. Three parallel paths remain between $A$ and $B$: direct edge $AB$ ($6\\,\\Omega$), $ACB$ ($12\\,\\Omega$), and $ADB$ ($12\\,\\Omega$). Thus $\\frac{1}{R_{AB}} = \\frac{1}{6} + \\frac{1}{12} + \\frac{1}{12} = \\frac{1}{3} \\implies R_{AB} = 3\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Symmetric Resistor Network",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-03-50",
    subject: "physics",
    chapterId: "phy-3",
    question: "A metallic conductor of length $L$ and non-uniform cross-section carries a steady current $I$. If $m_e$ and $e$ are the mass and charge magnitude of an electron respectively, what is the magnitude of the total linear momentum of all free conduction electrons in the conductor?",
    options: [
      "$\\frac{m_e I}{e L}$",
      "$\\frac{e I L}{m_e}$",
      "$\\frac{m_e I L}{e}$",
      "Cannot be determined without knowing cross-sectional area"
    ],
    correctIndex: 2,
    explanation: "For an elemental slice $dx$ of area $A(x)$, the number of free electrons is $dN = n A(x)\\,dx$ and drift speed is $v_d = \\frac{I}{n e A(x)}$. Thus $dP = dN\\,m_e v_d = \\frac{m_e I}{e}\\,dx$, which integrates from $0$ to $L$ to give $P = \\frac{m_e I L}{e}$.",
    difficulty: "Tricky",
    topic: "Drift Velocity & Momentum",
    source: "Self-Made GUJCET 2027"
  },

  // =========================================================================
  // Chapter 4: Moving Charges and Magnetism (phy-4) — 35 Questions
  // =========================================================================
  {
    id: "PHY-04-16",
    subject: "physics",
    chapterId: "phy-4",
    question: "What is the dimensional formula of magnetic field intensity (magnetic flux density) $B$?",
    options: [
      "$[M^1 L^1 T^{-2} A^{-1}]$",
      "$[M^1 L^0 T^{-2} A^{-1}]$",
      "$[M^1 L^0 T^{-1} A^{-1}]$",
      "$[M^1 L^2 T^{-2} A^{-1}]$"
    ],
    correctIndex: 1,
    explanation: "From $F = IlB$, $[B] = \\frac{[F]}{[I][l]} = \\frac{[M^1 L^1 T^{-2}]}{[A][L]} = [M^1 L^0 T^{-2} A^{-1}]$.",
    difficulty: "Easy",
    topic: "Magnetic Field Dimensions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-17",
    subject: "physics",
    chapterId: "phy-4",
    question: "Which of the following is an SI unit of permeability of free space $\\mu_0$?",
    options: [
      "$\\text{T}\\cdot\\text{m}\\cdot\\text{A}^{-1}$",
      "$\\text{T}\\cdot\\text{A}\\cdot\\text{m}^{-1}$",
      "$\\text{N}\\cdot\\text{m}^2\\cdot\\text{A}^{-2}$",
      "$\\text{Wb}\\cdot\\text{m}^{-2}$"
    ],
    correctIndex: 0,
    explanation: "From Ampere's law $B = \\frac{\\mu_0 I}{2\\pi r}$, $\\mu_0 = \\frac{2\\pi r B}{I}$ has SI unit $\\text{T}\\cdot\\text{m}\\cdot\\text{A}^{-1}$ (also equal to $\\text{N}\\cdot\\text{A}^{-2}$).",
    difficulty: "Easy",
    topic: "Biot-Savart & Ampere Law",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-18",
    subject: "physics",
    chapterId: "phy-4",
    question: "Which expression involving permeability of free space $\\mu_0$ and permittivity of free space $\\varepsilon_0$ equals the speed of light $c$ in vacuum?",
    options: [
      "$\\sqrt{\\mu_0 \\varepsilon_0}$",
      "$\\frac{\\mu_0}{\\varepsilon_0}$",
      "$\\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$",
      "$\\frac{1}{\\mu_0 \\varepsilon_0}$"
    ],
    correctIndex: 2,
    explanation: "In vacuum, electromagnetic waves propagate at speed $c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3 \\times 10^8\\,\\text{m/s}$.",
    difficulty: "Easy",
    topic: "Magnetic Constants",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-19",
    subject: "physics",
    chapterId: "phy-4",
    question: "A proton is projected with a speed of $2 \\times 10^6\\,\\text{m/s}$ parallel to the field lines of a uniform magnetic field of $0.4\\,\\text{T}$. What is the magnitude of the magnetic force acting on the proton?",
    options: [
      "$1.28 \\times 10^{-13}\\,\\text{N}$",
      "$6.4 \\times 10^{-14}\\,\\text{N}$",
      "$3.2 \\times 10^{-13}\\,\\text{N}$",
      "$0$"
    ],
    correctIndex: 3,
    explanation: "Magnetic force is $F = qvB\\sin\\theta$. Since the proton moves parallel to $\\vec{B}$ ($\\theta = 0^\\circ$), $F = 0$.",
    difficulty: "Easy",
    topic: "Lorentz Magnetic Force",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-20",
    subject: "physics",
    chapterId: "phy-4",
    question: "An electron enters a uniform magnetic field perpendicular to the field with speed $v$, describing a circular orbit of radius $R$ and time period $T$. If its entry speed is doubled to $2v$ in the same magnetic field, what are the new radius and time period?",
    options: [
      "Radius $2R$ and time period $2T$",
      "Radius $2R$ and time period $T$",
      "Radius $R$ and time period $T/2$",
      "Radius $4R$ and time period $2T$"
    ],
    correctIndex: 1,
    explanation: "Orbital radius $R = \\frac{mv}{qB} \\propto v$, so doubling $v$ doubles the radius to $2R$. Time period $T = \\frac{2\\pi m}{qB}$ is independent of speed, so it remains $T$.",
    difficulty: "Easy",
    topic: "Cyclotron Frequency & Period",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-21",
    subject: "physics",
    chapterId: "phy-4",
    question: "A thin wire carrying a steady current $I$ is bent into a circular arc of radius $R$ that subtends a $90^\\circ$ angle at its centre. What is the magnitude of the magnetic field at the centre of the arc?",
    options: [
      "$\\frac{\\mu_0 I}{8R}$",
      "$\\frac{\\mu_0 I}{4R}$",
      "$\\frac{\\mu_0 I}{2R}$",
      "$\\frac{\\mu_0 I}{4\\pi R}$"
    ],
    correctIndex: 0,
    explanation: "A circular arc subtending angle $\\theta$ (in radians) produces $B = \\frac{\\mu_0 I \\theta}{4\\pi R}$. For $\\theta = \\frac{\\pi}{2}$, $B = \\frac{\\mu_0 I (\\pi/2)}{4\\pi R} = \\frac{\\mu_0 I}{8R}$.",
    difficulty: "Easy",
    topic: "Biot-Savart Law: Circular Arc",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-22",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two long parallel copper wires carry steady currents in the same direction, while two parallel electron beams travel in the same direction in vacuum at speed $v \\ll c$. What is the net force between the two wires and between the two electron beams respectively?",
    options: [
      "Both pairs attract each other.",
      "Both pairs repel each other.",
      "The wires attract each other, while the electron beams repel each other.",
      "The wires repel each other, while the electron beams attract each other."
    ],
    correctIndex: 2,
    explanation: "Current-carrying wires are electrically neutral, so only the attractive magnetic force acts between parallel currents. Electron beams carry net negative charge, and for $v \\ll c$ the electrostatic repulsion far exceeds the magnetic attraction.",
    difficulty: "Easy",
    topic: "Parallel Currents & Beams",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-23",
    subject: "physics",
    chapterId: "phy-4",
    question: "An air-core toroid has a mean radius of $20\\,\\text{cm}$, $1000$ total turns, and carries a steady current of $2.0\\,\\text{A}$. Taking $\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$, what is the magnetic field inside the core of the toroid?",
    options: [
      "$1.0\\,\\text{mT}$",
      "$4.0\\,\\text{mT}$",
      "$0.5\\,\\text{mT}$",
      "$2.0\\,\\text{mT}$"
    ],
    correctIndex: 3,
    explanation: "Inside a toroid, $B = \\frac{\\mu_0 N I}{2\\pi R} = \\frac{(4\\pi \\times 10^{-7})(1000)(2.0)}{2\\pi (0.20)} = 2.0 \\times 10^{-3}\\,\\text{T} = 2.0\\,\\text{mT}$.",
    difficulty: "Easy",
    topic: "Magnetic Field of Toroid",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-24",
    subject: "physics",
    chapterId: "phy-4",
    question: "The number of turns $N$ in the coil of a moving-coil galvanometer is doubled (which also doubles the coil resistance $R$), while $B$, coil area $A$, and torsional constant $k$ remain unchanged. How do its current sensitivity $I_s$ and voltage sensitivity $V_s$ change?",
    options: [
      "$I_s$ doubles, while $V_s$ remains unchanged.",
      "Both $I_s$ and $V_s$ double.",
      "$I_s$ remains unchanged, while $V_s$ halves.",
      "Both $I_s$ and $V_s$ remain unchanged."
    ],
    correctIndex: 0,
    explanation: "Current sensitivity $I_s = \\frac{NBA}{k}$ doubles when $N$ doubles. Voltage sensitivity $V_s = \\frac{NBA}{kR}$ stays unchanged because both $N$ and $R$ double.",
    difficulty: "Easy",
    topic: "Moving Coil Galvanometer",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-25",
    subject: "physics",
    chapterId: "phy-4",
    question: "What are the internal resistances of an ideal ammeter and an ideal voltmeter respectively?",
    options: [
      "Infinite and zero",
      "Zero and infinite",
      "Both zero",
      "Both infinite"
    ],
    correctIndex: 1,
    explanation: "An ideal ammeter (connected in series) must introduce zero voltage drop, so its resistance is zero. An ideal voltmeter (connected in parallel) must draw zero current, so its resistance is infinite.",
    difficulty: "Easy",
    topic: "Ammeter and Voltmeter",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-26",
    subject: "physics",
    chapterId: "phy-4",
    question: "What is the gyromagnetic ratio (the ratio of the magnitude of orbital magnetic dipole moment $\\mu_l$ to orbital angular momentum $L$) for an electron revolving in a circular orbit?",
    options: [
      "$\\frac{2m_e}{e}$",
      "$\\frac{e}{m_e}$",
      "$\\frac{e}{2m_e}$",
      "$\\frac{e h}{4\\pi m_e}$"
    ],
    correctIndex: 2,
    explanation: "Since $\\mu_l = \\frac{evr}{2}$ and $L = m_e vr$, their ratio is $\\frac{\\mu_l}{L} = \\frac{e}{2m_e}$.",
    difficulty: "Easy",
    topic: "Gyromagnetic Ratio",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-27",
    subject: "physics",
    chapterId: "phy-4",
    question: "A closed wire loop of irregular planar shape carrying a steady current $I$ is placed completely inside a uniform magnetic field $\\vec{B}$. What is the net magnetic force acting on the loop?",
    options: [
      "Proportional to the enclosed area of the loop",
      "Proportional to the perimeter of the loop",
      "$I B L_{\\text{max}}$",
      "$0$"
    ],
    correctIndex: 3,
    explanation: "In a uniform magnetic field, $\\vec{F}_{\\text{net}} = I\\left(\\oint d\\vec{l}\\right) \\times \\vec{B}$. Because $\\oint d\\vec{l} = \\vec{0}$ for any closed loop, the net magnetic force is always zero.",
    difficulty: "Easy",
    topic: "Magnetic Force on Closed Loop",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-28",
    subject: "physics",
    chapterId: "phy-4",
    question: "A point charge $q = +2\\,\\text{C}$ moves with velocity $\\vec{v} = (3\\hat{i} + 4\\hat{j})\\,\\text{m/s}$ in a region where uniform electric field $\\vec{E} = 5\\hat{k}\\,\\text{V/m}$ and uniform magnetic field $\\vec{B} = 2\\hat{k}\\,\\text{T}$ coexist. What is the net Lorentz force $\\vec{F}$ on the charge?",
    options: [
      "$(16\\hat{i} + 12\\hat{j} + 10\\hat{k})\\,\\text{N}$",
      "$(16\\hat{i} - 12\\hat{j} + 10\\hat{k})\\,\\text{N}$",
      "$(-16\\hat{i} + 12\\hat{j} + 10\\hat{k})\\,\\text{N}$",
      "$(8\\hat{i} - 6\\hat{j} + 5\\hat{k})\\,\\text{N}$"
    ],
    correctIndex: 1,
    explanation: "$\\vec{v} \\times \\vec{B} = (3\\hat{i} + 4\\hat{j}) \\times (2\\hat{k}) = -6\\hat{j} + 8\\hat{i}$. Thus $\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B}) = 2(8\\hat{i} - 6\\hat{j} + 5\\hat{k}) = (16\\hat{i} - 12\\hat{j} + 10\\hat{k})\\,\\text{N}$.",
    difficulty: "Moderate",
    topic: "Lorentz Force Vector",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-29",
    subject: "physics",
    chapterId: "phy-4",
    question: "A proton ($p$), a deuteron ($d$), and an $\\alpha$-particle enter a uniform magnetic field perpendicular to the field lines with the same kinetic energy. What is the ratio of the radii of their circular paths $R_p : R_d : R_\\alpha$?",
    options: [
      "$1 : \\sqrt{2} : 1$",
      "$1 : 2 : 1$",
      "$1 : \\sqrt{2} : 2$",
      "$2 : \\sqrt{2} : 1$"
    ],
    correctIndex: 0,
    explanation: "With kinetic energy $K$, $R = \\frac{\\sqrt{2mK}}{qB} \\propto \\frac{\\sqrt{m}}{q}$. Using $(m, q)$ as $(1,1)$ for $p$, $(2,1)$ for $d$, and $(4,2)$ for $\\alpha$: $R_p : R_d : R_\\alpha = \\frac{1}{1} : \\frac{\\sqrt{2}}{1} : \\frac{\\sqrt{4}}{2} = 1 : \\sqrt{2} : 1$.",
    difficulty: "Moderate",
    topic: "Circular Motion in Magnetic Field",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-30",
    subject: "physics",
    chapterId: "phy-4",
    question: "A proton and an $\\alpha$-particle enter a uniform magnetic field perpendicular to the field with the same linear momentum. What is the ratio of their circular path radii $R_p : R_\\alpha$?",
    options: [
      "$1 : 2$",
      "$1 : 1$",
      "$2 : 1$",
      "$4 : 1$"
    ],
    correctIndex: 2,
    explanation: "Radius $R = \\frac{p}{qB}$. For the same momentum $p$ and field $B$, $R \\propto \\frac{1}{q}$, so $\\frac{R_p}{R_\\alpha} = \\frac{q_\\alpha}{q_p} = \\frac{2e}{e} = 2 : 1$.",
    difficulty: "Moderate",
    topic: "Circular Motion in Magnetic Field",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-31",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two long parallel straight wires separated by $30\\,\\text{cm}$ carry steady currents $I$ and $2I$ in the same direction. At what distance from the wire carrying current $I$ between the two wires is the net magnetic field zero?",
    options: [
      "$15\\,\\text{cm}$",
      "$20\\,\\text{cm}$",
      "$7.5\\,\\text{cm}$",
      "$10\\,\\text{cm}$"
    ],
    correctIndex: 3,
    explanation: "Between wires with same-direction currents, the two magnetic fields oppose each other. Equating magnitudes at distance $x$ from wire $I$: $\\frac{\\mu_0 I}{2\\pi x} = \\frac{\\mu_0 (2I)}{2\\pi (30 - x)} \\implies 30 - x = 2x \\implies x = 10\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Superposition of Magnetic Fields",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-32",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two concentric coplanar circular loops of radii $R$ and $2R$ carry steady currents $I$ and $3I$ respectively in opposite directions. What is the magnitude of the net magnetic field at their common centre?",
    options: [
      "$\\frac{\\mu_0 I}{2R}$",
      "$\\frac{\\mu_0 I}{4R}$",
      "$\\frac{5\\mu_0 I}{4R}$",
      "$0$"
    ],
    correctIndex: 1,
    explanation: "The fields at the centre oppose each other: $B_1 = \\frac{\\mu_0 I}{2R}$ and $B_2 = \\frac{\\mu_0 (3I)}{2(2R)} = \\frac{3\\mu_0 I}{4R}$. Hence $B_{\\text{net}} = |B_2 - B_1| = \\frac{\\mu_0 I}{4R}$.",
    difficulty: "Moderate",
    topic: "Concentric Circular Loops",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-33",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two identical circular coils of radius $R$, each having $N$ turns and carrying current $I$, are arranged with their centres coinciding and their planes perpendicular to each other. What is the magnitude of the net magnetic field at their common centre?",
    options: [
      "$\\frac{\\mu_0 N I}{\\sqrt{2}\\,R}$",
      "$\\frac{\\sqrt{2}\\,\\mu_0 N I}{R}$",
      "$\\frac{\\mu_0 N I}{2R}$",
      "$\\frac{\\mu_0 N I}{R}$"
    ],
    correctIndex: 0,
    explanation: "Each coil produces field $B = \\frac{\\mu_0 N I}{2R}$ perpendicular to its plane. Since the planes are perpendicular, the two field vectors are perpendicular: $B_{\\text{net}} = \\sqrt{B^2 + B^2} = \\sqrt{2}\\left(\\frac{\\mu_0 N I}{2R}\\right) = \\frac{\\mu_0 N I}{\\sqrt{2}\\,R}$.",
    difficulty: "Moderate",
    topic: "Perpendicular Circular Coils",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-34",
    subject: "physics",
    chapterId: "phy-4",
    question: "A long straight solid cylindrical wire of radius $R$ carries a steady current $I$ uniformly distributed across its circular cross-section. What is the ratio of the magnetic field magnitude at radial distance $r = R/2$ (inside) to that at $r = 2R$ (outside)?",
    options: [
      "$1 : 2$",
      "$2 : 1$",
      "$1 : 1$",
      "$1 : 4$"
    ],
    correctIndex: 2,
    explanation: "By Ampere's law, inside ($r < R$) $B_{\\text{in}} = \\frac{\\mu_0 I r}{2\\pi R^2}$, so at $r = R/2$, $B_1 = \\frac{\\mu_0 I}{4\\pi R}$. Outside ($r > R$), $B_{\\text{out}} = \\frac{\\mu_0 I}{2\\pi r}$, so at $r = 2R$, $B_2 = \\frac{\\mu_0 I}{4\\pi R}$. Thus $B_1 : B_2 = 1 : 1$.",
    difficulty: "Moderate",
    topic: "Ampere's Law: Solid Conductor",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-35",
    subject: "physics",
    chapterId: "phy-4",
    question: "A wire of length $L$ carrying steady current $I$ is first formed into a single-turn circular loop (dipole moment $M_c$) and then reshaped into a single-turn square loop (dipole moment $M_s$) carrying the same current $I$. What is the ratio $M_c : M_s$?",
    options: [
      "$\\frac{\\pi}{4}$",
      "$\\frac{2}{\\pi}$",
      "$\\frac{\\pi}{2}$",
      "$\\frac{4}{\\pi}$"
    ],
    correctIndex: 3,
    explanation: "Circle radius $R = \\frac{L}{2\\pi}$ gives area $A_c = \\frac{L^2}{4\\pi}$. Square side $a = \\frac{L}{4}$ gives area $A_s = \\frac{L^2}{16}$. Since $M = IA$, $\\frac{M_c}{M_s} = \\frac{A_c}{A_s} = \\frac{16}{4\\pi} = \\frac{4}{\\pi}$.",
    difficulty: "Moderate",
    topic: "Magnetic Dipole Moment",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-36",
    subject: "physics",
    chapterId: "phy-4",
    question: "A flat rectangular coil of $100$ turns and area $0.02\\,\\text{m}^2$ carries a current of $2\\,\\text{A}$ in a uniform magnetic field of $0.5\\,\\text{T}$. If the plane of the coil makes an angle of $30^\\circ$ with the magnetic field lines, what is the magnitude of the torque acting on the coil?",
    options: [
      "$1.0\\,\\text{N}\\cdot\\text{m}$",
      "$\\sqrt{3}\\,\\text{N}\\cdot\\text{m}$",
      "$2.0\\,\\text{N}\\cdot\\text{m}$",
      "$0.5\\,\\text{N}\\cdot\\text{m}$"
    ],
    correctIndex: 1,
    explanation: "When the plane of the coil makes $30^\\circ$ with $\\vec{B}$, the angle between the area normal and $\\vec{B}$ is $\\theta = 60^\\circ$. Thus $\\tau = NIAB\\sin 60^\\circ = 100 \\times 2 \\times 0.02 \\times 0.5 \\times \\frac{\\sqrt{3}}{2} = \\sqrt{3}\\,\\text{N}\\cdot\\text{m}$.",
    difficulty: "Moderate",
    topic: "Torque on Current Loop",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-37",
    subject: "physics",
    chapterId: "phy-4",
    question: "A long straight horizontal wire of linear mass density $0.05\\,\\text{kg/m}$ carries a steady current of $5\\,\\text{A}$. What minimum horizontal magnetic field perpendicular to the wire is required to keep the wire suspended in mid-air against gravity? ($g = 10\\,\\text{m/s}^2$)",
    options: [
      "$0.10\\,\\text{T}$",
      "$0.20\\,\\text{T}$",
      "$0.05\\,\\text{T}$",
      "$1.00\\,\\text{T}$"
    ],
    correctIndex: 0,
    explanation: "For magnetic lift to balance weight per unit length, $IB = \\left(\\frac{m}{L}\\right)g \\implies B = \\frac{0.05 \\times 10}{5} = 0.10\\,\\text{T}$.",
    difficulty: "Moderate",
    topic: "Magnetic Force on Wire",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-38",
    subject: "physics",
    chapterId: "phy-4",
    question: "A galvanometer of coil resistance $36\\,\\Omega$ is shunted with a $4\\,\\Omega$ resistor. What percentage of the total main current passes through the galvanometer coil?",
    options: [
      "$90\\%$",
      "$11.1\\%$",
      "$10\\%$",
      "$25\\%$"
    ],
    correctIndex: 2,
    explanation: "Using current division between parallel $G$ and $S$, $\\frac{I_g}{I} = \\frac{S}{G + S} = \\frac{4}{36 + 4} = 0.10 = 10\\%$.",
    difficulty: "Moderate",
    topic: "Galvanometer Shunt",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-39",
    subject: "physics",
    chapterId: "phy-4",
    question: "A moving-coil galvanometer has a current sensitivity of $5\\,\\text{div/mA}$ and a voltage sensitivity of $20\\,\\text{div/V}$. What is the resistance of the galvanometer coil?",
    options: [
      "$4\\,\\Omega$",
      "$100\\,\\Omega$",
      "$400\\,\\Omega$",
      "$250\\,\\Omega$"
    ],
    correctIndex: 3,
    explanation: "Since $V_s = \\frac{I_s}{G}$, we have $G = \\frac{I_s}{V_s} = \\frac{5 \\times 10^3\\,\\text{div/A}}{20\\,\\text{div/V}} = 250\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Galvanometer Sensitivity",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-40",
    subject: "physics",
    chapterId: "phy-4",
    question: "What is the magnitude of the magnetic field at the centre of a square conducting loop of side $a$ carrying a steady current $I$?",
    options: [
      "$\\frac{\\sqrt{2}\\,\\mu_0 I}{\\pi a}$",
      "$\\frac{2\\sqrt{2}\\,\\mu_0 I}{\\pi a}$",
      "$\\frac{4\\mu_0 I}{\\pi a}$",
      "$\\frac{\\mu_0 I}{\\sqrt{2}\\,\\pi a}$"
    ],
    correctIndex: 1,
    explanation: "Each of the $4$ sides is at perpendicular distance $a/2$ from the centre and subtends angles $\\pm 45^\\circ$ at it. Thus $B = 4 \\times \\frac{\\mu_0 I}{4\\pi (a/2)}(\\sin 45^\\circ + \\sin 45^\\circ) = \\frac{2\\sqrt{2}\\,\\mu_0 I}{\\pi a}$.",
    difficulty: "Moderate",
    topic: "Biot-Savart Law: Square Loop",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-41",
    subject: "physics",
    chapterId: "phy-4",
    question: "A straight wire segment of length $2L$ carries a steady current $I$. What is the magnitude of the magnetic field at a point on its perpendicular bisector at a distance $L$ from the wire?",
    options: [
      "$\\frac{\\mu_0 I}{2\\sqrt{2}\\,\\pi L}$",
      "$\\frac{\\mu_0 I}{\\sqrt{2}\\,\\pi L}$",
      "$\\frac{\\mu_0 I}{4\\pi L}$",
      "$\\frac{\\mu_0 I}{2\\pi L}$"
    ],
    correctIndex: 0,
    explanation: "From the midpoint, each half has length $L$, so both ends subtend $45^\\circ$ at distance $L$. By Biot-Savart law, $B = \\frac{\\mu_0 I}{4\\pi L}(\\sin 45^\\circ + \\sin 45^\\circ) = \\frac{\\mu_0 I}{2\\sqrt{2}\\,\\pi L}$.",
    difficulty: "Moderate",
    topic: "Biot-Savart Law: Finite Wire",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-42",
    subject: "physics",
    chapterId: "phy-4",
    question: "For a very long straight solenoid carrying a steady current, what is the ratio of the magnetic field magnitude at an extreme end on the axis to that deep inside near the centre?",
    options: [
      "$1 : 1$",
      "$1 : 4$",
      "$1 : 2$",
      "$2 : 1$"
    ],
    correctIndex: 2,
    explanation: "Near the centre of a very long solenoid, $B_{\\text{centre}} = \\mu_0 n I$, whereas at either extreme end on the axis, $B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I$, giving $B_{\\text{end}} : B_{\\text{centre}} = 1 : 2$.",
    difficulty: "Moderate",
    topic: "Magnetic Field of Solenoid",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-43",
    subject: "physics",
    chapterId: "phy-4",
    question: "A square loop of side $a$ carrying current $I_2$ lies in the plane of an infinitely long straight wire carrying current $I_1$, with its nearer side parallel to the wire at distance $a$ and carrying current in the same direction as $I_1$. What is the net magnetic force on the square loop?",
    options: [
      "$\\frac{\\mu_0 I_1 I_2}{2\\pi}$, attractive",
      "$\\frac{\\mu_0 I_1 I_2}{4\\pi}$, repulsive",
      "$\\frac{\\mu_0 I_1 I_2}{2\\pi}$, repulsive",
      "$\\frac{\\mu_0 I_1 I_2}{4\\pi}$, attractive"
    ],
    correctIndex: 3,
    explanation: "Forces on the two sides perpendicular to the wire cancel. The nearer side ($r = a$) is attracted with $F_1 = \\frac{\\mu_0 I_1 I_2 a}{2\\pi a}$, and the farther side ($r = 2a$) is repelled with $F_2 = \\frac{\\mu_0 I_1 I_2 a}{2\\pi(2a)}$. Net force is $F_1 - F_2 = \\frac{\\mu_0 I_1 I_2}{4\\pi}$, attractive.",
    difficulty: "Tricky",
    topic: "Force on Current Loop Near Wire",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-44",
    subject: "physics",
    chapterId: "phy-4",
    question: "A particle of mass $m$ and charge $q$ enters a region of uniform magnetic field $B$ (confined to a strip of width $d$) with speed $v$ perpendicular to both the strip boundary and $\\vec{B}$. If $d = \\frac{mv}{2qB}$, by what angle $\\theta$ is the particle deflected upon emerging from the strip?",
    options: [
      "$60^\\circ$",
      "$30^\\circ$",
      "$45^\\circ$",
      "$90^\\circ$"
    ],
    correctIndex: 1,
    explanation: "The circular radius in the field is $R = \\frac{mv}{qB} = 2d$. From the circular arc geometry across width $d$, $\\sin\\theta = \\frac{d}{R} = \\frac{1}{2}$, so $\\theta = 30^\\circ$.",
    difficulty: "Tricky",
    topic: "Deflection in Magnetic Strip",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-45",
    subject: "physics",
    chapterId: "phy-4",
    question: "A thin non-conducting circular disc of radius $R$ carries a total charge $Q$ uniformly distributed over its surface and rotates about its symmetry axis with constant angular speed $\\omega$. What is the magnitude of its magnetic dipole moment?",
    options: [
      "$\\frac{1}{4}Q\\omega R^2$",
      "$\\frac{1}{2}Q\\omega R^2$",
      "$Q\\omega R^2$",
      "$\\frac{1}{8}Q\\omega R^2$"
    ],
    correctIndex: 0,
    explanation: "Dividing the disc into concentric rings of radius $r$ and width $dr$, each has $dq = \\frac{Q}{\\pi R^2}(2\\pi r\\,dr)$, equivalent current $dI = \\frac{\\omega}{2\\pi}dq$, and dipole moment $dM = \\pi r^2 dI = \\frac{Q\\omega}{R^2}r^3\\,dr$. Integrating from $0$ to $R$ gives $M = \\frac{1}{4}Q\\omega R^2$.",
    difficulty: "Tricky",
    topic: "Magnetic Moment of Rotating Disc",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-46",
    subject: "physics",
    chapterId: "phy-4",
    question: "Three very long parallel straight wires pass through the vertices of an equilateral triangle of side $a$ perpendicular to the triangle's plane, each carrying steady current $I$ in the same direction. What is the magnitude of the net magnetic force per unit length acting on any one wire?",
    options: [
      "$\\frac{\\mu_0 I^2}{2\\pi a}$",
      "$\\frac{\\mu_0 I^2}{\\pi a}$",
      "$\\frac{\\sqrt{3}\\,\\mu_0 I^2}{2\\pi a}$",
      "$0$"
    ],
    correctIndex: 2,
    explanation: "Each of the other two wires attracts the chosen wire with force per unit length $f = \\frac{\\mu_0 I^2}{2\\pi a}$ at an angle of $60^\\circ$ between them. The resultant is $\\sqrt{f^2 + f^2 + 2f^2\\cos 60^\\circ} = \\sqrt{3}f = \\frac{\\sqrt{3}\\,\\mu_0 I^2}{2\\pi a}$.",
    difficulty: "Tricky",
    topic: "Force Between Parallel Wires",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-47",
    subject: "physics",
    chapterId: "phy-4",
    question: "A steady current $I$ enters a uniform circular conducting ring of radius $R$ at point $A$ and leaves at point $B$ such that arc $AB$ subtends a $90^\\circ$ angle at the centre $O$. What is the magnitude of the net magnetic field at the centre $O$ due to the ring?",
    options: [
      "$\\frac{\\mu_0 I}{8R}$",
      "$\\frac{\\mu_0 I}{4R}$",
      "$\\frac{\\mu_0 I}{16R}$",
      "$0$"
    ],
    correctIndex: 3,
    explanation: "Because both arcs are in parallel across $A$ and $B$, $I_1 R_1 = I_2 R_2$. Since wire resistance is proportional to arc length $l$, $I_1 l_1 = I_2 l_2$. The two opposing Biot-Savart fields $\\frac{\\mu_0 I_1 l_1}{4\\pi R^2}$ and $\\frac{\\mu_0 I_2 l_2}{4\\pi R^2}$ cancel completely, giving $0$.",
    difficulty: "Tricky",
    topic: "Biot-Savart Law Symmetry",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "PHY-04-48",
    subject: "physics",
    chapterId: "phy-4",
    question: "A closed planar wire loop consists of two concentric semicircular arcs of radii $R_1$ and $R_2$ ($R_1 < R_2$) joined at their endpoints by two straight radial segments, and carries a steady current $I$. What is the magnitude of the magnetic field at the common centre $O$?",
    options: [
      "$\\frac{\\mu_0 I}{2}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$",
      "$\\frac{\\mu_0 I}{4}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$",
      "$\\frac{\\mu_0 I}{4}\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right)$",
      "$\\frac{\\mu_0 I}{2\\pi}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$"
    ],
    correctIndex: 1,
    explanation: "The two straight radial segments pass along lines through $O$ and contribute zero field. The two semicircular arcs carry current in opposite angular senses around $O$, giving $B = \\frac{\\mu_0 I}{4R_1} - \\frac{\\mu_0 I}{4R_2} = \\frac{\\mu_0 I}{4}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.",
    difficulty: "Tricky",
    topic: "Biot-Savart Law: Concentric Arcs",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-49",
    subject: "physics",
    chapterId: "phy-4",
    question: "A voltmeter of range $0\\text{–}5\\,\\text{V}$ has a net resistance of $1000\\,\\Omega$. What additional resistance must be connected in series with this voltmeter to extend its measuring range to $0\\text{–}20\\,\\text{V}$?",
    options: [
      "$3000\\,\\Omega$",
      "$4000\\,\\Omega$",
      "$2000\\,\\Omega$",
      "$5000\\,\\Omega$"
    ],
    correctIndex: 0,
    explanation: "Full-scale current is $I_g = \\frac{5}{1000} = 5\\,\\text{mA}$. For a $20\\,\\text{V}$ range, required total resistance is $\\frac{20}{5 \\times 10^{-3}} = 4000\\,\\Omega$, so the additional series resistance needed is $4000 - 1000 = 3000\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Voltmeter Range Extension",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "PHY-04-50",
    subject: "physics",
    chapterId: "phy-4",
    question: "A particle of mass $m$ and positive charge $q$ is released from rest at the origin in a region containing uniform electric field $\\vec{E} = E_0\\hat{k}$ and uniform magnetic field $\\vec{B} = B_0\\hat{k}$. What is the speed of the particle after time $t$?",
    options: [
      "$\\frac{E_0}{B_0}$",
      "$\\frac{q\\sqrt{E_0^2 + B_0^2}\\,t}{m}$",
      "$\\frac{q E_0 t}{m}$",
      "$\\frac{q B_0 t}{m}$"
    ],
    correctIndex: 2,
    explanation: "Starting from rest, the electric force $qE_0\\hat{k}$ accelerates the particle strictly along the $z$-axis. Because $\\vec{v} \\parallel \\vec{B}$ at all times, $\\vec{v} \\times \\vec{B} = \\vec{0}$ and the magnetic force is zero, giving $v(t) = \\frac{q E_0 t}{m}$.",
    difficulty: "Tricky",
    topic: "Motion in Combined E and B Fields",
    source: "Self-Made GUJCET 2027"
  },
];
