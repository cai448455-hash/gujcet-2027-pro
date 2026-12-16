import { Question } from '../../types/exam';

export const DAY1_PHY_11_14: Question[] = [
  // =========================================================================
  // Chapter 11: Dual Nature of Radiation and Matter (phy-11) — 25 Questions
  // =========================================================================
  {
    id: "D1-PHY-11-01",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "The threshold frequency of a photosensitive metal is $8.0 \\times 10^{14}\\text{ Hz}$. Taking $h = 6.6 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$ and $e = 1.6 \\times 10^{-19}\\text{ C}$, the work function of the metal is:",
    options: [
      "$1.65\\text{ eV}$",
      "$3.30\\text{ eV}$",
      "$4.95\\text{ eV}$",
      "$6.60\\text{ eV}$",
    ],
    correctIndex: 1,
    explanation:
      "Work function $\\phi_0 = h\\nu_0 = \\frac{6.6 \\times 10^{-34} \\times 8.0 \\times 10^{14}}{1.6 \\times 10^{-19}}\\text{ eV} = 3.30\\text{ eV}$.",
    difficulty: "Easy",
    topic: "Work Function",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-11-02",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "In a photoelectric experiment, the stopping potential $V_0$ is plotted along the vertical axis against the frequency $\\nu$ of incident radiation along the horizontal axis. The slope of the resulting straight line is:",
    options: [
      "$\\frac{h}{e}$, independent of the emitter metal",
      "$\\frac{h}{e}$, dependent on the emitter metal",
      "$\\frac{e}{h}$, independent of the emitter metal",
      "$h$, proportional to the work function",
    ],
    correctIndex: 0,
    explanation:
      "From Einstein's photoelectric equation, $eV_0 = h\\nu - \\phi_0 \\implies V_0 = \\frac{h}{e}\\nu - \\frac{\\phi_0}{e}$. Hence the slope is $\\frac{h}{e}$, a universal constant independent of the metal.",
    difficulty: "Easy",
    topic: "Stopping Potential Graph",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-03",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Which electron emission process involves pulling electrons out of a cold metal surface by applying a very strong electric field of the order of $10^8\\text{ V/m}$?",
    options: [
      "Thermionic emission",
      "Photoelectric emission",
      "Field emission",
      "Secondary emission",
    ],
    correctIndex: 2,
    explanation:
      "Field emission occurs when a strong external electric field ($\\sim 10^8\\text{ V/m}$) lowers the surface potential barrier enough for electrons to escape from a metal.",
    difficulty: "Easy",
    topic: "Electron Emission",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-11-04",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "When a beam of monochromatic light travels from vacuum into a glass slab of refractive index $1.5$, which property of its photons remains unchanged?",
    options: ["Wavelength", "Speed", "Wave number", "Energy"],
    correctIndex: 3,
    explanation:
      "The frequency $\\nu$ of light does not change upon refraction into another medium, so the photon energy $E = h\\nu$ remains unchanged while speed and wavelength decrease.",
    difficulty: "Easy",
    topic: "Photon Properties",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-05",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A point source of monochromatic light is kept at a distance $r$ from a photocell, producing a saturation photocurrent $I$. If the source is moved to a distance $3r$ without changing its frequency, the new saturation photocurrent is:",
    options: ["$I/3$", "$I/9$", "$3I$", "$9I$"],
    correctIndex: 1,
    explanation:
      "For a point source, intensity varies as $1/r^2$. Increasing the distance from $r$ to $3r$ reduces intensity (and hence photon flux and saturation photocurrent) by a factor of $3^2 = 9$, giving $I/9$.",
    difficulty: "Moderate",
    topic: "Photoelectric Current",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-11-06",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Monochromatic light of frequency $\\nu > \\nu_0$ is incident on a photosensitive cathode. If the intensity of the incident light is doubled while keeping $\\nu$ constant, then:",
    options: [
      "Both stopping potential and saturation current double",
      "Stopping potential doubles and saturation current stays constant",
      "Stopping potential stays constant and saturation current doubles",
      "Both stopping potential and saturation current stay constant",
    ],
    correctIndex: 2,
    explanation:
      "Stopping potential depends only on frequency and work function ($eV_0 = h\\nu - \\phi_0$), so it remains unchanged. Doubling intensity doubles the number of incident photons per second, doubling the saturation photocurrent.",
    difficulty: "Easy",
    topic: "Intensity Dependence",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-11-07",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Monochromatic radiation of wavelength $248\\text{ nm}$ falls on a metal plate of work function $2.8\\text{ eV}$. Taking $hc = 1240\\text{ eV}\\cdot\\text{nm}$, the stopping potential is:",
    options: ["$1.1\\text{ V}$", "$2.2\\text{ V}$", "$2.8\\text{ V}$", "$5.0\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "Incident photon energy $E = \\frac{1240}{248} = 5.0\\text{ eV}$. From $eV_0 = E - \\phi_0 = 5.0 - 2.8 = 2.2\\text{ eV}$, the stopping potential is $V_0 = 2.2\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Einstein's Photoelectric Equation",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-08",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "What is the linear momentum of a photon of wavelength $663\\text{ nm}$? ($h = 6.63 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$)",
    options: [
      "$1.0 \\times 10^{-27}\\text{ kg}\\cdot\\text{m/s}$",
      "$1.0 \\times 10^{-28}\\text{ kg}\\cdot\\text{m/s}$",
      "$3.0 \\times 10^{-27}\\text{ kg}\\cdot\\text{m/s}$",
      "$6.63 \\times 10^{-27}\\text{ kg}\\cdot\\text{m/s}$",
    ],
    correctIndex: 0,
    explanation:
      "Photon momentum $p = \\frac{h}{\\lambda} = \\frac{6.63 \\times 10^{-34}}{663 \\times 10^{-9}} = 1.0 \\times 10^{-27}\\text{ kg}\\cdot\\text{m/s}$.",
    difficulty: "Moderate",
    topic: "Photon Momentum",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-11-09",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A $20\\text{ W}$ monochromatic light source emits photons of energy $4.0\\text{ eV}$ each. Approximately how many photons are emitted per second? ($1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$)",
    options: [
      "$3.125 \\times 10^{18}$",
      "$1.25 \\times 10^{19}$",
      "$3.125 \\times 10^{19}$",
      "$6.25 \\times 10^{19}$",
    ],
    correctIndex: 2,
    explanation:
      "Energy of one photon $E = 4.0 \\times 1.6 \\times 10^{-19} = 6.4 \\times 10^{-19}\\text{ J}$. Number of photons emitted per second $= \\frac{P}{E} = \\frac{20}{6.4 \\times 10^{-19}} = 3.125 \\times 10^{19}$.",
    difficulty: "Moderate",
    topic: "Photon Flux",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-10",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "An electron is accelerated from rest through a potential difference of $400\\text{ V}$. Its de Broglie wavelength is approximately:",
    options: [
      "$6.14\\text{ \\AA}$",
      "$1.23\\text{ \\AA}$",
      "$0.307\\text{ \\AA}$",
      "$0.614\\text{ \\AA}$",
    ],
    correctIndex: 3,
    explanation:
      "For an electron accelerated through potential $V$, $\\lambda \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA} = \\frac{12.27}{\\sqrt{400}} = \\frac{12.27}{20} \\approx 0.614\\text{ \\AA}$.",
    difficulty: "Moderate",
    topic: "de Broglie Wavelength of Electron",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-11-11",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A proton and an $\\alpha$-particle are accelerated from rest through the same potential difference $V$. The ratio of their de Broglie wavelengths $\\lambda_p : \\lambda_\\alpha$ is:",
    options: ["$2\\sqrt{2} : 1$", "$2 : 1$", "$4 : 1$", "$1 : 2\\sqrt{2}$"],
    correctIndex: 0,
    explanation:
      "Since $\\lambda = \\frac{h}{\\sqrt{2mqV}}$, for the same $V$ we have $\\frac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{\\frac{m_\\alpha q_\\alpha}{m_p q_p}} = \\sqrt{4 \\times 2} = 2\\sqrt{2} : 1$.",
    difficulty: "Moderate",
    topic: "de Broglie Wavelength Comparison",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-12",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A proton and a deuteron have equal kinetic energies. What is the ratio of their de Broglie wavelengths $\\lambda_p : \\lambda_d$?",
    options: ["$1 : \\sqrt{2}$", "$2 : 1$", "$1 : 2$", "$\\sqrt{2} : 1$"],
    correctIndex: 3,
    explanation:
      "Using $\\lambda = \\frac{h}{\\sqrt{2mK}}$ with equal $K$, $\\lambda \\propto \\frac{1}{\\sqrt{m}}$. Since $m_d = 2m_p$, $\\frac{\\lambda_p}{\\lambda_d} = \\sqrt{\\frac{m_d}{m_p}} = \\sqrt{2} : 1$.",
    difficulty: "Moderate",
    topic: "de Broglie Wavelength & Energy",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-13",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "When light of frequency $1.5\\nu_0$ is incident on a metal of threshold frequency $\\nu_0$, the maximum kinetic energy of emitted photoelectrons is $K$. If the incident frequency is doubled to $3\\nu_0$, the maximum kinetic energy becomes:",
    options: ["$2K$", "$3K$", "$4K$", "$1.5K$"],
    correctIndex: 2,
    explanation:
      "Initially $K = h(1.5\\nu_0 - \\nu_0) = 0.5h\\nu_0$. When the frequency becomes $3\\nu_0$, $K' = h(3\\nu_0 - \\nu_0) = 2h\\nu_0 = 4K$.",
    difficulty: "Tricky",
    topic: "Einstein's Photoelectric Equation",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-14",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "In a photoelectric setup, the stopping potential for emitted electrons is $1.8\\text{ V}$. What is their maximum kinetic energy in joules? ($e = 1.6 \\times 10^{-19}\\text{ C}$)",
    options: [
      "$1.80 \\times 10^{-19}\\text{ J}$",
      "$2.88 \\times 10^{-19}\\text{ J}$",
      "$1.12 \\times 10^{-19}\\text{ J}$",
      "$3.20 \\times 10^{-19}\\text{ J}$",
    ],
    correctIndex: 1,
    explanation:
      "$K_{\\max} = eV_0 = 1.6 \\times 10^{-19} \\times 1.8 = 2.88 \\times 10^{-19}\\text{ J}$.",
    difficulty: "Moderate",
    topic: "Stopping Potential",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-15",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "An electron and a photon both have a de Broglie wavelength of $1.0\\text{ nm}$. Which statement is correct?",
    options: [
      "Both have the same energy, but the electron has greater momentum",
      "Both have the same momentum, and the photon has greater energy than the electron's kinetic energy",
      "Both have the same momentum and the same energy",
      "The photon has greater momentum, while the electron has greater energy",
    ],
    correctIndex: 1,
    explanation:
      "By $p = \\frac{h}{\\lambda}$, equal wavelength implies equal momentum $p$. The photon energy is $E_{\\text{ph}} = pc$, whereas the non-relativistic electron kinetic energy is $K_e = \\frac{p^2}{2m} = \\frac{1}{2}pv \\ll pc$.",
    difficulty: "Tricky",
    topic: "Matter Waves vs Photons",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-11-16",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Among the following alkali metals, which one has the lowest work function ($2.14\\text{ eV}$) and is therefore most sensitive to visible light?",
    options: [
      "Caesium ($\\text{Cs}$)",
      "Sodium ($\\text{Na}$)",
      "Potassium ($\\text{K}$)",
      "Lithium ($\\text{Li}$)",
    ],
    correctIndex: 0,
    explanation:
      "Caesium ($\\text{Cs}$) has the lowest work function ($2.14\\text{ eV}$) among alkali metals, allowing photoelectric emission across a wide part of the visible spectrum.",
    difficulty: "Easy",
    topic: "Work Function of Metals",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-17",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Two metals $A$ and $B$ have work functions $2.2\\text{ eV}$ and $4.4\\text{ eV}$ respectively. When their stopping potential $V_0$ vs incident frequency $\\nu$ graphs are plotted on the same axes:",
    options: [
      "The slope for $A$ is half the slope for $B$",
      "The slope for $A$ is double the slope for $B$",
      "Both lines are parallel, and the threshold frequency of $B$ is double that of $A$",
      "Both lines intersect at the origin",
    ],
    correctIndex: 2,
    explanation:
      "Both lines have the same slope $h/e$, making them parallel. Since $\\phi_0 = h\\nu_0$, $\\phi_{0B} = 2\\phi_{0A}$ implies $\\nu_{0B} = 2\\nu_{0A}$.",
    difficulty: "Moderate",
    topic: "Stopping Potential Graph",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-11-18",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A parallel beam of monochromatic light of power $60\\text{ W}$ is incident normally on a perfectly reflecting mirror. Taking $c = 3 \\times 10^8\\text{ m/s}$, the force exerted by the beam on the mirror is:",
    options: [
      "$2 \\times 10^{-7}\\text{ N}$",
      "$4 \\times 10^{-7}\\text{ N}$",
      "$1 \\times 10^{-7}\\text{ N}$",
      "$8 \\times 10^{-7}\\text{ N}$",
    ],
    correctIndex: 1,
    explanation:
      "For normal incidence on a perfectly reflecting surface, each photon transfers momentum $\\Delta p = \\frac{2E}{c}$. Thus the force is $F = \\frac{2P}{c} = \\frac{2 \\times 60}{3 \\times 10^8} = 4 \\times 10^{-7}\\text{ N}$.",
    difficulty: "Tricky",
    topic: "Radiation Force & Photon Momentum",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-19",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A particle of mass $1\\text{ mg}$ moves with a speed of $3.315\\text{ m/s}$. Taking $h = 6.63 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, its de Broglie wavelength is:",
    options: [
      "$2 \\times 10^{-28}\\text{ m}$",
      "$2 \\times 10^{-31}\\text{ m}$",
      "$5 \\times 10^{-28}\\text{ m}$",
      "$2 \\times 10^{-25}\\text{ m}$",
    ],
    correctIndex: 0,
    explanation:
      "With $m = 10^{-6}\\text{ kg}$, $\\lambda = \\frac{h}{mv} = \\frac{6.63 \\times 10^{-34}}{10^{-6} \\times 3.315} = 2 \\times 10^{-28}\\text{ m}$.",
    difficulty: "Moderate",
    topic: "de Broglie Wavelength",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-11-20",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Radiations of wavelengths $300\\text{ nm}$, $400\\text{ nm}$, and $600\\text{ nm}$ are separately incident on a metal surface of work function $2.5\\text{ eV}$. Taking $hc = 1240\\text{ eV}\\cdot\\text{nm}$, photoelectric emission will occur for:",
    options: [
      "$300\\text{ nm}$ only",
      "$600\\text{ nm}$ only",
      "$300\\text{ nm}$ and $400\\text{ nm}$ only",
      "All three wavelengths",
    ],
    correctIndex: 2,
    explanation:
      "Photon energies are $E_{300} = \\frac{1240}{300} = 4.13\\text{ eV}$, $E_{400} = \\frac{1240}{400} = 3.10\\text{ eV}$, and $E_{600} = \\frac{1240}{600} = 2.07\\text{ eV}$. Only $300\\text{ nm}$ and $400\\text{ nm}$ exceed $\\phi_0 = 2.5\\text{ eV}$.",
    difficulty: "Moderate",
    topic: "Threshold Wavelength Condition",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-21",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "If the kinetic energy of a free electron is increased by $300\\%$, its de Broglie wavelength:",
    options: [
      "Increases by $50\\%$",
      "Decreases by $75\\%$",
      "Decreases by $25\\%$",
      "Decreases by $50\\%$",
    ],
    correctIndex: 3,
    explanation:
      "A $300\\%$ increase gives $K' = K + 3K = 4K$. Since $\\lambda \\propto \\frac{1}{\\sqrt{K}}$, $\\lambda' = \\frac{\\lambda}{\\sqrt{4}} = \\frac{\\lambda}{2}$, which is a $50\\%$ decrease.",
    difficulty: "Tricky",
    topic: "de Broglie Wavelength Scaling",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-22",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "In the photoelectric effect, when radiation above the threshold frequency strikes a metal surface, the time lag between incidence of light and emission of photoelectrons is of the order of:",
    options: [
      "$10^{-9}\\text{ s}$ or less",
      "$10^{-3}\\text{ s}$",
      "$10^{-1}\\text{ s}$",
      "$1\\text{ s}$",
    ],
    correctIndex: 0,
    explanation:
      "Photoelectric emission is an instantaneous one-to-one photon-electron interaction, taking place in $10^{-9}\\text{ s}$ or less regardless of light intensity.",
    difficulty: "Easy",
    topic: "Photoelectric Effect Characteristics",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-11-23",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "The de Broglie wavelength $\\lambda$ of a thermal neutron of mass $m$ at absolute temperature $T$, having average kinetic energy $K = \\frac{3}{2}k_B T$, is:",
    options: [
      "$\\frac{h}{\\sqrt{2mk_B T}}$",
      "$\\frac{h}{\\sqrt{3mk_B T}}$",
      "$\\frac{h}{3mk_B T}$",
      "$\\frac{h}{\\sqrt{mk_B T}}$",
    ],
    correctIndex: 1,
    explanation:
      "Substituting $K = \\frac{3}{2}k_B T$ into $\\lambda = \\frac{h}{\\sqrt{2mK}}$ gives $\\lambda = \\frac{h}{\\sqrt{2m(\\frac{3}{2}k_B T)}} = \\frac{h}{\\sqrt{3mk_B T}}$.",
    difficulty: "Moderate",
    topic: "Thermal Neutron Wavelength",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-11-24",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "When light of wavelength $\\lambda$ falls on a metal surface, the stopping potential is $V$. When light of wavelength $2\\lambda$ falls on the same surface, the stopping potential drops to $V/4$. The threshold wavelength $\\lambda_0$ of the metal is:",
    options: ["$2\\lambda$", "$4\\lambda$", "$\\frac{3}{2}\\lambda$", "$3\\lambda$"],
    correctIndex: 3,
    explanation:
      "We have $eV = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$ and $\\frac{eV}{4} = hc\\left(\\frac{1}{2\\lambda} - \\frac{1}{\\lambda_0}\\right)$. Multiplying the second equation by $4$ and equating gives $\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0} = \\frac{2}{\\lambda} - \\frac{4}{\\lambda_0} \\implies \\frac{3}{\\lambda_0} = \\frac{1}{\\lambda} \\implies \\lambda_0 = 3\\lambda$.",
    difficulty: "Tricky",
    topic: "Threshold Wavelength Calculation",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-11-25",
    subject: "physics",
    chapterId: "phy-11",
    question: "Which of the following statements about photons is INCORRECT?",
    options: [
      "A photon is electrically neutral and is not deflected by electric or magnetic fields",
      "The rest mass of a photon is zero",
      "In a photon-electron collision, total energy and total momentum are conserved",
      "The energy of an individual photon increases when the intensity of light increases",
    ],
    correctIndex: 3,
    explanation:
      "Individual photon energy $E = h\\nu$ depends only on frequency $\\nu$, not on intensity. Increasing intensity at constant frequency increases the number of photons per unit area per second.",
    difficulty: "Easy",
    topic: "Photon Picture of Light",
    source: "Self-Made GUJCET 2027 Daily",
  },

  // =========================================================================
  // Chapter 12: Atoms (phy-12) — 25 Questions
  // =========================================================================
  {
    id: "D1-PHY-12-01",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In Rutherford's $\\alpha$-particle scattering experiment, the number of $\\alpha$-particles $N(\\theta)$ scattered at an angle $\\theta$ is proportional to:",
    options: [
      "$\\sin^4(\\theta/2)$",
      "$\\frac{1}{\\sin^2(\\theta/2)}$",
      "$\\frac{1}{\\sin^4(\\theta/2)}$",
      "$\\cos^4(\\theta/2)$",
    ],
    correctIndex: 2,
    explanation:
      "According to Rutherford's scattering formula, the number of scattered $\\alpha$-particles per unit area at scattering angle $\\theta$ varies as $N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}$.",
    difficulty: "Easy",
    topic: "Rutherford Alpha-Scattering",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-12-02",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "An $\\alpha$-particle of kinetic energy $K$ moves head-on toward a stationary target nucleus of atomic number $Z$. The distance of closest approach $r_0$ is proportional to:",
    options: ["$\\frac{Z}{K}$", "$\\frac{K}{Z}$", "$Z K$", "$\\frac{Z}{K^2}$"],
    correctIndex: 0,
    explanation:
      "At closest approach, $K = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(2e)(Ze)}{r_0}$, which yields $r_0 = \\frac{2Ze^2}{4\\pi\\varepsilon_0 K} \\propto \\frac{Z}{K}$.",
    difficulty: "Moderate",
    topic: "Distance of Closest Approach",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-12-03",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In Rutherford's $\\alpha$-particle scattering experiment, what is the scattering angle $\\theta$ when the impact parameter $b = 0$?",
    options: ["$0^\\circ$", "$45^\\circ$", "$90^\\circ$", "$180^\\circ$"],
    correctIndex: 3,
    explanation:
      "Impact parameter $b \\propto \\cot(\\theta/2)$. When $b = 0$ (head-on collision), $\\cot(\\theta/2) = 0 \\implies \\theta/2 = 90^\\circ \\implies \\theta = 180^\\circ$ (the $\\alpha$-particle rebounds straight back).",
    difficulty: "Easy",
    topic: "Impact Parameter",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-04",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "According to Bohr's second postulate, the orbital angular momentum $L$ of an electron in the $n$-th stationary orbit of a hydrogen atom is quantized as:",
    options: [
      "$\\frac{nh}{\\pi}$",
      "$\\frac{nh}{2\\pi}$",
      "$\\frac{n^2 h}{2\\pi}$",
      "$\\frac{h}{2\\pi n}$",
    ],
    correctIndex: 1,
    explanation:
      "Bohr postulated that an electron revolves only in orbits where its angular momentum is an integral multiple of $\\frac{h}{2\\pi}$, i.e., $L = \\frac{nh}{2\\pi}$ ($n = 1, 2, 3, \\dots$).",
    difficulty: "Easy",
    topic: "Bohr's Postulates",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-12-05",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Given that the first Bohr radius of hydrogen ($Z=1, n=1$) is $r_0 = 0.53\\text{ \\AA}$, what is the radius of the second orbit ($n = 2$) of a singly ionized helium atom ($\\text{He}^+$, $Z = 2$)?",
    options: [
      "$0.265\\text{ \\AA}$",
      "$0.53\\text{ \\AA}$",
      "$1.06\\text{ \\AA}$",
      "$2.12\\text{ \\AA}$",
    ],
    correctIndex: 2,
    explanation:
      "For a hydrogen-like ion, $r_n = r_0 \\frac{n^2}{Z}$. For $\\text{He}^+$ ($Z=2$) and $n=2$, $r_2 = 0.53 \\times \\frac{2^2}{2} = 1.06\\text{ \\AA}$.",
    difficulty: "Moderate",
    topic: "Bohr Radius",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-06",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In the ground state of a hydrogen atom, the total energy of the electron is $-13.6\\text{ eV}$. What are its kinetic energy $K$ and electrostatic potential energy $U$, respectively?",
    options: [
      "$+13.6\\text{ eV},\\; -27.2\\text{ eV}$",
      "$-13.6\\text{ eV},\\; +27.2\\text{ eV}$",
      "$+27.2\\text{ eV},\\; -13.6\\text{ eV}$",
      "$+13.6\\text{ eV},\\; -13.6\\text{ eV}$",
    ],
    correctIndex: 0,
    explanation:
      "In a circular Bohr orbit, $K = -E = +13.6\\text{ eV}$ and $U = 2E = -27.2\\text{ eV}$ (so $K + U = -13.6\\text{ eV}$).",
    difficulty: "Easy",
    topic: "Energy in Bohr Orbit",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-12-07",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "If the orbital speed of the electron in the first Bohr orbit ($n=1$) of a hydrogen atom is $v_1$, then its speed in the third Bohr orbit ($n=3$) is:",
    options: ["$3v_1$", "$9v_1$", "$v_1/9$", "$v_1/3$"],
    correctIndex: 3,
    explanation:
      "The orbital speed of the electron in the $n$-th Bohr orbit of hydrogen is $v_n = \\frac{v_1}{n}$. Thus for $n = 3$, $v_3 = v_1/3$.",
    difficulty: "Moderate",
    topic: "Electron Speed in Bohr Orbit",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-08",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In the Bohr model of the hydrogen atom, how does the time period $T_n$ of revolution of the electron in the $n$-th orbit depend on the principal quantum number $n$?",
    options: [
      "$T_n \\propto n$",
      "$T_n \\propto n^2$",
      "$T_n \\propto n^3$",
      "$T_n \\propto n^{-3}$",
    ],
    correctIndex: 2,
    explanation:
      "Time period $T_n = \\frac{2\\pi r_n}{v_n}$. Since $r_n \\propto n^2$ and $v_n \\propto \\frac{1}{n}$, we obtain $T_n \\propto \\frac{n^2}{1/n} = n^3$.",
    difficulty: "Moderate",
    topic: "Time Period in Bohr Orbit",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-12-09",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "An electron in a hydrogen atom makes a transition from the $n = 4$ state to the $n = 2$ state. The energy of the emitted photon is:",
    options: ["$1.89\\text{ eV}$", "$2.55\\text{ eV}$", "$3.40\\text{ eV}$", "$10.2\\text{ eV}$"],
    correctIndex: 1,
    explanation:
      "$E_n = -\\frac{13.6}{n^2}\\text{ eV}$, so $E_4 = -0.85\\text{ eV}$ and $E_2 = -3.40\\text{ eV}$. Thus $\\Delta E = E_4 - E_2 = -0.85 - (-3.40) = 2.55\\text{ eV}$.",
    difficulty: "Moderate",
    topic: "Energy Level Transitions",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-10",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Which spectral series of the hydrogen atom lies entirely in the ultraviolet region of the electromagnetic spectrum?",
    options: [
      "Lyman series",
      "Balmer series",
      "Paschen series",
      "Brackett series",
    ],
    correctIndex: 0,
    explanation:
      "Transitions ending at $n = 1$ constitute the Lyman series, whose photon energies ($10.2\\text{ eV}$ to $13.6\\text{ eV}$) correspond to the ultraviolet region.",
    difficulty: "Easy",
    topic: "Hydrogen Spectral Series",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-12-11",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "What is the ratio of the shortest wavelength to the longest wavelength in the Balmer series of the hydrogen spectrum?",
    options: ["$9 : 5$", "$5 : 9$", "$4 : 9$", "$5 : 36$"],
    correctIndex: 1,
    explanation:
      "For Balmer series ($n_f = 2$): $\\frac{1}{\\lambda_{\\min}} = R\\left(\\frac{1}{4} - 0\\right) = \\frac{R}{4} \\implies \\lambda_{\\min} = \\frac{4}{R}$; and $\\frac{1}{\\lambda_{\\max}} = R\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = \\frac{5R}{36} \\implies \\lambda_{\\max} = \\frac{36}{5R}$. Hence $\\frac{\\lambda_{\\min}}{\\lambda_{\\max}} = \\frac{4}{R} \\times \\frac{5R}{36} = \\frac{5}{9}$.",
    difficulty: "Moderate",
    topic: "Balmer Series Wavelengths",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-12-12",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "A hydrogen atom is excited to the $n = 4$ energy level. What is the maximum number of distinct emission spectral lines that can be observed during its de-excitation to the ground state?",
    options: ["$3$", "$4$", "$6$", "$10$"],
    correctIndex: 2,
    explanation:
      "The maximum number of distinct spectral lines from level $n$ to $1$ is $\\frac{n(n - 1)}{2} = \\frac{4 \\times 3}{2} = 6$.",
    difficulty: "Moderate",
    topic: "Spectral Line Transitions",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-13",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "The minimum energy required to remove the electron from the first excited state ($n = 2$) of a hydrogen atom is:",
    options: ["$13.6\\text{ eV}$", "$10.2\\text{ eV}$", "$1.51\\text{ eV}$", "$3.4\\text{ eV}$"],
    correctIndex: 3,
    explanation:
      "In the $n = 2$ state, $E_2 = -\\frac{13.6}{2^2} = -3.4\\text{ eV}$. Thus $+3.4\\text{ eV}$ is required to ionize the atom ($E_\\infty = 0$).",
    difficulty: "Easy",
    topic: "Ionization Energy",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-14",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "According to de Broglie's explanation of Bohr's quantization condition, how many complete de Broglie wavelengths fit along the circumference of the $n = 3$ stationary orbit of hydrogen?",
    options: ["$3$", "$6$", "$9$", "$1$"],
    correctIndex: 0,
    explanation:
      "Standing matter waves require $2\\pi r_n = n\\lambda$. For the $n = 3$ orbit, exactly $3$ complete de Broglie wavelengths fit around the circumference.",
    difficulty: "Moderate",
    topic: "de Broglie Explanation of Quantization",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-12-15",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "The ground-state ionization energy of a hydrogen atom is $13.6\\text{ eV}$. What is the ground-state ionization energy of a singly ionized helium atom ($\\text{He}^+$)?",
    options: ["$13.6\\text{ eV}$", "$27.2\\text{ eV}$", "$122.4\\text{ eV}$", "$54.4\\text{ eV}$"],
    correctIndex: 3,
    explanation:
      "For a hydrogen-like ion of atomic number $Z$, ground-state ionization energy is $13.6 Z^2\\text{ eV}$. For $\\text{He}^+$ ($Z = 2$), $E = 13.6 \\times 2^2 = 54.4\\text{ eV}$.",
    difficulty: "Tricky",
    topic: "Hydrogen-Like Ions",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-16",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "If the wavelength of the first line of the Lyman series ($n = 2 \\to n = 1$) in hydrogen is $\\lambda$, then the wavelength of the first line of the Balmer series ($n = 3 \\to n = 2$) is:",
    options: [
      "$\\frac{5}{27}\\lambda$",
      "$\\frac{27}{5}\\lambda$",
      "$\\frac{9}{4}\\lambda$",
      "$\\frac{32}{5}\\lambda$",
    ],
    correctIndex: 1,
    explanation:
      "$\\frac{1}{\\lambda} = R\\left(1 - \\frac{1}{4}\\right) = \\frac{3R}{4}$ and $\\frac{1}{\\lambda_B} = R\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = \\frac{5R}{36}$. Dividing gives $\\frac{\\lambda_B}{\\lambda} = \\frac{3R/4}{5R/36} = \\frac{27}{5} \\implies \\lambda_B = \\frac{27}{5}\\lambda$.",
    difficulty: "Moderate",
    topic: "Rydberg Formula",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-12-17",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In a hydrogen atom, an electron of charge $e$ revolves in a circular orbit of radius $r$ with speed $v$. The equivalent electric current due to its orbital motion is:",
    options: [
      "$\\frac{ev}{2\\pi r}$",
      "$\\frac{2\\pi e r}{v}$",
      "$\\frac{ev}{\\pi r}$",
      "$\\frac{e}{2\\pi r v}$",
    ],
    correctIndex: 0,
    explanation:
      "Time period of revolution $T = \\frac{2\\pi r}{v}$. Hence equivalent current $I = \\frac{e}{T} = \\frac{ev}{2\\pi r}$.",
    difficulty: "Tricky",
    topic: "Orbital Motion & Equivalent Current",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-18",
    subject: "physics",
    chapterId: "phy-12",
    question: "What is the second excitation potential of a hydrogen atom?",
    options: ["$10.2\\text{ V}$", "$13.6\\text{ V}$", "$3.40\\text{ V}$", "$12.09\\text{ V}$"],
    correctIndex: 3,
    explanation:
      "Second excitation corresponds to raising the electron from $n = 1$ to $n = 3$. $\\Delta E = E_3 - E_1 = -1.51 - (-13.6) = 12.09\\text{ eV}$, so the second excitation potential is $12.09\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Excitation Potential",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-19",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "When an electron in a hydrogen atom makes a transition from the $n = 2$ orbit to the $n = 1$ orbit, its de Broglie wavelength:",
    options: [
      "Doubles",
      "Becomes four times",
      "Becomes half",
      "Becomes one-fourth",
    ],
    correctIndex: 2,
    explanation:
      "Since $v_n \\propto \\frac{1}{n}$, moving from $n = 2$ to $n = 1$ doubles the electron's speed ($v_1 = 2v_2$) and momentum ($p_1 = 2p_2$). By $\\lambda = \\frac{h}{p}$, the de Broglie wavelength becomes half.",
    difficulty: "Tricky",
    topic: "de Broglie Wavelength in Bohr Orbits",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-12-20",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In the hydrogen atom, electronic transitions terminating at $n = 3$ produce the Paschen series, which lies in the:",
    options: [
      "Ultraviolet region",
      "Visible region",
      "X-ray region",
      "Infrared region",
    ],
    correctIndex: 3,
    explanation:
      "The Paschen ($n_f = 3$), Brackett ($n_f = 4$), and Pfund ($n_f = 5$) series of hydrogen all lie in the infrared region.",
    difficulty: "Easy",
    topic: "Hydrogen Spectral Series",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-21",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Hydrogen atoms initially in the ground state ($n = 1$) absorb monochromatic photons of energy $12.75\\text{ eV}$. Up to which principal quantum number $n$ are the atoms excited?",
    options: ["$n = 2$", "$n = 4$", "$n = 3$", "$n = 5$"],
    correctIndex: 1,
    explanation:
      "After absorbing $12.75\\text{ eV}$, the energy becomes $E_n = -13.6 + 12.75 = -0.85\\text{ eV}$. Since $E_n = -\\frac{13.6}{n^2}$, we get $n^2 = \\frac{13.6}{0.85} = 16 \\implies n = 4$.",
    difficulty: "Moderate",
    topic: "Photon Absorption & Energy Levels",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-22",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "An $\\alpha$-particle of kinetic energy $5.0\\text{ MeV}$ undergoes a head-on ($180^\\circ$) collision with a stationary gold nucleus ($Z = 79$). Taking $\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$ and $e = 1.6 \\times 10^{-19}\\text{ C}$, the distance of closest approach is approximately:",
    options: [
      "$4.55 \\times 10^{-14}\\text{ m}$",
      "$2.28 \\times 10^{-14}\\text{ m}$",
      "$9.10 \\times 10^{-14}\\text{ m}$",
      "$4.55 \\times 10^{-12}\\text{ m}$",
    ],
    correctIndex: 0,
    explanation:
      "$r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K} = \\frac{9 \\times 10^9 \\times 2 \\times 79 \\times (1.6 \\times 10^{-19})^2}{5.0 \\times 10^6 \\times 1.6 \\times 10^{-19}} = \\frac{1422 \\times 1.6 \\times 10^{-16}}{5.0} \\approx 4.55 \\times 10^{-14}\\text{ m}$.",
    difficulty: "Tricky",
    topic: "Distance of Closest Approach",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-23",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Which of the following was a major limitation of Rutherford's planetary nuclear model of the atom?",
    options: [
      "It could not explain large-angle scattering of $\\alpha$-particles",
      "It placed the positive charge in a tiny central core",
      "It could not explain the stability of the atom and discrete line spectra",
      "It assumed electrons are much heavier than protons",
    ],
    correctIndex: 2,
    explanation:
      "According to classical electromagnetism, an accelerating orbiting electron must continuously radiate energy and spiral into the nucleus, producing a continuous spectrum—contradicting observed atomic stability and line spectra.",
    difficulty: "Easy",
    topic: "Limitations of Rutherford Model",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-12-24",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Using the Rydberg constant $R = 1.097 \\times 10^7\\text{ m}^{-1}$, the shortest wavelength (series limit) in the Lyman series of hydrogen is approximately:",
    options: [
      "$121.6\\text{ nm}$",
      "$364.6\\text{ nm}$",
      "$656.3\\text{ nm}$",
      "$91.2\\text{ nm}$",
    ],
    correctIndex: 3,
    explanation:
      "For the Lyman series limit ($n_i = \\infty \\to n_f = 1$), $\\frac{1}{\\lambda_{\\min}} = R\\left(1 - 0\\right) = R \\implies \\lambda_{\\min} = \\frac{1}{1.097 \\times 10^7} \\approx 9.12 \\times 10^{-8}\\text{ m} = 91.2\\text{ nm}$.",
    difficulty: "Moderate",
    topic: "Series Limit Wavelength",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-12-25",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "How does the orbital magnetic dipole moment $\\mu_n$ of an electron in the $n$-th Bohr orbit of a hydrogen atom depend on the principal quantum number $n$?",
    options: ["$n^2$", "$n$", "$1/n$", "$1/n^2$"],
    correctIndex: 1,
    explanation:
      "The orbital magnetic moment is $\\mu = I A = \\left(\\frac{ev}{2\\pi r}\\right)(\\pi r^2) = \\frac{evr}{2} = \\frac{e}{2m}L$. Since $L = \\frac{nh}{2\\pi}$, $\\mu_n \\propto n$.",
    difficulty: "Tricky",
    topic: "Magnetic Moment of Bohr Electron",
    source: "Self-Made GUJCET 2027 Daily",
  },

  // =========================================================================
  // Chapter 13: Nuclei (phy-13) — 25 Questions
  // =========================================================================
  {
    id: "D1-PHY-13-01",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "The nuclei $^{13}_{6}\\text{C}$ and $^{14}_{7}\\text{N}$ are classified as:",
    options: ["Isotopes", "Isobars", "Isotones", "Isomers"],
    correctIndex: 2,
    explanation:
      "For $^{13}_{6}\\text{C}$, neutron number $N = 13 - 6 = 7$. For $^{14}_{7}\\text{N}$, $N = 14 - 7 = 7$. Nuclei with the same number of neutrons are called isotones.",
    difficulty: "Easy",
    topic: "Classification of Nuclei",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-13-02",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "If the nuclear radius of $^{27}_{13}\\text{Al}$ is $3.6\\text{ fm}$, what is the approximate radius of a nucleus with mass number $A = 125$?",
    options: ["$4.8\\text{ fm}$", "$6.0\\text{ fm}$", "$7.2\\text{ fm}$", "$16.7\\text{ fm}$"],
    correctIndex: 1,
    explanation:
      "Using $R = R_0 A^{1/3}$, $\\frac{R_2}{R_1} = \\left(\\frac{125}{27}\\right)^{1/3} = \\frac{5}{3}$. Therefore $R_2 = 3.6 \\times \\frac{5}{3} = 6.0\\text{ fm}$.",
    difficulty: "Easy",
    topic: "Nuclear Radius",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-13-03",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "What is the ratio of the nuclear mass density of $^{16}_{8}\\text{O}$ to that of $^{56}_{26}\\text{Fe}$?",
    options: ["$1 : 1$", "$2 : 7$", "$8 : 26$", "$16 : 56$"],
    correctIndex: 0,
    explanation:
      "Since nuclear volume $V = \\frac{4}{3}\\pi R_0^3 A$ and nuclear mass $M \\approx m A$, nuclear density $\\rho = \\frac{M}{V} \\approx \\frac{3m}{4\\pi R_0^3}$ is independent of mass number $A$. Thus the ratio is $1 : 1$.",
    difficulty: "Easy",
    topic: "Nuclear Density",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-04",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "What is the ratio of the nuclear volume of a nucleus with mass number $A = 125$ to that of a nucleus with mass number $A = 25$?",
    options: ["$5^{1/3} : 1$", "$25 : 1$", "$125 : 1$", "$5 : 1$"],
    correctIndex: 3,
    explanation:
      "Since $R = R_0 A^{1/3}$, nuclear volume $V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi R_0^3 A \\propto A$. Hence $\\frac{V_1}{V_2} = \\frac{125}{25} = 5 : 1$.",
    difficulty: "Moderate",
    topic: "Nuclear Volume",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-13-05",
    subject: "physics",
    chapterId: "phy-13",
    question: "The energy equivalent of $1\\text{ g}$ of matter is:",
    options: [
      "$9 \\times 10^{13}\\text{ J}$",
      "$9 \\times 10^{16}\\text{ J}$",
      "$3 \\times 10^{13}\\text{ J}$",
      "$9 \\times 10^{10}\\text{ J}$",
    ],
    correctIndex: 0,
    explanation:
      "By Einstein's mass-energy relation $E = mc^2 = (10^{-3}\\text{ kg})(3 \\times 10^8\\text{ m/s})^2 = 9 \\times 10^{13}\\text{ J}$.",
    difficulty: "Easy",
    topic: "Mass-Energy Equivalence",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-06",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "The energy equivalent of $1\\text{ atomic mass unit}$ ($1\\text{ u}$) is approximately:",
    options: [
      "$0.511\\text{ MeV}$",
      "$931.5\\text{ MeV}$",
      "$93.15\\text{ MeV}$",
      "$13.6\\text{ eV}$",
    ],
    correctIndex: 1,
    explanation:
      "$1\\text{ u} = 1.6605 \\times 10^{-27}\\text{ kg}$, whose energy equivalent $\\Delta m c^2$ is approximately $1.492 \\times 10^{-10}\\text{ J} \\approx 931.5\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Mass-Energy Equivalence",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-13-07",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "The nuclear mass of $^{4}_{2}\\text{He}$ is $4.0015\\text{ u}$. Given $m_p = 1.0073\\text{ u}$, $m_n = 1.0087\\text{ u}$, and $1\\text{ u} = 931.5\\text{ MeV}/c^2$, the binding energy of $^{4}_{2}\\text{He}$ is approximately:",
    options: [
      "$7.10\\text{ MeV}$",
      "$14.20\\text{ MeV}$",
      "$28.41\\text{ MeV}$",
      "$56.82\\text{ MeV}$",
    ],
    correctIndex: 2,
    explanation:
      "Mass defect $\\Delta m = 2(1.0073) + 2(1.0087) - 4.0015 = 4.0320 - 4.0015 = 0.0305\\text{ u}$. Binding energy $= 0.0305 \\times 931.5 \\approx 28.41\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Mass Defect & Binding Energy",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-08",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "The binding energy per nucleon of $^{12}_{6}\\text{C}$ is $7.68\\text{ MeV}$ and that of $^{4}_{2}\\text{He}$ is $7.07\\text{ MeV}$. The minimum energy required to split a $^{12}_{6}\\text{C}$ nucleus into three $^{4}_{2}\\text{He}$ nuclei is:",
    options: [
      "$0.61\\text{ MeV}$",
      "$2.44\\text{ MeV}$",
      "$14.75\\text{ MeV}$",
      "$7.32\\text{ MeV}$",
    ],
    correctIndex: 3,
    explanation:
      "Total binding energy of $^{12}\\text{C}$ is $12 \\times 7.68 = 92.16\\text{ MeV}$, and of three $^{4}\\text{He}$ nuclei is $3 \\times (4 \\times 7.07) = 84.84\\text{ MeV}$. Energy required $= 92.16 - 84.84 = 7.32\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Binding Energy Calculations",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-13-09",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In the curve of binding energy per nucleon versus mass number $A$, the maximum binding energy per nucleon (about $8.75\\text{ MeV}$) occurs near:",
    options: ["$A = 4$", "$A = 56$", "$A = 120$", "$A = 238$"],
    correctIndex: 1,
    explanation:
      "The binding energy per nucleon peaks at $8.75\\text{ MeV}$ for $^{56}_{26}\\text{Fe}$ ($A = 56$), making iron-56 one of the most tightly bound nuclei.",
    difficulty: "Easy",
    topic: "Binding Energy Curve",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-10",
    subject: "physics",
    chapterId: "phy-13",
    question: "Which of the following statements about the nuclear force is INCORRECT?",
    options: [
      "It is much stronger than the electrostatic repulsion between protons inside a nucleus",
      "It is a short-range force that exhibits saturation",
      "The nuclear force between two protons is markedly different in strength from that between two neutrons",
      "It is charge-independent",
    ],
    correctIndex: 2,
    explanation:
      "The nuclear force is charge-independent: the strong nuclear attraction between $p$-$p$, $n$-$n$, and $p$-$n$ pairs at the same separation is approximately equal.",
    difficulty: "Easy",
    topic: "Nuclear Force",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-13-11",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "The potential energy between two nucleons as a function of their separation $r$ reaches its minimum (strongest attraction) at approximately:",
    options: ["$0.8\\text{ fm}$", "$4.0\\text{ fm}$", "$10\\text{ fm}$", "$0.01\\text{ fm}$"],
    correctIndex: 0,
    explanation:
      "For $r < 0.8\\text{ fm}$, the nuclear force becomes strongly repulsive, while for $r > 0.8\\text{ fm}$ it is attractive. Thus potential energy is minimum at $r_0 \\approx 0.8\\text{ fm}$.",
    difficulty: "Moderate",
    topic: "Nuclear Force Potential",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-12",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In the fusion reaction $^{2}_{1}\\text{H} + ^{2}_{1}\\text{H} \\to ^{4}_{2}\\text{He} + Q$, the binding energy per nucleon of $^{2}_{1}\\text{H}$ is $1.1\\text{ MeV}$ and that of $^{4}_{2}\\text{He}$ is $7.0\\text{ MeV}$. The energy $Q$ released is:",
    options: [
      "$5.9\\text{ MeV}$",
      "$11.8\\text{ MeV}$",
      "$23.6\\text{ MeV}$",
      "$32.4\\text{ MeV}$",
    ],
    correctIndex: 2,
    explanation:
      "Initial binding energy $= 2 \\times (2 \\times 1.1) = 4.4\\text{ MeV}$. Final binding energy $= 4 \\times 7.0 = 28.0\\text{ MeV}$. Energy released $Q = 28.0 - 4.4 = 23.6\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Q-Value of Fusion",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-13-13",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A stationary nucleus of mass $M$ splits into two fragments of masses $M_1$ and $M_2$ while releasing kinetic energy $Q > 0$. Which mass relation holds?",
    options: [
      "$M = M_1 + M_2$",
      "$M < M_1 + M_2$",
      "$M - (M_1 + M_2) = Q$",
      "$M > M_1 + M_2$",
    ],
    correctIndex: 3,
    explanation:
      "For an exothermic disintegration ($Q > 0$), part of the parent rest mass converts into kinetic energy: $Q = (M - M_1 - M_2)c^2 > 0$, so $M > M_1 + M_2$.",
    difficulty: "Tricky",
    topic: "Conservation of Mass-Energy",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-14",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A nuclear reactor delivers a constant power of $100\\text{ MW}$ from the fission of $^{235}\\text{U}$. If each fission releases $200\\text{ MeV}$ of energy, how many fissions occur per second? ($1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$)",
    options: [
      "$3.125 \\times 10^{18}$",
      "$6.25 \\times 10^{18}$",
      "$3.125 \\times 10^{16}$",
      "$1.60 \\times 10^{19}$",
    ],
    correctIndex: 0,
    explanation:
      "Energy per fission $= 200 \\times 10^6 \\times 1.6 \\times 10^{-19} = 3.2 \\times 10^{-11}\\text{ J}$. Fission rate $= \\frac{P}{E} = \\frac{100 \\times 10^6}{3.2 \\times 10^{-11}} = 3.125 \\times 10^{18}\\text{ s}^{-1}$.",
    difficulty: "Moderate",
    topic: "Nuclear Fission Power",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-13-15",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "How many protons and neutrons are contained in a $^{238}_{92}\\text{U}$ nucleus?",
    options: [
      "$92$ protons, $238$ neutrons",
      "$146$ protons, $92$ neutrons",
      "$238$ protons, $92$ neutrons",
      "$92$ protons, $146$ neutrons",
    ],
    correctIndex: 3,
    explanation:
      "Atomic number $Z = 92$ gives the number of protons, and neutron number $N = A - Z = 238 - 92 = 146$.",
    difficulty: "Easy",
    topic: "Nuclear Composition",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-16",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In the thermal-neutron-induced fission reaction $^{235}_{92}\\text{U} + ^{1}_{0}\\text{n} \\to ^{144}_{56}\\text{Ba} + ^{89}_{36}\\text{Kr} + x\\,^{1}_{0}\\text{n}$, the value of $x$ is:",
    options: ["$1$", "$2$", "$4$", "$3$"],
    correctIndex: 3,
    explanation:
      "Balancing mass number: $235 + 1 = 144 + 89 + x \\implies 236 = 233 + x \\implies x = 3$ neutrons.",
    difficulty: "Moderate",
    topic: "Nuclear Fission Reaction",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-13-17",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Why is energy released both when two very light nuclei fuse and when a very heavy nucleus undergoes fission?",
    options: [
      "The total number of nucleons decreases in both processes",
      "The product nuclei have a higher binding energy per nucleon than the reactant nuclei in both processes",
      "Binding energy per nucleon decreases in fission and increases in fusion",
      "The total rest mass of products exceeds that of reactants in both processes",
    ],
    correctIndex: 1,
    explanation:
      "Moving toward the broad peak of the binding energy curve ($A \\approx 30\\text{–}170$) increases the binding energy per nucleon, releasing the difference as energy in both fusion and fission.",
    difficulty: "Moderate",
    topic: "Fission & Fusion Energetics",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-18",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "For the nuclear reaction $^{14}_{7}\\text{N} + ^{4}_{2}\\text{He} \\to ^{17}_{8}\\text{O} + ^{1}_{1}\\text{H}$, the atomic masses are $m(^{14}\\text{N}) = 14.00307\\text{ u}$, $m(^{4}\\text{He}) = 4.00260\\text{ u}$, $m(^{17}\\text{O}) = 16.99913\\text{ u}$, and $m(^{1}\\text{H}) = 1.00783\\text{ u}$. Using $1\\text{ u} = 931.5\\text{ MeV}/c^2$, the $Q$-value of this reaction is:",
    options: [
      "$+1.20\\text{ MeV}$",
      "$-1.20\\text{ MeV}$",
      "$+2.40\\text{ MeV}$",
      "$-2.40\\text{ MeV}$",
    ],
    correctIndex: 1,
    explanation:
      "$\\Delta m = (14.00307 + 4.00260) - (16.99913 + 1.00783) = 18.00567 - 18.00696 = -0.00129\\text{ u}$. Hence $Q = -0.00129 \\times 931.5 \\approx -1.20\\text{ MeV}$ (endothermic).",
    difficulty: "Tricky",
    topic: "Q-Value of Nuclear Reaction",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-19",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In the core of the Sun, four protons fuse in the proton-proton cycle to form:",
    options: [
      "One $^{4}_{2}\\text{He}$ nucleus, $2$ electrons, and $2$ antineutrinos",
      "One $^{4}_{2}\\text{He}$ nucleus, $2$ neutrons, and $2$ positrons",
      "One $^{4}_{2}\\text{He}$ nucleus, $2$ positrons, and $2$ neutrinos",
      "Two $^{2}_{1}\\text{H}$ nuclei and $2$ neutrons",
    ],
    correctIndex: 2,
    explanation:
      "The net proton-proton cycle is $4\\,^{1}_{1}\\text{H} + 2e^- \\to \\,^{4}_{2}\\text{He} + 2\\nu + 6\\gamma$, or in terms of bare nuclei, four protons produce one $^{4}_{2}\\text{He}$ nucleus, $2$ positrons ($e^+$), $2$ neutrinos ($\\nu$), and $26.7\\text{ MeV}$ of energy.",
    difficulty: "Moderate",
    topic: "Thermonuclear Fusion in Stars",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-20",
    subject: "physics",
    chapterId: "phy-13",
    question: "One unified atomic mass unit ($1\\text{ u}$) is defined as:",
    options: [
      "$\\frac{1}{12}$th of the mass of one unbonded $^{12}_{6}\\text{C}$ atom",
      "$\\frac{1}{16}$th of the mass of one $^{16}_{8}\\text{O}$ atom",
      "The mass of one $^{1}_{1}\\text{H}$ atom",
      "The mass of one free proton",
    ],
    correctIndex: 0,
    explanation:
      "By international convention, $1\\text{ u}$ equals $\\frac{1}{12}$th the mass of one neutral $^{12}_{6}\\text{C}$ atom in its ground state.",
    difficulty: "Easy",
    topic: "Atomic Mass Unit",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-13-21",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Why does controlled thermonuclear fusion of light nuclei require extremely high temperatures (of the order of $10^7\\text{–}10^9\\text{ K}$)?",
    options: [
      "To break down the neutrons inside the reacting nuclei",
      "To reduce the binding energy of the helium product",
      "To give the positively charged nuclei enough kinetic energy to overcome Coulomb repulsion",
      "To increase the mass of the reacting nuclei",
    ],
    correctIndex: 2,
    explanation:
      "Two positively charged nuclei must approach within $\\sim 1\\text{ fm}$ for the short-range nuclear force to take over; high thermal kinetic energy is required to overcome the electrostatic Coulomb barrier.",
    difficulty: "Tricky",
    topic: "Thermonuclear Fusion",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-22",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A nucleus of mass number $216$ has radius $R$. What is the radius of another nucleus whose mass number is $27$?",
    options: ["$R/8$", "$R/4$", "$R/3$", "$R/2$"],
    correctIndex: 3,
    explanation:
      "$\\frac{R'}{R} = \\left(\\frac{27}{216}\\right)^{1/3} = \\left(\\frac{1}{8}\\right)^{1/3} = \\frac{1}{2} \\implies R' = \\frac{R}{2}$.",
    difficulty: "Moderate",
    topic: "Nuclear Size",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-23",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A nuclear power plant generates $1000\\text{ MW}$ of thermal power. Approximately how much mass is converted into energy in $1\\text{ day}$ ($86400\\text{ s}$)? ($c = 3 \\times 10^8\\text{ m/s}$)",
    options: ["$0.96\\text{ mg}$", "$9.6\\text{ g}$", "$96\\text{ g}$", "$0.96\\text{ g}$"],
    correctIndex: 3,
    explanation:
      "Total energy $E = P t = 10^9 \\times 86400 = 8.64 \\times 10^{13}\\text{ J}$. Mass converted $\\Delta m = \\frac{E}{c^2} = \\frac{8.64 \\times 10^{13}}{9 \\times 10^{16}} = 0.96 \\times 10^{-3}\\text{ kg} = 0.96\\text{ g}$.",
    difficulty: "Tricky",
    topic: "Mass-Energy Conversion",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-13-24",
    subject: "physics",
    chapterId: "phy-13",
    question: "The order of magnitude of the density of nuclear matter is:",
    options: [
      "$10^{17}\\text{ kg/m}^3$",
      "$10^{10}\\text{ kg/m}^3$",
      "$10^{5}\\text{ kg/m}^3$",
      "$10^{24}\\text{ kg/m}^3$",
    ],
    correctIndex: 0,
    explanation:
      "Nuclear density is approximately $2.3 \\times 10^{17}\\text{ kg/m}^3$, which is of the order of $10^{17}\\text{ kg/m}^3$.",
    difficulty: "Moderate",
    topic: "Nuclear Density",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-13-25",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A heavy nucleus with mass number $A = 240$ and binding energy per nucleon $7.6\\text{ MeV}$ splits into two identical fragments each of mass number $120$ and binding energy per nucleon $8.5\\text{ MeV}$. The energy released is:",
    options: [
      "$108\\text{ MeV}$",
      "$216\\text{ MeV}$",
      "$432\\text{ MeV}$",
      "$180\\text{ MeV}$",
    ],
    correctIndex: 1,
    explanation:
      "Energy released $Q = 2(120 \\times 8.5) - 240 \\times 7.6 = 240(8.5 - 7.6) = 240 \\times 0.9 = 216\\text{ MeV}$.",
    difficulty: "Tricky",
    topic: "Energy Released in Fission",
    source: "Self-Made GUJCET 2027 Daily",
  },

  // =========================================================================
  // Chapter 14: Semiconductor Electronics (phy-14) — 25 Questions
  // =========================================================================
  {
    id: "D1-PHY-14-01",
    subject: "physics",
    chapterId: "phy-14",
    question: "At absolute zero ($0\\text{ K}$), a pure silicon crystal behaves as:",
    options: [
      "A good conductor",
      "A superconductor",
      "An insulator",
      "An $n$-type semiconductor",
    ],
    correctIndex: 2,
    explanation:
      "At $0\\text{ K}$, thermal energy is zero, so no electrons are excited across the band gap into the conduction band. With a completely filled valence band and empty conduction band, pure silicon acts as an insulator.",
    difficulty: "Easy",
    topic: "Energy Bands in Semiconductors",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-14-02",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "At room temperature ($300\\text{ K}$), the forbidden energy band gaps $E_g$ of pure silicon ($\\text{Si}$) and pure germanium ($\\text{Ge}$) are approximately:",
    options: [
      "$1.1\\text{ eV}$ and $0.7\\text{ eV}$",
      "$0.7\\text{ eV}$ and $1.1\\text{ eV}$",
      "$3.0\\text{ eV}$ and $1.1\\text{ eV}$",
      "$5.4\\text{ eV}$ and $0.7\\text{ eV}$",
    ],
    correctIndex: 0,
    explanation:
      "Silicon has an energy band gap of $E_g \\approx 1.1\\text{ eV}$ and germanium has $E_g \\approx 0.7\\text{ eV}$ at $300\\text{ K}$.",
    difficulty: "Easy",
    topic: "Energy Band Gap",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-03",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "To obtain a $p$-type extrinsic semiconductor from pure germanium, which impurity element should be doped?",
    options: [
      "Phosphorus ($\\text{P}$)",
      "Arsenic ($\\text{As}$)",
      "Antimony ($\\text{Sb}$)",
      "Indium ($\\text{In}$)",
    ],
    correctIndex: 3,
    explanation:
      "A $p$-type semiconductor requires a trivalent (Group 13) acceptor impurity such as Indium ($\\text{In}$), Boron ($\\text{B}$), or Aluminium ($\\text{Al}$). $\\text{P}$, $\\text{As}$, and $\\text{Sb}$ are pentavalent donors.",
    difficulty: "Easy",
    topic: "Extrinsic Semiconductors",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-14-04",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Pure silicon at $300\\text{ K}$ has an intrinsic carrier concentration $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$. On doping with phosphorus to $N_d = 4.5 \\times 10^{22}\\text{ m}^{-3}$, the approximate hole concentration $n_h$ becomes:",
    options: [
      "$3.0 \\times 10^{6}\\text{ m}^{-3}$",
      "$5.0 \\times 10^{9}\\text{ m}^{-3}$",
      "$4.5 \\times 10^{22}\\text{ m}^{-3}$",
      "$5.0 \\times 10^{10}\\text{ m}^{-3}$",
    ],
    correctIndex: 1,
    explanation:
      "By the mass-action law $n_e n_h = n_i^2$, with $n_e \\approx N_d = 4.5 \\times 10^{22}\\text{ m}^{-3}$, we get $n_h = \\frac{(1.5 \\times 10^{16})^2}{4.5 \\times 10^{22}} = \\frac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = 5.0 \\times 10^{9}\\text{ m}^{-3}$.",
    difficulty: "Moderate",
    topic: "Carrier Concentration",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-14-05",
    subject: "physics",
    chapterId: "phy-14",
    question: "What is the net electric charge on an $n$-type semiconductor crystal?",
    options: [
      "Negative",
      "Positive",
      "Zero (electrically neutral)",
      "Negative at low temperature and positive at high temperature",
    ],
    correctIndex: 2,
    explanation:
      "An $n$-type semiconductor is electrically neutral because each pentavalent donor atom introduces one mobile electron ($-e$) while leaving behind one fixed positively charged donor ion ($+e$).",
    difficulty: "Easy",
    topic: "Extrinsic Semiconductors",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-06",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "When the temperature of an intrinsic semiconductor is raised from $300\\text{ K}$ to $400\\text{ K}$, its electrical conductivity:",
    options: [
      "Decreases linearly",
      "Increases",
      "Remains constant",
      "Drops to zero",
    ],
    correctIndex: 1,
    explanation:
      "Raising the temperature breaks more covalent bonds, causing the intrinsic carrier concentration $n_i$ to increase rapidly, which increases electrical conductivity (negative temperature coefficient of resistivity).",
    difficulty: "Moderate",
    topic: "Temperature Dependence of Conductivity",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-14-07",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Pure germanium at room temperature has $n_i = 2.5 \\times 10^{19}\\text{ m}^{-3}$, $\\mu_e = 0.39\\text{ m}^2\\text{V}^{-1}\\text{s}^{-1}$, and $\\mu_h = 0.19\\text{ m}^2\\text{V}^{-1}\\text{s}^{-1}$. Taking $e = 1.6 \\times 10^{-19}\\text{ C}$, its electrical conductivity is:",
    options: [
      "$1.56\\text{ S/m}$",
      "$0.76\\text{ S/m}$",
      "$4.64\\text{ S/m}$",
      "$2.32\\text{ S/m}$",
    ],
    correctIndex: 3,
    explanation:
      "$\\sigma = n_i e (\\mu_e + \\mu_h) = 2.5 \\times 10^{19} \\times 1.6 \\times 10^{-19} \\times (0.39 + 0.19) = 4.0 \\times 0.58 = 2.32\\text{ S/m}$.",
    difficulty: "Moderate",
    topic: "Semiconductor Conductivity",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-08",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "In an unbiased $p$-$n$ junction at equilibrium, the depletion region contains:",
    options: [
      "Immobile positively and negatively charged ions",
      "Only free electrons",
      "Only free holes",
      "High concentrations of both free electrons and holes",
    ],
    correctIndex: 0,
    explanation:
      "Diffusion of electrons and holes near the junction leaves behind uncovered, immobile donor ions ($+$) on the $n$-side and acceptor ions ($-$) on the $p$-side, depleted of mobile carriers.",
    difficulty: "Easy",
    topic: "p-n Junction Formation",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-14-09",
    subject: "physics",
    chapterId: "phy-14",
    question: "When a $p$-$n$ junction diode is reverse biased:",
    options: [
      "Both the depletion layer width and the effective barrier height increase",
      "Both the depletion layer width and the effective barrier height decrease",
      "Depletion width increases while effective barrier height decreases",
      "Depletion width decreases while effective barrier height increases",
    ],
    correctIndex: 0,
    explanation:
      "Reverse bias reinforces the built-in barrier field, pulling majority carriers further away from the junction; hence both the depletion width and the effective potential barrier increase.",
    difficulty: "Moderate",
    topic: "p-n Junction Biasing",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-10",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A full-wave rectifier is supplied with an AC voltage of frequency $50\\text{ Hz}$. The fundamental ripple frequency of the pulsating DC output across the load is:",
    options: ["$25\\text{ Hz}$", "$50\\text{ Hz}$", "$100\\text{ Hz}$", "$200\\text{ Hz}$"],
    correctIndex: 2,
    explanation:
      "A full-wave rectifier conducts during both positive and negative half-cycles of the input AC, producing two output pulses per input cycle: $f_{\\text{out}} = 2f_{\\text{in}} = 100\\text{ Hz}$.",
    difficulty: "Moderate",
    topic: "Full-Wave Rectifier",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-14-11",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "An AC voltage $V = 20\\sin(\\omega t)\\text{ V}$ is applied to a half-wave rectifier using an ideal diode and a load resistor $R_L = 100\\text{ }\\Omega$. The peak current through $R_L$ is:",
    options: ["$0.2\\text{ A}$", "$0.1\\text{ A}$", "$0.141\\text{ A}$", "$0.4\\text{ A}$"],
    correctIndex: 0,
    explanation:
      "Peak input voltage $V_m = 20\\text{ V}$. Since the diode is ideal ($R_f = 0$), peak load current $I_m = \\frac{V_m}{R_L} = \\frac{20}{100} = 0.2\\text{ A}$.",
    difficulty: "Moderate",
    topic: "Half-Wave Rectifier",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-12",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Two silicon diodes, each having a constant forward voltage drop of $0.7\\text{ V}$, are connected in series (forward biased) with a $3.4\\text{ V}$ DC battery and a $200\\text{ }\\Omega$ resistor. The current in the circuit is:",
    options: ["$17\\text{ mA}$", "$13.5\\text{ mA}$", "$5\\text{ mA}$", "$10\\text{ mA}$"],
    correctIndex: 3,
    explanation:
      "Total voltage drop across the two diodes is $2 \\times 0.7 = 1.4\\text{ V}$. Voltage across the resistor is $3.4 - 1.4 = 2.0\\text{ V}$, so $I = \\frac{2.0}{200} = 0.01\\text{ A} = 10\\text{ mA}$.",
    difficulty: "Tricky",
    topic: "Diode Circuits",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-13",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "The forward current of a $p$-$n$ junction diode increases from $10\\text{ mA}$ to $20\\text{ mA}$ when the forward voltage changes from $0.70\\text{ V}$ to $0.75\\text{ V}$. The dynamic resistance of the diode is:",
    options: ["$5\\text{ }\\Omega$", "$50\\text{ }\\Omega$", "$0.5\\text{ }\\Omega$", "$75\\text{ }\\Omega$"],
    correctIndex: 0,
    explanation:
      "Dynamic resistance $r_d = \\frac{\\Delta V}{\\Delta I} = \\frac{0.75 - 0.70}{(20 - 10) \\times 10^{-3}} = \\frac{0.05}{0.01} = 5\\text{ }\\Omega$.",
    difficulty: "Moderate",
    topic: "Diode I-V Characteristics",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-14-14",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A $6\\text{ V}$ DC battery is connected in series with a $2\\text{ }\\Omega$ resistor to two parallel branches: one branch has a forward-biased ideal diode $D_1$ in series with a $4\\text{ }\\Omega$ resistor, and the other branch has a reverse-biased ideal diode $D_2$ in series with a $4\\text{ }\\Omega$ resistor. The current drawn from the battery is:",
    options: ["$1.5\\text{ A}$", "$1.0\\text{ A}$", "$3.0\\text{ A}$", "$0\\text{ A}$"],
    correctIndex: 1,
    explanation:
      "The reverse-biased ideal diode $D_2$ acts as an open circuit, so no current flows through its branch. The forward-biased ideal diode $D_1$ acts as a short circuit, leaving $2\\text{ }\\Omega + 4\\text{ }\\Omega = 6\\text{ }\\Omega$ across $6\\text{ V}$. Thus $I = \\frac{6}{6} = 1.0\\text{ A}$.",
    difficulty: "Tricky",
    topic: "Diode Network Analysis",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-14-15",
    subject: "physics",
    chapterId: "phy-14",
    question: "In an unbiased $p$-$n$ junction at thermal equilibrium:",
    options: [
      "Both drift current and diffusion current are individually zero",
      "Diffusion current exceeds drift current",
      "Drift current and diffusion current are equal in magnitude and opposite in direction",
      "Only drift current flows across the junction",
    ],
    correctIndex: 2,
    explanation:
      "At equilibrium, majority-carrier diffusion across the junction is exactly balanced by minority-carrier drift driven by the depletion electric field, yielding zero net current.",
    difficulty: "Moderate",
    topic: "Drift & Diffusion Currents",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-16",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "When a Zener diode is used as a DC voltage regulator, it is always operated in the:",
    options: [
      "Forward active region",
      "Reverse breakdown region",
      "Zero-bias condition",
      "Zero-current cutoff region",
    ],
    correctIndex: 1,
    explanation:
      "In the reverse breakdown region, the voltage across a Zener diode remains nearly constant ($V_Z$) over a wide range of reverse currents, enabling voltage regulation.",
    difficulty: "Easy",
    topic: "Zener Diode",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-14-17",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A Zener diode with $V_Z = 6\\text{ V}$ is connected in parallel with a load resistor $R_L = 300\\text{ }\\Omega$. If the unregulated input voltage is $V_{\\text{in}} = 14\\text{ V}$ and the series current-limiting resistor is $R_s = 200\\text{ }\\Omega$, what is the current through the Zener diode?",
    options: ["$40\\text{ mA}$", "$20\\text{ mA}$", "$10\\text{ mA}$", "$60\\text{ mA}$"],
    correctIndex: 1,
    explanation:
      "Open-circuit Thevenin voltage across the Zener is $14 \\times \\frac{300}{200+300} = 8.4\\text{ V} > 6\\text{ V}$, so the Zener conducts in breakdown. Load current $I_L = \\frac{6}{300} = 20\\text{ mA}$, series current $I_s = \\frac{14 - 6}{200} = 40\\text{ mA}$, hence $I_Z = I_s - I_L = 20\\text{ mA}$.",
    difficulty: "Tricky",
    topic: "Zener Voltage Regulator",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-14-18",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Which pair of logic gates are called universal gates because any other logic gate can be constructed using either of them alone?",
    options: [
      "AND and OR",
      "AND and NOT",
      "OR and NOT",
      "NAND and NOR",
    ],
    correctIndex: 3,
    explanation:
      "Both NAND and NOR gates are functionally complete (universal gates); combinations of only NAND gates or only NOR gates can realize NOT, AND, OR, and any Boolean expression.",
    difficulty: "Easy",
    topic: "Logic Gates",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-19",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "The output $Y$ of a 2-input logic gate is $1$ if and only if both inputs $A$ and $B$ are $0$. Identify the logic gate:",
    options: ["NAND gate", "XOR gate", "NOR gate", "AND gate"],
    correctIndex: 2,
    explanation:
      "For a NOR gate, $Y = \\overline{A + B}$. Only when $A = 0$ and $B = 0$ is $A + B = 0$, giving $Y = 1$; for all other input pairs, $Y = 0$.",
    difficulty: "Moderate",
    topic: "Logic Gate Truth Tables",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "D1-PHY-14-20",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Two binary inputs $A$ and $B$ are each passed through separate NOT gates, and the resulting inverted signals are fed into a 2-input NOR gate. The overall combination is equivalent to:",
    options: ["AND gate", "OR gate", "NAND gate", "XOR gate"],
    correctIndex: 0,
    explanation:
      "By De Morgan's theorem, $Y = \\overline{\\bar{A} + \\bar{B}} = \\overline{\\bar{A}} \\cdot \\overline{\\bar{B}} = A \\cdot B$, which is the Boolean expression of an AND gate.",
    difficulty: "Tricky",
    topic: "Logic Gate Combinations",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-21",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "In a silicon $p$-$n$ junction, the barrier potential is $0.6\\text{ V}$ and the depletion width is $1.5\\text{ }\\mu\\text{m}$. The average electric field inside the depletion region is:",
    options: [
      "$9.0 \\times 10^5\\text{ V/m}$",
      "$4.0 \\times 10^4\\text{ V/m}$",
      "$4.0 \\times 10^5\\text{ V/m}$",
      "$2.5 \\times 10^5\\text{ V/m}$",
    ],
    correctIndex: 2,
    explanation:
      "The magnitude of the average internal electric field is $E = \\frac{V_B}{d} = \\frac{0.6}{1.5 \\times 10^{-6}} = 4.0 \\times 10^5\\text{ V/m}$.",
    difficulty: "Moderate",
    topic: "Depletion Region Field",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-22",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "How does the depletion layer width of an unbiased $p$-$n$ junction change when the doping concentrations of both $p$ and $n$ regions are significantly increased?",
    options: [
      "It decreases",
      "It increases",
      "It remains unchanged",
      "It becomes infinite",
    ],
    correctIndex: 0,
    explanation:
      "With higher dopant concentration, a narrower depletion region suffices to expose the same net ionic charge needed to sustain the barrier potential; hence the depletion width decreases.",
    difficulty: "Moderate",
    topic: "Depletion Layer Width",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-23",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "In a rectifier circuit, a large capacitor connected in parallel across the load resistor is used to:",
    options: [
      "Double the peak voltage of the AC source",
      "Reduce AC ripple and smoothen the DC output voltage",
      "Convert DC back into sinusoidal AC",
      "Increase the mains frequency",
    ],
    correctIndex: 1,
    explanation:
      "The shunt capacitor charges near the peak voltage and discharges slowly through the load between peaks, filtering out AC ripples and yielding a steadier DC output.",
    difficulty: "Easy",
    topic: "Capacitor Filter",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-24",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Two ideal diodes $D_1$ and $D_2$ are connected in series opposing each other (cathode-to-cathode) along with a $100\\text{ }\\Omega$ resistor across a $10\\text{ V}$ DC battery. What is the steady current through the resistor?",
    options: ["$0.1\\text{ A}$", "$0.05\\text{ A}$", "$0.2\\text{ A}$", "$0\\text{ A}$"],
    correctIndex: 3,
    explanation:
      "When two ideal diodes are connected back-to-back in series, one of them is necessarily reverse biased for any applied DC polarity and acts as an open circuit. Therefore the current is $0\\text{ A}$.",
    difficulty: "Tricky",
    topic: "Diode Circuits",
    source: "Self-Made GUJCET 2027 Daily",
  },
  {
    id: "D1-PHY-14-25",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "When the two inputs of a 2-input NAND gate are shorted together and connected to a single input $A$, the resulting gate behaves as a:",
    options: ["OR gate", "AND gate", "XOR gate", "NOT gate"],
    correctIndex: 3,
    explanation:
      "With both inputs equal to $A$, the NAND output is $Y = \\overline{A \\cdot A} = \\bar{A}$, which is the logic of a NOT gate (inverter).",
    difficulty: "Moderate",
    topic: "Universal Gates",
    source: "GUJCET PYQ Pattern",
  },
];
