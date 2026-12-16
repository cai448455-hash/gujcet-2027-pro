import { Question } from '../../types/exam';

export const MATHS_EXT_PART2B: Question[] = [
  // ==========================================
  // Chapter 8: Application of Integrals (math-8)
  // ==========================================
  {
    id: "MATH-08-16",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the line $y = 3x + 2$, the $x$-axis, and the ordinates $x = 1$ and $x = 4$ is (in sq. units):",
    options: ["$\\frac{55}{2}$", "$28$", "$\\frac{57}{2}$", "$29$"],
    correctIndex: 2,
    explanation: "Since $y = 3x + 2 > 0$ on $[1, 4]$, Area $= \\int_1^4 (3x + 2)\\,dx = \\left[\\frac{3x^2}{2} + 2x\\right]_1^4 = (24 + 8) - \\left(\\frac{3}{2} + 2\\right) = 32 - \\frac{7}{2} = \\frac{57}{2}$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-17",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $y = \\sqrt{x}$, the $x$-axis, and the lines $x = 0$ and $x = 9$ is (in sq. units):",
    options: ["$18$", "$27$", "$9$", "$12$"],
    correctIndex: 0,
    explanation: "Required area $= \\int_0^9 \\sqrt{x}\\,dx = \\left[\\frac{2}{3}x^{3/2}\\right]_0^9 = \\frac{2}{3}(27) = 18$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-18",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region in the first quadrant bounded by the circle $x^2 + y^2 = 25$ and the coordinate axes is (in sq. units):",
    options: ["$25\\pi$", "$\\frac{25\\pi}{4}$", "$\\frac{25\\pi}{2}$", "$5\\pi$"],
    correctIndex: 1,
    explanation: "The circle $x^2 + y^2 = 5^2$ has total area $25\\pi$. In the first quadrant, Area $= \\int_0^5 \\sqrt{25 - x^2}\\,dx = \\frac{25\\pi}{4}$ sq. units.",
    difficulty: "Easy",
    topic: "Ellipse & Circle Area",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-19",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area enclosed by the ellipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ is (in sq. units):",
    options: ["$10\\pi$", "$40\\pi$", "$25\\pi$", "$20\\pi$"],
    correctIndex: 3,
    explanation: "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ with $a = 5$ and $b = 4$, the area is $4\\int_0^5 \\frac{4}{5}\\sqrt{25 - x^2}\\,dx = \\pi ab = 20\\pi$ sq. units.",
    difficulty: "Easy",
    topic: "Ellipse & Circle Area",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-20",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curve $x = y^2$, the $y$-axis, and the lines $y = 1$ and $y = 3$ is (in sq. units):",
    options: ["$\\frac{26}{3}$", "$\\frac{28}{3}$", "$8$", "$\\frac{25}{3}$"],
    correctIndex: 0,
    explanation: "Integrating with respect to $y$, Area $= \\int_1^3 y^2\\,dy = \\left[\\frac{y^3}{3}\\right]_1^3 = \\frac{27 - 1}{3} = \\frac{26}{3}$ sq. units.",
    difficulty: "Easy",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-21",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $y = e^x$, the $x$-axis, and the lines $x = 0$ and $x = 2$ is (in sq. units):",
    options: ["$e^2$", "$e^2 + 1$", "$e^2 - 1$", "$2e$"],
    correctIndex: 2,
    explanation: "Since $e^x > 0$ everywhere, Area $= \\int_0^2 e^x\\,dx = [e^x]_0^2 = e^2 - 1$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-22",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by $y = \\frac{1}{x}$, the $x$-axis, and the lines $x = 1$ and $x = e^2$ is (in sq. units):",
    options: ["$e^2$", "$2$", "$1$", "$\\log_e 2$"],
    correctIndex: 1,
    explanation: "Area $= \\int_1^{e^2} \\frac{1}{x}\\,dx = [\\log_e x]_1^{e^2} = \\log_e(e^2) - \\log_e(1) = 2 - 0 = 2$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-23",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the parabola $y = 4x - x^2$ and the $x$-axis is (in sq. units):",
    options: ["$\\frac{16}{3}$", "$\\frac{64}{3}$", "$8$", "$\\frac{32}{3}$"],
    correctIndex: 3,
    explanation: "The curve meets the $x$-axis at $x = 0$ and $x = 4$. Thus Area $= \\int_0^4 (4x - x^2)\\,dx = \\left[2x^2 - \\frac{x^3}{3}\\right]_0^4 = 32 - \\frac{64}{3} = \\frac{32}{3}$ sq. units.",
    difficulty: "Easy",
    topic: "Area Bounded by Lines & Parabolas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-24",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the line $x = 3y + 1$, the $y$-axis, and the lines $y = 0$ and $y = 2$ is (in sq. units):",
    options: ["$8$", "$6$", "$7$", "$10$"],
    correctIndex: 0,
    explanation: "Area $= \\int_0^2 (3y + 1)\\,dy = \\left[\\frac{3y^2}{2} + y\\right]_0^2 = 6 + 2 = 8$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-25",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curve $y = \\sec^2 x$, the $x$-axis, and the lines $x = 0$ and $x = \\frac{\\pi}{4}$ is (in sq. units):",
    options: ["$2$", "$1$", "$\\frac{1}{2}$", "$\\sqrt{2}$"],
    correctIndex: 1,
    explanation: "Since $\\sec^2 x > 0$ on $\\left[0, \\frac{\\pi}{4}\\right]$, Area $= \\int_0^{\\pi/4} \\sec^2 x\\,dx = [\\tan x]_0^{\\pi/4} = 1 - 0 = 1$ sq. unit.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-26",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by $y = 2\\sin x$, the $x$-axis, and the ordinates $x = 0$ and $x = \\frac{\\pi}{2}$ is (in sq. units):",
    options: ["$1$", "$4$", "$2$", "$\\pi$"],
    correctIndex: 2,
    explanation: "Area $= \\int_0^{\\pi/2} 2\\sin x\\,dx = 2[-\\cos x]_0^{\\pi/2} = 2(0 - (-1)) = 2$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-27",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $y = x^2 + 1$, the $x$-axis, and the lines $x = -1$ and $x = 1$ is (in sq. units):",
    options: ["$\\frac{4}{3}$", "$2$", "$\\frac{10}{3}$", "$\\frac{8}{3}$"],
    correctIndex: 3,
    explanation: "By symmetry about the $y$-axis, Area $= 2\\int_0^1 (x^2 + 1)\\,dx = 2\\left[\\frac{x^3}{3} + x\\right]_0^1 = 2\\left(\\frac{1}{3} + 1\\right) = \\frac{8}{3}$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-28",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the parabola $y^2 = 8x$ and the line $x = 2$ is (in sq. units):",
    options: ["$\\frac{16}{3}$", "$\\frac{32}{3}$", "$\\frac{64}{3}$", "$8$"],
    correctIndex: 1,
    explanation: "Here $y^2 = 8x$ is symmetric about the $x$-axis, so Area $= 2\\int_0^2 \\sqrt{8x}\\,dx = 4\\sqrt{2}\\left[\\frac{2}{3}x^{3/2}\\right]_0^2 = \\frac{8\\sqrt{2}}{3}(2\\sqrt{2}) = \\frac{32}{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Lines & Parabolas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-29",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area enclosed between the parabola $y = x^2$ and the line $y = 9$ is (in sq. units):",
    options: ["$36$", "$18$", "$27$", "$54$"],
    correctIndex: 0,
    explanation: "The parabola $y = x^2$ intersects $y = 9$ at $x = \\pm 3$. By symmetry, Area $= 2\\int_0^3 (9 - x^2)\\,dx = 2\\left[9x - \\frac{x^3}{3}\\right]_0^3 = 2(27 - 9) = 36$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-30",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $y = |x - 2|$, the $x$-axis, and the lines $x = 0$ and $x = 4$ is (in sq. units):",
    options: ["$2$", "$8$", "$4$", "$6$"],
    correctIndex: 2,
    explanation: "Splitting at $x = 2$: Area $= \\int_0^2 (2 - x)\\,dx + \\int_2^4 (x - 2)\\,dx = 2\\int_0^2 (2 - x)\\,dx = 2\\left[2x - \\frac{x^2}{2}\\right]_0^2 = 2(4 - 2) = 4$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Under Simple Curves",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-31",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region in the first quadrant bounded by the curve $y^2 = 9x$, the $x$-axis, and the lines $x = 1$ and $x = 4$ is (in sq. units):",
    options: ["$7$", "$28$", "$21$", "$14$"],
    correctIndex: 3,
    explanation: "In the first quadrant, $y = 3\\sqrt{x}$. Thus Area $= \\int_1^4 3\\sqrt{x}\\,dx = 3\\left[\\frac{2}{3}x^{3/2}\\right]_1^4 = 2(8 - 1) = 14$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Lines & Parabolas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-32",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the parabola $y = 2x - x^2$ and the line $y = x$ is (in sq. units):",
    options: ["$\\frac{1}{6}$", "$\\frac{1}{3}$", "$\\frac{1}{2}$", "$\\frac{2}{3}$"],
    correctIndex: 0,
    explanation: "Solving $2x - x^2 = x$ gives $x = 0$ and $x = 1$. On $[0, 1]$, $2x - x^2 \\ge x$, so Area $= \\int_0^1 (x - x^2)\\,dx = \\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-33",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the parabola $y = x^2$ and the line $y = 2x$ is (in sq. units):",
    options: ["$\\frac{2}{3}$", "$\\frac{4}{3}$", "$\\frac{8}{3}$", "$4$"],
    correctIndex: 1,
    explanation: "Intersection points occur at $x^2 = 2x \\implies x = 0, 2$. Area $= \\int_0^2 (2x - x^2)\\,dx = \\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Lines & Parabolas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-34",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region in the first quadrant enclosed by the $x$-axis, the line $y = \\sqrt{3}x$, and the circle $x^2 + y^2 = 16$ is (in sq. units):",
    options: ["$\\frac{4\\pi}{3}$", "$\\frac{16\\pi}{3}$", "$\\frac{8\\pi}{3}$", "$2\\pi$"],
    correctIndex: 2,
    explanation: "The line $y = \\sqrt{3}x$ intersects $x^2 + y^2 = 16$ at $(2, 2\\sqrt{3})$. Area $= \\int_0^2 \\sqrt{3}x\\,dx + \\int_2^4 \\sqrt{16 - x^2}\\,dx = 2\\sqrt{3} + \\left[\\frac{x}{2}\\sqrt{16 - x^2} + 8\\sin^{-1}\\frac{x}{4}\\right]_2^4 = 2\\sqrt{3} + 4\\pi - \\left(2\\sqrt{3} + \\frac{4\\pi}{3}\\right) = \\frac{8\\pi}{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Ellipse & Circle Area",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-35",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The total area of the region bounded by the curve $y = \\sin 2x$ and the $x$-axis from $x = 0$ to $x = \\pi$ is (in sq. units):",
    options: ["$0$", "$1$", "$4$", "$2$"],
    correctIndex: 3,
    explanation: "On $\\left[0, \\frac{\\pi}{2}\\right]$, $\\sin 2x \\ge 0$ and on $\\left[\\frac{\\pi}{2}, \\pi\\right]$, $\\sin 2x \\le 0$. Total area $= \\int_0^{\\pi} |\\sin 2x|\\,dx = 2\\int_0^{\\pi/2} \\sin 2x\\,dx = 2\\left[-\\frac{\\cos 2x}{2}\\right]_0^{\\pi/2} = 2$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-36",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the smaller region bounded by the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ and the line $\\frac{x}{4} + \\frac{y}{3} = 1$ is (in sq. units):",
    options: ["$3(\\pi - 2)$", "$6(\\pi - 2)$", "$\\frac{3}{2}(\\pi - 2)$", "$3(\\pi - 1)$"],
    correctIndex: 0,
    explanation: "In the first quadrant, Area $= \\int_0^4 \\left(\\frac{3}{4}\\sqrt{16 - x^2} - 3\\left(1 - \\frac{x}{4}\\right)\\right)\\,dx = \\frac{1}{4}\\pi(4)(3) - \\frac{1}{2}(4)(3) = 3\\pi - 6 = 3(\\pi - 2)$ sq. units.",
    difficulty: "Moderate",
    topic: "Ellipse & Circle Area",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-37",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area enclosed between the parabola $y^2 = 12x$ and the line $y = 2x$ is (in sq. units):",
    options: ["$6$", "$3$", "$9$", "$\\frac{9}{2}$"],
    correctIndex: 1,
    explanation: "Solving $4x^2 = 12x$ gives $x = 0, 3$ (or $y = 0, 6$). Area $= \\int_0^6 \\left(\\frac{y}{2} - \\frac{y^2}{12}\\right)\\,dy = \\left[\\frac{y^2}{4} - \\frac{y^3}{36}\\right]_0^6 = 9 - 6 = 3$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-38",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $y = \\log_e x$, the $x$-axis, and the ordinates $x = 1$ and $x = e$ is (in sq. units):",
    options: ["$e - 1$", "$e$", "$1$", "$2$"],
    correctIndex: 2,
    explanation: "Since $\\log_e x \\ge 0$ on $[1, e]$, Area $= \\int_1^e \\log_e x\\,dx = [x\\log_e x - x]_1^e = (e - e) - (0 - 1) = 1$ sq. unit.",
    difficulty: "Moderate",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-39",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the smaller region bounded by the circle $x^2 + y^2 = 4$ and the line $x = 1$ is (in sq. units):",
    options: ["$\\frac{4\\pi}{3} - \\sqrt{3}$", "$\\frac{2\\pi}{3} - \\sqrt{3}$", "$\\frac{4\\pi}{3} - \\frac{\\sqrt{3}}{2}$", "$\\frac{8\\pi}{3} - \\sqrt{3}$"],
    correctIndex: 0,
    explanation: "Area $= 2\\int_1^2 \\sqrt{4 - x^2}\\,dx = 2\\left[\\frac{x}{2}\\sqrt{4 - x^2} + 2\\sin^{-1}\\frac{x}{2}\\right]_1^2 = 2\\left(\\pi - \\left(\\frac{\\sqrt{3}}{2} + \\frac{\\pi}{3}\\right)\\right) = \\frac{4\\pi}{3} - \\sqrt{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Ellipse & Circle Area",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-40",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curves $y = \\sin x$ and $y = \\cos x$ between $x = \\frac{\\pi}{4}$ and $x = \\frac{5\\pi}{4}$ is (in sq. units):",
    options: ["$\\sqrt{2}$", "$2\\sqrt{2}$", "$4\\sqrt{2}$", "$2$"],
    correctIndex: 1,
    explanation: "For $x \\in \\left[\\frac{\\pi}{4}, \\frac{5\\pi}{4}\\right]$, $\\sin x \\ge \\cos x$. Hence Area $= \\int_{\\pi/4}^{5\\pi/4} (\\sin x - \\cos x)\\,dx = [-\\cos x - \\sin x]_{\\pi/4}^{5\\pi/4} = \\sqrt{2} - (-\\sqrt{2}) = 2\\sqrt{2}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-41",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the parabola $y = x^2 - 4x + 3$ and the $x$-axis is (in sq. units):",
    options: ["$\\frac{2}{3}$", "$\\frac{8}{3}$", "$\\frac{4}{3}$", "$2$"],
    correctIndex: 2,
    explanation: "The curve meets the $x$-axis at $x = 1$ and $x = 3$, and $y \\le 0$ on $[1, 3]$. Thus Area $= \\int_1^3 (-x^2 + 4x - 3)\\,dx = \\left[-\\frac{x^3}{3} + 2x^2 - 3x\\right]_1^3 = 0 - \\left(-\\frac{1}{3} + 2 - 3\\right) = \\frac{4}{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-42",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the lines $y = 2x$, $y = 4 - 2x$, and the $x$-axis is (in sq. units):",
    options: ["$4$", "$1$", "$3$", "$2$"],
    correctIndex: 3,
    explanation: "The lines intersect at $(1, 2)$ and meet the $x$-axis at $x = 0$ and $x = 2$. Area $= \\int_0^1 2x\\,dx + \\int_1^2 (4 - 2x)\\,dx = [x^2]_0^1 + [4x - x^2]_1^2 = 1 + (4 - 3) = 2$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-43",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region $\\{(x, y) : y^2 \\le 4x,\\ 4x^2 + 4y^2 \\le 9\\}$ is (in sq. units):",
    options: [
      "$\\frac{\\sqrt{2}}{6} + \\frac{9}{4}\\cos^{-1}\\left(\\frac{1}{3}\\right)$",
      "$\\frac{\\sqrt{2}}{6} + \\frac{9}{4}\\sin^{-1}\\left(\\frac{1}{3}\\right)$",
      "$\\frac{\\sqrt{2}}{3} + \\frac{9\\pi}{8}$",
      "$\\frac{\\sqrt{2}}{6} + \\frac{9}{8}\\cos^{-1}\\left(\\frac{1}{3}\\right)$"
    ],
    correctIndex: 0,
    explanation: "Solving $y^2 = 4x$ and $x^2 + y^2 = \\frac{9}{4}$ gives $4x^2 + 16x - 9 = 0 \\implies x = \\frac{1}{2}$ (for $x \\ge 0$). Area $= 2\\int_0^{1/2} 2\\sqrt{x}\\,dx + 2\\int_{1/2}^{3/2} \\sqrt{\\frac{9}{4} - x^2}\\,dx = \\frac{2\\sqrt{2}}{3} + \\left(\\frac{9\\pi}{8} - \\frac{\\sqrt{2}}{2} - \\frac{9}{4}\\sin^{-1}\\frac{1}{3}\\right) = \\frac{\\sqrt{2}}{6} + \\frac{9}{4}\\cos^{-1}\\left(\\frac{1}{3}\\right)$ sq. units.",
    difficulty: "Tricky",
    topic: "Ellipse & Circle Area",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-44",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region common to the two circles $x^2 + y^2 = 1$ and $(x - 1)^2 + y^2 = 1$ is (in sq. units):",
    options: [
      "$\\frac{2\\pi}{3} - \\sqrt{3}$",
      "$\\frac{2\\pi}{3} - \\frac{\\sqrt{3}}{2}$",
      "$\\frac{4\\pi}{3} - \\frac{\\sqrt{3}}{2}$",
      "$\\frac{\\pi}{3} - \\frac{\\sqrt{3}}{2}$"
    ],
    correctIndex: 1,
    explanation: "The circles intersect at $x = \\frac{1}{2}, y = \\pm \\frac{\\sqrt{3}}{2}$. By symmetry, Area $= 4\\int_{1/2}^1 \\sqrt{1 - x^2}\\,dx = 4\\left[\\frac{x}{2}\\sqrt{1 - x^2} + \\frac{1}{2}\\sin^{-1} x\\right]_{1/2}^1 = 4\\left(\\frac{\\pi}{4} - \\frac{\\sqrt{3}}{8} - \\frac{\\pi}{12}\\right) = \\frac{2\\pi}{3} - \\frac{\\sqrt{3}}{2}$ sq. units.",
    difficulty: "Tricky",
    topic: "Ellipse & Circle Area",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-45",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curve $y = x^2 + 2$, the line $y = x$, and the ordinates $x = 0$ and $x = 3$ is (in sq. units):",
    options: ["$\\frac{19}{2}$", "$\\frac{23}{2}$", "$\\frac{21}{2}$", "$10$"],
    correctIndex: 2,
    explanation: "Since $x^2 + 2 - x = \\left(x - \\frac{1}{2}\\right)^2 + \\frac{7}{4} > 0$, $y = x^2 + 2$ always lies above $y = x$. Thus Area $= \\int_0^3 (x^2 - x + 2)\\,dx = \\left[\\frac{x^3}{3} - \\frac{x^2}{2} + 2x\\right]_0^3 = 9 - \\frac{9}{2} + 6 = \\frac{21}{2}$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-46",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region enclosed between the curves $y = |x - 1|$ and $y = 3 - |x|$ is (in sq. units):",
    options: ["$2$", "$6$", "$8$", "$4$"],
    correctIndex: 3,
    explanation: "The curves intersect at $(-1, 2)$ and $(2, 1)$, with $3 - |x| \\ge |x - 1|$ on $[-1, 2]$. Splitting at $0$ and $1$: Area $= \\int_{-1}^0 (2 + 2x)\\,dx + \\int_0^1 2\\,dx + \\int_1^2 (4 - 2x)\\,dx = 1 + 2 + 1 = 4$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-47",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curves $y = e^x$, $y = e^{-x}$, and the line $x = 1$ is (in sq. units):",
    options: [
      "$e + \\frac{1}{e} - 2$",
      "$e - \\frac{1}{e}$",
      "$e + \\frac{1}{e}$",
      "$e - \\frac{1}{e} - 2$"
    ],
    correctIndex: 0,
    explanation: "The curves $y = e^x$ and $y = e^{-x}$ intersect at $(0, 1)$, and $e^x \\ge e^{-x}$ for $x \\in [0, 1]$. Thus Area $= \\int_0^1 (e^x - e^{-x})\\,dx = [e^x + e^{-x}]_0^1 = \\left(e + \\frac{1}{e}\\right) - 2$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-48",
    subject: "mathematics",
    chapterId: "math-8",
    question: "If the area bounded by the parabola $y = x^2$ and the line $y = mx$ ($m > 0$) is $\\frac{4}{3}$ sq. units, then the value of $m$ is:",
    options: ["$1$", "$2$", "$4$", "$3$"],
    correctIndex: 1,
    explanation: "Solving $x^2 = mx$ gives $x = 0$ and $x = m$. Area $= \\int_0^m (mx - x^2)\\,dx = \\frac{m^3}{2} - \\frac{m^3}{3} = \\frac{m^3}{6}$. Equating $\\frac{m^3}{6} = \\frac{4}{3}$ yields $m^3 = 8 \\implies m = 2$.",
    difficulty: "Tricky",
    topic: "Area Bounded by Lines & Parabolas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-08-49",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region $\\{(x, y) : 0 \\le y \\le x^2 + 1,\\ 0 \\le y \\le x + 1,\\ 0 \\le x \\le 2\\}$ is (in sq. units):",
    options: ["$\\frac{17}{6}$", "$\\frac{25}{6}$", "$\\frac{23}{6}$", "$\\frac{19}{6}$"],
    correctIndex: 2,
    explanation: "On $[0, 1]$, $x^2 + 1 \\le x + 1$; on $[1, 2]$, $x + 1 \\le x^2 + 1$. Thus Area $= \\int_0^1 (x^2 + 1)\\,dx + \\int_1^2 (x + 1)\\,dx = \\left[\\frac{x^3}{3} + x\\right]_0^1 + \\left[\\frac{x^2}{2} + x\\right]_1^2 = \\frac{4}{3} + \\frac{5}{2} = \\frac{23}{6}$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-08-50",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $y = |x^2 - 1|$, the $x$-axis, and the lines $x = 0$ and $x = 2$ is (in sq. units):",
    options: ["$\\frac{4}{3}$", "$\\frac{8}{3}$", "$\\frac{2}{3}$", "$2$"],
    correctIndex: 3,
    explanation: "On $[0, 1]$, $|x^2 - 1| = 1 - x^2$; on $[1, 2]$, $|x^2 - 1| = x^2 - 1$. Area $= \\int_0^1 (1 - x^2)\\,dx + \\int_1^2 (x^2 - 1)\\,dx = \\left[x - \\frac{x^3}{3}\\right]_0^1 + \\left[\\frac{x^3}{3} - x\\right]_1^2 = \\frac{2}{3} + \\frac{4}{3} = 2$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027"
  },

  // ==========================================
  // Chapter 9: Differential Equations (math-9)
  // ==========================================
  {
    id: "MATH-09-16",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The order and degree of the differential equation $\\left(\\frac{d^3y}{dx^3}\\right)^2 + x\\left(\\frac{d^2y}{dx^2}\\right)^5 + y = 0$ are respectively:",
    options: ["$3, 2$", "$3, 5$", "$2, 3$", "$5, 3$"],
    correctIndex: 0,
    explanation: "The highest order derivative present is $\\frac{d^3y}{dx^3}$, so the order is $3$. Its highest power in the polynomial equation is $2$, so the degree is $2$.",
    difficulty: "Easy",
    topic: "Order & Degree",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-17",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The sum of the order and degree of the differential equation $\\frac{d}{dx}\\left[\\left(\\frac{dy}{dx}\\right)^3\\right] = 0$ is:",
    options: ["$4$", "$3$", "$2$", "$5$"],
    correctIndex: 1,
    explanation: "Differentiating gives $3\\left(\\frac{dy}{dx}\\right)^2 \\frac{d^2y}{dx^2} = 0$. The highest derivative is $\\frac{d^2y}{dx^2}$ (order $2$) with exponent $1$ (degree $1$), so the sum is $2 + 1 = 3$.",
    difficulty: "Easy",
    topic: "Order & Degree",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-18",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of the differential equation $\\frac{dy}{dx} = \\frac{y}{x}$ ($x > 0, y > 0$) is:",
    options: ["$xy = C$", "$y = x + C$", "$y = Cx$", "$y = Ce^x$"],
    correctIndex: 2,
    explanation: "Separating variables gives $\\frac{dy}{y} = \\frac{dx}{x}$. Integrating yields $\\log_e y = \\log_e x + \\log_e C \\implies y = Cx$.",
    difficulty: "Easy",
    topic: "Variable Separable & Homogeneous",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-19",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The integrating factor of the differential equation $\\frac{dy}{dx} + \\frac{y}{x} = x^2$ ($x > 0$) is:",
    options: ["$\\frac{1}{x}$", "$x^2$", "$e^x$", "$x$"],
    correctIndex: 3,
    explanation: "Here $P(x) = \\frac{1}{x}$, so $\\text{IF} = e^{\\int \\frac{1}{x}\\,dx} = e^{\\log_e x} = x$.",
    difficulty: "Easy",
    topic: "Linear Differential Equations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-20",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of $\\frac{dy}{dx} = \\sec^2 x$ is:",
    options: ["$y = \\tan x + C$", "$y = \\sec x \\tan x + C$", "$y = -\\cot x + C$", "$y = \\frac{\\sec^3 x}{3} + C$"],
    correctIndex: 0,
    explanation: "Integrating directly gives $y = \\int \\sec^2 x\\,dx = \\tan x + C$.",
    difficulty: "Easy",
    topic: "Variable Separable & Homogeneous",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-21",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of the differential equation $\\frac{dy}{dx} = 1 + x + y + xy$ is:",
    options: [
      "$\\log_e|1 + y| = x + x^2 + C$",
      "$\\log_e|1 + y| = x + \\frac{x^2}{2} + C$",
      "$1 + y = x + \\frac{x^2}{2} + C$",
      "$\\log_e|1 - y| = x + \\frac{x^2}{2} + C$"
    ],
    correctIndex: 1,
    explanation: "Factoring the right-hand side gives $\\frac{dy}{dx} = (1 + x)(1 + y)$. Separating variables: $\\frac{dy}{1 + y} = (1 + x)\\,dx$, so $\\log_e|1 + y| = x + \\frac{x^2}{2} + C$.",
    difficulty: "Easy",
    topic: "Variable Separable & Homogeneous",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-22",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The integrating factor of the linear differential equation $\\frac{dy}{dx} - y = \\cos x$ is:",
    options: ["$e^x$", "$e^{\\sin x}$", "$e^{-x}$", "$-e^x$"],
    correctIndex: 2,
    explanation: "Here $P(x) = -1$, so $\\text{IF} = e^{\\int (-1)\\,dx} = e^{-x}$.",
    difficulty: "Easy",
    topic: "Linear Differential Equations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-23",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The number of arbitrary constants in the general solution of $\\frac{d^3y}{dx^3} + 2\\frac{dy}{dx} = e^x$ is:",
    options: ["$1$", "$2$", "$0$", "$3$"],
    correctIndex: 3,
    explanation: "The differential equation has order $3$, so its general solution contains $3$ arbitrary constants.",
    difficulty: "Easy",
    topic: "Order & Degree",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-24",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of $\\sec^2 x \\tan y\\,dx + \\sec^2 y \\tan x\\,dy = 0$ is:",
    options: ["$\\tan x \\tan y = C$", "$\\tan x + \\tan y = C$", "$\\sec x \\sec y = C$", "$\\frac{\\tan x}{\\tan y} = C$"],
    correctIndex: 0,
    explanation: "Dividing by $\\tan x \\tan y$ gives $\\frac{\\sec^2 x}{\\tan x}\\,dx + \\frac{\\sec^2 y}{\\tan y}\\,dy = 0$. Integrating yields $\\log_e|\\tan x| + \\log_e|\\tan y| = \\log_e|C| \\implies \\tan x \\tan y = C$.",
    difficulty: "Easy",
    topic: "Variable Separable & Homogeneous",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-25",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The integrating factor of $(1 + x^2)\\frac{dy}{dx} + 2xy = \\cos x$ is:",
    options: ["$\\frac{1}{1 + x^2}$", "$1 + x^2$", "$e^{2x}$", "$\\tan^{-1} x$"],
    correctIndex: 1,
    explanation: "Dividing by $1 + x^2$ gives $\\frac{dy}{dx} + \\frac{2x}{1 + x^2}y = \\frac{\\cos x}{1 + x^2}$. Thus $\\text{IF} = e^{\\int \\frac{2x}{1 + x^2}\\,dx} = e^{\\log_e(1 + x^2)} = 1 + x^2$.",
    difficulty: "Easy",
    topic: "Linear Differential Equations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-26",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The particular solution of $\\frac{dy}{dx} = 2x$ passing through the point $(1, 3)$ is:",
    options: ["$y = x^2 + 3$", "$y = 2x^2 + 1$", "$y = x^2 + 2$", "$y = x^2 - 2$"],
    correctIndex: 2,
    explanation: "Integrating gives $y = x^2 + C$. Substituting $(1, 3)$ yields $3 = 1 + C \\implies C = 2$, so $y = x^2 + 2$.",
    difficulty: "Easy",
    topic: "Variable Separable & Homogeneous",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-27",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The order and degree of the differential equation $\\left(\\frac{dy}{dx}\\right)^4 + 3y\\frac{d^2y}{dx^2} = 0$ are respectively:",
    options: ["$1, 4$", "$2, 4$", "$4, 2$", "$2, 1$"],
    correctIndex: 3,
    explanation: "The highest order derivative is $\\frac{d^2y}{dx^2}$ (order $2$) and its power is $1$ (degree $1$).",
    difficulty: "Easy",
    topic: "Order & Degree",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-28",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of $\\frac{dy}{dx} + y\\tan x = \\sec x$ ($-\\frac{\\pi}{2} < x < \\frac{\\pi}{2}$) is:",
    options: [
      "$y = \\sin x + C\\cos x$",
      "$y = \\cos x + C\\sin x$",
      "$y = \\tan x + C\\sec x$",
      "$y = \\sin x + C\\sec x$"
    ],
    correctIndex: 0,
    explanation: "Here $\\text{IF} = e^{\\int \\tan x\\,dx} = \\sec x$. Multiplying gives $\\frac{d}{dx}(y\\sec x) = \\sec^2 x \\implies y\\sec x = \\tan x + C \\implies y = \\sin x + C\\cos x$.",
    difficulty: "Moderate",
    topic: "Linear Differential Equations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-29",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of the differential equation $\\frac{dy}{dx} = \\frac{x(2\\log_e x + 1)}{\\sin y + y\\cos y}$ ($x > 0$) is:",
    options: [
      "$y\\cos y = x^2\\log_e x + C$",
      "$y\\sin y = x^2\\log_e x + C$",
      "$y\\sin y = x\\log_e x + C$",
      "$\\sin y = x^2\\log_e x + C$"
    ],
    correctIndex: 1,
    explanation: "Separating variables: $(\\sin y + y\\cos y)\\,dy = (2x\\log_e x + x)\\,dx$. Notice $\\frac{d}{dy}(y\\sin y) = \\sin y + y\\cos y$ and $\\frac{d}{dx}(x^2\\log_e x) = 2x\\log_e x + x$. Integrating gives $y\\sin y = x^2\\log_e x + C$.",
    difficulty: "Moderate",
    topic: "Variable Separable & Homogeneous",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-30",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The integrating factor of $(y\\log_e y)\\frac{dx}{dy} + x - \\log_e y = 0$ ($y > 1$) is:",
    options: ["$y$", "$\\frac{1}{\\log_e y}$", "$\\log_e y$", "$y\\log_e y$"],
    correctIndex: 2,
    explanation: "Rewriting as $\\frac{dx}{dy} + \\frac{1}{y\\log_e y}x = \\frac{1}{y}$, we get $\\text{IF} = e^{\\int \\frac{dy}{y\\log_e y}} = e^{\\log_e(\\log_e y)} = \\log_e y$.",
    difficulty: "Moderate",
    topic: "Linear Differential Equations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-31",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of $(x^2 - y^2)\\,dx + 2xy\\,dy = 0$ is:",
    options: ["$x^2 - y^2 = Cx$", "$x^2 + y^2 = Cy$", "$x^2 + y^2 = Cx^2$", "$x^2 + y^2 = Cx$"],
    correctIndex: 3,
    explanation: "Writing $\\frac{dy}{dx} = \\frac{y^2 - x^2}{2xy}$ and putting $y = vx$ gives $v + x\\frac{dv}{dx} = \\frac{v^2 - 1}{2v} \\implies \\frac{2v}{v^2 + 1}\\,dv = -\\frac{dx}{x}$. Integrating yields $x(v^2 + 1) = C \\implies x^2 + y^2 = Cx$.",
    difficulty: "Moderate",
    topic: "Variable Separable & Homogeneous",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-32",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The particular solution of $\\frac{dy}{dx} + y = 1$ ($y \\neq 1$) satisfying $y(0) = 2$ is:",
    options: ["$y = 1 + e^{-x}$", "$y = 1 - e^{-x}$", "$y = 1 + e^x$", "$y = 2e^{-x}$"],
    correctIndex: 0,
    explanation: "Separating variables: $\\frac{dy}{y - 1} = -dx \\implies \\log_e|y - 1| = -x + C$. At $x = 0, y = 2$, $C = 0$, giving $y - 1 = e^{-x} \\implies y = 1 + e^{-x}$.",
    difficulty: "Moderate",
    topic: "Variable Separable & Homogeneous",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-33",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The particular solution of $\\cos\\left(\\frac{dy}{dx}\\right) = a$ ($a \\in [-1, 1]$) given that $y = 2$ when $x = 0$ is:",
    options: [
      "$\\cos\\left(\\frac{y + 2}{x}\\right) = a$",
      "$\\cos\\left(\\frac{y - 2}{x}\\right) = a$",
      "$\\cos\\left(\\frac{x - 2}{y}\\right) = a$",
      "$\\sin\\left(\\frac{y - 2}{x}\\right) = a$"
    ],
    correctIndex: 1,
    explanation: "From $\\frac{dy}{dx} = \\cos^{-1} a$, integrating gives $y = x\\cos^{-1} a + C$. Since $y(0) = 2$, $C = 2$, so $\\frac{y - 2}{x} = \\cos^{-1} a \\implies \\cos\\left(\\frac{y - 2}{x}\\right) = a$.",
    difficulty: "Moderate",
    topic: "Variable Separable & Homogeneous",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-34",
    subject: "mathematics",
    chapterId: "math-9",
    question: "If $y(x)$ satisfies $x\\frac{dy}{dx} + 2y = x^2$ ($x > 0$) with $y(1) = 1$, then $y(2)$ equals:",
    options: ["$\\frac{15}{16}$", "$\\frac{17}{16}$", "$\\frac{19}{16}$", "$\\frac{7}{4}$"],
    correctIndex: 2,
    explanation: "Dividing by $x$ gives $\\frac{dy}{dx} + \\frac{2}{x}y = x$, with $\\text{IF} = x^2$. Thus $\\frac{d}{dx}(x^2 y) = x^3 \\implies x^2 y = \\frac{x^4}{4} + C$. Using $y(1) = 1$ gives $C = \\frac{3}{4}$. At $x = 2$, $4y(2) = 4 + \\frac{3}{4} = \\frac{19}{4} \\implies y(2) = \\frac{19}{16}$.",
    difficulty: "Moderate",
    topic: "Linear Differential Equations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-35",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of $\\frac{dy}{dx} = e^{x + y} + x^2 e^y$ is:",
    options: [
      "$e^x - e^{-y} + \\frac{x^3}{3} = C$",
      "$e^x + e^y + \\frac{x^3}{3} = C$",
      "$e^{-x} + e^{-y} + \\frac{x^3}{3} = C$",
      "$e^x + e^{-y} + \\frac{x^3}{3} = C$"
    ],
    correctIndex: 3,
    explanation: "Factoring $e^y$ gives $e^{-y}\\,dy = (e^x + x^2)\\,dx$. Integrating both sides yields $-e^{-y} = e^x + \\frac{x^3}{3} + C_1$, i.e., $e^x + e^{-y} + \\frac{x^3}{3} = C$.",
    difficulty: "Moderate",
    topic: "Variable Separable & Homogeneous",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-36",
    subject: "mathematics",
    chapterId: "math-9",
    question: "A curve passing through $\\left(1, \\frac{\\pi}{4}\\right)$ has slope $\\frac{y}{x} - \\cos^2\\left(\\frac{y}{x}\\right)$ at $(x, y)$ ($x > 0$). Its equation is:",
    options: [
      "$\\tan\\left(\\frac{y}{x}\\right) + \\log_e x = 1$",
      "$\\cot\\left(\\frac{y}{x}\\right) + \\log_e x = 1$",
      "$\\tan\\left(\\frac{y}{x}\\right) - \\log_e x = 1$",
      "$\\sin\\left(\\frac{y}{x}\\right) + \\log_e x = 1$"
    ],
    correctIndex: 0,
    explanation: "Putting $y = vx$ in $\\frac{dy}{dx} = \\frac{y}{x} - \\cos^2\\left(\\frac{y}{x}\\right)$ gives $x\\frac{dv}{dx} = -\\cos^2 v \\implies \\sec^2 v\\,dv = -\\frac{dx}{x}$. Integrating yields $\\tan\\left(\\frac{y}{x}\\right) + \\log_e x = C$. Using $\\left(1, \\frac{\\pi}{4}\\right)$ gives $C = 1$.",
    difficulty: "Moderate",
    topic: "Variable Separable & Homogeneous",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-37",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The integrating factor of $(1 - y^2)\\frac{dx}{dy} + yx = ay$ ($|y| < 1$) is:",
    options: [
      "$\\sqrt{1 - y^2}$",
      "$\\frac{1}{\\sqrt{1 - y^2}}$",
      "$1 - y^2$",
      "$\\frac{1}{1 - y^2}$"
    ],
    correctIndex: 1,
    explanation: "Rewriting as $\\frac{dx}{dy} + \\frac{y}{1 - y^2}x = \\frac{ay}{1 - y^2}$, the integrating factor is $e^{\\int \\frac{y}{1 - y^2}\\,dy} = e^{-\\frac{1}{2}\\log_e(1 - y^2)} = \\frac{1}{\\sqrt{1 - y^2}}$.",
    difficulty: "Moderate",
    topic: "Linear Differential Equations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-38",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of $y\\,dx - (x + 2y^2)\\,dy = 0$ ($y \\neq 0$) is:",
    options: ["$x = y^2 + Cy$", "$y = 2x^2 + Cx$", "$x = 2y^2 + Cy$", "$x = 2y^2 + C$"],
    correctIndex: 2,
    explanation: "Writing as $\\frac{dx}{dy} - \\frac{1}{y}x = 2y$, we find $\\text{IF} = \\frac{1}{y}$. Then $\\frac{d}{dy}\\left(\\frac{x}{y}\\right) = 2 \\implies \\frac{x}{y} = 2y + C \\implies x = 2y^2 + Cy$.",
    difficulty: "Moderate",
    topic: "Linear Differential Equations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-39",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The particular solution of $\\log_e\\left(\\frac{dy}{dx}\\right) = 3x + 4y$ given that $y = 0$ when $x = 0$ is:",
    options: [
      "$4e^{3x} - 3e^{-4y} = 1$",
      "$3e^{3x} + 4e^{-4y} = 7$",
      "$4e^{3x} + 3e^{4y} = 7$",
      "$4e^{3x} + 3e^{-4y} = 7$"
    ],
    correctIndex: 3,
    explanation: "Rewriting gives $\\frac{dy}{dx} = e^{3x}e^{4y} \\implies e^{-4y}\\,dy = e^{3x}\\,dx$. Integrating yields $-\\frac{1}{4}e^{-4y} = \\frac{1}{3}e^{3x} + C$. At $(0, 0)$, $C = -\\frac{7}{12}$, so $4e^{3x} + 3e^{-4y} = 7$.",
    difficulty: "Moderate",
    topic: "Variable Separable & Homogeneous",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-40",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of $\\frac{dy}{dx} = \\frac{x + y}{x}$ ($x > 0$) is:",
    options: [
      "$y = x\\log_e x + Cx$",
      "$y = \\log_e x + Cx$",
      "$x = y\\log_e y + Cy$",
      "$y = x(\\log_e x)^2 + Cx$"
    ],
    correctIndex: 0,
    explanation: "Putting $y = vx$ gives $v + x\\frac{dv}{dx} = 1 + v \\implies dv = \\frac{dx}{x}$. Integrating yields $\\frac{y}{x} = \\log_e x + C \\implies y = x\\log_e x + Cx$.",
    difficulty: "Moderate",
    topic: "Variable Separable & Homogeneous",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-41",
    subject: "mathematics",
    chapterId: "math-9",
    question: "If $y(x)$ satisfies $\\frac{dy}{dx} + \\frac{2x}{1 + x^2}y = \\frac{4x^2}{1 + x^2}$ with $y(0) = 0$, then $y(1)$ equals:",
    options: ["$\\frac{4}{3}$", "$\\frac{2}{3}$", "$\\frac{1}{3}$", "$2$"],
    correctIndex: 1,
    explanation: "Here $\\text{IF} = 1 + x^2$, so $\\frac{d}{dx}[(1 + x^2)y] = 4x^2 \\implies (1 + x^2)y = \\frac{4}{3}x^3 + C$. From $y(0) = 0$, $C = 0$. At $x = 1$, $2y(1) = \\frac{4}{3} \\implies y(1) = \\frac{2}{3}$.",
    difficulty: "Moderate",
    topic: "Linear Differential Equations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-42",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The equation of the curve passing through $(1, 2)$ whose slope at any point $(x, y)$ ($x > 0$) is $\\frac{2y}{x}$ is:",
    options: ["$y^2 = 4x$", "$x = 2y^2$", "$y = 2x^2$", "$y = x^2 + 1$"],
    correctIndex: 2,
    explanation: "From $\\frac{dy}{dx} = \\frac{2y}{x}$, separating variables gives $\\frac{dy}{y} = \\frac{2\\,dx}{x} \\implies y = Cx^2$. Substituting $(1, 2)$ gives $C = 2$, so $y = 2x^2$.",
    difficulty: "Moderate",
    topic: "Variable Separable & Homogeneous",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-43",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The order and degree of the differential equation $\\frac{d^2y}{dx^2} = \\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^3}$ are respectively:",
    options: ["$2, 1$", "$2, 3$", "$1, 3$", "$2, 2$"],
    correctIndex: 3,
    explanation: "Squaring both sides to eliminate the radical yields $\\left(\\frac{d^2y}{dx^2}\\right)^2 = 1 + \\left(\\frac{dy}{dx}\\right)^3$. The highest derivative is $\\frac{d^2y}{dx^2}$ (order $2$) with power $2$ (degree $2$).",
    difficulty: "Tricky",
    topic: "Order & Degree",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-44",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of $(x + y + 1)\\frac{dy}{dx} = 1$ is:",
    options: [
      "$x + y + 2 = Ce^y$",
      "$x + y + 1 = Ce^y$",
      "$x + y + 2 = Ce^{-y}$",
      "$x - y + 2 = Ce^y$"
    ],
    correctIndex: 0,
    explanation: "Rewriting as $\\frac{dx}{dy} - x = y + 1$, we have $\\text{IF} = e^{-y}$. Thus $xe^{-y} = \\int (y + 1)e^{-y}\\,dy = -(y + 2)e^{-y} + C \\implies x + y + 2 = Ce^y$.",
    difficulty: "Tricky",
    topic: "Linear Differential Equations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-45",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The particular solution of $\\frac{dy}{dx} = \\cos(x + y)$ satisfying $y(0) = 0$ is:",
    options: [
      "$\\tan(x + y) = x$",
      "$\\tan\\left(\\frac{x + y}{2}\\right) = x$",
      "$\\sin\\left(\\frac{x + y}{2}\\right) = x$",
      "$\\tan\\left(\\frac{x - y}{2}\\right) = x$"
    ],
    correctIndex: 1,
    explanation: "Let $t = x + y$, so $\\frac{dt}{dx} = 1 + \\cos t = 2\\cos^2\\frac{t}{2}$. Separating variables gives $\\frac{1}{2}\\sec^2\\left(\\frac{t}{2}\\right)\\,dt = dx \\implies \\tan\\left(\\frac{t}{2}\\right) = x + C$. Since $t(0) = 0$, $C = 0$, giving $\\tan\\left(\\frac{x + y}{2}\\right) = x$.",
    difficulty: "Tricky",
    topic: "Variable Separable & Homogeneous",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-46",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The particular solution of $(x^2 + y^2)\\,dx - 2xy\\,dy = 0$ ($x > 0$) passing through $(1, 0)$ is:",
    options: ["$x^2 + y^2 = x$", "$y^2 - x^2 = x$", "$x^2 - y^2 = x$", "$x^2 - y^2 = 1$"],
    correctIndex: 2,
    explanation: "Putting $y = vx$ in $\\frac{dy}{dx} = \\frac{x^2 + y^2}{2xy}$ gives $x\\frac{dv}{dx} = \\frac{1 - v^2}{2v} \\implies \\frac{2v}{1 - v^2}\\,dv = \\frac{dx}{x}$. Integrating yields $x(1 - v^2) = C \\implies x^2 - y^2 = Cx$. Putting $(1, 0)$ gives $C = 1$, so $x^2 - y^2 = x$.",
    difficulty: "Tricky",
    topic: "Variable Separable & Homogeneous",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-47",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of $x\\cos\\left(\\frac{y}{x}\\right)(y\\,dx + x\\,dy) = y\\sin\\left(\\frac{y}{x}\\right)(x\\,dy - y\\,dx)$ ($x > 0$) is:",
    options: [
      "$xy\\sin\\left(\\frac{y}{x}\\right) = C$",
      "$\\frac{y}{x}\\cos\\left(\\frac{y}{x}\\right) = C$",
      "$xy\\sec\\left(\\frac{y}{x}\\right) = C$",
      "$xy\\cos\\left(\\frac{y}{x}\\right) = C$"
    ],
    correctIndex: 3,
    explanation: "Dividing by $x^2 y\\cos\\left(\\frac{y}{x}\\right)$ gives $\\frac{y\\,dx + x\\,dy}{xy} = \\tan\\left(\\frac{y}{x}\\right)\\frac{x\\,dy - y\\,dx}{x^2}$, i.e., $\\frac{d(xy)}{xy} = \\tan\\left(\\frac{y}{x}\\right)d\\left(\\frac{y}{x}\\right)$. Integrating gives $\\log_e|xy| = -\\log_e\\left|\\cos\\left(\\frac{y}{x}\\right)\\right| + \\log_e|C| \\implies xy\\cos\\left(\\frac{y}{x}\\right) = C$.",
    difficulty: "Tricky",
    topic: "Variable Separable & Homogeneous",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-09-48",
    subject: "mathematics",
    chapterId: "math-9",
    question: "If $y(x)$ satisfies $\\frac{dy}{dx} + y = \\sin x$ with $y(0) = 0$, then $y\\left(\\frac{\\pi}{2}\\right)$ is equal to:",
    options: [
      "$\\frac{1 + e^{-\\pi/2}}{2}$",
      "$\\frac{1 - e^{-\\pi/2}}{2}$",
      "$1 + e^{-\\pi/2}$",
      "$\\frac{1 + e^{\\pi/2}}{2}$"
    ],
    correctIndex: 0,
    explanation: "With $\\text{IF} = e^x$, $ye^x = \\int e^x\\sin x\\,dx = \\frac{e^x}{2}(\\sin x - \\cos x) + C$. Using $y(0) = 0$ gives $C = \\frac{1}{2}$, so $y(x) = \\frac{\\sin x - \\cos x + e^{-x}}{2}$. At $x = \\frac{\\pi}{2}$, $y\\left(\\frac{\\pi}{2}\\right) = \\frac{1 + e^{-\\pi/2}}{2}$.",
    difficulty: "Tricky",
    topic: "Linear Differential Equations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-49",
    subject: "mathematics",
    chapterId: "math-9",
    question: "If $y(x)$ satisfies $(x\\log_e x)\\frac{dy}{dx} + y = 2\\log_e x$ ($x > 1$) and $y(e) = 0$, then $y(e^2)$ equals:",
    options: ["$2$", "$\\frac{3}{2}$", "$\\frac{1}{2}$", "$3$"],
    correctIndex: 1,
    explanation: "Dividing by $x\\log_e x$ gives $\\frac{dy}{dx} + \\frac{1}{x\\log_e x}y = \\frac{2}{x}$, whose $\\text{IF}$ is $\\log_e x$. Thus $\\frac{d}{dx}(y\\log_e x) = \\frac{2\\log_e x}{x} \\implies y\\log_e x = (\\log_e x)^2 + C$. Since $y(e) = 0$, $C = -1$. At $x = e^2$, $2y(e^2) = 4 - 1 = 3 \\implies y(e^2) = \\frac{3}{2}$.",
    difficulty: "Tricky",
    topic: "Linear Differential Equations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-09-50",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of $(1 + e^{x/y})\\,dx + e^{x/y}\\left(1 - \\frac{x}{y}\\right)\\,dy = 0$ ($y \\neq 0$) is:",
    options: [
      "$y + xe^{y/x} = C$",
      "$x - ye^{x/y} = C$",
      "$x + ye^{x/y} = C$",
      "$x + ye^{-x/y} = C$"
    ],
    correctIndex: 2,
    explanation: "Putting $x = vy$ gives $v + y\\frac{dv}{dy} = -\\frac{e^v(1 - v)}{1 + e^v} \\implies y\\frac{dv}{dy} = -\\frac{v + e^v}{1 + e^v}$. Separating variables: $\\frac{1 + e^v}{v + e^v}\\,dv = -\\frac{dy}{y} \\implies y(v + e^v) = C \\implies x + ye^{x/y} = C$.",
    difficulty: "Tricky",
    topic: "Variable Separable & Homogeneous",
    source: "GUJCET PYQ Pattern"
  },

  // ==========================================
  // Chapter 10: Vector Algebra (math-10)
  // ==========================================
  {
    id: "MATH-10-16",
    subject: "mathematics",
    chapterId: "math-10",
    question: "A vector in the direction of $\\vec{a} = \\hat{i} - 2\\hat{j} + 2\\hat{k}$ that has magnitude $9$ units is:",
    options: [
      "$9\\hat{i} - 18\\hat{j} + 18\\hat{k}$",
      "$\\hat{i} - 2\\hat{j} + 2\\hat{k}$",
      "$3\\hat{i} + 6\\hat{j} - 6\\hat{k}$",
      "$3\\hat{i} - 6\\hat{j} + 6\\hat{k}$"
    ],
    correctIndex: 3,
    explanation: "Since $|\\vec{a}| = \\sqrt{1 + 4 + 4} = 3$, the unit vector is $\\hat{a} = \\frac{1}{3}(\\hat{i} - 2\\hat{j} + 2\\hat{k})$. Multiplying by $9$ gives $3\\hat{i} - 6\\hat{j} + 6\\hat{k}$.",
    difficulty: "Easy",
    topic: "Projection & Unit Vectors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-17",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a} = 3\\hat{i} - 2\\hat{j} + 4\\hat{k}$ and $\\vec{b} = 2\\hat{i} + 5\\hat{j} - \\hat{k}$, then $\\vec{a} \\cdot \\vec{b}$ is equal to:",
    options: ["$-8$", "$8$", "$12$", "$-12$"],
    correctIndex: 0,
    explanation: "Computing the dot product: $\\vec{a} \\cdot \\vec{b} = 3(2) + (-2)(5) + 4(-1) = 6 - 10 - 4 = -8$.",
    difficulty: "Easy",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-18",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If the vectors $\\vec{a} = 2\\hat{i} + 3\\hat{j} - \\hat{k}$ and $\\vec{b} = 4\\hat{i} + \\lambda\\hat{j} - 2\\hat{k}$ are collinear, then the value of $\\lambda$ is:",
    options: ["$3$", "$6$", "$-6$", "$\\frac{3}{2}$"],
    correctIndex: 1,
    explanation: "For collinear vectors, corresponding components are proportional: $\\frac{4}{2} = \\frac{\\lambda}{3} = \\frac{-2}{-1} = 2 \\implies \\lambda = 6$.",
    difficulty: "Easy",
    topic: "Projection & Unit Vectors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-19",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The value of $\\hat{i} \\cdot (\\hat{j} \\times \\hat{k}) + \\hat{j} \\cdot (\\hat{i} \\times \\hat{k}) + \\hat{k} \\cdot (\\hat{i} \\times \\hat{j})$ is:",
    options: ["$0$", "$3$", "$1$", "$-1$"],
    correctIndex: 2,
    explanation: "Using $\\hat{j} \\times \\hat{k} = \\hat{i}$, $\\hat{i} \\times \\hat{k} = -\\hat{j}$, and $\\hat{i} \\times \\hat{j} = \\hat{k}$, we get $\\hat{i}\\cdot\\hat{i} - \\hat{j}\\cdot\\hat{j} + \\hat{k}\\cdot\\hat{k} = 1 - 1 + 1 = 1$.",
    difficulty: "Easy",
    topic: "Dot & Cross Product",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-20",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $|\\vec{a}| = 4$, $|\\vec{b}| = 5$, and the angle between $\\vec{a}$ and $\\vec{b}$ is $\\frac{\\pi}{3}$, then $\\vec{a} \\cdot \\vec{b}$ equals:",
    options: ["$10\\sqrt{3}$", "$20$", "$5$", "$10$"],
    correctIndex: 3,
    explanation: "We have $\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\frac{\\pi}{3} = 4 \\times 5 \\times \\frac{1}{2} = 10$.",
    difficulty: "Easy",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-21",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a} \\cdot \\vec{b} = 0$ and $\\vec{a} \\times \\vec{b} = \\vec{0}$, then which of the following must be true?",
    options: [
      "Either $\\vec{a} = \\vec{0}$ or $\\vec{b} = \\vec{0}$",
      "$\\vec{a}$ is perpendicular to $\\vec{b}$ and both are non-zero",
      "$\\vec{a}$ is parallel to $\\vec{b}$ and both are non-zero",
      "$|\\vec{a}| = |\\vec{b}| \\neq 0$"
    ],
    correctIndex: 0,
    explanation: "If both $\\vec{a}$ and $\\vec{b}$ were non-zero, they could not be simultaneously perpendicular ($\\vec{a}\\cdot\\vec{b} = 0$) and parallel ($\\vec{a}\\times\\vec{b} = \\vec{0}$). Hence either $\\vec{a} = \\vec{0}$ or $\\vec{b} = \\vec{0}$.",
    difficulty: "Easy",
    topic: "Dot & Cross Product",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-22",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The position vector of the midpoint of the line segment joining $P(2, 3, 4)$ and $Q(4, 1, -2)$ is:",
    options: [
      "$2\\hat{i} - 2\\hat{j} - 6\\hat{k}$",
      "$3\\hat{i} + 2\\hat{j} + \\hat{k}$",
      "$6\\hat{i} + 4\\hat{j} + 2\\hat{k}$",
      "$3\\hat{i} + 2\\hat{j} - \\hat{k}$"
    ],
    correctIndex: 1,
    explanation: "The midpoint has position vector $\\frac{\\vec{p} + \\vec{q}}{2} = \\frac{(2+4)\\hat{i} + (3+1)\\hat{j} + (4-2)\\hat{k}}{2} = 3\\hat{i} + 2\\hat{j} + \\hat{k}$.",
    difficulty: "Easy",
    topic: "Projection & Unit Vectors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-23",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The value(s) of $x$ for which $x(\\hat{i} + \\hat{j} + \\hat{k})$ is a unit vector are:",
    options: ["$\\frac{1}{3}$", "$\\pm 3$", "$\\pm \\frac{1}{\\sqrt{3}}$", "$\\pm \\sqrt{3}$"],
    correctIndex: 2,
    explanation: "For a unit vector, $|x(\\hat{i} + \\hat{j} + \\hat{k})| = |x|\\sqrt{1 + 1 + 1} = 1 \\implies |x|\\sqrt{3} = 1 \\implies x = \\pm \\frac{1}{\\sqrt{3}}$.",
    difficulty: "Easy",
    topic: "Projection & Unit Vectors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-24",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The scalar components of the vector with initial point $(2, 1, -3)$ and terminal point $(-5, 7, 4)$ are:",
    options: ["$7, -6, -7$", "$-3, 8, 1$", "$-7, 6, 1$", "$-7, 6, 7$"],
    correctIndex: 3,
    explanation: "Subtracting initial coordinates from terminal coordinates gives $(-5 - 2, 7 - 1, 4 - (-3)) = (-7, 6, 7)$.",
    difficulty: "Easy",
    topic: "Projection & Unit Vectors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-25",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $|\\vec{a}| = 2$, $|\\vec{b}| = 7$, and $|\\vec{a} \\times \\vec{b}| = 7$, then the acute angle between $\\vec{a}$ and $\\vec{b}$ is:",
    options: ["$\\frac{\\pi}{6}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{2}$"],
    correctIndex: 0,
    explanation: "Using $|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta$, we have $\\sin\\theta = \\frac{7}{2 \\times 7} = \\frac{1}{2}$, so the acute angle is $\\theta = \\frac{\\pi}{6}$.",
    difficulty: "Easy",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-26",
    subject: "mathematics",
    chapterId: "math-10",
    question: "For any two vectors $\\vec{a}$ and $\\vec{b}$, the expression $(\\vec{a} - \\vec{b}) \\times (\\vec{a} + \\vec{b})$ is equal to:",
    options: ["$\\vec{0}$", "$2(\\vec{a} \\times \\vec{b})$", "$2(\\vec{b} \\times \\vec{a})$", "$\\vec{a} \\times \\vec{b}$"],
    correctIndex: 1,
    explanation: "Expanding gives $\\vec{a} \\times \\vec{a} + \\vec{a} \\times \\vec{b} - \\vec{b} \\times \\vec{a} - \\vec{b} \\times \\vec{b} = \\vec{0} + \\vec{a} \\times \\vec{b} + \\vec{a} \\times \\vec{b} - \\vec{0} = 2(\\vec{a} \\times \\vec{b})$.",
    difficulty: "Easy",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-27",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The area of the parallelogram whose adjacent sides are $\\vec{a} = 3\\hat{i} + \\hat{j} + 2\\hat{k}$ and $\\vec{b} = 2\\hat{i} - 2\\hat{j} + 4\\hat{k}$ is (in sq. units):",
    options: ["$4\\sqrt{3}$", "$8$", "$8\\sqrt{3}$", "$16\\sqrt{3}$"],
    correctIndex: 2,
    explanation: "We compute $\\vec{a} \\times \\vec{b} = (4 + 4)\\hat{i} - (12 - 4)\\hat{j} + (-6 - 2)\\hat{k} = 8\\hat{i} - 8\\hat{j} - 8\\hat{k}$. Thus Area $= |\\vec{a} \\times \\vec{b}| = \\sqrt{64 + 64 + 64} = 8\\sqrt{3}$ sq. units.",
    difficulty: "Easy",
    topic: "Area of Triangle & Parallelogram",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-28",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a} = 5\\hat{i} - \\hat{j} - 3\\hat{k}$ and $\\vec{b} = \\hat{i} + 3\\hat{j} - 5\\hat{k}$, then the angle between $\\vec{a} + \\vec{b}$ and $\\vec{a} - \\vec{b}$ is:",
    options: ["$\\frac{\\pi}{4}$", "$\\frac{\\pi}{3}$", "$0$", "$\\frac{\\pi}{2}$"],
    correctIndex: 3,
    explanation: "Here $|\\vec{a}| = \\sqrt{25 + 1 + 9} = \\sqrt{35}$ and $|\\vec{b}| = \\sqrt{1 + 9 + 25} = \\sqrt{35}$. Therefore $(\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2 = 0$, so the vectors are perpendicular and the angle is $\\frac{\\pi}{2}$.",
    difficulty: "Moderate",
    topic: "Dot & Cross Product",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-29",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The vector projection of $\\vec{a} = 4\\hat{i} - \\hat{j} + 3\\hat{k}$ on $\\vec{b} = 2\\hat{i} + 2\\hat{j} - \\hat{k}$ is:",
    options: [
      "$\\frac{2}{3}\\hat{i} + \\frac{2}{3}\\hat{j} - \\frac{1}{3}\\hat{k}$",
      "$\\frac{4}{3}\\hat{i} + \\frac{4}{3}\\hat{j} - \\frac{2}{3}\\hat{k}$",
      "$2\\hat{i} + 2\\hat{j} - \\hat{k}$",
      "$\\frac{1}{3}\\hat{i} + \\frac{1}{3}\\hat{j} - \\frac{1}{6}\\hat{k}$"
    ],
    correctIndex: 0,
    explanation: "The vector projection of $\\vec{a}$ on $\\vec{b}$ is $\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|^2}\\vec{b} = \\frac{8 - 2 - 3}{4 + 4 + 1}(2\\hat{i} + 2\\hat{j} - \\hat{k}) = \\frac{1}{3}(2\\hat{i} + 2\\hat{j} - \\hat{k}) = \\frac{2}{3}\\hat{i} + \\frac{2}{3}\\hat{j} - \\frac{1}{3}\\hat{k}$.",
    difficulty: "Moderate",
    topic: "Projection & Unit Vectors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-30",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a}$ is a unit vector and $(\\vec{x} - \\vec{a}) \\cdot (\\vec{x} + \\vec{a}) = 8$, then $|\\vec{x}|$ equals:",
    options: ["$9$", "$3$", "$\\sqrt{7}$", "$2\\sqrt{2}$"],
    correctIndex: 1,
    explanation: "Expanding gives $|\\vec{x}|^2 - |\\vec{a}|^2 = 8$. Since $|\\vec{a}| = 1$, $|\\vec{x}|^2 = 9 \\implies |\\vec{x}| = 3$.",
    difficulty: "Moderate",
    topic: "Dot & Cross Product",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-31",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $|\\vec{a} \\times \\vec{b}|^2 + |\\vec{a} \\cdot \\vec{b}|^2 = 144$ and $|\\vec{a}| = 4$, then $|\\vec{b}|$ equals:",
    options: ["$9$", "$6$", "$3$", "$4$"],
    correctIndex: 2,
    explanation: "By Lagrange's identity, $|\\vec{a} \\times \\vec{b}|^2 + |\\vec{a} \\cdot \\vec{b}|^2 = |\\vec{a}|^2|\\vec{b}|^2 = 144$. Since $|\\vec{a}| = 4$, $16|\\vec{b}|^2 = 144 \\implies |\\vec{b}|^2 = 9 \\implies |\\vec{b}| = 3$.",
    difficulty: "Moderate",
    topic: "Dot & Cross Product",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-32",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The points $A(1, 2, 7)$, $B(2, 6, 3)$, and $C(3, 10, k)$ are collinear if $k$ equals:",
    options: ["$1$", "$-3$", "$3$", "$-1$"],
    correctIndex: 3,
    explanation: "We have $\\vec{AB} = \\hat{i} + 4\\hat{j} - 4\\hat{k}$ and $\\vec{BC} = \\hat{i} + 4\\hat{j} + (k - 3)\\hat{k}$. Collinearity requires $\\frac{1}{1} = \\frac{4}{4} = \\frac{k - 3}{-4} \\implies k - 3 = -4 \\implies k = -1$.",
    difficulty: "Moderate",
    topic: "Projection & Unit Vectors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-33",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The position vector of the point $R$ dividing the join of $P(\\hat{i} + 2\\hat{j} - \\hat{k})$ and $Q(-\\hat{i} + \\hat{j} + \\hat{k})$ externally in the ratio $2 : 1$ is:",
    options: [
      "$-3\\hat{i} + 3\\hat{k}$",
      "$-\\hat{i} + 4\\hat{j} - \\hat{k}$",
      "$3\\hat{i} - 3\\hat{k}$",
      "$-\\frac{1}{3}\\hat{i} + \\frac{4}{3}\\hat{j} + \\frac{1}{3}\\hat{k}$"
    ],
    correctIndex: 0,
    explanation: "By the external section formula, $\\vec{r} = \\frac{2\\vec{q} - 1\\vec{p}}{2 - 1} = 2(-\\hat{i} + \\hat{j} + \\hat{k}) - (\\hat{i} + 2\\hat{j} - \\hat{k}) = -3\\hat{i} + 3\\hat{k}$.",
    difficulty: "Moderate",
    topic: "Projection & Unit Vectors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-34",
    subject: "mathematics",
    chapterId: "math-10",
    question: "Let $\\vec{a} = 2\\hat{i} + \\hat{j} - 2\\hat{k}$ and $\\vec{b} = \\hat{i} + \\hat{j}$. If $\\vec{c}$ is a vector such that $\\vec{a} \\cdot \\vec{c} = |\\vec{c}|$, $|\\vec{c} - \\vec{a}| = 2\\sqrt{2}$, and the angle between $\\vec{a} \\times \\vec{b}$ and $\\vec{c}$ is $30^\\circ$, then $|(\\vec{a} \\times \\vec{b}) \\times \\vec{c}|$ equals:",
    options: ["$3$", "$\\frac{3}{2}$", "$\\frac{3\\sqrt{3}}{2}$", "$2$"],
    correctIndex: 1,
    explanation: "Since $|\\vec{a}| = 3$, $|\\vec{c} - \\vec{a}|^2 = 8 \\implies |\\vec{c}|^2 + 9 - 2|\\vec{c}| = 8 \\implies (|\\vec{c}| - 1)^2 = 0 \\implies |\\vec{c}| = 1$. Also $\\vec{a} \\times \\vec{b} = 2\\hat{i} - 2\\hat{j} + \\hat{k}$ has magnitude $3$. Thus $|(\\vec{a} \\times \\vec{b}) \\times \\vec{c}| = 3 \\cdot 1 \\cdot \\sin 30^\\circ = \\frac{3}{2}$.",
    difficulty: "Moderate",
    topic: "Dot & Cross Product",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-35",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a} = \\hat{i} + \\hat{j} + \\hat{k}$, $\\vec{b} = 2\\hat{i} - \\hat{j} + 3\\hat{k}$, and $\\vec{c} = \\hat{i} - 2\\hat{j} + \\hat{k}$, then a unit vector parallel to $2\\vec{a} - \\vec{b} + 3\\vec{c}$ is:",
    options: [
      "$\\frac{3\\hat{i} + 3\\hat{j} + 2\\hat{k}}{\\sqrt{22}}$",
      "$\\frac{3\\hat{i} - 3\\hat{j} - 2\\hat{k}}{\\sqrt{22}}$",
      "$\\frac{3\\hat{i} - 3\\hat{j} + 2\\hat{k}}{\\sqrt{22}}$",
      "$\\frac{3\\hat{i} - 3\\hat{j} + 2\\hat{k}}{22}$"
    ],
    correctIndex: 2,
    explanation: "Computing $2\\vec{a} - \\vec{b} + 3\\vec{c} = 3\\hat{i} - 3\\hat{j} + 2\\hat{k}$, its magnitude is $\\sqrt{9 + 9 + 4} = \\sqrt{22}$. Dividing by $\\sqrt{22}$ gives $\\frac{3\\hat{i} - 3\\hat{j} + 2\\hat{k}}{\\sqrt{22}}$.",
    difficulty: "Moderate",
    topic: "Projection & Unit Vectors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-36",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\theta \\in [0, \\pi]$ is the angle between two non-zero vectors $\\vec{a}$ and $\\vec{b}$, then $\\vec{a} \\cdot \\vec{b} \\ge |\\vec{a} \\times \\vec{b}|$ holds if and only if:",
    options: [
      "$0 \\le \\theta \\le \\frac{\\pi}{2}$",
      "$\\frac{\\pi}{4} \\le \\theta \\le \\frac{\\pi}{2}$",
      "$\\frac{\\pi}{4} \\le \\theta \\le \\pi$",
      "$0 \\le \\theta \\le \\frac{\\pi}{4}$"
    ],
    correctIndex: 3,
    explanation: "The inequality $|\\vec{a}||\\vec{b}|\\cos\\theta \\ge |\\vec{a}||\\vec{b}|\\sin\\theta$ requires $\\cos\\theta \\ge \\sin\\theta \\ge 0$, which holds for $\\theta \\in \\left[0, \\frac{\\pi}{4}\\right]$.",
    difficulty: "Moderate",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-37",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The area of the triangle with vertices $A(1, 2, 3)$, $B(2, -1, 4)$, and $C(4, 5, -1)$ is (in sq. units):",
    options: [
      "$\\frac{\\sqrt{274}}{2}$",
      "$\\sqrt{274}$",
      "$\\frac{\\sqrt{270}}{2}$",
      "$\\frac{\\sqrt{265}}{2}$"
    ],
    correctIndex: 0,
    explanation: "We have $\\vec{AB} = \\hat{i} - 3\\hat{j} + \\hat{k}$ and $\\vec{AC} = 3\\hat{i} + 3\\hat{j} - 4\\hat{k}$. Then $\\vec{AB} \\times \\vec{AC} = 9\\hat{i} + 7\\hat{j} + 12\\hat{k}$, so Area $= \\frac{1}{2}\\sqrt{81 + 49 + 144} = \\frac{\\sqrt{274}}{2}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area of Triangle & Parallelogram",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-38",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a}$ and $\\vec{b}$ are unit vectors such that $\\vec{a} + 2\\vec{b}$ and $5\\vec{a} - 4\\vec{b}$ are perpendicular, then the angle between $\\vec{a}$ and $\\vec{b}$ is:",
    options: ["$\\frac{\\pi}{6}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{4}$", "$\\frac{2\\pi}{3}$"],
    correctIndex: 1,
    explanation: "Setting $(\\vec{a} + 2\\vec{b}) \\cdot (5\\vec{a} - 4\\vec{b}) = 0$ gives $5|\\vec{a}|^2 + 6\\vec{a}\\cdot\\vec{b} - 8|\\vec{b}|^2 = 5 + 6\\cos\\theta - 8 = 0 \\implies \\cos\\theta = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{3}$.",
    difficulty: "Moderate",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-39",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The angle between the vectors $\\vec{a} = \\hat{i} - 2\\hat{j} + 3\\hat{k}$ and $\\vec{b} = 3\\hat{i} - 2\\hat{j} + \\hat{k}$ is:",
    options: [
      "$\\cos^{-1}\\left(\\frac{3}{7}\\right)$",
      "$\\cos^{-1}\\left(\\frac{10}{7}\\right)$",
      "$\\cos^{-1}\\left(\\frac{5}{7}\\right)$",
      "$\\cos^{-1}\\left(\\frac{4}{7}\\right)$"
    ],
    correctIndex: 2,
    explanation: "Here $\\vec{a}\\cdot\\vec{b} = 3 + 4 + 3 = 10$ and $|\\vec{a}| = |\\vec{b}| = \\sqrt{1 + 4 + 9} = \\sqrt{14}$. Thus $\\cos\\theta = \\frac{10}{14} = \\frac{5}{7} \\implies \\theta = \\cos^{-1}\\left(\\frac{5}{7}\\right)$.",
    difficulty: "Moderate",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-40",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a} = \\hat{i} + \\hat{j} + \\hat{k}$ and $\\vec{b} = \\hat{j} - \\hat{k}$, then a vector $\\vec{c}$ such that $\\vec{a} \\times \\vec{c} = \\vec{b}$ and $\\vec{a} \\cdot \\vec{c} = 3$ is:",
    options: [
      "$\\frac{2}{3}\\hat{i} + \\frac{5}{3}\\hat{j} + \\frac{2}{3}\\hat{k}$",
      "$\\frac{5}{3}\\hat{i} + \\frac{2}{3}\\hat{j} - \\frac{2}{3}\\hat{k}$",
      "$5\\hat{i} + 2\\hat{j} + 2\\hat{k}$",
      "$\\frac{5}{3}\\hat{i} + \\frac{2}{3}\\hat{j} + \\frac{2}{3}\\hat{k}$"
    ],
    correctIndex: 3,
    explanation: "Let $\\vec{c} = x\\hat{i} + y\\hat{j} + z\\hat{k}$. From $\\vec{a} \\times \\vec{c} = (z - y)\\hat{i} + (x - z)\\hat{j} + (y - x)\\hat{k} = \\hat{j} - \\hat{k}$, we get $y = z$ and $x = z + 1$. Using $x + y + z = 3$ gives $3z + 1 = 3 \\implies z = y = \\frac{2}{3}$ and $x = \\frac{5}{3}$.",
    difficulty: "Moderate",
    topic: "Dot & Cross Product",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-41",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a}, \\vec{b}, \\vec{c}$ satisfy $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ with $|\\vec{a}| = 3$, $|\\vec{b}| = 5$, and $|\\vec{c}| = 7$, then the angle between $\\vec{a}$ and $\\vec{b}$ is:",
    options: ["$\\frac{\\pi}{3}$", "$\\frac{\\pi}{6}$", "$\\frac{\\pi}{2}$", "$\\frac{2\\pi}{3}$"],
    correctIndex: 0,
    explanation: "Rewriting as $\\vec{a} + \\vec{b} = -\\vec{c}$ and squaring gives $|\\vec{a}|^2 + |\\vec{b}|^2 + 2|\\vec{a}||\\vec{b}|\\cos\\theta = |\\vec{c}|^2 \\implies 9 + 25 + 30\\cos\\theta = 49 \\implies \\cos\\theta = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{3}$.",
    difficulty: "Moderate",
    topic: "Dot & Cross Product",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-42",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{b} = 3\\hat{i} + 4\\hat{k}$ is expressed as $\\vec{b} = \\vec{b}_1 + \\vec{b}_2$, where $\\vec{b}_1$ is parallel to $\\vec{a} = \\hat{i} + \\hat{j}$ and $\\vec{b}_2$ is perpendicular to $\\vec{a}$, then $\\vec{b}_1$ is:",
    options: [
      "$3\\hat{i} + 3\\hat{j}$",
      "$\\frac{3}{2}\\hat{i} + \\frac{3}{2}\\hat{j}$",
      "$\\frac{3}{2}\\hat{i} - \\frac{3}{2}\\hat{j}$",
      "$\\frac{3}{4}\\hat{i} + \\frac{3}{4}\\hat{j}$"
    ],
    correctIndex: 1,
    explanation: "The component $\\vec{b}_1$ parallel to $\\vec{a}$ is the vector projection $\\frac{\\vec{b}\\cdot\\vec{a}}{|\\vec{a}|^2}\\vec{a} = \\frac{3}{2}(\\hat{i} + \\hat{j}) = \\frac{3}{2}\\hat{i} + \\frac{3}{2}\\hat{j}$.",
    difficulty: "Moderate",
    topic: "Projection & Unit Vectors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-43",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a}, \\vec{b}, \\vec{c}$ are mutually perpendicular vectors of equal magnitude, then the angle that $\\vec{a} + \\vec{b} + \\vec{c}$ makes with each of $\\vec{a}, \\vec{b}, \\vec{c}$ is:",
    options: [
      "$\\cos^{-1}\\left(\\frac{1}{3}\\right)$",
      "$\\frac{\\pi}{4}$",
      "$\\cos^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)$",
      "$\\frac{\\pi}{3}$"
    ],
    correctIndex: 2,
    explanation: "Let $|\\vec{a}| = |\\vec{b}| = |\\vec{c}| = \\lambda$. Then $|\\vec{a} + \\vec{b} + \\vec{c}| = \\sqrt{3}\\lambda$ and $(\\vec{a} + \\vec{b} + \\vec{c})\\cdot\\vec{a} = \\lambda^2$. Thus $\\cos\\theta = \\frac{\\lambda^2}{(\\sqrt{3}\\lambda)\\lambda} = \\frac{1}{\\sqrt{3}} \\implies \\theta = \\cos^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)$.",
    difficulty: "Tricky",
    topic: "Dot & Cross Product",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-44",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a} \\times \\vec{b} = \\vec{c} \\times \\vec{d}$ and $\\vec{a} \\times \\vec{c} = \\vec{b} \\times \\vec{d}$ with $\\vec{a} \\neq \\vec{d}$ and $\\vec{b} \\neq \\vec{c}$, then $\\vec{a} - \\vec{d}$ and $\\vec{b} - \\vec{c}$ are:",
    options: ["Perpendicular", "Unit vectors", "Equal", "Parallel"],
    correctIndex: 3,
    explanation: "Subtracting the two equations gives $\\vec{a} \\times (\\vec{b} - \\vec{c}) = (\\vec{c} - \\vec{b}) \\times \\vec{d} = \\vec{d} \\times (\\vec{b} - \\vec{c}) \\implies (\\vec{a} - \\vec{d}) \\times (\\vec{b} - \\vec{c}) = \\vec{0}$. Since both difference vectors are non-zero, they are parallel.",
    difficulty: "Tricky",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-45",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ with $|\\vec{a}| = 3$, $|\\vec{b}| = 4$, and $|\\vec{c}| = 5$, then the value of $\\vec{a} \\cdot \\vec{b} + \\vec{b} \\cdot \\vec{c} + \\vec{c} \\cdot \\vec{a}$ is:",
    options: ["$-25$", "$25$", "$-50$", "$0$"],
    correctIndex: 0,
    explanation: "Squaring $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ gives $|\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0 \\implies 9 + 16 + 25 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0$, giving $-25$.",
    difficulty: "Tricky",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-46",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a}, \\vec{b}, \\vec{c}$ are unit vectors such that $\\vec{a} \\cdot \\vec{b} = \\vec{a} \\cdot \\vec{c} = 0$ and the angle between $\\vec{b}$ and $\\vec{c}$ is $\\frac{\\pi}{6}$, then $\\vec{a}$ is equal to:",
    options: [
      "$\\pm (\\vec{b} \\times \\vec{c})$",
      "$\\pm 2(\\vec{b} \\times \\vec{c})$",
      "$\\pm \\frac{1}{2}(\\vec{b} \\times \\vec{c})$",
      "$\\pm \\frac{2}{\\sqrt{3}}(\\vec{b} \\times \\vec{c})$"
    ],
    correctIndex: 1,
    explanation: "Since $\\vec{a} \\perp \\vec{b}$ and $\\vec{a} \\perp \\vec{c}$, we have $\\vec{a} = \\lambda(\\vec{b} \\times \\vec{c})$. Taking magnitudes gives $1 = |\\lambda||\\vec{b}||\\vec{c}|\\sin\\frac{\\pi}{6} = |\\lambda|\\cdot\\frac{1}{2} \\implies |\\lambda| = 2 \\implies \\vec{a} = \\pm 2(\\vec{b} \\times \\vec{c})$.",
    difficulty: "Tricky",
    topic: "Dot & Cross Product",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-10-47",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\hat{p}$ and $\\hat{q}$ are unit vectors inclined at an angle of $30^\\circ$, then the area of the parallelogram having $\\vec{a} = \\hat{p} + 2\\hat{q}$ and $\\vec{b} = 2\\hat{p} + \\hat{q}$ as its diagonals is (in sq. units):",
    options: ["$\\frac{3}{2}$", "$\\frac{3\\sqrt{3}}{4}$", "$\\frac{3}{4}$", "$\\frac{1}{4}$"],
    correctIndex: 2,
    explanation: "Area $= \\frac{1}{2}|\\vec{a} \\times \\vec{b}| = \\frac{1}{2}|(\\hat{p} + 2\\hat{q}) \\times (2\\hat{p} + \\hat{q})| = \\frac{1}{2}|-3(\\hat{p} \\times \\hat{q})| = \\frac{3}{2}(1)(1)\\sin 30^\\circ = \\frac{3}{4}$ sq. units.",
    difficulty: "Tricky",
    topic: "Area of Triangle & Parallelogram",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-48",
    subject: "mathematics",
    chapterId: "math-10",
    question: "Let $|\\vec{a}| = 1$, $|\\vec{b}| = 4$, and $\\vec{a} \\cdot \\vec{b} = 2$. If $\\vec{c} = 2(\\vec{a} \\times \\vec{b}) - 3\\vec{b}$, then the angle between $\\vec{b}$ and $\\vec{c}$ is:",
    options: ["$\\frac{\\pi}{6}$", "$\\frac{2\\pi}{3}$", "$\\frac{3\\pi}{4}$", "$\\frac{5\\pi}{6}$"],
    correctIndex: 3,
    explanation: "We have $|\\vec{a} \\times \\vec{b}|^2 = 1(16) - 4 = 12$. Since $(\\vec{a} \\times \\vec{b}) \\perp \\vec{b}$, $\\vec{b} \\cdot \\vec{c} = -3|\\vec{b}|^2 = -48$ and $|\\vec{c}|^2 = 4(12) + 9(16) = 192 \\implies |\\vec{c}| = 8\\sqrt{3}$. Hence $\\cos\\theta = \\frac{-48}{4 \\cdot 8\\sqrt{3}} = -\\frac{\\sqrt{3}}{2} \\implies \\theta = \\frac{5\\pi}{6}$.",
    difficulty: "Tricky",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-49",
    subject: "mathematics",
    chapterId: "math-10",
    question: "Let $\\vec{u} = \\hat{i} + \\hat{j}$, $\\vec{v} = \\hat{i} - \\hat{j}$, and $\\vec{w} = \\hat{i} + 2\\hat{j} + 3\\hat{k}$. If $\\hat{n}$ is a unit vector such that $\\vec{u} \\cdot \\hat{n} = 0$ and $\\vec{v} \\cdot \\hat{n} = 0$, then $|\\vec{w} \\cdot \\hat{n}|$ equals:",
    options: ["$3$", "$1$", "$2$", "$\\sqrt{14}$"],
    correctIndex: 0,
    explanation: "Since $\\hat{n}$ is perpendicular to both $\\hat{i} + \\hat{j}$ and $\\hat{i} - \\hat{j}$, $\\hat{n}$ is parallel to $(\\hat{i} + \\hat{j}) \\times (\\hat{i} - \\hat{j}) = -2\\hat{k}$, so $\\hat{n} = \\pm\\hat{k}$. Therefore $|\\vec{w} \\cdot \\hat{n}| = |\\pm 3| = 3$.",
    difficulty: "Tricky",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-10-50",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a}, \\vec{b}, \\vec{c}$ are unit vectors satisfying $|\\vec{a} - \\vec{b}|^2 + |\\vec{b} - \\vec{c}|^2 + |\\vec{c} - \\vec{a}|^2 = 9$, then $|2\\vec{a} + 5\\vec{b} + 5\\vec{c}|$ equals:",
    options: ["$2$", "$3$", "$5$", "$12$"],
    correctIndex: 1,
    explanation: "Expanding gives $3(|\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2) - |\\vec{a} + \\vec{b} + \\vec{c}|^2 = 9 \\implies 9 - |\\vec{a} + \\vec{b} + \\vec{c}|^2 = 9 \\implies \\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$. Substituting $\\vec{b} + \\vec{c} = -\\vec{a}$ yields $|2\\vec{a} + 5(-\\vec{a})| = |-3\\vec{a}| = 3$.",
    difficulty: "Tricky",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027"
  }
];
