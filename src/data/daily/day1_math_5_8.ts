import { Question } from '../../types/exam';

export const DAY1_MATH_5_8: Question[] = [
  // ==========================================
  // Chapter 5: Continuity and Differentiability (math-5)
  // ==========================================
  {
    id: "D1-MATH-05-01",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If the function $f(x) = \\begin{cases} \\dfrac{\\sin 5x}{3x}, & x \\neq 0 \\\\ k, & x = 0 \\end{cases}$ is continuous at $x = 0$, then the value of $k$ is:",
    options: ["$\\dfrac{3}{5}$", "$\\dfrac{5}{3}$", "$5$", "$0$"],
    correctIndex: 1,
    explanation: "For continuity at $x = 0$, $k = \\lim_{x \\to 0} \\dfrac{\\sin 5x}{3x} = \\dfrac{5}{3} \\lim_{x \\to 0} \\dfrac{\\sin 5x}{5x} = \\dfrac{5}{3} \\cdot 1 = \\dfrac{5}{3}$.",
    difficulty: "Easy",
    topic: "Continuity at a Point",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-02",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = \\dfrac{x^2 - 9}{x - 3}$ for $x \\neq 3$ is continuous at $x = 3$, then $f(3)$ equals:",
    options: ["$3$", "$9$", "$6$", "$0$"],
    correctIndex: 2,
    explanation: "For continuity at $x = 3$, $f(3) = \\lim_{x \\to 3} \\dfrac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6$.",
    difficulty: "Easy",
    topic: "Continuity at a Point",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-03",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The function $f(x) = \\begin{cases} \\dfrac{k \\cos x}{\\pi - 2x}, & x \\neq \\dfrac{\\pi}{2} \\\\ 3, & x = \\dfrac{\\pi}{2} \\end{cases}$ is continuous at $x = \\dfrac{\\pi}{2}$. The value of $k$ is:",
    options: ["$6$", "$3$", "$-6$", "$\\dfrac{3}{2}$"],
    correctIndex: 0,
    explanation: "Put $x = \\dfrac{\\pi}{2} + h$. As $x \\to \\dfrac{\\pi}{2}$, $h \\to 0$. Then $\\lim_{h \\to 0} \\dfrac{k\\cos(\\frac{\\pi}{2}+h)}{-2h} = \\lim_{h \\to 0} \\dfrac{-k\\sin h}{-2h} = \\dfrac{k}{2}$. Setting $\\dfrac{k}{2} = 3$ gives $k = 6$.",
    difficulty: "Moderate",
    topic: "Continuity at a Point",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-04",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The function $f(x) = |x - 2| + |x - 5|$ is:",
    options: [
      "discontinuous at $x = 2$ and $x = 5$",
      "differentiable at $x = 2$ but not at $x = 5$",
      "differentiable everywhere on $\\mathbb{R}$",
      "continuous everywhere on $\\mathbb{R}$ but not differentiable at $x = 2$ and $x = 5$"
    ],
    correctIndex: 3,
    explanation: "Sum of continuous modulus functions is continuous everywhere on $\\mathbb{R}$. However, sharp corners occur at $x = 2$ and $x = 5$ where the left-hand and right-hand derivatives differ, so $f$ is not differentiable at $x = 2, 5$.",
    difficulty: "Moderate",
    topic: "Continuity and Differentiability",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-05",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The number of points of discontinuity of the greatest integer function $f(x) = [x]$ in the open interval $(0, 4)$ is:",
    options: ["$4$", "$2$", "$3$", "infinitely many"],
    correctIndex: 2,
    explanation: "The greatest integer function $[x]$ is discontinuous at every integer. The integers strictly inside $(0, 4)$ are $1, 2, 3$, so there are $3$ points of discontinuity.",
    difficulty: "Tricky",
    topic: "Discontinuity of Greatest Integer Function",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-06",
    subject: "mathematics",
    chapterId: "math-5",
    question: "Let $f(x) = \\dfrac{1 - \\cos 4x}{x^2}$ for $x \\neq 0$. If $f(x)$ is continuous at $x = 0$, then $f(0) =$",
    options: ["$8$", "$4$", "$2$", "$16$"],
    correctIndex: 0,
    explanation: "$f(0) = \\lim_{x \\to 0} \\dfrac{1 - \\cos 4x}{x^2} = \\lim_{x \\to 0} \\dfrac{2\\sin^2 2x}{x^2} = 2 \\cdot 4 \\lim_{x \\to 0} \\left(\\dfrac{\\sin 2x}{2x}\\right)^2 = 8$.",
    difficulty: "Easy",
    topic: "Continuity at a Point",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-07",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = \\begin{cases} ax + 1, & x \\le 3 \\\\ bx + 3, & x > 3 \\end{cases}$ is continuous at $x = 3$, then the relation between $a$ and $b$ is:",
    options: ["$a + b = \\dfrac{2}{3}$", "$a - b = \\dfrac{2}{3}$", "$3a - 3b = 4$", "$a - b = 2$"],
    correctIndex: 1,
    explanation: "Left-hand limit $= 3a + 1$ and right-hand limit $= 3b + 3$. For continuity at $x = 3$, $3a + 1 = 3b + 3 \\implies 3(a - b) = 2 \\implies a - b = \\dfrac{2}{3}$.",
    difficulty: "Moderate",
    topic: "Continuity of Piecewise Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-08",
    subject: "mathematics",
    chapterId: "math-5",
    question: "Consider $f(x) = x|x|$. At $x = 0$, the function $f$ is:",
    options: [
      "discontinuous",
      "continuous but not differentiable",
      "differentiable with $f'(0) = 1$",
      "differentiable with $f'(0) = 0$"
    ],
    correctIndex: 3,
    explanation: "For $x \\ge 0$, $f(x) = x^2$ so $R f'(0) = 0$. For $x < 0$, $f(x) = -x^2$ so $L f'(0) = 0$. Since $L f'(0) = R f'(0) = 0$, $f$ is differentiable at $x = 0$ with $f'(0) = 0$.",
    difficulty: "Tricky",
    topic: "Differentiability at a Point",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-09",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The derivative of $\\sin(x^2 + 5)$ with respect to $x$ is:",
    options: [
      "$\\cos(x^2 + 5)$",
      "$2\\cos(x^2 + 5)$",
      "$2x\\cos(x^2 + 5)$",
      "$-2x\\cos(x^2 + 5)$"
    ],
    correctIndex: 2,
    explanation: "By the chain rule, $\\dfrac{d}{dx}[\\sin(x^2 + 5)] = \\cos(x^2 + 5) \\cdot \\dfrac{d}{dx}(x^2 + 5) = 2x\\cos(x^2 + 5)$.",
    difficulty: "Easy",
    topic: "Chain Rule",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-10",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\sec(\\tan\\sqrt{x})$ for $x > 0$, then $\\dfrac{dy}{dx}$ is:",
    options: [
      "$\\dfrac{\\sec(\\tan\\sqrt{x})\\tan(\\tan\\sqrt{x})\\sec^2\\sqrt{x}}{2\\sqrt{x}}$",
      "$\\sec(\\tan\\sqrt{x})\\tan(\\tan\\sqrt{x})\\sec^2\\sqrt{x}$",
      "$\\dfrac{\\sec(\\tan\\sqrt{x})\\sec^2\\sqrt{x}}{2\\sqrt{x}}$",
      "$\\dfrac{\\tan(\\tan\\sqrt{x})\\sec^2\\sqrt{x}}{\\sqrt{x}}$"
    ],
    correctIndex: 0,
    explanation: "Applying the chain rule three times: $\\dfrac{dy}{dx} = \\sec(\\tan\\sqrt{x})\\tan(\\tan\\sqrt{x}) \\cdot \\sec^2\\sqrt{x} \\cdot \\dfrac{1}{2\\sqrt{x}}$.",
    difficulty: "Easy",
    topic: "Chain Rule",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-11",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\tan^{-1}\\left(\\dfrac{3x - x^3}{1 - 3x^2}\\right)$ where $-\\dfrac{1}{\\sqrt{3}} < x < \\dfrac{1}{\\sqrt{3}}$, then $\\dfrac{dy}{dx}$ equals:",
    options: ["$\\dfrac{1}{1 + x^2}$", "$\\dfrac{3}{1 + x^2}$", "$\\dfrac{3}{1 - x^2}$", "$-\\dfrac{3}{1 + x^2}$"],
    correctIndex: 1,
    explanation: "Let $x = \\tan\\theta$ with $\\theta \\in (-\\frac{\\pi}{6}, \\frac{\\pi}{6})$. Then $3\\theta \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$ and $y = \\tan^{-1}(\\tan 3\\theta) = 3\\theta = 3\\tan^{-1}x$. Hence $\\dfrac{dy}{dx} = \\dfrac{3}{1 + x^2}$.",
    difficulty: "Moderate",
    topic: "Derivatives of Inverse Trigonometric Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-12",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\sin^{-1}\\left(\\dfrac{2x}{1 + x^2}\\right)$ for $x > 1$, then $\\dfrac{dy}{dx}$ is:",
    options: ["$\\dfrac{2}{1 + x^2}$", "$\\dfrac{1}{1 + x^2}$", "$-\\dfrac{1}{1 + x^2}$", "$-\\dfrac{2}{1 + x^2}$"],
    correctIndex: 3,
    explanation: "Put $x = \\tan\\theta$. Since $x > 1$, $\\theta \\in (\\frac{\\pi}{4}, \\frac{\\pi}{2})$, so $2\\theta \\in (\\frac{\\pi}{2}, \\pi)$. Thus $\\sin^{-1}(\\sin 2\\theta) = \\pi - 2\\theta = \\pi - 2\\tan^{-1}x$, giving $\\dfrac{dy}{dx} = -\\dfrac{2}{1 + x^2}$.",
    difficulty: "Moderate",
    topic: "Derivatives of Inverse Trigonometric Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-13",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\tan^{-1}\\left(\\dfrac{\\cos x - \\sin x}{\\cos x + \\sin x}\\right)$ for $-\\dfrac{\\pi}{4} < x < \\dfrac{3\\pi}{4}$, then $\\dfrac{dy}{dx}$ is:",
    options: ["$-1$", "$1$", "$\\dfrac{1}{2}$", "$0$"],
    correctIndex: 0,
    explanation: "Dividing numerator and denominator by $\\cos x$ (or rewriting as $\\tan(\\frac{\\pi}{4} - x)$), since $-\\frac{\\pi}{2} < \\frac{\\pi}{4} - x < \\frac{\\pi}{2}$, we get $y = \\dfrac{\\pi}{4} - x$. Therefore $\\dfrac{dy}{dx} = -1$.",
    difficulty: "Moderate",
    topic: "Derivatives of Inverse Trigonometric Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-14",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $2x + 3y = \\sin y$, then $\\dfrac{dy}{dx}$ is:",
    options: [
      "$\\dfrac{2}{3 - \\cos y}$",
      "$\\dfrac{3}{\\cos y - 2}$",
      "$\\dfrac{2}{\\cos y - 3}$",
      "$-\\dfrac{2}{\\cos y + 3}$"
    ],
    correctIndex: 2,
    explanation: "Differentiating both sides with respect to $x$: $2 + 3\\dfrac{dy}{dx} = \\cos y \\dfrac{dy}{dx} \\implies (\\cos y - 3)\\dfrac{dy}{dx} = 2 \\implies \\dfrac{dy}{dx} = \\dfrac{2}{\\cos y - 3}$.",
    difficulty: "Easy",
    topic: "Implicit Differentiation",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-15",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x^2 + xy + y^2 = 100$, then the value of $\\dfrac{dy}{dx}$ at the point $(0, 10)$ is:",
    options: ["$\\dfrac{1}{2}$", "$-\\dfrac{1}{2}$", "$-2$", "$0$"],
    correctIndex: 1,
    explanation: "Differentiating implicitly: $2x + y + x\\dfrac{dy}{dx} + 2y\\dfrac{dy}{dx} = 0 \\implies \\dfrac{dy}{dx} = -\\dfrac{2x + y}{x + 2y}$. Substituting $(0, 10)$ yields $-\\dfrac{10}{20} = -\\dfrac{1}{2}$.",
    difficulty: "Moderate",
    topic: "Implicit Differentiation",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-16",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $\\sin^2 y + \\cos(xy) = \\pi$, then $\\dfrac{dy}{dx}$ equals:",
    options: [
      "$\\dfrac{x\\sin(xy)}{\\sin 2y - y\\sin(xy)}$",
      "$\\dfrac{y\\sin(xy)}{\\sin 2y + x\\sin(xy)}$",
      "$-\\dfrac{y\\sin(xy)}{\\sin 2y - x\\sin(xy)}$",
      "$\\dfrac{y\\sin(xy)}{\\sin 2y - x\\sin(xy)}$"
    ],
    correctIndex: 3,
    explanation: "Differentiating: $2\\sin y \\cos y \\dfrac{dy}{dx} - \\sin(xy)\\left(y + x\\dfrac{dy}{dx}\\right) = 0 \\implies (\\sin 2y - x\\sin(xy))\\dfrac{dy}{dx} = y\\sin(xy)$, hence $\\dfrac{dy}{dx} = \\dfrac{y\\sin(xy)}{\\sin 2y - x\\sin(xy)}$.",
    difficulty: "Tricky",
    topic: "Implicit Differentiation",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-17",
    subject: "mathematics",
    chapterId: "math-5",
    question: "For $x > 0$, $\\dfrac{d}{dx}(\\log_{10} x)$ is equal to:",
    options: ["$\\dfrac{1}{x\\ln 10}$", "$\\dfrac{\\ln 10}{x}$", "$\\dfrac{1}{x}$", "$\\dfrac{10}{x}$"],
    correctIndex: 0,
    explanation: "Using base change, $\\log_{10} x = \\dfrac{\\ln x}{\\ln 10}$. Differentiating with respect to $x$ gives $\\dfrac{1}{x\\ln 10}$.",
    difficulty: "Easy",
    topic: "Exponential and Logarithmic Derivatives",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-18",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = e^{\\cos x}$, then the value of $\\dfrac{dy}{dx}$ at $x = \\dfrac{\\pi}{2}$ is:",
    options: ["$1$", "$e$", "$-1$", "$0$"],
    correctIndex: 2,
    explanation: "$\\dfrac{dy}{dx} = e^{\\cos x}(-\\sin x)$. At $x = \\dfrac{\\pi}{2}$, $\\cos\\frac{\\pi}{2} = 0$ and $\\sin\\frac{\\pi}{2} = 1$, so $\\dfrac{dy}{dx} = -e^0(1) = -1$.",
    difficulty: "Easy",
    topic: "Exponential and Logarithmic Derivatives",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-19",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = x^{\\sin x}$ for $x > 0$, then $\\dfrac{dy}{dx}$ is:",
    options: [
      "$x^{\\sin x}\\left(\\sin x \\ln x + \\dfrac{\\cos x}{x}\\right)$",
      "$x^{\\sin x}\\left(\\dfrac{\\sin x}{x} + \\cos x \\ln x\\right)$",
      "$\\sin x \\cdot x^{\\sin x - 1}$",
      "$x^{\\sin x}\\left(\\cos x \\ln x - \\dfrac{\\sin x}{x}\\right)$"
    ],
    correctIndex: 1,
    explanation: "Taking natural logarithm: $\\ln y = \\sin x \\ln x$. Differentiating gives $\\dfrac{1}{y}\\dfrac{dy}{dx} = \\dfrac{\\sin x}{x} + \\cos x \\ln x$, so $\\dfrac{dy}{dx} = x^{\\sin x}\\left(\\dfrac{\\sin x}{x} + \\cos x \\ln x\\right)$.",
    difficulty: "Moderate",
    topic: "Logarithmic Differentiation",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-20",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x^y = e^{x - y}$ ($x > 0$), then $\\dfrac{dy}{dx}$ equals:",
    options: [
      "$\\dfrac{\\ln x}{(1 + \\ln x)^2}$",
      "$\\dfrac{1 + \\ln x}{(\\ln x)^2}$",
      "$\\dfrac{1}{(1 + \\ln x)^2}$",
      "$\\dfrac{\\ln x}{1 + \\ln x}$"
    ],
    correctIndex: 0,
    explanation: "Taking $\\ln$ on both sides gives $y\\ln x = x - y \\implies y = \\dfrac{x}{1 + \\ln x}$. By the quotient rule, $\\dfrac{dy}{dx} = \\dfrac{(1 + \\ln x)(1) - x(1/x)}{(1 + \\ln x)^2} = \\dfrac{\\ln x}{(1 + \\ln x)^2}$.",
    difficulty: "Moderate",
    topic: "Logarithmic Differentiation",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-21",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\sqrt{\\cos x + \\sqrt{\\cos x + \\sqrt{\\cos x + \\dots \\infty}}}$, then $(2y - 1)\\dfrac{dy}{dx}$ equals:",
    options: ["$\\sin x$", "$\\cos x$", "$-\\cos x$", "$-\\sin x$"],
    correctIndex: 3,
    explanation: "Squaring gives $y^2 = \\cos x + y$. Differentiating with respect to $x$: $2y\\dfrac{dy}{dx} = -\\sin x + \\dfrac{dy}{dx} \\implies (2y - 1)\\dfrac{dy}{dx} = -\\sin x$.",
    difficulty: "Tricky",
    topic: "Implicit Differentiation",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-22",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x = a(\\theta - \\sin\\theta)$ and $y = a(1 - \\cos\\theta)$, then $\\dfrac{dy}{dx}$ at $\\theta = \\dfrac{\\pi}{2}$ is:",
    options: ["$0$", "$-1$", "$1$", "$\\dfrac{1}{2}$"],
    correctIndex: 2,
    explanation: "$\\dfrac{dy}{dx} = \\dfrac{dy/d\\theta}{dx/d\\theta} = \\dfrac{a\\sin\\theta}{a(1 - \\cos\\theta)} = \\cot\\dfrac{\\theta}{2}$. At $\\theta = \\dfrac{\\pi}{2}$, $\\dfrac{dy}{dx} = \\cot\\dfrac{\\pi}{4} = 1$.",
    difficulty: "Moderate",
    topic: "Parametric Differentiation",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-23",
    subject: "mathematics",
    chapterId: "math-5",
    question: "For the parametric curve $x = a\\cos^3 t$, $y = a\\sin^3 t$, the value of $\\dfrac{dy}{dx}$ at $t = \\dfrac{\\pi}{3}$ is:",
    options: ["$\\sqrt{3}$", "$-\\sqrt{3}$", "$-\\dfrac{1}{\\sqrt{3}}$", "$\\dfrac{1}{\\sqrt{3}}$"],
    correctIndex: 1,
    explanation: "$\\dfrac{dy}{dt} = 3a\\sin^2 t \\cos t$ and $\\dfrac{dx}{dt} = -3a\\cos^2 t \\sin t$. Thus $\\dfrac{dy}{dx} = -\\tan t$. At $t = \\dfrac{\\pi}{3}$, $\\dfrac{dy}{dx} = -\\sqrt{3}$.",
    difficulty: "Moderate",
    topic: "Parametric Differentiation",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-24",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x = a\\cos\\theta$ and $y = b\\sin\\theta$, then $\\dfrac{d^2y}{dx^2}$ at $\\theta = \\dfrac{\\pi}{4}$ is:",
    options: [
      "$-\\dfrac{2\\sqrt{2}b}{a^2}$",
      "$\\dfrac{2\\sqrt{2}b}{a^2}$",
      "$-\\dfrac{2b}{a^2}$",
      "$-\\dfrac{\\sqrt{2}b}{a}$"
    ],
    correctIndex: 0,
    explanation: "$\\dfrac{dy}{dx} = -\\dfrac{b}{a}\\cot\\theta$. Differentiating with respect to $x$: $\\dfrac{d^2y}{dx^2} = \\dfrac{b}{a}\\csc^2\\theta \\cdot \\dfrac{1}{-a\\sin\\theta} = -\\dfrac{b}{a^2}\\csc^3\\theta$. At $\\theta = \\dfrac{\\pi}{4}$, $\\csc^3\\frac{\\pi}{4} = 2\\sqrt{2}$, giving $-\\dfrac{2\\sqrt{2}b}{a^2}$.",
    difficulty: "Tricky",
    topic: "Second Order Parametric Derivatives",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-05-25",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\ln(\\ln x)$ for $x > 1$, then $\\dfrac{d^2y}{dx^2}$ is:",
    options: [
      "$\\dfrac{1 + \\ln x}{x^2(\\ln x)^2}$",
      "$-\\dfrac{1}{x^2 \\ln x}$",
      "$-\\dfrac{\\ln x}{(x\\ln x)^2}$",
      "$-\\dfrac{1 + \\ln x}{x^2(\\ln x)^2}$"
    ],
    correctIndex: 3,
    explanation: "$\\dfrac{dy}{dx} = \\dfrac{1}{x\\ln x}$. Differentiating again: $\\dfrac{d^2y}{dx^2} = -\\dfrac{\\frac{d}{dx}(x\\ln x)}{(x\\ln x)^2} = -\\dfrac{\\ln x + 1}{x^2(\\ln x)^2}$.",
    difficulty: "Easy",
    topic: "Second Order Derivatives",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-26",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = 5\\cos x - 3\\sin x$, then $\\dfrac{d^2y}{dx^2} + y$ equals:",
    options: ["$2y$", "$1$", "$0$", "$-2y$"],
    correctIndex: 2,
    explanation: "$\\dfrac{dy}{dx} = -5\\sin x - 3\\cos x$ and $\\dfrac{d^2y}{dx^2} = -5\\cos x + 3\\sin x = -y$. Hence $\\dfrac{d^2y}{dx^2} + y = 0$.",
    difficulty: "Moderate",
    topic: "Second Order Derivatives",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-27",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = (\\tan^{-1} x)^2$, then $(x^2 + 1)^2 y_2 + 2x(x^2 + 1)y_1$ equals:",
    options: ["$1$", "$2$", "$4$", "$0$"],
    correctIndex: 1,
    explanation: "Here $y_1 = \\dfrac{2\\tan^{-1}x}{1 + x^2}$, so $(1 + x^2)y_1 = 2\\tan^{-1}x$. Differentiating gives $(1 + x^2)y_2 + 2x y_1 = \\dfrac{2}{1 + x^2}$. Multiplying both sides by $(1 + x^2)$ yields $(x^2 + 1)^2 y_2 + 2x(x^2 + 1)y_1 = 2$.",
    difficulty: "Tricky",
    topic: "Second Order Derivatives",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-05-28",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = |\\cos x|$, then $f'\\left(\\dfrac{3\\pi}{4}\\right)$ is equal to:",
    options: ["$-\\dfrac{1}{\\sqrt{2}}$", "$0$", "$-1$", "$\\dfrac{1}{\\sqrt{2}}$"],
    correctIndex: 3,
    explanation: "In a neighbourhood of $x = \\dfrac{3\\pi}{4}$, $\\cos x < 0$, so $f(x) = -\\cos x$. Thus $f'(x) = \\sin x$, and $f'\\left(\\dfrac{3\\pi}{4}\\right) = \\sin\\dfrac{3\\pi}{4} = \\dfrac{1}{\\sqrt{2}}$.",
    difficulty: "Moderate",
    topic: "Differentiability of Modulus Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  // ==========================================
  // Chapter 6: Application of Derivatives (math-6)
  // ==========================================
  {
    id: "D1-MATH-06-01",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The radius of a circle is increasing uniformly at the rate of $0.7\\text{ cm/s}$. The rate of increase of its circumference is:",
    options: [
      "$1.4\\pi\\text{ cm/s}$",
      "$0.7\\pi\\text{ cm/s}$",
      "$2.8\\pi\\text{ cm/s}$",
      "$4.9\\pi\\text{ cm/s}$"
    ],
    correctIndex: 0,
    explanation: "Circumference $C = 2\\pi r$. Differentiating with respect to $t$: $\\dfrac{dC}{dt} = 2\\pi \\dfrac{dr}{dt} = 2\\pi(0.7) = 1.4\\pi\\text{ cm/s}$.",
    difficulty: "Easy",
    topic: "Rate of Change of Quantities",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-02",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The radius of a circle is increasing at the rate of $3\\text{ cm/s}$. The rate at which the area of the circle is increasing when the radius is $10\\text{ cm}$ is:",
    options: [
      "$30\\pi\\text{ cm}^2/\\text{s}$",
      "$10\\pi\\text{ cm}^2/\\text{s}$",
      "$60\\pi\\text{ cm}^2/\\text{s}$",
      "$20\\pi\\text{ cm}^2/\\text{s}$"
    ],
    correctIndex: 2,
    explanation: "Area $A = \\pi r^2$, so $\\dfrac{dA}{dt} = 2\\pi r \\dfrac{dr}{dt}$. At $r = 10\\text{ cm}$ and $\\dfrac{dr}{dt} = 3\\text{ cm/s}$, $\\dfrac{dA}{dt} = 2\\pi(10)(3) = 60\\pi\\text{ cm}^2/\\text{s}$.",
    difficulty: "Easy",
    topic: "Rate of Change of Quantities",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-03",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The volume of a cube is increasing at the rate of $9\\text{ cm}^3/\\text{s}$. How fast is its surface area increasing when the length of an edge is $10\\text{ cm}$?",
    options: [
      "$1.8\\text{ cm}^2/\\text{s}$",
      "$3.6\\text{ cm}^2/\\text{s}$",
      "$7.2\\text{ cm}^2/\\text{s}$",
      "$0.9\\text{ cm}^2/\\text{s}$"
    ],
    correctIndex: 1,
    explanation: "Let edge be $x$. $V = x^3 \\implies 3x^2\\dfrac{dx}{dt} = 9 \\implies \\dfrac{dx}{dt} = \\dfrac{3}{x^2}$. Surface area $S = 6x^2 \\implies \\dfrac{dS}{dt} = 12x\\dfrac{dx}{dt} = \\dfrac{36}{x}$. At $x = 10$, $\\dfrac{dS}{dt} = 3.6\\text{ cm}^2/\\text{s}$.",
    difficulty: "Moderate",
    topic: "Rate of Change of Quantities",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-04",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A ladder $5\\text{ m}$ long is leaning against a wall. The bottom of the ladder is pulled away from the wall at the rate of $2\\text{ cm/s}$. How fast is its height on the wall decreasing when the foot of the ladder is $4\\text{ m}$ away from the wall?",
    options: [
      "$\\dfrac{3}{8}\\text{ cm/s}$",
      "$\\dfrac{4}{3}\\text{ cm/s}$",
      "$\\dfrac{3}{2}\\text{ cm/s}$",
      "$\\dfrac{8}{3}\\text{ cm/s}$"
    ],
    correctIndex: 3,
    explanation: "We have $x^2 + y^2 = 25$. When $x = 4$, $y = 3$. Differentiating: $2x\\dfrac{dx}{dt} + 2y\\dfrac{dy}{dt} = 0 \\implies \\dfrac{dy}{dt} = -\\dfrac{x}{y}\\dfrac{dx}{dt} = -\\dfrac{4}{3}(2) = -\\dfrac{8}{3}\\text{ cm/s}$. Hence the height decreases at $\\dfrac{8}{3}\\text{ cm/s}$.",
    difficulty: "Moderate",
    topic: "Rate of Change of Quantities",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-05",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The total revenue $R(x)$ in rupees from the sale of $x$ units of a product is given by $R(x) = 3x^2 + 36x + 5$. The marginal revenue when $x = 15$ is:",
    options: ["$96$", "$126$", "$116$", "$136$"],
    correctIndex: 1,
    explanation: "Marginal revenue is $R'(x) = 6x + 36$. At $x = 15$, $R'(15) = 6(15) + 36 = 126$.",
    difficulty: "Easy",
    topic: "Marginal Rate of Change",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-06",
    subject: "mathematics",
    chapterId: "math-6",
    question: "Sand is pouring from a pipe at the rate of $12\\text{ cm}^3/\\text{s}$ and forms a cone on the ground such that the height of the cone is always one-sixth of the radius of the base. How fast is the height of the sand cone increasing when the height is $4\\text{ cm}$?",
    options: [
      "$\\dfrac{1}{48\\pi}\\text{ cm/s}$",
      "$\\dfrac{1}{16\\pi}\\text{ cm/s}$",
      "$\\dfrac{1}{36\\pi}\\text{ cm/s}$",
      "$\\dfrac{1}{24\\pi}\\text{ cm/s}$"
    ],
    correctIndex: 0,
    explanation: "Given $h = \\dfrac{r}{6} \\implies r = 6h$. Volume $V = \\dfrac{1}{3}\\pi r^2 h = 12\\pi h^3$. Differentiating: $\\dfrac{dV}{dt} = 36\\pi h^2 \\dfrac{dh}{dt}$. Substituting $\\dfrac{dV}{dt} = 12$ and $h = 4$: $\\dfrac{dh}{dt} = \\dfrac{12}{36\\pi \\cdot 16} = \\dfrac{1}{48\\pi}\\text{ cm/s}$.",
    difficulty: "Moderate",
    topic: "Rate of Change of Quantities",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-07",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A particle moves along the curve $6y = x^3 + 2$. The points on the curve at which the $y$-coordinate is changing $8$ times as fast as the $x$-coordinate are:",
    options: [
      "$(4, 11)$ only",
      "$(-4, -\\frac{31}{3})$ only",
      "$(4, 11)$ and $(-4, -\\frac{31}{3})$",
      "$(4, -11)$ and $(-4, \\frac{31}{3})$"
    ],
    correctIndex: 2,
    explanation: "Differentiating $6y = x^3 + 2$ gives $6\\dfrac{dy}{dt} = 3x^2\\dfrac{dx}{dt}$. Setting $\\dfrac{dy}{dt} = 8\\dfrac{dx}{dt}$ gives $48 = 3x^2 \\implies x = \\pm 4$. For $x = 4$, $y = \\frac{66}{6} = 11$; for $x = -4$, $y = -\\frac{62}{6} = -\\frac{31}{3}$.",
    difficulty: "Tricky",
    topic: "Rate of Change of Quantities",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-08",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = 3x + 17$ is strictly increasing on:",
    options: [
      "$(0, \\infty)$ only",
      "$(-\\infty, 0)$ only",
      "$(-\\frac{17}{3}, \\infty)$ only",
      "$\\mathbb{R}$"
    ],
    correctIndex: 3,
    explanation: "Here $f'(x) = 3 > 0$ for all $x \\in \\mathbb{R}$, so $f$ is strictly increasing on the entire set of real numbers $\\mathbb{R}$.",
    difficulty: "Easy",
    topic: "Increasing and Decreasing Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-09",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The interval in which the function $f(x) = x^2 - 4x + 6$ is strictly increasing is:",
    options: ["$(2, \\infty)$", "$(-\\infty, 2)$", "$(-\\infty, 2]$", "$(0, 2)$"],
    correctIndex: 0,
    explanation: "$f'(x) = 2x - 4$. For $f$ to be strictly increasing, $f'(x) > 0 \\implies 2x - 4 > 0 \\implies x > 2$, i.e., $(2, \\infty)$.",
    difficulty: "Easy",
    topic: "Increasing and Decreasing Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-10",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = 2x^3 - 3x^2 - 36x + 7$ is strictly decreasing in the interval:",
    options: [
      "$(-\\infty, -2) \\cup (3, \\infty)$",
      "$(-3, 2)$",
      "$(-2, 3)$",
      "$(2, 3)$"
    ],
    correctIndex: 2,
    explanation: "$f'(x) = 6x^2 - 6x - 36 = 6(x - 3)(x + 2)$. We have $f'(x) < 0$ when $-2 < x < 3$, so $f$ is strictly decreasing on $(-2, 3)$.",
    difficulty: "Moderate",
    topic: "Increasing and Decreasing Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-11",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The interval in which the function $y = x^2 e^{-x}$ is strictly increasing is:",
    options: ["$(-\\infty, \\infty)$", "$(0, 2)$", "$(-2, 0)$", "$(2, \\infty)$"],
    correctIndex: 1,
    explanation: "$y' = 2x e^{-x} - x^2 e^{-x} = x(2 - x)e^{-x}$. Since $e^{-x} > 0$, $y' > 0 \\iff x(2 - x) > 0 \\iff x \\in (0, 2)$.",
    difficulty: "Moderate",
    topic: "Increasing and Decreasing Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-12",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The least value of $a$ such that the function $f(x) = x^2 + ax + 1$ is strictly increasing on $[1, 2]$ is:",
    options: ["$2$", "$-1$", "$0$", "$-2$"],
    correctIndex: 3,
    explanation: "Here $f'(x) = 2x + a$. Since $2x + a$ increases with $x$, $f$ is strictly increasing on $[1, 2]$ whenever $f'(1) \\ge 0 \\implies 2(1) + a \\ge 0 \\implies a \\ge -2$. Thus the least value of $a$ is $-2$.",
    difficulty: "Tricky",
    topic: "Increasing and Decreasing Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-13",
    subject: "mathematics",
    chapterId: "math-6",
    question: "On $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$, the function $f(x) = \\tan x - 4x$ is strictly decreasing in:",
    options: [
      "$\\left(-\\dfrac{\\pi}{3}, \\dfrac{\\pi}{3}\\right)$",
      "$\\left(-\\dfrac{\\pi}{4}, \\dfrac{\\pi}{4}\\right)$",
      "$\\left(\\dfrac{\\pi}{3}, \\dfrac{\\pi}{2}\\right)$",
      "$\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$"
    ],
    correctIndex: 0,
    explanation: "$f'(x) = \\sec^2 x - 4$. For $f'(x) < 0$, $\\sec^2 x < 4 \\implies \\cos^2 x > \\dfrac{1}{4}$. On $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, $\\cos x > \\dfrac{1}{2}$, which holds for $x \\in \\left(-\\dfrac{\\pi}{3}, \\dfrac{\\pi}{3}\\right)$.",
    difficulty: "Moderate",
    topic: "Increasing and Decreasing Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-14",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = \\dfrac{4\\sin x}{2 + \\cos x} - x$ is strictly increasing in:",
    options: [
      "$(0, \\pi)$",
      "$\\left(\\dfrac{\\pi}{2}, \\dfrac{3\\pi}{2}\\right)$",
      "$\\left(0, \\dfrac{\\pi}{2}\\right)$",
      "$(\\pi, 2\\pi)$"
    ],
    correctIndex: 2,
    explanation: "$f'(x) = \\dfrac{4\\cos x(2 + \\cos x) + 4\\sin^2 x}{(2 + \\cos x)^2} - 1 = \\dfrac{8\\cos x + 4 - (4 + 4\\cos x + \\cos^2 x)}{(2 + \\cos x)^2} = \\dfrac{\\cos x(4 - \\cos x)}{(2 + \\cos x)^2}$. Since $4 - \\cos x > 0$, $f'(x) > 0$ when $\\cos x > 0$, so $f$ is strictly increasing on $\\left(0, \\dfrac{\\pi}{2}\\right)$.",
    difficulty: "Tricky",
    topic: "Increasing and Decreasing Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-15",
    subject: "mathematics",
    chapterId: "math-6",
    question: "On the interval $\\left(0, \\dfrac{\\pi}{2}\\right)$, the function $f(x) = \\ln(\\sin x)$ is:",
    options: [
      "strictly decreasing",
      "strictly increasing",
      "constant",
      "neither increasing nor decreasing"
    ],
    correctIndex: 1,
    explanation: "Here $f'(x) = \\dfrac{\\cos x}{\\sin x} = \\cot x$. For $x \\in \\left(0, \\dfrac{\\pi}{2}\\right)$, $\\cot x > 0$, so $f$ is strictly increasing.",
    difficulty: "Easy",
    topic: "Increasing and Decreasing Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-16",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The minimum value of the function $f(x) = (2x - 1)^2 + 3$ for $x \\in \\mathbb{R}$ is:",
    options: ["$0$", "$\\dfrac{1}{2}$", "$4$", "$3$"],
    correctIndex: 3,
    explanation: "Since $(2x - 1)^2 \\ge 0$ for all $x \\in \\mathbb{R}$, $f(x) \\ge 3$, with equality at $x = \\dfrac{1}{2}$. Hence the minimum value is $3$.",
    difficulty: "Easy",
    topic: "Maxima and Minima",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-17",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The maximum value of $f(x) = -|x + 1| + 3$ on $\\mathbb{R}$ is:",
    options: ["$3$", "$-1$", "$2$", "$4$"],
    correctIndex: 0,
    explanation: "Since $|x + 1| \\ge 0$, we have $-|x + 1| + 3 \\le 3$, attaining the maximum value $3$ at $x = -1$.",
    difficulty: "Easy",
    topic: "Maxima and Minima",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-18",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The local minimum value of the function $f(x) = x^3 - 3x$ is:",
    options: ["$2$", "$0$", "$-2$", "$-1$"],
    correctIndex: 2,
    explanation: "$f'(x) = 3x^2 - 3 = 0 \\implies x = \\pm 1$. Also $f''(x) = 6x$. At $x = 1$, $f''(1) = 6 > 0$, so $x = 1$ is a point of local minimum with value $f(1) = 1 - 3 = -2$.",
    difficulty: "Moderate",
    topic: "Second Derivative Test",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-19",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The maximum value of $f(x) = \\sin x + \\cos x$ for $x \\in \\mathbb{R}$ is:",
    options: ["$2$", "$\\sqrt{2}$", "$1$", "$\\dfrac{1}{\\sqrt{2}}$"],
    correctIndex: 1,
    explanation: "$f'(x) = \\cos x - \\sin x = 0 \\implies \\tan x = 1 \\implies x = \\dfrac{\\pi}{4}$ in $(0, \\pi)$. At $x = \\dfrac{\\pi}{4}$, $f''(x) = -\\sin x - \\cos x < 0$, so the maximum value is $\\sin\\frac{\\pi}{4} + \\cos\\frac{\\pi}{4} = \\sqrt{2}$.",
    difficulty: "Moderate",
    topic: "Maxima and Minima",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-20",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The maximum value of $\\left(\\dfrac{1}{x}\\right)^x$ for $x > 0$ is:",
    options: ["$e$", "$e^{-1/e}$", "$1$", "$e^{1/e}$"],
    correctIndex: 3,
    explanation: "Let $y = x^{-x}$, so $\\ln y = -x\\ln x$. Differentiating: $\\dfrac{1}{y}\\dfrac{dy}{dx} = -(1 + \\ln x) = 0 \\implies x = \\dfrac{1}{e}$. Since $\\frac{d^2(\\ln y)}{dx^2} = -\\frac{1}{x} < 0$, $y$ is maximum at $x = \\dfrac{1}{e}$ with value $\\left(e\\right)^{1/e} = e^{1/e}$.",
    difficulty: "Moderate",
    topic: "Maxima and Minima",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-21",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The absolute maximum value of $f(x) = 2x^3 - 15x^2 + 36x + 1$ on the interval $[1, 5]$ is:",
    options: ["$56$", "$29$", "$28$", "$24$"],
    correctIndex: 0,
    explanation: "$f'(x) = 6x^2 - 30x + 36 = 6(x - 2)(x - 3) = 0 \\implies x = 2, 3$. Evaluating at critical points and endpoints: $f(1) = 24$, $f(2) = 29$, $f(3) = 28$, $f(5) = 56$. Thus the absolute maximum is $56$.",
    difficulty: "Tricky",
    topic: "Absolute Maxima and Minima",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-22",
    subject: "mathematics",
    chapterId: "math-6",
    question: "Two positive numbers whose sum is $16$ and the sum of whose cubes is minimum are:",
    options: ["$6$ and $10$", "$8$ and $8$", "$4$ and $12$", "$7$ and $9$"],
    correctIndex: 1,
    explanation: "Let the numbers be $x$ and $16 - x$. Minimize $S(x) = x^3 + (16 - x)^3$. Setting $S'(x) = 3x^2 - 3(16 - x)^2 = 0$ gives $x = 16 - x \\implies x = 8$. Since $S''(8) = 96 > 0$, the numbers are $8$ and $8$.",
    difficulty: "Moderate",
    topic: "Optimization Word Problems",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-23",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A closed right circular cylinder of given volume $V$ has minimum total surface area when the ratio of its height $h$ to its base radius $r$ is:",
    options: ["$1 : 1$", "$1 : 2$", "$2 : 1$", "$\\sqrt{2} : 1$"],
    correctIndex: 2,
    explanation: "Since $V = \\pi r^2 h$, total surface area is $S = 2\\pi r^2 + \\dfrac{2V}{r}$. Setting $\\dfrac{dS}{dr} = 4\\pi r - \\dfrac{2V}{r^2} = 0$ gives $V = 2\\pi r^3 \\implies \\pi r^2 h = 2\\pi r^3 \\implies h : r = 2 : 1$.",
    difficulty: "Tricky",
    topic: "Optimization Word Problems",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-06-24",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A wire of length $28\\text{ m}$ is cut into two pieces; one is bent into a square and the other into a circle. For the combined area to be minimum, the side length of the square must be:",
    options: [
      "$\\dfrac{28}{\\pi}\\text{ m}$",
      "$\\dfrac{14}{\\pi + 4}\\text{ m}$",
      "$\\dfrac{28\\pi}{\\pi + 4}\\text{ m}$",
      "$\\dfrac{28}{\\pi + 4}\\text{ m}$"
    ],
    correctIndex: 3,
    explanation: "Let perimeter of square be $x$, so side is $\\frac{x}{4}$ and circle radius is $\\frac{28 - x}{2\\pi}$. Combined area $A(x) = \\dfrac{x^2}{16} + \\dfrac{(28 - x)^2}{4\\pi}$. Setting $A'(x) = \\dfrac{x}{8} - \\dfrac{28 - x}{2\\pi} = 0$ gives $x = \\dfrac{112}{\\pi + 4}$, so the side of the square is $\\dfrac{x}{4} = \\dfrac{28}{\\pi + 4}\\text{ m}$.",
    difficulty: "Tricky",
    topic: "Optimization Word Problems",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-25",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The local minimum value of $f(x) = x + \\dfrac{1}{x}$ for $x > 0$ is:",
    options: ["$2$", "$1$", "$0$", "$4$"],
    correctIndex: 0,
    explanation: "$f'(x) = 1 - \\dfrac{1}{x^2} = 0 \\implies x = 1$ (since $x > 0$). Also $f''(1) = \\dfrac{2}{1^3} = 2 > 0$, so the local minimum value is $f(1) = 1 + 1 = 2$.",
    difficulty: "Easy",
    topic: "Maxima and Minima",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-26",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A point on the curve $x^2 = 2y$ which is nearest to the point $(0, 5)$ is:",
    options: ["$(2, 2)$", "$(0, 0)$", "$(2\\sqrt{2}, 4)$", "$(4, 8)$"],
    correctIndex: 2,
    explanation: "Squared distance from $(x, y)$ on $x^2 = 2y$ to $(0, 5)$ is $D = x^2 + (y - 5)^2 = 2y + (y - 5)^2 = y^2 - 8y + 25$. Setting $D'(y) = 2y - 8 = 0$ gives $y = 4$ (minimum as $D'' = 2 > 0$), so $x = \\pm 2\\sqrt{2}$. Hence $(2\\sqrt{2}, 4)$ is a nearest point.",
    difficulty: "Moderate",
    topic: "Optimization Problems",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-27",
    subject: "mathematics",
    chapterId: "math-6",
    question: "If the function $f(x) = a\\ln|x| + bx^2 + x$ has extreme values at $x = -1$ and $x = 2$, then $(a, b)$ is:",
    options: [
      "$\\left(-2, \\dfrac{1}{2}\\right)$",
      "$\\left(2, -\\dfrac{1}{2}\\right)$",
      "$\\left(2, \\dfrac{1}{2}\\right)$",
      "$\\left(1, -\\dfrac{1}{2}\\right)$"
    ],
    correctIndex: 1,
    explanation: "$f'(x) = \\dfrac{a}{x} + 2bx + 1$. From $f'(-1) = 0$ we get $a + 2b = 1$, and from $f'(2) = 0$ we get $a + 8b = -2$. Subtracting gives $6b = -3 \\implies b = -\\dfrac{1}{2}$, and hence $a = 2$.",
    difficulty: "Moderate",
    topic: "Critical Points and Extrema",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-06-28",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = x^3 - 6x^2 + 9x + 15$ attains a local maximum at $x =$",
    options: ["$3$", "$2$", "$0$", "$1$"],
    correctIndex: 3,
    explanation: "$f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0 \\implies x = 1, 3$. Since $f''(x) = 6x - 12$, $f''(1) = -6 < 0$, so a local maximum occurs at $x = 1$.",
    difficulty: "Moderate",
    topic: "Second Derivative Test",
    source: "Self-Made GUJCET 2027 Daily"
  },
  // ==========================================
  // Chapter 7: Integrals (math-7)
  // ==========================================
  {
    id: "D1-MATH-07-01",
    subject: "mathematics",
    chapterId: "math-7",
    question: "Evaluate $\\displaystyle \\int \\dfrac{\\cos 2x + 2\\sin^2 x}{\\cos^2 x}\\,dx$:",
    options: [
      "$\\cot x + C$",
      "$-\\tan x + C$",
      "$\\tan x + C$",
      "$\\sin 2x + C$"
    ],
    correctIndex: 2,
    explanation: "Using $\\cos 2x = 1 - 2\\sin^2 x$, the numerator becomes $1 - 2\\sin^2 x + 2\\sin^2 x = 1$. Thus the integral is $\\int \\sec^2 x\\,dx = \\tan x + C$.",
    difficulty: "Easy",
    topic: "Indefinite Integrals via Trig Identities",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-02",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For $x \\neq 1$, $\\displaystyle \\int \\dfrac{x^3 - x^2 + x - 1}{x - 1}\\,dx$ equals:",
    options: [
      "$\\dfrac{x^3}{3} + x + C$",
      "$\\dfrac{x^3}{3} - x + C$",
      "$x^3 + x + C$",
      "$\\dfrac{x^2}{2} + x + C$"
    ],
    correctIndex: 0,
    explanation: "Factoring the numerator: $x^3 - x^2 + x - 1 = (x^2 + 1)(x - 1)$. Canceling $(x - 1)$ leaves $\\int (x^2 + 1)\\,dx = \\dfrac{x^3}{3} + x + C$.",
    difficulty: "Easy",
    topic: "Basic Indefinite Integrals",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-03",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\displaystyle \\int \\dfrac{10x^9 + 10^x \\ln 10}{x^{10} + 10^x}\\,dx$ equals:",
    options: [
      "$10^x - x^{10} + C$",
      "$\\ln(x^{10} + 10^x) + C$",
      "$\\dfrac{1}{x^{10} + 10^x} + C$",
      "$(x^{10} + 10^x)^2 + C$"
    ],
    correctIndex: 1,
    explanation: "Notice that $\\dfrac{d}{dx}(x^{10} + 10^x) = 10x^9 + 10^x \\ln 10$. Using $\\int \\dfrac{f'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$ and $x^{10} + 10^x > 0$, we get $\\ln(x^{10} + 10^x) + C$.",
    difficulty: "Easy",
    topic: "Integration by Substitution",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-04",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\displaystyle \\int \\dfrac{\\sin(\\tan^{-1} x)}{1 + x^2}\\,dx$ is equal to:",
    options: [
      "$\\cos(\\tan^{-1} x) + C$",
      "$\\sin(\\tan^{-1} x) + C$",
      "$-\\sin(\\tan^{-1} x) + C$",
      "$-\\cos(\\tan^{-1} x) + C$"
    ],
    correctIndex: 3,
    explanation: "Substitute $t = \\tan^{-1} x$, so $dt = \\dfrac{dx}{1 + x^2}$. The integral becomes $\\int \\sin t\\,dt = -\\cos t + C = -\\cos(\\tan^{-1} x) + C$.",
    difficulty: "Easy",
    topic: "Integration by Substitution",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-05",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For $x > 0$, $\\displaystyle \\int \\dfrac{dx}{x + x\\ln x}$ equals:",
    options: [
      "$\\ln|1 + \\ln x| + C$",
      "$\\ln|x(1 + \\ln x)| + C$",
      "$\\dfrac{1}{1 + \\ln x} + C$",
      "$\\ln|\\ln x| + C$"
    ],
    correctIndex: 0,
    explanation: "Write as $\\int \\dfrac{dx}{x(1 + \\ln x)}$ and substitute $t = 1 + \\ln x$, giving $dt = \\dfrac{dx}{x}$. Then $\\int \\dfrac{dt}{t} = \\ln|t| + C = \\ln|1 + \\ln x| + C$.",
    difficulty: "Moderate",
    topic: "Integration by Substitution",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-06",
    subject: "mathematics",
    chapterId: "math-7",
    question: "Evaluate $\\displaystyle \\int \\dfrac{\\cos x}{\\sqrt{4 - \\sin^2 x}}\\,dx$:",
    options: [
      "$\\sin^{-1}(\\sin x) + C$",
      "$\\dfrac{1}{2}\\sin^{-1}\\left(\\dfrac{\\sin x}{2}\\right) + C$",
      "$\\sin^{-1}\\left(\\dfrac{\\sin x}{2}\\right) + C$",
      "$\\ln|\\sin x + \\sqrt{4 - \\sin^2 x}| + C$"
    ],
    correctIndex: 2,
    explanation: "Let $t = \\sin x$, so $dt = \\cos x\\,dx$. The integral becomes $\\int \\dfrac{dt}{\\sqrt{2^2 - t^2}} = \\sin^{-1}\\left(\\dfrac{t}{2}\\right) + C = \\sin^{-1}\\left(\\dfrac{\\sin x}{2}\\right) + C$.",
    difficulty: "Moderate",
    topic: "Integration by Substitution",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-07",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\displaystyle \\int \\dfrac{dx}{e^x + e^{-x}}$ is equal to:",
    options: [
      "$\\tan^{-1}(e^{-x}) + C$",
      "$\\tan^{-1}(e^x) + C$",
      "$\\ln(e^x + e^{-x}) + C$",
      "$\\dfrac{1}{2}\\ln\\left|\\dfrac{e^x - 1}{e^x + 1}\\right| + C$"
    ],
    correctIndex: 1,
    explanation: "Multiply numerator and denominator by $e^x$ to get $\\int \\dfrac{e^x\\,dx}{e^{2x} + 1}$. Setting $t = e^x$ ($dt = e^x\\,dx$) gives $\\int \\dfrac{dt}{t^2 + 1} = \\tan^{-1}(e^x) + C$.",
    difficulty: "Moderate",
    topic: "Integration by Substitution",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-08",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\displaystyle \\int \\dfrac{\\cos 2x}{(\\cos x + \\sin x)^2}\\,dx$ equals:",
    options: [
      "$-\\ln|\\cos x + \\sin x| + C$",
      "$-\\dfrac{1}{\\cos x + \\sin x} + C$",
      "$\\ln|\\cos x - \\sin x| + C$",
      "$\\ln|\\cos x + \\sin x| + C$"
    ],
    correctIndex: 3,
    explanation: "Since $\\cos 2x = \\cos^2 x - \\sin^2 x = (\\cos x - \\sin x)(\\cos x + \\sin x)$, the integrand simplifies to $\\dfrac{\\cos x - \\sin x}{\\cos x + \\sin x}$. Because $\\dfrac{d}{dx}(\\cos x + \\sin x) = \\cos x - \\sin x$, the integral is $\\ln|\\cos x + \\sin x| + C$.",
    difficulty: "Tricky",
    topic: "Integration using Trig Identities",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-09",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\displaystyle \\int \\dfrac{dx}{1 + \\cot x}$ is equal to:",
    options: [
      "$\\dfrac{x}{2} - \\dfrac{1}{2}\\ln|\\sin x + \\cos x| + C$",
      "$\\dfrac{x}{2} + \\dfrac{1}{2}\\ln|\\sin x + \\cos x| + C$",
      "$\\dfrac{x}{2} - \\dfrac{1}{2}\\ln|\\sin x - \\cos x| + C$",
      "$x - \\ln|\\sin x + \\cos x| + C$"
    ],
    correctIndex: 0,
    explanation: "Rewrite $\\int \\dfrac{\\sin x}{\\sin x + \\cos x}\\,dx = \\dfrac{1}{2}\\int \\dfrac{(\\sin x + \\cos x) - (\\cos x - \\sin x)}{\\sin x + \\cos x}\\,dx = \\dfrac{x}{2} - \\dfrac{1}{2}\\ln|\\sin x + \\cos x| + C$.",
    difficulty: "Moderate",
    topic: "Integration using Trig Identities",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-10",
    subject: "mathematics",
    chapterId: "math-7",
    question: "Evaluate $\\displaystyle \\int \\dfrac{dx}{x^2 - 6x + 13}$:",
    options: [
      "$\\tan^{-1}\\left(\\dfrac{x - 3}{2}\\right) + C$",
      "$\\dfrac{1}{4}\\ln\\left|\\dfrac{x - 5}{x - 1}\\right| + C$",
      "$\\dfrac{1}{2}\\tan^{-1}\\left(\\dfrac{x - 3}{2}\\right) + C$",
      "$\\dfrac{1}{2}\\tan^{-1}\\left(\\dfrac{x + 3}{2}\\right) + C$"
    ],
    correctIndex: 2,
    explanation: "Completing the square: $x^2 - 6x + 13 = (x - 3)^2 + 2^2$. Using $\\int \\dfrac{dx}{u^2 + a^2} = \\dfrac{1}{a}\\tan^{-1}\\left(\\dfrac{u}{a}\\right) + C$, we get $\\dfrac{1}{2}\\tan^{-1}\\left(\\dfrac{x - 3}{2}\\right) + C$.",
    difficulty: "Moderate",
    topic: "Special Integrals",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-11",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\displaystyle \\int \\dfrac{dx}{(x + 1)(x + 2)}$ equals:",
    options: [
      "$\\ln\\left|\\dfrac{x + 2}{x + 1}\\right| + C$",
      "$\\ln\\left|\\dfrac{x + 1}{x + 2}\\right| + C$",
      "$\\ln|(x + 1)(x + 2)| + C$",
      "$\\dfrac{1}{2}\\ln\\left|\\dfrac{x + 1}{x + 2}\\right| + C$"
    ],
    correctIndex: 1,
    explanation: "By partial fractions, $\\dfrac{1}{(x + 1)(x + 2)} = \\dfrac{1}{x + 1} - \\dfrac{1}{x + 2}$. Integrating term by term yields $\\ln|x + 1| - \\ln|x + 2| + C = \\ln\\left|\\dfrac{x + 1}{x + 2}\\right| + C$.",
    difficulty: "Moderate",
    topic: "Integration by Partial Fractions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-12",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\displaystyle \\int \\dfrac{dx}{x(x^4 - 1)}$ is equal to:",
    options: [
      "$\\dfrac{1}{4}\\ln\\left|\\dfrac{x^4}{x^4 - 1}\\right| + C$",
      "$\\ln\\left|\\dfrac{x^4 - 1}{x^4}\\right| + C$",
      "$\\dfrac{1}{4}\\ln|x^4(x^4 - 1)| + C$",
      "$\\dfrac{1}{4}\\ln\\left|\\dfrac{x^4 - 1}{x^4}\\right| + C$"
    ],
    correctIndex: 3,
    explanation: "Multiply numerator and denominator by $x^3$: $\\int \\dfrac{x^3\\,dx}{x^4(x^4 - 1)}$. Put $t = x^4$ ($dt = 4x^3\\,dx$), giving $\\dfrac{1}{4}\\int \\left(\\dfrac{1}{t - 1} - \\dfrac{1}{t}\\right)\\,dt = \\dfrac{1}{4}\\ln\\left|\\dfrac{x^4 - 1}{x^4}\\right| + C$.",
    difficulty: "Tricky",
    topic: "Integration by Partial Fractions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-13",
    subject: "mathematics",
    chapterId: "math-7",
    question: "Evaluate $\\displaystyle \\int x\\cos x\\,dx$:",
    options: [
      "$x\\sin x + \\cos x + C$",
      "$x\\sin x - \\cos x + C$",
      "$-x\\sin x + \\cos x + C$",
      "$x\\cos x + \\sin x + C$"
    ],
    correctIndex: 0,
    explanation: "Using integration by parts with $u = x$ and $dv = \\cos x\\,dx$: $x\\sin x - \\int \\sin x\\,dx = x\\sin x + \\cos x + C$.",
    difficulty: "Easy",
    topic: "Integration by Parts",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-14",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For $x > 0$, $\\displaystyle \\int \\ln x\\,dx$ equals:",
    options: [
      "$\\dfrac{1}{x} + C$",
      "$x\\ln x + x + C$",
      "$x\\ln x - x + C$",
      "$\\dfrac{(\\ln x)^2}{2} + C$"
    ],
    correctIndex: 2,
    explanation: "Taking $u = \\ln x$ and $dv = 1\\,dx$, integration by parts gives $x\\ln x - \\int x \\cdot \\dfrac{1}{x}\\,dx = x\\ln x - x + C$.",
    difficulty: "Easy",
    topic: "Integration by Parts",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-15",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\displaystyle \\int e^x\\left(\\tan^{-1} x + \\dfrac{1}{1 + x^2}\\right)\\,dx$ is equal to:",
    options: [
      "$\\dfrac{e^x}{1 + x^2} + C$",
      "$e^x\\tan^{-1} x + C$",
      "$e^x(\\tan^{-1} x)^2 + C$",
      "$-e^x\\tan^{-1} x + C$"
    ],
    correctIndex: 1,
    explanation: "This is of the form $\\int e^x[f(x) + f'(x)]\\,dx = e^x f(x) + C$ with $f(x) = \\tan^{-1} x$ and $f'(x) = \\dfrac{1}{1 + x^2}$. Thus the answer is $e^x\\tan^{-1} x + C$.",
    difficulty: "Moderate",
    topic: "Integrals of Type e^x[f(x)+f'(x)]",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-16",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\displaystyle \\int e^x\\left(\\dfrac{1 + \\sin x}{1 + \\cos x}\\right)\\,dx$ equals:",
    options: [
      "$e^x\\sec^2\\left(\\dfrac{x}{2}\\right) + C$",
      "$e^x\\cot\\left(\\dfrac{x}{2}\\right) + C$",
      "$\\dfrac{1}{2}e^x\\tan\\left(\\dfrac{x}{2}\\right) + C$",
      "$e^x\\tan\\left(\\dfrac{x}{2}\\right) + C$"
    ],
    correctIndex: 3,
    explanation: "Write $\\dfrac{1 + \\sin x}{1 + \\cos x} = \\dfrac{1 + 2\\sin\\frac{x}{2}\\cos\\frac{x}{2}}{2\\cos^2\\frac{x}{2}} = \\tan\\dfrac{x}{2} + \\dfrac{1}{2}\\sec^2\\dfrac{x}{2}$. Since $\\dfrac{d}{dx}\\left(\\tan\\dfrac{x}{2}\\right) = \\dfrac{1}{2}\\sec^2\\dfrac{x}{2}$, the integral is $e^x\\tan\\left(\\dfrac{x}{2}\\right) + C$.",
    difficulty: "Tricky",
    topic: "Integrals of Type e^x[f(x)+f'(x)]",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-17",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\displaystyle \\int e^x\\dfrac{x}{(x + 1)^2}\\,dx$ is equal to:",
    options: [
      "$\\dfrac{e^x}{x + 1} + C$",
      "$\\dfrac{e^x}{(x + 1)^2} + C$",
      "$-\\dfrac{e^x}{x + 1} + C$",
      "$\\dfrac{x e^x}{x + 1} + C$"
    ],
    correctIndex: 0,
    explanation: "Split $\\dfrac{x}{(x + 1)^2} = \\dfrac{(x + 1) - 1}{(x + 1)^2} = \\dfrac{1}{x + 1} - \\dfrac{1}{(x + 1)^2}$. With $f(x) = \\dfrac{1}{x + 1}$, $f'(x) = -\\dfrac{1}{(x + 1)^2}$, so the integral is $\\dfrac{e^x}{x + 1} + C$.",
    difficulty: "Moderate",
    topic: "Integrals of Type e^x[f(x)+f'(x)]",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-18",
    subject: "mathematics",
    chapterId: "math-7",
    question: "Evaluate $\\displaystyle \\int \\sqrt{x^2 + 4x + 6}\\,dx$:",
    options: [
      "$\\dfrac{x + 2}{2}\\sqrt{x^2 + 4x + 6} + 2\\ln|x + 2 + \\sqrt{x^2 + 4x + 6}| + C$",
      "$\\dfrac{x + 2}{2}\\sqrt{x^2 + 4x + 6} - \\ln|x + 2 + \\sqrt{x^2 + 4x + 6}| + C$",
      "$\\dfrac{x + 2}{2}\\sqrt{x^2 + 4x + 6} + \\ln|x + 2 + \\sqrt{x^2 + 4x + 6}| + C$",
      "$(x + 2)\\sqrt{x^2 + 4x + 6} + \\ln|x + 2 + \\sqrt{x^2 + 4x + 6}| + C$"
    ],
    correctIndex: 2,
    explanation: "Writing $x^2 + 4x + 6 = (x + 2)^2 + (\\sqrt{2})^2$ and applying $\\int \\sqrt{u^2 + a^2}\\,du = \\dfrac{u}{2}\\sqrt{u^2 + a^2} + \\dfrac{a^2}{2}\\ln|u + \\sqrt{u^2 + a^2}| + C$ gives $\\dfrac{x + 2}{2}\\sqrt{x^2 + 4x + 6} + \\ln|x + 2 + \\sqrt{x^2 + 4x + 6}| + C$.",
    difficulty: "Moderate",
    topic: "Standard Irrational Integrals",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-19",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\displaystyle \\int_0^1 \\dfrac{dx}{1 + x^2}$ is:",
    options: ["$\\dfrac{\\pi}{2}$", "$\\dfrac{\\pi}{4}$", "$\\pi$", "$\\dfrac{\\pi}{6}$"],
    correctIndex: 1,
    explanation: "$\\displaystyle \\int_0^1 \\dfrac{dx}{1 + x^2} = [\\tan^{-1} x]_0^1 = \\tan^{-1}(1) - \\tan^{-1}(0) = \\dfrac{\\pi}{4}$.",
    difficulty: "Easy",
    topic: "Definite Integrals",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-20",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\displaystyle \\int_1^{\\sqrt{3}} \\dfrac{dx}{1 + x^2}$ is:",
    options: ["$\\dfrac{\\pi}{6}$", "$\\dfrac{\\pi}{4}$", "$\\dfrac{\\pi}{3}$", "$\\dfrac{\\pi}{12}$"],
    correctIndex: 3,
    explanation: "$[\\tan^{-1} x]_1^{\\sqrt{3}} = \\tan^{-1}(\\sqrt{3}) - \\tan^{-1}(1) = \\dfrac{\\pi}{3} - \\dfrac{\\pi}{4} = \\dfrac{\\pi}{12}$.",
    difficulty: "Easy",
    topic: "Definite Integrals",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-21",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\displaystyle \\int_0^{\\pi/2} \\dfrac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$ is:",
    options: ["$\\dfrac{\\pi}{4}$", "$\\dfrac{\\pi}{2}$", "$\\pi$", "$0$"],
    correctIndex: 0,
    explanation: "Let $I = \\int_0^{\\pi/2} \\dfrac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$. Using $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$, we get $I = \\int_0^{\\pi/2} \\dfrac{\\sqrt{\\cos x}}{\\sqrt{\\cos x} + \\sqrt{\\sin x}}\\,dx$. Adding gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\dfrac{\\pi}{2} \\implies I = \\dfrac{\\pi}{4}$.",
    difficulty: "Moderate",
    topic: "Properties of Definite Integrals",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-22",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\displaystyle \\int_{\\pi/6}^{\\pi/3} \\dfrac{dx}{1 + \\sqrt{\\tan x}}$ is:",
    options: ["$\\dfrac{\\pi}{6}$", "$\\dfrac{\\pi}{4}$", "$\\dfrac{\\pi}{12}$", "$\\dfrac{\\pi}{24}$"],
    correctIndex: 2,
    explanation: "Write $I = \\int_{\\pi/6}^{\\pi/3} \\dfrac{\\sqrt{\\cos x}}{\\sqrt{\\cos x} + \\sqrt{\\sin x}}\\,dx$. Applying $\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx$ with $a + b = \\dfrac{\\pi}{2}$ gives $2I = \\int_{\\pi/6}^{\\pi/3} 1\\,dx = \\dfrac{\\pi}{3} - \\dfrac{\\pi}{6} = \\dfrac{\\pi}{6}$, so $I = \\dfrac{\\pi}{12}$.",
    difficulty: "Moderate",
    topic: "Properties of Definite Integrals",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-23",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\displaystyle \\int_{-\\pi/2}^{\\pi/2} \\sin^7 x\\,dx$ is:",
    options: ["$1$", "$0$", "$2$", "$-1$"],
    correctIndex: 1,
    explanation: "Since $f(x) = \\sin^7 x$ satisfies $f(-x) = (-\\sin x)^7 = -\\sin^7 x = -f(x)$, $f$ is an odd function on the symmetric interval $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, so the definite integral is $0$.",
    difficulty: "Easy",
    topic: "Properties of Definite Integrals",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-24",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\displaystyle \\int_{-\\pi/2}^{\\pi/2} \\left(x^3 + x\\cos x + \\tan^5 x + 1\\right)\\,dx$ is:",
    options: ["$0$", "$2$", "$\\dfrac{\\pi}{2}$", "$\\pi$"],
    correctIndex: 3,
    explanation: "Notice $x^3$, $x\\cos x$, and $\\tan^5 x$ are all odd functions, so their integrals over $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ vanish. Only $\\int_{-\\pi/2}^{\\pi/2} 1\\,dx = \\dfrac{\\pi}{2} - \\left(-\\dfrac{\\pi}{2}\\right) = \\pi$ remains.",
    difficulty: "Tricky",
    topic: "Properties of Definite Integrals",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-25",
    subject: "mathematics",
    chapterId: "math-7",
    question: "Evaluate $\\displaystyle \\int_0^4 |x - 2|\\,dx$:",
    options: ["$4$", "$2$", "$8$", "$0$"],
    correctIndex: 0,
    explanation: "Splitting at $x = 2$: $\\int_0^2 (2 - x)\\,dx + \\int_2^4 (x - 2)\\,dx = \\left[2x - \\dfrac{x^2}{2}\\right]_0^2 + \\left[\\dfrac{x^2}{2} - 2x\\right]_2^4 = 2 + 2 = 4$.",
    difficulty: "Moderate",
    topic: "Definite Integrals of Modulus Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-26",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\displaystyle \\int_0^{\\pi} \\dfrac{x\\sin x}{1 + \\cos^2 x}\\,dx$ is:",
    options: ["$\\dfrac{\\pi^2}{2}$", "$\\pi^2$", "$\\dfrac{\\pi^2}{4}$", "$\\dfrac{\\pi}{4}$"],
    correctIndex: 2,
    explanation: "Using $I = \\int_0^{\\pi} \\dfrac{(\\pi - x)\\sin x}{1 + \\cos^2 x}\\,dx$, adding gives $2I = \\pi \\int_0^{\\pi} \\dfrac{\\sin x}{1 + \\cos^2 x}\\,dx$. Substituting $t = \\cos x$ gives $2I = \\pi \\int_{-1}^1 \\dfrac{dt}{1 + t^2} = \\pi \\cdot \\dfrac{\\pi}{2} = \\dfrac{\\pi^2}{2}$, hence $I = \\dfrac{\\pi^2}{4}$.",
    difficulty: "Tricky",
    topic: "Properties of Definite Integrals",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-07-27",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\displaystyle \\int_0^{\\pi/2} \\ln(\\tan x)\\,dx$ is:",
    options: ["$\\dfrac{\\pi}{2}\\ln 2$", "$0$", "$-\\dfrac{\\pi}{2}\\ln 2$", "$\\pi\\ln 2$"],
    correctIndex: 1,
    explanation: "Let $I = \\int_0^{\\pi/2} \\ln(\\tan x)\\,dx$. Replacing $x$ by $\\dfrac{\\pi}{2} - x$ gives $I = \\int_0^{\\pi/2} \\ln(\\cot x)\\,dx = -\\int_0^{\\pi/2} \\ln(\\tan x)\\,dx = -I$. Hence $2I = 0 \\implies I = 0$.",
    difficulty: "Tricky",
    topic: "Properties of Definite Integrals",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-07-28",
    subject: "mathematics",
    chapterId: "math-7",
    question: "If $\\displaystyle \\int_0^a 3x^2\\,dx = 8$, then the value of $a$ is:",
    options: ["$4$", "$\\sqrt[3]{4}$", "$8$", "$2$"],
    correctIndex: 3,
    explanation: "Evaluating the definite integral gives $[x^3]_0^a = a^3 = 8$, hence $a = 2$.",
    difficulty: "Moderate",
    topic: "Definite Integrals",
    source: "Self-Made GUJCET 2027 Daily"
  },
  // ==========================================
  // Chapter 8: Application of Integrals (math-8)
  // ==========================================
  {
    id: "D1-MATH-08-01",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curve $y = x^2$, the $x$-axis, and the lines $x = 1$ and $x = 2$ (in square units) is:",
    options: ["$\\dfrac{8}{3}$", "$\\dfrac{7}{3}$", "$3$", "$\\dfrac{5}{3}$"],
    correctIndex: 1,
    explanation: "Required area $= \\displaystyle \\int_1^2 x^2\\,dx = \\left[\\dfrac{x^3}{3}\\right]_1^2 = \\dfrac{8 - 1}{3} = \\dfrac{7}{3}$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-02",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curve $y^2 = 4x$, the $y$-axis, and the line $y = 3$ (in square units) is:",
    options: ["$\\dfrac{9}{4}$", "$\\dfrac{9}{2}$", "$\\dfrac{3}{4}$", "$9$"],
    correctIndex: 0,
    explanation: "Expressing $x = \\dfrac{y^2}{4}$, the area is $\\displaystyle \\int_0^3 \\dfrac{y^2}{4}\\,dy = \\left[\\dfrac{y^3}{12}\\right]_0^3 = \\dfrac{27}{12} = \\dfrac{9}{4}$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-03",
    subject: "mathematics",
    chapterId: "math-8",
    question: "Using integration, the total area enclosed by the circle $x^2 + y^2 = 16$ (in square units) is:",
    options: ["$4\\pi$", "$8\\pi$", "$16\\pi$", "$32\\pi$"],
    correctIndex: 2,
    explanation: "Area $= 4\\displaystyle \\int_0^4 \\sqrt{16 - x^2}\\,dx = 4\\left[\\dfrac{x}{2}\\sqrt{16 - x^2} + 8\\sin^{-1}\\left(\\dfrac{x}{4}\\right)\\right]_0^4 = 4 \\cdot 8 \\cdot \\dfrac{\\pi}{2} = 16\\pi$ sq. units.",
    difficulty: "Easy",
    topic: "Area of Circle",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-04",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area enclosed by the ellipse $\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1$ (in square units) is:",
    options: ["$9\\pi$", "$10\\pi$", "$40\\pi$", "$20\\pi$"],
    correctIndex: 3,
    explanation: "Here $a = 5$ and $b = 4$. The area of the ellipse is $\\pi ab = \\pi(5)(4) = 20\\pi$ sq. units.",
    difficulty: "Easy",
    topic: "Area of Ellipse",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-05",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by $y^2 = 9x$, $x = 2$, $x = 4$, and the $x$-axis in the first quadrant (in square units) is:",
    options: [
      "$16 - 4\\sqrt{2}$",
      "$16 + 4\\sqrt{2}$",
      "$8 - 2\\sqrt{2}$",
      "$12 - 4\\sqrt{2}$"
    ],
    correctIndex: 0,
    explanation: "In the first quadrant, $y = 3\\sqrt{x}$. Area $= \\displaystyle \\int_2^4 3\\sqrt{x}\\,dx = 3 \\cdot \\dfrac{2}{3}\\left[x^{3/2}\\right]_2^4 = 2(8 - 2\\sqrt{2}) = 16 - 4\\sqrt{2}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Parabola and Lines",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-06",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by $x^2 = 4y$, $y = 2$, $y = 4$, and the $y$-axis in the first quadrant (in square units) is:",
    options: [
      "$\\dfrac{32 + 8\\sqrt{2}}{3}$",
      "$\\dfrac{32 - 8\\sqrt{2}}{3}$",
      "$\\dfrac{16 - 4\\sqrt{2}}{3}$",
      "$\\dfrac{32 - 4\\sqrt{2}}{3}$"
    ],
    correctIndex: 1,
    explanation: "In the first quadrant, $x = 2\\sqrt{y}$. Area $= \\displaystyle \\int_2^4 2\\sqrt{y}\\,dy = \\dfrac{4}{3}\\left[y^{3/2}\\right]_2^4 = \\dfrac{4}{3}(8 - 2\\sqrt{2}) = \\dfrac{32 - 8\\sqrt{2}}{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Parabola and Lines",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-07",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area lying in the first quadrant and bounded by the circle $x^2 + y^2 = 4$ and the lines $x = 0$ and $x = 2$ (in square units) is:",
    options: ["$\\dfrac{\\pi}{2}$", "$2\\pi$", "$\\pi$", "$4\\pi$"],
    correctIndex: 2,
    explanation: "Area $= \\displaystyle \\int_0^2 \\sqrt{4 - x^2}\\,dx = \\left[\\dfrac{x}{2}\\sqrt{4 - x^2} + 2\\sin^{-1}\\left(\\dfrac{x}{2}\\right)\\right]_0^2 = 2 \\cdot \\dfrac{\\pi}{2} = \\pi$ sq. units.",
    difficulty: "Moderate",
    topic: "Area of Circle",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-08",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the smaller part of the circle $x^2 + y^2 = a^2$ cut off by the line $x = \\dfrac{a}{\\sqrt{2}}$ (in square units) is:",
    options: [
      "$\\dfrac{a^2}{2}(\\pi - 2)$",
      "$\\dfrac{a^2}{4}(\\pi + 2)$",
      "$\\dfrac{a^2}{2}(\\pi - 1)$",
      "$\\dfrac{a^2}{4}(\\pi - 2)$"
    ],
    correctIndex: 3,
    explanation: "Required area $= 2\\displaystyle \\int_{a/\\sqrt{2}}^a \\sqrt{a^2 - x^2}\\,dx = 2\\left[\\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\left(\\dfrac{x}{a}\\right)\\right]_{a/\\sqrt{2}}^a = a^2\\left(\\dfrac{\\pi}{2} - \\dfrac{1}{2} - \\dfrac{\\pi}{4}\\right) = \\dfrac{a^2}{4}(\\pi - 2)$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Circle and Line",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-09",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $y = \\sin x$ and the $x$-axis between $x = 0$ and $x = \\pi$ (in square units) is:",
    options: ["$2$", "$1$", "$4$", "$0$"],
    correctIndex: 0,
    explanation: "Since $\\sin x \\ge 0$ on $[0, \\pi]$, Area $= \\displaystyle \\int_0^{\\pi} \\sin x\\,dx = [-\\cos x]_0^{\\pi} = 1 - (-1) = 2$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Trigonometric Curves",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-10",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $y = \\cos x$ and the $x$-axis between $x = 0$ and $x = 2\\pi$ (in square units) is:",
    options: ["$0$", "$4$", "$2$", "$8$"],
    correctIndex: 1,
    explanation: "By symmetry, the region consists of four congruent arches each of area $\\displaystyle \\int_0^{\\pi/2} \\cos x\\,dx = 1$. Hence total area $= 4 \\times 1 = 4$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Under Trigonometric Curves",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-11",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the line $y = 3x + 2$, the $x$-axis, and the ordinates $x = -1$ and $x = 1$ (in square units) is:",
    options: ["$4$", "$\\dfrac{11}{3}$", "$\\dfrac{13}{3}$", "$\\dfrac{25}{6}$"],
    correctIndex: 2,
    explanation: "The line crosses the $x$-axis at $x = -\\dfrac{2}{3}$. Thus Area $= \\displaystyle \\int_{-1}^{-2/3} -(3x + 2)\\,dx + \\int_{-2/3}^{1} (3x + 2)\\,dx = \\dfrac{1}{6} + \\dfrac{25}{6} = \\dfrac{13}{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Under Linear Curves",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-12",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by $y = |x|$, the $x$-axis, and the lines $x = -2$ and $x = 2$ (in square units) is:",
    options: ["$2$", "$0$", "$8$", "$4$"],
    correctIndex: 3,
    explanation: "Area $= \\displaystyle \\int_{-2}^2 |x|\\,dx = 2\\int_0^2 x\\,dx = 2\\left[\\dfrac{x^2}{2}\\right]_0^2 = 4$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Modulus Curves",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-13",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by $y = |x + 3|$, the $x$-axis, and the lines $x = -6$ and $x = 0$ (in square units) is:",
    options: ["$9$", "$\\dfrac{9}{2}$", "$6$", "$18$"],
    correctIndex: 0,
    explanation: "Since $|x + 3| = -(x + 3)$ on $[-6, -3]$ and $(x + 3)$ on $[-3, 0]$, Area $= \\displaystyle \\int_{-6}^{-3} -(x + 3)\\,dx + \\int_{-3}^0 (x + 3)\\,dx = \\dfrac{9}{2} + \\dfrac{9}{2} = 9$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Under Modulus Curves",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-14",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the parabola $y = x^2$ and the curve $y = |x|$ (in square units) is:",
    options: ["$\\dfrac{1}{6}$", "$\\dfrac{1}{3}$", "$\\dfrac{2}{3}$", "$\\dfrac{1}{2}$"],
    correctIndex: 1,
    explanation: "In the first quadrant, $x^2 = x \\implies x = 0, 1$. By symmetry about the $y$-axis, Area $= 2\\displaystyle \\int_0^1 (x - x^2)\\,dx = 2\\left(\\dfrac{1}{2} - \\dfrac{1}{3}\\right) = \\dfrac{1}{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Parabola and Lines",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-15",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curve $y = x^3$, the $x$-axis, and the ordinates $x = -2$ and $x = 1$ (in square units) is:",
    options: ["$-\\dfrac{15}{4}$", "$\\dfrac{15}{4}$", "$\\dfrac{17}{4}$", "$\\dfrac{19}{4}$"],
    correctIndex: 2,
    explanation: "On $[-2, 0]$, $x^3 \\le 0$, and on $[0, 1]$, $x^3 \\ge 0$. Hence Area $= \\displaystyle \\int_{-2}^0 (-x^3)\\,dx + \\int_0^1 x^3\\,dx = 4 + \\dfrac{1}{4} = \\dfrac{17}{4}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-16",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area enclosed by the curve $|x| + |y| = 2$ (in square units) is:",
    options: ["$2$", "$4$", "$16$", "$8$"],
    correctIndex: 3,
    explanation: "The equation $|x| + |y| = 2$ represents a square with vertices $(2,0), (0,2), (-2,0), (0,-2)$. In the first quadrant, $y = 2 - x$, so total area $= 4\\displaystyle \\int_0^2 (2 - x)\\,dx = 4(2) = 8$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Under Modulus Curves",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-17",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the parabola $y^2 = 4ax$ and its latus rectum (in square units) is:",
    options: ["$\\dfrac{8}{3}a^2$", "$\\dfrac{4}{3}a^2$", "$\\dfrac{16}{3}a^2$", "$2a^2$"],
    correctIndex: 0,
    explanation: "The latus rectum is $x = a$. By symmetry about the $x$-axis, Area $= 2\\displaystyle \\int_0^a 2\\sqrt{ax}\\,dx = 4\\sqrt{a}\\left[\\dfrac{2}{3}x^{3/2}\\right]_0^a = \\dfrac{8}{3}a^2$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Parabola and Lines",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-18",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $y = x|x|$, the $x$-axis, and the ordinates $x = -1$ and $x = 1$ (in square units) is:",
    options: ["$0$", "$\\dfrac{2}{3}$", "$\\dfrac{1}{3}$", "$\\dfrac{4}{3}$"],
    correctIndex: 1,
    explanation: "For $x \\in [-1, 0]$, $y = -x^2 \\le 0$; for $x \\in [0, 1]$, $y = x^2 \\ge 0$. Total area $= \\displaystyle \\int_{-1}^0 x^2\\,dx + \\int_0^1 x^2\\,dx = \\dfrac{1}{3} + \\dfrac{1}{3} = \\dfrac{2}{3}$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Under Simple Curves",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-19",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the line $2x + 3y = 6$ and the coordinate axes in the first quadrant (in square units) is:",
    options: ["$6$", "$\\dfrac{3}{2}$", "$3$", "$\\dfrac{9}{2}$"],
    correctIndex: 2,
    explanation: "Writing $y = 2 - \\dfrac{2}{3}x$, the $x$-intercept is $3$. Area $= \\displaystyle \\int_0^3 \\left(2 - \\dfrac{2}{3}x\\right)\\,dx = \\left[2x - \\dfrac{x^2}{3}\\right]_0^3 = 6 - 3 = 3$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Linear Curves",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-20",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region in the first quadrant bounded by the ellipse $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$ and the coordinate axes (in square units) is:",
    options: ["$6\\pi$", "$3\\pi$", "$\\dfrac{9\\pi}{2}$", "$\\dfrac{3\\pi}{2}$"],
    correctIndex: 3,
    explanation: "Total area of the ellipse with $a = 3, b = 2$ is $\\pi ab = 6\\pi$. Therefore the area in the first quadrant is $\\dfrac{1}{4}(6\\pi) = \\dfrac{3\\pi}{2}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area of Ellipse",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-21",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the smaller region bounded by the ellipse $\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1$ and the line $\\dfrac{x}{3} + \\dfrac{y}{2} = 1$ (in square units) is:",
    options: [
      "$\\dfrac{3}{2}(\\pi - 2)$",
      "$\\dfrac{3}{4}(\\pi - 2)$",
      "$3(\\pi - 2)$",
      "$\\dfrac{3}{2}(\\pi + 2)$"
    ],
    correctIndex: 0,
    explanation: "In the first quadrant, the ellipse area is $\\dfrac{3\\pi}{2}$ and the triangle formed by the line $\\dfrac{x}{3} + \\dfrac{y}{2} = 1$ with the axes has area $\\dfrac{1}{2}(3)(2) = 3$. Subtracting gives $\\dfrac{3\\pi}{2} - 3 = \\dfrac{3}{2}(\\pi - 2)$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Bounded by Ellipse and Line",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-22",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $x = 4 - y^2$ and the $y$-axis (in square units) is:",
    options: ["$\\dfrac{16}{3}$", "$\\dfrac{32}{3}$", "$\\dfrac{8}{3}$", "$16$"],
    correctIndex: 1,
    explanation: "Setting $x = 0$ gives $y = \\pm 2$. By symmetry, Area $= 2\\displaystyle \\int_0^2 (4 - y^2)\\,dy = 2\\left[4y - \\dfrac{y^3}{3}\\right]_0^2 = 2\\left(8 - \\dfrac{8}{3}\\right) = \\dfrac{32}{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Under Simple Curves",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-23",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $y = e^x$, the $x$-axis, and the lines $x = 0$ and $x = \\ln 3$ (in square units) is:",
    options: ["$3$", "$e^3 - 1$", "$2$", "$\\ln 3$"],
    correctIndex: 2,
    explanation: "Area $= \\displaystyle \\int_0^{\\ln 3} e^x\\,dx = [e^x]_0^{\\ln 3} = e^{\\ln 3} - e^0 = 3 - 1 = 2$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Exponential Curves",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-24",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by $y = \\dfrac{1}{x}$, the $x$-axis, and the lines $x = 1$ and $x = e$ (in square units) is:",
    options: ["$e$", "$e - 1$", "$\\dfrac{1}{e}$", "$1$"],
    correctIndex: 3,
    explanation: "Area $= \\displaystyle \\int_1^e \\dfrac{1}{x}\\,dx = [\\ln x]_1^e = \\ln e - \\ln 1 = 1$ sq. unit.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-25",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the parabola $x = y^2$ and the line $x = 4$ is divided into two equal parts by the line $x = a$. The value of $a$ is:",
    options: ["$4^{2/3}$", "$2$", "$4^{1/3}$", "$2^{2/3}$"],
    correctIndex: 0,
    explanation: "By symmetry, $2\\displaystyle \\int_0^a \\sqrt{x}\\,dx = \\dfrac{1}{2}\\left(2\\int_0^4 \\sqrt{x}\\,dx\\right) \\implies \\left[x^{3/2}\\right]_0^a = \\dfrac{1}{2}\\left[x^{3/2}\\right]_0^4 \\implies a^{3/2} = \\dfrac{8}{2} = 4 \\implies a = 4^{2/3}$.",
    difficulty: "Tricky",
    topic: "Area Bounded by Parabola and Lines",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-08-26",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area bounded by the curve $y = \\sqrt{16 - x^2}$ and the $x$-axis (in square units) is:",
    options: ["$16\\pi$", "$8\\pi$", "$4\\pi$", "$32\\pi$"],
    correctIndex: 1,
    explanation: "The curve $y = \\sqrt{16 - x^2}$ represents the upper semicircle of radius $4$ centered at the origin, so the bounded area is $\\dfrac{1}{2}\\pi(4)^2 = 8\\pi$ sq. units.",
    difficulty: "Moderate",
    topic: "Area of Circle",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-27",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region in the first quadrant bounded by the circle $x^2 + y^2 = 32$, the line $y = x$, and the $x$-axis (in square units) is:",
    options: ["$8\\pi$", "$2\\pi$", "$4\\pi$", "$16\\pi$"],
    correctIndex: 2,
    explanation: "The circle has radius $r = \\sqrt{32}$ and the line $y = x$ makes angle $\\dfrac{\\pi}{4}$ with the $x$-axis. The region is a circular sector of area $\\dfrac{1}{2}r^2\\theta = \\dfrac{1}{2}(32)\\left(\\dfrac{\\pi}{4}\\right) = 4\\pi$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Circle and Line",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-08-28",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by $y = \\sin 2x$, the $x$-axis, and the lines $x = 0$ and $x = \\dfrac{\\pi}{2}$ (in square units) is:",
    options: ["$2$", "$\\dfrac{1}{2}$", "$0$", "$1$"],
    correctIndex: 3,
    explanation: "For $x \\in \\left[0, \\dfrac{\\pi}{2}\\right]$, $2x \\in [0, \\pi]$ so $\\sin 2x \\ge 0$. Thus Area $= \\displaystyle \\int_0^{\\pi/2} \\sin 2x\\,dx = \\left[-\\dfrac{\\cos 2x}{2}\\right]_0^{\\pi/2} = \\dfrac{1}{2} - \\left(-\\dfrac{1}{2}\\right) = 1$ sq. unit.",
    difficulty: "Tricky",
    topic: "Area Under Trigonometric Curves",
    source: "Self-Made GUJCET 2027 Daily"
  }
];
