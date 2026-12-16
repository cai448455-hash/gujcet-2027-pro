import { Question } from '../../types/exam';

export const OUTSIDE_PHYSICS_EXT_B: Question[] = [
  // =========================================================================
  // Chapter 11: Dual Nature of Radiation and Matter (phy-11)
  // =========================================================================
  {
    id: "OUT-PHY-11-07",
    subject: "physics",
    chapterId: "phy-11",
    question: "Two monochromatic light beams $A$ and $B$ of the same frequency $\\nu$ (above the threshold frequency $\\nu_0$) are incident separately on the same photocell. Beam $A$ yields a saturation photocurrent $2I_s$, while beam $B$ yields $I_s$. How do their stopping potentials $V_{s,A}$ and $V_{s,B}$ compare?",
    options: [
      "$V_{s,A} = 2V_{s,B}$",
      "$V_{s,A} = V_{s,B}$",
      "$V_{s,A} = \\frac{V_{s,B}}{2}$",
      "$V_{s,A} = \\sqrt{2}\\,V_{s,B}$"
    ],
    correctIndex: 1,
    explanation: "By Einstein's photoelectric equation, $eV_s = h\\nu - \\phi_0$, so the stopping potential depends only on the incident frequency $\\nu$ and the metal's work function $\\phi_0$, and is independent of beam intensity. Since both beams have the same frequency $\\nu$, $V_{s,A} = V_{s,B}$.",
    difficulty: "Easy",
    topic: "Photoelectric Effect & Stopping Potential",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-11-08",
    subject: "physics",
    chapterId: "phy-11",
    question: "Which of the following statements regarding a photon of frequency $\\nu$ propagating in vacuum is INCORRECT?",
    options: [
      "Its rest mass is zero.",
      "It carries linear momentum of magnitude $p = \\frac{h\\nu}{c}$.",
      "Its energy $h\\nu$ remains unchanged when it enters a glass medium from vacuum.",
      "It is deflected by strong transverse electric and magnetic fields."
    ],
    correctIndex: 3,
    explanation: "Photons are electrically neutral quanta of electromagnetic radiation, so they experience no Lorentz force and are NOT deflected by electric or magnetic fields. Their rest mass is zero, momentum in vacuum is $h\\nu/c$, and frequency (hence energy $h\\nu$) stays invariant across media.",
    difficulty: "Easy",
    topic: "Properties of Photons",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-11-09",
    subject: "physics",
    chapterId: "phy-11",
    question: "A proton and a deuteron ($m_d = 2m_p$, $q_d = q_p$) possess the exact same de Broglie wavelength $\\lambda$. What is the ratio of the kinetic energy of the proton to that of the deuteron ($K_p : K_d$)?",
    options: [
      "$2 : 1$",
      "$1 : 2$",
      "$1 : \\sqrt{2}$",
      "$4 : 1$"
    ],
    correctIndex: 0,
    explanation: "Using $\\lambda = \\frac{h}{\\sqrt{2mK}}$, we obtain $K = \\frac{h^2}{2m\\lambda^2}$. Because $\\lambda$ is identical for both particles, $K \\propto \\frac{1}{m}$, giving $\\frac{K_p}{K_d} = \\frac{m_d}{m_p} = 2 : 1$.",
    difficulty: "Easy",
    topic: "de Broglie Wavelength & Kinetic Energy",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-11-10",
    subject: "physics",
    chapterId: "phy-11",
    question: "A parallel beam of monochromatic light delivering $60\\,\\text{W}$ of power strikes a flat, completely absorbing black plate at normal incidence. Taking $c = 3 \\times 10^8\\,\\text{m/s}$, what is the steady radiation force exerted by the light beam on the plate?",
    options: [
      "$1.0 \\times 10^{-7}\\,\\text{N}$",
      "$4.0 \\times 10^{-7}\\,\\text{N}$",
      "$2.0 \\times 10^{-7}\\,\\text{N}$",
      "$6.0 \\times 10^{-8}\\,\\text{N}$"
    ],
    correctIndex: 2,
    explanation: "For complete absorption of radiation at normal incidence, all photon momentum is transferred to the plate, so the force equals the rate of momentum incident: $F = \\frac{P}{c} = \\frac{60}{3 \\times 10^8} = 2.0 \\times 10^{-7}\\,\\text{N}$.",
    difficulty: "Moderate",
    topic: "Radiation Force & Photon Momentum",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-11-11",
    subject: "physics",
    chapterId: "phy-11",
    question: "When light of wavelength $400\\,\\text{nm}$ strikes a metal cathode, photoelectrons are emitted with a maximum kinetic energy of $1.1\\,\\text{eV}$. Taking $hc = 1240\\,\\text{eV}\\cdot\\text{nm}$, what are the work function $\\phi_0$ of the metal and the maximum kinetic energy when light of wavelength $200\\,\\text{nm}$ is incident instead?",
    options: [
      "$2.0\\,\\text{eV}$ and $2.2\\,\\text{eV}$",
      "$2.2\\,\\text{eV}$ and $4.0\\,\\text{eV}$",
      "$1.1\\,\\text{eV}$ and $5.1\\,\\text{eV}$",
      "$2.0\\,\\text{eV}$ and $4.2\\,\\text{eV}$"
    ],
    correctIndex: 3,
    explanation: "At $\\lambda_1 = 400\\,\\text{nm}$, the photon energy is $E_1 = \\frac{1240}{400} = 3.1\\,\\text{eV}$, so $\\phi_0 = E_1 - K_{\\max,1} = 3.1 - 1.1 = 2.0\\,\\text{eV}$. At $\\lambda_2 = 200\\,\\text{nm}$, $E_2 = \\frac{1240}{200} = 6.2\\,\\text{eV}$, giving $K_{\\max,2} = 6.2 - 2.0 = 4.2\\,\\text{eV}$.",
    difficulty: "Moderate",
    topic: "Einstein's Photoelectric Equation",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-11-12",
    subject: "physics",
    chapterId: "phy-11",
    question: "A non-relativistic electron of mass $m$ and charge $e$ is accelerated from rest through a potential difference $V$. Which expression gives the ratio $\\frac{\\lambda_e}{\\lambda_{\\text{ph}}}$ of the electron's de Broglie wavelength $\\lambda_e$ to the wavelength $\\lambda_{\\text{ph}}$ of a photon whose energy equals $eV$?",
    options: [
      "$\\sqrt{\\frac{eV}{2mc^2}}$",
      "$\\sqrt{\\frac{2mc^2}{eV}}$",
      "$\\frac{eV}{2mc^2}$",
      "$\\sqrt{\\frac{eV}{mc^2}}$"
    ],
    correctIndex: 0,
    explanation: "For the electron, $K = eV$ gives $\\lambda_e = \\frac{h}{\\sqrt{2meV}}$. For the photon of energy $eV$, $\\lambda_{\\text{ph}} = \\frac{hc}{eV}$. Dividing the two yields $\\frac{\\lambda_e}{\\lambda_{\\text{ph}}} = \\frac{eV}{c\\sqrt{2meV}} = \\sqrt{\\frac{eV}{2mc^2}}$.",
    difficulty: "Moderate",
    topic: "Electron vs Photon Wavelength",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-11-13",
    subject: "physics",
    chapterId: "phy-11",
    question: "Monochromatic light of power $4.0\\,\\text{mW}$ and photon energy $5.0\\,\\text{eV}$ illuminates a photosensitive surface of work function $3.0\\,\\text{eV}$. If only $1\\%$ of the incident photons successfully eject photoelectrons, what is the saturation photocurrent?",
    options: [
      "$80\\,\\mu\\text{A}$",
      "$8.0\\,\\mu\\text{A}$",
      "$13.3\\,\\mu\\text{A}$",
      "$0.8\\,\\mu\\text{A}$"
    ],
    correctIndex: 1,
    explanation: "The rate of incident photons is $N = \\frac{P}{E_{\\text{ph}}} = \\frac{4.0 \\times 10^{-3}\\,\\text{J/s}}{5.0 \\times e\\,\\text{J}}$. With $1\\%$ quantum efficiency, the photoelectron emission rate is $n = 0.01 N$, so the saturation current is $I_s = n e = 0.01 \\times \\frac{4.0 \\times 10^{-3}}{5.0} = 8.0 \\times 10^{-6}\\,\\text{A} = 8.0\\,\\mu\\text{A}$.",
    difficulty: "Moderate",
    topic: "Quantum Efficiency & Photocurrent",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-11-14",
    subject: "physics",
    chapterId: "phy-11",
    question: "Ultraviolet radiation of wavelength $200\\,\\text{nm}$ strikes a metal surface of work function $2.2\\,\\text{eV}$. Using $hc = 1240\\,\\text{eV}\\cdot\\text{nm}$ and $\\lambda_{\\text{dB}}(\\text{nm}) \\approx \\frac{1.227}{\\sqrt{K(\\text{eV})}}$ for an electron of kinetic energy $K$, what is the minimum de Broglie wavelength of the emitted photoelectrons?",
    options: [
      "$0.307\\,\\text{nm}$",
      "$0.493\\,\\text{nm}$",
      "$0.614\\,\\text{nm}$",
      "$1.227\\,\\text{nm}$"
    ],
    correctIndex: 2,
    explanation: "The incident photon energy is $E = \\frac{1240}{200} = 6.2\\,\\text{eV}$, so the fastest photoelectrons have $K_{\\max} = 6.2 - 2.2 = 4.0\\,\\text{eV}$. Minimum de Broglie wavelength corresponds to $K_{\\max}$: $\\lambda_{\\min} \\approx \\frac{1.227}{\\sqrt{4.0}} = \\frac{1.227}{2} \\approx 0.614\\,\\text{nm}$.",
    difficulty: "Tricky",
    topic: "de Broglie Wavelength of Photoelectrons",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-11-15",
    subject: "physics",
    chapterId: "phy-11",
    question: "An isolated conducting sphere of radius $R = 9.0\\,\\text{cm}$ and work function $4.2\\,\\text{eV}$ is illuminated by UV light of wavelength $200\\,\\text{nm}$. Taking $hc = 1240\\,\\text{eV}\\cdot\\text{nm}$ and $\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\,\\text{N}\\cdot\\text{m}^2/\\text{C}^2$, what is the maximum positive charge acquired by the sphere before photoemission stops?",
    options: [
      "$10\\,\\text{pC}$",
      "$42\\,\\text{pC}$",
      "$62\\,\\text{pC}$",
      "$20\\,\\text{pC}$"
    ],
    correctIndex: 3,
    explanation: "Photoemission ceases when the sphere's potential reaches the stopping potential $V_s = \\frac{E - \\phi_0}{e} = \\frac{6.2 - 4.2}{e} = 2.0\\,\\text{V}$. The sphere's capacitance is $C = 4\\pi\\varepsilon_0 R = \\frac{0.09}{9 \\times 10^9} = 10^{-11}\\,\\text{F} = 10\\,\\text{pF}$. Thus $Q_{\\max} = C V_s = 10\\,\\text{pF} \\times 2.0\\,\\text{V} = 20\\,\\text{pC}$.",
    difficulty: "Tricky",
    topic: "Photoelectric Charging of Sphere",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-11-16",
    subject: "physics",
    chapterId: "phy-11",
    question: "A proton and an $\\alpha$-particle ($m_\\alpha = 4m_p$, $q_\\alpha = 2q_p$) are accelerated from rest through potential differences $V_p$ and $V_\\alpha$ respectively. If the ratio of their resulting de Broglie wavelengths is $\\lambda_p : \\lambda_\\alpha = 4 : 1$, what is the ratio $V_p : V_\\alpha$?",
    options: [
      "$1 : 2$",
      "$2 : 1$",
      "$1 : 8$",
      "$1 : 32$"
    ],
    correctIndex: 0,
    explanation: "Since $\\lambda = \\frac{h}{\\sqrt{2mqV}}$, we have $\\frac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{\\frac{m_\\alpha q_\\alpha V_\\alpha}{m_p q_p V_p}} = \\sqrt{4 \\times 2 \\times \\frac{V_\\alpha}{V_p}} = 4$. Squaring both sides gives $\\frac{8V_\\alpha}{V_p} = 16 \\implies \\frac{V_p}{V_\\alpha} = \\frac{1}{2}$.",
    difficulty: "Tricky",
    topic: "de Broglie Wavelength & Accelerating Potential",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 12: Atoms (phy-12)
  // =========================================================================
  {
    id: "OUT-PHY-12-07",
    subject: "physics",
    chapterId: "phy-12",
    question: "Which spectral series of the hydrogen atom corresponds to electronic transitions terminating at $n_1 = 3$, and in which region of the electromagnetic spectrum does it lie?",
    options: [
      "Balmer series; visible region",
      "Paschen series; infrared region",
      "Brackett series; ultraviolet region",
      "Pfund series; infrared region"
    ],
    correctIndex: 1,
    explanation: "In the hydrogen atom, transitions from higher levels ($n_2 = 4, 5, 6, \\dots$) down to $n_1 = 3$ constitute the Paschen series, which lies completely in the infrared region.",
    difficulty: "Easy",
    topic: "Hydrogen Spectral Series",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-12-08",
    subject: "physics",
    chapterId: "phy-12",
    question: "In Rutherford's $\\alpha$-particle scattering experiment, for a fixed kinetic energy of the incident $\\alpha$-particles, how does the scattering angle $\\theta$ change as the impact parameter $b$ increases?",
    options: [
      "$\\theta$ increases because the $\\alpha$-particle spends more time near the nucleus.",
      "$\\theta$ remains constant because the nuclear charge is unchanged.",
      "$\\theta$ decreases because the electrostatic repulsion is weaker at larger $b$.",
      "$\\theta$ stays at $180^\\circ$ for all non-zero values of $b$."
    ],
    correctIndex: 2,
    explanation: "The impact parameter and scattering angle are related by $b = \\frac{Ze^2\\cot(\\theta/2)}{4\\pi\\varepsilon_0 E}$. As $b$ increases, the $\\alpha$-particle passes farther from the nucleus, experiencing weaker Coulomb repulsion and hence a smaller scattering angle $\\theta$.",
    difficulty: "Easy",
    topic: "Rutherford Scattering & Impact Parameter",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-12-09",
    subject: "physics",
    chapterId: "phy-12",
    question: "According to Bohr's model of the hydrogen atom, how does the de Broglie wavelength $\\lambda_n$ of the electron in the $n$-th stationary orbit depend on the principal quantum number $n$?",
    options: [
      "$\\lambda_n \\propto n^2$",
      "$\\lambda_n \\propto n^{-1}$",
      "$\\lambda_n \\propto n^{-2}$",
      "$\\lambda_n \\propto n$"
    ],
    correctIndex: 3,
    explanation: "By de Broglie's quantization condition, $2\\pi r_n = n\\lambda_n$. Since the Bohr orbit radius scales as $r_n \\propto n^2$, we obtain $\\lambda_n = \\frac{2\\pi r_n}{n} \\propto \\frac{n^2}{n} = n$ (equivalently, $v_n \\propto n^{-1} \\implies \\lambda_n = \\frac{h}{mv_n} \\propto n$).",
    difficulty: "Easy",
    topic: "de Broglie Quantization in Bohr Orbit",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-12-10",
    subject: "physics",
    chapterId: "phy-12",
    question: "What is the ratio of the longest wavelength in the Lyman series to the longest wavelength in the Balmer series of the hydrogen spectrum?",
    options: [
      "$5 : 27$",
      "$1 : 4$",
      "$27 : 5$",
      "$9 : 4$"
    ],
    correctIndex: 0,
    explanation: "The longest wavelength corresponds to the smallest energy jump. For Lyman ($n = 2 \\to 1$): $\\frac{1}{\\lambda_L} = R\\left(1 - \\frac{1}{4}\\right) = \\frac{3R}{4} \\implies \\lambda_L = \\frac{4}{3R}$. For Balmer ($n = 3 \\to 2$): $\\frac{1}{\\lambda_B} = R\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = \\frac{5R}{36} \\implies \\lambda_B = \\frac{36}{5R}$. Thus $\\frac{\\lambda_L}{\\lambda_B} = \\frac{4/3}{36/5} = \\frac{5}{27}$.",
    difficulty: "Moderate",
    topic: "Longest Wavelengths of Spectral Series",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-12-11",
    subject: "physics",
    chapterId: "phy-12",
    question: "Comparing the ground state ($n = 1$) of a doubly ionized lithium ion ($\\text{Li}^{2+},\\; Z = 3$) with the ground state of a hydrogen atom ($\\text{H},\\; Z = 1$), what are the ratios of their orbital radii ($r_{\\text{Li}^{2+}} : r_{\\text{H}}$) and ionization energies ($E_{\\text{Li}^{2+}} : E_{\\text{H}}$), respectively?",
    options: [
      "$3 : 1$ and $9 : 1$",
      "$1 : 3$ and $9 : 1$",
      "$1 : 9$ and $3 : 1$",
      "$1 : 3$ and $3 : 1$"
    ],
    correctIndex: 1,
    explanation: "In Bohr's model for hydrogen-like species, $r_1 \\propto \\frac{1}{Z}$ and $E_{\\text{ion}} \\propto Z^2$. For $Z = 3$ relative to $Z = 1$, the radius ratio is $1 : 3$ and the ionization energy ratio is $3^2 : 1^2 = 9 : 1$.",
    difficulty: "Moderate",
    topic: "Bohr Model for Hydrogen-Like Ions",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-12-12",
    subject: "physics",
    chapterId: "phy-12",
    question: "In a Rutherford $\\alpha$-particle scattering setup, a detector counts $160$ $\\alpha$-particles per minute at a scattering angle of $90^\\circ$. Under identical beam and target conditions, how many $\\alpha$-particles per minute will the detector record at a scattering angle of $60^\\circ$?",
    options: [
      "$40$",
      "$320$",
      "$640$",
      "$1280$"
    ],
    correctIndex: 2,
    explanation: "According to Rutherford's scattering formula, the number of scattered $\\alpha$-particles per unit time varies as $N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}$. Therefore, $\\frac{N(60^\\circ)}{N(90^\\circ)} = \\frac{\\sin^4(45^\\circ)}{\\sin^4(30^\\circ)} = \\frac{(1/\\sqrt{2})^4}{(1/2)^4} = \\frac{1/4}{1/16} = 4$, giving $N(60^\\circ) = 4 \\times 160 = 640\\,\\text{min}^{-1}$.",
    difficulty: "Moderate",
    topic: "Rutherford Scattering Rate",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-12-13",
    subject: "physics",
    chapterId: "phy-12",
    question: "In the Bohr model of the hydrogen atom, the orbital revolution frequency of the electron in the ground state ($n = 1$) is $f_1 = 6.56 \\times 10^{15}\\,\\text{Hz}$. What is its orbital frequency in the first excited state ($n = 2$)?",
    options: [
      "$3.28 \\times 10^{15}\\,\\text{Hz}$",
      "$1.64 \\times 10^{15}\\,\\text{Hz}$",
      "$4.10 \\times 10^{14}\\,\\text{Hz}$",
      "$8.20 \\times 10^{14}\\,\\text{Hz}$"
    ],
    correctIndex: 3,
    explanation: "Since $v_n \\propto n^{-1}$ and $r_n \\propto n^2$, the orbital frequency $f_n = \\frac{v_n}{2\\pi r_n} \\propto n^{-3}$. For $n = 2$, $f_2 = \\frac{f_1}{2^3} = \\frac{6.56 \\times 10^{15}}{8} = 8.20 \\times 10^{14}\\,\\text{Hz}$.",
    difficulty: "Moderate",
    topic: "Bohr Orbital Frequency",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-12-14",
    subject: "physics",
    chapterId: "phy-12",
    question: "A large sample of hydrogen atoms is excited to the $n = 5$ state. During de-excitation back to the ground state ($n = 1$), how many distinct spectral lines are emitted in total, and how many of those belong to the Balmer series?",
    options: [
      "$10$ total lines, $3$ in the Balmer series",
      "$10$ total lines, $4$ in the Balmer series",
      "$6$ total lines, $3$ in the Balmer series",
      "$10$ total lines, $2$ in the Balmer series"
    ],
    correctIndex: 0,
    explanation: "The total number of distinct emission transitions from $n = 5$ is $\\frac{n(n - 1)}{2} = \\frac{5 \\times 4}{2} = 10$. Balmer lines are transitions ending at $n_1 = 2$, namely $5 \\to 2$, $4 \\to 2$, and $3 \\to 2$, giving $3$ lines.",
    difficulty: "Tricky",
    topic: "Cascade Transitions & Balmer Lines",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-12-15",
    subject: "physics",
    chapterId: "phy-12",
    question: "A proton and an $\\alpha$-particle ($m_\\alpha = 4m_p$, $q_\\alpha = 2q_p$) are fired head-on toward a stationary heavy nucleus of atomic number $Z$. If both start from a large distance with the exact same initial speed $v$, what is the ratio of their distances of closest approach ($d_p : d_\\alpha$)?",
    options: [
      "$1 : 2$",
      "$2 : 1$",
      "$1 : 4$",
      "$4 : 1$"
    ],
    correctIndex: 1,
    explanation: "At the distance of closest approach $d$, initial kinetic energy equals electrostatic potential energy: $\\frac{1}{2}mv^2 = \\frac{Zqe}{4\\pi\\varepsilon_0 d} \\implies d = \\frac{2Zqe}{4\\pi\\varepsilon_0 m v^2}$. For equal initial speed $v$, $d \\propto \\frac{q}{m}$, so $\\frac{d_p}{d_\\alpha} = \\frac{q_p/m_p}{q_\\alpha/m_\\alpha} = \\frac{e/m_p}{2e/(4m_p)} = 2 : 1$.",
    difficulty: "Tricky",
    topic: "Distance of Closest Approach",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-12-16",
    subject: "physics",
    chapterId: "phy-12",
    question: "In the hydrogen spectrum, the shortest wavelength of the Lyman series is $\\lambda_0$. What is the longest wavelength of the Paschen series ($n = 4 \\to n = 3$) expressed in terms of $\\lambda_0$?",
    options: [
      "$\\frac{7}{144}\\lambda_0$",
      "$\\frac{16}{7}\\lambda_0$",
      "$\\frac{144}{7}\\lambda_0$",
      "$9\\lambda_0$"
    ],
    correctIndex: 2,
    explanation: "The shortest wavelength in the Lyman series corresponds to $n = \\infty \\to 1$, so $\\frac{1}{\\lambda_0} = R\\left(1 - 0\\right) = R$. For the longest wavelength in the Paschen series ($n = 4 \\to 3$), $\\frac{1}{\\lambda_P} = R\\left(\\frac{1}{3^2} - \\frac{1}{4^2}\\right) = R\\left(\\frac{1}{9} - \\frac{1}{16}\\right) = \\frac{7R}{144} = \\frac{7}{144\\lambda_0}$. Hence $\\lambda_P = \\frac{144}{7}\\lambda_0$.",
    difficulty: "Tricky",
    topic: "Rydberg Formula & Series Limits",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 13: Nuclei (phy-13)
  // =========================================================================
  {
    id: "OUT-PHY-13-07",
    subject: "physics",
    chapterId: "phy-13",
    question: "Which of the following pairs of nuclides represents a pair of isotones?",
    options: [
      "${}^{14}_{6}\\text{C}$ and ${}^{14}_{7}\\text{N}$",
      "${}^{12}_{6}\\text{C}$ and ${}^{14}_{6}\\text{C}$",
      "${}^{40}_{18}\\text{Ar}$ and ${}^{40}_{20}\\text{Ca}$",
      "${}^{14}_{6}\\text{C}$ and ${}^{16}_{8}\\text{O}$"
    ],
    correctIndex: 3,
    explanation: "Isotones are nuclides with different atomic numbers $Z$ but the same neutron number $N = A - Z$. Both ${}^{14}_{6}\\text{C}$ ($14 - 6 = 8$ neutrons) and ${}^{16}_{8}\\text{O}$ ($16 - 8 = 8$ neutrons) contain $8$ neutrons.",
    difficulty: "Easy",
    topic: "Isotopes, Isobars & Isotones",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-13-08",
    subject: "physics",
    chapterId: "phy-13",
    question: "Why does the binding energy per nucleon ($BE/A$) remain nearly constant around $8\\,\\text{MeV}$ across intermediate and heavy nuclei ($30 < A < 170$)?",
    options: [
      "The nuclear force is long-ranged and obeys an inverse-square law.",
      "The nuclear force is short-ranged and exhibits saturation, so each nucleon interacts only with its nearest neighbours.",
      "Coulomb repulsion between protons increases the binding energy linearly with $A$.",
      "Gravitational attraction inside the nucleus dominates over electrostatic repulsion."
    ],
    correctIndex: 1,
    explanation: "Because the strong nuclear force drops rapidly to zero beyond a few femtometres, a nucleon inside a sufficiently large nucleus interacts only with its immediate neighbours (saturation property), keeping total binding energy proportional to $A$ and $BE/A$ nearly constant.",
    difficulty: "Easy",
    topic: "Saturation of Nuclear Force",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-13-09",
    subject: "physics",
    chapterId: "phy-13",
    question: "Using $R = R_0 A^{1/3}$, if the nuclear radius of ${}^{27}_{13}\\text{Al}$ is $3.6\\,\\text{fm}$, what is the nuclear radius of ${}^{64}_{29}\\text{Cu}$?",
    options: [
      "$4.8\\,\\text{fm}$",
      "$6.4\\,\\text{fm}$",
      "$4.2\\,\\text{fm}$",
      "$8.5\\,\\text{fm}$"
    ],
    correctIndex: 0,
    explanation: "Since $R \\propto A^{1/3}$, $\\frac{R_{\\text{Cu}}}{R_{\\text{Al}}} = \\left(\\frac{64}{27}\\right)^{1/3} = \\frac{4}{3}$. Therefore, $R_{\\text{Cu}} = 3.6 \\times \\frac{4}{3} = 4.8\\,\\text{fm}$.",
    difficulty: "Easy",
    topic: "Nuclear Radius Scaling",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-13-10",
    subject: "physics",
    chapterId: "phy-13",
    question: "The binding energy per nucleon of ${}^{16}_{8}\\text{O}$ is $7.97\\,\\text{MeV}$. Taking $1\\,\\text{u} \\approx 931.5\\,\\text{MeV}/c^2$, what is the approximate mass defect $\\Delta M$ of an ${}^{16}_{8}\\text{O}$ nucleus?",
    options: [
      "$0.0086\\,\\text{u}$",
      "$0.137\\,\\text{u}$",
      "$0.274\\,\\text{u}$",
      "$1.095\\,\\text{u}$"
    ],
    correctIndex: 1,
    explanation: "Total binding energy of ${}^{16}_{8}\\text{O}$ is $BE = 16 \\times 7.97 = 127.52\\,\\text{MeV}$. Dividing by $931.5\\,\\text{MeV/u}$ gives the mass defect $\\Delta M = \\frac{127.52}{931.5} \\approx 0.137\\,\\text{u}$.",
    difficulty: "Moderate",
    topic: "Mass Defect & Binding Energy",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-13-11",
    subject: "physics",
    chapterId: "phy-13",
    question: "In the nuclear fission of ${}^{235}_{92}\\text{U}$, suppose $0.1\\%$ of the original nuclear mass is converted into thermal energy. How much energy (in $\\text{kWh}$) is released by the complete fission of $1.0\\,\\text{kg}$ of ${}^{235}_{92}\\text{U}$? ($c = 3 \\times 10^8\\,\\text{m/s}$, $1\\,\\text{kWh} = 3.6 \\times 10^6\\,\\text{J}$)",
    options: [
      "$9.0 \\times 10^7\\,\\text{kWh}$",
      "$2.5 \\times 10^6\\,\\text{kWh}$",
      "$2.5 \\times 10^7\\,\\text{kWh}$",
      "$3.6 \\times 10^7\\,\\text{kWh}$"
    ],
    correctIndex: 2,
    explanation: "The mass converted into energy is $\\Delta m = 0.001 \\times 1.0\\,\\text{kg} = 10^{-3}\\,\\text{kg}$. Thus $E = \\Delta m c^2 = 10^{-3} \\times (3 \\times 10^8)^2 = 9.0 \\times 10^{13}\\,\\text{J}$. In kilowatt-hours, $E = \\frac{9.0 \\times 10^{13}}{3.6 \\times 10^6} = 2.5 \\times 10^7\\,\\text{kWh}$.",
    difficulty: "Moderate",
    topic: "Mass-Energy Equivalence in Fission",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-13-12",
    subject: "physics",
    chapterId: "phy-13",
    question: "Given atomic masses $m({}^{40}_{20}\\text{Ca}) = 39.96259\\,\\text{u}$, $m({}^{39}_{20}\\text{Ca}) = 38.97071\\,\\text{u}$, and neutron mass $m_n = 1.00866\\,\\text{u}$, what is the minimum energy required to remove one neutron from ${}^{40}_{20}\\text{Ca}$? (Take $1\\,\\text{u} = 931.5\\,\\text{MeV}/c^2$)",
    options: [
      "$7.82\\,\\text{MeV}$",
      "$12.45\\,\\text{MeV}$",
      "$18.20\\,\\text{MeV}$",
      "$15.63\\,\\text{MeV}$"
    ],
    correctIndex: 3,
    explanation: "For ${}^{40}_{20}\\text{Ca} \\to {}^{39}_{20}\\text{Ca} + {}^1_0\\text{n}$, the mass increase is $\\Delta m = (38.97071 + 1.00866) - 39.96259 = 0.01678\\,\\text{u}$. The neutron separation energy is $0.01678 \\times 931.5 \\approx 15.63\\,\\text{MeV}$.",
    difficulty: "Moderate",
    topic: "Nucleon Separation Energy",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-13-13",
    subject: "physics",
    chapterId: "phy-13",
    question: "A nucleus $X$ of mass number $A = 200$ and binding energy per nucleon $7.5\\,\\text{MeV}$ undergoes fission into two daughter nuclei $Y$ ($A = 110$, $BE/A = 8.4\\,\\text{MeV}$) and $Z$ ($A = 90$, $BE/A = 8.2\\,\\text{MeV}$). What is the energy released in this fission?",
    options: [
      "$162\\,\\text{MeV}$",
      "$180\\,\\text{MeV}$",
      "$144\\,\\text{MeV}$",
      "$324\\,\\text{MeV}$"
    ],
    correctIndex: 0,
    explanation: "Initial total binding energy is $200 \\times 7.5 = 1500\\,\\text{MeV}$. Final total binding energy is $110 \\times 8.4 + 90 \\times 8.2 = 924 + 738 = 1662\\,\\text{MeV}$. Energy released is $Q = 1662 - 1500 = 162\\,\\text{MeV}$.",
    difficulty: "Moderate",
    topic: "Fission Q-Value",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-13-14",
    subject: "physics",
    chapterId: "phy-13",
    question: "Two identical deuterons (${}^2_1\\text{H}$), each modelled as a sphere of radius $R = 2.0\\,\\text{fm}$, are fired directly toward each other with equal speeds in their centre-of-mass frame so that they just touch ($d = 2R = 4.0\\,\\text{fm}$). Taking $\\frac{e^2}{4\\pi\\varepsilon_0} = 1.44\\,\\text{MeV}\\cdot\\text{fm}$, what minimum kinetic energy must each deuteron possess?",
    options: [
      "$360\\,\\text{keV}$",
      "$180\\,\\text{keV}$",
      "$720\\,\\text{keV}$",
      "$90\\,\\text{keV}$"
    ],
    correctIndex: 1,
    explanation: "At contact ($d = 4.0\\,\\text{fm}$), the electrostatic potential energy of the two-deuteron system is $U = \\frac{e^2}{4\\pi\\varepsilon_0 d} = \\frac{1.44\\,\\text{MeV}\\cdot\\text{fm}}{4.0\\,\\text{fm}} = 0.36\\,\\text{MeV} = 360\\,\\text{keV}$. Since both deuterons share the required initial kinetic energy equally ($2K = U$), each needs $K = 180\\,\\text{keV}$.",
    difficulty: "Tricky",
    topic: "Coulomb Barrier in Nuclear Fusion",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-13-15",
    subject: "physics",
    chapterId: "phy-13",
    question: "Using $R = R_0 A^{1/3}$ with $R_0 = 1.2\\,\\text{fm}$ and taking the average mass of a nucleon as $m = 1.66 \\times 10^{-27}\\,\\text{kg}$, what is the approximate mass density of nuclear matter?",
    options: [
      "$2.3 \\times 10^{14}\\,\\text{kg/m}^3$",
      "$4.6 \\times 10^{16}\\,\\text{kg/m}^3$",
      "$2.3 \\times 10^{17}\\,\\text{kg/m}^3$",
      "$1.1 \\times 10^{18}\\,\\text{kg/m}^3$"
    ],
    correctIndex: 2,
    explanation: "Nuclear density is $\\rho = \\frac{Am}{\\frac{4}{3}\\pi R_0^3 A} = \\frac{3m}{4\\pi R_0^3} = \\frac{3 \\times 1.66 \\times 10^{-27}}{4\\pi (1.2 \\times 10^{-15})^3} \\approx \\frac{4.98 \\times 10^{-27}}{2.17 \\times 10^{-44}} \\approx 2.3 \\times 10^{17}\\,\\text{kg/m}^3$.",
    difficulty: "Tricky",
    topic: "Nuclear Matter Density",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-13-16",
    subject: "physics",
    chapterId: "phy-13",
    question: "Each fission of ${}^{235}_{92}\\text{U}$ releases $200\\,\\text{MeV}$ of energy. How many milligrams of ${}^{235}_{92}\\text{U}$ undergo fission to supply $1.92\\,\\text{MW}$ of thermal power continuously for $1000\\,\\text{s}$? ($N_A = 6.0 \\times 10^{23}\\,\\text{mol}^{-1}$, $1\\,\\text{eV} = 1.6 \\times 10^{-19}\\,\\text{J}$)",
    options: [
      "$2.35\\,\\text{mg}$",
      "$11.75\\,\\text{mg}$",
      "$47.0\\,\\text{mg}$",
      "$23.5\\,\\text{mg}$"
    ],
    correctIndex: 3,
    explanation: "Total energy required is $E = P t = 1.92 \\times 10^6 \\times 1000 = 1.92 \\times 10^9\\,\\text{J}$. Energy per fission is $E_f = 200 \\times 10^6 \\times 1.6 \\times 10^{-19} = 3.2 \\times 10^{-11}\\,\\text{J}$. Number of fissions is $N = \\frac{1.92 \\times 10^9}{3.2 \\times 10^{-11}} = 6.0 \\times 10^{19}$, which is $\\frac{6.0 \\times 10^{19}}{6.0 \\times 10^{23}} = 10^{-4}\\,\\text{mol}$. Hence mass consumed is $m = 235 \\times 10^{-4}\\,\\text{g} = 23.5\\,\\text{mg}$.",
    difficulty: "Tricky",
    topic: "Reactor Fuel Consumption",
    source: "Outside Bank Exclusive"
  },

  // =========================================================================
  // Chapter 14: Semiconductor Electronics (phy-14)
  // =========================================================================
  {
    id: "OUT-PHY-14-07",
    subject: "physics",
    chapterId: "phy-14",
    question: "At absolute zero ($T = 0\\,\\text{K}$), how are the valence band and conduction band of a pure intrinsic semiconductor populated?",
    options: [
      "The valence band is completely filled and the conduction band is completely empty, separated by a small energy gap ($E_g < 3\\,\\text{eV}$).",
      "The valence band and conduction band overlap with zero forbidden energy gap.",
      "Both the valence band and the conduction band are partially half-filled.",
      "The valence band is completely empty and the conduction band is completely filled."
    ],
    correctIndex: 0,
    explanation: "At $T = 0\\,\\text{K}$, no thermal excitation occurs, so all valence electrons remain bound in the valence band (completely filled) while the conduction band is completely empty. Because $E_g < 3\\,\\text{eV}$ ($\\approx 1.1\\,\\text{eV}$ for Si), thermal excitation populates the conduction band at room temperature.",
    difficulty: "Easy",
    topic: "Energy Band Theory of Solids",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-14-08",
    subject: "physics",
    chapterId: "phy-14",
    question: "A sinusoidal AC voltage of frequency $50\\,\\text{Hz}$ is applied to a half-wave rectifier feeding a pure resistive load. What is the fundamental ripple frequency of the pulsating DC output across the load?",
    options: [
      "$25\\,\\text{Hz}$",
      "$50\\,\\text{Hz}$",
      "$100\\,\\text{Hz}$",
      "$0\\,\\text{Hz}$"
    ],
    correctIndex: 1,
    explanation: "A half-wave rectifier conducts only during one half-cycle per AC input period, so the output pulse repeats once every input period $T = 1/f$. Hence the fundamental ripple frequency equals the input mains frequency, $50\\,\\text{Hz}$.",
    difficulty: "Easy",
    topic: "Half-Wave Rectifier",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-14-09",
    subject: "physics",
    chapterId: "phy-14",
    question: "In an unbiased $p$-$n$ junction diode at thermal equilibrium, which statement correctly describes the diffusion and drift currents across the junction?",
    options: [
      "Both diffusion current and drift current are individually zero.",
      "Diffusion current flows from $n$-side to $p$-side and exceeds drift current.",
      "Diffusion current and drift current are equal in magnitude and opposite in direction, yielding zero net current.",
      "Only majority electrons cross the junction while holes remain stationary."
    ],
    correctIndex: 2,
    explanation: "At equilibrium with no external bias, majority carriers diffuse across the concentration gradient ($p \\to n$ for holes, $n \\to p$ for electrons), while the built-in electric field sweeps minority carriers in the opposite direction (drift). In steady state, $I_{\\text{diffusion}} = I_{\\text{drift}}$ in opposite directions, so net current is zero.",
    difficulty: "Easy",
    topic: "p-n Junction Equilibrium",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-14-10",
    subject: "physics",
    chapterId: "phy-14",
    question: "A two-input digital logic gate produces a HIGH ($1$) output ONLY when both inputs $A$ and $B$ are LOW ($0$), and gives a LOW ($0$) output for all other input combinations. Which gate is this?",
    options: [
      "NAND gate",
      "XOR gate",
      "AND gate",
      "NOR gate"
    ],
    correctIndex: 3,
    explanation: "The truth table $(0,0)\\to 1$, $(0,1)\\to 0$, $(1,0)\\to 0$, $(1,1)\\to 0$ corresponds to $Y = \\overline{A + B} = \\overline{A}\\cdot\\overline{B}$, which is the definition of a NOR gate.",
    difficulty: "Moderate",
    topic: "Logic Gate Truth Table",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-14-11",
    subject: "physics",
    chapterId: "phy-14",
    question: "An ideal $12\\,\\text{V}$ DC battery is connected in series with a $2\\,\\Omega$ resistor to a parallel combination of two branches: Branch $1$ has a $4\\,\\Omega$ resistor in series with an ideal forward-biased diode $D_1$, and Branch $2$ has a $6\\,\\Omega$ resistor in series with an ideal reverse-biased diode $D_2$. What is the current drawn from the battery?",
    options: [
      "$2.0\\,\\text{A}$",
      "$2.73\\,\\text{A}$",
      "$3.0\\,\\text{A}$",
      "$1.5\\,\\text{A}$"
    ],
    correctIndex: 0,
    explanation: "The ideal reverse-biased diode $D_2$ acts as an open circuit, blocking current in Branch $2$. The ideal forward-biased diode $D_1$ acts as a closed switch with zero voltage drop. Thus total resistance is $R_{\\text{eq}} = 2 + 4 = 6\\,\\Omega$, and battery current is $I = \\frac{12}{6} = 2.0\\,\\text{A}$.",
    difficulty: "Moderate",
    topic: "Ideal Diode Circuit Analysis",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-14-12",
    subject: "physics",
    chapterId: "phy-14",
    question: "Two pure silicon wafers $A$ and $B$ at $300\\,\\text{K}$ are doped to equal majority carrier concentrations ($N_D = N_A = 1.0 \\times 10^{22}\\,\\text{m}^{-3}$), with wafer $A$ doped with arsenic ($n$-type) and wafer $B$ doped with boron ($p$-type). Given $\\mu_e = 0.135\\,\\text{m}^2/(\\text{V}\\cdot\\text{s})$ and $\\mu_h = 0.045\\,\\text{m}^2/(\\text{V}\\cdot\\text{s})$, what is the ratio of their electrical conductivities ($\\sigma_A : \\sigma_B$)?",
    options: [
      "$1 : 3$",
      "$3 : 1$",
      "$1 : 1$",
      "$9 : 1$"
    ],
    correctIndex: 1,
    explanation: "Neglecting minority carriers ($N_D, N_A \\gg n_i$), $\\sigma_A \\approx e N_D \\mu_e$ and $\\sigma_B \\approx e N_A \\mu_h$. Because $N_D = N_A$, $\\frac{\\sigma_A}{\\sigma_B} = \\frac{\\mu_e}{\\mu_h} = \\frac{0.135}{0.045} = 3 : 1$.",
    difficulty: "Moderate",
    topic: "Extrinsic Semiconductor Conductivity",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-14-13",
    subject: "physics",
    chapterId: "phy-14",
    question: "A full-wave bridge rectifier using four silicon diodes (each having a constant forward drop of $0.7\\,\\text{V}$ and zero dynamic resistance) is driven by a transformer secondary supplying $10\\,\\text{V}$ RMS AC. What is the peak output voltage across the load resistor?",
    options: [
      "$14.1\\,\\text{V}$",
      "$13.4\\,\\text{V}$",
      "$12.7\\,\\text{V}$",
      "$8.6\\,\\text{V}$"
    ],
    correctIndex: 2,
    explanation: "The peak secondary AC voltage is $V_m = \\sqrt{2}\\,V_{\\text{rms}} = 1.414 \\times 10 = 14.14\\,\\text{V}$. In a bridge rectifier, two diodes conduct in series during every half-cycle, introducing a total drop of $2 \\times 0.7 = 1.4\\,\\text{V}$. Thus $V_{\\text{out, peak}} = 14.14 - 1.4 = 12.74\\,\\text{V} \\approx 12.7\\,\\text{V}$.",
    difficulty: "Moderate",
    topic: "Bridge Rectifier Peak Output",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-14-14",
    subject: "physics",
    chapterId: "phy-14",
    question: "A Zener diode of breakdown voltage $V_Z = 8\\,\\text{V}$ and maximum power rating $P_{Z,\\max} = 0.4\\,\\text{W}$ is connected in a voltage regulator with a series resistor $R_s = 120\\,\\Omega$ and a fixed load resistor $R_L = 400\\,\\Omega$. What is the maximum safe unregulated input voltage $V_{\\text{in},\\max}$?",
    options: [
      "$10.4\\,\\text{V}$",
      "$14.0\\,\\text{V}$",
      "$18.4\\,\\text{V}$",
      "$16.4\\,\\text{V}$"
    ],
    correctIndex: 3,
    explanation: "While regulating at $V_Z = 8\\,\\text{V}$, load current is $I_L = \\frac{8}{400} = 20\\,\\text{mA}$. Maximum permissible Zener current is $I_{Z,\\max} = \\frac{P_{Z,\\max}}{V_Z} = \\frac{0.4}{8} = 50\\,\\text{mA}$. Maximum total current through $R_s$ is $I_{s,\\max} = 20 + 50 = 70\\,\\text{mA}$, so $V_{\\text{in},\\max} = V_Z + I_{s,\\max}R_s = 8 + (0.070)(120) = 16.4\\,\\text{V}$.",
    difficulty: "Tricky",
    topic: "Zener Regulator Input Voltage Limit",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-PHY-14-15",
    subject: "physics",
    chapterId: "phy-14",
    question: "A $10\\,\\text{V}$ ideal DC source is connected in series with a $100\\,\\Omega$ resistor to a node $X$. From node $X$ to ground ($0\\,\\text{V}$), a silicon diode ($V_{\\gamma} = 0.7\\,\\text{V}$) and a germanium diode ($V_{\\gamma} = 0.3\\,\\text{V}$), both with zero dynamic resistance, are connected directly in parallel in forward bias. What are the currents $I_{\\text{Si}}$ and $I_{\\text{Ge}}$ through the silicon and germanium diodes respectively?",
    options: [
      "$I_{\\text{Si}} = 0\\,\\text{mA},\\; I_{\\text{Ge}} = 97\\,\\text{mA}$",
      "$I_{\\text{Si}} = 46.5\\,\\text{mA},\\; I_{\\text{Ge}} = 50.5\\,\\text{mA}$",
      "$I_{\\text{Si}} = 93\\,\\text{mA},\\; I_{\\text{Ge}} = 0\\,\\text{mA}$",
      "$I_{\\text{Si}} = 48.5\\,\\text{mA},\\; I_{\\text{Ge}} = 48.5\\,\\text{mA}$"
    ],
    correctIndex: 0,
    explanation: "Because the germanium diode turns on at a lower forward voltage ($0.3\\,\\text{V}$), it conducts first and clamps the node voltage at $V_X = 0.3\\,\\text{V}$. Since $0.3\\,\\text{V} < 0.7\\,\\text{V}$, the silicon diode never reaches its threshold voltage and stays off ($I_{\\text{Si}} = 0$). All the current flows through the germanium diode: $I_{\\text{Ge}} = \\frac{10 - 0.3}{100} = 0.097\\,\\text{A} = 97\\,\\text{mA}$.",
    difficulty: "Tricky",
    topic: "Parallel Dissimilar Diodes",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-PHY-14-16",
    subject: "physics",
    chapterId: "phy-14",
    question: "In a combinational logic circuit, inputs $A$ and $B$ are fed to an AND gate (producing output $X$) and simultaneously to a NOR gate (producing output $Z$). The signals $X$ and $Z$ are then fed into an OR gate to obtain the final output $Y$. Which single logic gate is this circuit equivalent to?",
    options: [
      "XOR gate",
      "XNOR gate",
      "NAND gate",
      "OR gate"
    ],
    correctIndex: 1,
    explanation: "Here $X = A \\cdot B$ and $Z = \\overline{A + B} = \\overline{A}\\cdot\\overline{B}$. The final OR gate computes $Y = X + Z = A\\cdot B + \\overline{A}\\cdot\\overline{B}$, which outputs $1$ whenever $A = B$ and $0$ whenever $A \\neq B$—the truth table of an XNOR gate.",
    difficulty: "Tricky",
    topic: "Combinational Logic Equivalence",
    source: "Outside Bank Exclusive"
  }
];
