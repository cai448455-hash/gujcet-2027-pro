import { Question } from "../../types/exam";

export const PHYSICS_EXT_PART3B: Question[] = [
  // =========================================================================
  // Chapter 11: Dual Nature of Radiation and Matter (phy-11) — 35 Questions
  // Easy: 12 | Moderate: 15 | Tricky: 8
  // =========================================================================
  {
    id: "PHY-11-16",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Which of the following alkali metals has the lowest photoelectric work function and is sensitive even to visible light?",
    options: ["Caesium", "Lithium", "Sodium", "Potassium"],
    correctIndex: 0,
    explanation:
      "Among alkali metals, caesium ($\\text{Cs}$) has the lowest work function ($\\approx 2.14\\text{ eV}$), enabling photoelectric emission even under visible light.",
    difficulty: "Easy",
    topic: "Work Function of Metals",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-17",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Which optical phenomenon directly demonstrates the particle (quantum) nature of electromagnetic radiation?",
    options: [
      "Interference",
      "Photoelectric effect",
      "Diffraction",
      "Polarization",
    ],
    correctIndex: 1,
    explanation:
      "Interference, diffraction, and polarization are explained by the wave nature of light, whereas the photoelectric effect is explained by light consisting of discrete energy quanta (photons).",
    difficulty: "Easy",
    topic: "Particle Nature of Light",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-18",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Which statement is TRUE regarding the rest mass and electric charge of a photon?",
    options: [
      "It has a small positive rest mass and zero charge",
      "It has zero rest mass and a unit negative charge",
      "It has zero rest mass and zero electric charge",
      "It has a rest mass equal to $h/(c\\lambda)$ and zero charge",
    ],
    correctIndex: 2,
    explanation:
      "A photon is electrically neutral (so it is undeflected by electric and magnetic fields) and has zero rest mass.",
    difficulty: "Easy",
    topic: "Properties of Photons",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-19",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "For a fixed frequency above the threshold frequency, photoelectric current is plotted against collector plate potential at three different intensities $I_3 > I_2 > I_1$. The three curves meet on the negative potential axis at:",
    options: [
      "Three different points with $|V_{03}| > |V_{02}| > |V_{01}|$",
      "Three different points with $|V_{01}| > |V_{02}| > |V_{03}|$",
      "The origin $(0, 0)$",
      "A single common point representing the same stopping potential $V_0$",
    ],
    correctIndex: 3,
    explanation:
      "At constant frequency, the maximum kinetic energy of photoelectrons (and hence the stopping potential $V_0$) is independent of intensity, so all three curves converge at the same $-V_0$ intercept.",
    difficulty: "Easy",
    topic: "Photoelectric Effect Graphs",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-20",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Monochromatic beams of three different frequencies $\\nu_3 > \\nu_2 > \\nu_1$ (all above the threshold frequency $\\nu_0$) are incident successively on a photocell. The magnitudes of the corresponding stopping potentials satisfy:",
    options: [
      "$|V_{03}| > |V_{02}| > |V_{01}|$",
      "$|V_{01}| > |V_{02}| > |V_{03}|$",
      "$|V_{01}| = |V_{02}| = |V_{03}|$",
      "$|V_{02}| > |V_{03}| > |V_{01}|$",
    ],
    correctIndex: 0,
    explanation:
      "From $e|V_0| = h\\nu - \\phi_0$, the magnitude of stopping potential increases linearly with the frequency of incident radiation, so $|V_{03}| > |V_{02}| > |V_{01}|$.",
    difficulty: "Easy",
    topic: "Effect of Frequency on Stopping Potential",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-21",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "What is the approximate time lag between the incidence of photons (above threshold frequency) on a photosensitive metal and the emission of photoelectrons?",
    options: [
      "About $1\\text{ s}$",
      "Less than $10^{-9}\\text{ s}$ (practically instantaneous)",
      "About $10^{-3}\\text{ s}$",
      "Increases proportionally with the work function",
    ],
    correctIndex: 1,
    explanation:
      "Photoelectric emission is an instantaneous process occurring in less than $10^{-9}\\text{ s}$, because each electron absorbs an entire photon in a single elementary interaction.",
    difficulty: "Easy",
    topic: "Features of Photoelectric Effect",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-22",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "What is the energy (in joules) of a photon of frequency $6.0 \\times 10^{14}\\text{ Hz}$? ($h = 6.63 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$)",
    options: [
      "$1.105 \\times 10^{-48}\\text{ J}$",
      "$3.978 \\times 10^{-20}\\text{ J}$",
      "$3.978 \\times 10^{-19}\\text{ J}$",
      "$6.63 \\times 10^{-19}\\text{ J}$",
    ],
    correctIndex: 2,
    explanation:
      "Photon energy $E = h\\nu = (6.63 \\times 10^{-34})(6.0 \\times 10^{14}) = 3.978 \\times 10^{-19}\\text{ J}$.",
    difficulty: "Easy",
    topic: "Photon Energy",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-23",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "The photoelectric work function of a metal is $3.3\\text{ eV}$. Express this work function in joules. ($1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$)",
    options: [
      "$5.28 \\times 10^{-18}\\text{ J}$",
      "$2.06 \\times 10^{-19}\\text{ J}$",
      "$3.30 \\times 10^{-19}\\text{ J}$",
      "$5.28 \\times 10^{-19}\\text{ J}$",
    ],
    correctIndex: 3,
    explanation:
      "$\\phi_0 = 3.3 \\times 1.6 \\times 10^{-19}\\text{ J} = 5.28 \\times 10^{-19}\\text{ J}$.",
    difficulty: "Easy",
    topic: "Work Function Units",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-24",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "What is the de Broglie wavelength associated with a ball of mass $0.1\\text{ kg}$ moving with a speed of $10\\text{ m/s}$? ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$)",
    options: [
      "$6.626 \\times 10^{-34}\\text{ m}$",
      "$6.626 \\times 10^{-33}\\text{ m}$",
      "$6.626 \\times 10^{-35}\\text{ m}$",
      "$6.626 \\times 10^{-32}\\text{ m}$",
    ],
    correctIndex: 0,
    explanation:
      "Using $\\lambda = \\frac{h}{mv} = \\frac{6.626 \\times 10^{-34}}{0.1 \\times 10} = 6.626 \\times 10^{-34}\\text{ m}$. Because this wavelength is unimaginably small, wave properties of macroscopic objects are unobservable.",
    difficulty: "Easy",
    topic: "de Broglie Wavelength of Macroscopic Bodies",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-25",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "An electron, a proton, a deuteron, and an alpha particle are all accelerated from rest through the same potential difference $V$. Which particle will have the shortest de Broglie wavelength?",
    options: ["Electron", "Alpha particle", "Proton", "Deuteron"],
    correctIndex: 1,
    explanation:
      "Since $\\lambda = \\frac{h}{\\sqrt{2mqV}} \\propto \\frac{1}{\\sqrt{mq}}$ for a fixed potential $V$, the alpha particle (having the largest product $mq$) has the shortest de Broglie wavelength.",
    difficulty: "Easy",
    topic: "de Broglie Wavelength Comparison",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-26",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "What is the approximate de Broglie wavelength of an electron accelerated from rest through a potential difference of $54\\text{ V}$?",
    options: [
      "$0.54\\text{ \\AA}$",
      "$1.23\\text{ \\AA}$",
      "$1.67\\text{ \\AA}$",
      "$2.45\\text{ \\AA}$",
    ],
    correctIndex: 2,
    explanation:
      "Using $\\lambda \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA} = \\frac{12.27}{\\sqrt{54}} \\approx \\frac{12.27}{7.348} \\approx 1.67\\text{ \\AA}$.",
    difficulty: "Easy",
    topic: "de Broglie Wavelength of Electron",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-27",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "For an electron accelerated from rest through a potential difference $V$, the graph of its de Broglie wavelength $\\lambda$ (on the $y$-axis) versus $\\frac{1}{\\sqrt{V}}$ (on the $x$-axis) is:",
    options: [
      "A parabola opening upward",
      "A rectangular hyperbola",
      "A straight line with a negative slope",
      "A straight line passing through the origin with a positive slope",
    ],
    correctIndex: 3,
    explanation:
      "Since $\\lambda = \\frac{h}{\\sqrt{2m_e e}} \\left(\\frac{1}{\\sqrt{V}}\\right)$, $\\lambda$ is directly proportional to $\\frac{1}{\\sqrt{V}}$, yielding a straight line through the origin with positive slope.",
    difficulty: "Easy",
    topic: "Matter Wave Graphs",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-28",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "When monochromatic light of frequency $\\nu$ ($> \\nu_0$) falls on a metal surface, the maximum kinetic energy of emitted photoelectrons is $K$. If the frequency of incident light is doubled to $2\\nu$, the new maximum kinetic energy $K'$ will be:",
    options: [
      "Greater than $2K$",
      "Equal to $2K$",
      "Less than $2K$",
      "Equal to $K$",
    ],
    correctIndex: 0,
    explanation:
      "Initially $K = h\\nu - \\phi_0$. When frequency is doubled, $K' = 2h\\nu - \\phi_0 = 2(h\\nu - \\phi_0) + \\phi_0 = 2K + \\phi_0$. Since $\\phi_0 > 0$, $K' > 2K$.",
    difficulty: "Moderate",
    topic: "Einstein's Photoelectric Equation",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-29",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Two metals $A$ and $B$ have work functions $2.0\\text{ eV}$ and $4.2\\text{ eV}$ respectively. If monochromatic light of wavelength $400\\text{ nm}$ is incident on both metals ($hc = 1240\\text{ eV}\\cdot\\text{nm}$), photoelectric emission will occur from:",
    options: [
      "Both $A$ and $B$",
      "Only metal $A$",
      "Only metal $B$",
      "Neither $A$ nor $B$",
    ],
    correctIndex: 1,
    explanation:
      "The incident photon energy is $E = \\frac{1240}{400} = 3.1\\text{ eV}$. Since $3.1\\text{ eV} > 2.0\\text{ eV}$ but $3.1\\text{ eV} < 4.2\\text{ eV}$, photoelectrons are emitted only from metal $A$.",
    difficulty: "Moderate",
    topic: "Threshold Condition",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-30",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "An electron of mass $m_e$ and a proton of mass $m_p$ possess the same kinetic energy $K$. What is the ratio of their de Broglie wavelengths $\\frac{\\lambda_e}{\\lambda_p}$?",
    options: [
      "$\\frac{m_p}{m_e}$",
      "$\\sqrt{\\frac{m_e}{m_p}}$",
      "$\\sqrt{\\frac{m_p}{m_e}}$",
      "$1 : 1$",
    ],
    correctIndex: 2,
    explanation:
      "Since $\\lambda = \\frac{h}{\\sqrt{2mK}}$, at equal kinetic energy $K$, $\\lambda \\propto \\frac{1}{\\sqrt{m}}$. Therefore $\\frac{\\lambda_e}{\\lambda_p} = \\sqrt{\\frac{m_p}{m_e}}$.",
    difficulty: "Moderate",
    topic: "de Broglie Wavelength Comparison",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-31",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "An electron of mass $m_e$ and an alpha particle of mass $m_\\alpha$ are moving with the same speed $v$. What is the ratio of their de Broglie wavelengths $\\lambda_e : \\lambda_\\alpha$?",
    options: [
      "$m_e : m_\\alpha$",
      "$\\sqrt{m_\\alpha} : \\sqrt{m_e}$",
      "$2m_\\alpha : m_e$",
      "$m_\\alpha : m_e$",
    ],
    correctIndex: 3,
    explanation:
      "Using $\\lambda = \\frac{h}{mv}$, for identical speed $v$, $\\lambda \\propto \\frac{1}{m}$. Hence $\\frac{\\lambda_e}{\\lambda_\\alpha} = \\frac{m_\\alpha}{m_e}$.",
    difficulty: "Moderate",
    topic: "de Broglie Wavelength",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-32",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "In a photoelectric experiment, the straight-line graph of stopping potential $V_0$ (on the $y$-axis) versus incident frequency $\\nu$ (on the $x$-axis) has a $y$-intercept of $-2.4\\text{ V}$ when extrapolated. The work function of the emitter material is:",
    options: ["$2.4\\text{ eV}$", "$1.2\\text{ eV}$", "$4.8\\text{ eV}$", "$2.4\\text{ J}$"],
    correctIndex: 0,
    explanation:
      "From $V_0 = \\frac{h}{e}\\nu - \\frac{\\phi_0}{e}$, the $y$-intercept is $-\\frac{\\phi_0}{e} = -2.4\\text{ V}$, which gives $\\phi_0 = 2.4\\text{ eV}$.",
    difficulty: "Moderate",
    topic: "Stopping Potential Graph",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-33",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "What is the linear momentum of a photon of violet light of wavelength $400\\text{ nm}$? ($h = 6.6 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$)",
    options: [
      "$2.64 \\times 10^{-27}\\text{ kg}\\cdot\\text{m/s}$",
      "$1.65 \\times 10^{-27}\\text{ kg}\\cdot\\text{m/s}$",
      "$1.65 \\times 10^{-28}\\text{ kg}\\cdot\\text{m/s}$",
      "$3.30 \\times 10^{-27}\\text{ kg}\\cdot\\text{m/s}$",
    ],
    correctIndex: 1,
    explanation:
      "Momentum of a photon $p = \\frac{h}{\\lambda} = \\frac{6.6 \\times 10^{-34}}{400 \\times 10^{-9}} = 1.65 \\times 10^{-27}\\text{ kg}\\cdot\\text{m/s}$.",
    difficulty: "Moderate",
    topic: "Photon Momentum",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-34",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Through what potential difference must an electron be accelerated from rest so that its de Broglie wavelength is approximately $0.61\\text{ \\AA}$?",
    options: ["$100\\text{ V}$", "$200\\text{ V}$", "$400\\text{ V}$", "$1600\\text{ V}$"],
    correctIndex: 2,
    explanation:
      "Using $\\lambda \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}$, we get $\\sqrt{V} \\approx \\frac{12.27}{0.6135} = 20 \\implies V = 400\\text{ V}$.",
    difficulty: "Moderate",
    topic: "de Broglie Wavelength of Electron",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-35",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Light of frequency $1.5\\nu_0$ is incident on a photosensitive plate of threshold frequency $\\nu_0$. If the frequency is halved and the intensity is simultaneously doubled, the photoelectric current becomes:",
    options: [
      "Four times its initial value",
      "Double its initial value",
      "Half of its initial value",
      "Zero",
    ],
    correctIndex: 3,
    explanation:
      "The new frequency is $\\nu' = \\frac{1.5\\nu_0}{2} = 0.75\\nu_0 < \\nu_0$. Since the frequency falls below the threshold frequency $\\nu_0$, no photoelectrons are emitted regardless of intensity.",
    difficulty: "Moderate",
    topic: "Threshold Frequency",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-36",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Electrons in an X-ray tube are accelerated from rest through a potential difference of $25\\text{ kV}$. What is the shortest wavelength of the X-rays emitted? ($hc = 1240\\text{ eV}\\cdot\\text{nm}$)",
    options: [
      "$0.0496\\text{ nm}$",
      "$0.496\\text{ nm}$",
      "$0.0248\\text{ nm}$",
      "$0.124\\text{ nm}$",
    ],
    correctIndex: 0,
    explanation:
      "The maximum photon energy equals the electron kinetic energy $eV = 25000\\text{ eV}$. Thus $\\lambda_{\\min} = \\frac{hc}{eV} = \\frac{1240}{25000} = 0.0496\\text{ nm}$.",
    difficulty: "Moderate",
    topic: "Photon Energy and Minimum Wavelength",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-37",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A monochromatic light source emits $5.0 \\times 10^{19}$ photons per second of wavelength $496\\text{ nm}$. What is the radiant power of the source? ($hc = 1240\\text{ eV}\\cdot\\text{nm}$, $1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$)",
    options: ["$10\\text{ W}$", "$20\\text{ W}$", "$40\\text{ W}$", "$5\\text{ W}$"],
    correctIndex: 1,
    explanation:
      "Energy of one photon $E = \\frac{1240}{496} = 2.5\\text{ eV} = 2.5 \\times 1.6 \\times 10^{-19} = 4.0 \\times 10^{-19}\\text{ J}$. Radiant power $P = N E = (5.0 \\times 10^{19})(4.0 \\times 10^{-19}) = 20\\text{ W}$.",
    difficulty: "Moderate",
    topic: "Photon Flux and Power",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-38",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A laser beam of power $15\\text{ W}$ falls normally on a completely absorbing black surface. What is the magnitude of the radiation force exerted on the surface? ($c = 3 \\times 10^8\\text{ m/s}$)",
    options: [
      "$1.0 \\times 10^{-7}\\text{ N}$",
      "$2.5 \\times 10^{-8}\\text{ N}$",
      "$5.0 \\times 10^{-8}\\text{ N}$",
      "$4.5 \\times 10^{-7}\\text{ N}$",
    ],
    correctIndex: 2,
    explanation:
      "For complete absorption at normal incidence, radiation force $F = \\frac{dp}{dt} = \\frac{P}{c} = \\frac{15}{3 \\times 10^8} = 5.0 \\times 10^{-8}\\text{ N}$.",
    difficulty: "Moderate",
    topic: "Photon Momentum and Force",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-39",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Monochromatic photons of energy $E$ strike a metal whose work function is $\\phi_0 = \\frac{E}{3}$. What is the ratio of the maximum kinetic energy of the emitted photoelectrons to the incident photon energy ($K_{\\max} : E$)?",
    options: ["$1 : 3$", "$1 : 2$", "$3 : 4$", "$2 : 3$"],
    correctIndex: 3,
    explanation:
      "By Einstein's photoelectric equation, $K_{\\max} = E - \\phi_0 = E - \\frac{E}{3} = \\frac{2}{3}E$, so $K_{\\max} : E = 2 : 3$.",
    difficulty: "Moderate",
    topic: "Einstein's Photoelectric Equation",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-40",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A deuteron ($m_d = 2m_p$) and an alpha particle ($m_\\alpha = 4m_p$) have the same de Broglie wavelength. What is the ratio of their kinetic energies ($K_d : K_\\alpha$)?",
    options: ["$2 : 1$", "$1 : 2$", "$4 : 1$", "$1 : 4$"],
    correctIndex: 0,
    explanation:
      "Equal de Broglie wavelengths imply equal momenta ($p_d = p_\\alpha$). Since $K = \\frac{p^2}{2m} \\propto \\frac{1}{m}$, we obtain $\\frac{K_d}{K_\\alpha} = \\frac{m_\\alpha}{m_d} = \\frac{4m_p}{2m_p} = 2 : 1$.",
    difficulty: "Moderate",
    topic: "Matter Waves and Kinetic Energy",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-41",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "An electron of mass $m$ and charge $e$, initially at rest, is accelerated by a constant uniform electric field $E$. How does its de Broglie wavelength $\\lambda$ depend on time $t$?",
    options: [
      "$\\lambda \\propto t$",
      "$\\lambda \\propto \\frac{1}{t}$",
      "$\\lambda \\propto \\frac{1}{t^2}$",
      "$\\lambda \\propto \\frac{1}{\\sqrt{t}}$",
    ],
    correctIndex: 1,
    explanation:
      "Under constant force $eE$, the momentum at time $t$ is $p = Ft = eEt$. Hence $\\lambda = \\frac{h}{p} = \\frac{h}{eEt} \\propto \\frac{1}{t}$.",
    difficulty: "Moderate",
    topic: "de Broglie Wavelength Dynamics",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-42",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "What is the approximate de Broglie wavelength of a free electron having a kinetic energy of $150\\text{ eV}$?",
    options: ["$0.5\\text{ \\AA}$", "$2.0\\text{ \\AA}$", "$1.0\\text{ \\AA}$", "$12.27\\text{ \\AA}$"],
    correctIndex: 2,
    explanation:
      "An electron with kinetic energy $150\\text{ eV}$ corresponds to an accelerating voltage $V = 150\\text{ V}$, giving $\\lambda \\approx \\frac{12.27}{\\sqrt{150}} \\approx \\frac{12.27}{12.25} \\approx 1.0\\text{ \\AA}$.",
    difficulty: "Moderate",
    topic: "de Broglie Wavelength of Electron",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-43",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Light of wavelengths $248\\text{ nm}$ and $496\\text{ nm}$ is incident successively on a metal surface. If the maximum kinetic energy of the emitted photoelectrons in the first case is $3$ times that in the second case, what is the work function of the metal? ($hc = 1240\\text{ eV}\\cdot\\text{nm}$)",
    options: ["$2.50\\text{ eV}$", "$1.50\\text{ eV}$", "$3.75\\text{ eV}$", "$1.25\\text{ eV}$"],
    correctIndex: 3,
    explanation:
      "Photon energies are $E_1 = \\frac{1240}{248} = 5.0\\text{ eV}$ and $E_2 = \\frac{1240}{496} = 2.5\\text{ eV}$. Given $K_1 = 3K_2$, we have $5.0 - \\phi_0 = 3(2.5 - \\phi_0) = 7.5 - 3\\phi_0 \\implies 2\\phi_0 = 2.5 \\implies \\phi_0 = 1.25\\text{ eV}$.",
    difficulty: "Tricky",
    topic: "Einstein's Photoelectric Equation",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-44",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "When photons of energy $3\\phi_0$ strike a metal plate of work function $\\phi_0$, the fastest photoelectrons emerge with speed $v$. What photon energy is required to double the maximum speed of the emitted photoelectrons to $2v$?",
    options: ["$9\\phi_0$", "$6\\phi_0$", "$12\\phi_0$", "$8\\phi_0$"],
    correctIndex: 0,
    explanation:
      "Initially $K_1 = 3\\phi_0 - \\phi_0 = 2\\phi_0$. To double the maximum speed ($v_2 = 2v$), the maximum kinetic energy must quadruple: $K_2 = 4K_1 = 8\\phi_0$. Thus required photon energy $E_2 = K_2 + \\phi_0 = 9\\phi_0$.",
    difficulty: "Tricky",
    topic: "Maximum Photoelectron Speed",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-45",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A stationary particle of mass $M$ spontaneously splits into two fragments of unequal masses $m_1$ and $m_2$ ($m_1 \\ne m_2$) moving in opposite directions. What is the ratio of their de Broglie wavelengths $\\lambda_1 : \\lambda_2$?",
    options: [
      "$m_2 : m_1$",
      "$1 : 1$",
      "$\\sqrt{m_2} : \\sqrt{m_1}$",
      "$m_1 : m_2$",
    ],
    correctIndex: 1,
    explanation:
      "By conservation of linear momentum from rest, $\\vec{p}_1 + \\vec{p}_2 = 0$, so both fragments have equal momentum magnitudes ($p_1 = p_2$). Since $\\lambda = \\frac{h}{p}$, $\\lambda_1 : \\lambda_2 = 1 : 1$.",
    difficulty: "Tricky",
    topic: "Momentum Conservation and Matter Waves",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-11-46",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "Consider an $\\text{O}_2$ gas molecule (molecular mass $32\\text{ u}$) at absolute temperature $200\\text{ K}$ and a $\\text{He}$ atom (atomic mass $4\\text{ u}$) at $400\\text{ K}$. Using thermal average kinetic energy $K = \\frac{3}{2}k_B T$, what is the ratio of their de Broglie wavelengths $\\lambda_{\\text{O}_2} : \\lambda_{\\text{He}}$?",
    options: ["$2 : 1$", "$1 : 4$", "$1 : 2$", "$1 : 2\\sqrt{2}$"],
    correctIndex: 2,
    explanation:
      "Thermal de Broglie wavelength is $\\lambda = \\frac{h}{\\sqrt{2m(\\frac{3}{2}k_B T)}} \\propto \\frac{1}{\\sqrt{mT}}$. Therefore $\\frac{\\lambda_{\\text{O}_2}}{\\lambda_{\\text{He}}} = \\sqrt{\\frac{4 \\times 400}{32 \\times 200}} = \\sqrt{\\frac{1}{4}} = 1 : 2$.",
    difficulty: "Tricky",
    topic: "Thermal de Broglie Wavelength",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-47",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A photosensitive plate of area $10\\text{ cm}^2$ is illuminated normally by monochromatic light of intensity $663\\text{ W/m}^2$ and wavelength $300\\text{ nm}$. If $1\\%$ of the incident photons successfully eject photoelectrons, what is the saturation photocurrent? ($h = 6.63 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, $c = 3 \\times 10^8\\text{ m/s}$, $e = 1.6 \\times 10^{-19}\\text{ C}$)",
    options: ["$16\\text{ mA}$", "$0.16\\text{ mA}$", "$3.2\\text{ mA}$", "$1.6\\text{ mA}$"],
    correctIndex: 3,
    explanation:
      "Incident power $P = IA = 663 \\times 10^{-3}\\text{ W}$. Photon energy $E = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{300 \\times 10^{-9}} = 6.63 \\times 10^{-19}\\text{ J}$. Photon rate $N = \\frac{P}{E} = 10^{18}\\text{ s}^{-1}$. With $1\\%$ efficiency, $N_e = 10^{16}\\text{ s}^{-1}$, so $I_s = N_e e = 10^{16} \\times 1.6 \\times 10^{-19} = 1.6\\text{ mA}$.",
    difficulty: "Tricky",
    topic: "Quantum Efficiency and Photocurrent",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-48",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "An electrically isolated silver sphere of work function $4.7\\text{ eV}$ is suspended in vacuum and continuously irradiated with ultraviolet light of wavelength $200\\text{ nm}$ ($hc = 1240\\text{ eV}\\cdot\\text{nm}$). What is the maximum positive electric potential acquired by the sphere?",
    options: ["$1.5\\text{ V}$", "$6.2\\text{ V}$", "$4.7\\text{ V}$", "$3.1\\text{ V}$"],
    correctIndex: 0,
    explanation:
      "Incident photon energy $E = \\frac{1240}{200} = 6.2\\text{ eV}$, so maximum photoelectron kinetic energy is $K_{\\max} = 6.2 - 4.7 = 1.5\\text{ eV}$. As electrons escape, the sphere charges positively until its potential reaches $V_{\\max} = \\frac{K_{\\max}}{e} = 1.5\\text{ V}$, arresting further escape.",
    difficulty: "Tricky",
    topic: "Photoelectric Charging of Isolated Sphere",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-49",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "When light of wavelength $\\lambda$ is incident on a metallic surface, the stopping potential is $4.0\\text{ V}$. When light of wavelength $1.5\\lambda$ is incident on the same surface, the stopping potential becomes $2.0\\text{ V}$. What is the threshold wavelength $\\lambda_0$ of the metal in terms of $\\lambda$?",
    options: ["$2\\lambda$", "$3\\lambda$", "$4\\lambda$", "$6\\lambda$"],
    correctIndex: 1,
    explanation:
      "Using $eV_s = \\frac{hc}{\\lambda} - \\frac{hc}{\\lambda_0}$: $4.0\\text{ eV} = \\frac{hc}{\\lambda} - \\phi_0$ and $2.0\\text{ eV} = \\frac{2hc}{3\\lambda} - \\phi_0$. Subtracting gives $2.0\\text{ eV} = \\frac{hc}{3\\lambda} \\implies \\frac{hc}{\\lambda} = 6.0\\text{ eV}$. Thus $\\phi_0 = 6.0 - 4.0 = 2.0\\text{ eV} = \\frac{hc}{\\lambda_0}$, giving $\\lambda_0 = 3\\lambda$.",
    difficulty: "Tricky",
    topic: "Threshold Wavelength Calculation",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-11-50",
    subject: "physics",
    chapterId: "phy-11",
    question:
      "A monochromatic laser beam of power $P = 30\\text{ W}$ strikes a flat, perfectly reflecting mirror at an angle of incidence of $60^\\circ$ to the normal. What is the magnitude of the radiation force exerted on the mirror? ($c = 3 \\times 10^8\\text{ m/s}$)",
    options: [
      "$2.0 \\times 10^{-7}\\text{ N}$",
      "$5.0 \\times 10^{-8}\\text{ N}$",
      "$1.0 \\times 10^{-7}\\text{ N}$",
      "$1.73 \\times 10^{-7}\\text{ N}$",
    ],
    correctIndex: 2,
    explanation:
      "For specular reflection at angle $\\theta = 60^\\circ$ to the normal, the normal momentum transferred per unit energy is $\\frac{2\\cos\\theta}{c}$. Hence $F = \\frac{2P\\cos 60^\\circ}{c} = \\frac{2 \\times 30 \\times 0.5}{3 \\times 10^8} = 1.0 \\times 10^{-7}\\text{ N}$.",
    difficulty: "Tricky",
    topic: "Oblique Radiation Pressure",
    source: "Self-Made GUJCET 2027",
  },

  // =========================================================================
  // Chapter 12: Atoms (phy-12) — 35 Questions
  // Easy: 12 | Moderate: 15 | Tricky: 8
  // =========================================================================
  {
    id: "PHY-12-16",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In Rutherford's alpha-particle scattering experiment, most alpha particles pass almost undeflected through the thin gold foil because:",
    options: [
      "Alpha particles have very small mass",
      "Gold nuclei attract alpha particles uniformly",
      "Electrons completely shield the nuclear charge",
      "Most of the space inside the atom is empty",
    ],
    correctIndex: 3,
    explanation:
      "The positive charge and nearly all the mass of an atom are concentrated in a tiny central nucleus ($\\sim 10^{-14}\\text{ m}$), leaving most of the atomic volume ($\sim 10^{-10}\\text{ m}$) empty.",
    difficulty: "Easy",
    topic: "Rutherford Nuclear Model",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-12-17",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Which spectral series of the hydrogen atom lies in the visible region of the electromagnetic spectrum?",
    options: [
      "Balmer series",
      "Lyman series",
      "Paschen series",
      "Brackett series",
    ],
    correctIndex: 0,
    explanation:
      "Electronic transitions ending at the $n = 2$ level constitute the Balmer series, whose prominent lines ($\\text{H}_\\alpha, \\text{H}_\\beta, \\text{H}_\\gamma, \\text{H}_\\delta$) lie in the visible spectrum.",
    difficulty: "Easy",
    topic: "Hydrogen Spectral Series",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-12-18",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "The Paschen series of the hydrogen emission spectrum lies in which region of the electromagnetic spectrum?",
    options: ["Ultraviolet", "Infrared", "Visible", "X-ray"],
    correctIndex: 1,
    explanation:
      "Transitions ending at $n = 3$ form the Paschen series, whose photon energies are smaller than $1.51\\text{ eV}$ and wavelengths lie entirely in the infrared region.",
    difficulty: "Easy",
    topic: "Hydrogen Spectral Series",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-12-19",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In the expression $E_n = -\\frac{13.6}{n^2}\\text{ eV}$ for the total energy of an electron in the $n$-th orbit of hydrogen, what does the negative sign signify?",
    options: [
      "The electron moves in the clockwise direction",
      "The kinetic energy of the electron is negative",
      "The electron is bound to the nucleus",
      "The nucleus carries a negative charge",
    ],
    correctIndex: 2,
    explanation:
      "With zero potential energy chosen at infinite separation, a negative total energy indicates a bound state: external energy must be supplied to free the electron from the nucleus.",
    difficulty: "Easy",
    topic: "Energy Levels in Hydrogen",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-20",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "For an electron revolving in any stationary Bohr orbit of the hydrogen atom, what is the ratio of its kinetic energy $K$ to its electrostatic potential energy $U$?",
    options: ["$+2$", "$-2$", "$+\\frac{1}{2}$", "$-\\frac{1}{2}$"],
    correctIndex: 3,
    explanation:
      "In a circular Bohr orbit, $K = \\frac{e^2}{8\\pi\\varepsilon_0 r}$ and $U = -\\frac{e^2}{4\\pi\\varepsilon_0 r}$, so $\\frac{K}{U} = -\\frac{1}{2}$.",
    difficulty: "Easy",
    topic: "Bohr Orbit Energies",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-12-21",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "What is the first excitation energy of a hydrogen atom (transition from $n = 1$ to $n = 2$)?",
    options: ["$10.2\\text{ eV}$", "$13.6\\text{ eV}$", "$3.4\\text{ eV}$", "$1.89\\text{ eV}$"],
    correctIndex: 0,
    explanation:
      "First excitation energy $\\Delta E = E_2 - E_1 = -3.4 - (-13.6) = 10.2\\text{ eV}$.",
    difficulty: "Easy",
    topic: "Excitation Energy",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-12-22",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "What is the ionization potential of a hydrogen atom in its ground state ($E_1 = -13.6\\text{ eV}$)?",
    options: ["$10.2\\text{ V}$", "$13.6\\text{ V}$", "$3.4\\text{ V}$", "$27.2\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "Ionization energy from the ground state is $13.6\\text{ eV}$, so the corresponding ionization potential is $\\frac{13.6\\text{ eV}}{e} = 13.6\\text{ V}$.",
    difficulty: "Easy",
    topic: "Ionization Potential",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-12-23",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "According to Bohr's model of the hydrogen atom, the radius $r_n$ of the $n$-th allowed stationary orbit is proportional to:",
    options: ["$n$", "$\\frac{1}{n^2}$", "$n^2$", "$n^3$"],
    correctIndex: 2,
    explanation:
      "From Bohr's radius expression $r_n = \\frac{\\varepsilon_0 h^2 n^2}{\\pi m e^2}$, we have $r_n \\propto n^2$.",
    difficulty: "Easy",
    topic: "Bohr Radius Scaling",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-12-24",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Taking the first Bohr radius of hydrogen as $a_0 = 0.53\\text{ \\AA}$, what is the radius of the second Bohr orbit ($n = 2$)?",
    options: ["$1.06\\text{ \\AA}$", "$1.59\\text{ \\AA}$", "$4.77\\text{ \\AA}$", "$2.12\\text{ \\AA}$"],
    correctIndex: 3,
    explanation:
      "Using $r_n = n^2 a_0$, for $n = 2$ we get $r_2 = 2^2 \\times 0.53 = 4 \\times 0.53 = 2.12\\text{ \\AA}$.",
    difficulty: "Easy",
    topic: "Bohr Radius",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-25",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "According to Bohr's postulates, an electron in a hydrogen atom emits a photon of electromagnetic radiation when:",
    options: [
      "It makes a transition from a higher energy stationary orbit to a lower energy stationary orbit",
      "It revolves uniformly inside a single stationary orbit",
      "It jumps from a lower energy orbit to a higher energy orbit",
      "Its orbital speed remains constant in the ground state",
    ],
    correctIndex: 0,
    explanation:
      "Electrons do not radiate while in stationary orbits; emission occurs only during downward transitions ($E_i \\to E_f$ with $E_i > E_f$), releasing a photon of energy $h\\nu = E_i - E_f$.",
    difficulty: "Easy",
    topic: "Bohr's Postulates",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-26",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Bohr's atomic model successfully explains the quantitative spectral wavelengths of:",
    options: [
      "All neutral multi-electron atoms",
      "Hydrogen and hydrogen-like single-electron ions only",
      "Helium and neon gases equally well",
      "All alkali metal atoms",
    ],
    correctIndex: 1,
    explanation:
      "Bohr's model accounts only for a single electron orbiting a central nucleus (such as $\\text{H}$, $\\text{He}^+$, $\\text{Li}^{2+}$) and fails for multi-electron atoms due to electron-electron interactions.",
    difficulty: "Easy",
    topic: "Limitations of Bohr Model",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-27",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Which electronic transition in a hydrogen atom produces the longest wavelength line of the Lyman series?",
    options: [
      "$n = \\infty \\to n = 1$",
      "$n = 3 \\to n = 1$",
      "$n = 2 \\to n = 1$",
      "$n = 3 \\to n = 2$",
    ],
    correctIndex: 2,
    explanation:
      "The longest wavelength corresponds to the smallest energy difference in the Lyman series ($n_1 = 1$), which occurs for the transition $n = 2 \\to n = 1$.",
    difficulty: "Easy",
    topic: "Lyman Series",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-28",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Taking the Rydberg constant $R = 1.097 \\times 10^7\\text{ m}^{-1}$, what is the approximate shortest wavelength (series limit) in the Lyman series of hydrogen?",
    options: ["$121.6\\text{ nm}$", "$364.6\\text{ nm}$", "$656.3\\text{ nm}$", "$91.2\\text{ nm}$"],
    correctIndex: 3,
    explanation:
      "At the Lyman series limit ($n_2 = \\infty, n_1 = 1$), $\\frac{1}{\\lambda_{\\min}} = R\\left(\\frac{1}{1^2} - 0\\right) = R$, so $\\lambda_{\\min} = \\frac{1}{1.097 \\times 10^7}\\text{ m} \\approx 91.2\\text{ nm}$.",
    difficulty: "Moderate",
    topic: "Series Limit Wavelength",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-29",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "What is the ratio of the first Bohr orbit radius of singly ionized helium ($\\text{He}^+$, $Z = 2$) to the first Bohr orbit radius of hydrogen ($\\text{H}$, $Z = 1$)?",
    options: ["$1 : 2$", "$2 : 1$", "$1 : 4$", "$4 : 1$"],
    correctIndex: 0,
    explanation:
      "For a hydrogen-like ion, $r_n = \\frac{n^2 a_0}{Z}$. For $n = 1$, $r_1 \\propto \\frac{1}{Z}$, so $r_{\\text{He}^+} : r_{\\text{H}} = 1 : 2$.",
    difficulty: "Moderate",
    topic: "Hydrogen-Like Ions",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-30",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "What is the ground-state ionization energy of a singly ionized helium atom ($\\text{He}^+$, $Z = 2$)? (Ground-state energy of hydrogen $= -13.6\\text{ eV}$)",
    options: ["$27.2\\text{ eV}$", "$54.4\\text{ eV}$", "$13.6\\text{ eV}$", "$122.4\\text{ eV}$"],
    correctIndex: 1,
    explanation:
      "For a hydrogen-like species, $E_1 = -13.6 Z^2\\text{ eV}$. With $Z = 2$, $E_1 = -13.6 \\times 4 = -54.4\\text{ eV}$, so the ionization energy is $+54.4\\text{ eV}$.",
    difficulty: "Moderate",
    topic: "Ionization Energy of Ions",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-12-31",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In the Balmer series of the hydrogen spectrum, what is the ratio of the longest wavelength $\\lambda_{\\max}$ to the shortest wavelength $\\lambda_{\\min}$?",
    options: ["$5 : 9$", "$36 : 5$", "$9 : 5$", "$27 : 5$"],
    correctIndex: 2,
    explanation:
      "For Balmer ($n_1 = 2$): $\\frac{1}{\\lambda_{\\max}} = R\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = \\frac{5R}{36}$ and $\\frac{1}{\\lambda_{\\min}} = R\\left(\\frac{1}{4} - 0\\right) = \\frac{R}{4}$. Thus $\\frac{\\lambda_{\\max}}{\\lambda_{\\min}} = \\frac{36/5}{4} = \\frac{9}{5}$.",
    difficulty: "Moderate",
    topic: "Balmer Series Ratios",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-12-32",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "An electron in a hydrogen atom jumps from the $n = 5$ orbit to the $n = 2$ orbit. What is the magnitude of the change in its orbital angular momentum?",
    options: [
      "$\\frac{h}{2\\pi}$",
      "$\\frac{h}{\\pi}$",
      "$\\frac{5h}{2\\pi}$",
      "$\\frac{3h}{2\\pi}$",
    ],
    correctIndex: 3,
    explanation:
      "By Bohr's quantization rule, $L_n = \\frac{nh}{2\\pi}$. Therefore $|\\Delta L| = L_5 - L_2 = (5 - 2)\\frac{h}{2\\pi} = \\frac{3h}{2\\pi}$.",
    difficulty: "Moderate",
    topic: "Angular Momentum Change",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-33",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In Bohr's model of the hydrogen atom, the equivalent electric current $I_n$ produced by the orbital motion of the electron in the $n$-th stationary state varies with $n$ as:",
    options: ["$n^{-3}$", "$n^{-2}$", "$n^{-1}$", "$n^3$"],
    correctIndex: 0,
    explanation:
      "Equivalent current $I_n = \\frac{e}{T_n}$. Since orbital time period $T_n = \\frac{2\\pi r_n}{v_n} \\propto \\frac{n^2}{1/n} = n^3$, we have $I_n \\propto n^{-3}$.",
    difficulty: "Moderate",
    topic: "Equivalent Current in Bohr Orbit",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-34",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "An electron in a hydrogen atom makes a transition from $n = 2$ ($E_2 = -3.4\\text{ eV}$) to $n = 1$ ($E_1 = -13.6\\text{ eV}$). What is the wavelength of the emitted photon? ($hc = 1240\\text{ eV}\\cdot\\text{nm}$)",
    options: ["$91.2\\text{ nm}$", "$121.6\\text{ nm}$", "$102.5\\text{ nm}$", "$656.3\\text{ nm}$"],
    correctIndex: 1,
    explanation:
      "Emitted photon energy $\\Delta E = -3.4 - (-13.6) = 10.2\\text{ eV}$. Wavelength $\\lambda = \\frac{hc}{\\Delta E} = \\frac{1240}{10.2} \\approx 121.6\\text{ nm}$.",
    difficulty: "Moderate",
    topic: "Spectral Line Wavelength",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-35",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "How does the orbital magnetic dipole moment $\\mu_n$ of an electron in the $n$-th Bohr orbit of hydrogen depend on the principal quantum number $n$?",
    options: [
      "$\\mu_n \\propto n^2$",
      "$\\mu_n \\propto \\frac{1}{n}$",
      "$\\mu_n \\propto n$",
      "$\\mu_n$ is independent of $n$",
    ],
    correctIndex: 2,
    explanation:
      "Orbital magnetic moment $\\mu_n = \\frac{e}{2m_e} L_n = \\frac{e}{2m_e}\\left(\\frac{nh}{2\\pi}\\right)$, which is directly proportional to $n$.",
    difficulty: "Moderate",
    topic: "Orbital Magnetic Moment",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-36",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In Rutherford's alpha-scattering experiment, if the kinetic energy of an alpha particle approaching a stationary gold nucleus head-on is doubled, the distance of closest approach becomes:",
    options: ["Four times", "Double", "One-fourth", "Half"],
    correctIndex: 3,
    explanation:
      "At closest approach, $K = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(Ze)(2e)}{r_0}$, so $r_0 \\propto \\frac{1}{K}$. Doubling $K$ halves the distance of closest approach.",
    difficulty: "Moderate",
    topic: "Distance of Closest Approach",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-37",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "An alpha particle and a proton having the same kinetic energy approach a heavy stationary nucleus head-on. What is the ratio of their distances of closest approach ($r_\\alpha : r_p$)?",
    options: ["$2 : 1$", "$1 : 2$", "$4 : 1$", "$1 : 1$"],
    correctIndex: 0,
    explanation:
      "Distance of closest approach $r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Z e q}{K}$. For equal $K$ and the same target $Z$, $r_0 \\propto q$, giving $r_\\alpha : r_p = 2e : e = 2 : 1$.",
    difficulty: "Moderate",
    topic: "Distance of Closest Approach",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-38",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "A hydrogen atom initially in its first excited state ($n = 2$) absorbs a photon and jumps to the $n = 4$ state. What is the energy of the absorbed photon? ($E_1 = -13.6\\text{ eV}$)",
    options: ["$1.89\\text{ eV}$", "$2.55\\text{ eV}$", "$3.40\\text{ eV}$", "$12.75\\text{ eV}$"],
    correctIndex: 1,
    explanation:
      "$E_2 = -\\frac{13.6}{4} = -3.40\\text{ eV}$ and $E_4 = -\\frac{13.6}{16} = -0.85\\text{ eV}$. Absorbed photon energy $= E_4 - E_2 = -0.85 - (-3.40) = 2.55\\text{ eV}$.",
    difficulty: "Moderate",
    topic: "Photon Absorption",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-39",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In Bohr's model of the hydrogen atom, how does the centripetal acceleration $a_n$ of the electron in the $n$-th orbit depend on $n$?",
    options: ["$a_n \\propto n^{-2}$", "$a_n \\propto n^{-3}$", "$a_n \\propto n^{-4}$", "$a_n \\propto n^{4}$"],
    correctIndex: 2,
    explanation:
      "Centripetal acceleration $a_n = \\frac{v_n^2}{r_n}$. Since $v_n \\propto n^{-1}$ and $r_n \\propto n^2$, we obtain $a_n \\propto \\frac{n^{-2}}{n^2} = n^{-4}$.",
    difficulty: "Moderate",
    topic: "Bohr Orbit Kinematics",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-40",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "A sample of hydrogen gas is excited to the $n = 5$ energy state. How many distinct spectral lines belonging specifically to the Balmer series can be emitted as the atoms de-excite?",
    options: ["$4$", "$5$", "$10$", "$3$"],
    correctIndex: 3,
    explanation:
      "Balmer lines correspond to downward transitions terminating at $n = 2$. From $n = 5$, the possible Balmer transitions are $5 \\to 2$, $4 \\to 2$, and $3 \\to 2$, giving $3$ lines.",
    difficulty: "Moderate",
    topic: "Spectral Transitions",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-41",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In a hydrogen-like single-electron ion of atomic number $Z$, the total energy of the electron in the $n = 2$ state is $-13.6\\text{ eV}$. What is the atomic number $Z$ of this ion?",
    options: ["$Z = 2$", "$Z = 1$", "$Z = 3$", "$Z = 4$"],
    correctIndex: 0,
    explanation:
      "Using $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$ for $n = 2$: $-13.6\\frac{Z^2}{4} = -13.6 \\implies Z^2 = 4 \\implies Z = 2$ ($\\text{He}^+$).",
    difficulty: "Moderate",
    topic: "Hydrogen-Like Ions",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-42",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "When the electron in a hydrogen atom moves from the ground state ($n = 1$) to the $n = 3$ state, by how much does its electrostatic potential energy increase? ($E_1 = -13.6\\text{ eV}$)",
    options: ["$12.09\\text{ eV}$", "$24.18\\text{ eV}$", "$6.04\\text{ eV}$", "$27.20\\text{ eV}$"],
    correctIndex: 1,
    explanation:
      "Potential energy $U_n = 2E_n$. Thus $U_1 = -27.2\\text{ eV}$ and $U_3 = \\frac{-27.2}{9} \\approx -3.02\\text{ eV}$. Increase in potential energy $= U_3 - U_1 = -3.02 - (-27.2) = 24.18\\text{ eV}$.",
    difficulty: "Moderate",
    topic: "Potential Energy in Bohr Atom",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-43",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "What is the ratio of the de Broglie wavelength of the electron in the $n = 1$ Bohr orbit of hydrogen to that in the $n = 3$ Bohr orbit ($\\lambda_1 : \\lambda_3$)?",
    options: ["$3 : 1$", "$1 : 9$", "$1 : 3$", "$9 : 1$"],
    correctIndex: 2,
    explanation:
      "From Bohr's standing-wave condition $2\\pi r_n = n\\lambda_n$ and $r_n = n^2 r_1$, we get $\\lambda_n = 2\\pi r_1 n \\propto n$. Hence $\\lambda_1 : \\lambda_3 = 1 : 3$.",
    difficulty: "Tricky",
    topic: "de Broglie Wavelength in Bohr Orbits",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-12-44",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "An electron in a hydrogen atom returns from $n = 3$ to $n = 1$. If $\\lambda$ is the wavelength emitted in the direct $3 \\to 1$ transition, while $\\lambda_1$ and $\\lambda_2$ are the wavelengths emitted in the two-step cascade $3 \\to 2$ and $2 \\to 1$ respectively, then:",
    options: [
      "$\\lambda = \\lambda_1 + \\lambda_2$",
      "$\\lambda = \\sqrt{\\lambda_1 \\lambda_2}$",
      "$\\lambda = \\frac{\\lambda_1 + \\lambda_2}{2}$",
      "$\\lambda = \\frac{\\lambda_1 \\lambda_2}{\\lambda_1 + \\lambda_2}$",
    ],
    correctIndex: 3,
    explanation:
      "By energy conservation, $\\Delta E_{3\\to 1} = \\Delta E_{3\\to 2} + \\Delta E_{2\\to 1}$, so $\\frac{hc}{\\lambda} = \\frac{hc}{\\lambda_1} + \\frac{hc}{\\lambda_2} \\implies \\frac{1}{\\lambda} = \\frac{1}{\\lambda_1} + \\frac{1}{\\lambda_2} \\implies \\lambda = \\frac{\\lambda_1 \\lambda_2}{\\lambda_1 + \\lambda_2}$.",
    difficulty: "Tricky",
    topic: "Cascade Transitions",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-12-45",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "If $\\lambda_0$ is the wavelength of the first line of the Lyman series ($n = 2 \\to n = 1$) of hydrogen, what is the wavelength of the $n = 3 \\to n = 1$ transition in doubly ionized lithium ($\\text{Li}^{2+}$, $Z = 3$) in terms of $\\lambda_0$?",
    options: [
      "$\\frac{3}{32}\\lambda_0$",
      "$\\frac{32}{3}\\lambda_0$",
      "$\\frac{1}{9}\\lambda_0$",
      "$\\frac{27}{32}\\lambda_0$",
    ],
    correctIndex: 0,
    explanation:
      "For hydrogen ($Z = 1, 2 \\to 1$): $\\frac{1}{\\lambda_0} = R\\left(1 - \\frac{1}{4}\\right) = \\frac{3R}{4}$. For $\\text{Li}^{2+}$ ($Z = 3, 3 \\to 1$): $\\frac{1}{\\lambda} = 9R\\left(1 - \\frac{1}{9}\\right) = 8R$. Dividing gives $\\frac{\\lambda}{\\lambda_0} = \\frac{3R/4}{8R} = \\frac{3}{32}$.",
    difficulty: "Tricky",
    topic: "Hydrogen-Like Ion Spectra",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-46",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In the Bohr model of the hydrogen atom, what is the ratio of the magnetic field $B_1$ produced at the nucleus by the revolving electron in the $n = 1$ orbit to the magnetic field $B_2$ produced at the nucleus in the $n = 2$ orbit?",
    options: ["$8 : 1$", "$32 : 1$", "$16 : 1$", "$4 : 1$"],
    correctIndex: 1,
    explanation:
      "At the centre of a circular orbit, $B_n = \\frac{\\mu_0 I_n}{2r_n}$. Since $I_n = \\frac{e}{T_n} \\propto n^{-3}$ and $r_n \\propto n^2$, we have $B_n \\propto n^{-5}$. Thus $B_1 : B_2 = 2^5 : 1 = 32 : 1$.",
    difficulty: "Tricky",
    topic: "Magnetic Field at Nucleus",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-47",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "When hydrogen atoms in the ground state are excited to the $n = 5$ state, how many distinct spectral emission lines will be observed in the infrared region (Paschen, Brackett, and Pfund series combined)?",
    options: ["$6$", "$4$", "$3$", "$2$"],
    correctIndex: 2,
    explanation:
      "Infrared series terminate at $n_1 \\ge 3$. From $n = 5$, the Paschen transitions ($n_1 = 3$) are $5 \\to 3$ and $4 \\to 3$ ($2$ lines), and the Brackett transition ($n_1 = 4$) is $5 \\to 4$ ($1$ line), giving $3$ IR lines in total.",
    difficulty: "Tricky",
    topic: "Infrared Spectral Lines",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-48",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "Suppose a negatively charged muon of mass $m_\\mu = 200 m_e$ and charge $-e$ orbits a heavy stationary nucleus of charge $+Ze$. If the ground-state energy of a single electron around the same heavy nucleus is $-E_0$, what is the ground-state energy of the muon?",
    options: [
      "$-\\frac{E_0}{200}$",
      "$-200 Z E_0$",
      "$-40000 E_0$",
      "$-200 E_0$",
    ],
    correctIndex: 3,
    explanation:
      "For a stationary nucleus, Bohr energy levels scale directly with the orbiting particle's mass: $E_n = -\\frac{m Z^2 e^4}{8\\varepsilon_0^2 h^2 n^2} \\propto m$. Replacing the electron with a muon of mass $200m_e$ scales the ground-state energy to $-200 E_0$.",
    difficulty: "Tricky",
    topic: "Mass Scaling in Bohr Atom",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-49",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "An electron in a hydrogen atom is in an excited state having total energy $-1.51\\text{ eV}$. What is its orbital angular momentum in this state?",
    options: [
      "$\\frac{3h}{2\\pi}$",
      "$\\frac{h}{\\pi}$",
      "$\\frac{2h}{\\pi}$",
      "$\\frac{h}{2\\pi}$",
    ],
    correctIndex: 0,
    explanation:
      "Using $E_n = -\\frac{13.6}{n^2}\\text{ eV}$, $-1.51 = -\\frac{13.6}{n^2} \\implies n^2 = 9 \\implies n = 3$. By Bohr's postulate, $L_3 = \\frac{3h}{2\\pi}$.",
    difficulty: "Tricky",
    topic: "Energy and Angular Momentum",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-12-50",
    subject: "physics",
    chapterId: "phy-12",
    question:
      "In a Rutherford alpha-particle scattering experiment, $100$ alpha particles per minute are detected at a scattering angle of $60^\\circ$. Under identical conditions, how many alpha particles per minute will be detected at a scattering angle of $90^\\circ$?",
    options: ["$50$", "$25$", "$12.5$", "$400$"],
    correctIndex: 1,
    explanation:
      "By Rutherford's scattering formula, $N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}$. Thus $\\frac{N(90^\\circ)}{N(60^\\circ)} = \\frac{\\sin^4(30^\\circ)}{\\sin^4(45^\\circ)} = \\frac{(1/2)^4}{(1/\\sqrt{2})^4} = \\frac{1/16}{1/4} = \\frac{1}{4}$, giving $N(90^\\circ) = \\frac{100}{4} = 25$ per minute.",
    difficulty: "Tricky",
    topic: "Rutherford Scattering Law",
    source: "GUJCET PYQ Pattern",
  },

  // =========================================================================
  // Chapter 13: Nuclei (phy-13) — 35 Questions
  // Easy: 12 | Moderate: 15 | Tricky: 8
  // =========================================================================
  {
    id: "PHY-13-16",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "How many protons and neutrons are present in a ${}^{238}_{92}\\text{U}$ nucleus?",
    options: [
      "$92$ protons and $238$ neutrons",
      "$146$ protons and $92$ neutrons",
      "$92$ protons and $146$ neutrons",
      "$238$ protons and $92$ neutrons",
    ],
    correctIndex: 2,
    explanation:
      "The atomic number $Z = 92$ gives the number of protons, and the neutron number is $N = A - Z = 238 - 92 = 146$.",
    difficulty: "Easy",
    topic: "Composition of Nucleus",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-17",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Nuclei having the same number of neutrons ($A - Z$) but different atomic numbers ($Z$) are called:",
    options: ["Isotopes", "Isobars", "Isomers", "Isotones"],
    correctIndex: 3,
    explanation:
      "Isotones are nuclides with equal neutron number $N = A - Z$ and different proton number $Z$ (for example, ${}^{198}_{80}\\text{Hg}$ and ${}^{197}_{79}\\text{Au}$, both having $118$ neutrons).",
    difficulty: "Easy",
    topic: "Nuclear Classification",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-18",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Which of the following pairs represents isobars?",
    options: [
      "${}^{3}_{1}\\text{H}$ and ${}^{3}_{2}\\text{He}$",
      "${}^{1}_{1}\\text{H}$ and ${}^{2}_{1}\\text{H}$",
      "${}^{14}_{6}\\text{C}$ and ${}^{16}_{8}\\text{O}$",
      "${}^{35}_{17}\\text{Cl}$ and ${}^{37}_{17}\\text{Cl}$",
    ],
    correctIndex: 0,
    explanation:
      "Isobars are nuclei with the same mass number $A$ but different atomic numbers $Z$. Both ${}^{3}_{1}\\text{H}$ and ${}^{3}_{2}\\text{He}$ have $A = 3$.",
    difficulty: "Easy",
    topic: "Nuclear Classification",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-19",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "What is the approximate order of magnitude of the mass density of atomic nuclei?",
    options: [
      "$10^{11}\\text{ kg/m}^3$",
      "$10^{17}\\text{ kg/m}^3$",
      "$10^{14}\\text{ kg/m}^3$",
      "$10^{20}\\text{ kg/m}^3$",
    ],
    correctIndex: 1,
    explanation:
      "Taking $R_0 \\approx 1.2\\text{ fm}$ and nucleon mass $m \\approx 1.66 \\times 10^{-27}\\text{ kg}$, nuclear density $\\rho = \\frac{m}{\\frac{4}{3}\\pi R_0^3} \\approx 2.3 \\times 10^{17}\\text{ kg/m}^3$.",
    difficulty: "Easy",
    topic: "Nuclear Density",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-20",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In a nuclear fission reactor, heavy water ($\\text{D}_2\\text{O}$) or graphite is primarily used as a:",
    options: [
      "Control rod to absorb all neutrons",
      "Fuel material",
      "Moderator to slow down fast neutrons",
      "Radiation shield",
    ],
    correctIndex: 2,
    explanation:
      "Light nuclei in moderators (like deuterium in $\\text{D}_2\\text{O}$ or carbon in graphite) slow down fast fission neutrons via elastic collisions to thermal energies without absorbing them appreciably.",
    difficulty: "Easy",
    topic: "Nuclear Reactor",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-21",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Which material is commonly used to make control rods in a nuclear reactor to regulate the chain reaction rate?",
    options: ["Graphite", "Heavy water", "Uranium-238", "Cadmium"],
    correctIndex: 3,
    explanation:
      "Control rods made of high neutron-absorbing materials such as cadmium or boron are inserted or withdrawn to regulate the neutron multiplication factor.",
    difficulty: "Easy",
    topic: "Nuclear Reactor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-22",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "How does the rest mass $M$ of a bound stable nucleus compare with the sum of the rest masses of its constituent free protons and neutrons ($\\Sigma m$)?",
    options: [
      "$M < \\Sigma m$",
      "$M > \\Sigma m$",
      "$M = \\Sigma m$",
      "$M$ may be greater or less than $\\Sigma m$",
    ],
    correctIndex: 0,
    explanation:
      "A bound nucleus has lower energy than its separated nucleons by the binding energy $\\Delta E_b$. Hence its mass is smaller by the mass defect $\\Delta m = \\Delta E_b / c^2$, so $M < \\Sigma m$.",
    difficulty: "Easy",
    topic: "Mass Defect",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-23",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Which property of the strong nuclear force explains why the binding energy per nucleon remains nearly constant ($\\approx 8\\text{ MeV}$) for medium and heavy nuclei ($30 < A < 170$)?",
    options: [
      "It obeys an inverse-square law",
      "It is short-ranged and exhibits saturation",
      "It acts only between protons",
      "It is weaker than the electrostatic force",
    ],
    correctIndex: 1,
    explanation:
      "Because the nuclear force has a very short range ($\\sim 2\\text{ fm}$), each nucleon interacts only with its immediate neighbours (saturation), keeping the binding energy per nucleon roughly constant.",
    difficulty: "Easy",
    topic: "Nuclear Force Saturation",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-24",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "The enormous energy radiated continuously by the Sun and stars originates primarily from:",
    options: [
      "Nuclear fission of uranium",
      "Chemical combustion of hydrogen",
      "Thermonuclear fusion of light nuclei",
      "Gravitational contraction alone",
    ],
    correctIndex: 2,
    explanation:
      "Inside stellar cores at temperatures $\\sim 10^7\\text{ K}$, thermonuclear fusion converts hydrogen into helium (the proton-proton cycle), releasing huge binding energy.",
    difficulty: "Easy",
    topic: "Nuclear Fusion",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-25",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Why are thermal (slow) neutrons preferred over fast neutrons to sustain fission in a ${}^{235}_{92}\\text{U}$ nuclear reactor?",
    options: [
      "Thermal neutrons carry greater kinetic energy than fast neutrons",
      "Thermal neutrons convert ${}^{235}_{92}\\text{U}$ directly into ${}^4_2\\text{He}$",
      "Fast neutrons are repelled by the positive charge of the nucleus",
      "${}^{235}_{92}\\text{U}$ has a much higher probability of capturing slow neutrons",
    ],
    correctIndex: 3,
    explanation:
      "Neutrons are electrically neutral so they experience no Coulomb repulsion; ${}^{235}_{92}\\text{U}$ exhibits a dramatically larger fission cross-section for slow thermal neutrons than for fast neutrons.",
    difficulty: "Easy",
    topic: "Nuclear Fission",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-26",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "One unified atomic mass unit ($1\\text{ u}$) is defined as:",
    options: [
      "$\\frac{1}{12}$ of the mass of one neutral atom of ${}^{12}_{6}\\text{C}$",
      "The mass of one free proton",
      "$\\frac{1}{16}$ of the mass of one atom of ${}^{16}_{8}\\text{O}$",
      "The mass of one free neutron",
    ],
    correctIndex: 0,
    explanation:
      "By international standard, $1\\text{ u}$ is defined as $\\frac{1}{12}$ of the mass of an unbound, neutral carbon-12 (${}^{12}_{6}\\text{C}$) atom in its ground state.",
    difficulty: "Easy",
    topic: "Atomic Mass Unit",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-27",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "The volume $V$ of a spherical nucleus of mass number $A$ is proportional to:",
    options: ["$A^{1/3}$", "$A$", "$A^{2/3}$", "$A^3$"],
    correctIndex: 1,
    explanation:
      "Since nuclear radius $R = R_0 A^{1/3}$, nuclear volume $V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi R_0^3 A \\propto A$.",
    difficulty: "Easy",
    topic: "Nuclear Size",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-28",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "If the nuclear radius of ${}^{27}_{13}\\text{Al}$ is $3.6\\text{ fm}$, what is the approximate nuclear radius of ${}^{64}_{29}\\text{Cu}$?",
    options: ["$2.7\\text{ fm}$", "$4.2\\text{ fm}$", "$4.8\\text{ fm}$", "$5.4\\text{ fm}$"],
    correctIndex: 2,
    explanation:
      "Using $R \\propto A^{1/3}$, $\\frac{R_{\\text{Cu}}}{R_{\\text{Al}}} = \\left(\\frac{64}{27}\\right)^{1/3} = \\frac{4}{3}$. Thus $R_{\\text{Cu}} = \\frac{4}{3} \\times 3.6 = 4.8\\text{ fm}$.",
    difficulty: "Moderate",
    topic: "Nuclear Radius",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-29",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "If the total binding energy of a nucleus is $186.3\\text{ MeV}$, what is its mass defect? ($1\\text{ u} = 931.5\\text{ MeV}/c^2$)",
    options: ["$0.02\\text{ u}$", "$0.40\\text{ u}$", "$0.10\\text{ u}$", "$0.20\\text{ u}$"],
    correctIndex: 3,
    explanation:
      "Mass defect $\\Delta m = \\frac{\\text{BE}}{931.5\\text{ MeV/u}} = \\frac{186.3}{931.5} = 0.20\\text{ u}$.",
    difficulty: "Moderate",
    topic: "Mass Defect and Binding Energy",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-30",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Nucleus $X$ (mass number $20$) has a total binding energy of $140\\text{ MeV}$, while nucleus $Y$ (mass number $12$) has a total binding energy of $96\\text{ MeV}$. Which nucleus is more tightly bound (more stable)?",
    options: [
      "Nucleus $Y$",
      "Nucleus $X$",
      "Both are equally stable",
      "Cannot be compared without knowing atomic numbers",
    ],
    correctIndex: 0,
    explanation:
      "Stability depends on binding energy per nucleon: $(BE/A)_X = \\frac{140}{20} = 7.0\\text{ MeV}$, whereas $(BE/A)_Y = \\frac{96}{12} = 8.0\\text{ MeV}$. Thus nucleus $Y$ is more stable.",
    difficulty: "Moderate",
    topic: "Binding Energy per Nucleon",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-31",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "The mass defect of a ${}^{56}_{26}\\text{Fe}$ nucleus is $0.528\\text{ u}$. What is its binding energy per nucleon? ($1\\text{ u} = 931.5\\text{ MeV}/c^2$)",
    options: ["$7.60\\text{ MeV}$", "$8.78\\text{ MeV}$", "$6.45\\text{ MeV}$", "$9.52\\text{ MeV}$"],
    correctIndex: 1,
    explanation:
      "Total binding energy $= 0.528 \\times 931.5 = 491.83\\text{ MeV}$. Binding energy per nucleon $= \\frac{491.83}{56} \\approx 8.78\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Binding Energy per Nucleon",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-32",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In the deuterium fusion reaction ${}^2_1\\text{H} + {}^2_1\\text{H} \\to {}^3_2\\text{He} + {}^1_0\\text{n}$, given $m({}^2_1\\text{H}) = 2.0141\\text{ u}$, $m({}^3_2\\text{He}) = 3.0160\\text{ u}$, and $m({}^1_0\\text{n}) = 1.0087\\text{ u}$, what is the $Q$-value of the reaction? ($1\\text{ u} = 931.5\\text{ MeV}/c^2$)",
    options: ["$1.63\\text{ MeV}$", "$4.03\\text{ MeV}$", "$3.26\\text{ MeV}$", "$6.52\\text{ MeV}$"],
    correctIndex: 2,
    explanation:
      "Reactant mass $= 2 \\times 2.0141 = 4.0282\\text{ u}$. Product mass $= 3.0160 + 1.0087 = 4.0247\\text{ u}$. Mass defect $\\Delta m = 4.0282 - 4.0247 = 0.0035\\text{ u}$, giving $Q = 0.0035 \\times 931.5 = 3.26\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Fusion Q-Value",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-33",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Two spherical nuclei have mass numbers $8$ and $125$. What is the ratio of their nuclear surface areas?",
    options: ["$2 : 5$", "$8 : 125$", "$4 : 125$", "$4 : 25$"],
    correctIndex: 3,
    explanation:
      "Nuclear surface area $S = 4\\pi R^2 \\propto R^2 \\propto A^{2/3}$. Therefore $\\frac{S_1}{S_2} = \\left(\\frac{8}{125}\\right)^{2/3} = \\left(\\frac{2}{5}\\right)^2 = 4 : 25$.",
    difficulty: "Moderate",
    topic: "Nuclear Surface Area",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-34",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "The total binding energy of ${}^{16}_8\\text{O}$ is $127.6\\text{ MeV}$ and that of ${}^{15}_8\\text{O}$ is $112.0\\text{ MeV}$. What is the energy required to remove one neutron from ${}^{16}_8\\text{O}$?",
    options: ["$15.6\\text{ MeV}$", "$7.98\\text{ MeV}$", "$12.0\\text{ MeV}$", "$239.6\\text{ MeV}$"],
    correctIndex: 0,
    explanation:
      "The neutron separation energy equals the difference between the total binding energies of the parent and daughter nuclei: $S_n = BE({}^{16}_8\\text{O}) - BE({}^{15}_8\\text{O}) = 127.6 - 112.0 = 15.6\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Nucleon Separation Energy",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-35",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In the nuclear reaction ${}^{14}_7\\text{N} + {}^4_2\\text{He} \\to {}^A_Z\\text{X} + {}^1_1\\text{H}$, the unknown product nucleus ${}^A_Z\\text{X}$ is:",
    options: ["${}^{16}_8\\text{O}$", "${}^{17}_8\\text{O}$", "${}^{17}_7\\text{N}$", "${}^{18}_9\\text{F}$"],
    correctIndex: 1,
    explanation:
      "Conserving mass number: $14 + 4 = A + 1 \\implies A = 17$. Conserving atomic number: $7 + 2 = Z + 1 \\implies Z = 8$. Hence the product is ${}^{17}_8\\text{O}$.",
    difficulty: "Moderate",
    topic: "Balancing Nuclear Reactions",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-36",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In a single fission of ${}^{235}_{92}\\text{U}$, approximately $200\\text{ MeV}$ of energy is released. How much rest mass is converted into energy in this fission event? ($1\\text{ u} = 931.5\\text{ MeV}/c^2$)",
    options: ["$0.0215\\text{ u}$", "$2.15\\text{ u}$", "$0.215\\text{ u}$", "$0.465\\text{ u}$"],
    correctIndex: 2,
    explanation:
      "Mass converted $\\Delta m = \\frac{200\\text{ MeV}}{931.5\\text{ MeV/u}} \\approx 0.215\\text{ u}$.",
    difficulty: "Moderate",
    topic: "Mass-Energy Equivalence",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-37",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A nucleus $X$ has a radius equal to twice the radius of ${}^{16}_8\\text{O}$. What is the mass number of nucleus $X$?",
    options: ["$32$", "$64$", "$256$", "$128$"],
    correctIndex: 3,
    explanation:
      "Since $R \\propto A^{1/3}$, $A \\propto R^3$. Doubling the radius increases the mass number by a factor of $2^3 = 8$, so $A_X = 8 \\times 16 = 128$.",
    difficulty: "Moderate",
    topic: "Nuclear Radius",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-38",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A nuclear reactor produces thermal power at a steady rate of $160\\text{ MW}$ using ${}^{235}\\text{U}$ fission, where each fission releases $200\\text{ MeV}$. How many ${}^{235}\\text{U}$ nuclei undergo fission in $10\\text{ s}$? ($1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$)",
    options: ["$5 \\times 10^{19}$", "$5 \\times 10^{18}$", "$10^{19}$", "$3.2 \\times 10^{19}$"],
    correctIndex: 0,
    explanation:
      "Energy per fission $= 200 \\times 10^6 \\times 1.6 \\times 10^{-19} = 3.2 \\times 10^{-11}\\text{ J}$. Total energy in $10\\text{ s}$ is $E = 160 \\times 10^6 \\times 10 = 1.6 \\times 10^9\\text{ J}$. Number of fissions $= \\frac{1.6 \\times 10^9}{3.2 \\times 10^{-11}} = 5 \\times 10^{19}$.",
    difficulty: "Moderate",
    topic: "Fission Rate",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-39",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Two light nuclei $P$ and $Q$ fuse to form a nucleus $R$. If the total binding energies of $P$, $Q$, and $R$ are $E_P$, $E_Q$, and $E_R$ respectively, energy is released in this process when:",
    options: [
      "$E_R < E_P + E_Q$",
      "$E_R > E_P + E_Q$",
      "$E_R = E_P + E_Q$",
      "$E_R = E_P - E_Q$",
    ],
    correctIndex: 1,
    explanation:
      "The $Q$-value of a nuclear reaction in terms of total binding energies is $Q = BE_{\\text{products}} - BE_{\\text{reactants}} = E_R - (E_P + E_Q)$. For energy release ($Q > 0$), $E_R > E_P + E_Q$.",
    difficulty: "Moderate",
    topic: "Energy Balance in Nuclear Reactions",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-40",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "What is the approximate average kinetic energy of a thermal neutron in equilibrium with a moderator at $T = 300\\text{ K}$? ($k_B = 8.6 \\times 10^{-5}\\text{ eV/K}$)",
    options: ["$0.025\\text{ eV}$", "$0.39\\text{ eV}$", "$0.039\\text{ eV}$", "$3.9\\text{ eV}$"],
    correctIndex: 2,
    explanation:
      "Average translational kinetic energy of a thermal neutron is $K_{\\text{avg}} = \\frac{3}{2}k_B T = 1.5 \\times (8.6 \\times 10^{-5}) \\times 300 = 0.0387\\text{ eV} \\approx 0.039\\text{ eV}$.",
    difficulty: "Moderate",
    topic: "Thermal Neutrons",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-41",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Calculate the total binding energy of a ${}^{14}_7\\text{N}$ nucleus given atomic mass $m({}^{14}_7\\text{N}) = 14.00307\\text{ u}$, $m({}^1_1\\text{H}) = 1.00783\\text{ u}$, and $m_n = 1.00867\\text{ u}$. ($1\\text{ u} = 931.5\\text{ MeV}/c^2$)",
    options: ["$94.2\\text{ MeV}$", "$115.6\\text{ MeV}$", "$7.48\\text{ MeV}$", "$104.7\\text{ MeV}$"],
    correctIndex: 3,
    explanation:
      "Mass of $7\\;{}^1_1\\text{H}$ atoms and $7$ neutrons $= 7(1.00783 + 1.00867) = 14.11550\\text{ u}$. Mass defect $\\Delta m = 14.11550 - 14.00307 = 0.11243\\text{ u}$. Total binding energy $= 0.11243 \\times 931.5 \\approx 104.7\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Mass Defect and Binding Energy",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-42",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In an endothermic nuclear reaction $X + a \\to Y + b$, the sum of the rest masses of the products exceeds the sum of the rest masses of the reactants by $0.002\\text{ u}$. What is the $Q$-value of this reaction? ($1\\text{ u} = 931.5\\text{ MeV}/c^2$)",
    options: ["$-1.863\\text{ MeV}$", "$+1.863\\text{ MeV}$", "$-0.9315\\text{ MeV}$", "$-3.726\\text{ MeV}$"],
    correctIndex: 0,
    explanation:
      "Since $M_{\\text{products}} - M_{\\text{reactants}} = +0.002\\text{ u}$, the $Q$-value is $Q = (M_{\\text{reactants}} - M_{\\text{products}})c^2 = -0.002 \\times 931.5 = -1.863\\text{ MeV}$.",
    difficulty: "Moderate",
    topic: "Endothermic Q-Value",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-43",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Estimate the minimum kinetic energy (electrostatic barrier height) required to bring two deuterons ($^2_1\\text{H}$) into contact so that nuclear fusion can occur, taking the radius of each deuteron as $R = 1.5\\text{ fm}$ and $\\frac{e^2}{4\\pi\\varepsilon_0} = 1.44\\text{ MeV}\\cdot\\text{fm}$.",
    options: ["$0.96\\text{ MeV}$", "$0.48\\text{ MeV}$", "$0.24\\text{ MeV}$", "$1.44\\text{ MeV}$"],
    correctIndex: 1,
    explanation:
      "When two spherical deuterons just touch, the distance between their centres is $d = 2R = 3.0\\text{ fm}$. The Coulomb potential energy at contact is $U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{e^2}{d} = \\frac{1.44}{3.0} = 0.48\\text{ MeV}$.",
    difficulty: "Tricky",
    topic: "Coulomb Barrier in Fusion",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-44",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A free neutron at rest transforms into a proton, an electron, and an antineutrino ($n \\to p + e^- + \\bar{\\nu}$). Given $m_n = 1.008665\\text{ u}$, atomic mass $m({}^1_1\\text{H}) = 1.007825\\text{ u}$, and negligible antineutrino mass ($1\\text{ u} = 931.5\\text{ MeV}/c^2$), what is the total kinetic energy released?",
    options: ["$1.564\\text{ MeV}$", "$0.511\\text{ MeV}$", "$0.782\\text{ MeV}$", "$0.391\\text{ MeV}$"],
    correctIndex: 2,
    explanation:
      "Since $m({}^1_1\\text{H}) = m_p + m_e$ (neglecting tiny electronic binding energy), $\\Delta m = m_n - (m_p + m_e) = 1.008665 - 1.007825 = 0.000840\\text{ u}$. Thus $Q = 0.000840 \\times 931.5 \\approx 0.782\\text{ MeV}$.",
    difficulty: "Tricky",
    topic: "Free Neutron Energy Release",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-45",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A stationary heavy nucleus of mass number $210$ breaks into an alpha particle ($A = 4$) and a daughter nucleus ($A = 206$), releasing $5.25\\text{ MeV}$ of total kinetic energy. Taking nuclear masses to be proportional to their mass numbers, what is the kinetic energy carried by the alpha particle?",
    options: ["$0.10\\text{ MeV}$", "$5.25\\text{ MeV}$", "$2.63\\text{ MeV}$", "$5.15\\text{ MeV}$"],
    correctIndex: 3,
    explanation:
      "By momentum conservation from rest, $p_\\alpha = p_d$, so $K_\\alpha + K_d = Q$ with $\\frac{K_\\alpha}{K_d} = \\frac{m_d}{m_\\alpha} = \\frac{206}{4}$. Therefore $K_\\alpha = Q\\left(\\frac{206}{210}\\right) = 5.25 \\times \\frac{206}{210} = 5.15\\text{ MeV}$.",
    difficulty: "Tricky",
    topic: "Energy Partition in Two-Body Breakup",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-13-46",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "A nuclear power plant operates at a constant thermal power of $900\\text{ MW}$ using ${}^{235}\\text{U}$ fuel ($200\\text{ MeV}$ released per fission). Approximately what mass of ${}^{235}\\text{U}$ fuel undergoes fission in $1\\text{ day}$ ($86400\\text{ s}$)? ($N_A = 6 \\times 10^{23}\\text{ mol}^{-1}$, $1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$)",
    options: ["$0.952\\text{ kg}$", "$0.864\\text{ g}$", "$4.05\\text{ kg}$", "$0.476\\text{ kg}$"],
    correctIndex: 0,
    explanation:
      "Thermal energy in $1$ day $= 9 \\times 10^8 \\times 86400 = 7.776 \\times 10^{13}\\text{ J}$. Energy per fission $= 3.2 \\times 10^{-11}\\text{ J}$, so total fissions $= \\frac{7.776 \\times 10^{13}}{3.2 \\times 10^{-11}} = 2.43 \\times 10^{24}$, which equals $\\frac{2.43 \\times 10^{24}}{6 \\times 10^{23}} = 4.05\\text{ mol}$. Fuel mass $= 4.05 \\times 235\\text{ g} \\approx 951.8\\text{ g} \\approx 0.952\\text{ kg}$.",
    difficulty: "Tricky",
    topic: "Fuel Consumption in Reactor",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-47",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In a graphite moderator, a fast neutron of mass $m$ makes a direct head-on elastic collision with a stationary ${}^{12}\\text{C}$ nucleus (mass $12m$). What fraction of its initial kinetic energy is transferred to the carbon nucleus in this single collision?",
    options: ["$\\frac{121}{169}$", "$\\frac{48}{169}$", "$\\frac{12}{13}$", "$\\frac{1}{13}$"],
    correctIndex: 1,
    explanation:
      "In a 1D elastic collision with stationary mass $M = 12m$, the neutron rebounds with speed $v' = \\left|\\frac{m - M}{m + M}\\right|v_0 = \\frac{11}{13}v_0$. Its retained energy fraction is $\\left(\\frac{11}{13}\\right)^2 = \\frac{121}{169}$, so the fraction transferred is $1 - \\frac{121}{169} = \\frac{48}{169}$.",
    difficulty: "Tricky",
    topic: "Neutron Moderation Mechanics",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-48",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "The binding energy per nucleon of ${}^{16}_8\\text{O}$ is $7.97\\text{ MeV}$ and that of ${}^{17}_8\\text{O}$ is $7.75\\text{ MeV}$. What is the minimum energy required to remove one neutron from ${}^{17}_8\\text{O}$?",
    options: ["$0.22\\text{ MeV}$", "$7.75\\text{ MeV}$", "$4.23\\text{ MeV}$", "$8.19\\text{ MeV}$"],
    correctIndex: 2,
    explanation:
      "Total binding energy of ${}^{17}_8\\text{O}$ is $17 \\times 7.75 = 131.75\\text{ MeV}$, and of ${}^{16}_8\\text{O}$ is $16 \\times 7.97 = 127.52\\text{ MeV}$. Thus the neutron separation energy is $131.75 - 127.52 = 4.23\\text{ MeV}$.",
    difficulty: "Tricky",
    topic: "Neutron Separation Energy",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-49",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "Two identical nuclei, each of mass number $A$ and binding energy per nucleon $B_1$, fuse to form a single nucleus of mass number $2A$ and binding energy per nucleon $B_2$. If energy $Q$ is released in this fusion, then $B_2$ equals:",
    options: [
      "$B_1 + \\frac{Q}{A}$",
      "$B_1 - \\frac{Q}{2A}$",
      "$2B_1 + \\frac{Q}{2A}$",
      "$B_1 + \\frac{Q}{2A}$",
    ],
    correctIndex: 3,
    explanation:
      "Energy released $Q = BE_{\\text{final}} - BE_{\\text{initial}} = 2A B_2 - 2(A B_1) = 2A(B_2 - B_1)$. Solving for $B_2$ yields $B_2 = B_1 + \\frac{Q}{2A}$.",
    difficulty: "Tricky",
    topic: "Fusion Energy Algebra",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-13-50",
    subject: "physics",
    chapterId: "phy-13",
    question:
      "In the nuclear reaction ${}^A_Z X + {}^1_0\\text{n} \\to {}^7_3\\text{Li} + {}^4_2\\text{He}$, if the binding energies per nucleon of $X$, ${}^7_3\\text{Li}$, and ${}^4_2\\text{He}$ are $5.6\\text{ MeV}$, $5.6\\text{ MeV}$, and $7.0\\text{ MeV}$ respectively, identify $X$ and calculate the $Q$-value of the reaction.",
    options: [
      "${}^{10}_5\\text{B}$, $Q = +11.2\\text{ MeV}$",
      "${}^{11}_5\\text{B}$, $Q = +11.2\\text{ MeV}$",
      "${}^{10}_5\\text{B}$, $Q = +5.6\\text{ MeV}$",
      "${}^{10}_4\\text{Be}$, $Q = +1.4\\text{ MeV}$",
    ],
    correctIndex: 0,
    explanation:
      "Conserving nucleons and charge gives $A = 7 + 4 - 1 = 10$ and $Z = 3 + 2 - 0 = 5$, so $X$ is ${}^{10}_5\\text{B}$. $BE_{\\text{initial}} = 10 \\times 5.6 = 56.0\\text{ MeV}$ (a free neutron has zero binding energy) and $BE_{\\text{final}} = 7(5.6) + 4(7.0) = 39.2 + 28.0 = 67.2\\text{ MeV}$. Thus $Q = 67.2 - 56.0 = +11.2\\text{ MeV}$.",
    difficulty: "Tricky",
    topic: "Neutron Capture Reaction",
    source: "Self-Made GUJCET 2027",
  },

  // =========================================================================
  // Chapter 14: Semiconductor Electronics (phy-14) — 35 Questions
  // Easy: 12 | Moderate: 15 | Tricky: 8
  // =========================================================================
  {
    id: "PHY-14-16",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Which of the following dopant elements converts pure silicon into an $n$-type semiconductor?",
    options: ["Boron", "Arsenic", "Indium", "Aluminium"],
    correctIndex: 1,
    explanation:
      "Arsenic (Group 15) is a pentavalent impurity that donates extra conduction electrons to silicon, creating an $n$-type semiconductor. Boron, indium, and aluminium are trivalent acceptors.",
    difficulty: "Easy",
    topic: "Extrinsic Semiconductors",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-14-17",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "What is the net electric charge of an $n$-type extrinsic semiconductor crystal as a whole?",
    options: [
      "Negatively charged due to excess electrons",
      "Positively charged due to ionized donor cores",
      "Electrically neutral",
      "Positively charged at high temperatures only",
    ],
    correctIndex: 2,
    explanation:
      "Both the host semiconductor atoms and the pentavalent dopant atoms are individually electrically neutral, so the doped crystal as a whole remains strictly neutral.",
    difficulty: "Easy",
    topic: "Extrinsic Semiconductors",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-14-18",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "The depletion region of an unbiased $p$-$n$ junction diode contains:",
    options: [
      "Only free electrons",
      "Only free holes",
      "Equal densities of mobile electrons and mobile holes",
      "Immobile positive and negative ionized dopant cores",
    ],
    correctIndex: 3,
    explanation:
      "Due to diffusion across the junction, the region near the metallurgical boundary is depleted of mobile charge carriers and contains uncovered immobile donor ($+$) and acceptor ($-$) ions.",
    difficulty: "Easy",
    topic: "p-n Junction Formation",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-14-19",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "An AC input voltage of frequency $50\\text{ Hz}$ is applied to a half-wave rectifier. What is the fundamental ripple frequency of the pulsating DC output?",
    options: ["$50\\text{ Hz}$", "$100\\text{ Hz}$", "$25\\text{ Hz}$", "$200\\text{ Hz}$"],
    correctIndex: 0,
    explanation:
      "A half-wave rectifier conducts only during one half-cycle per AC period, producing one output pulse per input cycle. Hence the ripple frequency equals $50\\text{ Hz}$.",
    difficulty: "Easy",
    topic: "Half-Wave Rectifier",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-14-20",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A semiconductor photodiode used for detecting optical signals is normally operated under:",
    options: [
      "Forward bias",
      "Reverse bias",
      "Zero bias only",
      "Alternating bias",
    ],
    correctIndex: 1,
    explanation:
      "A photodiode is operated in reverse bias because the fractional change in the small reverse current due to photogenerated electron-hole pairs is far easier to detect accurately than in a large forward current.",
    difficulty: "Easy",
    topic: "Optoelectronic Junction Devices",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-14-21",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A Light Emitting Diode (LED) emits light only when it is:",
    options: [
      "Reverse biased near breakdown",
      "Unbiased in complete darkness",
      "Forward biased",
      "Heated above $500\\text{ K}$ without bias",
    ],
    correctIndex: 2,
    explanation:
      "Under forward bias, electrons and holes are injected across the junction and recombine radiatively, releasing photons with energy close to the semiconductor band gap.",
    difficulty: "Easy",
    topic: "Light Emitting Diode",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-14-22",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "During normal operation while supplying power to an external load resistor, a solar cell operates with:",
    options: [
      "A large external forward-bias battery",
      "A large external reverse-bias battery",
      "Its terminals short-circuited in darkness",
      "No external bias voltage (photovoltaic mode, fourth quadrant)",
    ],
    correctIndex: 3,
    explanation:
      "A solar cell generates its own open-circuit emf and load current directly from incident light without any external biasing source, operating in the fourth quadrant of its $I$-$V$ curve.",
    difficulty: "Easy",
    topic: "Solar Cell",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-23",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Why is the net electric current zero across an unbiased $p$-$n$ junction in thermal equilibrium?",
    options: [
      "The diffusion current is equal in magnitude and opposite in direction to the drift current",
      "Both diffusion and drift of charge carriers stop completely",
      "Only electrons move while holes remain stationary",
      "The barrier potential becomes zero",
    ],
    correctIndex: 0,
    explanation:
      "At equilibrium, the built-in electric field causes a minority-carrier drift current that exactly balances the majority-carrier diffusion current, resulting in zero net current.",
    difficulty: "Easy",
    topic: "p-n Junction Equilibrium",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-24",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "The forward knee (cut-in) voltage for a Germanium $p$-$n$ junction diode at room temperature is approximately:",
    options: ["$0.7\\text{ V}$", "$0.2\\text{ V}$", "$1.1\\text{ V}$", "$5.0\\text{ V}$"],
    correctIndex: 1,
    explanation:
      "At room temperature, the forward threshold (knee) voltage is about $0.2\\text{ V}$ (up to $0.3\\text{ V}$) for Germanium diodes and about $0.7\\text{ V}$ for Silicon diodes.",
    difficulty: "Easy",
    topic: "Diode I-V Characteristics",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-14-25",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Which of the following materials has a negative temperature coefficient of electrical resistivity?",
    options: ["Copper", "Nichrome", "Pure Silicon", "Aluminium"],
    correctIndex: 2,
    explanation:
      "In pure semiconductors like silicon, increasing temperature exponentially increases charge-carrier concentration, causing resistivity to decrease (negative temperature coefficient).",
    difficulty: "Easy",
    topic: "Semiconductor Resistivity",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-26",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "In the energy band diagram of a $p$-type semiconductor, where does the acceptor energy level lie?",
    options: [
      "Just below the conduction band",
      "Exactly in the middle of the forbidden energy gap",
      "Inside the conduction band",
      "Just above the top of the valence band",
    ],
    correctIndex: 3,
    explanation:
      "Trivalent acceptor atoms introduce an empty discrete energy level just slightly above ($\\sim 0.01\\text{–}0.05\\text{ eV}$) the valence band edge, allowing valence electrons to jump easily and create holes.",
    difficulty: "Easy",
    topic: "Energy Bands in Extrinsic Semiconductors",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-14-27",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Which two-input logic gate produces a HIGH ($1$) output if and only if BOTH of its inputs are LOW ($0$)?",
    options: ["NOR gate", "NAND gate", "AND gate", "XOR gate"],
    correctIndex: 0,
    explanation:
      "For a NOR gate, $Y = \\overline{A + B}$, which equals $1$ only when $A = 0$ and $B = 0$.",
    difficulty: "Easy",
    topic: "Logic Gates",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-28",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Pure silicon at $300\\text{ K}$ has $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$. It is uniformly doped with boron acceptor atoms at concentration $N_A = 3.0 \\times 10^{21}\\text{ m}^{-3}$. What is the ratio of hole concentration to electron concentration ($n_h : n_e$)?",
    options: [
      "$2.0 \\times 10^5$",
      "$4.0 \\times 10^{10}$",
      "$7.5 \\times 10^{10}$",
      "$4.0 \\times 10^{11}$",
    ],
    correctIndex: 1,
    explanation:
      "With complete ionization, $n_h \\approx N_A = 3.0 \\times 10^{21}\\text{ m}^{-3}$. By the mass-action law, $n_e = \\frac{n_i^2}{n_h} = \\frac{(1.5 \\times 10^{16})^2}{3.0 \\times 10^{21}} = 7.5 \\times 10^{10}\\text{ m}^{-3}$. Thus $\\frac{n_h}{n_e} = \\frac{3.0 \\times 10^{21}}{7.5 \\times 10^{10}} = 4.0 \\times 10^{10}$.",
    difficulty: "Moderate",
    topic: "Mass-Action Law",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-29",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "An $n$-type silicon sample has majority electron concentration $n_e = 1.0 \\times 10^{22}\\text{ m}^{-3}$ and electron mobility $\\mu_e = 0.125\\text{ m}^2/\\text{V}\\cdot\\text{s}$. Neglecting the tiny hole contribution, what is its resistivity? ($e = 1.6 \\times 10^{-19}\\text{ C}$)",
    options: [
      "$2.0 \\times 10^{-2}\\text{ }\\Omega\\cdot\\text{m}$",
      "$200\\text{ }\\Omega\\cdot\\text{m}$",
      "$5.0 \\times 10^{-3}\\text{ }\\Omega\\cdot\\text{m}$",
      "$5.0 \\times 10^{-4}\\text{ }\\Omega\\cdot\\text{m}$",
    ],
    correctIndex: 2,
    explanation:
      "Conductivity $\\sigma \\approx e n_e \\mu_e = (1.6 \\times 10^{-19})(10^{22})(0.125) = 200\\text{ S/m}$. Hence resistivity $\\rho = \\frac{1}{\\sigma} = \\frac{1}{200} = 5.0 \\times 10^{-3}\\text{ }\\Omega\\cdot\\text{m}$.",
    difficulty: "Moderate",
    topic: "Conductivity and Resistivity",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-30",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "At absolute zero ($0\\text{ K}$), an intrinsic semiconductor crystal behaves as:",
    options: [
      "A superconductor",
      "A good metallic conductor",
      "An $n$-type conductor",
      "A perfect insulator",
    ],
    correctIndex: 3,
    explanation:
      "At $0\\text{ K}$, no thermal energy is available to excite electrons across the band gap; the valence band is completely filled and the conduction band is completely empty, so it behaves as a perfect insulator.",
    difficulty: "Moderate",
    topic: "Energy Bands in Semiconductors",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-14-31",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A sinusoidal AC voltage of peak value $20\\text{ V}$ is fed to an ideal half-wave rectifier with a load resistor $R_L = 1\\text{ k}\\Omega$. What are the peak load current and the Peak Inverse Voltage (PIV) across the diode?",
    options: [
      "$20\\text{ mA}$ and $20\\text{ V}$",
      "$20\\text{ mA}$ and $40\\text{ V}$",
      "$14.1\\text{ mA}$ and $20\\text{ V}$",
      "$10\\text{ mA}$ and $10\\text{ V}$",
    ],
    correctIndex: 0,
    explanation:
      "During the forward half-cycle, peak load current $I_{\\text{peak}} = \\frac{20\\text{ V}}{1\\text{ k}\\Omega} = 20\\text{ mA}$. During the reverse half-cycle, the entire peak voltage $20\\text{ V}$ appears across the open diode, so $\\text{PIV} = 20\\text{ V}$.",
    difficulty: "Moderate",
    topic: "Half-Wave Rectifier",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-32",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "In a full-wave rectifier connected to a $50\\text{ Hz}$ AC supply, a capacitor $C$ is placed in parallel with the load resistor $R_L$ as a filter. For effective smoothing of the DC output, the time constant $R_L C$ should satisfy:",
    options: [
      "$R_L C \\ll 0.01\\text{ s}$",
      "$R_L C \\gg 0.01\\text{ s}$",
      "$R_L C = 0.001\\text{ s}$",
      "$R_L C = 0$",
    ],
    correctIndex: 1,
    explanation:
      "For a $50\\text{ Hz}$ full-wave rectifier, the interval between successive peaks is $\\frac{1}{2f} = 0.01\\text{ s}$. To prevent significant capacitor discharge between peaks, the time constant must satisfy $R_L C \\gg 0.01\\text{ s}$.",
    difficulty: "Moderate",
    topic: "Capacitor Filter",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-33",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A Zener diode operating in reverse breakdown maintains a constant voltage $V_Z = 5.6\\text{ V}$ while carrying a reverse current of $25\\text{ mA}$. What is the power dissipated in the Zener diode?",
    options: ["$224\\text{ mW}$", "$56\\text{ mW}$", "$140\\text{ mW}$", "$280\\text{ mW}$"],
    correctIndex: 2,
    explanation:
      "Power dissipated $P_Z = V_Z I_Z = 5.6 \\times (25 \\times 10^{-3}) = 0.140\\text{ W} = 140\\text{ mW}$.",
    difficulty: "Moderate",
    topic: "Zener Diode Power",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-34",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A semiconductor LED is fabricated from a material having a direct band gap of $2.0\\text{ eV}$. What is the approximate wavelength of the light emitted by this LED? ($hc = 1240\\text{ eV}\\cdot\\text{nm}$)",
    options: ["$496\\text{ nm}$", "$310\\text{ nm}$", "$750\\text{ nm}$", "$620\\text{ nm}$"],
    correctIndex: 3,
    explanation:
      "Photon energy is approximately equal to the band gap $E_g = 2.0\\text{ eV}$, so $\\lambda = \\frac{hc}{E_g} = \\frac{1240}{2.0} = 620\\text{ nm}$ (orange-red light).",
    difficulty: "Moderate",
    topic: "Light Emitting Diode",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-14-35",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A photodiode is constructed from a semiconductor of energy band gap $E_g = 2.48\\text{ eV}$. What is the maximum wavelength of electromagnetic radiation that it can detect? ($hc = 1240\\text{ eV}\\cdot\\text{nm}$)",
    options: ["$500\\text{ nm}$", "$250\\text{ nm}$", "$620\\text{ nm}$", "$400\\text{ nm}$"],
    correctIndex: 0,
    explanation:
      "For electron-hole pair generation, incident photon energy must satisfy $\\frac{hc}{\\lambda} \\ge E_g$. Thus $\\lambda_{\\max} = \\frac{1240}{2.48} = 500\\text{ nm}$.",
    difficulty: "Moderate",
    topic: "Photodiode Threshold",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-36",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "An ideal diode is used as a half-wave rectifier connected in series with a $500\\text{ }\\Omega$ load resistor across an AC source $V = 100\\sin(\\omega t)\\text{ V}$. What is the DC (average) current through the load resistor?",
    options: [
      "$\\frac{0.4}{\\pi}\\text{ A}$",
      "$\\frac{0.2}{\\pi}\\text{ A}$",
      "$\\frac{0.1}{\\pi}\\text{ A}$",
      "$0.2\\text{ A}$",
    ],
    correctIndex: 1,
    explanation:
      "Peak current $I_m = \\frac{V_m}{R_L} = \\frac{100}{500} = 0.2\\text{ A}$. For a half-wave rectifier, the average DC load current is $I_{\\text{dc}} = \\frac{I_m}{\\pi} = \\frac{0.2}{\\pi}\\text{ A}$.",
    difficulty: "Moderate",
    topic: "Half-Wave Rectifier",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-37",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A silicon diode (constant forward barrier drop $0.7\\text{ V}$, zero dynamic resistance) is connected in series with a $430\\text{ }\\Omega$ resistor and a $5.0\\text{ V}$ DC battery in forward bias. What is the power dissipated inside the diode?",
    options: ["$43\\text{ mW}$", "$50\\text{ mW}$", "$7.0\\text{ mW}$", "$10\\text{ mW}$"],
    correctIndex: 2,
    explanation:
      "Circuit current $I = \\frac{5.0 - 0.7}{430} = \\frac{4.3}{430} = 0.01\\text{ A} = 10\\text{ mA}$. Power dissipated in the diode is $P_D = V_D I = 0.7 \\times 0.01 = 7.0\\text{ mW}$.",
    difficulty: "Moderate",
    topic: "Diode Circuits",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-38",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A two-input logic circuit implements the Boolean function $Y = A \\cdot \\bar{B} + \\bar{A} \\cdot B$. For which input states $(A, B)$ is the output $Y = 1$?",
    options: [
      "$(0, 0)$ and $(1, 1)$",
      "$(0, 0)$ and $(1, 0)$",
      "$(0, 1)$ and $(1, 1)$",
      "$(0, 1)$ and $(1, 0)$",
    ],
    correctIndex: 3,
    explanation:
      "The expression $Y = A \\cdot \\bar{B} + \\bar{A} \\cdot B$ represents the XOR gate, whose output is $1$ only when the two inputs are different: $(0, 1)$ and $(1, 0)$.",
    difficulty: "Moderate",
    topic: "Logic Gates",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-39",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "In a two-input NOR gate, input $A$ is permanently held at logic $1$, while input $B$ is fed a square wave alternating between $0$ and $1$. What is the output $Y$?",
    options: [
      "Always logic $0$",
      "Always logic $1$",
      "Identical to $B$",
      "Opposite to $B$",
    ],
    correctIndex: 0,
    explanation:
      "For a NOR gate, $Y = \\overline{A + B}$. When $A = 1$, $A + B = 1 + B = 1$ regardless of $B$, so $Y = \\bar{1} = 0$ at all times.",
    difficulty: "Moderate",
    topic: "Logic Gates",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-40",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "An unbiased germanium $p$-$n$ junction has a barrier potential of $0.3\\text{ V}$ and an average internal electric field of $6.0 \\times 10^5\\text{ V/m}$ inside its depletion region. What is the width of the depletion layer?",
    options: [
      "$2.0\\text{ }\\mu\\text{m}$",
      "$0.5\\text{ }\\mu\\text{m}$",
      "$1.8\\text{ }\\mu\\text{m}$",
      "$0.2\\text{ }\\mu\\text{m}$",
    ],
    correctIndex: 1,
    explanation:
      "Depletion width $d = \\frac{V_0}{E} = \\frac{0.3}{6.0 \\times 10^5} = 0.5 \\times 10^{-6}\\text{ m} = 0.5\\text{ }\\mu\\text{m}$.",
    difficulty: "Moderate",
    topic: "Depletion Region Field",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-41",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Two ideal $p$-$n$ junction diodes $D_1$ and $D_2$ are connected in anti-parallel (anode of $D_1$ joined to cathode of $D_2$, and cathode of $D_1$ joined to anode of $D_2$). This pair is connected in series with a $100\\text{ }\\Omega$ resistor across a $10\\text{ V}$ RMS AC supply. What is the RMS current through the resistor?",
    options: ["$0.05\\text{ A}$", "$0.0707\\text{ A}$", "$0.10\\text{ A}$", "$0$"],
    correctIndex: 2,
    explanation:
      "In the positive half-cycle one ideal diode conducts as a short circuit, and in the negative half-cycle the other ideal diode conducts as a short circuit. Thus the full sinusoidal AC voltage appears across the $100\\text{ }\\Omega$ resistor, giving $I_{\\text{rms}} = \\frac{10}{100} = 0.10\\text{ A}$.",
    difficulty: "Moderate",
    topic: "AC Diode Networks",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-42",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "If both the $p$-side and the $n$-side of a $p$-$n$ junction diode are doped very heavily (as in a Zener diode), how does the width of the depletion layer change compared to a lightly doped junction?",
    options: [
      "It increases significantly",
      "It remains unchanged",
      "It becomes infinite",
      "It decreases significantly, producing a very strong internal electric field",
    ],
    correctIndex: 3,
    explanation:
      "Heavier doping requires a much thinner region to uncover the charge needed to establish the barrier potential, so the depletion width becomes very narrow and the internal electric field becomes intense.",
    difficulty: "Moderate",
    topic: "Zener Diode Physics",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-43",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "In a diode-logic circuit, the anode of an ideal diode $D_1$ is held at $+4.0\\text{ V}$ and its cathode connects to node $X$. The anode of a second ideal diode $D_2$ is held at $+2.0\\text{ V}$ and its cathode also connects to node $X$. Node $X$ is connected to ground ($0\\text{ V}$) through a $1\\text{ k}\\Omega$ resistor. What is the steady current through the $1\\text{ k}\\Omega$ resistor?",
    options: ["$4.0\\text{ mA}$", "$2.0\\text{ mA}$", "$6.0\\text{ mA}$", "$3.0\\text{ mA}$"],
    correctIndex: 0,
    explanation:
      "Diode $D_1$ conducts first, pulling node $X$ up to $+4.0\\text{ V}$. At $V_X = +4.0\\text{ V}$, diode $D_2$ has its anode at $+2.0\\text{ V}$ and cathode at $+4.0\\text{ V}$, so $D_2$ is reverse biased (OFF). Hence $I = \\frac{4.0\\text{ V}}{1\\text{ k}\\Omega} = 4.0\\text{ mA}$.",
    difficulty: "Tricky",
    topic: "Diode Clamping and OR Logic",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-44",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "An ideal diode is connected in series with a $200\\text{ }\\Omega$ load resistor across an AC voltage source $V = 10\\sin(\\omega t)\\text{ V}$. What is the average power dissipated in the $200\\text{ }\\Omega$ resistor over one complete AC cycle?",
    options: ["$0.250\\text{ W}$", "$0.125\\text{ W}$", "$0.500\\text{ W}$", "$0.0625\\text{ W}$"],
    correctIndex: 1,
    explanation:
      "Peak current $I_m = \\frac{10}{200} = 0.05\\text{ A}$. For a half-wave rectified sinusoid, $I_{\\text{rms}} = \\frac{I_m}{2} = 0.025\\text{ A}$. Thus average power $P = I_{\\text{rms}}^2 R = (0.025)^2 \\times 200 = 0.125\\text{ W}$.",
    difficulty: "Tricky",
    topic: "Half-Wave Rectifier Power",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-45",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "A Zener voltage regulator uses a Zener diode with $V_Z = 5.0\\text{ V}$, a series resistor $R_s = 100\\text{ }\\Omega$, and a constant load resistor $R_L = 500\\text{ }\\Omega$. If the unregulated DC input voltage varies between $8.0\\text{ V}$ and $12.0\\text{ V}$, what are the minimum and maximum currents flowing through the Zener diode?",
    options: [
      "$30\\text{ mA}$ and $70\\text{ mA}$",
      "$10\\text{ mA}$ and $50\\text{ mA}$",
      "$20\\text{ mA}$ and $60\\text{ mA}$",
      "$15\\text{ mA}$ and $45\\text{ mA}$",
    ],
    correctIndex: 2,
    explanation:
      "While regulating at $5.0\\text{ V}$, the load current is constant at $I_L = \\frac{5.0}{500} = 10\\text{ mA}$. At $V_{\\text{in}} = 8.0\\text{ V}$, $I_s = \\frac{8.0 - 5.0}{100} = 30\\text{ mA} \\implies I_{Z,\\min} = 30 - 10 = 20\\text{ mA}$. At $V_{\\text{in}} = 12.0\\text{ V}$, $I_s = \\frac{12.0 - 5.0}{100} = 70\\text{ mA} \\implies I_{Z,\\max} = 70 - 10 = 60\\text{ mA}$.",
    difficulty: "Tricky",
    topic: "Zener Voltage Regulator",
    source: "GUJCET PYQ Pattern",
  },
  {
    id: "PHY-14-46",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "In a Zener voltage regulator circuit with $V_Z = 10\\text{ V}$, series resistor $R_s = 250\\text{ }\\Omega$, and load resistor $R_L = 1000\\text{ }\\Omega$, what is the minimum unregulated input voltage $V_{\\text{in},\\min}$ required for the Zener diode to just reach breakdown regulation (assume negligible knee current)?",
    options: ["$10.0\\text{ V}$", "$15.0\\text{ V}$", "$12.0\\text{ V}$", "$12.5\\text{ V}$"],
    correctIndex: 3,
    explanation:
      "Just before breakdown begins, $I_Z = 0$ and the resistors form a voltage divider: $V_L = V_{\\text{in}}\\frac{R_L}{R_s + R_L} = V_{\\text{in}}\\frac{1000}{1250} = 0.8 V_{\\text{in}}$. Setting $V_L = V_Z = 10\\text{ V}$ yields $V_{\\text{in},\\min} = \\frac{10}{0.8} = 12.5\\text{ V}$.",
    difficulty: "Tricky",
    topic: "Zener Turn-On Threshold",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-47",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Pure silicon ($n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$ at $300\\text{ K}$) is simultaneously doped with $N_D = 5.0 \\times 10^{22}\\text{ m}^{-3}$ phosphorus atoms and $N_A = 2.0 \\times 10^{22}\\text{ m}^{-3}$ boron atoms (complete ionization). Identify the semiconductor type and its minority carrier concentration.",
    options: [
      "$n$-type, $n_h = 7.5 \\times 10^9\\text{ m}^{-3}$",
      "$p$-type, $n_e = 7.5 \\times 10^9\\text{ m}^{-3}$",
      "$n$-type, $n_h = 4.5 \\times 10^9\\text{ m}^{-3}$",
      "$n$-type, $n_h = 1.125 \\times 10^{10}\\text{ m}^{-3}$",
    ],
    correctIndex: 0,
    explanation:
      "Net donor density is $N_D - N_A = (5.0 - 2.0) \\times 10^{22} = 3.0 \\times 10^{22}\\text{ m}^{-3} > 0$, making the sample $n$-type with $n_e \\approx 3.0 \\times 10^{22}\\text{ m}^{-3}$. By $n_e n_h = n_i^2$, the minority hole concentration is $n_h = \\frac{(1.5 \\times 10^{16})^2}{3.0 \\times 10^{22}} = 7.5 \\times 10^9\\text{ m}^{-3}$.",
    difficulty: "Tricky",
    topic: "Compensated Semiconductors",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-48",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Binary inputs $A$ and $B$ are fed simultaneously into a two-input AND gate (producing output $X$) and a two-input NOR gate (producing output $Z$). The outputs $X$ and $Z$ are then fed into a two-input OR gate to produce the final output $Y$. Which single logic gate is equivalent to this circuit?",
    options: ["XOR gate", "XNOR gate", "NAND gate", "NOR gate"],
    correctIndex: 1,
    explanation:
      "Here $Y = (A \\cdot B) + \\overline{(A + B)}$. Evaluating all input pairs $(A, B)$: $(0,0) \\to 1$, $(0,1) \\to 0$, $(1,0) \\to 0$, and $(1,1) \\to 1$. The output is HIGH iff $A$ and $B$ are equal, which is an XNOR gate.",
    difficulty: "Tricky",
    topic: "Combinational Logic Circuits",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-49",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "Two identical diodes, each having a forward knee voltage of $0.7\\text{ V}$ and a constant forward dynamic resistance of $20\\text{ }\\Omega$, are connected in parallel with identical polarity. This parallel pair is connected in series with a $90\\text{ }\\Omega$ resistor and a $10.7\\text{ V}$ DC battery in forward bias. What is the total current drawn from the battery?",
    options: ["$111\\text{ mA}$", "$91\\text{ mA}$", "$100\\text{ mA}$", "$50\\text{ mA}$"],
    correctIndex: 2,
    explanation:
      "By symmetry, each diode carries half the total current ($I/2$). Hence the voltage drop across the parallel diode pair is $V_D = 0.7 + \\left(\\frac{I}{2}\\right)(20) = 0.7 + 10I$. Applying KVL around the loop gives $10.7 = (0.7 + 10I) + 90I = 0.7 + 100I \\implies 100I = 10.0 \\implies I = 0.10\\text{ A} = 100\\text{ mA}$.",
    difficulty: "Tricky",
    topic: "Non-Ideal Diode Networks",
    source: "Self-Made GUJCET 2027",
  },
  {
    id: "PHY-14-50",
    subject: "physics",
    chapterId: "phy-14",
    question:
      "In a centre-tap full-wave rectifier, each half of the transformer secondary provides a sinusoidal voltage $V = 100\\sin(100\\pi t)\\text{ V}$. Each of the two diodes has a forward resistance of $10\\text{ }\\Omega$ (zero knee voltage) and feeds a common load resistor $R_L = 90\\text{ }\\Omega$. What are the average DC load current and the output ripple frequency?",
    options: [
      "$\\frac{1}{\\pi}\\text{ A}$ and $50\\text{ Hz}$",
      "$\\frac{2}{\\pi}\\text{ A}$ and $50\\text{ Hz}$",
      "$\\frac{1}{\\pi}\\text{ A}$ and $100\\text{ Hz}$",
      "$\\frac{2}{\\pi}\\text{ A}$ and $100\\text{ Hz}$",
    ],
    correctIndex: 3,
    explanation:
      "In each half-cycle, only one diode conducts through $R_L$, so total loop resistance is $r_f + R_L = 10 + 90 = 100\\text{ }\\Omega$ and peak load current is $I_m = \\frac{100}{100} = 1.0\\text{ A}$. For a full-wave rectifier, $I_{\\text{dc}} = \\frac{2I_m}{\\pi} = \\frac{2}{\\pi}\\text{ A}$. From $\\omega = 100\\pi = 2\\pi f$, $f = 50\\text{ Hz}$, so ripple frequency $= 2f = 100\\text{ Hz}$.",
    difficulty: "Tricky",
    topic: "Full-Wave Rectifier Analysis",
    source: "GUJCET PYQ Pattern",
  },
];
