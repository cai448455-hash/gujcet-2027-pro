import { Question } from '../../types/exam';

export const PHYSICS_PART2: Question[] = [
  // =========================================================================
  // Chapter 8: Electromagnetic Waves (phy-8)
  // =========================================================================
  {
    id: "PHY-08-01",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A parallel plate capacitor with circular plates is being charged by a time-varying current. The displacement current $I_d$ between the plates is related to the instantaneous conduction current $I_c$ in the connecting wires as:",
    options: ["$I_d = I_c$", "$I_d > I_c$", "$I_d < I_c$", "$I_d = 0$"],
    correctIndex: 0,
    explanation:
      "By Ampere-Maxwell law and charge conservation, the rate of change of electric flux $\\varepsilon_0 \\frac{d\\Phi_E}{dt}$ between the plates equals the conduction current entering the plate, so $I_d = I_c$.",
    difficulty: "Easy",
    topic: "Displacement Current",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-02",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "The speed $c$ of electromagnetic waves in vacuum in terms of permeability $\\mu_0$ and permittivity $\\varepsilon_0$ of free space is:",
    options: [
      "$\\sqrt{\\mu_0 \\varepsilon_0}$",
      "$\\frac{\\mu_0}{\\varepsilon_0}$",
      "$\\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$",
      "$\\frac{1}{\\mu_0 \\varepsilon_0}$",
    ],
    correctIndex: 2,
    explanation:
      "From Maxwell's wave equations in vacuum, electromagnetic waves propagate with speed $c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3 \\times 10^8\\text{ m/s}$.",
    difficulty: "Easy",
    topic: "Speed of EM Waves",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-03",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "In a plane electromagnetic wave propagating along the $+z$-axis, if the electric field vector $\\vec{E}$ at a given instant points along the $+x$-axis, then the magnetic field vector $\\vec{B}$ at that instant points along:",
    options: ["$-x$-axis", "$+y$-axis", "$-y$-axis", "$+z$-axis"],
    correctIndex: 1,
    explanation:
      "The direction of propagation of an EM wave is along $\\vec{E} \\times \\vec{B}$. Since $\\hat{i} \\times \\hat{j} = \\hat{k}$, for propagation along $+z$ with $\\vec{E}$ along $+x$, $\\vec{B}$ must point along the $+y$-axis.",
    difficulty: "Easy",
    topic: "Transverse Nature of EM Waves",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-04",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "Which of the following electromagnetic radiations has the shortest wavelength?",
    options: ["Microwaves", "Ultraviolet rays", "X-rays", "Gamma rays"],
    correctIndex: 3,
    explanation:
      "In the electromagnetic spectrum, wavelength decreases in the order: Radio $>$ Microwave $>$ Infrared $>$ Visible $>$ Ultraviolet $>$ X-rays $>$ Gamma rays. Thus gamma rays have the shortest wavelength.",
    difficulty: "Easy",
    topic: "EM Spectrum Order",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-05",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "Which electromagnetic waves are primarily used in radar systems for aircraft navigation?",
    options: [
      "Microwaves",
      "Infrared waves",
      "Ultraviolet waves",
      "Gamma rays",
    ],
    correctIndex: 0,
    explanation:
      "Microwaves have short wavelengths suitable for narrow beams and can penetrate clouds and fog, making them ideal for radar systems in aircraft navigation.",
    difficulty: "Easy",
    topic: "EM Spectrum Applications",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-06",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "In a plane electromagnetic wave travelling in free space, the electric field oscillates sinusoidally with an amplitude of $48\\text{ V/m}$. What is the amplitude of the oscillating magnetic field? ($c = 3 \\times 10^8\\text{ m/s}$)",
    options: [
      "$1.6 \\times 10^{-8}\\text{ T}$",
      "$1.6 \\times 10^{-7}\\text{ T}$",
      "$1.44 \\times 10^{-6}\\text{ T}$",
      "$6.25 \\times 10^{-7}\\text{ T}$",
    ],
    correctIndex: 1,
    explanation:
      "In vacuum, $B_0 = \\frac{E_0}{c} = \\frac{48}{3 \\times 10^8} = 1.6 \\times 10^{-7}\\text{ T}$.",
    difficulty: "Moderate",
    topic: "E/B Ratio",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-07",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "The electric flux through the region between the plates of a parallel plate capacitor changes at a constant rate of $5 \\times 10^{10}\\text{ V}\\cdot\\text{m/s}$. What is the displacement current? ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$)",
    options: ["$4.42\\text{ A}$", "$0.044\\text{ A}$", "$0.44\\text{ A}$", "$2.21\\text{ A}$"],
    correctIndex: 2,
    explanation:
      "Displacement current $I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = (8.85 \\times 10^{-12})(5 \\times 10^{10}) = 0.4425\\text{ A} \\approx 0.44\\text{ A}$.",
    difficulty: "Moderate",
    topic: "Displacement Current",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-08",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "The electric field of a plane electromagnetic wave in vacuum is given by $E_z = 60\\cos(2.0x + 6.0 \\times 10^8 t)\\text{ N/C}$, where $x$ is in metres and $t$ is in seconds. The wavelength and direction of propagation of the wave are:",
    options: [
      "$2\\pi\\text{ m}$, along $+x$-axis",
      "$\\pi\\text{ m}$, along $+x$-axis",
      "$2\\pi\\text{ m}$, along $-x$-axis",
      "$\\pi\\text{ m}$, along $-x$-axis",
    ],
    correctIndex: 3,
    explanation:
      "Comparing with $E_z = E_0\\cos(kx + \\omega t)$, the positive sign between $kx$ and $\\omega t$ indicates propagation along the $-x$-axis. Here $k = 2.0\\text{ m}^{-1}$, so $\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi}{2.0} = \\pi\\text{ m}$.",
    difficulty: "Moderate",
    topic: "Wave Equation Parameters",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-09",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "In a plane electromagnetic wave propagating in vacuum, if $u_E$ is the average electric energy density and $u_B$ is the average magnetic energy density, then:",
    options: [
      "$u_E = u_B$",
      "$u_E = 2u_B$",
      "$u_E = c u_B$",
      "$u_E = \\frac{u_B}{c}$",
    ],
    correctIndex: 0,
    explanation:
      "Using $B_0 = E_0/c$ and $c^2 = 1/(\\mu_0\\varepsilon_0)$, we get $u_B = \\frac{B_0^2}{4\\mu_0} = \\frac{E_0^2}{4\\mu_0 c^2} = \\frac{1}{4}\\varepsilon_0 E_0^2 = u_E$. Energy is shared equally between the electric and magnetic fields.",
    difficulty: "Moderate",
    topic: "Energy Density",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-10",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A point source of electromagnetic radiation has an average power output of $1500\\text{ W}$. What is the peak electric field at a distance of $3.0\\text{ m}$ from the source? ($\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$, $c = 3 \\times 10^8\\text{ m/s}$)",
    options: ["$50\\text{ V/m}$", "$100\\text{ V/m}$", "$150\\text{ V/m}$", "$200\\text{ V/m}$"],
    correctIndex: 1,
    explanation:
      "Intensity $I = \\frac{P}{4\\pi r^2} = \\frac{1}{2}\\varepsilon_0 c E_0^2$. Thus $E_0 = \\sqrt{\\frac{2P}{4\\pi\\varepsilon_0 c r^2}} = \\sqrt{\\frac{2 \\times 1500 \\times 9 \\times 10^9}{3 \\times 10^8 \\times 3^2}} = \\sqrt{10000} = 100\\text{ V/m}$.",
    difficulty: "Moderate",
    topic: "Intensity and Amplitude",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-11",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "Electromagnetic radiation carrying total energy $U$ is incident normally on a completely absorbing surface. The momentum transferred to the surface is:",
    options: ["$0$", "$\\frac{2U}{c}$", "$\\frac{U}{c}$", "$\\frac{U}{2c}$"],
    correctIndex: 2,
    explanation:
      "An electromagnetic wave of energy $U$ carries momentum $p = \\frac{U}{c}$. For complete absorption, the final momentum of the wave is zero, so the momentum delivered to the surface is $\\Delta p = \\frac{U}{c}$.",
    difficulty: "Moderate",
    topic: "Radiation Momentum",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-12",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "An electromagnetic wave enters a non-magnetic dielectric medium ($\\mu_r = 1$) of relative permittivity $\\varepsilon_r = 4$. The speed of the wave in this medium is:",
    options: [
      "$3 \\times 10^8\\text{ m/s}$",
      "$6 \\times 10^8\\text{ m/s}$",
      "$0.75 \\times 10^8\\text{ m/s}$",
      "$1.5 \\times 10^8\\text{ m/s}$",
    ],
    correctIndex: 3,
    explanation:
      "The refractive index is $n = \\sqrt{\\mu_r \\varepsilon_r} = \\sqrt{1 \\times 4} = 2$. Hence speed in the medium is $v = \\frac{c}{n} = \\frac{3 \\times 10^8}{2} = 1.5 \\times 10^8\\text{ m/s}$.",
    difficulty: "Moderate",
    topic: "EM Wave in Medium",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-13",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A parallel plate capacitor has circular plates of radius $R$ and is charged by a steady conduction current $I$. What is the magnitude of the induced magnetic field inside the capacitor at a radial distance $r = \\frac{R}{2}$ from its central axis?",
    options: [
      "$\\frac{\\mu_0 I}{4\\pi R}$",
      "$\\frac{\\mu_0 I}{2\\pi R}$",
      "$\\frac{\\mu_0 I}{8\\pi R}$",
      "$0$",
    ],
    correctIndex: 0,
    explanation:
      "The displacement current enclosed within radius $r$ is $I_{d,\\text{enc}} = I\\frac{r^2}{R^2}$. By Ampere-Maxwell law, $B(2\\pi r) = \\mu_0 I\\frac{r^2}{R^2} \\implies B = \\frac{\\mu_0 I r}{2\\pi R^2}$. Substituting $r = \\frac{R}{2}$ gives $B = \\frac{\\mu_0 I}{4\\pi R}$.",
    difficulty: "Tricky",
    topic: "Magnetic Field from Displacement Current",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-14",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "A parallel plate capacitor of capacitance $C = 2\\text{ }\\mu\\text{F}$ is connected to an AC source $V = 100\\sin(100\\pi t)\\text{ V}$. The peak value of the displacement current between the plates is:",
    options: ["$20\\text{ mA}$", "$20\\pi\\text{ mA}$", "$10\\pi\\text{ mA}$", "$200\\pi\\text{ mA}$"],
    correctIndex: 1,
    explanation:
      "Instantaneous displacement current $I_d = C\\frac{dV}{dt} = (2 \\times 10^{-6})(100)(100\\pi)\\cos(100\\pi t) = 0.02\\pi\\cos(100\\pi t)\\text{ A}$. Therefore the peak value is $I_{d0} = 0.02\\pi\\text{ A} = 20\\pi\\text{ mA}$.",
    difficulty: "Tricky",
    topic: "AC Displacement Current",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-08-15",
    subject: "physics",
    chapterId: "phy-8",
    question:
      "Light with an energy flux of $18\\text{ W/cm}^2$ falls normally on a perfectly reflecting surface of area $20\\text{ cm}^2$. The average force exerted on the surface is: ($c = 3 \\times 10^8\\text{ m/s}$)",
    options: [
      "$1.2 \\times 10^{-6}\\text{ N}$",
      "$3.6 \\times 10^{-6}\\text{ N}$",
      "$2.4 \\times 10^{-6}\\text{ N}$",
      "$4.8 \\times 10^{-6}\\text{ N}$",
    ],
    correctIndex: 2,
    explanation:
      "Total incident power $P = I \\times A = (18\\text{ W/cm}^2)(20\\text{ cm}^2) = 360\\text{ W}$. For a perfectly reflecting surface at normal incidence, radiation force $F = \\frac{2P}{c} = \\frac{2 \\times 360}{3 \\times 10^8} = 2.4 \\times 10^{-6}\\text{ N}$.",
    difficulty: "Tricky",
    topic: "Radiation Pressure",
    source: "GUJCET 2027 Bank",
  },

  // =========================================================================
  // Chapter 9: Ray Optics and Optical Instruments (phy-9)
  // =========================================================================
  {
    id: "PHY-09-01",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "An object is placed at a distance of $30\\text{ cm}$ in front of a concave mirror of focal length $20\\text{ cm}$. The position and nature of the image are:",
    options: [
      "$60\\text{ cm}$ behind the mirror, virtual",
      "$60\\text{ cm}$ in front of the mirror, real",
      "$12\\text{ cm}$ in front of the mirror, real",
      "$12\\text{ cm}$ behind the mirror, virtual",
    ],
    correctIndex: 1,
    explanation:
      "Using the mirror formula $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ with $u = -30\\text{ cm}$ and $f = -20\\text{ cm}$: $\\frac{1}{v} = -\\frac{1}{20} + \\frac{1}{30} = -\\frac{1}{60}$, so $v = -60\\text{ cm}$. The negative sign indicates a real image $60\\text{ cm}$ in front of the mirror.",
    difficulty: "Easy",
    topic: "Spherical Mirrors",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-02",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "The critical angle for light travelling from a transparent medium into air is $30^\\circ$. The refractive index of the medium is:",
    options: ["$2.0$", "$1.5$", "$\\sqrt{2}$", "$0.5$"],
    correctIndex: 0,
    explanation:
      "At the critical angle $i_c$, $\\sin i_c = \\frac{1}{\\mu}$. Therefore $\\mu = \\frac{1}{\\sin 30^\\circ} = \\frac{1}{0.5} = 2.0$.",
    difficulty: "Easy",
    topic: "Total Internal Reflection",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-03",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "Two thin lenses of focal lengths $+20\\text{ cm}$ and $-25\\text{ cm}$ are placed coaxially in contact. The power of the lens combination is:",
    options: ["$+9\\text{ D}$", "$-1\\text{ D}$", "$+1\\text{ D}$", "$+0.01\\text{ D}$"],
    correctIndex: 2,
    explanation:
      "$P_1 = \\frac{100}{20} = +5\\text{ D}$ and $P_2 = \\frac{100}{-25} = -4\\text{ D}$. Net power $P = P_1 + P_2 = 5 - 4 = +1\\text{ D}$.",
    difficulty: "Easy",
    topic: "Combination of Lenses",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-04",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A simple microscope uses a converging lens of focal length $5\\text{ cm}$. What is its maximum angular magnification for a normal eye with least distance of distinct vision $D = 25\\text{ cm}$?",
    options: ["$5$", "$4$", "$7$", "$6$"],
    correctIndex: 3,
    explanation:
      "Maximum magnifying power of a simple microscope occurs when the image is formed at the near point $D$: $m = 1 + \\frac{D}{f} = 1 + \\frac{25}{5} = 6$.",
    difficulty: "Easy",
    topic: "Simple Microscope",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-05",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "An astronomical refracting telescope in normal adjustment has an objective of focal length $100\\text{ cm}$ and an eyepiece of focal length $5\\text{ cm}$. Its magnifying power and tube length are respectively:",
    options: [
      "$20$ and $95\\text{ cm}$",
      "$20$ and $105\\text{ cm}$",
      "$500$ and $105\\text{ cm}$",
      "$5$ and $100\\text{ cm}$",
    ],
    correctIndex: 1,
    explanation:
      "In normal adjustment, magnifying power $m = \\frac{f_o}{f_e} = \\frac{100}{5} = 20$ and tube length $L = f_o + f_e = 100 + 5 = 105\\text{ cm}$.",
    difficulty: "Easy",
    topic: "Astronomical Telescope",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-06",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A small coin lies at the bottom of a tank filled with water ($\\mu = \\frac{4}{3}$) to a depth of $24\\text{ cm}$. By what distance does the coin appear to be raised when viewed normally from above?",
    options: ["$6\\text{ cm}$", "$18\\text{ cm}$", "$8\\text{ cm}$", "$32\\text{ cm}$"],
    correctIndex: 0,
    explanation:
      "Apparent depth $d' = \\frac{d}{\\mu} = \\frac{24}{4/3} = 18\\text{ cm}$. Normal shift $= d - d' = 24 - 18 = 6\\text{ cm}$.",
    difficulty: "Moderate",
    topic: "Refraction and Apparent Depth",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-07",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "Light from a point source in air falls on a convex spherical glass surface ($\\mu = 1.5$, radius of curvature $R = 20\\text{ cm}$). If the source is $100\\text{ cm}$ from the glass surface, where is the image formed?",
    options: [
      "$50\\text{ cm}$ in air",
      "$80\\text{ cm}$ inside glass",
      "$100\\text{ cm}$ inside glass",
      "$200\\text{ cm}$ inside glass",
    ],
    correctIndex: 2,
    explanation:
      "Using $\\frac{\\mu_2}{v} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R}$ with $\\mu_1 = 1$, $\\mu_2 = 1.5$, $u = -100\\text{ cm}$, $R = +20\\text{ cm}$: $\\frac{1.5}{v} + \\frac{1}{100} = \\frac{0.5}{20} = \\frac{1}{40} \\implies \\frac{1.5}{v} = \\frac{3}{200} \\implies v = +100\\text{ cm}$ inside glass.",
    difficulty: "Moderate",
    topic: "Refraction at Spherical Surface",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-08",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A biconvex glass lens ($\\mu_g = 1.5$) has a focal length of $20\\text{ cm}$ in air. What will be its focal length when completely immersed in water ($\\mu_w = \\frac{4}{3}$)?",
    options: ["$20\\text{ cm}$", "$40\\text{ cm}$", "$60\\text{ cm}$", "$80\\text{ cm}$"],
    correctIndex: 3,
    explanation:
      "By the lens maker's formula, $\\frac{f_w}{f_a} = \\frac{\\mu_g - 1}{(\\mu_g / \\mu_w) - 1} = \\frac{1.5 - 1}{(1.5 / (4/3)) - 1} = \\frac{0.5}{1.125 - 1} = \\frac{0.5}{0.125} = 4$. Thus $f_w = 4 \\times 20 = 80\\text{ cm}$.",
    difficulty: "Moderate",
    topic: "Lens Maker Formula",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-09",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "An equilateral glass prism ($A = 60^\\circ$) produces a minimum deviation of $30^\\circ$ for a monochromatic light ray. The refractive index of the glass is:",
    options: ["$\\sqrt{2}$", "$\\sqrt{3}$", "$1.5$", "$\\frac{\\sqrt{3}}{2}$"],
    correctIndex: 0,
    explanation:
      "Using the prism formula $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)} = \\frac{\\sin(45^\\circ)}{\\sin(30^\\circ)} = \\frac{1/\\sqrt{2}}{1/2} = \\sqrt{2}$.",
    difficulty: "Moderate",
    topic: "Prism Formula",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-10",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A thin prism of refracting angle $6^\\circ$ produces a deviation of $3^\\circ$. What is the refractive index of the material of the prism?",
    options: ["$1.33$", "$1.5$", "$1.6$", "$2.0$"],
    correctIndex: 1,
    explanation:
      "For a thin prism, deviation $\\delta = (\\mu - 1)A$. Thus $3^\\circ = (\\mu - 1)6^\\circ \\implies \\mu - 1 = 0.5 \\implies \\mu = 1.5$.",
    difficulty: "Moderate",
    topic: "Thin Prism Deviation",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-11",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A compound microscope has an objective of focal length $2\\text{ cm}$ and an eyepiece of focal length $5\\text{ cm}$. If the tube length $L$ is $20\\text{ cm}$ and the final image is formed at infinity, the approximate magnifying power (taking $D = 25\\text{ cm}$) is:",
    options: ["$20$", "$25$", "$50$", "$100$"],
    correctIndex: 2,
    explanation:
      "For a compound microscope with final image at infinity, $m \\approx \\frac{L}{f_o} \\cdot \\frac{D}{f_e} = \\frac{20}{2} \\times \\frac{25}{5} = 10 \\times 5 = 50$.",
    difficulty: "Moderate",
    topic: "Compound Microscope",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-12",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A convex mirror of focal length $20\\text{ cm}$ forms an erect image of size one-third of the object. The distance of the object from the mirror is:",
    options: ["$20\\text{ cm}$", "$30\\text{ cm}$", "$60\\text{ cm}$", "$40\\text{ cm}$"],
    correctIndex: 3,
    explanation:
      "Since the image is erect, $m = +\\frac{1}{3} = -\\frac{v}{u} \\implies v = -\\frac{u}{3}$. Substituting into $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ with $f = +20\\text{ cm}$: $\\frac{-3}{u} + \\frac{1}{u} = \\frac{1}{20} \\implies \\frac{-2}{u} = \\frac{1}{20} \\implies u = -40\\text{ cm}$.",
    difficulty: "Moderate",
    topic: "Mirror Magnification",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-13",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A ray of light is incident at $60^\\circ$ on one face of a prism of angle $30^\\circ$, and the emergent ray makes an angle of $30^\\circ$ with the incident ray. What are the angle of emergence $e$ and the refractive index $\\mu$ of the prism?",
    options: [
      "$e = 30^\\circ,\\; \\mu = \\sqrt{2}$",
      "$e = 0^\\circ,\\; \\mu = \\sqrt{3}$",
      "$e = 0^\\circ,\\; \\mu = 1.5$",
      "$e = 30^\\circ,\\; \\mu = \\sqrt{3}$",
    ],
    correctIndex: 1,
    explanation:
      "Using $i + e = A + \\delta$, we have $60^\\circ + e = 30^\\circ + 30^\\circ \\implies e = 0^\\circ$. Hence $r_2 = 0^\\circ$ and $r_1 = A - r_2 = 30^\\circ$. By Snell's law at the first face, $\\mu = \\frac{\\sin 60^\\circ}{\\sin 30^\\circ} = \\sqrt{3}$.",
    difficulty: "Tricky",
    topic: "Prism Refraction",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-14",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "An equiconvex lens of refractive index $\\mu = 1.5$ has radii of curvature $R = 20\\text{ cm}$ for both surfaces. One of its curved surfaces is silvered. This system behaves as a concave mirror of equivalent focal length:",
    options: ["$5\\text{ cm}$", "$10\\text{ cm}$", "$20\\text{ cm}$", "$6.67\\text{ cm}$"],
    correctIndex: 0,
    explanation:
      "Focal length of the lens is $\\frac{1}{f_L} = (1.5 - 1)\\left(\\frac{1}{20} + \\frac{1}{20}\\right) = \\frac{1}{20} \\implies f_L = 20\\text{ cm}$. The silvered surface acts as a concave mirror of $f_m = \\frac{R}{2} = 10\\text{ cm}$. Equivalent focal length satisfies $\\frac{1}{f_{\\text{eq}}} = \\frac{2}{f_L} + \\frac{1}{f_m} = \\frac{2}{20} + \\frac{1}{10} = \\frac{1}{5} \\implies f_{\\text{eq}} = 5\\text{ cm}$.",
    difficulty: "Tricky",
    topic: "Silvered Lens Combination",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-09-15",
    subject: "physics",
    chapterId: "phy-9",
    question:
      "A screen is placed $90\\text{ cm}$ away from an illuminated object. A sharp image is formed on the screen by a convex lens at two different positions separated by $30\\text{ cm}$. What is the focal length of the lens?",
    options: ["$15\\text{ cm}$", "$22.5\\text{ cm}$", "$20\\text{ cm}$", "$30\\text{ cm}$"],
    correctIndex: 2,
    explanation:
      "By the displacement method, $f = \\frac{D^2 - d^2}{4D} = \\frac{90^2 - 30^2}{4 \\times 90} = \\frac{8100 - 900}{360} = \\frac{7200}{360} = 20\\text{ cm}$.",
    difficulty: "Tricky",
    topic: "Lens Displacement Method",
    source: "GUJCET 2027 Bank",
  },

  // =========================================================================
  // Chapter 10: Wave Optics (phy-10)
  // =========================================================================
  {
    id: "PHY-10-01",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "According to Huygens' principle, the shape of the wavefront originating from a distant star reaching the Earth is:",
    options: ["Spherical", "Cylindrical", "Conical", "Plane"],
    correctIndex: 3,
    explanation:
      "A small portion of a spherical wavefront of very large radius (from a source effectively at infinity) is practically a plane wavefront.",
    difficulty: "Easy",
    topic: "Huygens Principle",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-02",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In Young's double-slit experiment, if the slit separation is halved and the distance between the slits and the screen is doubled, the fringe width becomes:",
    options: ["Four times", "Double", "Half", "Unchanged"],
    correctIndex: 0,
    explanation:
      "Fringe width $\\beta = \\frac{\\lambda D}{d}$. With $D' = 2D$ and $d' = d/2$, $\\beta' = \\frac{\\lambda (2D)}{d/2} = 4\\beta$.",
    difficulty: "Easy",
    topic: "Young's Double Slit Experiment",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-03",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "The phase difference between two coherent light waves of wavelength $\\lambda$ corresponding to a path difference of $\\frac{\\lambda}{4}$ is:",
    options: ["$\\frac{\\pi}{4}$", "$\\frac{\\pi}{2}$", "$\\pi$", "$2\\pi$"],
    correctIndex: 1,
    explanation:
      "Phase difference $\\Delta\\phi = \\frac{2\\pi}{\\lambda} \\Delta x = \\frac{2\\pi}{\\lambda} \\cdot \\frac{\\lambda}{4} = \\frac{\\pi}{2}$.",
    difficulty: "Easy",
    topic: "Phase and Path Difference",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-04",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Unpolarized light is incident on a glass plate of refractive index $\\sqrt{3}$ at the Brewster (polarizing) angle. What is the angle of refraction inside the glass?",
    options: ["$60^\\circ$", "$45^\\circ$", "$30^\\circ$", "$90^\\circ$"],
    correctIndex: 2,
    explanation:
      "By Brewster's law, $\\tan i_B = \\mu = \\sqrt{3} \\implies i_B = 60^\\circ$. At the polarizing angle, the reflected and refracted rays are perpendicular, so $i_B + r = 90^\\circ \\implies r = 30^\\circ$.",
    difficulty: "Easy",
    topic: "Brewster's Law",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-05",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Which optical phenomenon directly establishes that light waves are transverse in nature?",
    options: ["Interference", "Polarization", "Diffraction", "Refraction"],
    correctIndex: 1,
    explanation:
      "Longitudinal waves cannot be polarized; only transverse waves exhibit polarization. Thus polarization proves the transverse nature of light.",
    difficulty: "Easy",
    topic: "Polarization",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-06",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In Young's double-slit experiment, the slits are separated by $0.28\\text{ mm}$ and the screen is placed $1.4\\text{ m}$ away. The distance between the central bright fringe and the fourth bright fringe is $1.2\\text{ cm}$. What is the wavelength of light used?",
    options: ["$450\\text{ nm}$", "$500\\text{ nm}$", "$550\\text{ nm}$", "$600\\text{ nm}$"],
    correctIndex: 3,
    explanation:
      "The distance of the $n$-th bright fringe is $y_n = n\\frac{\\lambda D}{d}$. For $n = 4$, $\\lambda = \\frac{y_4 d}{4 D} = \\frac{(1.2 \\times 10^{-2})(0.28 \\times 10^{-3})}{4 \\times 1.4} = 6 \\times 10^{-7}\\text{ m} = 600\\text{ nm}$.",
    difficulty: "Moderate",
    topic: "Young's Double Slit Experiment",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-07",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Two coherent sources of light have intensities in the ratio $9 : 1$. What is the ratio of maximum intensity to minimum intensity in the interference pattern?",
    options: ["$4 : 1$", "$9 : 1$", "$16 : 1$", "$5 : 4$"],
    correctIndex: 0,
    explanation:
      "Amplitude ratio $\\frac{a_1}{a_2} = \\sqrt{\\frac{I_1}{I_2}} = \\frac{3}{1}$. Thus $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2 = \\left(\\frac{3 + 1}{3 - 1}\\right)^2 = \\left(\\frac{4}{2}\\right)^2 = 4 : 1$.",
    difficulty: "Moderate",
    topic: "Interference Intensity",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-08",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In Young's double-slit experiment using monochromatic light of wavelength $\\lambda$, the intensity at a point on the screen where the path difference is $\\lambda$ is $K$ units. What is the intensity at a point where the path difference is $\\frac{\\lambda}{3}$?",
    options: ["$\\frac{K}{2}$", "$\\frac{3K}{4}$", "$\\frac{K}{4}$", "$\\frac{K}{3}$"],
    correctIndex: 2,
    explanation:
      "With equal slit intensities $I_0$, resultant intensity $I = 4I_0\\cos^2(\\phi/2)$. At $\\Delta x = \\lambda$, $\\phi = 2\\pi \\implies I = 4I_0 = K$. At $\\Delta x = \\frac{\\lambda}{3}$, $\\phi = \\frac{2\\pi}{3} \\implies I' = K\\cos^2\\left(\\frac{\\pi}{3}\\right) = K\\left(\\frac{1}{2}\\right)^2 = \\frac{K}{4}$.",
    difficulty: "Moderate",
    topic: "Coherent Addition",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-09",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Light of wavelength $600\\text{ nm}$ is incident normally on a single slit of width $0.2\\text{ mm}$. The angular width of the central diffraction maximum is:",
    options: [
      "$3 \\times 10^{-3}\\text{ rad}$",
      "$6 \\times 10^{-3}\\text{ rad}$",
      "$1.5 \\times 10^{-3}\\text{ rad}$",
      "$1.2 \\times 10^{-2}\\text{ rad}$",
    ],
    correctIndex: 1,
    explanation:
      "The first minima occur at $\\theta_1 = \\pm\\frac{\\lambda}{a}$. Total angular width of the central maximum is $2\\theta_1 = \\frac{2\\lambda}{a} = \\frac{2 \\times 600 \\times 10^{-9}}{0.2 \\times 10^{-3}} = 6 \\times 10^{-3}\\text{ rad}$.",
    difficulty: "Moderate",
    topic: "Single Slit Diffraction",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-10",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Unpolarized light of intensity $I_0$ passes through a polaroid $P_1$, and then through a second polaroid $P_2$ whose pass-axis makes an angle of $60^\\circ$ with that of $P_1$. The intensity of the emergent light is:",
    options: ["$\\frac{I_0}{2}$", "$\\frac{I_0}{4}$", "$\\frac{3I_0}{8}$", "$\\frac{I_0}{8}$"],
    correctIndex: 3,
    explanation:
      "After passing through $P_1$, the intensity becomes $I_1 = \\frac{I_0}{2}$. By Malus' law, after $P_2$, $I_2 = I_1\\cos^2 60^\\circ = \\frac{I_0}{2}\\left(\\frac{1}{2}\\right)^2 = \\frac{I_0}{8}$.",
    difficulty: "Moderate",
    topic: "Malus' Law",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-11",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "A Young's double-slit experiment conducted in air gives a fringe width of $1.2\\text{ mm}$. If the entire apparatus is immersed in water of refractive index $\\frac{4}{3}$, the new fringe width will be:",
    options: ["$0.9\\text{ mm}$", "$1.6\\text{ mm}$", "$1.2\\text{ mm}$", "$0.6\\text{ mm}$"],
    correctIndex: 0,
    explanation:
      "In a medium of refractive index $\\mu$, wavelength decreases to $\\lambda' = \\frac{\\lambda}{\\mu}$. Therefore $\\beta' = \\frac{\\beta}{\\mu} = \\frac{1.2}{4/3} = 0.9\\text{ mm}$.",
    difficulty: "Moderate",
    topic: "YDSE in Medium",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-12",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a YDSE setup, light consisting of two wavelengths $\\lambda_1 = 600\\text{ nm}$ and $\\lambda_2 = 450\\text{ nm}$ is used simultaneously. What is the minimum order (excluding the central maximum) of the bright fringe of $\\lambda_1$ that coincides with a bright fringe of $\\lambda_2$?",
    options: ["$2$", "$4$", "$3$", "$6$"],
    correctIndex: 2,
    explanation:
      "For coincidence of bright fringes, $n_1\\lambda_1 = n_2\\lambda_2 \\implies \\frac{n_1}{n_2} = \\frac{\\lambda_2}{\\lambda_1} = \\frac{450}{600} = \\frac{3}{4}$. Thus the 3rd bright fringe of $\\lambda_1$ coincides with the 4th bright fringe of $\\lambda_2$.",
    difficulty: "Moderate",
    topic: "Coincidence of Fringes",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-13",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "Two polaroids $P_1$ and $P_3$ are placed with their pass-axes crossed (at $90^\\circ$). A third polaroid $P_2$ is inserted between them with its pass-axis at $45^\\circ$ to that of $P_1$. If unpolarized light of intensity $I_0$ is incident on $P_1$, what is the intensity emerging from $P_3$?",
    options: ["$0$", "$\\frac{I_0}{8}$", "$\\frac{I_0}{4}$", "$\\frac{I_0}{16}$"],
    correctIndex: 1,
    explanation:
      "After $P_1$: $I_1 = \\frac{I_0}{2}$. After $P_2$: $I_2 = I_1\\cos^2 45^\\circ = \\frac{I_0}{4}$. The angle between $P_2$ and $P_3$ is also $45^\\circ$, so after $P_3$: $I_3 = I_2\\cos^2 45^\\circ = \\frac{I_0}{8}$.",
    difficulty: "Tricky",
    topic: "System of Polaroids",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-14",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "When a thin transparent glass plate of refractive index $\\mu = 1.5$ is introduced in the path of one of the interfering beams in YDSE ($\\lambda = 600\\text{ nm}$), the central bright fringe shifts to the position originally occupied by the $5\\text{th}$ bright fringe. The thickness of the glass plate is:",
    options: ["$3\\text{ }\\mu\\text{m}$", "$1.5\\text{ }\\mu\\text{m}$", "$4.5\\text{ }\\mu\\text{m}$", "$6\\text{ }\\mu\\text{m}$"],
    correctIndex: 3,
    explanation:
      "The additional optical path $(\\mu - 1)t$ shifts the fringe pattern by $n$ fringes when $(\\mu - 1)t = n\\lambda$. Here $(1.5 - 1)t = 5 \\times 600\\text{ nm} \\implies 0.5t = 3000\\text{ nm} \\implies t = 6000\\text{ nm} = 6\\text{ }\\mu\\text{m}$.",
    difficulty: "Tricky",
    topic: "Fringe Shift with Thin Slab",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-10-15",
    subject: "physics",
    chapterId: "phy-10",
    question:
      "In a double-slit experiment, the angular width of the central diffraction maximum of each slit (width $a$) equals the angular span of $10$ interference fringes (slit separation $d$). The ratio $\\frac{d}{a}$ is:",
    options: ["$10$", "$2.5$", "$5$", "$20$"],
    correctIndex: 2,
    explanation:
      "Angular width of the central diffraction maximum is $\\frac{2\\lambda}{a}$, and the angular width of $10$ interference fringes is $10\\frac{\\lambda}{d}$. Equating them gives $\\frac{2\\lambda}{a} = \\frac{10\\lambda}{d} \\implies \\frac{d}{a} = 5$.",
    difficulty: "Tricky",
    topic: "Interference and Diffraction",
    source: "GUJCET 2027 Bank",
  },

  // =========================================================================
  // Chapter 11: Dual Nature of Radiation and Matter (phy-11)
  // =========================================================================
  {
    id: "PHY-11-01",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "The photoelectric work function of a metal is $4.14\\text{ eV}$. What is its threshold frequency? ($h = 4.14 \\times 10^{-15}\\text{ eV}\\cdot\\text{s}$)",
    options: [
      "$1.0 \\times 10^{14}\\text{ Hz}$",
      "$1.0 \\times 10^{15}\\text{ Hz}$",
      "$2.5 \\times 10^{15}\\text{ Hz}$",
      "$4.14 \\times 10^{14}\\text{ Hz}$",
    ],
    correctIndex: 1,
    explanation:
      "Threshold frequency $\\nu_0 = \\frac{\\phi_0}{h} = \\frac{4.14\\text{ eV}}{4.14 \\times 10^{-15}\\text{ eV}\\cdot\\text{s}} = 1.0 \\times 10^{15}\\text{ Hz}$.",
    difficulty: "Easy",
    topic: "Work Function and Threshold Frequency",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-02",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "When the intensity of monochromatic light incident on a photosensitive plate is doubled while keeping its frequency (above threshold) constant, how do the stopping potential $V_0$ and saturation photocurrent $I_s$ change?",
    options: [
      "$V_0$ remains unchanged, $I_s$ doubles",
      "$V_0$ doubles, $I_s$ remains unchanged",
      "Both $V_0$ and $I_s$ double",
      "Both $V_0$ and $I_s$ remain unchanged",
    ],
    correctIndex: 0,
    explanation:
      "Stopping potential depends only on the frequency of incident light and the metal's work function, so $V_0$ stays constant. Saturation current is directly proportional to the number of photons arriving per second (intensity), so $I_s$ doubles.",
    difficulty: "Easy",
    topic: "Photoelectric Effect Laws",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-03",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "The linear momentum $p$ of a photon of wavelength $\\lambda$ is given by:",
    options: ["$\\frac{h\\lambda}{c}$", "$\\frac{hc}{\\lambda}$", "$h\\lambda$", "$\\frac{h}{\\lambda}$"],
    correctIndex: 3,
    explanation:
      "A photon of energy $E = \\frac{hc}{\\lambda}$ has momentum $p = \\frac{E}{c} = \\frac{h}{\\lambda}$.",
    difficulty: "Easy",
    topic: "Photon Momentum",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-04",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "An electron is accelerated from rest through a potential difference of $100\\text{ V}$. Its de Broglie wavelength is approximately:",
    options: ["$12.27\\text{ \\AA}$", "$0.123\\text{ \\AA}$", "$1.23\\text{ \\AA}$", "$2.45\\text{ \\AA}$"],
    correctIndex: 2,
    explanation:
      "For an electron accelerated through potential $V$, $\\lambda \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA} = \\frac{12.27}{\\sqrt{100}}\\text{ \\AA} = 1.227\\text{ \\AA} \\approx 1.23\\text{ \\AA}$.",
    difficulty: "Easy",
    topic: "de Broglie Wavelength",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-05",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "In a photoelectric experiment, a graph is plotted between stopping potential $V_0$ (on the $y$-axis) and frequency $\\nu$ of incident radiation (on the $x$-axis). The slope of the straight line equals:",
    options: ["$\\frac{h}{e}$", "$h$", "$e h$", "$\\frac{e}{h}$"],
    correctIndex: 0,
    explanation:
      "From Einstein's photoelectric equation $eV_0 = h\\nu - \\phi_0$, we get $V_0 = \\left(\\frac{h}{e}\\right)\\nu - \\frac{\\phi_0}{e}$. Comparing with $y = mx + c$, the slope is $\\frac{h}{e}$.",
    difficulty: "Easy",
    topic: "Stopping Potential Graph",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-06",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Light of wavelength $310\\text{ nm}$ is incident on a metal surface of work function $2.5\\text{ eV}$. What is the maximum kinetic energy of the emitted photoelectrons? ($hc = 1240\\text{ eV}\\cdot\\text{nm}$)",
    options: ["$4.0\\text{ eV}$", "$2.5\\text{ eV}$", "$1.5\\text{ eV}$", "$6.5\\text{ eV}$"],
    correctIndex: 2,
    explanation:
      "Incident photon energy $E = \\frac{hc}{\\lambda} = \\frac{1240}{310} = 4.0\\text{ eV}$. By Einstein's equation, $K_{\\max} = E - \\phi_0 = 4.0 - 2.5 = 1.5\\text{ eV}$.",
    difficulty: "Moderate",
    topic: "Einstein's Photoelectric Equation",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-07",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A monochromatic laser of power $3.3\\text{ mW}$ emits light of wavelength $600\\text{ nm}$. Approximately how many photons are emitted per second? ($h = 6.6 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $c = 3 \\times 10^8\\text{ m/s}$)",
    options: ["$10^{15}$", "$10^{16}$", "$10^{17}$", "$3.3 \\times 10^{16}$"],
    correctIndex: 1,
    explanation:
      "Energy of one photon $E = \\frac{hc}{\\lambda} = \\frac{6.6 \\times 10^{-34} \\times 3 \\times 10^8}{600 \\times 10^{-9}} = 3.3 \\times 10^{-19}\\text{ J}$. Number of photons per second $n = \\frac{P}{E} = \\frac{3.3 \\times 10^{-3}}{3.3 \\times 10^{-19}} = 10^{16}$.",
    difficulty: "Moderate",
    topic: "Photon Flux",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-08",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A proton and an alpha particle are accelerated from rest through the same potential difference $V$. What is the ratio of their de Broglie wavelengths $\\frac{\\lambda_p}{\\lambda_\\alpha}$?",
    options: ["$2 : 1$", "$\\sqrt{2} : 1$", "$4 : 1$", "$2\\sqrt{2} : 1$"],
    correctIndex: 3,
    explanation:
      "Using $\\lambda = \\frac{h}{\\sqrt{2mqV}}$, since $m_\\alpha = 4m_p$ and $q_\\alpha = 2q_p$, we get $\\frac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{\\frac{m_\\alpha q_\\alpha}{m_p q_p}} = \\sqrt{4 \\times 2} = 2\\sqrt{2} : 1$.",
    difficulty: "Moderate",
    topic: "de Broglie Wavelength of Charged Particles",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-09",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "When light of wavelength $400\\text{ nm}$ falls on a metal surface, the stopping potential is $1.5\\text{ V}$. What will be the stopping potential when light of wavelength $200\\text{ nm}$ falls on the same metal? ($hc = 1240\\text{ eV}\\cdot\\text{nm}$)",
    options: ["$4.6\\text{ V}$", "$3.0\\text{ V}$", "$3.1\\text{ V}$", "$6.2\\text{ V}$"],
    correctIndex: 0,
    explanation:
      "For $400\\text{ nm}$, photon energy $E_1 = \\frac{1240}{400} = 3.1\\text{ eV}$, so work function $\\phi_0 = 3.1 - 1.5 = 1.6\\text{ eV}$. For $200\\text{ nm}$, $E_2 = \\frac{1240}{200} = 6.2\\text{ eV}$, hence $eV_{02} = 6.2 - 1.6 = 4.6\\text{ eV} \\implies V_{02} = 4.6\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Stopping Potential",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-10",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "The de Broglie wavelength of thermal neutrons in equilibrium at absolute temperature $T$ is proportional to:",
    options: ["$T$", "$\\sqrt{T}$", "$\\frac{1}{\\sqrt{T}}$", "$\\frac{1}{T}$"],
    correctIndex: 2,
    explanation:
      "Average kinetic energy of a thermal neutron is $K = \\frac{3}{2}k_B T$. Since $\\lambda = \\frac{h}{\\sqrt{2mK}}$, we have $\\lambda \\propto \\frac{1}{\\sqrt{T}}$.",
    difficulty: "Moderate",
    topic: "Thermal de Broglie Wavelength",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-11",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A non-relativistic electron of mass $m_e$ and a photon have the same de Broglie wavelength $\\lambda$. The ratio of the kinetic energy of the electron to the energy of the photon is:",
    options: [
      "$\\frac{2h}{m_e c \\lambda}$",
      "$\\frac{h}{2 m_e c \\lambda}$",
      "$\\frac{h c}{2 m_e \\lambda}$",
      "$\\frac{2 m_e c \\lambda}{h}$",
    ],
    correctIndex: 1,
    explanation:
      "Both have the same momentum $p = \\frac{h}{\\lambda}$. Electron kinetic energy is $K_e = \\frac{p^2}{2m_e}$ and photon energy is $E_p = pc$. Thus $\\frac{K_e}{E_p} = \\frac{p}{2m_e c} = \\frac{h}{2m_e c \\lambda}$.",
    difficulty: "Moderate",
    topic: "Matter Waves vs Photons",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-12",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Photoelectric emission from a metal surface occurs only for wavelengths less than or equal to $620\\text{ nm}$. What is the work function of the metal? ($hc = 1240\\text{ eV}\\cdot\\text{nm}$)",
    options: ["$1.0\\text{ eV}$", "$4.0\\text{ eV}$", "$3.1\\text{ eV}$", "$2.0\\text{ eV}$"],
    correctIndex: 3,
    explanation:
      "The threshold wavelength $\\lambda_0 = 620\\text{ nm}$ gives work function $\\phi_0 = \\frac{hc}{\\lambda_0} = \\frac{1240}{620} = 2.0\\text{ eV}$.",
    difficulty: "Moderate",
    topic: "Threshold Wavelength",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-13",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "If the kinetic energy of a non-relativistic free electron is increased by $300\\%$, its de Broglie wavelength:",
    options: [
      "Increases by $50\\%$",
      "Decreases by $75\\%$",
      "Decreases by $50\\%$",
      "Decreases by $25\\%$",
    ],
    correctIndex: 2,
    explanation:
      "Increasing kinetic energy by $300\\%$ gives $K' = K + 3K = 4K$. Since $\\lambda \\propto \\frac{1}{\\sqrt{K}}$, $\\lambda' = \\frac{\\lambda}{\\sqrt{4}} = 0.5\\lambda$, which is a $50\\%$ decrease.",
    difficulty: "Tricky",
    topic: "de Broglie Wavelength Scaling",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-14",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "When photons of energy $2\\phi_0$ and $5\\phi_0$ (where $\\phi_0$ is the work function of the metal) are incident successively on a metal surface, the ratio of the maximum speeds of the emitted photoelectrons $v_1 : v_2$ is:",
    options: ["$1 : 2$", "$1 : 4$", "$2 : 5$", "$\\sqrt{2} : \\sqrt{5}$"],
    correctIndex: 0,
    explanation:
      "Maximum kinetic energies are $K_1 = 2\\phi_0 - \\phi_0 = \\phi_0$ and $K_2 = 5\\phi_0 - \\phi_0 = 4\\phi_0$. Since $K = \\frac{1}{2}mv^2$, $\\frac{v_1}{v_2} = \\sqrt{\\frac{K_1}{K_2}} = \\sqrt{\\frac{1}{4}} = 1 : 2$.",
    difficulty: "Tricky",
    topic: "Maximum Photoelectron Speed",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-11-15",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A point source of monochromatic light is moved closer to a photocell so that its distance from the cathode becomes half of its initial distance. How do the stopping potential $V_0$ and saturation photocurrent $I_s$ change?",
    options: [
      "$V_0$ doubles, $I_s$ becomes $4$ times",
      "$V_0$ remains unchanged, $I_s$ doubles",
      "$V_0$ becomes $4$ times, $I_s$ remains unchanged",
      "$V_0$ remains unchanged, $I_s$ becomes $4$ times",
    ],
    correctIndex: 3,
    explanation:
      "For a point source, intensity $I \\propto \\frac{1}{r^2}$. Halving the distance makes intensity $4$ times greater, so saturation current $I_s$ increases $4$ times. Since frequency is unchanged, $V_0$ remains unchanged.",
    difficulty: "Tricky",
    topic: "Inverse Square Law in Photoelectric Effect",
    source: "GUJCET 2027 Bank",
  },

  // =========================================================================
  // Chapter 12: Atoms (phy-12)
  // =========================================================================
  {
    id: "PHY-12-01",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In the Bohr model of the hydrogen atom, the radius of the first orbit is $r_0 = 0.53\\text{ \\AA}$. What is the radius of the third orbit ($n = 3$)?",
    options: ["$4.77\\text{ \\AA}$", "$1.59\\text{ \\AA}$", "$2.12\\text{ \\AA}$", "$8.48\\text{ \\AA}$"],
    correctIndex: 0,
    explanation:
      "The Bohr orbit radius scales as $r_n = n^2 r_0$. For $n = 3$, $r_3 = 3^2 \\times 0.53 = 9 \\times 0.53 = 4.77\\text{ \\AA}$.",
    difficulty: "Easy",
    topic: "Bohr Radius",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-02",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "The total energy of an electron in the first excited state of the hydrogen atom is $-3.4\\text{ eV}$. Its kinetic energy and potential energy in this state are respectively:",
    options: [
      "$-3.4\\text{ eV}$ and $+6.8\\text{ eV}$",
      "$+6.8\\text{ eV}$ and $-3.4\\text{ eV}$",
      "$+3.4\\text{ eV}$ and $-6.8\\text{ eV}$",
      "$+1.7\\text{ eV}$ and $-5.1\\text{ eV}$",
    ],
    correctIndex: 2,
    explanation:
      "In the Bohr model, $K = -E$ and $U = 2E$. Given $E = -3.4\\text{ eV}$, kinetic energy $K = +3.4\\text{ eV}$ and potential energy $U = -6.8\\text{ eV}$.",
    difficulty: "Easy",
    topic: "Energy in Bohr Orbit",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-03",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Which spectral series of the hydrogen atom lies completely in the ultraviolet region of the electromagnetic spectrum?",
    options: ["Balmer series", "Lyman series", "Paschen series", "Brackett series"],
    correctIndex: 1,
    explanation:
      "Transitions ending at $n = 1$ form the Lyman series, whose wavelengths ($91.2\\text{ nm}$ to $121.6\\text{ nm}$) lie entirely in the ultraviolet region.",
    difficulty: "Easy",
    topic: "Hydrogen Spectral Series",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-04",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "According to Bohr's second postulate, the angular momentum of an electron in the $n = 2$ orbit of a hydrogen atom is:",
    options: ["$\\frac{h}{2\\pi}$", "$\\frac{2h}{\\pi}$", "$\\frac{h}{4\\pi}$", "$\\frac{h}{\\pi}$"],
    correctIndex: 3,
    explanation:
      "Bohr's quantization condition states $L = \\frac{nh}{2\\pi}$. Substituting $n = 2$ gives $L = \\frac{2h}{2\\pi} = \\frac{h}{\\pi}$.",
    difficulty: "Easy",
    topic: "Bohr's Quantization Postulate",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-05",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In Rutherford's alpha-particle scattering experiment, for a head-on collision (scattering angle $\\theta = 180^\\circ$), the impact parameter $b$ is:",
    options: [
      "Zero",
      "Infinite",
      "Equal to the nuclear radius",
      "Equal to the distance of closest approach",
    ],
    correctIndex: 0,
    explanation:
      "The impact parameter $b \\propto \\cot(\\theta/2)$. For $\\theta = 180^\\circ$, $\\cot 90^\\circ = 0$, so $b = 0$ (the alpha particle aims directly at the centre of the nucleus).",
    difficulty: "Easy",
    topic: "Rutherford Scattering",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-06",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "A hydrogen atom is excited from its ground state to the $n = 4$ state. How many distinct spectral lines can be emitted as it returns to the ground state?",
    options: ["$3$", "$6$", "$4$", "$10$"],
    correctIndex: 1,
    explanation:
      "The maximum number of distinct emission lines from level $n$ to the ground state is $\\frac{n(n - 1)}{2} = \\frac{4 \\times 3}{2} = 6$.",
    difficulty: "Moderate",
    topic: "Spectral Transitions",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-07",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "If the speed of an electron in the ground state ($n = 1$) of a hydrogen atom is $v_1$, then its speed in the $n = 3$ orbit is:",
    options: ["$3v_1$", "$9v_1$", "$\\frac{v_1}{3}$", "$\\frac{v_1}{9}$"],
    correctIndex: 2,
    explanation:
      "In the Bohr model, electron speed $v_n \\propto \\frac{1}{n}$. Thus for $n = 3$, $v_3 = \\frac{v_1}{3}$.",
    difficulty: "Moderate",
    topic: "Electron Speed in Bohr Orbit",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-08",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "What is the energy of the photon emitted when an electron in a hydrogen atom makes a transition from the $n = 3$ state to the $n = 2$ state? (Ground state energy $= -13.6\\text{ eV}$)",
    options: ["$10.2\\text{ eV}$", "$12.09\\text{ eV}$", "$3.40\\text{ eV}$", "$1.89\\text{ eV}$"],
    correctIndex: 3,
    explanation:
      "$E_3 = -\\frac{13.6}{3^2} = -1.51\\text{ eV}$ and $E_2 = -\\frac{13.6}{2^2} = -3.40\\text{ eV}$. Photon energy $\\Delta E = E_3 - E_2 = -1.51 - (-3.40) = 1.89\\text{ eV}$.",
    difficulty: "Moderate",
    topic: "Energy Level Transitions",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-09",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "The minimum energy required to ionize a hydrogen atom that is already in its first excited state ($n = 2$) is:",
    options: ["$3.4\\text{ eV}$", "$13.6\\text{ eV}$", "$10.2\\text{ eV}$", "$1.51\\text{ eV}$"],
    correctIndex: 0,
    explanation:
      "In the $n = 2$ state, the electron has total energy $E_2 = -\\frac{13.6}{4} = -3.4\\text{ eV}$. To free it ($E_\\infty = 0$), $+3.4\\text{ eV}$ of energy must be supplied.",
    difficulty: "Moderate",
    topic: "Ionization Energy",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-10",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "The ratio of the shortest wavelength of the Lyman series to the shortest wavelength of the Balmer series in the hydrogen spectrum is:",
    options: ["$4 : 1$", "$1 : 4$", "$5 : 27$", "$27 : 5$"],
    correctIndex: 1,
    explanation:
      "At the series limit ($n_2 = \\infty$), $\\frac{1}{\\lambda_{L,\\min}} = R\\left(\\frac{1}{1^2}\\right) = R$ and $\\frac{1}{\\lambda_{B,\\min}} = R\\left(\\frac{1}{2^2}\\right) = \\frac{R}{4}$. Hence $\\frac{\\lambda_{L,\\min}}{\\lambda_{B,\\min}} = \\frac{1/R}{4/R} = 1 : 4$.",
    difficulty: "Moderate",
    topic: "Series Limit Wavelengths",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-11",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "An alpha particle of kinetic energy $7.2\\text{ MeV}$ approaches a heavy nucleus of atomic number $Z = 80$ head-on. What is the distance of closest approach? ($\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$, $e = 1.6 \\times 10^{-19}\\text{ C}$)",
    options: ["$16\\text{ fm}$", "$64\\text{ fm}$", "$32\\text{ fm}$", "$8\\text{ fm}$"],
    correctIndex: 2,
    explanation:
      "At closest approach $r_0$, $K = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(Ze)(2e)}{r_0}$. Thus $r_0 = \\frac{9 \\times 10^9 \\times 80 \\times 2 \\times (1.6 \\times 10^{-19})^2}{7.2 \\times 10^6 \\times 1.6 \\times 10^{-19}} = \\frac{1440 \\times 1.6 \\times 10^{-10}}{7.2 \\times 10^6} = 3.2 \\times 10^{-14}\\text{ m} = 32\\text{ fm}$.",
    difficulty: "Moderate",
    topic: "Distance of Closest Approach",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-12",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "According to de Broglie's explanation of Bohr's quantization condition, how many de Broglie wavelengths of the electron fit into the circumference of the $n = 4$ Bohr orbit?",
    options: ["$2$", "$16$", "$8$", "$4$"],
    correctIndex: 3,
    explanation:
      "For standing matter waves along a circular orbit of radius $r_n$, the circumference satisfies $2\\pi r_n = n\\lambda$. For $n = 4$, exactly $4$ wavelengths fit into the orbit.",
    difficulty: "Moderate",
    topic: "de Broglie Explanation of Bohr Orbit",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-13",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Hydrogen atoms in the ground state are bombarded by electrons of kinetic energy $12.5\\text{ eV}$. What is the maximum number of emission spectral lines observed?",
    options: ["$3$", "$6$", "$1$", "$2$"],
    correctIndex: 0,
    explanation:
      "Excitation energies from $n = 1$ are: $n = 2$ ($10.2\\text{ eV}$), $n = 3$ ($12.09\\text{ eV}$), and $n = 4$ ($12.75\\text{ eV}$). With $12.5\\text{ eV}$ electrons, atoms can be excited at most to $n = 3$. Hence maximum spectral lines $= \\frac{3(3 - 1)}{2} = 3$.",
    difficulty: "Tricky",
    topic: "Excitation by Electron Collision",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-14",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In the Bohr model of the hydrogen atom, the ratio of the time period of revolution of the electron in the $n = 2$ orbit to that in the $n = 1$ orbit is:",
    options: ["$4 : 1$", "$8 : 1$", "$1 : 8$", "$2 : 1$"],
    correctIndex: 1,
    explanation:
      "Time period $T_n = \\frac{2\\pi r_n}{v_n}$. Since $r_n \\propto n^2$ and $v_n \\propto \\frac{1}{n}$, we get $T_n \\propto n^3$. Therefore $\\frac{T_2}{T_1} = \\left(\\frac{2}{1}\\right)^3 = 8 : 1$.",
    difficulty: "Tricky",
    topic: "Orbital Time Period Scaling",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-12-15",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "If the wavelength of the first line of the Lyman series ($n = 2 \\to n = 1$) of hydrogen is $\\lambda_1$, then the wavelength of the first line of the Balmer series ($n = 3 \\to n = 2$) in terms of $\\lambda_1$ is:",
    options: [
      "$\\frac{5}{27}\\lambda_1$",
      "$\\frac{9}{4}\\lambda_1$",
      "$\\frac{27}{5}\\lambda_1$",
      "$\\frac{36}{5}\\lambda_1$",
    ],
    correctIndex: 2,
    explanation:
      "$\\frac{1}{\\lambda_1} = R\\left(1 - \\frac{1}{4}\\right) = \\frac{3R}{4}$ and $\\frac{1}{\\lambda_2} = R\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = \\frac{5R}{36}$. Dividing the two gives $\\frac{\\lambda_2}{\\lambda_1} = \\frac{3R/4}{5R/36} = \\frac{27}{5}$, so $\\lambda_2 = \\frac{27}{5}\\lambda_1$.",
    difficulty: "Tricky",
    topic: "Wavelength Ratios in Hydrogen",
    source: "GUJCET 2027 Bank",
  },

  // =========================================================================
  // Chapter 13: Nuclei (phy-13)
  // =========================================================================
  {
    id: "PHY-13-01",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Two nuclei have mass numbers in the ratio $1 : 27$. What is the ratio of their nuclear radii?",
    options: ["$1 : 27$", "$1 : 3$", "$1 : 9$", "$3 : 1$"],
    correctIndex: 1,
    explanation:
      "Nuclear radius $R = R_0 A^{1/3}$. Therefore $\\frac{R_1}{R_2} = \\left(\\frac{A_1}{A_2}\\right)^{1/3} = \\left(\\frac{1}{27}\\right)^{1/3} = 1 : 3$.",
    difficulty: "Easy",
    topic: "Nuclear Radius",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-02",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "What is the ratio of the nuclear mass densities of ${}^{16}_8\\text{O}$ and ${}^{56}_{26}\\text{Fe}$?",
    options: ["$1 : 1$", "$2 : 7$", "$8 : 26$", "$1 : 4$"],
    correctIndex: 0,
    explanation:
      "Since nuclear volume $V \\propto R^3 \\propto A$ and nuclear mass $M \\propto A$, nuclear density $\\rho = \\frac{M}{V}$ is independent of the mass number $A$. Hence the ratio is $1 : 1$.",
    difficulty: "Easy",
    topic: "Nuclear Density",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-03",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "The energy equivalent of $1$ unified atomic mass unit ($1\\text{ u}$) is approximately:",
    options: ["$93.15\\text{ MeV}$", "$1.66\\text{ MeV}$", "$0.511\\text{ MeV}$", "$931.5\\text{ MeV}$"],
    correctIndex: 3,
    explanation:
      "With $1\\text{ u} = 1.6605 \\times 10^{-27}\\text{ kg}$, $E = mc^2 \\approx \\frac{1.6605 \\times 10^{-27} \\times (2.998 \\times 10^8)^2}{1.602 \\times 10^{-13}} \\approx 931.5\\text{ MeV}$.",
    difficulty: "Easy",
    topic: "Mass-Energy Equivalence",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-04",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Which of the following statements about the nuclear force is INCORRECT?",
    options: [
      "It is much stronger than the Coulomb repulsive force between protons inside a nucleus",
      "It is a short-range force effective over a few femtometres",
      "It remains strictly attractive for all inter-nucleon distances down to zero",
      "It is nearly charge-independent for $n$-$n$, $p$-$p$, and $n$-$p$ pairs",
    ],
    correctIndex: 2,
    explanation:
      "The nuclear force is attractive for separations around $1\\text{–}2\\text{ fm}$, but becomes strongly repulsive when nucleons come closer than about $0.8\\text{ fm}$, preventing nuclear collapse.",
    difficulty: "Easy",
    topic: "Nuclear Force",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-05",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "On the binding energy per nucleon versus mass number curve, the broad maximum (around $8.75\\text{ MeV}$) occurs near:",
    options: ["${}^4_2\\text{He}$", "${}^{56}_{26}\\text{Fe}$", "${}^{238}_{92}\\text{U}$", "${}^2_1\\text{H}$"],
    correctIndex: 1,
    explanation:
      "The binding energy per nucleon curve peaks near $A = 56$ (${}^{56}_{26}\\text{Fe}$), making iron-group nuclei among the most tightly bound and stable.",
    difficulty: "Easy",
    topic: "Binding Energy Curve",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-06",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "How much energy is released when $1\\text{ mg}$ of matter is completely converted into energy? ($c = 3 \\times 10^8\\text{ m/s}$)",
    options: [
      "$9 \\times 10^{10}\\text{ J}$",
      "$9 \\times 10^{13}\\text{ J}$",
      "$3 \\times 10^{10}\\text{ J}$",
      "$9 \\times 10^{16}\\text{ J}$",
    ],
    correctIndex: 0,
    explanation:
      "Here $m = 1\\text{ mg} = 10^{-6}\\text{ kg}$. By Einstein's relation, $E = mc^2 = 10^{-6} \\times (3 \\times 10^8)^2 = 9 \\times 10^{10}\\text{ J}$.",
    difficulty: "Moderate",
    topic: "Mass-Energy Equivalence",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-07",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Taking $R_0 = 1.2\\text{ fm}$, what is the nuclear radius of ${}^{125}_{52}\\text{Te}$?",
    options: ["$3.6\\text{ fm}$", "$4.8\\text{ fm}$", "$15.0\\text{ fm}$", "$6.0\\text{ fm}$"],
    correctIndex: 3,
    explanation:
      "Using $R = R_0 A^{1/3} = 1.2 \\times (125)^{1/3} = 1.2 \\times 5 = 6.0\\text{ fm}$.",
    difficulty: "Moderate",
    topic: "Nuclear Radius",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-08",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Given $m_p = 1.0073\\text{ u}$, $m_n = 1.0087\\text{ u}$, and the mass of an alpha particle (${}^4_2\\text{He}$ nucleus) is $4.0015\\text{ u}$. What is the total binding energy of the alpha particle? ($1\\text{ u} = 931.5\\text{ MeV}/c^2$)",
    options: ["$7.10\\text{ MeV}$", "$14.21\\text{ MeV}$", "$28.41\\text{ MeV}$", "$30.50\\text{ MeV}$"],
    correctIndex: 2,
    explanation:
      "Mass of $2$ protons and $2$ neutrons $= 2(1.0073 + 1.0087) = 4.0320\\text{ u}$. Mass defect $\\Delta m = 4.0320 - 4.0015 = 0.0305\\text{ u}$. Binding energy $= 0.0305 \\times 931.5 = 28.41\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Mass Defect and Binding Energy",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-09",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Suppose two deuterons (${}^2_1\\text{H}$) fuse to form a helium nucleus (${}^4_2\\text{He}$). If the binding energy per nucleon of ${}^2_1\\text{H}$ is $1.1\\text{ MeV}$ and that of ${}^4_2\\text{He}$ is $7.0\\text{ MeV}$, the energy released in this fusion reaction is:",
    options: ["$5.9\\text{ MeV}$", "$23.6\\text{ MeV}$", "$11.8\\text{ MeV}$", "$32.4\\text{ MeV}$"],
    correctIndex: 1,
    explanation:
      "Initial total binding energy $= 2 \\times (2 \\times 1.1) = 4.4\\text{ MeV}$. Final binding energy $= 4 \\times 7.0 = 28.0\\text{ MeV}$. Energy released $Q = 28.0 - 4.4 = 23.6\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Nuclear Fusion",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-10",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A heavy nucleus of mass number $240$ with binding energy per nucleon $7.6\\text{ MeV}$ splits into two equal fragments each of mass number $120$ having binding energy per nucleon $8.5\\text{ MeV}$. The energy released in this fission process is:",
    options: ["$216\\text{ MeV}$", "$108\\text{ MeV}$", "$0.9\\text{ MeV}$", "$192\\text{ MeV}$"],
    correctIndex: 0,
    explanation:
      "Energy released $Q = \\text{BE}_{\\text{final}} - \\text{BE}_{\\text{initial}} = 2(120 \\times 8.5) - (240 \\times 7.6) = 240(8.5 - 7.6) = 240 \\times 0.9 = 216\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Nuclear Fission",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-11",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A nuclear fission reactor generates $320\\text{ MW}$ of power. If each fission of ${}^{235}\\text{U}$ releases $200\\text{ MeV}$ of energy, how many fissions occur per second? ($1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$)",
    options: ["$10^{17}$", "$10^{18}$", "$3.2 \\times 10^{18}$", "$10^{19}$"],
    correctIndex: 3,
    explanation:
      "Energy per fission $= 200 \\times 10^6 \\times 1.6 \\times 10^{-19} = 3.2 \\times 10^{-11}\\text{ J}$. Number of fissions per second $= \\frac{P}{E} = \\frac{320 \\times 10^6}{3.2 \\times 10^{-11}} = 10^{19}$.",
    difficulty: "Moderate",
    topic: "Fission Power Rate",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-12",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In the nuclear fission reaction ${}^{235}_{92}\\text{U} + {}^1_0\\text{n} \\to {}^{144}_{56}\\text{Ba} + {}^A_Z\\text{Kr} + 3{}^1_0\\text{n}$, the mass number $A$ and atomic number $Z$ of krypton are respectively:",
    options: ["$92$ and $36$", "$89$ and $34$", "$89$ and $36$", "$90$ and $36$"],
    correctIndex: 2,
    explanation:
      "Conserving nucleon number: $235 + 1 = 144 + A + 3 \\implies A = 89$. Conserving charge (atomic number): $92 + 0 = 56 + Z + 0 \\implies Z = 36$.",
    difficulty: "Moderate",
    topic: "Balancing Nuclear Reactions",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-13",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A nuclear power plant operates at a constant power output of $1000\\text{ MW}$. How much mass is converted completely into energy during $1\\text{ day}$ ($86400\\text{ s}$) of operation? ($c = 3 \\times 10^8\\text{ m/s}$)",
    options: ["$9.6\\text{ g}$", "$0.96\\text{ g}$", "$0.96\\text{ mg}$", "$96\\text{ mg}$"],
    correctIndex: 1,
    explanation:
      "Total energy generated in one day $E = P t = (10^9\\text{ W})(8.64 \\times 10^4\\text{ s}) = 8.64 \\times 10^{13}\\text{ J}$. Mass converted $\\Delta m = \\frac{E}{c^2} = \\frac{8.64 \\times 10^{13}}{9 \\times 10^{16}} = 0.96 \\times 10^{-3}\\text{ kg} = 0.96\\text{ g}$.",
    difficulty: "Tricky",
    topic: "Mass Loss in Nuclear Power",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-14",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Consider the D-T fusion reaction ${}^2_1\\text{H} + {}^3_1\\text{H} \\to {}^4_2\\text{He} + {}^1_0\\text{n}$. Given $m({}^2_1\\text{H}) = 2.0141\\text{ u}$, $m({}^3_1\\text{H}) = 3.0160\\text{ u}$, $m({}^4_2\\text{He}) = 4.0026\\text{ u}$, and $m({}^1_0\\text{n}) = 1.0087\\text{ u}$, what is the energy released? ($1\\text{ u} = 931.5\\text{ MeV}/c^2$)",
    options: ["$1.75\\text{ MeV}$", "$14.1\\text{ MeV}$", "$23.6\\text{ MeV}$", "$17.5\\text{ MeV}$"],
    correctIndex: 3,
    explanation:
      "Mass of reactants $= 2.0141 + 3.0160 = 5.0301\\text{ u}$. Mass of products $= 4.0026 + 1.0087 = 5.0113\\text{ u}$. Mass defect $\\Delta m = 5.0301 - 5.0113 = 0.0188\\text{ u}$. Hence $Q = 0.0188 \\times 931.5 \\approx 17.5\\text{ MeV}$.",
    difficulty: "Tricky",
    topic: "Fusion Q-Value",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-13-15",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Given the atomic mass of ${}^{12}_6\\text{C}$ is $12.0000\\text{ u}$ and that of ${}^4_2\\text{He}$ is $4.0026\\text{ u}$, the minimum energy required to break a ${}^{12}_6\\text{C}$ nucleus completely into three alpha particles is approximately: ($1\\text{ u} = 931.5\\text{ MeV}/c^2$)",
    options: ["$7.27\\text{ MeV}$", "$2.42\\text{ MeV}$", "$14.53\\text{ MeV}$", "$0.73\\text{ MeV}$"],
    correctIndex: 0,
    explanation:
      "Electron masses cancel on both sides. Mass of $3\\;{}^4_2\\text{He}$ atoms $= 3 \\times 4.0026 = 12.0078\\text{ u}$. Required mass difference $\\Delta m = 12.0078 - 12.0000 = 0.0078\\text{ u}$, so energy needed $= 0.0078 \\times 931.5 \\approx 7.27\\text{ MeV}$.",
    difficulty: "Tricky",
    topic: "Nuclear Separation Energy",
    source: "GUJCET 2027 Bank",
  },

  // =========================================================================
  // Chapter 14: Semiconductor Electronics (phy-14)
  // =========================================================================
  {
    id: "PHY-14-01",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "At room temperature ($300\\text{ K}$), the energy band gaps $E_g$ for pure Silicon ($\\text{Si}$) and pure Germanium ($\\text{Ge}$) are approximately:",
    options: [
      "$0.7\\text{ eV}$ and $1.1\\text{ eV}$ respectively",
      "$3.0\\text{ eV}$ and $1.5\\text{ eV}$ respectively",
      "$1.1\\text{ eV}$ and $0.7\\text{ eV}$ respectively",
      "$1.9\\text{ eV}$ and $0.3\\text{ eV}$ respectively",
    ],
    correctIndex: 2,
    explanation:
      "At $300\\text{ K}$, the forbidden energy gap is $E_g \\approx 1.1\\text{ eV}$ for Silicon and $E_g \\approx 0.7\\text{ eV}$ for Germanium.",
    difficulty: "Easy",
    topic: "Energy Bands in Semiconductors",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-02",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "When pure silicon is doped with a small concentration of phosphorus (a pentavalent impurity), the resulting extrinsic semiconductor is:",
    options: [
      "$n$-type, with electrons as majority carriers",
      "$p$-type, with holes as majority carriers",
      "$n$-type, with holes as majority carriers",
      "$p$-type, with electrons as majority carriers",
    ],
    correctIndex: 0,
    explanation:
      "Pentavalent donor impurities donate extra conduction electrons to the crystal lattice, producing an $n$-type semiconductor where electrons are majority carriers and holes are minority carriers.",
    difficulty: "Easy",
    topic: "Extrinsic Semiconductors",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-03",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "When a $p$-$n$ junction diode is reverse biased, how do the width of the depletion layer and the effective barrier height change?",
    options: [
      "Both decrease",
      "Width increases, barrier height decreases",
      "Width decreases, barrier height increases",
      "Both increase",
    ],
    correctIndex: 3,
    explanation:
      "Under reverse bias, the applied voltage aids the built-in potential barrier, pulling majority carriers away from the junction. Consequently, both the depletion width and the effective barrier height increase.",
    difficulty: "Easy",
    topic: "p-n Junction Biasing",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-04",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "An AC input voltage of frequency $50\\text{ Hz}$ is applied to a full-wave rectifier. What is the fundamental frequency of the pulsating DC output?",
    options: ["$50\\text{ Hz}$", "$100\\text{ Hz}$", "$25\\text{ Hz}$", "$200\\text{ Hz}$"],
    correctIndex: 1,
    explanation:
      "A full-wave rectifier inverts the negative half-cycles to produce two output pulses per AC input cycle, so the output ripple frequency is $2f = 2 \\times 50 = 100\\text{ Hz}$.",
    difficulty: "Easy",
    topic: "Rectifiers",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-05",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "As temperature increases, the electrical conductivity of an intrinsic semiconductor:",
    options: [
      "Decreases linearly",
      "Remains constant",
      "Increases exponentially",
      "First increases and then drops to zero",
    ],
    correctIndex: 2,
    explanation:
      "With rising temperature, more covalent bonds break and the intrinsic carrier concentration $n_i \\propto e^{-E_g / (2k_B T)}$ increases exponentially, causing conductivity to rise rapidly.",
    difficulty: "Easy",
    topic: "Intrinsic Semiconductors",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-06",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Pure silicon at $300\\text{ K}$ has an intrinsic carrier concentration $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$. Doping with indium increases the hole concentration to $n_h = 4.5 \\times 10^{22}\\text{ m}^{-3}$. What is the new electron concentration $n_e$?",
    options: [
      "$5 \\times 10^9\\text{ m}^{-3}$",
      "$3 \\times 10^6\\text{ m}^{-3}$",
      "$1.5 \\times 10^{10}\\text{ m}^{-3}$",
      "$2 \\times 10^9\\text{ m}^{-3}$",
    ],
    correctIndex: 0,
    explanation:
      "By the mass-action law $n_e n_h = n_i^2$, we have $n_e = \\frac{(1.5 \\times 10^{16})^2}{4.5 \\times 10^{22}} = \\frac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = 0.5 \\times 10^{10} = 5 \\times 10^9\\text{ m}^{-3}$.",
    difficulty: "Moderate",
    topic: "Carrier Concentration",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-07",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "In the forward-bias I-V characteristic of a silicon diode, the current increases from $10\\text{ mA}$ to $20\\text{ mA}$ when the forward voltage increases from $0.7\\text{ V}$ to $0.8\\text{ V}$. The dynamic resistance of the diode is:",
    options: ["$1\\text{ }\\Omega$", "$10\\text{ }\\Omega$", "$100\\text{ }\\Omega$", "$0.1\\text{ }\\Omega$"],
    correctIndex: 1,
    explanation:
      "Dynamic resistance $r_d = \\frac{\\Delta V}{\\Delta I} = \\frac{0.8 - 0.7}{(20 - 10) \\times 10^{-3}} = \\frac{0.1}{0.01} = 10\\text{ }\\Omega$.",
    difficulty: "Moderate",
    topic: "Diode I-V Characteristics",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-08",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "For an intrinsic semiconductor at $300\\text{ K}$, $n_i = 2 \\times 10^{16}\\text{ m}^{-3}$, electron mobility $\\mu_e = 0.14\\text{ m}^2/\\text{V}\\cdot\\text{s}$, and hole mobility $\\mu_h = 0.06\\text{ m}^2/\\text{V}\\cdot\\text{s}$. What is its electrical conductivity? ($e = 1.6 \\times 10^{-19}\\text{ C}$)",
    options: [
      "$3.2 \\times 10^{-4}\\text{ S/m}$",
      "$6.4 \\times 10^{-3}\\text{ S/m}$",
      "$4.48 \\times 10^{-4}\\text{ S/m}$",
      "$6.4 \\times 10^{-4}\\text{ S/m}$",
    ],
    correctIndex: 3,
    explanation:
      "Conductivity $\\sigma = e n_i (\\mu_e + \\mu_h) = (1.6 \\times 10^{-19})(2 \\times 10^{16})(0.14 + 0.06) = 3.2 \\times 10^{-3} \\times 0.20 = 6.4 \\times 10^{-4}\\text{ S/m}$.",
    difficulty: "Moderate",
    topic: "Semiconductor Conductivity",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-09",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Two silicon diodes (each with a forward barrier voltage drop of $0.7\\text{ V}$ and zero dynamic resistance) are connected in series with a $100\\text{ }\\Omega$ resistor and a $5.4\\text{ V}$ DC battery in forward bias. The current through the resistor is:",
    options: ["$54\\text{ mA}$", "$47\\text{ mA}$", "$40\\text{ mA}$", "$20\\text{ mA}$"],
    correctIndex: 2,
    explanation:
      "Net voltage across the resistor is $V_R = 5.4 - 2(0.7) = 4.0\\text{ V}$. Hence current $I = \\frac{4.0}{100} = 0.04\\text{ A} = 40\\text{ mA}$.",
    difficulty: "Moderate",
    topic: "Diode Circuits",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-10",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A Zener diode with breakdown voltage $V_Z = 6\\text{ V}$ is used as a voltage regulator with a series resistor $R_s = 200\\text{ }\\Omega$ and an unregulated DC input of $10\\text{ V}$. If a load resistor $R_L = 1000\\text{ }\\Omega$ is connected across the Zener diode, what is the Zener current $I_Z$?",
    options: ["$14\\text{ mA}$", "$20\\text{ mA}$", "$6\\text{ mA}$", "$26\\text{ mA}$"],
    correctIndex: 0,
    explanation:
      "Current through $R_s$ is $I = \\frac{10 - 6}{200} = 20\\text{ mA}$. Load current is $I_L = \\frac{6}{1000} = 6\\text{ mA}$. Therefore Zener current $I_Z = I - I_L = 20 - 6 = 14\\text{ mA}$.",
    difficulty: "Moderate",
    topic: "Zener Diode Regulator",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-11",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Two NAND gates are connected so that the output of the first NAND gate (with inputs $A$ and $B$) is fed to both shorted inputs of the second NAND gate. The resulting combination acts as:",
    options: ["OR gate", "AND gate", "NOR gate", "XOR gate"],
    correctIndex: 1,
    explanation:
      "The first NAND gate gives $\\overline{A \\cdot B}$. The second NAND gate with shorted inputs acts as a NOT gate, giving $\\overline{\\overline{A \\cdot B}} = A \\cdot B$, which is an AND gate.",
    difficulty: "Moderate",
    topic: "Logic Gates",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-12",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "The barrier potential of an unbiased silicon $p$-$n$ junction is $0.7\\text{ V}$ and the width of the depletion layer is $0.5\\text{ }\\mu\\text{m}$. The average electric field inside the depletion region is:",
    options: [
      "$3.5 \\times 10^5\\text{ V/m}$",
      "$1.4 \\times 10^5\\text{ V/m}$",
      "$7.0 \\times 10^5\\text{ V/m}$",
      "$1.4 \\times 10^6\\text{ V/m}$",
    ],
    correctIndex: 3,
    explanation:
      "Average electric field $E = \\frac{V_0}{d} = \\frac{0.7}{0.5 \\times 10^{-6}} = 1.4 \\times 10^6\\text{ V/m}$.",
    difficulty: "Moderate",
    topic: "Depletion Region Field",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-13",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Two ideal diodes $D_1$ and $D_2$ are connected in parallel branches across a $10\\text{ V}$ DC battery with a common $50\\text{ }\\Omega$ resistor in series with the battery. Branch 1 contains $D_1$ (forward biased) in series with a $50\\text{ }\\Omega$ resistor, while Branch 2 contains $D_2$ (reverse biased) in series with a $100\\text{ }\\Omega$ resistor. What is the current drawn from the battery?",
    options: ["$0.2\\text{ A}$", "$0.15\\text{ A}$", "$0.1\\text{ A}$", "$0.3\\text{ A}$"],
    correctIndex: 2,
    explanation:
      "The reverse-biased ideal diode $D_2$ acts as an open circuit, carrying zero current. The forward-biased ideal diode $D_1$ acts as a short circuit, so total series resistance in the active path is $50 + 50 = 100\\text{ }\\Omega$. Thus $I = \\frac{10}{100} = 0.1\\text{ A}$.",
    difficulty: "Tricky",
    topic: "Parallel Diode Network",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-14",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "In a logic circuit, binary inputs $A$ and $B$ are each passed through separate NOT gates, and the inverted outputs are then fed to the inputs of a NOR gate. Which single logic gate is equivalent to this combination?",
    options: ["OR gate", "AND gate", "NAND gate", "NOR gate"],
    correctIndex: 1,
    explanation:
      "The inputs to the NOR gate are $\\bar{A}$ and $\\bar{B}$. The output is $Y = \\overline{\\bar{A} + \\bar{B}} = \\overline{\\bar{A}} \\cdot \\overline{\\bar{B}} = A \\cdot B$ by De Morgan's theorem, which represents an AND gate.",
    difficulty: "Tricky",
    topic: "Logic Gate Equivalence",
    source: "GUJCET 2027 Bank",
  },
  {
    id: "PHY-14-15",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Pure germanium at $300\\text{ K}$ has $n_i = 2 \\times 10^{19}\\text{ m}^{-3}$, $\\mu_e = 0.40\\text{ m}^2/\\text{V}\\cdot\\text{s}$, and $\\mu_h = 0.20\\text{ m}^2/\\text{V}\\cdot\\text{s}$. When doped with arsenic so that $n_e = 3 \\times 10^{22}\\text{ m}^{-3}$, the approximate ratio of the conductivity of the doped sample to that of the pure sample is:",
    options: ["$1000$", "$1500$", "$500$", "$3000$"],
    correctIndex: 0,
    explanation:
      "For the doped sample, $n_h = n_i^2/n_e \\approx 1.33 \\times 10^{16}\\text{ m}^{-3} \\ll n_e$, so $\\sigma_{\\text{doped}} \\approx e n_e \\mu_e$. For the pure sample, $\\sigma_{\\text{pure}} = e n_i (\\mu_e + \\mu_h)$. Thus $\\frac{\\sigma_{\\text{doped}}}{\\sigma_{\\text{pure}}} \\approx \\frac{3 \\times 10^{22} \\times 0.40}{2 \\times 10^{19} \\times (0.40 + 0.20)} = \\frac{1.2 \\times 10^{22}}{1.2 \\times 10^{19}} = 1000$.",
    difficulty: "Tricky",
    topic: "Conductivity Ratio on Doping",
    source: "GUJCET 2027 Bank",
  },
];
