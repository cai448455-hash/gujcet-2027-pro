import { Question } from '../../types/exam';

export const DAY1_PHY_1_5: Question[] = [
  // =========================================================================
  // Chapter 1: Electric Charges and Fields (phy-1) - 25 Questions
  // =========================================================================
  {
    id: "D1-PHY-01-01",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two identical conducting spheres carrying charges $+8\\,\\mu\\text{C}$ and $-2\\,\\mu\\text{C}$ are separated by a distance $d$. They are brought into contact and then separated to the same distance $d$. The ratio of the magnitude of the new electrostatic force to the initial force between them is:",
    options: [
      "$9 : 16$",
      "$16 : 9$",
      "$3 : 4$",
      "$1 : 1$"
    ],
    correctIndex: 0,
    explanation: "Initially, $|q_1 q_2| = 8 \\times 2 = 16\\,\\mu\\text{C}^2$. On contact, total charge $+6\\,\\mu\\text{C}$ divides equally, so each sphere gets $+3\\,\\mu\\text{C}$. New product $q_1' q_2' = 3 \\times 3 = 9\\,\\mu\\text{C}^2$. Since $d$ is unchanged, $F' / F = 9 / 16$.",
    difficulty: "Easy",
    topic: "Coulomb's Law & Charge Sharing",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-02",
    subject: "physics",
    chapterId: "phy-1",
    question: "A point charge $q$ is placed at one corner of a cube of side $a$. The electric flux passing through any one of the faces of the cube that does NOT touch this corner is:",
    options: [
      "$\\frac{q}{6\\varepsilon_0}$",
      "$\\frac{q}{8\\varepsilon_0}$",
      "$\\frac{q}{24\\varepsilon_0}$",
      "$\\frac{q}{12\\varepsilon_0}$"
    ],
    correctIndex: 2,
    explanation: "A charge at a corner is shared symmetrically by $8$ identical cubes, so the total flux through one cube is $\\frac{q}{8\\varepsilon_0}$. The $3$ faces meeting at the corner have zero flux (since $\\vec{E}$ is parallel to them). The remaining $3$ opposite faces share the total flux equally, giving $\\Phi_{\\text{face}} = \\frac{1}{3} \\left(\\frac{q}{8\\varepsilon_0}\\right) = \\frac{q}{24\\varepsilon_0}$.",
    difficulty: "Tricky",
    topic: "Gauss's Law & Electric Flux",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-03",
    subject: "physics",
    chapterId: "phy-1",
    question: "For a short electric dipole, the electric field at an axial point at distance $2r$ from its centre is $E_1$ and at an equatorial point at distance $r$ from its centre is $E_2$. The ratio $E_1 / E_2$ is:",
    options: [
      "$2$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{8}$"
    ],
    correctIndex: 2,
    explanation: "For a short dipole, $E_{\\text{axial}}(2r) = \\frac{2kp}{(2r)^3} = \\frac{kp}{4r^3}$ and $E_{\\text{eq}}(r) = \\frac{kp}{r^3}$. Thus, $\\frac{E_1}{E_2} = \\frac{1}{4}$.",
    difficulty: "Moderate",
    topic: "Electric Dipole Field",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-04",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electric dipole consists of charges $\\pm 4\\,\\mu\\text{C}$ separated by $2\\,\\text{cm}$. It is placed in a uniform electric field of $5 \\times 10^4\\,\\text{N/C}$ at an angle of $30^\\circ$ with the field. The magnitude of the torque acting on the dipole is:",
    options: [
      "$4 \\times 10^{-3}\\,\\text{N}\\cdot\\text{m}$",
      "$2 \\times 10^{-3}\\,\\text{N}\\cdot\\text{m}$",
      "$2\\sqrt{3} \\times 10^{-3}\\,\\text{N}\\cdot\\text{m}$",
      "$1 \\times 10^{-3}\\,\\text{N}\\cdot\\text{m}$"
    ],
    correctIndex: 1,
    explanation: "Dipole moment $p = q(2a) = (4 \\times 10^{-6})(0.02) = 8 \\times 10^{-8}\\,\\text{C}\\cdot\\text{m}$. Torque $\\tau = pE\\sin\\theta = (8 \\times 10^{-8})(5 \\times 10^4)\\sin 30^\\circ = 4 \\times 10^{-3} \\times 0.5 = 2 \\times 10^{-3}\\,\\text{N}\\cdot\\text{m}$.",
    difficulty: "Easy",
    topic: "Torque on Electric Dipole",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-05",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two point charges $+20\\,\\mu\\text{C}$ and $-10\\,\\mu\\text{C}$ attract each other with a force $F$ at a fixed distance. If each charge is given an additional charge of $-5\\,\\mu\\text{C}$, the new force between them at the same distance becomes:",
    options: [
      "$\\frac{9}{8}F$ (attractive)",
      "$\\frac{9}{8}F$ (repulsive)",
      "$\\frac{8}{9}F$ (attractive)",
      "$\\frac{3}{4}F$ (repulsive)"
    ],
    correctIndex: 0,
    explanation: "Initial charges: $+20\\,\\mu\\text{C}$ and $-10\\,\\mu\\text{C}$ ($|q_1 q_2| = 200$). After adding $-5\\,\\mu\\text{C}$ to each, new charges are $+15\\,\\mu\\text{C}$ and $-15\\,\\mu\\text{C}$ ($|q_1' q_2'| = 225$). Since they remain opposite in sign, the force is attractive with magnitude $F' = \\frac{225}{200}F = \\frac{9}{8}F$.",
    difficulty: "Moderate",
    topic: "Coulomb's Law",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-06",
    subject: "physics",
    chapterId: "phy-1",
    question: "The dimensional formula of the permittivity of free space $\\varepsilon_0$ is:",
    options: [
      "$[\\text{M}^{-1}\\text{L}^{-3}\\text{T}^{4}\\text{A}^{2}]$",
      "$[\\text{M}^{1}\\text{L}^{3}\\text{T}^{-4}\\text{A}^{-2}]$",
      "$[\\text{M}^{-1}\\text{L}^{-2}\\text{T}^{4}\\text{A}^{2}]$",
      "$[\\text{M}^{-1}\\text{L}^{-3}\\text{T}^{2}\\text{A}^{2}]$"
    ],
    correctIndex: 0,
    explanation: "From Coulomb's law, $\\varepsilon_0 = \\frac{q_1 q_2}{4\\pi F r^2}$. Thus, $[\\varepsilon_0] = \\frac{[\\text{AT}]^2}{[\\text{MLT}^{-2}][\\text{L}^2]} = [\\text{M}^{-1}\\text{L}^{-3}\\text{T}^4\\text{A}^2]$.",
    difficulty: "Easy",
    topic: "Units & Dimensions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-07",
    subject: "physics",
    chapterId: "phy-1",
    question: "Four equal point charges $+q$ are placed at the four corners of a square of side $a$. A point charge $Q$ is placed at the centre of the square. For the entire system of five charges to remain in equilibrium, the value of $Q$ must be:",
    options: [
      "$-\\frac{q}{4}(2\\sqrt{2}+1)$",
      "$+\\frac{q}{4}(2\\sqrt{2}+1)$",
      "$-\\frac{q}{2}(\\sqrt{2}+1)$",
      "$-\\frac{q}{4}(\\sqrt{2}+2)$"
    ],
    correctIndex: 0,
    explanation: "The central charge $Q$ is automatically in equilibrium by symmetry. For a corner charge, the resultant outward force due to the other three corner charges along the diagonal is $\\frac{kq^2}{a^2}\\left(\\sqrt{2} + \\frac{1}{2}\\right)$. Balancing with the force from $Q$ at distance $a/\\sqrt{2}$: $\\frac{kQq}{(a/\\sqrt{2})^2} + \\frac{kq^2}{a^2}\\left(\\sqrt{2} + \\frac{1}{2}\\right) = 0 \\implies 2Q = -q\\left(\\sqrt{2} + \\frac{1}{2}\\right) \\implies Q = -\\frac{q}{4}(2\\sqrt{2}+1)$.",
    difficulty: "Tricky",
    topic: "Superposition & Equilibrium",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-08",
    subject: "physics",
    chapterId: "phy-1",
    question: "Three point charges $+q$, $+q$, and $-q$ are placed at the vertices of an equilateral triangle of side $L$. If $F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q^2}{L^2}$, the magnitude of the net electrostatic force on one of the $+q$ charges is:",
    options: [
      "$\\sqrt{3}F$",
      "$2F$",
      "$F$",
      "$\\frac{F}{\\sqrt{3}}$"
    ],
    correctIndex: 2,
    explanation: "On a $+q$ charge, the other $+q$ exerts a repulsive force $F$ along the side away from it, while $-q$ exerts an attractive force $F$ along the other side towards $-q$. The angle between these two force vectors is $120^\\circ$. Hence, $F_{\\text{net}} = \\sqrt{F^2 + F^2 + 2F^2\\cos 120^\\circ} = \\sqrt{2F^2 - F^2} = F$.",
    difficulty: "Moderate",
    topic: "Superposition Principle",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-09",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two point charges $+4q$ and $+q$ are fixed at a separation $d$ along a straight line. A third charge $q_0$ is placed on the line joining them such that it experiences zero net force. Its distance from $+q$ is:",
    options: [
      "$\\frac{d}{2}$",
      "$\\frac{d}{3}$",
      "$\\frac{2d}{3}$",
      "$\\frac{d}{4}$"
    ],
    correctIndex: 1,
    explanation: "For zero net force between two like charges, the null point lies between them at distance $x$ from $+q$: $\\frac{k(4q)q_0}{(d-x)^2} = \\frac{k(q)q_0}{x^2} \\implies \\frac{2}{d-x} = \\frac{1}{x} \\implies 2x = d - x \\implies x = \\frac{d}{3}$.",
    difficulty: "Easy",
    topic: "Electrostatic Equilibrium",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-10",
    subject: "physics",
    chapterId: "phy-1",
    question: "A total charge $Q$ is uniformly distributed along a thin circular ring of radius $R$. The electric field on the axis of the ring attains its maximum magnitude at a distance $x$ from the centre equal to:",
    options: [
      "$R$",
      "$\\frac{R}{2}$",
      "$\\frac{R}{\\sqrt{2}}$",
      "$\\sqrt{2}R$"
    ],
    correctIndex: 2,
    explanation: "The axial electric field of a charged ring is $E(x) = \\frac{kQx}{(R^2 + x^2)^{3/2}}$. Setting $\\frac{dE}{dx} = 0$ gives $(R^2 + x^2) - 3x^2 = 0 \\implies x = \\frac{R}{\\sqrt{2}}$.",
    difficulty: "Moderate",
    topic: "Continuous Charge Distribution",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-11",
    subject: "physics",
    chapterId: "phy-1",
    question: "An infinitely long straight wire with uniform linear charge density $\\lambda$ produces an electric field of $9 \\times 10^4\\,\\text{N/C}$ at a perpendicular distance of $2\\,\\text{cm}$. The value of $\\lambda$ is ($\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\,\\text{N}\\cdot\\text{m}^2\\text{C}^{-2}$):",
    options: [
      "$0.1\\,\\mu\\text{C/m}$",
      "$1.0\\,\\mu\\text{C/m}$",
      "$0.2\\,\\mu\\text{C/m}$",
      "$0.5\\,\\mu\\text{C/m}$"
    ],
    correctIndex: 0,
    explanation: "Using $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2k\\lambda}{r}$, we get $\\lambda = \\frac{Er}{2k} = \\frac{(9 \\times 10^4)(0.02)}{2 \\times 9 \\times 10^9} = 10^{-7}\\,\\text{C/m} = 0.1\\,\\mu\\text{C/m}$.",
    difficulty: "Easy",
    topic: "Gauss's Law Applications",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-12",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two large, thin, parallel non-conducting sheets have uniform surface charge densities $+\\sigma$ and $+2\\sigma$ respectively. The magnitude of the electric field in the region between the two sheets is:",
    options: [
      "$\\frac{3\\sigma}{2\\varepsilon_0}$",
      "$\\frac{\\sigma}{\\varepsilon_0}$",
      "$\\frac{\\sigma}{2\\varepsilon_0}$",
      "$0$"
    ],
    correctIndex: 2,
    explanation: "Between the sheets, the fields due to the two positive sheets act in opposite directions: $E_1 = \\frac{\\sigma}{2\\varepsilon_0}$ and $E_2 = \\frac{2\\sigma}{2\\varepsilon_0}$. Hence, the net field magnitude is $E = |E_2 - E_1| = \\frac{\\sigma}{2\\varepsilon_0}$.",
    difficulty: "Moderate",
    topic: "Gauss's Law Applications",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-13",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electron starts from rest in a uniform electric field of magnitude $9.1 \\times 10^3\\,\\text{N/C}$. The time taken by it to travel a distance of $2\\,\\text{cm}$ is ($m_e = 9.1 \\times 10^{-31}\\,\\text{kg}$, $e = 1.6 \\times 10^{-19}\\,\\text{C}$):",
    options: [
      "$2.5\\,\\text{ns}$",
      "$5.0\\,\\text{ns}$",
      "$10.0\\,\\text{ns}$",
      "$1.6\\,\\text{ns}$"
    ],
    correctIndex: 1,
    explanation: "Acceleration $a = \\frac{eE}{m_e} = \\frac{1.6 \\times 10^{-19} \\times 9.1 \\times 10^3}{9.1 \\times 10^{-31}} = 1.6 \\times 10^{15}\\,\\text{m/s}^2$. From $s = \\frac{1}{2}at^2$, $t = \\sqrt{\\frac{2s}{a}} = \\sqrt{\\frac{2 \\times 0.02}{1.6 \\times 10^{15}}} = \\sqrt{25 \\times 10^{-18}} = 5 \\times 10^{-9}\\,\\text{s} = 5.0\\,\\text{ns}$.",
    difficulty: "Moderate",
    topic: "Motion of Charge in Electric Field",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-14",
    subject: "physics",
    chapterId: "phy-1",
    question: "A uniform electric field is given by $\\vec{E} = (3\\hat{i} + 4\\hat{j} + 5\\hat{k})\\,\\text{N/C}$. The electric flux passing through a flat surface of area $10\\,\\text{m}^2$ lying in the $y\\text{-}z$ plane is:",
    options: [
      "$50\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$",
      "$40\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$",
      "$30\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$",
      "$120\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$"
    ],
    correctIndex: 2,
    explanation: "A surface in the $y\\text{-}z$ plane has area vector $\\vec{A} = 10\\hat{i}\\,\\text{m}^2$. Therefore, $\\Phi = \\vec{E} \\cdot \\vec{A} = (3\\hat{i} + 4\\hat{j} + 5\\hat{k}) \\cdot (10\\hat{i}) = 30\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$.",
    difficulty: "Easy",
    topic: "Electric Flux",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-15",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electric field in a region is given by $\\vec{E} = 800x\\hat{i}\\,\\text{N/C}$. A cube of side $0.1\\,\\text{m}$ is placed with its faces parallel to the coordinate planes such that its left face is at $x = 0.1\\,\\text{m}$ and right face is at $x = 0.2\\,\\text{m}$. The net charge enclosed inside the cube is ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{C}^2\\text{N}^{-1}\\text{m}^{-2}$):",
    options: [
      "$7.08 \\times 10^{-12}\\,\\text{C}$",
      "$8.85 \\times 10^{-12}\\,\\text{C}$",
      "$3.54 \\times 10^{-12}\\,\\text{C}$",
      "$1.77 \\times 10^{-11}\\,\\text{C}$"
    ],
    correctIndex: 0,
    explanation: "Only the faces perpendicular to the $x$-axis contribute to flux. $E_1 = 800(0.1) = 80\\,\\text{N/C}$ (entering) and $E_2 = 800(0.2) = 160\\,\\text{N/C}$ (leaving). Net flux $\\Phi = (E_2 - E_1)a^2 = (160 - 80)(0.1)^2 = 0.8\\,\\text{N}\\cdot\\text{m}^2\\text{/C}$. By Gauss's law, $q_{\\text{in}} = \\varepsilon_0\\Phi = 8.85 \\times 10^{-12} \\times 0.8 = 7.08 \\times 10^{-12}\\,\\text{C}$.",
    difficulty: "Tricky",
    topic: "Gauss's Law in Non-Uniform Field",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-16",
    subject: "physics",
    chapterId: "phy-1",
    question: "Which of the following statements about electrostatic field lines is INCORRECT?",
    options: [
      "They never intersect each other.",
      "They are always normal to the surface of a charged conductor in electrostatic equilibrium.",
      "They can form closed loops in a charge-free region produced by static charges.",
      "Their relative closeness indicates the strength of the electric field."
    ],
    correctIndex: 2,
    explanation: "Electrostatic fields produced by stationary charges are conservative, so electrostatic field lines originate on positive charges and terminate on negative charges; they never form closed loops.",
    difficulty: "Easy",
    topic: "Electric Field Lines",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-17",
    subject: "physics",
    chapterId: "phy-1",
    question: "A thin spherical conducting shell of radius $R$ carries a charge $Q$. If $E_1$ is the electric field just outside the shell ($r = R^+$) and $E_2$ is the electric field at distance $r = 3R$ from its centre, then $E_1 : E_2$ is:",
    options: [
      "$3 : 1$",
      "$9 : 1$",
      "$1 : 9$",
      "$27 : 1$"
    ],
    correctIndex: 1,
    explanation: "Outside a spherical shell, $E = \\frac{kQ}{r^2}$. Thus $E_1 = \\frac{kQ}{R^2}$ and $E_2 = \\frac{kQ}{(3R)^2} = \\frac{kQ}{9R^2}$, giving $E_1 : E_2 = 9 : 1$.",
    difficulty: "Easy",
    topic: "Gauss's Law — Spherical Shell",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-18",
    subject: "physics",
    chapterId: "phy-1",
    question: "A solid non-conducting sphere of radius $R$ has a uniform volume charge density $\\rho$. At what distance $r > R$ from its centre is the electric field equal in magnitude to the electric field at distance $R/2$ inside the sphere?",
    options: [
      "$2R$",
      "$\\sqrt{2}R$",
      "$4R$",
      "$\\sqrt{3}R$"
    ],
    correctIndex: 1,
    explanation: "Inside ($r < R$), $E_{\\text{in}} = \\frac{\\rho r}{3\\varepsilon_0}$, so at $R/2$, $E_{\\text{in}} = \\frac{\\rho R}{6\\varepsilon_0}$. Outside ($r > R$), $E_{\\text{out}} = \\frac{\\rho R^3}{3\\varepsilon_0 r^2}$. Equating the two gives $\\frac{R}{6} = \\frac{R^3}{3r^2} \\implies r^2 = 2R^2 \\implies r = \\sqrt{2}R$.",
    difficulty: "Tricky",
    topic: "Solid Charged Sphere Field",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-19",
    subject: "physics",
    chapterId: "phy-1",
    question: "The angle between the electric dipole moment vector $\\vec{p}$ and the electric field vector $\\vec{E}$ at any point on the equatorial plane of a short electric dipole is:",
    options: [
      "$0^\\circ$",
      "$90^\\circ$",
      "$180^\\circ$",
      "$45^\\circ$"
    ],
    correctIndex: 2,
    explanation: "On the equatorial plane, $\\vec{E}_{\\text{eq}} = -\\frac{\\vec{p}}{4\\pi\\varepsilon_0 r^3}$, which is directed opposite (antiparallel) to $\\vec{p}$. Hence the angle is $180^\\circ$.",
    difficulty: "Easy",
    topic: "Electric Dipole",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-20",
    subject: "physics",
    chapterId: "phy-1",
    question: "Which of the following electric charges CANNOT exist on an isolated body in nature?",
    options: [
      "$3.2 \\times 10^{-19}\\,\\text{C}$",
      "$5.6 \\times 10^{-19}\\,\\text{C}$",
      "$6.4 \\times 10^{-19}\\,\\text{C}$",
      "$8.0 \\times 10^{-19}\\,\\text{C}$"
    ],
    correctIndex: 1,
    explanation: "By quantization of charge, $q = ne$ where $n$ is an integer and $e = 1.6 \\times 10^{-19}\\,\\text{C}$. Dividing by $e$: $3.2/1.6 = 2$, $6.4/1.6 = 4$, $8.0/1.6 = 5$, whereas $5.6/1.6 = 3.5$ (not an integer).",
    difficulty: "Easy",
    topic: "Quantization of Charge",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-21",
    subject: "physics",
    chapterId: "phy-1",
    question: "Two identical pith balls each of mass $m$ and charge $q$ are suspended from a common point by light insulating threads of length $L$. If the entire apparatus is taken into an artificial satellite orbiting the Earth (weightless state), the angle between the two threads at equilibrium and the tension in each thread will be:",
    options: [
      "$90^\\circ,\\; \\frac{kq^2}{2L^2}$",
      "$180^\\circ,\\; \\frac{kq^2}{4L^2}$",
      "$180^\\circ,\\; \\frac{kq^2}{L^2}$",
      "$0^\\circ,\\; 0$"
    ],
    correctIndex: 1,
    explanation: "In weightlessness ($g_{\\text{eff}} = 0$), only electrostatic repulsion acts, pushing the two balls diametrically apart so the angle between the strings becomes $180^\\circ$ and their separation becomes $2L$. Thus, tension $T = F_e = \\frac{kq^2}{(2L)^2} = \\frac{kq^2}{4L^2}$.",
    difficulty: "Moderate",
    topic: "Coulomb's Law & Mechanics",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-22",
    subject: "physics",
    chapterId: "phy-1",
    question: "A closed Gaussian surface encloses $8$ electric dipoles, each having charges $\\pm 2\\,\\mu\\text{C}$ separated by $1\\,\\text{mm}$. The total electric flux emerging from the closed surface is:",
    options: [
      "$\\frac{16 \\times 10^{-6}}{\\varepsilon_0}$",
      "$\\frac{32 \\times 10^{-6}}{\\varepsilon_0}$",
      "$0$",
      "$\\frac{2 \\times 10^{-6}}{\\varepsilon_0}$"
    ],
    correctIndex: 2,
    explanation: "Each electric dipole has zero net charge ($+q - q = 0$). Therefore, the total enclosed charge $q_{\\text{enc}} = 0$, and by Gauss's law, $\\Phi = \\frac{q_{\\text{enc}}}{\\varepsilon_0} = 0$.",
    difficulty: "Easy",
    topic: "Gauss's Law",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-01-23",
    subject: "physics",
    chapterId: "phy-1",
    question: "An electric dipole of dipole moment $p$ and moment of inertia $I$ is placed in a uniform electric field $E$ in stable equilibrium. If it is displaced by a small angle and released, the frequency of its small angular oscillations is:",
    options: [
      "$\\frac{1}{2\\pi}\\sqrt{\\frac{pE}{I}}$",
      "$2\\pi\\sqrt{\\frac{I}{pE}}$",
      "$\\frac{1}{2\\pi}\\sqrt{\\frac{I}{pE}}$",
      "$\\frac{1}{2\\pi}\\sqrt{\\frac{2pE}{I}}$"
    ],
    correctIndex: 0,
    explanation: "For small angular displacement $\\theta$, restoring torque $\\tau = -pE\\sin\\theta \\approx -pE\\theta = I\\alpha$. Comparing with $\\alpha = -\\omega^2\\theta$ gives $\\omega = \\sqrt{\\frac{pE}{I}}$, so frequency $f = \\frac{\\omega}{2\\pi} = \\frac{1}{2\\pi}\\sqrt{\\frac{pE}{I}}$.",
    difficulty: "Moderate",
    topic: "Dipole Oscillations",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-24",
    subject: "physics",
    chapterId: "phy-1",
    question: "A hemispherical bowl of radius $R$ is placed in a uniform electric field $\\vec{E}$ directed perpendicular to its flat circular face (entering through the flat face and leaving through the curved surface). The magnitude of the electric flux leaving the curved surface is:",
    options: [
      "$2\\pi R^2 E$",
      "$\\pi R^2 E$",
      "$4\\pi R^2 E$",
      "$0$"
    ],
    correctIndex: 1,
    explanation: "Since the closed hemisphere encloses no charge, $\\Phi_{\\text{flat}} + \\Phi_{\\text{curved}} = 0$. Flux entering the flat circular face is $-\\pi R^2 E$, so the flux leaving the curved surface is $+\\pi R^2 E$.",
    difficulty: "Moderate",
    topic: "Electric Flux",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-01-25",
    subject: "physics",
    chapterId: "phy-1",
    question: "A point charge $q$ is placed at a distance $d/2$ directly above the centre of a square of side $d$. What is the electric flux through the square?",
    options: [
      "$\\frac{q}{\\varepsilon_0}$",
      "$\\frac{q}{4\\varepsilon_0}$",
      "$\\frac{q}{6\\varepsilon_0}$",
      "$\\frac{q}{2\\varepsilon_0}$"
    ],
    correctIndex: 2,
    explanation: "Imagine a cube of side $d$ surrounding the charge $q$ at its centre; the given square forms one of its $6$ identical faces. By symmetry and Gauss's law, the flux through one face is $\\frac{q}{6\\varepsilon_0}$.",
    difficulty: "Tricky",
    topic: "Gauss's Law & Symmetry",
    source: "GUJCET PYQ Pattern"
  },

  // =========================================================================
  // Chapter 2: Electrostatic Potential and Capacitance (phy-2) - 25 Questions
  // =========================================================================
  {
    id: "D1-PHY-02-01",
    subject: "physics",
    chapterId: "phy-2",
    question: "Two point charges $+5\\,\\mu\\text{C}$ and $-3\\,\\mu\\text{C}$ are placed $16\\,\\text{cm}$ apart. At what distance from the $+5\\,\\mu\\text{C}$ charge on the line between them is the electric potential zero?",
    options: [
      "$10\\,\\text{cm}$",
      "$6\\,\\text{cm}$",
      "$12\\,\\text{cm}$",
      "$8\\,\\text{cm}$"
    ],
    correctIndex: 0,
    explanation: "Let the zero-potential point between the charges be at distance $x$ from $+5\\,\\mu\\text{C}$. Then $\\frac{k(5)}{x} + \\frac{k(-3)}{16 - x} = 0 \\implies 5(16 - x) = 3x \\implies 80 = 8x \\implies x = 10\\,\\text{cm}$.",
    difficulty: "Easy",
    topic: "Electrostatic Potential",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-02",
    subject: "physics",
    chapterId: "phy-2",
    question: "The electric potential in a region is given by $V(x, y, z) = 6x - 8xy - 8y + 6yz\\,\\text{V}$, where $x, y, z$ are in metres. The magnitude of the electric field at the point $(1, 1, 1)\\,\\text{m}$ is:",
    options: [
      "$2\\sqrt{29}\\,\\text{N/C}$",
      "$10\\,\\text{N/C}$",
      "$2\\sqrt{35}\\,\\text{N/C}$",
      "$12\\,\\text{N/C}$"
    ],
    correctIndex: 2,
    explanation: "$E_x = -\\frac{\\partial V}{\\partial x} = -(6 - 8y) = 2\\,\\text{N/C}$, $E_y = -\\frac{\\partial V}{\\partial y} = -(-8x - 8 + 6z) = 10\\,\\text{N/C}$, and $E_z = -\\frac{\\partial V}{\\partial z} = -6y = -6\\,\\text{N/C}$ at $(1,1,1)$. Magnitude $E = \\sqrt{2^2 + 10^2 + (-6)^2} = \\sqrt{4 + 100 + 36} = \\sqrt{140} = 2\\sqrt{35}\\,\\text{N/C}$.",
    difficulty: "Moderate",
    topic: "Relation Between E and V",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-02-03",
    subject: "physics",
    chapterId: "phy-2",
    question: "Twenty-seven identical spherical drops of mercury, each charged to a potential of $10\\,\\text{V}$, coalesce to form a single large spherical drop. The electric potential of the large drop is:",
    options: [
      "$30\\,\\text{V}$",
      "$90\\,\\text{V}$",
      "$270\\,\\text{V}$",
      "$10\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "When $n$ identical drops coalesce, $V_{\\text{big}} = n^{2/3} V_{\\text{small}}$. For $n = 27$, $V_{\\text{big}} = (27)^{2/3} \\times 10 = 9 \\times 10 = 90\\,\\text{V}$.",
    difficulty: "Easy",
    topic: "Potential of Coalescing Drops",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-04",
    subject: "physics",
    chapterId: "phy-2",
    question: "A hollow metal sphere of radius $10\\,\\text{cm}$ is charged such that the potential on its surface is $80\\,\\text{V}$. The electric potential at a distance of $4\\,\\text{cm}$ from the centre of the sphere is:",
    options: [
      "$32\\,\\text{V}$",
      "$0\\,\\text{V}$",
      "$80\\,\\text{V}$",
      "$200\\,\\text{V}$"
    ],
    correctIndex: 2,
    explanation: "Inside a charged conducting spherical shell, the electric field is zero, so the potential is constant everywhere inside and equal to the surface potential ($80\\,\\text{V}$).",
    difficulty: "Easy",
    topic: "Conductors & Potential",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-05",
    subject: "physics",
    chapterId: "phy-2",
    question: "Three point charges $+q$, $+2q$, and $-4q$ are placed at the vertices of an equilateral triangle of side $a$. The electrostatic potential energy of the system is:",
    options: [
      "$-\\frac{10kq^2}{a}$",
      "$-\\frac{kq^2}{a}$",
      "$\\frac{10kq^2}{a}$",
      "$-\\frac{14kq^2}{a}$"
    ],
    correctIndex: 0,
    explanation: "$U = \\frac{k}{a}[(+q)(+2q) + (+2q)(-4q) + (+q)(-4q)] = \\frac{kq^2}{a}[2 - 8 - 4] = -\\frac{10kq^2}{a}$.",
    difficulty: "Easy",
    topic: "Electrostatic Potential Energy",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-02-06",
    subject: "physics",
    chapterId: "phy-2",
    question: "An electric dipole of moment $p$ is placed in a uniform electric field $E$ parallel to the field (stable equilibrium). The work required to rotate it by $180^\\circ$ to the unstable equilibrium position is:",
    options: [
      "$pE$",
      "$2pE$",
      "$0$",
      "$-2pE$"
    ],
    correctIndex: 1,
    explanation: "$W = U_f - U_i = (-pE\\cos 180^\\circ) - (-pE\\cos 0^\\circ) = pE - (-pE) = 2pE$.",
    difficulty: "Easy",
    topic: "Potential Energy of Dipole",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-07",
    subject: "physics",
    chapterId: "phy-2",
    question: "What is the work done in moving a test charge of $+2\\,\\mu\\text{C}$ from point $A(3, 0, 0)\\,\\text{m}$ to point $B(0, 4, 0)\\,\\text{m}$ in the field of a point charge $+5\\,\\mu\\text{C}$ at the origin? (Take $k = 9 \\times 10^9\\,\\text{N}\\cdot\\text{m}^2\\text{C}^{-2}$)",
    options: [
      "$0.075\\,\\text{J}$",
      "$-0.075\\,\\text{J}$",
      "$0.0075\\,\\text{J}$",
      "$-0.0075\\,\\text{J}$"
    ],
    correctIndex: 3,
    explanation: "$r_A = 3\\,\\text{m}$ and $r_B = 4\\,\\text{m}$. $V_A = \\frac{9 \\times 10^9 \\times 5 \\times 10^{-6}}{3} = 15000\\,\\text{V}$ and $V_B = \\frac{9 \\times 10^9 \\times 5 \\times 10^{-6}}{4} = 11250\\,\\text{V}$. Work $W = q_0(V_B - V_A) = (2 \\times 10^{-6})(11250 - 15000) = -7.5 \\times 10^{-3}\\,\\text{J} = -0.0075\\,\\text{J}$.",
    difficulty: "Moderate",
    topic: "Work Done in Electric Field",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-02-08",
    subject: "physics",
    chapterId: "phy-2",
    question: "The angle between the electric field lines and an equipotential surface at any point is:",
    options: [
      "$0^\\circ$",
      "$45^\\circ$",
      "$90^\\circ$",
      "$180^\\circ$"
    ],
    correctIndex: 2,
    explanation: "Since $dV = -\\vec{E}\\cdot d\\vec{r} = 0$ along an equipotential surface, $\\vec{E}$ is always perpendicular ($90^\\circ$) to the equipotential surface.",
    difficulty: "Easy",
    topic: "Equipotential Surfaces",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-09",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate air capacitor has capacitance $C = 12\\,\\text{pF}$. If the distance between the plates is halved and the space between them is completely filled with a dielectric of dielectric constant $K = 5$, the new capacitance is:",
    options: [
      "$30\\,\\text{pF}$",
      "$60\\,\\text{pF}$",
      "$120\\,\\text{pF}$",
      "$24\\,\\text{pF}$"
    ],
    correctIndex: 2,
    explanation: "$C' = \\frac{K\\varepsilon_0 A}{d/2} = 2K \\frac{\\varepsilon_0 A}{d} = 2KC = 2 \\times 5 \\times 12 = 120\\,\\text{pF}$.",
    difficulty: "Easy",
    topic: "Parallel Plate Capacitor",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-10",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate capacitor with plate separation $d$ is charged to a potential $V$ and then disconnected from the battery. A dielectric slab of thickness $d/2$ and dielectric constant $K = 3$ is now inserted between the plates. The new potential difference across the capacitor is:",
    options: [
      "$\\frac{2V}{3}$",
      "$\\frac{V}{3}$",
      "$\\frac{3V}{2}$",
      "$\\frac{5V}{6}$"
    ],
    correctIndex: 0,
    explanation: "With battery disconnected, charge $Q$ remains constant. New capacitance $C' = \\frac{\\varepsilon_0 A}{d - t + t/K} = \\frac{\\varepsilon_0 A}{d - d/2 + d/6} = \\frac{\\varepsilon_0 A}{2d/3} = \\frac{3}{2}C$. Therefore $V' = \\frac{Q}{C'} = \\frac{2}{3}V$.",
    difficulty: "Tricky",
    topic: "Capacitor with Partial Dielectric",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-02-11",
    subject: "physics",
    chapterId: "phy-2",
    question: "Three capacitors of capacitances $2\\,\\mu\\text{F}$, $3\\,\\mu\\text{F}$, and $6\\,\\mu\\text{F}$ are connected in series across a $120\\,\\text{V}$ supply. The potential difference across the $3\\,\\mu\\text{F}$ capacitor is:",
    options: [
      "$20\\,\\text{V}$",
      "$40\\,\\text{V}$",
      "$60\\,\\text{V}$",
      "$80\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "Equivalent capacitance $\\frac{1}{C_{\\text{eq}}} = \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = 1 \\implies C_{\\text{eq}} = 1\\,\\mu\\text{F}$. Charge on each capacitor $Q = C_{\\text{eq}}V = 1 \\times 120 = 120\\,\\mu\\text{C}$. Voltage across $3\\,\\mu\\text{F}$ capacitor is $V_2 = \\frac{120\\,\\mu\\text{C}}{3\\,\\mu\\text{F}} = 40\\,\\text{V}$.",
    difficulty: "Easy",
    topic: "Combination of Capacitors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-12",
    subject: "physics",
    chapterId: "phy-2",
    question: "A $4\\,\\mu\\text{F}$ capacitor is charged by a $200\\,\\text{V}$ supply. It is then disconnected from the supply and connected across an uncharged $2\\,\\mu\\text{F}$ capacitor. The electrostatic energy lost in the process is:",
    options: [
      "$8.0 \\times 10^{-2}\\,\\text{J}$",
      "$2.67 \\times 10^{-2}\\,\\text{J}$",
      "$5.33 \\times 10^{-2}\\,\\text{J}$",
      "$1.33 \\times 10^{-2}\\,\\text{J}$"
    ],
    correctIndex: 1,
    explanation: "Energy lost $\\Delta U = \\frac{1}{2} \\frac{C_1 C_2}{C_1 + C_2} (V_1 - V_2)^2 = \\frac{1}{2} \\frac{4 \\times 2}{4 + 2} \\times 10^{-6} \\times (200 - 0)^2 = \\frac{1}{2} \\times \\frac{4}{3} \\times 10^{-6} \\times 4 \\times 10^4 = \\frac{8}{3} \\times 10^{-2}\\,\\text{J} \\approx 2.67 \\times 10^{-2}\\,\\text{J}$.",
    difficulty: "Moderate",
    topic: "Energy Loss on Sharing Charge",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-13",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate capacitor of plate area $A$ and separation $d$ is charged to potential $V$ by a battery. Keeping the battery connected, a dielectric slab of dielectric constant $K$ is inserted to fill the entire space. Which of the following quantities increases by a factor of $K$?",
    options: [
      "Electric field between the plates",
      "Potential difference across the plates",
      "Electrostatic energy stored in the capacitor",
      "Energy density per unit volume remains unchanged"
    ],
    correctIndex: 2,
    explanation: "With the battery connected, $V$ stays constant and $E = V/d$ stays constant. Capacitance $C' = KC$, charge $Q' = KQ$, and stored energy $U' = \\frac{1}{2}C'V^2 = K(\\frac{1}{2}CV^2) = KU$ all increase by a factor $K$.",
    difficulty: "Moderate",
    topic: "Dielectric in Capacitor",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-02-14",
    subject: "physics",
    chapterId: "phy-2",
    question: "The electrostatic energy density (energy per unit volume) in vacuum where the electric field is $E = 100\\,\\text{V/m}$ is ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\,\\text{F/m}$):",
    options: [
      "$4.425 \\times 10^{-8}\\,\\text{J/m}^3$",
      "$8.85 \\times 10^{-8}\\,\\text{J/m}^3$",
      "$4.425 \\times 10^{-10}\\,\\text{J/m}^3$",
      "$2.21 \\times 10^{-8}\\,\\text{J/m}^3$"
    ],
    correctIndex: 0,
    explanation: "Energy density $u = \\frac{1}{2}\\varepsilon_0 E^2 = \\frac{1}{2} (8.85 \\times 10^{-12})(100)^2 = 4.425 \\times 10^{-8}\\,\\text{J/m}^3$.",
    difficulty: "Easy",
    topic: "Energy Density",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-15",
    subject: "physics",
    chapterId: "phy-2",
    question: "Four identical metallic plates, each of area $A$, are arranged parallel to each other with consecutive separations equal to $d$. Plates $1$ and $3$ are connected to terminal $P$, while plates $2$ and $4$ are connected to terminal $Q$. The equivalent capacitance between $P$ and $Q$ is:",
    options: [
      "$\\frac{2\\varepsilon_0 A}{d}$",
      "$\\frac{3\\varepsilon_0 A}{d}$",
      "$\\frac{4\\varepsilon_0 A}{d}$",
      "$\\frac{3\\varepsilon_0 A}{2d}$"
    ],
    correctIndex: 1,
    explanation: "The $4$ plates form $3$ parallel-plate gaps: gap $(1,2)$ between $P$ and $Q$, gap $(2,3)$ between $Q$ and $P$, and gap $(3,4)$ between $P$ and $Q$. All three capacitors of capacitance $C_0 = \\frac{\\varepsilon_0 A}{d}$ are in parallel, so $C_{\\text{eq}} = 3C_0 = \\frac{3\\varepsilon_0 A}{d}$.",
    difficulty: "Moderate",
    topic: "Parallel Plate Combinations",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-02-16",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate capacitor has capacitance $C$ without dielectric. Half of the distance between the plates (thickness $d/2$) is filled with a conducting metal slab. The new capacitance becomes:",
    options: [
      "$C/2$",
      "$2C$",
      "$4C$",
      "$C$"
    ],
    correctIndex: 1,
    explanation: "For a conducting slab ($K = \\infty$) of thickness $t = d/2$, $C' = \\frac{\\varepsilon_0 A}{d - t} = \\frac{\\varepsilon_0 A}{d - d/2} = \\frac{2\\varepsilon_0 A}{d} = 2C$.",
    difficulty: "Moderate",
    topic: "Capacitor with Conducting Slab",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-02-17",
    subject: "physics",
    chapterId: "phy-2",
    question: "A parallel plate capacitor of plate area $A$ and separation $d$ has its upper half of area $A/2$ filled with dielectric $K_1 = 2$ and lower half of area $A/2$ filled with dielectric $K_2 = 4$ (both spanning full thickness $d$). The effective dielectric constant of the capacitor is:",
    options: [
      "$3$",
      "$\\frac{8}{3}$",
      "$6$",
      "$\\frac{4}{3}$"
    ],
    correctIndex: 0,
    explanation: "When divided by area, the two halves act as capacitors in parallel: $C_{\\text{eq}} = \\frac{K_1 \\varepsilon_0 (A/2)}{d} + \\frac{K_2 \\varepsilon_0 (A/2)}{d} = \\left(\\frac{K_1 + K_2}{2}\\right)\\frac{\\varepsilon_0 A}{d}$. Thus $K_{\\text{eff}} = \\frac{2+4}{2} = 3$.",
    difficulty: "Moderate",
    topic: "Dielectric Combinations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-18",
    subject: "physics",
    chapterId: "phy-2",
    question: "In the above geometry, if instead a parallel plate capacitor has two dielectric slabs of equal thickness $d/2$ and dielectric constants $K_1 = 2$ and $K_2 = 4$ stacked one over the other (each covering the full plate area $A$), the effective dielectric constant is:",
    options: [
      "$3$",
      "$\\frac{8}{3}$",
      "$\\frac{3}{8}$",
      "$\\frac{4}{3}$"
    ],
    correctIndex: 1,
    explanation: "Stacked slabs act as two capacitors in series: $\\frac{1}{K_{\\text{eff}}} = \\frac{1}{2K_1} + \\frac{1}{2K_2} \\implies K_{\\text{eff}} = \\frac{2K_1 K_2}{K_1 + K_2} = \\frac{2(2)(4)}{2+4} = \\frac{16}{6} = \\frac{8}{3}$.",
    difficulty: "Moderate",
    topic: "Dielectric Combinations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-19",
    subject: "physics",
    chapterId: "phy-2",
    question: "An isolated conducting sphere in air has a capacitance of $1\\,\\mu\\text{F}$. Its radius would be approximately ($\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\,\\text{N}\\cdot\\text{m}^2\\text{C}^{-2}$):",
    options: [
      "$9\\,\\text{m}$",
      "$900\\,\\text{m}$",
      "$9\\,\\text{km}$",
      "$1.1 \\times 10^{-4}\\,\\text{m}$"
    ],
    correctIndex: 2,
    explanation: "For an isolated sphere, $C = 4\\pi\\varepsilon_0 R \\implies R = kC = (9 \\times 10^9)(1 \\times 10^{-6}) = 9 \\times 10^3\\,\\text{m} = 9\\,\\text{km}$.",
    difficulty: "Easy",
    topic: "Spherical Conductor Capacitance",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-02-20",
    subject: "physics",
    chapterId: "phy-2",
    question: "A $10\\,\\mu\\text{F}$ capacitor is charged to $100\\,\\text{V}$ and a $20\\,\\mu\\text{F}$ capacitor is charged to $40\\,\\text{V}$. They are connected with like-polarity plates joined together. The common potential across the combination is:",
    options: [
      "$70\\,\\text{V}$",
      "$60\\,\\text{V}$",
      "$50\\,\\text{V}$",
      "$80\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "$V_{\\text{common}} = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2} = \\frac{10(100) + 20(40)}{10 + 20} = \\frac{1800}{30} = 60\\,\\text{V}$.",
    difficulty: "Easy",
    topic: "Common Potential",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-21",
    subject: "physics",
    chapterId: "phy-2",
    question: "Two capacitors $C_1 = 6\\,\\mu\\text{F}$ (charged to $100\\,\\text{V}$) and $C_2 = 4\\,\\mu\\text{F}$ (charged to $50\\,\\text{V}$) are connected together with OPPOSITE polarity plates joined to each other. The final common potential difference across them is:",
    options: [
      "$80\\,\\text{V}$",
      "$40\\,\\text{V}$",
      "$60\\,\\text{V}$",
      "$20\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "For opposite polarity connection, $V_{\\text{common}} = \\frac{|C_1 V_1 - C_2 V_2|}{C_1 + C_2} = \\frac{|6(100) - 4(50)|}{6 + 4} = \\frac{600 - 200}{10} = 40\\,\\text{V}$.",
    difficulty: "Tricky",
    topic: "Common Potential",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-02-22",
    subject: "physics",
    chapterId: "phy-2",
    question: "Which of the following is a polar dielectric molecule?",
    options: [
      "$\\text{H}_2$",
      "$\\text{CO}_2$",
      "$\\text{CH}_4$",
      "$\\text{HCl}$"
    ],
    correctIndex: 3,
    explanation: "$\\text{H}_2$, $\\text{CO}_2$ (linear symmetric), and $\\text{CH}_4$ (tetrahedral symmetric) have zero permanent electric dipole moment (non-polar). $\\text{HCl}$ has a permanent electric dipole moment due to electronegativity difference and asymmetry, making it polar.",
    difficulty: "Easy",
    topic: "Dielectrics & Polarization",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-02-23",
    subject: "physics",
    chapterId: "phy-2",
    question: "Five identical capacitors, each of capacitance $4\\,\\mu\\text{F}$, are arranged in a balanced Wheatstone bridge network (four on the arms of the bridge and the fifth across the central diagonal). The equivalent capacitance across the outer terminals of the bridge is:",
    options: [
      "$2\\,\\mu\\text{F}$",
      "$4\\,\\mu\\text{F}$",
      "$8\\,\\mu\\text{F}$",
      "$5\\,\\mu\\text{F}$"
    ],
    correctIndex: 1,
    explanation: "Since all four outer capacitors are equal ($4\\,\\mu\\text{F}$), the bridge is balanced and the central $4\\,\\mu\\text{F}$ capacitor carries no charge. Each branch of two series capacitors gives $\\frac{4}{2} = 2\\,\\mu\\text{F}$, and the two branches in parallel give $2 + 2 = 4\\,\\mu\\text{F}$.",
    difficulty: "Moderate",
    topic: "Capacitor Bridge Network",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-02-24",
    subject: "physics",
    chapterId: "phy-2",
    question: "The electric potential at a point on the axis of a short electric dipole at distance $r$ is $V$. If the distance from the centre of the dipole is doubled ($2r$) and the observation point is shifted to the equatorial line, the new potential is:",
    options: [
      "$V/4$",
      "$V/8$",
      "$0$",
      "$V/2$"
    ],
    correctIndex: 2,
    explanation: "At any point on the equatorial plane of an electric dipole ($\\theta = 90^\\circ$), $V = \\frac{kp\\cos 90^\\circ}{r^2} = 0$.",
    difficulty: "Easy",
    topic: "Potential Due to Dipole",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-02-25",
    subject: "physics",
    chapterId: "phy-2",
    question: "A capacitor of capacitance $C_1$ is charged to potential $V_0$ and disconnected from the battery. It is then connected in parallel to an uncharged capacitor $C_2$. If the final electrostatic energy of the system is $\\frac{1}{4}$ of the initial energy, the ratio $C_2 / C_1$ is:",
    options: [
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    correctIndex: 2,
    explanation: "Initial energy $U_i = \\frac{Q^2}{2C_1}$. Final energy $U_f = \\frac{Q^2}{2(C_1 + C_2)}$. Given $\\frac{U_f}{U_i} = \\frac{C_1}{C_1 + C_2} = \\frac{1}{4} \\implies C_1 + C_2 = 4C_1 \\implies \\frac{C_2}{C_1} = 3$.",
    difficulty: "Tricky",
    topic: "Energy in Capacitors",
    source: "Self-Made GUJCET 2027 Daily"
  },

  // =========================================================================
  // Chapter 3: Current Electricity (phy-3) - 25 Questions
  // =========================================================================
  {
    id: "D1-PHY-03-01",
    subject: "physics",
    chapterId: "phy-3",
    question: "The electric charge flowing through a cross-section of a conductor varies with time $t$ as $Q(t) = (3t^2 + 2t + 5)\\,\\text{C}$. The instantaneous electric current at $t = 2\\,\\text{s}$ is:",
    options: [
      "$14\\,\\text{A}$",
      "$19\\,\\text{A}$",
      "$12\\,\\text{A}$",
      "$9\\,\\text{A}$"
    ],
    correctIndex: 0,
    explanation: "Instantaneous current $I(t) = \\frac{dQ}{dt} = 6t + 2$. At $t = 2\\,\\text{s}$, $I = 6(2) + 2 = 14\\,\\text{A}$.",
    difficulty: "Easy",
    topic: "Electric Current",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-02",
    subject: "physics",
    chapterId: "phy-3",
    question: "A copper wire of cross-sectional area $1.0 \\times 10^{-6}\\,\\text{m}^2$ carries a steady current of $1.6\\,\\text{A}$. If the free electron density in copper is $8 \\times 10^{28}\\,\\text{m}^{-3}$, the drift velocity of the electrons is ($e = 1.6 \\times 10^{-19}\\,\\text{C}$):",
    options: [
      "$0.25\\,\\text{mm/s}$",
      "$0.125\\,\\text{mm/s}$",
      "$1.25\\,\\text{mm/s}$",
      "$0.5\\,\\text{mm/s}$"
    ],
    correctIndex: 1,
    explanation: "Using $I = neAv_d$, we get $v_d = \\frac{I}{neA} = \\frac{1.6}{(8 \\times 10^{28})(1.6 \\times 10^{-19})(1.0 \\times 10^{-6})} = \\frac{1}{8 \\times 10^3} = 1.25 \\times 10^{-4}\\,\\text{m/s} = 0.125\\,\\text{mm/s}$.",
    difficulty: "Easy",
    topic: "Drift Velocity",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-03",
    subject: "physics",
    chapterId: "phy-3",
    question: "A metallic wire of resistance $16\\,\\Omega$ is stretched uniformly until its length becomes double its original length (keeping volume constant). The new resistance of the wire is:",
    options: [
      "$32\\,\\Omega$",
      "$64\\,\\Omega$",
      "$8\\,\\Omega$",
      "$48\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "When a wire is stretched to $n$ times its original length at constant volume, $R' = n^2 R$. For $n = 2$, $R' = 2^2 \\times 16 = 64\\,\\Omega$.",
    difficulty: "Easy",
    topic: "Resistance & Stretching",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-04",
    subject: "physics",
    chapterId: "phy-3",
    question: "A uniform wire of total resistance $36\\,\\Omega$ is bent into a closed circular ring. The equivalent resistance between two points on the ring that subtend an angle of $60^\\circ$ at the centre is:",
    options: [
      "$6\\,\\Omega$",
      "$5\\,\\Omega$",
      "$9\\,\\Omega$",
      "$12\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "The $60^\\circ$ arc has resistance $R_1 = \\frac{60^\\circ}{360^\\circ} \\times 36 = 6\\,\\Omega$, and the remaining $300^\\circ$ arc has resistance $R_2 = 30\\,\\Omega$. They are in parallel, so $R_{\\text{eq}} = \\frac{6 \\times 30}{6 + 30} = \\frac{180}{36} = 5\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Combination of Resistors",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-05",
    subject: "physics",
    chapterId: "phy-3",
    question: "A metallic conductor has resistance $20\\,\\Omega$ at $0^\\circ\\text{C}$ and temperature coefficient of resistance $\\alpha = 4 \\times 10^{-3}\\,^\\circ\\text{C}^{-1}$. At what temperature will its resistance become $28\\,\\Omega$?",
    options: [
      "$80^\\circ\\text{C}$",
      "$120^\\circ\\text{C}$",
      "$100^\\circ\\text{C}$",
      "$150^\\circ\\text{C}$"
    ],
    correctIndex: 2,
    explanation: "Using $R_T = R_0(1 + \\alpha T)$, $28 = 20(1 + 4 \\times 10^{-3} T) \\implies 1.4 = 1 + 0.004T \\implies 0.004T = 0.4 \\implies T = 100^\\circ\\text{C}$.",
    difficulty: "Easy",
    topic: "Temperature Dependence of Resistance",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-06",
    subject: "physics",
    chapterId: "phy-3",
    question: "The SI unit of charge carrier mobility $\\mu$ is:",
    options: [
      "$\\text{m}^2\\cdot\\text{V}\\cdot\\text{s}^{-1}$",
      "$\\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$",
      "$\\text{m}\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-2}$",
      "$\\text{m}^{-2}\\cdot\\text{V}\\cdot\\text{s}$"
    ],
    correctIndex: 1,
    explanation: "Mobility is defined as drift velocity per unit electric field: $\\mu = \\frac{v_d}{E}$. Its SI unit is $\\frac{\\text{m/s}}{\\text{V/m}} = \\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$.",
    difficulty: "Easy",
    topic: "Mobility",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-07",
    subject: "physics",
    chapterId: "phy-3",
    question: "A cell of EMF $2.0\\,\\text{V}$ and internal resistance $r$ delivers a current of $0.5\\,\\text{A}$ when connected to an external resistor of $3.5\\,\\Omega$. The internal resistance $r$ and terminal potential difference $V$ are respectively:",
    options: [
      "$0.5\\,\\Omega,\\; 1.75\\,\\text{V}$",
      "$1.0\\,\\Omega,\\; 1.50\\,\\text{V}$",
      "$0.5\\,\\Omega,\\; 2.00\\,\\text{V}$",
      "$0.25\\,\\Omega,\\; 1.85\\,\\text{V}$"
    ],
    correctIndex: 0,
    explanation: "$I = \\frac{E}{R + r} \\implies 0.5 = \\frac{2.0}{3.5 + r} \\implies 3.5 + r = 4.0 \\implies r = 0.5\\,\\Omega$. Terminal voltage $V = IR = 0.5 \\times 3.5 = 1.75\\,\\text{V}$.",
    difficulty: "Easy",
    topic: "EMF & Internal Resistance",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-08",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two cells of EMFs $E_1 = 2\\,\\text{V}$, $E_2 = 4\\,\\text{V}$ and internal resistances $r_1 = 1\\,\\Omega$, $r_2 = 2\\,\\Omega$ respectively are connected in parallel with their positive terminals joined together. The equivalent EMF of the combination is:",
    options: [
      "$3\\,\\text{V}$",
      "$\\frac{8}{3}\\,\\text{V}$",
      "$\\frac{10}{3}\\,\\text{V}$",
      "$2\\,\\text{V}$"
    ],
    correctIndex: 1,
    explanation: "For two cells in parallel with same polarity, $E_{\\text{eq}} = \\frac{E_1 r_2 + E_2 r_1}{r_1 + r_2} = \\frac{2(2) + 4(1)}{1 + 2} = \\frac{8}{3}\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Cells in Parallel",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-09",
    subject: "physics",
    chapterId: "phy-3",
    question: "Ten identical cells, each of EMF $1.5\\,\\text{V}$ and internal resistance $0.2\\,\\Omega$, are connected in series to an external resistor of $4\\,\\Omega$. If one of the cells is accidentally connected with reversed polarity, the current flowing in the circuit is:",
    options: [
      "$2.5\\,\\text{A}$",
      "$2.0\\,\\text{A}$",
      "$1.5\\,\\text{A}$",
      "$2.25\\,\\text{A}$"
    ],
    correctIndex: 1,
    explanation: "One reversed cell cancels one forward cell, leaving net EMF $E_{\\text{net}} = (10 - 2) \\times 1.5 = 12\\,\\text{V}$. Total resistance $R_{\\text{total}} = 4 + 10(0.2) = 6\\,\\Omega$. Thus $I = \\frac{12}{6} = 2.0\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Cells in Series",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-10",
    subject: "physics",
    chapterId: "phy-3",
    question: "A battery of EMF $12\\,\\text{V}$ and internal resistance $3\\,\\Omega$ is connected to a variable external resistor $R$. The maximum power that can be delivered to the external resistor $R$ is:",
    options: [
      "$48\\,\\text{W}$",
      "$24\\,\\text{W}$",
      "$12\\,\\text{W}$",
      "$36\\,\\text{W}$"
    ],
    correctIndex: 2,
    explanation: "Maximum power is transferred when $R = r = 3\\,\\Omega$, and $P_{\\max} = \\frac{E^2}{4r} = \\frac{12^2}{4 \\times 3} = \\frac{144}{12} = 12\\,\\text{W}$.",
    difficulty: "Moderate",
    topic: "Electrical Power",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-11",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two electric bulbs rated $(100\\,\\text{W}, 220\\,\\text{V})$ and $(25\\,\\text{W}, 220\\,\\text{V})$ are connected in series across a $220\\,\\text{V}$ supply. The total power consumed by the combination and the bulb that glows brighter are:",
    options: [
      "$125\\,\\text{W}$, $100\\,\\text{W}$ bulb",
      "$20\\,\\text{W}$, $100\\,\\text{W}$ bulb",
      "$20\\,\\text{W}$, $25\\,\\text{W}$ bulb",
      "$50\\,\\text{W}$, $25\\,\\text{W}$ bulb"
    ],
    correctIndex: 2,
    explanation: "In series at the same rated voltage, $P_{\\text{total}} = \\frac{P_1 P_2}{P_1 + P_2} = \\frac{100 \\times 25}{100 + 25} = 20\\,\\text{W}$. Since $R = \\frac{V^2}{P_{\\text{rated}}}$, the $25\\,\\text{W}$ bulb has higher resistance and dissipates more power ($P = I^2 R$) in series, so it glows brighter.",
    difficulty: "Moderate",
    topic: "Electrical Power in Series",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-12",
    subject: "physics",
    chapterId: "phy-3",
    question: "Kirchhoff's junction rule (current law) and loop rule (voltage law) are respectively based on the conservation of:",
    options: [
      "Energy and charge",
      "Charge and momentum",
      "Momentum and energy",
      "Charge and energy"
    ],
    correctIndex: 3,
    explanation: "Kirchhoff's junction rule reflects conservation of electric charge (no accumulation at a junction), and the loop rule reflects conservation of energy (electrostatic potential is single-valued).",
    difficulty: "Easy",
    topic: "Kirchhoff's Rules",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-13",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a Wheatstone bridge, the four arms in cyclic order have resistances $P = 2\\,\\Omega$, $Q = 4\\,\\Omega$, $R = 3\\,\\Omega$, and $S$ (where $S$ is the parallel combination of a $12\\,\\Omega$ resistor and an unknown resistor $x$). If the bridge is balanced ($P/Q = R/S$), the value of $x$ is:",
    options: [
      "$6\\,\\Omega$",
      "$12\\,\\Omega$",
      "$4\\,\\Omega$",
      "$8\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "For balance, $\\frac{P}{Q} = \\frac{R}{S} \\implies \\frac{2}{4} = \\frac{3}{S} \\implies S = 6\\,\\Omega$. Since $S = \\frac{12x}{12+x} = 6$, we get $12x = 72 + 6x \\implies 6x = 72 \\implies x = 12\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Wheatstone Bridge",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-14",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a meter bridge experiment, the null point is obtained at $40\\,\\text{cm}$ from the left end when resistances $R_1$ and $R_2$ are placed in the left and right gaps respectively. When a $12\\,\\Omega$ resistor is connected in parallel with $R_2$, the null point shifts to $50\\,\\text{cm}$. The values of $R_1$ and $R_2$ are:",
    options: [
      "$R_1 = 4\\,\\Omega,\\; R_2 = 6\\,\\Omega$",
      "$R_1 = 6\\,\\Omega,\\; R_2 = 9\\,\\Omega$",
      "$R_1 = 8\\,\\Omega,\\; R_2 = 12\\,\\Omega$",
      "$R_1 = 2\\,\\Omega,\\; R_2 = 3\\,\\Omega$"
    ],
    correctIndex: 0,
    explanation: "Initially, $\\frac{R_1}{R_2} = \\frac{40}{60} = \\frac{2}{3}$. With $12\\,\\Omega$ in parallel with $R_2$, null point is at $50\\,\\text{cm}$, so $R_1 = \\frac{12 R_2}{12 + R_2}$. Substituting $R_1 = \\frac{2}{3}R_2$ gives $\\frac{2}{3}R_2 = \\frac{12 R_2}{12 + R_2} \\implies 2(12 + R_2) = 36 \\implies R_2 = 6\\,\\Omega$ and $R_1 = 4\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Meter Bridge",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-15",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two cylindrical wires made of the same material have their lengths in the ratio $2 : 3$ and their radii in the ratio $1 : 2$. The ratio of their electrical resistances $R_1 : R_2$ is:",
    options: [
      "$3 : 8$",
      "$8 : 3$",
      "$4 : 3$",
      "$1 : 6$"
    ],
    correctIndex: 1,
    explanation: "Since $R = \\frac{\\rho l}{\\pi r^2}$ and $\\rho$ is the same, $\\frac{R_1}{R_2} = \\left(\\frac{l_1}{l_2}\\right)\\left(\\frac{r_2}{r_1}\\right)^2 = \\left(\\frac{2}{3}\\right)\\left(\\frac{2}{1}\\right)^2 = \\frac{8}{3}$.",
    difficulty: "Easy",
    topic: "Resistivity & Resistance",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-16",
    subject: "physics",
    chapterId: "phy-3",
    question: "A steady electric field of $2\\,\\text{V/m}$ is maintained inside a metallic wire of resistivity $4 \\times 10^{-8}\\,\\Omega\\cdot\\text{m}$. The magnitude of current density $J$ in the wire is:",
    options: [
      "$8 \\times 10^{-8}\\,\\text{A/m}^2$",
      "$2 \\times 10^7\\,\\text{A/m}^2$",
      "$5 \\times 10^7\\,\\text{A/m}^2$",
      "$5 \\times 10^8\\,\\text{A/m}^2$"
    ],
    correctIndex: 2,
    explanation: "By the microscopic form of Ohm's law, $J = \\sigma E = \\frac{E}{\\rho} = \\frac{2}{4 \\times 10^{-8}} = 5 \\times 10^7\\,\\text{A/m}^2$.",
    difficulty: "Easy",
    topic: "Ohm's Law & Current Density",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-17",
    subject: "physics",
    chapterId: "phy-3",
    question: "When the temperature of a pure semiconductor (such as silicon) and a pure metal (such as copper) are both increased, their electrical resistivities respectively:",
    options: [
      "Both increase",
      "Both decrease",
      "Silicon decreases, copper increases",
      "Silicon increases, copper decreases"
    ],
    correctIndex: 2,
    explanation: "In metals (copper), increased thermal agitation lowers relaxation time $\\tau$, so resistivity increases ($\\alpha > 0$). In semiconductors (silicon), carrier concentration $n$ increases exponentially with temperature, causing resistivity to decrease ($\\alpha < 0$).",
    difficulty: "Easy",
    topic: "Temperature Dependence of Resistivity",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-18",
    subject: "physics",
    chapterId: "phy-3",
    question: "Two cells $(E_1 = 12\\,\\text{V}, r_1 = 1\\,\\Omega)$ and $(E_2 = 6\\,\\text{V}, r_2 = 2\\,\\Omega)$ are connected in series in opposition (positive to positive) along with a $3\\,\\Omega$ external resistor in a single loop. The potential difference across the terminals of the $6\\,\\text{V}$ cell is:",
    options: [
      "$4\\,\\text{V}$",
      "$6\\,\\text{V}$",
      "$8\\,\\text{V}$",
      "$10\\,\\text{V}$"
    ],
    correctIndex: 2,
    explanation: "Current in the loop $I = \\frac{E_1 - E_2}{R + r_1 + r_2} = \\frac{12 - 6}{3 + 1 + 2} = \\frac{6}{6} = 1\\,\\text{A}$. Since current enters the positive terminal of the $6\\,\\text{V}$ cell (it is being charged), its terminal voltage is $V_2 = E_2 + I r_2 = 6 + 1(2) = 8\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Kirchhoff's Loop Rule",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-19",
    subject: "physics",
    chapterId: "phy-3",
    question: "A uniform wire of resistance $100\\,\\Omega$ is cut into $5$ equal pieces and all $5$ pieces are connected in parallel. The equivalent resistance of the parallel combination is:",
    options: [
      "$20\\,\\Omega$",
      "$4\\,\\Omega$",
      "$5\\,\\Omega$",
      "$10\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "Each piece has resistance $R_{\\text{piece}} = \\frac{100}{5} = 20\\,\\Omega$. Five $20\\,\\Omega$ resistors in parallel give $R_{\\text{eq}} = \\frac{20}{5} = 4\\,\\Omega$.",
    difficulty: "Easy",
    topic: "Series & Parallel Resistors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-20",
    subject: "physics",
    chapterId: "phy-3",
    question: "An infinite ladder network is constructed using $1\\,\\Omega$ resistors, where each repeated section consists of one $1\\,\\Omega$ resistor in series along the top rail and one $1\\,\\Omega$ resistor across the shunt branch. The equivalent resistance between the input terminals is:",
    options: [
      "$\\frac{\\sqrt{5} - 1}{2}\\,\\Omega$",
      "$\\frac{\\sqrt{5} + 1}{2}\\,\\Omega$",
      "$2\\,\\Omega$",
      "$\\sqrt{3}\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "Removing the first section leaves the same infinite ladder of resistance $R$. Thus $R = 1 + \\frac{1 \\cdot R}{1 + R} \\implies R(1+R) = 1 + R + R \\implies R^2 - R - 1 = 0$. Taking the positive root gives $R = \\frac{1 + \\sqrt{5}}{2}\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Infinite Resistor Ladder",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-21",
    subject: "physics",
    chapterId: "phy-3",
    question: "An electric kettle has two heating coils $A$ and $B$. Coil $A$ alone boils a fixed mass of water in $10\\,\\text{minutes}$ and coil $B$ alone boils the same mass of water in $15\\,\\text{minutes}$ across the same mains voltage. If the two coils are connected in parallel across the same mains voltage, the water will boil in:",
    options: [
      "$25\\,\\text{minutes}$",
      "$12.5\\,\\text{minutes}$",
      "$6\\,\\text{minutes}$",
      "$5\\,\\text{minutes}$"
    ],
    correctIndex: 2,
    explanation: "At constant voltage $V$, heat required $H = \\frac{V^2 t}{R} \\implies t \\propto R$. In parallel, $\\frac{1}{R_p} = \\frac{1}{R_A} + \\frac{1}{R_B} \\implies \\frac{1}{t_p} = \\frac{1}{t_A} + \\frac{1}{t_B} = \\frac{1}{10} + \\frac{1}{15} = \\frac{5}{30} = \\frac{1}{6}$, so $t_p = 6\\,\\text{minutes}$.",
    difficulty: "Moderate",
    topic: "Joule Heating & Power",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-22",
    subject: "physics",
    chapterId: "phy-3",
    question: "A cylindrical copper wire of resistance $R$ and radius $r$ is melted and recast into a wire of radius $r/2$. Its new resistance will be:",
    options: [
      "$4R$",
      "$8R$",
      "$16R$",
      "$2R$"
    ],
    correctIndex: 2,
    explanation: "At constant volume, $A' = \\pi(r/2)^2 = A/4$, so $l' = 4l$. Thus $R' = \\rho\\frac{l'}{A'} = \\rho\\frac{4l}{A/4} = 16R$.",
    difficulty: "Moderate",
    topic: "Resistance Scaling",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-23",
    subject: "physics",
    chapterId: "phy-3",
    question: "In a hydrogen discharge tube, $3 \\times 10^{18}$ electrons pass a given cross-section towards the right every second, while $2 \\times 10^{18}$ protons pass the same cross-section towards the left every second. The magnitude and direction of the net electric current are:",
    options: [
      "$0.16\\,\\text{A}$ towards left",
      "$0.80\\,\\text{A}$ towards left",
      "$0.80\\,\\text{A}$ towards right",
      "$0.48\\,\\text{A}$ towards right"
    ],
    correctIndex: 1,
    explanation: "Conventional current due to protons moving left is towards the left, and conventional current due to electrons moving right is ALSO towards the left. Total charge per second $I = (3 \\times 10^{18} + 2 \\times 10^{18})(1.6 \\times 10^{-19}) = 5 \\times 10^{18} \\times 1.6 \\times 10^{-19} = 0.80\\,\\text{A}$ towards the left.",
    difficulty: "Tricky",
    topic: "Direction & Magnitude of Current",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-03-24",
    subject: "physics",
    chapterId: "phy-3",
    question: "A storage battery of EMF $12\\,\\text{V}$ and internal resistance $0.05\\,\\Omega$ is being charged by a $120\\,\\text{V}$ DC supply using an external series resistor of $10.75\\,\\Omega$. The terminal voltage of the battery during charging is:",
    options: [
      "$11.5\\,\\text{V}$",
      "$12.0\\,\\text{V}$",
      "$12.5\\,\\text{V}$",
      "$13.0\\,\\text{V}$"
    ],
    correctIndex: 2,
    explanation: "Charging current $I = \\frac{V_{\\text{supply}} - E}{R + r} = \\frac{120 - 12}{10.75 + 0.05} = \\frac{108}{10.8} = 10\\,\\text{A}$. During charging, terminal voltage $V = E + Ir = 12 + 10(0.05) = 12.5\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Charging of a Cell",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-03-25",
    subject: "physics",
    chapterId: "phy-3",
    question: "Twelve identical resistors, each of resistance $6\\,\\Omega$, are connected to form the edges of a cube. The equivalent resistance between two diagonally opposite corners of the cube (across the body diagonal) is:",
    options: [
      "$5\\,\\Omega$",
      "$6\\,\\Omega$",
      "$3\\,\\Omega$",
      "$4.5\\,\\Omega$"
    ],
    correctIndex: 0,
    explanation: "By symmetry, the equivalent resistance across the body diagonal of a cube of equal resistors $r$ is $R_{\\text{eq}} = \\frac{5}{6}r$. For $r = 6\\,\\Omega$, $R_{\\text{eq}} = \\frac{5}{6} \\times 6 = 5\\,\\Omega$.",
    difficulty: "Tricky",
    topic: "Symmetry in Resistor Networks",
    source: "Self-Made GUJCET 2027 Daily"
  },

  // =========================================================================
  // Chapter 4: Moving Charges and Magnetism (phy-4) - 25 Questions
  // =========================================================================
  {
    id: "D1-PHY-04-01",
    subject: "physics",
    chapterId: "phy-4",
    question: "A proton enters a uniform magnetic field of $0.5\\,\\text{T}$ with a speed of $4 \\times 10^6\\,\\text{m/s}$ at an angle of $30^\\circ$ to the direction of the field. The magnitude of the magnetic force acting on the proton is ($e = 1.6 \\times 10^{-19}\\,\\text{C}$):",
    options: [
      "$3.2 \\times 10^{-13}\\,\\text{N}$",
      "$1.6 \\times 10^{-13}\\,\\text{N}$",
      "$1.6\\sqrt{3} \\times 10^{-13}\\,\\text{N}$",
      "$6.4 \\times 10^{-13}\\,\\text{N}$"
    ],
    correctIndex: 1,
    explanation: "$F = qvB\\sin\\theta = (1.6 \\times 10^{-19})(4 \\times 10^6)(0.5)\\sin 30^\\circ = (3.2 \\times 10^{-13})(0.5) = 1.6 \\times 10^{-13}\\,\\text{N}$.",
    difficulty: "Easy",
    topic: "Magnetic Force on Moving Charge",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-02",
    subject: "physics",
    chapterId: "phy-4",
    question: "A proton ($p$), a deuteron ($d$), and an $\\alpha$-particle are accelerated from rest through the same potential difference $V$ and then enter a uniform magnetic field $\\vec{B}$ perpendicular to their velocities. The ratio of the radii of their circular paths $r_p : r_d : r_\\alpha$ is:",
    options: [
      "$1 : \\sqrt{2} : 2$",
      "$1 : 2 : 2$",
      "$1 : \\sqrt{2} : \\sqrt{2}$",
      "$\\sqrt{2} : 1 : 1$"
    ],
    correctIndex: 2,
    explanation: "Radius $r = \\frac{\\sqrt{2mqV}}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}}$, so $r \\propto \\sqrt{\\frac{m}{q}}$. Using $(m, q)$ as $(1,1)$ for $p$, $(2,1)$ for $d$, and $(4,2)$ for $\\alpha$: $r_p : r_d : r_\\alpha = \\sqrt{1} : \\sqrt{2} : \\sqrt{4/2} = 1 : \\sqrt{2} : \\sqrt{2}$.",
    difficulty: "Tricky",
    topic: "Motion in Magnetic Field",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-03",
    subject: "physics",
    chapterId: "phy-4",
    question: "A charged particle moves in a circular path perpendicular to a uniform magnetic field. Which of the following quantities is independent of the particle's speed $v$ (non-relativistic)?",
    options: [
      "Time period of revolution",
      "Radius of the circular path",
      "Kinetic energy of the particle",
      "Linear momentum magnitude"
    ],
    correctIndex: 0,
    explanation: "The time period $T = \\frac{2\\pi m}{qB}$ depends only on mass, charge, and magnetic field, and is completely independent of speed $v$ and radius $r$.",
    difficulty: "Easy",
    topic: "Circular Motion in Magnetic Field",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-04",
    subject: "physics",
    chapterId: "phy-4",
    question: "In a velocity selector, mutually perpendicular electric and magnetic fields are maintained with $E = 3 \\times 10^4\\,\\text{V/m}$ and $B = 0.05\\,\\text{T}$. The speed of charged particles that pass through undeflected is:",
    options: [
      "$1.5 \\times 10^3\\,\\text{m/s}$",
      "$6 \\times 10^4\\,\\text{m/s}$",
      "$1.67 \\times 10^{-6}\\,\\text{m/s}$",
      "$6 \\times 10^5\\,\\text{m/s}$"
    ],
    correctIndex: 3,
    explanation: "For zero net Lorentz force ($qE = qvB$), the undeflected speed is $v = \\frac{E}{B} = \\frac{3 \\times 10^4}{0.05} = 6 \\times 10^5\\,\\text{m/s}$.",
    difficulty: "Easy",
    topic: "Velocity Selector",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-05",
    subject: "physics",
    chapterId: "phy-4",
    question: "A particle of charge $2\\,\\text{C}$ moves with velocity $\\vec{v} = (3\\hat{i} + 4\\hat{j})\\,\\text{m/s}$ in a uniform magnetic field $\\vec{B} = 0.5\\hat{k}\\,\\text{T}$ (electric field is zero). The magnitude of the Lorentz force acting on the charge is:",
    options: [
      "$5.0\\,\\text{N}$",
      "$2.5\\,\\text{N}$",
      "$7.0\\,\\text{N}$",
      "$10.0\\,\\text{N}$"
    ],
    correctIndex: 0,
    explanation: "$\\vec{F} = q(\\vec{v} \\times \\vec{B}) = 2[(3\\hat{i} + 4\\hat{j}) \\times 0.5\\hat{k}] = 2(2\\hat{i} - 1.5\\hat{j}) = (4\\hat{i} - 3\\hat{j})\\,\\text{N}$. Magnitude $|\\vec{F}| = \\sqrt{4^2 + (-3)^2} = 5.0\\,\\text{N}$.",
    difficulty: "Moderate",
    topic: "Lorentz Force Vector",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-06",
    subject: "physics",
    chapterId: "phy-4",
    question: "A charged particle enters a uniform magnetic field with speed $5 \\times 10^5\\,\\text{m/s}$ at an angle of $60^\\circ$ to the field lines, tracing a helical path. If its time period of revolution is $2\\,\\mu\\text{s}$, the pitch of the helix is:",
    options: [
      "$0.5\\,\\text{m}$",
      "$1.0\\,\\text{m}$",
      "$0.866\\,\\text{m}$",
      "$0.25\\,\\text{m}$"
    ],
    correctIndex: 0,
    explanation: "Pitch $p = v_{\\parallel} T = (v\\cos 60^\\circ) T = (5 \\times 10^5)(0.5)(2 \\times 10^{-6}) = 0.5\\,\\text{m}$.",
    difficulty: "Moderate",
    topic: "Helical Motion",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-07",
    subject: "physics",
    chapterId: "phy-4",
    question: "A wire of fixed length carrying a steady current $I$ is first bent into a single-turn circular loop, producing a magnetic field $B_1$ at its centre. If the same wire is rewound into a circular coil of $2$ tightly wound turns carrying the same current $I$, the new magnetic field $B_2$ at the centre is:",
    options: [
      "$2B_1$",
      "$B_1/2$",
      "$4B_1$",
      "$8B_1$"
    ],
    correctIndex: 2,
    explanation: "For $N$ turns formed from the same wire of length $L$, the radius becomes $R_N = \\frac{L}{2\\pi N} = \\frac{R_1}{N}$. Thus $B_N = \\frac{\\mu_0 N I}{2 R_N} = N^2 B_1$. For $N = 2$, $B_2 = 4B_1$.",
    difficulty: "Moderate",
    topic: "Magnetic Field of Circular Coil",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-08",
    subject: "physics",
    chapterId: "phy-4",
    question: "A circular coil of radius $R$ carries a steady current $I$. The magnetic field at a point on the axis of the coil at a distance $x = \\sqrt{3}R$ from its centre is what fraction of the magnetic field $B_0$ at its centre?",
    options: [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2\\sqrt{2}}$",
      "$\\frac{1}{16}$",
      "$\\frac{1}{8}$"
    ],
    correctIndex: 3,
    explanation: "$\\frac{B(x)}{B_0} = \\frac{R^3}{(R^2 + x^2)^{3/2}}$. Substituting $x = \\sqrt{3}R$ gives $\\frac{R^3}{(R^2 + 3R^2)^{3/2}} = \\frac{R^3}{(4R^2)^{3/2}} = \\frac{1}{8}$.",
    difficulty: "Moderate",
    topic: "Biot-Savart Law — Circular Loop",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-09",
    subject: "physics",
    chapterId: "phy-4",
    question: "A wire carrying a current of $4\\,\\text{A}$ is bent into a $90^\\circ$ circular arc of radius $10\\,\\text{cm}$ with straight radial leads pointing away from the centre $O$. The magnitude of the magnetic field at the centre $O$ is:",
    options: [
      "$2\\pi \\times 10^{-6}\\,\\text{T}$",
      "$\\pi \\times 10^{-6}\\,\\text{T}$",
      "$4\\pi \\times 10^{-6}\\,\\text{T}$",
      "$8\\pi \\times 10^{-6}\\,\\text{T}$"
    ],
    correctIndex: 0,
    explanation: "The radial segments produce zero field at $O$. For the arc of angle $\\theta = \\frac{\\pi}{2}$, $B = \\frac{\\mu_0 I \\theta}{4\\pi R} = \\frac{10^{-7} \\times 4}{0.1} \\times \\frac{\\pi}{2} = 2\\pi \\times 10^{-6}\\,\\text{T}$.",
    difficulty: "Moderate",
    topic: "Biot-Savart Law — Circular Arc",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-10",
    subject: "physics",
    chapterId: "phy-4",
    question: "A long straight horizontal wire carries a steady current of $10\\,\\text{A}$. The magnitude of the magnetic field at a perpendicular distance of $5\\,\\text{cm}$ from the wire is:",
    options: [
      "$2 \\times 10^{-5}\\,\\text{T}$",
      "$4\\pi \\times 10^{-5}\\,\\text{T}$",
      "$4 \\times 10^{-5}\\,\\text{T}$",
      "$8 \\times 10^{-5}\\,\\text{T}$"
    ],
    correctIndex: 2,
    explanation: "For a long straight wire, $B = \\frac{\\mu_0 I}{2\\pi r} = \\frac{(2 \\times 10^{-7})(10)}{0.05} = 4 \\times 10^{-5}\\,\\text{T}$.",
    difficulty: "Easy",
    topic: "Biot-Savart / Ampere Law",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-11",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two long parallel straight wires separated by $10\\,\\text{cm}$ carry currents of $5\\,\\text{A}$ and $15\\,\\text{A}$ in the same direction. At what distance from the $5\\,\\text{A}$ wire, between the two wires, is the net magnetic field zero?",
    options: [
      "$5.0\\,\\text{cm}$",
      "$7.5\\,\\text{cm}$",
      "$3.3\\,\\text{cm}$",
      "$2.5\\,\\text{cm}$"
    ],
    correctIndex: 3,
    explanation: "Between parallel currents in the same direction, fields oppose each other. For $B_{\\text{net}} = 0$ at distance $x$ from the $5\\,\\text{A}$ wire: $\\frac{5}{x} = \\frac{15}{10 - x} \\implies 10 - x = 3x \\implies 4x = 10 \\implies x = 2.5\\,\\text{cm}$.",
    difficulty: "Moderate",
    topic: "Superposition of Magnetic Fields",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-12",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two long parallel wires kept $0.5\\,\\text{m}$ apart carry currents of $4\\,\\text{A}$ and $6\\,\\text{A}$ in opposite directions. The magnetic force per unit length between them is:",
    options: [
      "$9.6 \\times 10^{-6}\\,\\text{N/m}$, attractive",
      "$9.6 \\times 10^{-6}\\,\\text{N/m}$, repulsive",
      "$4.8 \\times 10^{-6}\\,\\text{N/m}$, repulsive",
      "$4.8 \\times 10^{-6}\\,\\text{N/m}$, attractive"
    ],
    correctIndex: 1,
    explanation: "Force per unit length $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{2 \\times 10^{-7} \\times 4 \\times 6}{0.5} = 9.6 \\times 10^{-6}\\,\\text{N/m}$. Opposite currents repel each other.",
    difficulty: "Easy",
    topic: "Force Between Parallel Currents",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-13",
    subject: "physics",
    chapterId: "phy-4",
    question: "A long straight solid cylindrical conductor of radius $R$ carries a steady current $I$ uniformly distributed over its cross-section. The ratio of the magnetic field at radial distance $r_1 = R/2$ (inside) to that at $r_2 = 2R$ (outside) is:",
    options: [
      "$1 : 4$",
      "$1 : 2$",
      "$1 : 1$",
      "$2 : 1$"
    ],
    correctIndex: 2,
    explanation: "By Ampere's circuital law, inside ($r < R$), $B_{\\text{in}} = \\frac{\\mu_0 I r}{2\\pi R^2}$, so at $R/2$, $B_1 = \\frac{\\mu_0 I}{4\\pi R}$. Outside ($r > R$), $B_{\\text{out}} = \\frac{\\mu_0 I}{2\\pi r}$, so at $2R$, $B_2 = \\frac{\\mu_0 I}{4\\pi R}$. Hence $B_1 : B_2 = 1 : 1$.",
    difficulty: "Tricky",
    topic: "Ampere's Circuital Law",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-14",
    subject: "physics",
    chapterId: "phy-4",
    question: "A closely wound long solenoid of length $0.5\\,\\text{m}$ has $500$ turns and carries a current of $2\\,\\text{A}$. The magnetic field well inside the solenoid is:",
    options: [
      "$8\\pi \\times 10^{-4}\\,\\text{T}$",
      "$4\\pi \\times 10^{-4}\\,\\text{T}$",
      "$2\\pi \\times 10^{-4}\\,\\text{T}$",
      "$1.6\\pi \\times 10^{-3}\\,\\text{T}$"
    ],
    correctIndex: 0,
    explanation: "Turns per unit length $n = \\frac{500}{0.5} = 1000\\,\\text{m}^{-1}$. Magnetic field $B = \\mu_0 n I = (4\\pi \\times 10^{-7})(1000)(2) = 8\\pi \\times 10^{-4}\\,\\text{T}$.",
    difficulty: "Easy",
    topic: "Solenoid",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-15",
    subject: "physics",
    chapterId: "phy-4",
    question: "A toroid has a non-ferromagnetic core of mean radius $25\\,\\text{cm}$ and $500$ turns carrying a current of $4\\,\\text{A}$. The magnetic field inside the core of the toroid is:",
    options: [
      "$8.0 \\times 10^{-4}\\,\\text{T}$",
      "$1.6 \\times 10^{-3}\\,\\text{T}$",
      "$3.2 \\times 10^{-3}\\,\\text{T}$",
      "$4.0 \\times 10^{-4}\\,\\text{T}$"
    ],
    correctIndex: 1,
    explanation: "For a toroid, $B = \\frac{\\mu_0 N I}{2\\pi r} = \\frac{(2 \\times 10^{-7})(500)(4)}{0.25} = 1.6 \\times 10^{-3}\\,\\text{T}$.",
    difficulty: "Easy",
    topic: "Toroid",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-16",
    subject: "physics",
    chapterId: "phy-4",
    question: "A semicircular wire of radius $R$ carrying a steady current $I$ is placed in a uniform magnetic field $B$ directed perpendicular to the plane of the semicircle. The magnitude of the net magnetic force on the wire is:",
    options: [
      "$\\pi I R B$",
      "$I R B$",
      "$2 I R B$",
      "$0$"
    ],
    correctIndex: 2,
    explanation: "The net magnetic force on any arbitrarily shaped current-carrying wire in a uniform magnetic field depends only on the displacement vector $\\vec{L}_{\\text{eff}}$ between its endpoints: $F = I L_{\\text{eff}} B = I(2R)B = 2IRB$.",
    difficulty: "Moderate",
    topic: "Force on Current-Carrying Conductor",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-17",
    subject: "physics",
    chapterId: "phy-4",
    question: "An electron revolves in a circular orbit of radius $5 \\times 10^{-11}\\,\\text{m}$ with a speed of $2 \\times 10^6\\,\\text{m/s}$. The magnitude of the orbital magnetic dipole moment of the electron is ($e = 1.6 \\times 10^{-19}\\,\\text{C}$):",
    options: [
      "$1.6 \\times 10^{-23}\\,\\text{A}\\cdot\\text{m}^2$",
      "$8.0 \\times 10^{-24}\\,\\text{A}\\cdot\\text{m}^2$",
      "$4.0 \\times 10^{-24}\\,\\text{A}\\cdot\\text{m}^2$",
      "$3.2 \\times 10^{-23}\\,\\text{A}\\cdot\\text{m}^2$"
    ],
    correctIndex: 1,
    explanation: "For a revolving charge, $M = I A = \\left(\\frac{ev}{2\\pi r}\\right)(\\pi r^2) = \\frac{1}{2}evr = \\frac{1}{2}(1.6 \\times 10^{-19})(2 \\times 10^6)(5 \\times 10^{-11}) = 8.0 \\times 10^{-24}\\,\\text{A}\\cdot\\text{m}^2$.",
    difficulty: "Moderate",
    topic: "Magnetic Dipole Moment of Revolving Electron",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-18",
    subject: "physics",
    chapterId: "phy-4",
    question: "A $20$-turn rectangular coil of area $0.04\\,\\text{m}^2$ carrying a current of $2\\,\\text{A}$ is placed in a uniform magnetic field of $0.5\\,\\text{T}$ such that the PLANE of the coil makes an angle of $30^\\circ$ with the magnetic field. The magnitude of the torque acting on the coil is:",
    options: [
      "$0.4\\,\\text{N}\\cdot\\text{m}$",
      "$0.8\\,\\text{N}\\cdot\\text{m}$",
      "$0.2\\,\\text{N}\\cdot\\text{m}$",
      "$0.4\\sqrt{3}\\,\\text{N}\\cdot\\text{m}$"
    ],
    correctIndex: 3,
    explanation: "The angle between the normal to the coil and $\\vec{B}$ is $\\theta = 90^\\circ - 30^\\circ = 60^\\circ$. Therefore, $\\tau = NIAB\\sin 60^\\circ = (20)(2)(0.04)(0.5)\\frac{\\sqrt{3}}{2} = 0.4\\sqrt{3}\\,\\text{N}\\cdot\\text{m}$.",
    difficulty: "Tricky",
    topic: "Torque on Current Loop",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-19",
    subject: "physics",
    chapterId: "phy-4",
    question: "Why are cylindrical pole pieces and a soft-iron core used to produce a radial magnetic field in a moving coil galvanometer?",
    options: [
      "To keep the plane of the coil always parallel to the magnetic field lines, ensuring a linear current scale",
      "To eliminate eddy currents in the coil frame",
      "To decrease the magnetic flux through the coil",
      "To increase the electrical resistance of the coil"
    ],
    correctIndex: 0,
    explanation: "A radial magnetic field ensures that the plane of the coil remains parallel to $\\vec{B}$ ($\\theta = 90^\\circ$ between area vector and $\\vec{B}$) at all deflections, making $\\tau = NIAB$ constant in angle so deflection $\\phi \\propto I$.",
    difficulty: "Easy",
    topic: "Moving Coil Galvanometer",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-20",
    subject: "physics",
    chapterId: "phy-4",
    question: "A galvanometer of coil resistance $99\\,\\Omega$ gives full-scale deflection for a current of $1\\,\\text{mA}$. To convert it into an ammeter of range $0\\text{–}100\\,\\text{mA}$, the shunt resistance required is:",
    options: [
      "$1.0\\,\\Omega$ in series",
      "$0.99\\,\\Omega$ in parallel",
      "$1.0\\,\\Omega$ in parallel",
      "$9.9\\,\\Omega$ in parallel"
    ],
    correctIndex: 2,
    explanation: "Shunt $S = \\frac{I_g G}{I - I_g} = \\frac{1 \\times 99}{100 - 1} = \\frac{99}{99} = 1.0\\,\\Omega$, connected in parallel with the galvanometer.",
    difficulty: "Easy",
    topic: "Galvanometer to Ammeter",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-21",
    subject: "physics",
    chapterId: "phy-4",
    question: "A galvanometer of resistance $50\\,\\Omega$ requires a current of $2\\,\\text{mA}$ for full-scale deflection. To convert it into a voltmeter of range $0\\text{–}10\\,\\text{V}$, the series resistance to be connected is:",
    options: [
      "$5000\\,\\Omega$",
      "$4950\\,\\Omega$",
      "$5050\\,\\Omega$",
      "$4500\\,\\Omega$"
    ],
    correctIndex: 1,
    explanation: "Series multiplier resistance $R_s = \\frac{V}{I_g} - G = \\frac{10}{2 \\times 10^{-3}} - 50 = 5000 - 50 = 4950\\,\\Omega$.",
    difficulty: "Easy",
    topic: "Galvanometer to Voltmeter",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-22",
    subject: "physics",
    chapterId: "phy-4",
    question: "The number of turns in the coil of a moving coil galvanometer is increased by $50\\%$, which simultaneously increases the total resistance of the coil by $50\\%$ (magnetic field, area, and torsional constant remain unchanged). How do its current sensitivity ($S_I$) and voltage sensitivity ($S_V$) change?",
    options: [
      "Both $S_I$ and $S_V$ increase by $50\\%$",
      "$S_I$ remains unchanged, while $S_V$ increases by $50\\%$",
      "$S_I$ increases by $50\\%$, while $S_V$ decreases by $50\\%$",
      "$S_I$ increases by $50\\%$, while $S_V$ remains unchanged"
    ],
    correctIndex: 3,
    explanation: "Current sensitivity $S_I = \\frac{NBA}{k}$ increases by $50\\%$ since $N' = 1.5N$. Voltage sensitivity $S_V = \\frac{S_I}{R} = \\frac{1.5 S_I}{1.5 R}$ remains unchanged.",
    difficulty: "Tricky",
    topic: "Galvanometer Sensitivity",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-04-23",
    subject: "physics",
    chapterId: "phy-4",
    question: "An ammeter of resistance $0.8\\,\\Omega$ can measure currents up to $1\\,\\text{A}$. What shunt resistance must be connected across it to extend its range to $5\\,\\text{A}$?",
    options: [
      "$0.20\\,\\Omega$",
      "$0.16\\,\\Omega$",
      "$0.40\\,\\Omega$",
      "$0.10\\,\\Omega$"
    ],
    correctIndex: 0,
    explanation: "Using $S = \\frac{I_g R_A}{I - I_g} = \\frac{1 \\times 0.8}{5 - 1} = \\frac{0.8}{4} = 0.20\\,\\Omega$.",
    difficulty: "Moderate",
    topic: "Ammeter Range Extension",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-24",
    subject: "physics",
    chapterId: "phy-4",
    question: "A steady current $I$ flows through a square loop of side $a$. The magnitude of the magnetic field at the geometric centre of the square loop is:",
    options: [
      "$\\frac{\\sqrt{2}\\mu_0 I}{\\pi a}$",
      "$\\frac{4\\mu_0 I}{\\pi a}$",
      "$\\frac{2\\sqrt{2}\\mu_0 I}{\\pi a}$",
      "$\\frac{2\\mu_0 I}{\\pi a}$"
    ],
    correctIndex: 2,
    explanation: "Each side is at perpendicular distance $d = a/2$ from the centre and subtends $45^\\circ$ on either side of the perpendicular. Field from one side is $\\frac{\\mu_0 I}{4\\pi(a/2)}(\\sin 45^\\circ + \\sin 45^\\circ) = \\frac{\\mu_0 I}{\\sqrt{2}\\pi a}$. For $4$ sides, $B = 4 \\times \\frac{\\mu_0 I}{\\sqrt{2}\\pi a} = \\frac{2\\sqrt{2}\\mu_0 I}{\\pi a}$.",
    difficulty: "Tricky",
    topic: "Biot-Savart Law — Square Loop",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-04-25",
    subject: "physics",
    chapterId: "phy-4",
    question: "Two identical circular coils of radius $R$ are placed concentrically with their planes perpendicular to each other. If they carry currents $3\\,\\text{A}$ and $4\\,\\text{A}$ respectively, the magnitude of the resultant magnetic field at their common centre is:",
    options: [
      "$\\frac{7\\mu_0}{2R}$",
      "$\\frac{\\mu_0}{2R}$",
      "$\\frac{5\\mu_0}{R}$",
      "$\\frac{5\\mu_0}{2R}$"
    ],
    correctIndex: 3,
    explanation: "The fields $B_1 = \\frac{\\mu_0 (3)}{2R}$ and $B_2 = \\frac{\\mu_0 (4)}{2R}$ are mutually perpendicular. Thus $B_{\\text{net}} = \\sqrt{B_1^2 + B_2^2} = \\frac{\\mu_0}{2R}\\sqrt{3^2 + 4^2} = \\frac{5\\mu_0}{2R}$.",
    difficulty: "Moderate",
    topic: "Resultant Magnetic Field",
    source: "Self-Made GUJCET 2027 Daily"
  },

  // =========================================================================
  // Chapter 5: Magnetism and Matter (phy-5) - 25 Questions
  // =========================================================================
  {
    id: "D1-PHY-05-01",
    subject: "physics",
    chapterId: "phy-5",
    question: "A bar magnet has a pole strength of $4\\,\\text{A}\\cdot\\text{m}$ and a magnetic length of $10\\,\\text{cm}$. The magnitude of its magnetic dipole moment is:",
    options: [
      "$0.4\\,\\text{A}\\cdot\\text{m}^2$",
      "$40\\,\\text{A}\\cdot\\text{m}^2$",
      "$0.04\\,\\text{A}\\cdot\\text{m}^2$",
      "$4.0\\,\\text{A}\\cdot\\text{m}^2$"
    ],
    correctIndex: 0,
    explanation: "Magnetic dipole moment $m = q_m (2l) = 4 \\times 0.10 = 0.4\\,\\text{A}\\cdot\\text{m}^2$.",
    difficulty: "Easy",
    topic: "Magnetic Dipole Moment",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-02",
    subject: "physics",
    chapterId: "phy-5",
    question: "A uniform bar magnet of magnetic dipole moment $M$ is cut into two equal halves along its length and each half is again cut into two equal halves perpendicular to its length (yielding $4$ identical smaller magnets). The magnetic dipole moment of each small piece is:",
    options: [
      "$M$",
      "$\\frac{M}{2}$",
      "$\\frac{M}{4}$",
      "$\\frac{M}{8}$"
    ],
    correctIndex: 2,
    explanation: "Cutting lengthwise halves the pole strength ($q_m/2$), and cutting transversely halves the magnetic length ($l$). Hence, the new magnetic moment of each piece is $m' = \\left(\\frac{q_m}{2}\\right)l = \\frac{M}{4}$.",
    difficulty: "Moderate",
    topic: "Cutting a Bar Magnet",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-03",
    subject: "physics",
    chapterId: "phy-5",
    question: "A thin magnetized steel wire of length $L$ and magnetic dipole moment $M$ is bent into the shape of a semicircular arc. Its new magnetic dipole moment is:",
    options: [
      "$\\frac{M}{\\pi}$",
      "$\\frac{M}{2}$",
      "$\\pi M$",
      "$\\frac{2M}{\\pi}$"
    ],
    correctIndex: 3,
    explanation: "For a semicircle of arc length $L = \\pi R$, the radius is $R = \\frac{L}{\\pi}$ and the straight separation between the poles is $2R = \\frac{2L}{\\pi}$. Thus $M' = q_m(2R) = q_m\\left(\\frac{2L}{\\pi}\\right) = \\frac{2M}{\\pi}$.",
    difficulty: "Moderate",
    topic: "Magnetic Dipole Moment Geometry",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-04",
    subject: "physics",
    chapterId: "phy-5",
    question: "Two identical bar magnets, each of magnetic dipole moment $M$, are placed perpendicular to each other with the north pole of one touching the south pole of the other. The magnitude of the resultant magnetic dipole moment of the system is:",
    options: [
      "$2M$",
      "$\\sqrt{2}M$",
      "$M$",
      "$0$"
    ],
    correctIndex: 1,
    explanation: "Since the two dipole moment vectors $\\vec{M}_1$ and $\\vec{M}_2$ are perpendicular ($90^\\circ$ apart), the resultant moment is $M_{\\text{net}} = \\sqrt{M^2 + M^2} = \\sqrt{2}M$.",
    difficulty: "Easy",
    topic: "Combination of Bar Magnets",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-05",
    subject: "physics",
    chapterId: "phy-5",
    question: "At the same large distance $r$ from the centre of a short bar magnet, the ratio of the magnitude of the magnetic field on its axial line ($B_{\\text{ax}}$) to that on its equatorial line ($B_{\\text{eq}}$) is:",
    options: [
      "$2 : 1$",
      "$1 : 2$",
      "$4 : 1$",
      "$1 : 1$"
    ],
    correctIndex: 0,
    explanation: "For a short bar magnet, $B_{\\text{ax}} = \\frac{\\mu_0}{4\\pi}\\frac{2m}{r^3}$ and $B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi}\\frac{m}{r^3}$, so $B_{\\text{ax}} : B_{\\text{eq}} = 2 : 1$.",
    difficulty: "Easy",
    topic: "Axial & Equatorial Magnetic Field",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-06",
    subject: "physics",
    chapterId: "phy-5",
    question: "A short bar magnet has a magnetic moment of $0.48\\,\\text{J/T}$. The magnitude of the magnetic field produced by the magnet at a distance of $10\\,\\text{cm}$ from its centre on the equatorial line is:",
    options: [
      "$0.96 \\times 10^{-4}\\,\\text{T}$",
      "$2.4 \\times 10^{-5}\\,\\text{T}$",
      "$4.8 \\times 10^{-5}\\,\\text{T}$",
      "$9.6 \\times 10^{-5}\\,\\text{T}$"
    ],
    correctIndex: 2,
    explanation: "$B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi}\\frac{m}{r^3} = \\frac{10^{-7} \\times 0.48}{(0.1)^3} = 4.8 \\times 10^{-5}\\,\\text{T}$.",
    difficulty: "Moderate",
    topic: "Equatorial Field of Bar Magnet",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-07",
    subject: "physics",
    chapterId: "phy-5",
    question: "A bar magnet of magnetic moment $2.0\\,\\text{A}\\cdot\\text{m}^2$ is placed at an angle of $30^\\circ$ with a uniform magnetic field of $0.25\\,\\text{T}$. The magnitude of the torque experienced by the magnet is:",
    options: [
      "$0.50\\,\\text{N}\\cdot\\text{m}$",
      "$0.25\\sqrt{3}\\,\\text{N}\\cdot\\text{m}$",
      "$0.125\\,\\text{N}\\cdot\\text{m}$",
      "$0.25\\,\\text{N}\\cdot\\text{m}$"
    ],
    correctIndex: 3,
    explanation: "$\\tau = mB\\sin\\theta = (2.0)(0.25)\\sin 30^\\circ = 0.50 \\times 0.5 = 0.25\\,\\text{N}\\cdot\\text{m}$.",
    difficulty: "Easy",
    topic: "Torque on Bar Magnet",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-08",
    subject: "physics",
    chapterId: "phy-5",
    question: "A magnetic needle of magnetic moment $1.5\\,\\text{A}\\cdot\\text{m}^2$ lies aligned parallel to a uniform magnetic field of $0.4\\,\\text{T}$. The work required to turn the needle through an angle of $60^\\circ$ from this equilibrium position is:",
    options: [
      "$0.60\\,\\text{J}$",
      "$0.30\\,\\text{J}$",
      "$0.30\\sqrt{3}\\,\\text{J}$",
      "$0.15\\,\\text{J}$"
    ],
    correctIndex: 1,
    explanation: "Work done $W = mB(\\cos 0^\\circ - \\cos 60^\\circ) = (1.5)(0.4)(1 - 0.5) = 0.60 \\times 0.5 = 0.30\\,\\text{J}$.",
    difficulty: "Moderate",
    topic: "Potential Energy of Magnetic Dipole",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-09",
    subject: "physics",
    chapterId: "phy-5",
    question: "A closely wound solenoid of $800$ turns and cross-sectional area $2.5 \\times 10^{-4}\\,\\text{m}^2$ carries a current of $3.0\\,\\text{A}$. The magnitude of the magnetic moment associated with the solenoid is:",
    options: [
      "$0.60\\,\\text{A}\\cdot\\text{m}^2$",
      "$0.20\\,\\text{A}\\cdot\\text{m}^2$",
      "$1.20\\,\\text{A}\\cdot\\text{m}^2$",
      "$0.40\\,\\text{A}\\cdot\\text{m}^2$"
    ],
    correctIndex: 0,
    explanation: "A current-carrying solenoid behaves as a bar magnet with magnetic moment $m = NIA = (800)(3.0)(2.5 \\times 10^{-4}) = 0.60\\,\\text{A}\\cdot\\text{m}^2$.",
    difficulty: "Easy",
    topic: "Solenoid as Bar Magnet",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-10",
    subject: "physics",
    chapterId: "phy-5",
    question: "Gauss's law for magnetism, $\\oint \\vec{B} \\cdot d\\vec{A} = 0$, implies that:",
    options: [
      "The magnetic field inside any closed surface is always zero.",
      "Magnetic field lines can originate from a north pole and terminate on a south pole.",
      "Isolated magnetic monopoles do not exist and magnetic field lines always form closed loops.",
      "Electric currents cannot produce magnetic fields."
    ],
    correctIndex: 2,
    explanation: "Zero net magnetic flux through any arbitrary closed Gaussian surface proves that magnetic charges (monopoles) do not exist in isolation and magnetic field lines are continuous closed loops.",
    difficulty: "Easy",
    topic: "Gauss's Law in Magnetism",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-11",
    subject: "physics",
    chapterId: "phy-5",
    question: "The SI unit of both magnetization ($M$) and magnetic intensity ($H$) is:",
    options: [
      "$\\text{T}$",
      "$\\text{Wb}\\cdot\\text{m}^{-2}$",
      "$\\text{J}\\cdot\\text{T}^{-1}$",
      "$\\text{A}\\cdot\\text{m}^{-1}$"
    ],
    correctIndex: 3,
    explanation: "Magnetization $M = \\frac{m_{\\text{net}}}{V}$ has unit $\\frac{\\text{A}\\cdot\\text{m}^2}{\\text{m}^3} = \\text{A}\\cdot\\text{m}^{-1}$, and magnetic intensity $H = nI$ also has unit $\\text{A}\\cdot\\text{m}^{-1}$.",
    difficulty: "Easy",
    topic: "Magnetization & Magnetic Intensity",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-12",
    subject: "physics",
    chapterId: "phy-5",
    question: "If the relative magnetic permeability of a ferromagnetic core material is $\\mu_r = 400$, its magnetic susceptibility $\\chi$ is:",
    options: [
      "$401$",
      "$399$",
      "$400$",
      "$398$"
    ],
    correctIndex: 1,
    explanation: "Since $\\mu_r = 1 + \\chi$, we have $\\chi = \\mu_r - 1 = 400 - 1 = 399$.",
    difficulty: "Easy",
    topic: "Susceptibility & Permeability",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-13",
    subject: "physics",
    chapterId: "phy-5",
    question: "A Rowland ring (toroid) of mean circumference has $1000$ turns per metre wound on a core of relative permeability $400$. If the windings carry a current of $2\\,\\text{A}$, the magnetic intensity $H$ and magnetic field $B$ inside the core are respectively:",
    options: [
      "$2000\\,\\text{A/m},\\; 0.32\\pi\\,\\text{T}$",
      "$1000\\,\\text{A/m},\\; 0.16\\pi\\,\\text{T}$",
      "$2000\\,\\text{A/m},\\; 0.64\\pi\\,\\text{T}$",
      "$4000\\,\\text{A/m},\\; 0.32\\pi\\,\\text{T}$"
    ],
    correctIndex: 0,
    explanation: "Magnetic intensity $H = nI = 1000 \\times 2 = 2000\\,\\text{A/m}$. Magnetic field $B = \\mu_0 \\mu_r H = (4\\pi \\times 10^{-7})(400)(2000) = 0.32\\pi\\,\\text{T}$.",
    difficulty: "Moderate",
    topic: "Magnetic Field in Material",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-14",
    subject: "physics",
    chapterId: "phy-5",
    question: "A magnetic material has magnetic susceptibility $\\chi$ that is small and negative ($-1 < \\chi < 0$). The material is:",
    options: [
      "Paramagnetic",
      "Ferromagnetic",
      "Diamagnetic",
      "Ferrimagnetic"
    ],
    correctIndex: 2,
    explanation: "Diamagnetic materials have small, negative magnetic susceptibility ($-1 \\le \\chi < 0$), causing them to be weakly repelled by a magnet.",
    difficulty: "Easy",
    topic: "Classification of Magnetic Materials",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-15",
    subject: "physics",
    chapterId: "phy-5",
    question: "Which of the following groups consists ONLY of diamagnetic substances?",
    options: [
      "Aluminium, Sodium, Oxygen",
      "Iron, Nickel, Cobalt",
      "Bismuth, Aluminium, Copper",
      "Bismuth, Copper, Water"
    ],
    correctIndex: 3,
    explanation: "Bismuth, copper, and water are all diamagnetic. Aluminium, sodium, and oxygen are paramagnetic, while iron, nickel, and cobalt are ferromagnetic.",
    difficulty: "Moderate",
    topic: "Diamagnetic Substances",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-16",
    subject: "physics",
    chapterId: "phy-5",
    question: "A superconductor cooled below its critical temperature exhibits the Meissner effect (perfect diamagnetism). Its magnetic susceptibility $\\chi$ and relative permeability $\\mu_r$ are respectively:",
    options: [
      "$\\chi = +1,\\; \\mu_r = 2$",
      "$\\chi = -1,\\; \\mu_r = 0$",
      "$\\chi = 0,\\; \\mu_r = 1$",
      "$\\chi = -1,\\; \\mu_r = 1$"
    ],
    correctIndex: 1,
    explanation: "In a superconductor, the magnetic field inside is zero ($B = 0$), so $\\mu_r = 0$. From $\\mu_r = 1 + \\chi$, we obtain $\\chi = -1$.",
    difficulty: "Tricky",
    topic: "Superconductors & Meissner Effect",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-17",
    subject: "physics",
    chapterId: "phy-5",
    question: "A paramagnetic salt sample shows a magnetization of $8\\,\\text{A/m}$ when placed in an external magnetic field of $0.6\\,\\text{T}$ at a temperature of $4\\,\\text{K}$. When the same sample is placed in an external field of $0.2\\,\\text{T}$ at $16\\,\\text{K}$, its magnetization becomes:",
    options: [
      "$\\frac{2}{3}\\,\\text{A/m}$",
      "$\\frac{3}{2}\\,\\text{A/m}$",
      "$2\\,\\text{A/m}$",
      "$\\frac{1}{3}\\,\\text{A/m}$"
    ],
    correctIndex: 0,
    explanation: "By Curie's law, $M = C\\frac{B}{T}$. Thus $\\frac{M_2}{M_1} = \\left(\\frac{B_2}{B_1}\\right)\\left(\\frac{T_1}{T_2}\\right) = \\left(\\frac{0.2}{0.6}\\right)\\left(\\frac{4}{16}\\right) = \\frac{1}{3} \\times \\frac{1}{4} = \\frac{1}{12}$. Therefore, $M_2 = \\frac{8}{12} = \\frac{2}{3}\\,\\text{A/m}$.",
    difficulty: "Tricky",
    topic: "Curie's Law",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-18",
    subject: "physics",
    chapterId: "phy-5",
    question: "When a small diamagnetic specimen is placed in a non-uniform magnetic field, it experiences a force tending to move it:",
    options: [
      "From weaker to stronger magnetic field regions",
      "Perpendicular to the magnetic field gradient",
      "From stronger to weaker magnetic field regions",
      "Along the field lines only if it is heated"
    ],
    correctIndex: 2,
    explanation: "Diamagnetic materials have negative susceptibility and are weakly repelled by magnetic fields, so they tend to move from stronger to weaker magnetic field regions.",
    difficulty: "Easy",
    topic: "Behaviour in Non-Uniform Field",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-19",
    subject: "physics",
    chapterId: "phy-5",
    question: "Which of the following statements correctly describes the temperature dependence of magnetic susceptibility $\\chi$?",
    options: [
      "For diamagnetic materials, $\\chi$ is inversely proportional to absolute temperature $T$.",
      "For paramagnetic materials, $\\chi$ is independent of temperature.",
      "For ferromagnetic materials above the Curie temperature $T_c$, the material remains strongly ferromagnetic.",
      "For diamagnetic materials, $\\chi$ is essentially independent of temperature."
    ],
    correctIndex: 3,
    explanation: "Diamagnetism arises from induced orbital currents and is independent of temperature. Paramagnetic $\\chi \\propto 1/T$ (Curie's law), and above $T_c$, a ferromagnet transitions to a paramagnet.",
    difficulty: "Moderate",
    topic: "Temperature Dependence of Susceptibility",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-20",
    subject: "physics",
    chapterId: "phy-5",
    question: "The magnetic susceptibility of magnesium (a paramagnetic metal) at $300\\,\\text{K}$ is $1.2 \\times 10^{-5}$. At what temperature will its magnetic susceptibility be $1.8 \\times 10^{-5}$?",
    options: [
      "$450\\,\\text{K}$",
      "$200\\,\\text{K}$",
      "$150\\,\\text{K}$",
      "$250\\,\\text{K}$"
    ],
    correctIndex: 1,
    explanation: "According to Curie's law, $\\chi T = \\text{constant}$. Thus $T_2 = T_1 \\frac{\\chi_1}{\\chi_2} = 300 \\times \\frac{1.2 \\times 10^{-5}}{1.8 \\times 10^{-5}} = 200\\,\\text{K}$.",
    difficulty: "Moderate",
    topic: "Curie's Law",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-21",
    subject: "physics",
    chapterId: "phy-5",
    question: "A compass needle of magnetic moment $0.1\\,\\text{A}\\cdot\\text{m}^2$ and moment of inertia $1.0 \\times 10^{-6}\\,\\text{kg}\\cdot\\text{m}^2$ is free to oscillate in a horizontal plane in a uniform horizontal magnetic field of $4 \\times 10^{-5}\\,\\text{T}$. The time period of its small angular oscillations is:",
    options: [
      "$\\pi\\,\\text{s}$",
      "$2\\pi\\,\\text{s}$",
      "$\\frac{\\pi}{2}\\,\\text{s}$",
      "$4\\pi\\,\\text{s}$"
    ],
    correctIndex: 0,
    explanation: "Time period $T = 2\\pi\\sqrt{\\frac{I}{mB}} = 2\\pi\\sqrt{\\frac{1.0 \\times 10^{-6}}{(0.1)(4 \\times 10^{-5})}} = 2\\pi\\sqrt{\\frac{1}{4}} = \\pi\\,\\text{s}$.",
    difficulty: "Tricky",
    topic: "Oscillations of Magnetic Needle",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-22",
    subject: "physics",
    chapterId: "phy-5",
    question: "Soft iron is preferred over steel for making the cores of electromagnets because soft iron possesses:",
    options: [
      "Low permeability and high retentivity",
      "High coercivity and high hysteresis loss",
      "High permeability and low retentivity",
      "Negative magnetic susceptibility"
    ],
    correctIndex: 2,
    explanation: "An electromagnet core must magnetize strongly when current flows (high permeability) and demagnetize rapidly when current is switched off (low retentivity and low coercivity).",
    difficulty: "Moderate",
    topic: "Ferromagnetic Materials — Applications",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-PHY-05-23",
    subject: "physics",
    chapterId: "phy-5",
    question: "The magnetic field on the axial line of a short bar magnet at a distance $r$ from its centre is $B$. If the observation point is moved along the axial line to a distance $2r$, the magnetic field becomes:",
    options: [
      "$\\frac{B}{2}$",
      "$\\frac{B}{4}$",
      "$\\frac{B}{16}$",
      "$\\frac{B}{8}$"
    ],
    correctIndex: 3,
    explanation: "For a short magnetic dipole, $B_{\\text{ax}} \\propto \\frac{1}{r^3}$. Doubling $r$ reduces the field by a factor of $2^3 = 8$, giving $\\frac{B}{8}$.",
    difficulty: "Easy",
    topic: "Bar Magnet Field",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-24",
    subject: "physics",
    chapterId: "phy-5",
    question: "A magnetic domain in a ferromagnetic iron sample is a cube of side $1\\,\\mu\\text{m}$. If iron contains $8 \\times 10^{28}\\,\\text{atoms/m}^3$ and each atom has a dipole moment of $9 \\times 10^{-24}\\,\\text{A}\\cdot\\text{m}^2$, the maximum possible magnetic moment of the domain (when all atomic dipoles align) is:",
    options: [
      "$7.2 \\times 10^{-12}\\,\\text{A}\\cdot\\text{m}^2$",
      "$7.2 \\times 10^{-13}\\,\\text{A}\\cdot\\text{m}^2$",
      "$8.0 \\times 10^{-13}\\,\\text{A}\\cdot\\text{m}^2$",
      "$9.0 \\times 10^{-14}\\,\\text{A}\\cdot\\text{m}^2$"
    ],
    correctIndex: 1,
    explanation: "Volume $V = (10^{-6}\\,\\text{m})^3 = 10^{-18}\\,\\text{m}^3$. Number of atoms $N = (8 \\times 10^{28})(10^{-18}) = 8 \\times 10^{10}$. Maximum dipole moment $M_{\\max} = N m_{\\text{atom}} = (8 \\times 10^{10})(9 \\times 10^{-24}) = 7.2 \\times 10^{-13}\\,\\text{A}\\cdot\\text{m}^2$.",
    difficulty: "Tricky",
    topic: "Ferromagnetic Domains",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-PHY-05-25",
    subject: "physics",
    chapterId: "phy-5",
    question: "A substance has a magnetic susceptibility $\\chi = -2.6 \\times 10^{-5}$. What is the nature of the substance and its relative permeability $\\mu_r$?",
    options: [
      "Diamagnetic, $\\mu_r = 0.999974$",
      "Paramagnetic, $\\mu_r = 1.000026$",
      "Diamagnetic, $\\mu_r = 1.000026$",
      "Ferromagnetic, $\\mu_r = 0.999974$"
    ],
    correctIndex: 0,
    explanation: "Negative susceptibility implies a diamagnetic material. Its relative permeability is $\\mu_r = 1 + \\chi = 1 - 2.6 \\times 10^{-5} = 0.999974$.",
    difficulty: "Moderate",
    topic: "Susceptibility & Relative Permeability",
    source: "Self-Made GUJCET 2027 Daily"
  }
];
