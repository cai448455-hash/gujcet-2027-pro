// Extra modular high-yield in-syllabus GUJCET 2027 question factories (116 distinct concepts across P+C+M)
// Pairs with parametric-pyq-fallback.mjs to guarantee 150+ unique stems before any concept repeats.

export function getExtraParametricFactories(rng, pick, buildFourOptions, fmtFrac) {
  const physicsExtra = [
    // phy-1: Electric flux through cube with charge at center
    () => {
      const q = pick(rng, [8.85, 17.7, 26.55, 35.4, 44.25]);
      const side = pick(rng, [10, 15, 20, 25]);
      const faces = pick(rng, [1, 6]);
      const k = Math.round(q / 8.85);
      const ansNum = faces === 6 ? k : Number((k / 6).toFixed(2));
      const ans = `$${ansNum} \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((k * 2).toFixed(2))} \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`,
        `$${faces === 6 ? Number((k / 6).toFixed(2)) : k} \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`,
        `$${Number((k / 3).toFixed(2))} \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`,
        `$${k * 6} \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`,
      ]);
      const targetTxt = faces === 6 ? 'through the entire closed cube' : 'through each face of the cube';
      return {
        subject: 'physics',
        chapterId: 'phy-1',
        question: `A point charge of $${q}\\text{ }\\mu\\text{C}$ is placed at the centre of a cube of edge length $${side}\\text{ cm}$. What is the electric flux ${targetTxt}? (Take $\\varepsilon_0 = 8.85 \\times 10^{-12}\\text{ C}^2/\\text{N}\\cdot\\text{m}^2$)`,
        options,
        correctIndex,
        explanation: `By Gauss's law, total flux is $\\Phi = q/\\varepsilon_0 = ${k} \\times 10^{6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$. ${faces === 1 ? 'By symmetry, each of the 6 faces receives $\\Phi/6$.' : 'Total closed-surface flux is independent of side length.'}`,
        difficulty: 'Easy',
        topic: "Gauss's Law",
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-1: Torque on electric dipole in uniform field
    () => {
      const pVal = pick(rng, [2, 3, 4, 5, 6]);
      const eVal = pick(rng, [2, 3, 4, 5]);
      const deg = pick(rng, [30, 90]);
      const sinVal = deg === 30 ? 0.5 : 1;
      const tau = Number((pVal * eVal * sinVal).toFixed(1));
      const ans = `$${tau} \\times 10^{-4}\\text{ N}\\cdot\\text{m}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((pVal * eVal * (deg === 30 ? 1 : 0.5)).toFixed(1))} \\times 10^{-4}\\text{ N}\\cdot\\text{m}$`,
        `$${tau * 2} \\times 10^{-4}\\text{ N}\\cdot\\text{m}$`,
        `$${Number((tau / 2).toFixed(2))} \\times 10^{-4}\\text{ N}\\cdot\\text{m}$`,
        `$${pVal + eVal} \\times 10^{-4}\\text{ N}\\cdot\\text{m}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-1',
        question: `An electric dipole of moment $${pVal} \\times 10^{-9}\\text{ C}\\cdot\\text{m}$ is aligned at $${deg}^\\circ$ to a uniform electric field of $${eVal} \\times 10^{5}\\text{ N/C}$. Calculate the magnitude of torque acting on the dipole.`,
        options,
        correctIndex,
        explanation: `Torque $\\tau = pE\\sin\\theta = (${pVal} \\times 10^{-9})(${eVal} \\times 10^{5})\\sin ${deg}^\\circ = ${tau} \\times 10^{-4}\\text{ N}\\cdot\\text{m}$.`,
        difficulty: 'Easy',
        topic: 'Dipole in Uniform Field',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-1: Infinite line charge field E = lambda/(2 pi eps0 r)
    () => {
      const lam = pick(rng, [2, 4, 6, 8]);
      const rCm = pick(rng, [2, 3, 4, 6]);
      const rM = rCm / 100;
      const eVal = Math.round((1.8e10 * lam * 1e-6) / rM);
      const exp = Math.floor(Math.log10(eVal));
      const mant = Number((eVal / Math.pow(10, exp)).toFixed(2));
      const ans = `$${mant} \\times 10^{${exp}}\\text{ N/C}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((mant / 2).toFixed(2))} \\times 10^{${exp}}\\text{ N/C}$`,
        `$${Number((mant * 2).toFixed(2))} \\times 10^{${exp}}\\text{ N/C}$`,
        `$${mant} \\times 10^{${exp - 1}}\\text{ N/C}$`,
        `$${mant} \\times 10^{${exp + 1}}\\text{ N/C}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-1',
        question: `An infinitely long straight wire carries uniform linear charge density $${lam}\\text{ }\\mu\\text{C/m}$. What is the electric field at a perpendicular distance of $${rCm}\\text{ cm}$?`,
        options,
        correctIndex,
        explanation: `$E = \\frac{2k\\lambda}{r} = \\frac{2 \\times 9 \\times 10^9 \\times ${lam} \\times 10^{-6}}{${rM}} = ${mant} \\times 10^{${exp}}\\text{ N/C}$.`,
        difficulty: 'Moderate',
        topic: "Gauss's Law Line Charge",
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // phy-2: Coalescing n charged drops potential
    () => {
      const n = pick(rng, [8, 27, 64, 125]);
      const cubeRoot = Math.round(Math.cbrt(n));
      const vSmall = pick(rng, [5, 10, 12, 15, 20]);
      const vBig = vSmall * cubeRoot * cubeRoot;
      const ans = `$${vBig}\\text{ V}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${vSmall * n}\\text{ V}$`,
        `$${vSmall * cubeRoot}\\text{ V}$`,
        `$${Math.round(vBig / 2)}\\text{ V}$`,
        `$${vSmall * n * cubeRoot}\\text{ V}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-2',
        question: `$${n}$ identical spherical liquid drops each charged to a potential of $${vSmall}\\text{ V}$ coalesce to form a single large spherical drop. The electric potential of the resulting large drop is:`,
        options,
        correctIndex,
        explanation: `Big drop potential scales as $V' = n^{2/3}V = (${n})^{2/3}(${vSmall}) = ${cubeRoot * cubeRoot} \\times ${vSmall} = ${vBig}\\text{ V}$.`,
        difficulty: 'Moderate',
        topic: 'Electrostatic Potential of Drops',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-2: Dielectric slab inserted at constant Q (energy factor 1/K)
    () => {
      const u0 = pick(rng, [12, 18, 24, 30, 36, 48]);
      const k = pick(rng, [2, 3, 4, 6]);
      const mode = pick(rng, ['disconnected', 'connected']);
      const uNew = mode === 'disconnected' ? u0 / k : u0 * k;
      const ans = `$${uNew}\\text{ }\\mu\\text{J}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${mode === 'disconnected' ? u0 * k : u0 / k}\\text{ }\\mu\\text{J}$`,
        `$${u0}\\text{ }\\mu\\text{J}$`,
        `$${u0 * k * k}\\text{ }\\mu\\text{J}$`,
        `$${Number((u0 / (k * k)).toFixed(2))}\\text{ }\\mu\\text{J}$`,
      ]);
      const condText =
        mode === 'disconnected'
          ? 'battery is disconnected and then a dielectric slab of constant $K = ' + k + '$'
          : 'battery stays connected and a dielectric slab of constant $K = ' + k + '$';
      return {
        subject: 'physics',
        chapterId: 'phy-2',
        question: `A parallel plate capacitor is charged to store energy $${u0}\\text{ }\\mu\\text{J}$. The ${condText} is completely filled between the plates. The final electrostatic energy stored is:`,
        options,
        correctIndex,
        explanation:
          mode === 'disconnected'
            ? `Charge remains constant, so $U' = \\frac{Q^2}{2KC} = \\frac{U_0}{K} = \\frac{${u0}}{${k}} = ${uNew}\\text{ }\\mu\\text{J}$.`
            : `Voltage stays constant, so $U' = \\frac{1}{2}(KC)V^2 = KU_0 = ${k} \\times ${u0} = ${uNew}\\text{ }\\mu\\text{J}$.`,
        difficulty: 'Tricky',
        topic: 'Dielectrics & Capacitor Energy',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-2: Work done rotating electric dipole from stable equilibrium
    () => {
      const p = pick(rng, [2, 4, 5]);
      const e = pick(rng, [3, 4, 6]);
      const angle = pick(rng, [60, 90, 180]);
      const mult = angle === 60 ? 0.5 : angle === 90 ? 1 : 2;
      const w = Number((p * e * mult).toFixed(1));
      const ans = `$${w} \\times 10^{-3}\\text{ J}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${p * e * (mult === 2 ? 1 : 2)} \\times 10^{-3}\\text{ J}$`,
        `$${Number((w / 2).toFixed(2))} \\times 10^{-3}\\text{ J}$`,
        `$${0}\\text{ J}$`,
        `$${p * e * 3} \\times 10^{-3}\\text{ J}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-2',
        question: `How much work is required to rotate an electric dipole of dipole moment $${p} \\times 10^{-8}\\text{ C}\\cdot\\text{m}$ from stable equilibrium ($\\theta = 0^\\circ$) to $\\theta = ${angle}^\\circ$ inside a uniform field of $${e} \\times 10^5\\text{ N/C}$?`,
        options,
        correctIndex,
        explanation: `$W = pE(1 - \\cos\\theta) = (${p} \\times 10^{-8})(${e} \\times 10^5)(1 - \\cos ${angle}^\\circ) = ${w} \\times 10^{-3}\\text{ J}$.`,
        difficulty: 'Moderate',
        topic: 'Dipole Potential Energy',
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // phy-2: Equivalent capacitance of series-parallel triplet
    () => {
      const c = pick(rng, [3, 6, 9, 12, 15]);
      // Two in series (c/2) in parallel with third (c) => 1.5 c
      const cEq = Number((1.5 * c).toFixed(1));
      const ans = `$${cEq}\\text{ }\\mu\\text{F}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${c * 3}\\text{ }\\mu\\text{F}$`,
        `$${Number((c / 3).toFixed(1))}\\text{ }\\mu\\text{F}$`,
        `$${Number(((2 * c) / 3).toFixed(2))}\\text{ }\\mu\\text{F}$`,
        `$${c * 2}\\text{ }\\mu\\text{F}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-2',
        question: `Three identical capacitors each of capacitance $${c}\\text{ }\\mu\\text{F}$ are connected such that two are in series and this pair is placed in parallel with the third capacitor. The net capacitance is:`,
        options,
        correctIndex,
        explanation: `Two $${c}\\text{ }\\mu\\text{F}$ capacitors in series give $${c / 2}\\text{ }\\mu\\text{F}$. In parallel with $${c}\\text{ }\\mu\\text{F}$, total $C_{\\text{eq}} = ${c / 2} + ${c} = ${cEq}\\text{ }\\mu\\text{F}$.`,
        difficulty: 'Easy',
        topic: 'Capacitor Combinations',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-3: Drift velocity scaling I = n A e vd
    () => {
      const vd = pick(rng, [1.2, 1.6, 2.0, 2.4, 3.2]);
      const dScale = pick(rng, [2]);
      const iScale = pick(rng, [2, 3, 4]);
      const vdNew = Number(((vd * iScale) / (dScale * dScale)).toFixed(2));
      const ans = `$${vdNew}\\text{ mm/s}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number(((vd * iScale) / dScale).toFixed(2))}\\text{ mm/s}$`,
        `$${Number((vd * iScale * dScale).toFixed(2))}\\text{ mm/s}$`,
        `$${Number((vd / iScale).toFixed(2))}\\text{ mm/s}$`,
        `$${Number((vd * dScale).toFixed(2))}\\text{ mm/s}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-3',
        question: `Free electrons in a copper wire of diameter $d$ have drift speed $${vd}\\text{ mm/s}$ for current $I$. In another copper wire of diameter $${dScale}d$ carrying current $${iScale}I$, the drift speed is:`,
        options,
        correctIndex,
        explanation: `Since $v_d = \\frac{I}{neA} \\propto \\frac{I}{d^2}$, $v_d' = ${vd} \\times \\frac{${iScale}}{${dScale}^2} = ${vdNew}\\text{ mm/s}$.`,
        difficulty: 'Moderate',
        topic: 'Drift Velocity & Current Density',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-3: Balanced Wheatstone bridge unknown arm
    () => {
      const p = pick(rng, [4, 6, 8, 10, 12]);
      const q = pick(rng, [8, 12, 16, 20]);
      const r = pick(rng, [5, 7, 9, 15]);
      const x = (q * r) / p;
      const ans = `$${x}\\text{ }\\Omega$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number(((p * r) / q).toFixed(2))}\\text{ }\\Omega$`,
        `$${p + q - r}\\text{ }\\Omega$`,
        `$${x * 2}\\text{ }\\Omega$`,
        `$${Number((x / 2).toFixed(2))}\\text{ }\\Omega$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-3',
        question: `In a balanced Wheatstone bridge network, adjacent arms have resistances $P = ${p}\\text{ }\\Omega$, $Q = ${q}\\text{ }\\Omega$, and $R = ${r}\\text{ }\\Omega$. For zero galvanometer deflection, the fourth resistance $S$ must be:`,
        options,
        correctIndex,
        explanation: `At null deflection, $\\frac{P}{Q} = \\frac{R}{S} \\implies S = \\frac{Q \\cdot R}{P} = \\frac{${q} \\times ${r}}{${p}} = ${x}\\text{ }\\Omega$.`,
        difficulty: 'Easy',
        topic: 'Wheatstone Bridge',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-3: Electrical power bulbs in series / rated voltage comparison
    () => {
      const p1 = pick(rng, [40, 60]);
      const p2 = pick(rng, [80, 100, 120]);
      const pSeries = Number(((p1 * p2) / (p1 + p2)).toFixed(1));
      const ans = `$${pSeries}\\text{ W}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${p1 + p2}\\text{ W}$`,
        `$${Number(((p1 + p2) / 2).toFixed(1))}\\text{ W}$`,
        `$${Math.abs(p2 - p1)}\\text{ W}$`,
        `$${p1}\\text{ W}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-3',
        question: `Two electric bulbs rated $${p1}\\text{ W}, 220\\text{ V}$ and $${p2}\\text{ W}, 220\\text{ V}$ are connected in series across a $220\\text{ V}$ supply. Total power consumed by the combination is:`,
        options,
        correctIndex,
        explanation: `In series across rated voltage, $P_{\\text{eq}} = \\frac{P_1 P_2}{P_1 + P_2} = \\frac{${p1} \\times ${p2}}{${p1 + p2}} = ${pSeries}\\text{ W}$.`,
        difficulty: 'Moderate',
        topic: 'Electrical Power & Circuits',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-3: Resistance temperature coefficient
    () => {
      const r0 = pick(rng, [10, 20, 40, 50]);
      const dt = pick(rng, [50, 100, 150, 200]);
      const alpha = 0.004;
      const rT = Number((r0 * (1 + alpha * dt)).toFixed(1));
      const ans = `$${rT}\\text{ }\\Omega$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${r0 + Math.round(r0 * alpha * dt * 2)}\\text{ }\\Omega$`,
        `$${Number((r0 / (1 + alpha * dt)).toFixed(1))}\\text{ }\\Omega$`,
        `$${r0 + dt * alpha}\\text{ }\\Omega$`,
        `$${r0 * 2}\\text{ }\\Omega$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-3',
        question: `A platinum coil has resistance $${r0}\\text{ }\\Omega$ at $0^\\circ\\text{C}$ and temperature coefficient of resistance $\\alpha = 0.004\\text{ }^\\circ\\text{C}^{-1}$. Its resistance at $${dt}^\\circ\\text{C}$ is:`,
        options,
        correctIndex,
        explanation: `$R_T = R_0(1 + \\alpha\\Delta T) = ${r0}(1 + 0.004 \\times ${dt}) = ${rT}\\text{ }\\Omega$.`,
        difficulty: 'Easy',
        topic: 'Temperature Dependence of Resistivity',
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // phy-4: Force per unit length between parallel current wires
    () => {
      const i1 = pick(rng, [4, 5, 6, 8, 10]);
      const i2 = pick(rng, [5, 10, 15, 20]);
      const dCm = pick(rng, [2, 4, 5, 10]);
      const dM = dCm / 100;
      const fPerM = Number(((2e-7 * i1 * i2) / dM).toExponential(2));
      const ans = `$${fPerM}\\text{ N/m}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number(((1e-7 * i1 * i2) / dM).toExponential(2))}\\text{ N/m}$`,
        `$${Number(((4e-7 * i1 * i2) / dM).toExponential(2))}\\text{ N/m}$`,
        `$${Number(((2e-7 * i1 * i2) / dCm).toExponential(2))}\\text{ N/m}$`,
        `$${Number(((2e-7 * (i1 + i2)) / dM).toExponential(2))}\\text{ N/m}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-4',
        question: `Two long parallel straight wires separated by $${dCm}\\text{ cm}$ carry currents $${i1}\\text{ A}$ and $${i2}\\text{ A}$ in the same direction. The attractive magnetic force per unit length between them is:`,
        options,
        correctIndex,
        explanation: `Force per unit length is $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{2 \\times 10^{-7} \\times ${i1} \\times ${i2}}{${dM}} = ${fPerM}\\text{ N/m}$.`,
        difficulty: 'Moderate',
        topic: 'Force Between Parallel Conductors',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-4: Circular coil centre magnetic field B = mu0 N I / (2R)
    () => {
      const nTurns = pick(rng, [25, 50, 100]);
      const iAmp = pick(rng, [2, 4, 5, 8]);
      const rCm = pick(rng, [5, 10, 20]);
      // B = (4*pi*1e-7 * N * I)/(2 * rCm * 1e-2) = 2*pi*1e-5 * N * I / rCm
      const coeff = (nTurns * iAmp) / rCm;
      const ans = `$${coeff * 2}\\pi \\times 10^{-5}\\text{ T}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${coeff}\\pi \\times 10^{-5}\\text{ T}$`,
        `$${coeff * 4}\\pi \\times 10^{-5}\\text{ T}$`,
        `$${coeff * 2} \\times 10^{-5}\\text{ T}$`,
        `$${coeff * 2}\\pi \\times 10^{-7}\\text{ T}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-4',
        question: `A flat circular coil of $${nTurns}$ turns and radius $${rCm}\\text{ cm}$ carries a steady current of $${iAmp}\\text{ A}$. The magnetic field at its centre is:`,
        options,
        correctIndex,
        explanation: `$B = \\frac{\\mu_0 N I}{2R} = \\frac{4\\pi \\times 10^{-7} \\times ${nTurns} \\times ${iAmp}}{2 \\times ${rCm} \\times 10^{-2}} = ${coeff * 2}\\pi \\times 10^{-5}\\text{ T}$.`,
        difficulty: 'Easy',
        topic: 'Biot-Savart Law',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-4: Charged particle circular radius & kinetic energy relation r = sqrt(2mK)/(qB)
    () => {
      const kScale = pick(rng, [4, 9, 16]);
      const bScale = pick(rng, [1, 2, 3]);
      const r0 = pick(rng, [2, 3, 5, 6]);
      const rNew = Number(((r0 * Math.sqrt(kScale)) / bScale).toFixed(1));
      const ans = `$${rNew}\\text{ cm}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number(((r0 * kScale) / bScale).toFixed(1))}\\text{ cm}$`,
        `$${r0 * Math.sqrt(kScale) * bScale}\\text{ cm}$`,
        `$${Number((r0 / bScale).toFixed(1))}\\text{ cm}$`,
        `$${r0 * kScale}\\text{ cm}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-4',
        question: `A proton moving perpendicular to a magnetic field $B$ describes a circle of radius $${r0}\\text{ cm}$. If its kinetic energy is increased $${kScale}$ times and the magnetic field is made $${bScale}$ times, the new orbital radius is:`,
        options,
        correctIndex,
        explanation: `Since $r = \\frac{\\sqrt{2mK}}{qB} \\propto \\frac{\\sqrt{K}}{B}$, $r' = ${r0} \\times \\frac{\\sqrt{${kScale}}}{${bScale}} = ${rNew}\\text{ cm}$.`,
        difficulty: 'Moderate',
        topic: 'Lorentz Force & Circular Motion',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-4: Solenoid inside field B = mu0 n I
    () => {
      const nPerCm = pick(rng, [10, 20, 25, 40]);
      const iAmp = pick(rng, [2, 3, 4, 5]);
      // n = nPerCm * 100 per meter -> B = 4*pi*1e-7 * nPerCm*100 * iAmp = 4*nPerCm*iAmp * pi * 1e-5
      const factor = Number((0.04 * nPerCm * iAmp).toFixed(2));
      const ans = `$${factor}\\pi\\text{ mT}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((factor / 2).toFixed(2))}\\pi\\text{ mT}$`,
        `$${Number((factor * 2).toFixed(2))}\\pi\\text{ mT}$`,
        `$${factor}\\text{ mT}$`,
        `$${Number((factor * 10).toFixed(2))}\\pi\\text{ mT}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-4',
        question: `A long straight solenoid has $${nPerCm}$ turns per centimetre and carries a current of $${iAmp}\\text{ A}$. What is the magnetic field magnitude well inside the solenoid?`,
        options,
        correctIndex,
        explanation: `With $n = ${nPerCm * 100}\\text{ turns/m}$, $B = \\mu_0 n I = 4\\pi \\times 10^{-7} \\times ${nPerCm * 100} \\times ${iAmp} = ${factor}\\pi \\times 10^{-3}\\text{ T} = ${factor}\\pi\\text{ mT}$.`,
        difficulty: 'Easy',
        topic: "Ampere's Circuital Law",
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // phy-5: Torque on bar magnet in magnetic field + PE change
    () => {
      const m = pick(rng, [2, 3, 4, 5]);
      const b = pick(rng, [0.2, 0.4, 0.5]);
      const theta = pick(rng, [30, 90]);
      const tau = Number((m * b * (theta === 30 ? 0.5 : 1)).toFixed(2));
      const ans = `$${tau}\\text{ J}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((m * b * (theta === 30 ? 1 : 0.5)).toFixed(2))}\\text{ J}$`,
        `$${Number((m * b * 2).toFixed(2))}\\text{ J}$`,
        `$${Number((m / b).toFixed(2))}\\text{ J}$`,
        `$${0}\\text{ J}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-5',
        question: `A bar magnet of magnetic dipole moment $${m}\\text{ A}\\cdot\\text{m}^2$ is oriented at $${theta}^\\circ$ to a uniform magnetic field of $${b}\\text{ T}$. The magnitude of magnetic torque on it (in $\\text{N}\\cdot\\text{m}$ or $\\text{J}$) is:`,
        options,
        correctIndex,
        explanation: `$\\tau = MB\\sin\\theta = ${m} \\times ${b} \\times \\sin ${theta}^\\circ = ${tau}\\text{ N}\\cdot\\text{m}$.`,
        difficulty: 'Easy',
        topic: 'Bar Magnet in Uniform Field',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-5: Diamagnetic vs Paramagnetic susceptibility properties
    () => {
      const chi = pick(rng, [-0.00018, -0.00042, 0.00024, 0.00065]);
      const isDia = chi < 0;
      const muR = Number((1 + chi).toFixed(5));
      const ans = `$${muR}$ (${isDia ? 'Diamagnetic' : 'Paramagnetic'})`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${muR}$ (${isDia ? 'Paramagnetic' : 'Diamagnetic'})`,
        `$${Number((1 - chi).toFixed(5))}$ (${isDia ? 'Ferromagnetic' : 'Diamagnetic'})`,
        `$${Math.abs(chi)}$ (${isDia ? 'Diamagnetic' : 'Ferromagnetic'})`,
        `$${Number((2 + chi).toFixed(5))}$ (Paramagnetic)`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-5',
        question: `A magnetic specimen has magnetic susceptibility $\\chi = ${chi}$. What is its relative permeability $\\mu_r$ and material classification?`,
        options,
        correctIndex,
        explanation: `Using $\\mu_r = 1 + \\chi = ${muR}$. Because $\\chi$ is small and ${isDia ? 'negative' : 'positive'}, the material is ${isDia ? 'diamagnetic' : 'paramagnetic'}.`,
        difficulty: 'Easy',
        topic: 'Dia, Para & Ferromagnetism',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-6: Faraday induced EMF from flux function phi = a t^2 + b t + c
    () => {
      const a = pick(rng, [2, 3, 4, 5]);
      const b = pick(rng, [3, 5, 6, 8]);
      const c = pick(rng, [4, 7, 10]);
      const t = pick(rng, [2, 3, 4]);
      const r = pick(rng, [2, 4, 5]);
      const emf = 2 * a * t + b;
      const current = Number((emf / r).toFixed(2));
      const ans = `$${current}\\text{ A}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${emf}\\text{ A}$`,
        `$${Number(((a * t * t + b * t + c) / r).toFixed(2))}\\text{ A}$`,
        `$${Number(((2 * a * t) / r).toFixed(2))}\\text{ A}$`,
        `$${Number((emf * r).toFixed(2))}\\text{ A}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-6',
        question: `Magnetic flux linked with a closed coil of resistance $${r}\\text{ }\\Omega$ varies with time as $\\Phi = ${a}t^2 + ${b}t + ${c}\\text{ Wb}$. What is the magnitude of induced current at $t = ${t}\\text{ s}$?`,
        options,
        correctIndex,
        explanation: `Induced EMF $|\\varepsilon| = \\frac{d\\Phi}{dt} = ${2 * a}t + ${b} = ${emf}\\text{ V}$ at $t = ${t}\\text{ s}$. Thus $I = \\frac{\\varepsilon}{R} = \\frac{${emf}}{${r}} = ${current}\\text{ A}$.`,
        difficulty: 'Moderate',
        topic: "Faraday's Law of Induction",
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-6: Self inductance energy U = 0.5 L I^2
    () => {
      const lVal = pick(rng, [2, 4, 5, 8]);
      const iVal = pick(rng, [2, 3, 4, 5]);
      const uVal = Number((0.5 * lVal * iVal * iVal).toFixed(1));
      const ans = `$${uVal}\\text{ J}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${lVal * iVal * iVal}\\text{ J}$`,
        `$${Number((0.5 * lVal * iVal).toFixed(1))}\\text{ J}$`,
        `$${lVal * iVal}\\text{ J}$`,
        `$${Number((uVal / 2).toFixed(2))}\\text{ J}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-6',
        question: `A solenoid coil of self-inductance $${lVal}\\text{ H}$ carries a steady current of $${iAmpOrVal(iVal)}\\text{ A}$. How much magnetic energy is stored in the inductor?`,
        options,
        correctIndex,
        explanation: `Magnetic energy stored is $U = \\frac{1}{2}LI^2 = \\frac{1}{2}(${lVal})(${iVal})^2 = ${uVal}\\text{ J}$.`,
        difficulty: 'Easy',
        topic: 'Self & Mutual Inductance',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-7: Peak vs RMS voltage in AC mains + Transformer step ratio
    () => {
      const n1 = pick(rng, [100, 200, 400]);
      const mult = pick(rng, [2, 4, 5]);
      const n2 = n1 * mult;
      const v1 = pick(rng, [110, 200, 220]);
      const v2 = v1 * mult;
      const ans = `$${v2}\\text{ V}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Math.round(v1 / mult)}\\text{ V}$`,
        `$${v1}\\text{ V}$`,
        `$${v2 * 2}\\text{ V}$`,
        `$${Math.round(v2 / 2)}\\text{ V}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-7',
        question: `An ideal transformer has $${n1}$ turns in its primary coil and $${n2}$ turns in its secondary coil. If an AC RMS voltage of $${v1}\\text{ V}$ is applied to the primary, the secondary RMS voltage is:`,
        options,
        correctIndex,
        explanation: `For an ideal transformer, $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} \\implies V_s = ${v1} \\times \\frac{${n2}}{${n1}} = ${v2}\\text{ V}$.`,
        difficulty: 'Easy',
        topic: 'Transformers',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-7: Quality factor Q of series LCR
    () => {
      const l = pick(rng, [2, 4, 8]);
      const cMicro = pick(rng, [2, 8, 32]);
      const r = pick(rng, [10, 20, 25, 40]);
      // Q = (1/R) * sqrt(L / (C*1e-6)) = (1000/R) * sqrt(L/C_micro)
      const qRaw = (1000 / r) * Math.sqrt(l / cMicro);
      const qRound = Number(qRaw.toFixed(1));
      const ans = `$${qRound}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((qRound / 2).toFixed(1))}$`,
        `$${Number((qRound * 2).toFixed(1))}$`,
        `$${Number((qRound / 10).toFixed(2))}$`,
        `$${Number((1 / qRound).toFixed(4))}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-7',
        question: `A series $LCR$ circuit has $L = ${l}\\text{ H}$, $C = ${cMicro}\\text{ }\\mu\\text{F}$, and $R = ${r}\\text{ }\\Omega$. What is its quality factor ($Q$-factor) at resonance?`,
        options,
        correctIndex,
        explanation: `$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{${r}}\\sqrt{\\frac{${l}}{${cMicro} \\times 10^{-6}}} = ${qRound}$.`,
        difficulty: 'Moderate',
        topic: 'Series LCR Resonance & Q-Factor',
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // phy-8: Displacement current in charging capacitor I_d = C dV/dt
    () => {
      const cMicro = pick(rng, [2, 4, 5, 10]);
      const rate = pick(rng, [50, 100, 150, 200]);
      const idMilli = Number(((cMicro * rate) / 1000).toFixed(2));
      const ans = `$${idMilli}\\text{ mA}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${idMilli * 10}\\text{ mA}$`,
        `$${Number((idMilli / 2).toFixed(3))}\\text{ mA}$`,
        `$${Number((idMilli * 2).toFixed(2))}\\text{ mA}$`,
        `$${rate / cMicro}\\text{ mA}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-8',
        question: `A parallel plate capacitor of capacitance $${cMicro}\\text{ }\\mu\\text{F}$ is charged so that the potential across its plates rises uniformly at $${rate}\\text{ V/s}$. The displacement current between the plates is:`,
        options,
        correctIndex,
        explanation: `Displacement current equals conduction current: $I_d = C\\frac{dV}{dt} = (${cMicro} \\times 10^{-6})(${rate}) = ${idMilli}\\text{ mA}$.`,
        difficulty: 'Moderate',
        topic: 'Displacement Current',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-8: EM wave wavelength from frequency or wave equation
    () => {
      const fMHz = pick(rng, [30, 50, 60, 100, 150, 300]);
      const lamM = Number((300 / fMHz).toFixed(2));
      const ans = `$${lamM}\\text{ m}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((lamM * 10).toFixed(2))}\\text{ m}$`,
        `$${Number((lamM / 2).toFixed(2))}\\text{ m}$`,
        `$${Number((fMHz / 3).toFixed(2))}\\text{ m}$`,
        `$${Number((3 / lamM).toFixed(2))}\\text{ m}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-8',
        question: `An electromagnetic wave propagates in vacuum at frequency $${fMHz}\\text{ MHz}$. Its wavelength in free space is:`,
        options,
        correctIndex,
        explanation: `Using $c = \\nu\\lambda$, $\\lambda = \\frac{3 \\times 10^8}{${fMHz} \\times 10^6} = ${lamM}\\text{ m}$.`,
        difficulty: 'Easy',
        topic: 'EM Wave Speed & Spectrum',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-9: Lens focal length in liquid (Lens Maker's Formula)
    () => {
      const fAir = pick(rng, [10, 15, 20, 25]);
      // glass ng=1.5, liquid nl=1.25 -> (1.5-1)/((1.5/1.25)-1) = 0.5 / 0.2 = 2.5 => f_liq = 2.5 * fAir
      const fLiq = Number((2.5 * fAir).toFixed(1));
      const ans = `$${fLiq}\\text{ cm}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${fAir * 2}\\text{ cm}$`,
        `$${Number((fAir / 2.5).toFixed(1))}\\text{ cm}$`,
        `$${fAir * 4}\\text{ cm}$`,
        `$${fAir * 3}\\text{ cm}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-9',
        question: `A thin glass convex lens ($n_g = 1.5$) has focal length $${fAir}\\text{ cm}$ in air. When immersed completely in a transparent liquid of refractive index $1.25$, its new focal length becomes:`,
        options,
        correctIndex,
        explanation: `By Lens Maker's formula, $\\frac{f_l}{f_a} = \\frac{n_g - 1}{(n_g/n_l) - 1} = \\frac{0.5}{1.2 - 1} = 2.5 \\implies f_l = ${fLiq}\\text{ cm}$.`,
        difficulty: 'Moderate',
        topic: "Lens Maker's Formula",
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-9: Thin prism angle & deviation delta = (n - 1)A
    () => {
      const aDeg = pick(rng, [4, 6, 8, 10]);
      const n = pick(rng, [1.5, 1.6, 1.65]);
      const dev = Number(((n - 1) * aDeg).toFixed(2));
      const ans = `$${dev}^\\circ$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((n * aDeg).toFixed(2))}^\\circ$`,
        `$${Number(((n - 1) * aDeg * 2).toFixed(2))}^\\circ$`,
        `$${Number((dev / 2).toFixed(2))}^\\circ$`,
        `$${aDeg}^\\circ$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-9',
        question: `A thin glass prism of refracting angle $${aDeg}^\\circ$ is made of material of refractive index $${n}$. What is the angle of minimum deviation produced by this prism?`,
        options,
        correctIndex,
        explanation: `For a small-angled prism, $\\delta_m = (n - 1)A = (${n} - 1)(${aDeg}^\\circ) = ${dev}^\\circ$.`,
        difficulty: 'Easy',
        topic: 'Prism Minimum Deviation',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-9: Critical angle & TIR
    () => {
      const sinC = pick(rng, [0.5, 0.6, 0.75, 0.8]);
      const angleLabel = sinC === 0.5 ? '30^\\circ' : '\\sin^{-1}(' + sinC + ')';
      const mu = Number((1 / sinC).toFixed(2));
      const ans = `$${mu}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${sinC}$`,
        `$${Number((mu * 1.5).toFixed(2))}$`,
        `$${Number((1 + sinC).toFixed(2))}$`,
        `$${Number((2 * sinC).toFixed(2))}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-9',
        question: `If the critical angle for total internal reflection from a transparent medium to air is $${angleLabel}$, what is the refractive index of the medium?`,
        options,
        correctIndex,
        explanation: `Since $\\sin C = \\frac{1}{n}$, the refractive index is $n = \\frac{1}{${sinC}} = ${mu}$.`,
        difficulty: 'Easy',
        topic: 'Total Internal Reflection',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-10: YDSE intensity ratio Imax / Imin from amplitude/intensity ratio
    () => {
      const iRatio = pick(rng, [4, 9, 16, 25]);
      const sqrtR = Math.round(Math.sqrt(iRatio));
      const num = (sqrtR + 1) * (sqrtR + 1);
      const den = (sqrtR - 1) * (sqrtR - 1);
      const ans = `$${fmtFrac(num, den).replace('\\frac{', '').replace('}{', ':').replace('}', '')}$`.replace(/^(\d+)$/, '$1:1');
      // cleaner ratio string:
      const ratioAns = `${num} : ${den}`;
      const { options, correctIndex } = buildFourOptions(rng, ratioAns, [
        `${sqrtR + 1} : ${sqrtR - 1}`,
        `${iRatio + 1} : ${iRatio - 1}`,
        `${den} : ${num}`,
        `${iRatio} : 1`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-10',
        question: `Two coherent light waves in Young's double slit experiment have intensity ratio $${iRatio} : 1$. What is the ratio of maximum to minimum intensity $I_{\\max} : I_{\\min}$ in the interference pattern?`,
        options,
        correctIndex,
        explanation: `$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1/I_2} + 1}{\\sqrt{I_1/I_2} - 1}\\right)^2 = \\left(\\frac{${sqrtR} + 1}{${sqrtR} - 1}\\right)^2 = ${num} : ${den}$.`,
        difficulty: 'Moderate',
        topic: 'Interference Intensity Ratio',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-10: Single slit central maximum angular/linear width
    () => {
      const lamNm = pick(rng, [500, 600, 650]);
      const aMm = pick(rng, [0.2, 0.4, 0.5]);
      const dM = pick(rng, [1, 2]);
      // Width = 2 * lam * D / a in mm: lam*1e-6 mm * 1000? Wait: lam (nm) * 1e-6 m -> *1e-3 mm? No: 1 nm = 1e-6 mm; D in mm = dM * 1000; so (2 * lamNm*1e-6 * dM*1000) / aMm = (2 * lamNm * dM) / (1000 * aMm) mm
      const wMm = Number(((2 * lamNm * dM) / (1000 * aMm)).toFixed(2));
      const ans = `$${wMm}\\text{ mm}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((wMm / 2).toFixed(2))}\\text{ mm}$`,
        `$${Number((wMm * 2).toFixed(2))}\\text{ mm}$`,
        `$${Number((wMm * 10).toFixed(2))}\\text{ mm}$`,
        `$${Number((wMm / 4).toFixed(2))}\\text{ mm}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-10',
        question: `Light of wavelength $${lamNm}\\text{ nm}$ falls normally on a single slit of width $${aMm}\\text{ mm}$. Find the linear width of the central diffraction maximum on a screen $${dM}\\text{ m}$ away.`,
        options,
        correctIndex,
        explanation: `Linear width of central maximum is $W = \\frac{2\\lambda D}{a} = \\frac{2 \\times ${lamNm} \\times 10^{-9} \\times ${dM}}{${aMm} \\times 10^{-3}} = ${wMm}\\text{ mm}$.`,
        difficulty: 'Moderate',
        topic: 'Single-Slit Diffraction',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-11: de Broglie wavelength of electron accelerated through V volts
    () => {
      const vVolt = pick(rng, [100, 144, 400, 900]);
      const lamA = Number((12.27 / Math.sqrt(vVolt)).toFixed(3));
      const ans = `$${lamA}\\text{ \\AA}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((12.27 / vVolt).toFixed(3))}\\text{ \\AA}$`,
        `$${Number((12.27 * Math.sqrt(vVolt)).toFixed(2))}\\text{ \\AA}$`,
        `$${Number((lamA * 2).toFixed(3))}\\text{ \\AA}$`,
        `$${Number((lamA / 2).toFixed(3))}\\text{ \\AA}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-11',
        question: `An electron is accelerated from rest through a potential difference of $${vVolt}\\text{ V}$. What is its associated de Broglie wavelength?`,
        options,
        correctIndex,
        explanation: `For an electron, $\\lambda = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA} = \\frac{12.27}{\\sqrt{${vVolt}}} = ${lamA}\\text{ \\AA}$.`,
        difficulty: 'Easy',
        topic: 'de Broglie Wavelength',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-11: Photon energy E = hc / lambda in eV
    () => {
      const lamNm = pick(rng, [310, 400, 620]);
      const eEv = Number((1240 / lamNm).toFixed(1));
      const ans = `$${eEv}\\text{ eV}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((eEv * 2).toFixed(1))}\\text{ eV}$`,
        `$${Number((eEv / 2).toFixed(2))}\\text{ eV}$`,
        `$${Number((620 / lamNm).toFixed(2))}\\text{ eV}$`,
        `$${Number((eEv + 1.5).toFixed(1))}\\text{ eV}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-11',
        question: `Monochromatic light has a wavelength of $${lamNm}\\text{ nm}$. What is the energy of a single photon in electron-volts? (Take $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$)`,
        options,
        correctIndex,
        explanation: `Photon energy $E = \\frac{hc}{\\lambda} = \\frac{1240}{${lamNm}} = ${eEv}\\text{ eV}$.`,
        difficulty: 'Easy',
        topic: 'Photon Energy & Momentum',
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // phy-12: Hydrogen atom energy in n-th orbit & excitation energy
    () => {
      const nState = pick(rng, [2, 3, 4]);
      const eN = Number((-13.6 / (nState * nState)).toFixed(2));
      const exc = Number((13.6 - 13.6 / (nState * nState)).toFixed(2));
      const ans = `$${exc}\\text{ eV}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Math.abs(eN)}\\text{ eV}$`,
        `$${13.6}\\text{ eV}$`,
        `$${Number((exc / 2).toFixed(2))}\\text{ eV}$`,
        `$${Number((13.6 + Math.abs(eN)).toFixed(2))}\\text{ eV}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-12',
        question: `How much excitation energy is required to raise a hydrogen atom from its ground state ($n = 1$) to the $n = ${nState}$ stationary state?`,
        options,
        correctIndex,
        explanation: `$E_1 = -13.6\\text{ eV}$ and $E_${nState} = -\\frac{13.6}{${nState}^2} = ${eN}\\text{ eV}$. Excitation energy $\\Delta E = E_${nState} - E_1 = ${exc}\\text{ eV}$.`,
        difficulty: 'Easy',
        topic: 'Bohr Energy Levels',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-12: Number of spectral lines emitted from level n -> 1
    () => {
      const nLevel = pick(rng, [4, 5, 6, 7]);
      const lines = (nLevel * (nLevel - 1)) / 2;
      const ans = `$${lines}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${nLevel - 1}$`,
        `$${nLevel * nLevel}$`,
        `$${lines + nLevel}$`,
        `$${(nLevel * (nLevel + 1)) / 2}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-12',
        question: `A sample of hydrogen atoms is excited to the $n = ${nLevel}$ energy level. How many distinct emission spectral lines are possible as electrons de-excite down to the ground state?`,
        options,
        correctIndex,
        explanation: `Maximum number of distinct emission lines is $\\frac{n(n - 1)}{2} = \\frac{${nLevel}(${nLevel - 1})}{2} = ${lines}$.`,
        difficulty: 'Easy',
        topic: 'Hydrogen Spectral Series',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-13: Binding energy from mass defect (1 u = 931.5 MeV)
    () => {
      const dm = pick(rng, [0.02, 0.04, 0.05, 0.1]);
      const aNum = pick(rng, [4, 10, 16, 20]);
      const beTotal = Number((dm * 931.5).toFixed(2));
      const ans = `$${beTotal}\\text{ MeV}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((beTotal / aNum).toFixed(2))}\\text{ MeV}$`,
        `$${Number((beTotal * 2).toFixed(2))}\\text{ MeV}$`,
        `$${Number((dm * 1000).toFixed(1))}\\text{ MeV}$`,
        `$${Number((beTotal / 2).toFixed(2))}\\text{ MeV}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-13',
        question: `The mass defect of a nucleus of mass number $A = ${aNum}$ is $${dm}\\text{ u}$. Taking $1\\text{ u} \\equiv 931.5\\text{ MeV}/c^2$, what is the total binding energy of this nucleus?`,
        options,
        correctIndex,
        explanation: `Total binding energy $BE = \\Delta m \\times 931.5 = ${dm} \\times 931.5 = ${beTotal}\\text{ MeV}$.`,
        difficulty: 'Easy',
        topic: 'Mass Defect & Binding Energy',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-13: Nuclear density independence of mass number
    () => {
      const a1 = pick(rng, [12, 16, 27]);
      const a2 = pick(rng, [56, 64, 125, 216]);
      const ans = `$1 : 1$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${a1} : ${a2}$`,
        `$${Math.round(Math.cbrt(a1) * 10) / 10} : ${Math.round(Math.cbrt(a2) * 10) / 10}$`,
        `$${a2} : ${a1}$`,
        `$1 : 2$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-13',
        question: `Two stable nuclei have mass numbers $A_1 = ${a1}$ and $A_2 = ${a2}$. The ratio of their nuclear mass densities $\\rho_1 : \\rho_2$ is:`,
        options,
        correctIndex,
        explanation: `Nuclear radius $R = R_0 A^{1/3}$ makes nuclear volume proportional to $A$, so nuclear density $\\rho = \\frac{M}{V}$ is constant and independent of mass number $A$ ($1 : 1$).`,
        difficulty: 'Easy',
        topic: 'Nuclear Density',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-14: Full-wave vs half-wave rectifier output ripple frequency
    () => {
      const fIn = pick(rng, [50, 60, 100]);
      const mode = pick(rng, ['full-wave', 'half-wave']);
      const fOut = mode === 'full-wave' ? fIn * 2 : fIn;
      const ans = `$${fOut}\\text{ Hz}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${mode === 'full-wave' ? fIn : fIn * 2}\\text{ Hz}$`,
        `$${fIn / 2}\\text{ Hz}$`,
        `$${fIn * 4}\\text{ Hz}$`,
        `$0\\text{ Hz}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-14',
        question: `A p-n junction ${mode} rectifier operates with a sinusoidal AC mains frequency of $${fIn}\\text{ Hz}$. What is the fundamental ripple frequency in the output voltage?`,
        options,
        correctIndex,
        explanation:
          mode === 'full-wave'
            ? `A full-wave rectifier utilizes both half-cycles, doubling the output ripple frequency to $2f = ${fOut}\\text{ Hz}$.`
            : `A half-wave rectifier conducts only one half-cycle per AC period, so output ripple frequency equals input frequency (${fOut}\\text{ Hz}$).`,
        difficulty: 'Easy',
        topic: 'Rectifiers',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // phy-14: Forward/Reverse resistance ratio & ideal p-n junction diode circuit
    () => {
      const vBat = pick(rng, [3.7, 4.7, 5.7, 6.7]);
      const rOhms = pick(rng, [100, 200, 300, 500]);
      const vDrop = 0.7;
      const iMa = Math.round(((vBat - vDrop) / rOhms) * 1000);
      const ans = `$${iMa}\\text{ mA}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Math.round((vBat / rOhms) * 1000)}\\text{ mA}$`,
        `$${Math.round(iMa / 2)}\\text{ mA}$`,
        `$${iMa * 2}\\text{ mA}$`,
        `$0\\text{ mA}$`,
      ]);
      return {
        subject: 'physics',
        chapterId: 'phy-14',
        question: `A silicon diode (knee voltage $0.7\\text{ V}$) is connected in forward bias in series with a $${rOhms}\\text{ }\\Omega$ resistor and a $${vBat}\\text{ V}$ DC battery. Calculate the circuit current:`,
        options,
        correctIndex,
        explanation: `Current $I = \\frac{V - V_\\gamma}{R} = \\frac{${vBat} - 0.7}{${rOhms}} = ${iMa}\\text{ mA}$.`,
        difficulty: 'Moderate',
        topic: 'p-n Junction Forward Bias',
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
  ];

  function iAmpOrVal(x) {
    return x;
  }

  const chemistryExtra = [
    // chem-1: Molarity vs Molality / Mole fraction in aqueous solution
    () => {
      const nSolute = pick(rng, [1, 2, 3, 4]);
      const mWaterG = pick(rng, [90, 180, 360]);
      const nWater = mWaterG / 18;
      const xSolute = Number((nSolute / (nSolute + nWater)).toFixed(3));
      const ans = `$${xSolute}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((nSolute / nWater).toFixed(3))}$`,
        `$${Number((1 - xSolute).toFixed(3))}$`,
        `$${Number((xSolute * 2).toFixed(3))}$`,
        `$${Number((nWater / (nSolute + nWater)).toFixed(3))}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-1',
        question: `What is the mole fraction of a solute when $${nSolute}\\text{ mol}$ of it is dissolved in $${mWaterG}\\text{ g}$ of pure water (molar mass $18\\text{ g/mol}$)?`,
        options,
        correctIndex,
        explanation: `Moles of water $= \\frac{${mWaterG}}{18} = ${nWater}\\text{ mol}$. Mole fraction $x_{\\text{solute}} = \\frac{${nSolute}}{${nSolute} + ${nWater}} = ${xSolute}$.`,
        difficulty: 'Easy',
        topic: 'Concentration Terms',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-1: Boiling point elevation Kb * m
    () => {
      const wSolute = pick(rng, [9, 18, 36]);
      const mMass = 180; // glucose
      const wWaterKg = pick(rng, [0.1, 0.2, 0.5]);
      const kb = 0.52;
      const molality = wSolute / mMass / wWaterKg;
      const dtb = Number((kb * molality).toFixed(3));
      const ans = `$${dtb}\\text{ K}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((dtb * 2).toFixed(3))}\\text{ K}$`,
        `$${Number((dtb / 2).toFixed(3))}\\text{ K}$`,
        `$${Number((dtb + 0.52).toFixed(3))}\\text{ K}$`,
        `$${Number((molality).toFixed(3))}\\text{ K}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-1',
        question: `Calculate the elevation in boiling point when $${wSolute}\\text{ g}$ of glucose ($M = 180\\text{ g/mol}$) is dissolved in $${wWaterKg * 1000}\\text{ g}$ of water ($K_b = 0.52\\text{ K}\\cdot\\text{kg/mol}$).`,
        options,
        correctIndex,
        explanation: `Molality $m = \\frac{${wSolute}/180}{${wWaterKg}} = ${Number(molality.toFixed(2))}\\text{ mol/kg}$. Hence $\\Delta T_b = K_b m = 0.52 \\times ${Number(molality.toFixed(2))} = ${dtb}\\text{ K}$.`,
        difficulty: 'Moderate',
        topic: 'Elevation of Boiling Point',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-1: Osmotic pressure pi = i C R T
    () => {
      const cMol = pick(rng, [0.1, 0.2, 0.5]);
      const tK = pick(rng, [300, 400]);
      const piVal = Number((cMol * 0.082 * tK).toFixed(2));
      const ans = `$${piVal}\\text{ atm}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((piVal * 2).toFixed(2))}\\text{ atm}$`,
        `$${Number((piVal / 2).toFixed(2))}\\text{ atm}$`,
        `$${Number((cMol * 8.314 * tK).toFixed(2))}\\text{ atm}$`,
        `$${Number((piVal + 1).toFixed(2))}\\text{ atm}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-1',
        question: `What is the osmotic pressure of a $${cMol}\\text{ M}$ aqueous urea solution at $${tK}\\text{ K}$? ($R = 0.082\\text{ L}\\cdot\\text{atm/mol}\\cdot\\text{K}$)`,
        options,
        correctIndex,
        explanation: `Urea is a non-electrolyte ($i = 1$), so $\\Pi = CRT = ${cMol} \\times 0.082 \\times ${tK} = ${piVal}\\text{ atm}$.`,
        difficulty: 'Easy',
        topic: 'Osmotic Pressure',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-1: Henry's law KH inversely related to solubility
    () => {
      const gases = [
        { a: 'He', ka: 144.97, b: 'N2', kb: 76.48, c: 'O2', kc: 34.86 },
        { a: 'H2', ka: 69.16, b: 'CH4', kb: 0.41, c: 'CO2', kc: 1.67 },
      ];
      const set = pick(rng, gases);
      const askHighest = pick(rng, [true, false]);
      const entries = [
        { g: set.a, k: set.ka },
        { g: set.b, k: set.kb },
        { g: set.c, k: set.kc },
      ].sort((x, y) => x.k - y.k);
      const best = askHighest ? entries[0].g : entries[2].g;
      const ans = `$\\text{${best}}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$\\text{${entries[1].g}}$`,
        `$\\text{${askHighest ? entries[2].g : entries[0].g}}$`,
        'All have equal solubility',
        'Solubility is independent of $K_H$',
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-1',
        question: `At $298\\text{ K}$, Henry's law constants ($K_H$) in water are: $\\text{${set.a}} = ${set.ka}\\text{ kbar}$, $\\text{${set.b}} = ${set.kb}\\text{ kbar}$, and $\\text{${set.c}} = ${set.kc}\\text{ kbar}$. Which gas has the ${askHighest ? 'HIGHEST' : 'LOWEST'} solubility in water at identical partial pressure?`,
        options,
        correctIndex,
        explanation: `According to Henry's law $p = K_H x$, gas solubility $x$ is inversely proportional to $K_H$. Hence $\\text{${best}}$ has the ${askHighest ? 'lowest $K_H$ and highest solubility' : 'highest $K_H$ and lowest solubility'}.`,
        difficulty: 'Easy',
        topic: "Henry's Law",
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-2: Molar conductivity Lambda_m = (kappa * 1000) / M
    () => {
      const kappa = pick(rng, [0.024, 0.048, 0.036, 0.012]);
      const molarity = pick(rng, [0.1, 0.2, 0.4]);
      const lam = Math.round((kappa * 1000) / molarity);
      const ans = `$${lam}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${lam / 10}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$`,
        `$${lam * 10}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$`,
        `$${Math.round(kappa * molarity * 1000)}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$`,
        `$${Math.round(lam / 2)}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-2',
        question: `The conductivity of a $${molarity}\\text{ M}$ KCl solution at $298\\text{ K}$ is $${kappa}\\text{ S}\\cdot\\text{cm}^{-1}$. Its molar conductivity $\\Lambda_m$ is:`,
        options,
        correctIndex,
        explanation: `$\\Lambda_m = \\frac{\\kappa \\times 1000}{M} = \\frac{${kappa} \\times 1000}{${molarity}} = ${lam}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$.`,
        difficulty: 'Easy',
        topic: 'Molar Conductivity',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-2: Kohlrausch law weak acid limiting molar conductivity
    () => {
      const lHCl = pick(rng, [426, 425]);
      const lNaAc = pick(rng, [91, 90]);
      const lNaCl = pick(rng, [126, 125]);
      const lHAc = lHCl + lNaAc - lNaCl;
      const ans = `$${lHAc}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${lHCl + lNaAc + lNaCl}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$`,
        `$${lHCl - lNaAc + lNaCl}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$`,
        `$${lHAc - 20}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$`,
        `$${lNaCl + lNaAc}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-2',
        question: `Given limiting molar conductivities $\\Lambda_m^\\circ(\\text{HCl}) = ${lHCl}$, $\\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) = ${lNaAc}$, and $\\Lambda_m^\\circ(\\text{NaCl}) = ${lNaCl}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$. Find $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$:`,
        options,
        correctIndex,
        explanation: `By Kohlrausch's law, $\\Lambda_m^\\circ(\\text{HAc}) = \\Lambda_m^\\circ(\\text{HCl}) + \\Lambda_m^\\circ(\\text{NaAc}) - \\Lambda_m^\\circ(\\text{NaCl}) = ${lHCl} + ${lNaAc} - ${lNaCl} = ${lHAc}\\text{ S}\\cdot\\text{cm}^2\\text{/mol}$.`,
        difficulty: 'Easy',
        topic: "Kohlrausch's Law",
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-2: Nernst equation single-ion dilution shift
    () => {
      const pH = pick(rng, [2, 3, 4, 5]);
      const eH = Number((-0.059 * pH).toFixed(3));
      const ans = `$${eH}\\text{ V}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$+${Math.abs(eH)}\\text{ V}$`,
        `$${Number((-0.059 / pH).toFixed(3))}\\text{ V}$`,
        `$0.000\\text{ V}$`,
        `$${Number((-0.0295 * pH).toFixed(3))}\\text{ V}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-2',
        question: `Calculate the reduction potential of a hydrogen electrode placed in an acidic solution of $\\text{pH} = ${pH}$ at $298\\text{ K}$ ($p_{\\text{H}_2} = 1\\text{ bar}$).`,
        options,
        correctIndex,
        explanation: `For $\\text{H}^+ + e^- \\to \\frac{1}{2}\\text{H}_2$, $E = E^\\circ - 0.059\\,\\text{pH} = 0 - 0.059(${pH}) = ${eH}\\text{ V}$.`,
        difficulty: 'Moderate',
        topic: 'Nernst Equation',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-3: Units of rate constant k for n-th order reaction
    () => {
      const order = pick(rng, [0, 1, 2, 3]);
      const units = {
        0: '$\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$',
        1: '$\\text{s}^{-1}$',
        2: '$\\text{L}\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}$',
        3: '$\\text{L}^2\\cdot\\text{mol}^{-2}\\cdot\\text{s}^{-1}$',
      };
      const ans = units[order];
      const others = [0, 1, 2, 3].filter((o) => o !== order).map((o) => units[o]);
      const { options, correctIndex } = buildFourOptions(rng, ans, others);
      return {
        subject: 'chemistry',
        chapterId: 'chem-3',
        question: `What is the SI-style concentration unit of the rate constant $k$ for a reaction of overall order $n = ${order}$?`,
        options,
        correctIndex,
        explanation: `Using $\\text{mol}^{1-n}\\cdot\\text{L}^{n-1}\\cdot\\text{s}^{-1}$ for $n = ${order}$ directly gives ${ans}.`,
        difficulty: 'Easy',
        topic: 'Order & Rate Constant Units',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-3: Zero order half life proportionality
    () => {
      const conc0 = pick(rng, [0.4, 0.6, 0.8, 1.0]);
      const k = pick(rng, [0.02, 0.04, 0.05]);
      const tHalf = Number((conc0 / (2 * k)).toFixed(1));
      const ans = `$${tHalf}\\text{ s}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((conc0 / k).toFixed(1))}\\text{ s}$`,
        `$${Number((0.693 / k).toFixed(1))}\\text{ s}$`,
        `$${Number((tHalf / 2).toFixed(1))}\\text{ s}$`,
        `$${Number((k / conc0).toFixed(3))}\\text{ s}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-3',
        question: `A zero-order decomposition has initial reactant concentration $[R]_0 = ${conc0}\\text{ mol/L}$ and rate constant $k = ${k}\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$. What is its half-life $t_{1/2}$?`,
        options,
        correctIndex,
        explanation: `For a zero-order reaction, $t_{1/2} = \\frac{[R]_0}{2k} = \\frac{${conc0}}{2 \\times ${k}} = ${tHalf}\\text{ s}$.`,
        difficulty: 'Easy',
        topic: 'Zero-Order Kinetics',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-3: Arrhenius slope of ln k vs 1/T
    () => {
      const eaKJ = pick(rng, [41.57, 83.14, 166.28]);
      const eaJ = eaKJ * 1000;
      const slope = -Math.round(eaJ / 8.314);
      const ans = `$${slope}\\text{ K}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$+${Math.abs(slope)}\\text{ K}$`,
        `$${Math.round(slope / 2.303)}\\text{ K}$`,
        `$${-Math.round(eaKJ)}\\text{ K}$`,
        `$${Math.round(slope * 2)}\\text{ K}$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-3',
        question: `For an elementary reaction with activation energy $E_a = ${eaKJ}\\text{ kJ/mol}$, what is the slope of the linear plot of $\\ln k$ versus $1/T$? ($R = 8.314\\text{ J/mol}\\cdot\\text{K}$)`,
        options,
        correctIndex,
        explanation: `From Arrhenius equation $\\ln k = \\ln A - \\frac{E_a}{R}\\left(\\frac{1}{T}\\right)$, the slope is $-\\frac{E_a}{R} = -\\frac{${eaJ}}{8.314} = ${slope}\\text{ K}$.`,
        difficulty: 'Moderate',
        topic: 'Arrhenius Equation',
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // chem-4: Highest oxidation state of transition metals / Mn vs Cu
    () => {
      const cases = [
        { el: 'Manganese ($Z=25$)', maxOx: '+7', formula: '$\\text{Mn}_2\\text{O}_7$', wrong: ['+5', '+6', '+4', '+3'] },
        { el: 'Chromium ($Z=24$)', maxOx: '+6', formula: '$\\text{CrO}_3$', wrong: ['+5', '+7', '+4', '+3'] },
        { el: 'Vanadium ($Z=23$)', maxOx: '+5', formula: '$\\text{V}_2\\text{O}_5$', wrong: ['+6', '+7', '+4', '+3'] },
      ];
      const item = pick(rng, cases);
      const { options, correctIndex } = buildFourOptions(rng, item.maxOx, item.wrong);
      return {
        subject: 'chemistry',
        chapterId: 'chem-4',
        question: `Which is the highest common oxidation state exhibited by ${item.el} in its oxides or oxo-anions (such as ${item.formula})?`,
        options,
        correctIndex,
        explanation: `By involving all $4s$ and unpaired $3d$ valence electrons in bonding with electronegative oxygen, ${item.el} attains maximum oxidation state ${item.maxOx} in ${item.formula}.`,
        difficulty: 'Easy',
        topic: 'Oxidation States of 3d Metals',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-4: Colourless ions d0 / d10 check
    () => {
      const pairs = [
        { ion: '$\\text{Ti}^{4+}$ and $\\text{Zn}^{2+}$', why: '$d^0$ and $d^{10}$ configurations (no $d\\text{-}d$ transitions)' },
        { ion: '$\\text{Sc}^{3+}$ and $\\text{Cu}^{+}$', why: '$d^0$ and $d^{10}$ configurations (no $d\\text{-}d$ transitions)' },
      ];
      const p = pick(rng, pairs);
      const { options, correctIndex } = buildFourOptions(rng, p.ion, [
        '$\\text{Ti}^{3+}$ and $\\text{Cu}^{2+}$',
        '$\\text{V}^{3+}$ and $\\text{Fe}^{2+}$',
        '$\\text{Mn}^{2+}$ and $\\text{Ni}^{2+}$',
        '$\\text{Cr}^{3+}$ and $\\text{Co}^{2+}$',
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-4',
        question: `Which pair of aqueous ions is completely colourless due to absence of $d\\text{-}d$ electronic transitions?`,
        options,
        correctIndex,
        explanation: `${p.ion} possess ${p.why}, making their hydrated ions colourless.`,
        difficulty: 'Easy',
        topic: 'Coloured Ions & d-d Transitions',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-4: Lanthanoid contraction identical radii pair
    () => {
      const pairs = [
        { ans: '$\\text{Zr}$ and $\\text{Hf}$', grp: 'Group 4 ($4d$ & $5d$)' },
        { ans: '$\\text{Nb}$ and $\\text{Ta}$', grp: 'Group 5 ($4d$ & $5d$)' },
      ];
      const p = pick(rng, pairs);
      const { options, correctIndex } = buildFourOptions(rng, p.ans, [
        '$\\text{Ti}$ and $\\text{Zr}$',
        '$\\text{Fe}$ and $\\text{Co}$',
        '$\\text{La}$ and $\\text{Lu}$',
        '$\\text{Sc}$ and $\\text{Y}$',
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-4',
        question: `Due to lanthanoid contraction, which pair of ${p.grp} transition elements possesses nearly identical atomic and ionic radii?`,
        options,
        correctIndex,
        explanation: `Poor shielding by $4f$ electrons causes lanthanoid contraction, making the atomic radii of ${p.grp} post-lanthanoid elements (${p.ans}) virtually equal.`,
        difficulty: 'Easy',
        topic: 'Lanthanoid Contraction',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-4: KMnO4 / K2Cr2O7 equivalence redox factor
    () => {
      const medium = pick(rng, ['acidic', 'neutral/faintly alkaline']);
      const nf = medium === 'acidic' ? 5 : 3;
      const product = medium === 'acidic' ? '$\\text{Mn}^{2+}$' : '$\\text{MnO}_2$';
      const ans = `$M/${nf}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$M/${medium === 'acidic' ? 3 : 5}$`,
        `$M/2$`,
        `$M/1$`,
        `$M/6$`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-4',
        question: `What is the equivalent mass of $\\text{KMnO}_4$ (molar mass $M$) when it acts as an oxidising agent in ${medium} medium (forming ${product})?`,
        options,
        correctIndex,
        explanation: `In ${medium} medium, $\\text{MnO}_4^-$ ($+7$) reduces to ${product} (${medium === 'acidic' ? '$+2$' : '$+4$'}), gaining ${nf} electrons per mole; hence equivalent mass $= M/${nf}$.`,
        difficulty: 'Moderate',
        topic: 'KMnO4 Redox Properties',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-5: Crystal field splitting & unpaired electrons of complex
    () => {
      const complexes = [
        { name: '$[\\text{Fe(CN)}_6]^{4-}$', unp: 0, geom: 'Octahedral ($d^2sp^3$)', wrong: ['2', '4', '5', '1'] },
        { name: '$[\\text{FeF}_6]^{3-}$', unp: 5, geom: 'Octahedral ($sp^3d^2$)', wrong: ['1', '3', '0', '4'] },
        { name: '$[\\text{Ni(CN)}_4]^{2-}$', unp: 0, geom: 'Square planar ($dsp^2$)', wrong: ['2', '4', '1', '3'] },
        { name: '$[\\text{NiCl}_4]^{2-}$', unp: 2, geom: 'Tetrahedral ($sp^3$)', wrong: ['0', '4', '1', '3'] },
      ];
      const c = pick(rng, complexes);
      const ans = `$${c.unp}$ (${c.geom})`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${c.wrong[0]}$ (${c.geom})`,
        `$${c.wrong[1]}$ (${c.geom})`,
        `$${c.unp === 0 ? 4 : 0}$ (Square planar ($dsp^2$))`,
        `$${c.wrong[2]}$ (Tetrahedral ($sp^3$))`,
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-5',
        question: `Predict the number of unpaired electrons and hybridisation geometry of the coordination ion ${c.name}:`,
        options,
        correctIndex,
        explanation: `Using valence bond theory & spectrochemical strength, ${c.name} adopts ${c.geom} with $${c.unp}$ unpaired electron(s).`,
        difficulty: 'Moderate',
        topic: 'VBT & Crystal Field Theory',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-5: IUPAC name / Linkage vs Ionisation isomerism
    () => {
      const examples = [
        { pair: '$[\\text{Co(NH}_3)_5\\text{SO}_4]\\text{Br}$ and $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$', kind: 'Ionisation isomerism', wrong: ['Linkage isomerism', 'Hydrate isomerism', 'Coordination isomerism', 'Geometrical isomerism'] },
        { pair: '$[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ and $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$', kind: 'Linkage isomerism', wrong: ['Ionisation isomerism', 'Hydrate isomerism', 'Optical isomerism', 'Coordination isomerism'] },
        { pair: '$[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ and $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$', kind: 'Solvate (Hydrate) isomerism', wrong: ['Linkage isomerism', 'Ionisation isomerism', 'Coordination isomerism', 'Geometrical isomerism'] },
      ];
      const ex = pick(rng, examples);
      const { options, correctIndex } = buildFourOptions(rng, ex.kind, ex.wrong);
      return {
        subject: 'chemistry',
        chapterId: 'chem-5',
        question: `Which type of structural isomerism is exhibited by the pair ${ex.pair}?`,
        options,
        correctIndex,
        explanation: `This classic NCERT coordination pair illustrates ${ex.kind.toLowerCase()}.`,
        difficulty: 'Easy',
        topic: 'Isomerism in Coordination Compounds',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-6: SN1 reactivity order of alkyl halides
    () => {
      const mode = pick(rng, ['S_N1', 'S_N2']);
      const ans =
        mode === 'S_N1'
          ? 'Tertiary $> $ Secondary $> $ Primary $> $ Methyl'
          : 'Methyl $> $ Primary $> $ Secondary $> $ Tertiary';
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        mode === 'S_N1' ? 'Methyl $> $ Primary $> $ Secondary $> $ Tertiary' : 'Tertiary $> $ Secondary $> $ Primary $> $ Methyl',
        'Secondary $> $ Tertiary $> $ Primary $> $ Methyl',
        'Primary $> $ Secondary $> $ Methyl $> $ Tertiary',
        'Methyl $> $ Tertiary $> $ Secondary $> $ Primary',
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-6',
        question: `What is the correct decreasing order of reactivity of alkyl halides towards $${mode}$ nucleophilic substitution?`,
        options,
        correctIndex,
        explanation:
          mode === 'S_N1'
            ? `$S_N1$ proceeds via a carbocation intermediate whose stability follows $3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^+$.`
            : `$S_N2$ involves backside attack, so lower steric hindrance gives fastest rate: $\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ$.`,
        difficulty: 'Easy',
        topic: 'SN1 & SN2 Mechanisms',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-6: Sandmeyer / Finkelstein / Swarts / Wurtz reactions
    () => {
      const rxns = [
        { name: 'Finkelstein reaction', reag: '$\\text{NaI}$ in dry acetone (preparing alkyl iodides)', wrong: ['$\\text{AgF}$ in DMSO', 'Metallic $\\text{Na}$ in dry ether', '$\\text{CuCl/HCl}$', '$\\text{SOCl}_2$ in pyridine'] },
        { name: 'Swarts reaction', reag: '$\\text{AgF}$ or $\\text{Hg}_2\\text{F}_2$ (preparing alkyl fluorides)', wrong: ['$\\text{NaI}$ in dry acetone', 'Metallic $\\text{Na}$ in dry ether', 'Alcoholic $\\text{KOH}$', '$\\text{PCl}_5$'] },
        { name: 'Sandmeyer reaction', reag: '$\\text{Cu}_2\\text{Cl}_2/\\text{HCl}$ on benzene diazonium chloride', wrong: ['$\\text{NaI}$ in dry acetone', '$\\text{AgF}$ heating', 'Zn dust distillation', 'Aqueous $\\text{NaOH}$ at 623 K'] },
      ];
      const r = pick(rng, rxns);
      const { options, correctIndex } = buildFourOptions(rng, r.reag, r.wrong);
      return {
        subject: 'chemistry',
        chapterId: 'chem-6',
        question: `Which reagent/transformation specifically defines the **${r.name}** in NCERT organic chemistry?`,
        options,
        correctIndex,
        explanation: `The ${r.name} specifically employs ${r.reag}.`,
        difficulty: 'Easy',
        topic: 'Named Halide Syntheses',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-7: Acidic strength order of alcohols & substituted phenols
    () => {
      const cases = [
        { q: 'Which compound among the following has the **lowest** $pK_a$ (strongest acidity)?', ans: '$p$-Nitrophenol', wrong: ['Phenol', '$p$-Cresol ($p$-methylphenol)', 'Ethanol', '$p$-Methoxyphenol'], why: 'The strongly electron-withdrawing $-\\text{NO}_2$ group stabilizes the phenoxide ion by resonance and inductive effect.' },
        { q: 'Which alcohol reacts **fastest** with Lucas reagent (conc. $\\text{HCl} + \\text{anhydrous ZnCl}_2$) at room temperature?', ans: '$2$-Methylpropan-$2$-ol ($3^\\circ$)', wrong: ['Butan-$1$-ol ($1^\\circ$)', 'Butan-$2$-ol ($2^\\circ$)', 'Propan-$1$-ol ($1^\\circ$)', 'Methanol'], why: 'Tertiary alcohols form stable $3^\\circ$ carbocations instantly, giving immediate turbidity with Lucas reagent.' },
      ];
      const c = pick(rng, cases);
      const { options, correctIndex } = buildFourOptions(rng, c.ans, c.wrong);
      return {
        subject: 'chemistry',
        chapterId: 'chem-7',
        question: c.q,
        options,
        correctIndex,
        explanation: c.why,
        difficulty: 'Easy',
        topic: 'Acidity & Lucas Test',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-7: Williamson ether synthesis & Reimer-Tiemann / Kolbe
    () => {
      const rxns = [
        { name: 'Reimer-Tiemann reaction', out: 'Salicylaldehyde ($2$-hydroxybenzaldehyde)', reag: '$\\text{CHCl}_3 + \\text{aq. NaOH}$ on phenol' },
        { name: "Kolbe's reaction", out: 'Salicylic acid ($2$-hydroxybenzoic acid)', reag: '$\\text{NaOH}$, then $\\text{CO}_2 / \\text{H}^+$ on phenol' },
      ];
      const item = pick(rng, rxns);
      const { options, correctIndex } = buildFourOptions(rng, item.out, [
        item.out.includes('aldehyde') ? 'Salicylic acid ($2$-hydroxybenzoic acid)' : 'Salicylaldehyde ($2$-hydroxybenzaldehyde)',
        'Picric acid ($2,4,6$-trinitrophenol)',
        'Benzoquinone',
        'Anisole',
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-7',
        question: `Heating phenol with ${item.reag} (the ${item.name}) yields which major product?`,
        options,
        correctIndex,
        explanation: `The ${item.name} converts phenol into ${item.out}.`,
        difficulty: 'Easy',
        topic: 'Reactions of Phenol',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-8: Aldol vs Cannizzaro reaction check
    () => {
      const canns = [
        { name: 'Methanal ($\\text{HCHO}$) and Benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$)', kind: 'Cannizzaro reaction (no $\\alpha$-hydrogen)' },
        { name: 'Ethanal ($\\text{CH}_3\\text{CHO}$) and Propanone', kind: 'Aldol condensation ($\\alpha$-hydrogen present)' },
      ];
      const c = pick(rng, canns);
      const isCann = c.kind.includes('Cannizzaro');
      const { options, correctIndex } = buildFourOptions(rng, c.name, [
        isCann ? 'Ethanal ($\\text{CH}_3\\text{CHO}$) and Propanal' : 'Methanal ($\\text{HCHO}$) and Benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$)',
        'Propanone and Butan-$2$-one',
        '2-Methylpropanal and Acetophenone',
        'Phenylacetaldehyde and Ethanal',
      ]);
      return {
        subject: 'chemistry',
        chapterId: 'chem-8',
        question: `Which pair of carbonyl compounds undergoes **${isCann ? 'Cannizzaro disproportionation with conc. alkali' : 'Aldol condensation with dilute NaOH'}**?`,
        options,
        correctIndex,
        explanation: `${c.name} show ${c.kind}.`,
        difficulty: 'Easy',
        topic: 'Aldol & Cannizzaro Reactions',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-8: Iodoform / Tollens / Rosenmund / Clemmensen reduction
    () => {
      const items = [
        { q: 'Which reagent specifically reduces an acyl chloride ($\\text{RCOCl}$) into an aldehyde ($\\text{RCHO}$) in Rosenmund reduction?', ans: '$\\text{H}_2 / \\text{Pd-BaSO}_4$', wrong: ['$\\text{LiAlH}_4$', '$\\text{Zn-Hg/conc. HCl}$', '$\\text{NH}_2\\text{NH}_2/\\text{KOH}$', '$\\text{NaBH}_4$'] },
        { q: 'Which test distinguishes Methanoic acid ($\\text{HCOOH}$) from Ethanoic acid ($\\text{CH}_3\\text{COOH}$)?', ans: "Tollens' reagent (silver mirror positive only for HCOOH)", wrong: ['$\\text{NaHCO}_3$ effervescence test', 'Blue litmus test', 'Esterification with ethanol', 'Neutral $\\text{FeCl}_3$ test'] },
        { q: 'Which reagent converts a ketone $>\\text{C}=\\text{O}$ directly into $-\\text{CH}_2-$ via Wolff-Kishner reduction?', ans: '$\\text{NH}_2\\text{NH}_2$ followed by $\\text{KOH}$ / ethylene glycol heat', wrong: ['$\\text{Zn-Hg} + \\text{conc. HCl}$', '$\\text{Pd-BaSO}_4 / \\text{H}_2$', '$\\text{DIBAL-H}$ at $-78^\\circ\\text{C}$', '$\\text{CrO}_2\\text{Cl}_2$'] },
      ];
      const it = pick(rng, items);
      const { options, correctIndex } = buildFourOptions(rng, it.ans, it.wrong);
      return {
        subject: 'chemistry',
        chapterId: 'chem-8',
        question: it.q,
        options,
        correctIndex,
        explanation: `NCERT carbonyl reactions identify ${it.ans} as the exact discriminating reagent/test.`,
        difficulty: 'Moderate',
        topic: 'Aldehyde & Ketone Named Reactions',
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // chem-9: Carbylamine & Hinsberg test + Basicity of amines in aqueous medium
    () => {
      const qs = [
        { q: 'Which amine responds positively to the **Carbylamine (isocyanide) test** with $\\text{CHCl}_3$ and alcoholic $\\text{KOH}$?', ans: 'Only primary ($1^\\circ$) aliphatic & aromatic amines', wrong: ['Only secondary ($2^\\circ$) amines', 'Tertiary ($3^\\circ$) amines', 'Only aromatic $2^\\circ$ amines', 'All $1^\\circ, 2^\\circ, 3^\\circ$ amines'] },
        { q: 'In aqueous solution, what is the correct decreasing order of basic strength for methyl-substituted amines?', ans: '$(\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$', wrong: ['$\\text{NH}_3 > (\\text{CH}_3)_3\\text{N} > (\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2$', '$(\\text{CH}_3)_3\\text{N} > (\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > \\text{NH}_3$', '$\\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_2\\text{NH} > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$', '$(\\text{CH}_3)_2\\text{NH} > (\\text{CH}_3)_3\\text{N} > \\text{CH}_3\\text{NH}_2 > \\text{NH}_3$'] },
        { q: 'In Hinsberg test (benzene sulphonyl chloride, $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$), which amine forms a precipitate **insoluble** in aqueous $\\text{KOH}$?', ans: 'Secondary ($2^\\circ$) amine', wrong: ['Primary ($1^\\circ$) amine', 'Tertiary ($3^\\circ$) amine', 'Quaternary ammonium salt', 'Ammonia'] },
      ];
      const item = pick(rng, qs);
      const { options, correctIndex } = buildFourOptions(rng, item.ans, item.wrong);
      return {
        subject: 'chemistry',
        chapterId: 'chem-9',
        question: item.q,
        options,
        correctIndex,
        explanation: `According to NCERT Class 12 Amines, ${item.ans} is the established experimental result.`,
        difficulty: 'Easy',
        topic: 'Basicity & Distinction Tests of Amines',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-9: Gabriel phthalimide synthesis limitation
    () => {
      const { options, correctIndex } = buildFourOptions(
        rng,
        'Aniline (aromatic $1^\\circ$ amine)',
        ['Methanamine', 'Ethanamine', 'Benzylamine ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_2$)', 'Propan-1-amine']
      );
      return {
        subject: 'chemistry',
        chapterId: 'chem-9',
        question: 'Which primary amine **CANNOT** be prepared by Gabriel phthalimide synthesis?',
        options,
        correctIndex,
        explanation: 'Aryl halides (such as chlorobenzene) do not undergo nucleophilic substitution easily with potassium phthalimide due to partial double-bond character of the C-X bond, so aromatic primary amines like aniline cannot be prepared this way.',
        difficulty: 'Easy',
        topic: 'Gabriel Phthalimide Synthesis',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // chem-10: Biomolecules - Vitamins, DNA bases, Non-reducing sugar, Zwitterion
    () => {
      const bio = [
        { q: 'Which vitamin deficiency is primarily associated with pernicious anaemia?', ans: 'Vitamin $B_{12}$ (Cyanocobalamin)', wrong: ['Vitamin $C$ (Ascorbic acid)', 'Vitamin $A$ (Retinol)', 'Vitamin $K$', 'Vitamin $D$'] },
        { q: 'Which disaccharide is a **non-reducing sugar** (does not reduce Tollens or Fehling reagent)?', ans: 'Sucrose', wrong: ['Maltose', 'Lactose', 'Glucose', 'Fructose'] },
        { q: 'Which nitrogenous pyrimidine base is present exclusively in **RNA** and replaced by Thymine in DNA?', ans: 'Uracil', wrong: ['Cytosine', 'Adenine', 'Guanine', 'Thymine'] },
        { q: 'On hydrolysis of sucrose, an equimolar mixture of which two monosaccharides is formed?', ans: '$\\alpha$-D-$(+)$-Glucose and $\\beta$-D-$(-)$-Fructose', wrong: ['Two molecules of $\\alpha$-D-Glucose', '$\\beta$-D-Galactose and $\\beta$-D-Glucose', 'Two molecules of $\\beta$-D-Fructose', '$\\alpha$-D-Glucose and D-Ribose'] },
        { q: 'Which amino acid is **optically inactive** (has no chiral carbon atom)?', ans: 'Glycine', wrong: ['Alanine', 'Valine', 'Leucine', 'Lysine'] },
      ];
      const b = pick(rng, bio);
      const { options, correctIndex } = buildFourOptions(rng, b.ans, b.wrong);
      return {
        subject: 'chemistry',
        chapterId: 'chem-10',
        question: b.q,
        options,
        correctIndex,
        explanation: `NCERT Biomolecules highlights that ${b.ans} is the exact answer.`,
        difficulty: 'Easy',
        topic: 'Carbohydrates, Amino Acids & Nucleic Acids',
        source: 'GUJCET PYQ Pattern',
      };
    },
  ];

  const mathExtra = [
    // math-1: Number of symmetric / total relations on set A of n elements
    () => {
      const n = pick(rng, [2, 3, 4]);
      const kind = pick(rng, ['symmetric', 'reflexive']);
      const exp = kind === 'symmetric' ? (n * (n + 1)) / 2 : n * n - n;
      const ans = `$2^{${exp}}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$2^{${n * n}}$`,
        `$2^{${kind === 'symmetric' ? n * n - n : (n * (n + 1)) / 2}}$`,
        `$2^{${n}}$`,
        `$${exp}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-1',
        question: `Let set $A$ contain $n(A) = ${n}$ distinct elements. How many **${kind}** relations can be defined on $A$?`,
        options,
        correctIndex,
        explanation:
          kind === 'symmetric'
            ? `Choosing diagonal pairs ($n$) and upper-triangular pairs ($n(n-1)/2$) gives $\\frac{n(n+1)}{2} = ${exp}$ independent binary choices, so $2^{${exp}}$ symmetric relations.`
            : `All $n$ diagonal pairs $(a,a)$ are mandatory; the remaining $n^2 - n = ${exp}$ off-diagonal pairs are free, yielding $2^{${exp}}$ reflexive relations.`,
        difficulty: 'Moderate',
        topic: 'Types of Relations',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-1: Count of one-one / onto functions
    () => {
      const n = pick(rng, [4, 5, 6]);
      const fact = n === 4 ? 24 : n === 5 ? 120 : 720;
      const ans = `$${fact}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Math.pow(n, n)}$`,
        `$${n * n}$`,
        `$${fact / 2}$`,
        `$${fact - n}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-1',
        question: `If set $A$ has $${n}$ elements, find the total number of **bijective (one-one and onto)** functions from $A$ to $A$.`,
        options,
        correctIndex,
        explanation: `The number of bijections on a finite set of size $n$ equals $n! = ${n}! = ${fact}$.`,
        difficulty: 'Easy',
        topic: 'One-One & Onto Functions',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-2: tan^-1(a) + tan^-1(b) = tan^-1((a+b)/(1-ab))
    () => {
      // choose (1/2, 1/3 -> pi/4) or (1/5, 1/7 -> ...) -> classic GUJCET pairs: (2, 3) wait ab>1; (1/2, 1/3) -> pi/4; (1/3, 1/5) -> 4/7; (1/4, 1/5) -> 9/19
      const pairs = [
        { a: '\\frac{1}{2}', b: '\\frac{1}{3}', ans: '$\\frac{\\pi}{4}$', w: ['$\\frac{\\pi}{3}$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{2}$', '$0$'] },
        { a: '\\frac{1}{3}', b: '\\frac{1}{5}', ans: '$\\tan^{-1}\\left(\\frac{4}{7}\\right)$', w: ['$\\tan^{-1}\\left(\\frac{8}{15}\\right)$', '$\\tan^{-1}\\left(\\frac{2}{7}\\right)$', '$\\frac{\\pi}{4}$', '$\\tan^{-1}\\left(\\frac{7}{4}\\right)$'] },
        { a: '\\frac{1}{4}', b: '\\frac{1}{5}', ans: '$\\tan^{-1}\\left(\\frac{9}{19}\\right)$', w: ['$\\tan^{-1}\\left(\\frac{9}{20}\\right)$', '$\\tan^{-1}\\left(\\frac{1}{9}\\right)$', '$\\frac{\\pi}{4}$', '$\\tan^{-1}\\left(\\frac{19}{9}\\right)$'] },
      ];
      const p = pick(rng, pairs);
      const { options, correctIndex } = buildFourOptions(rng, p.ans, p.w);
      return {
        subject: 'mathematics',
        chapterId: 'math-2',
        question: `Evaluate the exact value of $\\tan^{-1}\\left(${p.a}\\right) + \\tan^{-1}\\left(${p.b}\\right)$:`,
        options,
        correctIndex,
        explanation: `Since $xy < 1$, use $\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)$, yielding ${p.ans}.`,
        difficulty: 'Easy',
        topic: 'Inverse Trigonometric Identities',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-3: Skew-symmetric matrix diagonal & trace = 0 + k value
    () => {
      const a = pick(rng, [3, 5, 7, 9]);
      const b = pick(rng, [-4, -6, 2, 8]);
      const ans = `$x = 0,\\ y = ${-a}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$x = 0,\\ y = ${a}$`,
        `$x = ${a},\\ y = ${-a}$`,
        `$x = ${b},\\ y = ${a}$`,
        `$x = 1,\\ y = 0$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-3',
        question: `If the matrix $A = \\begin{bmatrix} x & ${a} & ${b} \\\\ y & 0 & -2 \\\\ ${-b} & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.`,
        options,
        correctIndex,
        explanation: `For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -${a}$.`,
        difficulty: 'Easy',
        topic: 'Symmetric & Skew-Symmetric Matrices',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-4: Area of triangle using determinants & collinearity parameter
    () => {
      const k = pick(rng, [2, 3, 4, 5]);
      // (1, 1), (3, 1+2m), (k, ?) -> simplest: points (0,0), (k, 0), (2, h) => area = 0.5*k*h
      const h = pick(rng, [4, 6, 8]);
      const area = (k * h) / 2;
      const ans = `$${area}\\text{ sq. units}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${k * h}\\text{ sq. units}$`,
        `$${area + 2}\\text{ sq. units}$`,
        `$${Math.max(1, area - 1)}\\text{ sq. units}$`,
        `$${k + h}\\text{ sq. units}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-4',
        question: `Using determinants, find the area of the triangle whose vertices are $(0, 0)$, $(${k}, 0)$, and $(2, ${h})$.`,
        options,
        correctIndex,
        explanation: `$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} 0 & 0 & 1 \\\\ ${k} & 0 & 1 \\\\ 2 & ${h} & 1 \\end{vmatrix}\\right| = \\frac{1}{2} |${k} \\cdot ${h}| = ${area}\\text{ sq. units}$.`,
        difficulty: 'Easy',
        topic: 'Area of Triangle via Determinants',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-4: |k A| = k^n |A|
    () => {
      const n = pick(rng, [3, 4]);
      const k = pick(rng, [2, 3]);
      const detA = pick(rng, [2, 3, 5, -4]);
      const val = Math.pow(k, n) * detA;
      const ans = `$${val}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${k * detA}$`,
        `$${k * k * detA}$`,
        `$${-val}$`,
        `$${Math.pow(k, n - 1) * detA}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-4',
        question: `If $A$ is a square matrix of order $${n}$ with $|A| = ${detA}$, then the determinant $|${k}A|$ is equal to:`,
        options,
        correctIndex,
        explanation: `For an $n \\times n$ matrix, $|kA| = k^n |A| = (${k})^{${n}}(${detA}) = ${val}$.`,
        difficulty: 'Easy',
        topic: 'Determinant Properties',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-5: Logarithmic differentiation y = x^(a x) or y = a^(x^2) derivative at x = 1
    () => {
      const p = pick(rng, [2, 3, 4, 5]);
      // y = x^(p x) => dy/dx = x^(px) * p (1 + ln x); at x=1 => p
      const ans = `$${p}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$0$`,
        `$1$`,
        `$${p * p}$`,
        `$e^{${p}}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-5',
        question: `If $y = x^{${p}x}$ ($x > 0$), what is the value of $\\frac{dy}{dx}$ at $x = 1$?`,
        options,
        correctIndex,
        explanation: `Taking $\\ln y = ${p}x\\ln x$ and differentiating: $\\frac{1}{y}\\frac{dy}{dx} = ${p}(1 + \\ln x)$. At $x = 1$, $y = 1$ and $\\ln 1 = 0$, giving $\\frac{dy}{dx} = ${p}$.`,
        difficulty: 'Moderate',
        topic: 'Logarithmic Differentiation',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-5: Parametric derivative dy/dt / dx/dt at t = 1 or pi/4
    () => {
      const a = pick(rng, [2, 3, 4]);
      const b = pick(rng, [3, 5, 7]);
      // x = a t^2, y = b t^3 => dy/dx = (3 b t^2)/(2 a t) = (3b/(2a)) t; at t=2 => 3b/a
      const tVal = 2;
      const ans = `$${fmtFrac(3 * b * tVal, 2 * a)}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${fmtFrac(2 * a, 3 * b * tVal)}$`,
        `$${fmtFrac(b, a)}$`,
        `$${fmtFrac(3 * b, a)}$`,
        `$${fmtFrac(b * tVal, a)}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-5',
        question: `For the parametric curve $x = ${a}t^2$, $y = ${b}t^3$, find $\\frac{dy}{dx}$ at $t = ${tVal}$:`,
        options,
        correctIndex,
        explanation: `$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{${3 * b}t^2}{${2 * a}t} = \\frac{${3 * b}t}{${2 * a}}$. Substituting $t = ${tVal}$ gives ${ans}.`,
        difficulty: 'Easy',
        topic: 'Parametric Differentiation',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-5: Second order derivative d^2y/dx^2 of e^(kx) or sin(kx)
    () => {
      const k = pick(rng, [2, 3, 4, 5]);
      const ans = `$${-k * k}y$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${k * k}y$`,
        `$${-k}y$`,
        `$${k}\\cos(${k}x)$`,
        `$0$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-5',
        question: `If $y = A\\sin(${k}x) + B\\cos(${k}x)$, then $\\frac{d^2y}{dx^2}$ is identically equal to:`,
        options,
        correctIndex,
        explanation: `Differentiating twice yields $\\frac{d^2y}{dx^2} = -${k * k}(A\\sin(${k}x) + B\\cos(${k}x)) = -${k * k}y$.`,
        difficulty: 'Easy',
        topic: 'Second Order Derivatives',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-6: Strictly increasing interval of quadratic/cubic
    () => {
      const r1 = pick(rng, [1, 2, 3]);
      const r2 = r1 + pick(rng, [2, 4]);
      // f'(x) = 3(x - r1)(x - r2) = 3x^2 - 3(r1+r2)x + 3 r1 r2 => f(x) = x^3 - (3/2)(r1+r2)x^2 + 3 r1 r2 x
      // Wait: keep integer coeffs by choosing r1+r2 even (already r2 = r1 + even!)
      const bHalf = (3 * (r1 + r2)) / 2;
      const cCoeff = 3 * r1 * r2;
      const ans = `$(-\\infty, ${r1}) \\cup (${r2}, \\infty)$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$(${r1}, ${r2})$`,
        `$(${r1}, \\infty)$`,
        `$(-\\infty, ${r2})$`,
        `$[${-r2}, ${-r1}]$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-6',
        question: `Find the open intervals in which $f(x) = x^3 - ${bHalf}x^2 + ${cCoeff}x + 5$ is strictly increasing:`,
        options,
        correctIndex,
        explanation: `$f'(x) = 3x^2 - ${2 * bHalf}x + ${cCoeff} = 3(x - ${r1})(x - ${r2}) > 0$ for $x \\in (-\\infty, ${r1}) \\cup (${r2}, \\infty)$.`,
        difficulty: 'Moderate',
        topic: 'Increasing & Decreasing Functions',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-6: Maximum / Minimum value of sin x + cos x or quadratic
    () => {
      const a = pick(rng, [3, 6, 8, 5]);
      const b = pick(rng, [4, 8, 15, 12]);
      const c = pick(rng, [2, 5, 7]);
      const r = Math.round(Math.sqrt(a * a + b * b));
      const isExact = r * r === a * a + b * b;
      const ampStr = isExact ? `${r}` : `\\sqrt{${a * a + b * b}}`;
      const ans = isExact ? `$${r + c}$` : `$${ampStr} + ${c}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${a + b + c}$`,
        isExact ? `$${r - c}$` : `$${ampStr} - ${c}$`,
        `$${Math.max(a, b) + c}$`,
        isExact ? `$${r}$` : `$${ampStr}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-6',
        question: `What is the absolute maximum value of $f(x) = ${a}\\sin x + ${b}\\cos x + ${c}$ for real $x$?`,
        options,
        correctIndex,
        explanation: `The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = ${ampStr}$, so $f_{\\max} = ${ampStr} + ${c}$.`,
        difficulty: 'Easy',
        topic: 'Maxima & Minima',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-7: Standard integral int e^x (f(x) + f'(x)) dx
    () => {
      const kind = pick(rng, [
        { expr: '\\sin x + \\cos x', ans: '$e^x \\sin x + C$', wrong: ['$e^x \\cos x + C$', '$-e^x \\sin x + C$', '$e^x(\\sin x - \\cos x) + C$', '$\\sin x + C$'] },
        { expr: '\\frac{1}{x} - \\frac{1}{x^2}', ans: '$\\frac{e^x}{x} + C$', wrong: ['$-\\frac{e^x}{x} + C$', '$\\frac{e^x}{x^2} + C$', '$e^x \\ln x + C$', '$e^x(x - 1) + C$'] },
        { expr: '\\tan x + \\sec^2 x', ans: '$e^x \\tan x + C$', wrong: ['$e^x \\sec^2 x + C$', '$e^x \\sec x + C$', '$-e^x \\tan x + C$', '$\\sec x \\tan x + C$'] },
      ]);
      const { options, correctIndex } = buildFourOptions(rng, kind.ans, kind.wrong);
      return {
        subject: 'mathematics',
        chapterId: 'math-7',
        question: `Evaluate the indefinite integral $\\int e^x\\left(${kind.expr}\\right)dx$:`,
        options,
        correctIndex,
        explanation: `Using $\\int e^x[f(x) + f'(x)]dx = e^x f(x) + C$ directly gives ${kind.ans}.`,
        difficulty: 'Easy',
        topic: 'Integration by Parts Pattern',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-7: King's property integral int_0^(pi/2) sin^n x / (sin^n x + cos^n x) dx
    () => {
      const nPow = pick(rng, [3, 5, 7, 10, 2027]);
      const ans = `$\\frac{\\pi}{4}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$\\frac{\\pi}{2}$`,
        `$\\pi$`,
        `$0$`,
        `$\\frac{\\pi}{${nPow}}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-7',
        question: `Evaluate the definite integral $I = \\int_0^{\\pi/2} \\frac{\\sin^{${nPow}} x}{\\sin^{${nPow}} x + \\cos^{${nPow}} x}\\,dx$:`,
        options,
        correctIndex,
        explanation: `Applying $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$ gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$ (independent of the exponent ${nPow}).`,
        difficulty: 'Easy',
        topic: 'Definite Integral Properties',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-8: Area bounded by parabola y^2 = 4ax and latus rectum x = a
    () => {
      const a = pick(rng, [1, 2, 3, 4]);
      const num = 8 * a * a;
      const ans = `$${fmtFrac(num, 3)}\\text{ sq. units}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${fmtFrac(4 * a * a, 3)}\\text{ sq. units}$`,
        `$${2 * a * a}\\text{ sq. units}$`,
        `$${fmtFrac(16 * a * a, 3)}\\text{ sq. units}$`,
        `$${4 * a * a}\\text{ sq. units}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-8',
        question: `Find the area enclosed between the parabola $y^2 = ${4 * a}x$ and its latus rectum $x = ${a}$:`,
        options,
        correctIndex,
        explanation: `Area $= 2\\int_0^{${a}} \\sqrt{${4 * a}x}\\,dx = \\frac{8}{3}a^2 = ${fmtFrac(num, 3)}\\text{ sq. units}$.`,
        difficulty: 'Moderate',
        topic: 'Area Bounded by Parabola',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-8: Area under |x| or circle x^2 + y^2 = r^2 in first quadrant
    () => {
      const r = pick(rng, [2, 4, 6, 8]);
      const rSq = r * r;
      const ans = `$${fmtFrac(rSq, 4)}\\pi\\text{ sq. units}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${rSq}\\pi\\text{ sq. units}$`,
        `$${fmtFrac(rSq, 2)}\\pi\\text{ sq. units}$`,
        `$${r}\\pi\\text{ sq. units}$`,
        `$2\\pi\\text{ sq. units}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-8',
        question: `Using integration, find the area of the region bounded by the circle $x^2 + y^2 = ${rSq}$ strictly in the **first quadrant**:`,
        options,
        correctIndex,
        explanation: `Total area of circle is $\\pi r^2 = ${rSq}\\pi$; the first-quadrant area is one-fourth of the circle: ${ans}.`,
        difficulty: 'Easy',
        topic: 'Area Under Circle',
        source: 'Self-Made GUJCET 2027 Expected',
      };
    },
    // math-9: Integrating factor of linear DE dy/dx + P(x) y = Q(x)
    () => {
      const kind = pick(rng, [
        { p: '\\frac{2}{x}', ans: '$x^2$', wrong: ['$2\\ln x$', '$\\frac{1}{x^2}$', '$e^{2x}$', '$2x$'] },
        { p: '\\tan x', ans: '$\\sec x$', wrong: ['$\\cos x$', '$\\sin x$', '$\\ln|\\sec x|$', '$e^{\\tan x}$'] },
        { p: '\\cot x', ans: '$\\sin x$', wrong: ['$\\cos x$', '$\\csc x$', '$\\ln|\\sin x|$', '$\\sec x$'] },
      ]);
      const { options, correctIndex } = buildFourOptions(rng, kind.ans, kind.wrong);
      return {
        subject: 'mathematics',
        chapterId: 'math-9',
        question: `What is the Integrating Factor (I.F.) of the first-order linear differential equation $\\frac{dy}{dx} + \\left(${kind.p}\\right)y = x^3$?`,
        options,
        correctIndex,
        explanation: `I.F. $= e^{\\int P(x)dx} = e^{\\int ${kind.p}\\,dx} = ${kind.ans.replace(/\$/g, '')}$.`,
        difficulty: 'Easy',
        topic: 'Linear Differential Equations',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-10: Angle / perpendicularity lambda between two vectors + |a x b|
    () => {
      const k = pick(rng, [1, 2, 3, 4]);
      const lam = 2 * k + 3; // dot: (2)(k) + (-1)(-3) + (1)(-lam) = 0 => lam = 2k + 3
      const ans = `$${lam}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${-lam}$`,
        `$${2 * k - 3}$`,
        `$${k + 3}$`,
        `$${lam + 2}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-10',
        question: `If vectors $\\vec{a} = 2\\hat{i} - \\hat{j} + \\hat{k}$ and $\\vec{b} = ${k}\\hat{i} - 3\\hat{j} - \\lambda\\hat{k}$ are mutually perpendicular, find $\\lambda$:`,
        options,
        correctIndex,
        explanation: `Perpendicular vectors satisfy $\\vec{a}\\cdot\\vec{b} = 0 \\implies 2(${k}) + (-1)(-3) + 1(-\\lambda) = 0 \\implies \\lambda = ${lam}$.`,
        difficulty: 'Easy',
        topic: 'Dot Product & Orthogonality',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-10: Area of parallelogram with adjacent sides |a x b|
    () => {
      const p = pick(rng, [2, 3, 4]);
      // a = i + 2j, b = p j + k => a x b = (2, -1, p) => mag = sqrt(4 + 1 + p^2)
      const rad = 5 + p * p;
      const ans = `$\\sqrt{${rad}}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$\\frac{1}{2}\\sqrt{${rad}}$`,
        `$${rad}$`,
        `$\\sqrt{${rad + 4}}$`,
        `$${2 * p}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-10',
        question: `Find the area of a parallelogram whose adjacent sides are represented by $\\vec{a} = \\hat{i} + 2\\hat{j}$ and $\\vec{b} = ${p}\\hat{j} + \\hat{k}$.`,
        options,
        correctIndex,
        explanation: `$\\vec{a} \\times \\vec{b} = 2\\hat{i} - \\hat{j} + ${p}\\hat{k}$, whose magnitude is $\\sqrt{2^2 + (-1)^2 + ${p}^2} = \\sqrt{${rad}}$.`,
        difficulty: 'Moderate',
        topic: 'Cross Product & Area',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-11: Angle between two 3D lines + shortest distance/parallel check
    () => {
      const m = pick(rng, [2, 4, 6]);
      // line 1: DR (1, 2, m), line 2: DR (-4, -1, ?) => -4 - 2 + m*x = 0 -> choose m=2 => 6/2=3
      const xAns = Math.round((4 + 2) / m) || 1;
      const val = (4 + 2) / m;
      const lineAns = `$${val}$`;
      const { options, correctIndex } = buildFourOptions(rng, lineAns, [
        `$${-val}$`,
        `$${val + 2}$`,
        `$${m}$`,
        `$${xAns * 3}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-11',
        question: `Two lines in 3D space $\\frac{x-1}{1} = \\frac{y-2}{2} = \\frac{z-3}{${m}}$ and $\\frac{x}{-4} = \\frac{y+1}{-1} = \\frac{z-5}{k}$ are perpendicular to each other. Find $k$:`,
        options,
        correctIndex,
        explanation: `Condition for perpendicular lines: $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0 \\implies 1(-4) + 2(-1) + ${m}k = 0 \\implies k = ${val}$.`,
        difficulty: 'Easy',
        topic: '3D Lines & Direction Ratios',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-12: Unbounded feasible region optimal test condition
    () => {
      const c1 = pick(rng, [3, 4, 5]);
      const c2 = pick(rng, [2, 3, 7]);
      const mVal = pick(rng, [18, 24, 30]);
      const ans = `Has no common points with the feasible region`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        'Passes through the origin $(0,0)$',
        'Intersects the feasible region at two corner points',
        'Is strictly parallel to the x-axis',
        'Contains all boundary vertices of the feasible region',
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-12',
        question: `Suppose a linear objective function $Z = ${c1}x + ${c2}y$ attains its minimum value $M = ${mVal}$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?`,
        options,
        correctIndex,
        explanation: `For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $${c1}x + ${c2}y < ${mVal}$ shares no point in common with the feasible region.`,
        difficulty: 'Moderate',
        topic: 'Unbounded LPP Verification',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-13: Conditional probability & Bayes theorem
    () => {
      const pA = pick(rng, [0.4, 0.5, 0.6]);
      const pB = pick(rng, [0.3, 0.4, 0.5]);
      const pAintB = pick(rng, [0.1, 0.2]);
      const pAGivenB = Number((pAintB / pB).toFixed(2));
      const ans = `$${pAGivenB}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${Number((pAintB / pA).toFixed(2))}$`,
        `$${Number((pA * pB).toFixed(2))}$`,
        `$${pAintB}$`,
        `$${Number(((pA + pB - pAintB) / pB).toFixed(2))}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-13',
        question: `For two events $A$ and $B$, $P(A) = ${pA}$, $P(B) = ${pB}$, and $P(A \\cap B) = ${pAintB}$. Compute the conditional probability $P(A|B)$:`,
        options,
        correctIndex,
        explanation: `$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{${pAintB}}{${pB}} = ${pAGivenB}$.`,
        difficulty: 'Easy',
        topic: 'Conditional Probability',
        source: 'GUJCET PYQ Pattern',
      };
    },
    // math-13: Bayes' theorem Urn selection
    () => {
      // Bag I: r1 red, b1 black; Bag II: r2 red, b2 black. Prob(Bag I | Red)
      const r1 = pick(rng, [3, 4]);
      const b1 = pick(rng, [5, 4]); // total 8
      const r2 = pick(rng, [5, 6]);
      const b2 = pick(rng, [3, 2]); // total 8! Equal total makes super clean fraction r1 / (r1 + r2)
      const tot1 = r1 + b1;
      const tot2 = r2 + b2;
      const p1 = r1 / tot1;
      const p2 = r2 / tot2;
      // Since tot1 === tot2 (=8), P(Bag I | Red) = r1 / (r1 + r2)
      const fracAns = fmtFrac(r1, r1 + r2);
      const ans = `$${fracAns}$`;
      const { options, correctIndex } = buildFourOptions(rng, ans, [
        `$${fmtFrac(r2, r1 + r2)}$`,
        `$${fmtFrac(r1, tot1)}$`,
        `$${fmtFrac(b1, b1 + b2)}$`,
        `$${fmtFrac(r1 + r2, tot1 + tot2)}$`,
      ]);
      return {
        subject: 'mathematics',
        chapterId: 'math-13',
        question: `Bag I contains $${r1}$ red and $${b1}$ black balls while Bag II contains $${r2}$ red and $${b2}$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:`,
        options,
        correctIndex,
        explanation: `By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($${tot1}$), $P(\\text{Bag I}|\\text{Red}) = \\frac{${Number(p1.toFixed(3))}}{${Number(p1.toFixed(3))} + ${Number(p2.toFixed(3))}} = ${fracAns}$.`,
        difficulty: 'Moderate',
        topic: "Bayes' Theorem",
        source: 'GUJCET PYQ Pattern',
      };
    },
  ];

  return {
    physicsExtra,
    chemistryExtra,
    mathExtra,
  };
}
