import { Question } from '../../types/exam';

export const MATHS_EXT_PART2A: Question[] = [
  // ==========================================
  // Chapter 5: Continuity and Differentiability (math-5)
  // ==========================================
  {
    id: "MATH-05-16",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = \\begin{cases} \\frac{\\sin 3x}{x}, & x \\neq 0 \\\\ k, & x = 0 \\end{cases}$ is continuous at $x = 0$, then the value of $k$ is:",
    options: ["$3$", "$1$", "$\\frac{1}{3}$", "$0$"],
    correctIndex: 0,
    explanation: "For continuity at $x = 0$, $k = f(0) = \\lim_{x \\to 0} \\frac{\\sin 3x}{x} = 3 \\lim_{x \\to 0} \\frac{\\sin 3x}{3x} = 3(1) = 3$.",
    difficulty: "Easy",
    topic: "Continuity at a Point",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-17",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The derivative of $y = \\cos(\\sin x)$ with respect to $x$ is:",
    options: [
      "$\\sin(\\sin x)\\cos x$",
      "$-\\sin(\\sin x)\\cos x$",
      "$-\\cos(\\cos x)$",
      "$\\sin(\\cos x)\\sin x$"
    ],
    correctIndex: 1,
    explanation: "By the chain rule, $\\frac{dy}{dx} = -\\sin(\\sin x) \\cdot \\frac{d}{dx}(\\sin x) = -\\sin(\\sin x)\\cos x$.",
    difficulty: "Easy",
    topic: "Chain Rule & Implicit Differentiation",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-18",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\log_e(\\cos e^x)$, then $\\frac{dy}{dx}$ is equal to:",
    options: ["$e^x \\tan e^x$", "$-\\tan e^x$", "$-e^x \\tan e^x$", "$e^x \\cot e^x$"],
    correctIndex: 2,
    explanation: "Using the chain rule, $\\frac{dy}{dx} = \\frac{1}{\\cos e^x} \\cdot (-\\sin e^x) \\cdot e^x = -e^x \\tan e^x$.",
    difficulty: "Easy",
    topic: "Chain Rule & Implicit Differentiation",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-19",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $2x + 3y = \\sin x$, then $\\frac{dy}{dx}$ equals:",
    options: [
      "$\\frac{\\cos x + 2}{3}$",
      "$\\frac{2 - \\cos x}{3}$",
      "$\\frac{\\sin x - 2}{3}$",
      "$\\frac{\\cos x - 2}{3}$"
    ],
    correctIndex: 3,
    explanation: "Differentiating implicitly with respect to $x$ gives $2 + 3\\frac{dy}{dx} = \\cos x \\implies \\frac{dy}{dx} = \\frac{\\cos x - 2}{3}$.",
    difficulty: "Easy",
    topic: "Chain Rule & Implicit Differentiation",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-20",
    subject: "mathematics",
    chapterId: "math-5",
    question: "For $x > 0$, the derivative of $y = \\sec(\\tan\\sqrt{x})$ with respect to $x$ is:",
    options: [
      "$\\frac{\\sec(\\tan\\sqrt{x})\\tan(\\tan\\sqrt{x})\\sec^2\\sqrt{x}}{2\\sqrt{x}}$",
      "$\\sec(\\tan\\sqrt{x})\\tan(\\tan\\sqrt{x})\\sec^2\\sqrt{x}$",
      "$\\frac{\\sec(\\tan\\sqrt{x})\\sec^2\\sqrt{x}}{2\\sqrt{x}}$",
      "$\\frac{\\tan(\\tan\\sqrt{x})\\sec^2\\sqrt{x}}{\\sqrt{x}}$"
    ],
    correctIndex: 0,
    explanation: "Applying the chain rule successively: $\\frac{dy}{dx} = \\sec(\\tan\\sqrt{x})\\tan(\\tan\\sqrt{x}) \\cdot \\sec^2(\\sqrt{x}) \\cdot \\frac{1}{2\\sqrt{x}}$.",
    difficulty: "Easy",
    topic: "Chain Rule & Implicit Differentiation",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-21",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The derivative of $f(x) = 5^x$ with respect to $x$ is:",
    options: ["$x \\cdot 5^{x - 1}$", "$5^x \\log_e 5$", "$\\frac{5^x}{\\log_e 5}$", "$5^x$"],
    correctIndex: 1,
    explanation: "Using $\\frac{d}{dx}(a^x) = a^x \\log_e a$ for $a > 0$, we obtain $\\frac{d}{dx}(5^x) = 5^x \\log_e 5$.",
    difficulty: "Easy",
    topic: "Logarithmic & Parametric Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-22",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\sin^{-1}\\left(2x\\sqrt{1 - x^2}\\right)$ for $-\\frac{1}{\\sqrt{2}} < x < \\frac{1}{\\sqrt{2}}$, then $\\frac{dy}{dx}$ is:",
    options: [
      "$\\frac{1}{\\sqrt{1 - x^2}}$",
      "$-\\frac{2}{\\sqrt{1 - x^2}}$",
      "$\\frac{2}{\\sqrt{1 - x^2}}$",
      "$\\frac{2x}{\\sqrt{1 - x^2}}$"
    ],
    correctIndex: 2,
    explanation: "Putting $x = \\sin\\theta$ with $\\theta \\in \\left(-\\frac{\\pi}{4}, \\frac{\\pi}{4}\\right)$, we have $2\\theta \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$, so $y = \\sin^{-1}(\\sin 2\\theta) = 2\\theta = 2\\sin^{-1} x$. Differentiating gives $\\frac{dy}{dx} = \\frac{2}{\\sqrt{1 - x^2}}$.",
    difficulty: "Easy",
    topic: "Chain Rule & Implicit Differentiation",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-23",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x = at^2$ and $y = 2at$ ($a \\neq 0$), then $\\frac{dy}{dx}$ at $t = 2$ is:",
    options: ["$2$", "$1$", "$4$", "$\\frac{1}{2}$"],
    correctIndex: 3,
    explanation: "We have $\\frac{dx}{dt} = 2at$ and $\\frac{dy}{dt} = 2a$, so $\\frac{dy}{dx} = \\frac{2a}{2at} = \\frac{1}{t}$. At $t = 2$, $\\frac{dy}{dx} = \\frac{1}{2}$.",
    difficulty: "Easy",
    topic: "Logarithmic & Parametric Derivatives",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-24",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = x^3 + \\tan x$, then $\\frac{d^2y}{dx^2}$ is equal to:",
    options: [
      "$6x + 2\\sec^2 x\\tan x$",
      "$6x + \\sec^2 x\\tan x$",
      "$6x + 2\\sec x\\tan x$",
      "$3x^2 + 2\\sec^2 x\\tan x$"
    ],
    correctIndex: 0,
    explanation: "First, $\\frac{dy}{dx} = 3x^2 + \\sec^2 x$. Differentiating again gives $\\frac{d^2y}{dx^2} = 6x + 2\\sec x(\\sec x\\tan x) = 6x + 2\\sec^2 x\\tan x$.",
    difficulty: "Easy",
    topic: "Second Order Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-25",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The number of points in the open interval $(0, 3)$ at which the greatest integer function $f(x) = [x]$ is NOT continuous is:",
    options: ["$3$", "$2$", "$1$", "$0$"],
    correctIndex: 1,
    explanation: "The greatest integer function $[x]$ is discontinuous at every integer point. The integers lying in $(0, 3)$ are $1$ and $2$, so there are $2$ points of discontinuity.",
    difficulty: "Easy",
    topic: "Continuity at a Point",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-26",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\log_7(\\log_e x)$ for $x > 1$, then $\\frac{dy}{dx}$ equals:",
    options: [
      "$\\frac{1}{x\\log_e x}$",
      "$\\frac{\\log_e 7}{x\\log_e x}$",
      "$\\frac{1}{x(\\log_e 7)(\\log_e x)}$",
      "$\\frac{7}{x\\log_e x}$"
    ],
    correctIndex: 2,
    explanation: "Using change of base, $y = \\frac{\\log_e(\\log_e x)}{\\log_e 7}$. Differentiating with respect to $x$ gives $\\frac{dy}{dx} = \\frac{1}{\\log_e 7} \\cdot \\frac{1}{\\log_e x} \\cdot \\frac{1}{x} = \\frac{1}{x(\\log_e 7)(\\log_e x)}$.",
    difficulty: "Easy",
    topic: "Logarithmic & Parametric Derivatives",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-27",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = e^{2x} + \\cos 3x$, then $f''(0)$ is equal to:",
    options: ["$13$", "$-13$", "$5$", "$-5$"],
    correctIndex: 3,
    explanation: "We compute $f'(x) = 2e^{2x} - 3\\sin 3x$ and $f''(x) = 4e^{2x} - 9\\cos 3x$. Evaluating at $x = 0$ gives $f''(0) = 4(1) - 9(1) = -5$.",
    difficulty: "Easy",
    topic: "Second Order Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-28",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = \\begin{cases} \\frac{e^{3x} - 1}{x}, & x \\neq 0 \\\\ k - 1, & x = 0 \\end{cases}$ is continuous at $x = 0$, then $k$ equals:",
    options: ["$4$", "$3$", "$2$", "$1$"],
    correctIndex: 0,
    explanation: "For continuity at $x = 0$, $k - 1 = \\lim_{x \\to 0} \\frac{e^{3x} - 1}{x} = 3 \\lim_{x \\to 0} \\frac{e^{3x} - 1}{3x} = 3(1) = 3$. Hence $k = 4$.",
    difficulty: "Moderate",
    topic: "Continuity at a Point",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-29",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = \\begin{cases} ax + 1, & x \\le 3 \\\\ bx + 3, & x > 3 \\end{cases}$ is continuous at $x = 3$, then the relation between $a$ and $b$ is:",
    options: [
      "$a + b = \\frac{2}{3}$",
      "$a - b = \\frac{2}{3}$",
      "$a - b = \\frac{4}{3}$",
      "$3a - b = 2$"
    ],
    correctIndex: 1,
    explanation: "Equating left-hand and right-hand limits at $x = 3$ gives $3a + 1 = 3b + 3 \\implies 3(a - b) = 2 \\implies a - b = \\frac{2}{3}$.",
    difficulty: "Moderate",
    topic: "Continuity at a Point",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-30",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\cos^{-1}\\left(\\frac{1 - x^2}{1 + x^2}\\right)$ for $x > 0$, then $\\frac{dy}{dx}$ is equal to:",
    options: [
      "$-\\frac{2}{1 + x^2}$",
      "$\\frac{1}{1 + x^2}$",
      "$\\frac{2}{1 + x^2}$",
      "$\\frac{2x}{1 + x^2}$"
    ],
    correctIndex: 2,
    explanation: "Let $x = \\tan\\theta$ with $\\theta \\in \\left(0, \\frac{\\pi}{2}\\right)$, so $2\\theta \\in (0, \\pi)$. Then $y = \\cos^{-1}(\\cos 2\\theta) = 2\\theta = 2\\tan^{-1} x$, giving $\\frac{dy}{dx} = \\frac{2}{1 + x^2}$.",
    difficulty: "Moderate",
    topic: "Chain Rule & Implicit Differentiation",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-31",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $\\sin^2 y + \\cos(xy) = \\pi$, then $\\frac{dy}{dx}$ is:",
    options: [
      "$\\frac{x\\sin(xy)}{\\sin 2y - y\\sin(xy)}$",
      "$-\\frac{y\\sin(xy)}{\\sin 2y - x\\sin(xy)}$",
      "$\\frac{y\\sin(xy)}{\\sin 2y + x\\sin(xy)}$",
      "$\\frac{y\\sin(xy)}{\\sin 2y - x\\sin(xy)}$"
    ],
    correctIndex: 3,
    explanation: "Differentiating implicitly gives $2\\sin y\\cos y \\frac{dy}{dx} - \\sin(xy)\\left(y + x\\frac{dy}{dx}\\right) = 0$. Grouping $\\frac{dy}{dx}$ terms yields $(\\sin 2y - x\\sin(xy))\\frac{dy}{dx} = y\\sin(xy)$, so $\\frac{dy}{dx} = \\frac{y\\sin(xy)}{\\sin 2y - x\\sin(xy)}$.",
    difficulty: "Moderate",
    topic: "Chain Rule & Implicit Differentiation",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-32",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x = a\\sec\\theta$ and $y = b\\tan\\theta$, then $\\frac{dy}{dx}$ at $\\theta = \\frac{\\pi}{6}$ is:",
    options: ["$\\frac{2b}{a}$", "$\\frac{b}{2a}$", "$\\frac{2a}{b}$", "$\\frac{\\sqrt{3}b}{a}$"],
    correctIndex: 0,
    explanation: "We have $\\frac{dx}{d\\theta} = a\\sec\\theta\\tan\\theta$ and $\\frac{dy}{d\\theta} = b\\sec^2\\theta$. Hence $\\frac{dy}{dx} = \\frac{b\\sec\\theta}{a\\tan\\theta} = \\frac{b}{a\\sin\\theta}$. At $\\theta = \\frac{\\pi}{6}$, $\\frac{dy}{dx} = \\frac{b}{a(1/2)} = \\frac{2b}{a}$.",
    difficulty: "Moderate",
    topic: "Logarithmic & Parametric Derivatives",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-33",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = (\\log_e x)^{\\cos x}$ for $x > 1$, then $\\frac{dy}{dx}$ equals:",
    options: [
      "$(\\log_e x)^{\\cos x}\\left[\\frac{\\cos x}{x} - \\sin x\\log_e(\\log_e x)\\right]$",
      "$(\\log_e x)^{\\cos x}\\left[\\frac{\\cos x}{x\\log_e x} - \\sin x\\log_e(\\log_e x)\\right]$",
      "$(\\log_e x)^{\\cos x}\\left[\\frac{\\cos x}{x\\log_e x} + \\sin x\\log_e(\\log_e x)\\right]$",
      "$\\cos x(\\log_e x)^{\\cos x - 1} \\cdot \\frac{1}{x}$"
    ],
    correctIndex: 1,
    explanation: "Taking natural log gives $\\log_e y = \\cos x \\cdot \\log_e(\\log_e x)$. Differentiating with respect to $x$ yields $\\frac{1}{y}\\frac{dy}{dx} = \\cos x \\cdot \\frac{1}{x\\log_e x} - \\sin x\\log_e(\\log_e x)$, giving $\\frac{dy}{dx} = (\\log_e x)^{\\cos x}\\left[\\frac{\\cos x}{x\\log_e x} - \\sin x\\log_e(\\log_e x)\\right]$.",
    difficulty: "Moderate",
    topic: "Logarithmic & Parametric Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-34",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = 3e^{2x} + 2e^{3x}$, then $\\frac{d^2y}{dx^2} - 5\\frac{dy}{dx} + 6y$ is equal to:",
    options: ["$1$", "$6$", "$0$", "$5$"],
    correctIndex: 2,
    explanation: "Here $y' = 6e^{2x} + 6e^{3x}$ and $y'' = 12e^{2x} + 18e^{3x}$. Substituting gives $y'' - 5y' + 6y = (12 - 30 + 18)e^{2x} + (18 - 30 + 12)e^{3x} = 0$.",
    difficulty: "Moderate",
    topic: "Second Order Derivatives",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-35",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The derivative of $\\tan^{-1}\\left(\\frac{x}{\\sqrt{1 - x^2}}\\right)$ with respect to $\\sin^{-1}(2x\\sqrt{1 - x^2})$ for $x \\in \\left(-\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$ is:",
    options: ["$2$", "$1$", "$-\\frac{1}{2}$", "$\\frac{1}{2}$"],
    correctIndex: 3,
    explanation: "Let $x = \\sin\\theta$ for $\\theta \\in \\left(-\\frac{\\pi}{4}, \\frac{\\pi}{4}\\right)$. Then $u = \\tan^{-1}(\\tan\\theta) = \\sin^{-1} x$ and $v = \\sin^{-1}(\\sin 2\\theta) = 2\\sin^{-1} x$. Thus $\\frac{du}{dv} = \\frac{1}{2}$.",
    difficulty: "Moderate",
    topic: "Logarithmic & Parametric Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-36",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\tan^{-1} x$, then $(1 + x^2)\\frac{d^2y}{dx^2} + 2x\\frac{dy}{dx}$ is equal to:",
    options: ["$0$", "$1$", "$2$", "$-1$"],
    correctIndex: 0,
    explanation: "Differentiating $y = \\tan^{-1} x$ gives $\\frac{dy}{dx} = \\frac{1}{1 + x^2}$, so $(1 + x^2)\\frac{dy}{dx} = 1$. Differentiating again with respect to $x$ yields $(1 + x^2)\\frac{d^2y}{dx^2} + 2x\\frac{dy}{dx} = 0$.",
    difficulty: "Moderate",
    topic: "Second Order Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-37",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x = a\\left(\\cos t + \\log_e\\tan\\frac{t}{2}\\right)$ and $y = a\\sin t$ for $0 < t < \\frac{\\pi}{2}$, then $\\frac{dy}{dx}$ equals:",
    options: ["$\\cot t$", "$\\tan t$", "$\\sin t$", "$\\sec t$"],
    correctIndex: 1,
    explanation: "We have $\\frac{dx}{dt} = a\\left(-\\sin t + \\frac{\\frac{1}{2}\\sec^2(t/2)}{\\tan(t/2)}\\right) = a\\left(-\\sin t + \\frac{1}{\\sin t}\\right) = \\frac{a\\cos^2 t}{\\sin t}$, and $\\frac{dy}{dt} = a\\cos t$. Therefore $\\frac{dy}{dx} = \\frac{a\\cos t}{a\\cos^2 t / \\sin t} = \\tan t$.",
    difficulty: "Moderate",
    topic: "Logarithmic & Parametric Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-38",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x^y \\cdot y^x = 1$ ($x, y > 0$), then $\\frac{dy}{dx}$ at the point $(1, 1)$ is:",
    options: ["$1$", "$0$", "$-1$", "$2$"],
    correctIndex: 2,
    explanation: "Taking $\\log_e$ gives $y\\log_e x + x\\log_e y = 0$. Differentiating with respect to $x$: $\\frac{y}{x} + (\\log_e x)\\frac{dy}{dx} + \\log_e y + \\frac{x}{y}\\frac{dy}{dx} = 0$. Substituting $x = 1, y = 1$ gives $1 + 0 + 0 + \\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -1$.",
    difficulty: "Moderate",
    topic: "Logarithmic & Parametric Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-39",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The function $f(x) = |x^2 - 4|$ is NOT differentiable at:",
    options: [
      "$x = 2$ only",
      "$x = 0$ only",
      "$x = -2, 0, 2$",
      "$x = -2$ and $x = 2$"
    ],
    correctIndex: 3,
    explanation: "The expression $x^2 - 4$ changes sign linearly at its simple roots $x = 2$ and $x = -2$, creating sharp corners at both points ($\\text{LHD} = -4$ and $\\text{RHD} = 4$ at $x = 2$, and similarly at $x = -2$). Hence $f$ is not differentiable at $x = -2$ and $x = 2$.",
    difficulty: "Moderate",
    topic: "Continuity at a Point",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-40",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $e^y(x + 1) = 1$ ($x > -1$), then $\\frac{d^2y}{dx^2}$ is equal to:",
    options: [
      "$\\left(\\frac{dy}{dx}\\right)^2$",
      "$-\\left(\\frac{dy}{dx}\\right)^2$",
      "$\\frac{dy}{dx}$",
      "$-\\frac{dy}{dx}$"
    ],
    correctIndex: 0,
    explanation: "Taking natural log gives $y = -\\log_e(x + 1)$, so $\\frac{dy}{dx} = -\\frac{1}{x + 1}$. Differentiating again gives $\\frac{d^2y}{dx^2} = \\frac{1}{(x + 1)^2} = \\left(\\frac{dy}{dx}\\right)^2$.",
    difficulty: "Moderate",
    topic: "Second Order Derivatives",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-41",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x = \\sqrt{a^{\\sin^{-1} t}}$ and $y = \\sqrt{a^{\\cos^{-1} t}}$ ($a > 0, |t| < 1$), then $\\frac{dy}{dx}$ is equal to:",
    options: ["$\\frac{y}{x}$", "$-\\frac{y}{x}$", "$-\\frac{x}{y}$", "$\\frac{x}{y}$"],
    correctIndex: 1,
    explanation: "Multiplying gives $xy = \\sqrt{a^{\\sin^{-1} t + \\cos^{-1} t}} = \\sqrt{a^{\\pi/2}} = a^{\\pi/4}$ (a constant). Differentiating $xy = \\text{constant}$ with respect to $x$ yields $x\\frac{dy}{dx} + y = 0 \\implies \\frac{dy}{dx} = -\\frac{y}{x}$.",
    difficulty: "Moderate",
    topic: "Logarithmic & Parametric Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-42",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\log_e\\left(x + \\sqrt{x^2 + a^2}\\right)$, then $(x^2 + a^2)\\frac{d^2y}{dx^2} + x\\frac{dy}{dx}$ equals:",
    options: ["$1$", "$a^2$", "$0$", "$-1$"],
    correctIndex: 2,
    explanation: "Differentiating gives $\\frac{dy}{dx} = \\frac{1}{\\sqrt{x^2 + a^2}}$, so $(x^2 + a^2)\\left(\\frac{dy}{dx}\\right)^2 = 1$. Differentiating again and dividing by $2\\frac{dy}{dx}$ gives $(x^2 + a^2)\\frac{d^2y}{dx^2} + x\\frac{dy}{dx} = 0$.",
    difficulty: "Moderate",
    topic: "Second Order Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-43",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = \\begin{cases} x^2 + ax + b, & 0 \\le x < 2 \\\\ 3x + 2, & 2 \\le x \\le 4 \\end{cases}$ is differentiable at $x = 2$, then $(a, b)$ is:",
    options: ["$(-1, 6)$", "$(1, 2)$", "$(-1, 4)$", "$(3, -2)$"],
    correctIndex: 0,
    explanation: "Continuity at $x = 2$ gives $4 + 2a + b = 3(2) + 2 = 8 \\implies 2a + b = 4$. Differentiability at $x = 2$ requires $\\text{LHD} = \\text{RHD} \\implies 2(2) + a = 3 \\implies a = -1$. Substituting back gives $b = 4 - 2(-1) = 6$.",
    difficulty: "Tricky",
    topic: "Continuity at a Point",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-44",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x = a\\cos^3\\theta$ and $y = a\\sin^3\\theta$ ($a > 0$), then $\\frac{d^2y}{dx^2}$ at $\\theta = \\frac{\\pi}{4}$ is:",
    options: [
      "$\\frac{2\\sqrt{2}}{3a}$",
      "$\\frac{4\\sqrt{2}}{3a}$",
      "$-\\frac{4\\sqrt{2}}{3a}$",
      "$\\frac{4}{3a}$"
    ],
    correctIndex: 1,
    explanation: "First, $\\frac{dy}{dx} = \\frac{3a\\sin^2\\theta\\cos\\theta}{-3a\\cos^2\\theta\\sin\\theta} = -\\tan\\theta$. Differentiating with respect to $x$ gives $\\frac{d^2y}{dx^2} = -\\sec^2\\theta \\cdot \\frac{d\\theta}{dx} = \\frac{-\\sec^2\\theta}{-3a\\cos^2\\theta\\sin\\theta} = \\frac{1}{3a\\cos^4\\theta\\sin\\theta}$. At $\\theta = \\frac{\\pi}{4}$, this equals $\\frac{1}{3a(1/4)(1/\\sqrt{2})} = \\frac{4\\sqrt{2}}{3a}$.",
    difficulty: "Tricky",
    topic: "Second Order Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-45",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = x^{x^{x^{\\dots \\infty}}}$ (for $0 < x < e^{1/e}$), then $x(1 - y\\log_e x)\\frac{dy}{dx}$ is equal to:",
    options: ["$y$", "$x^2$", "$y^2$", "$2y$"],
    correctIndex: 2,
    explanation: "From the infinite power tower, $y = x^y \\implies \\log_e y = y\\log_e x$. Differentiating with respect to $x$ gives $\\frac{1}{y}\\frac{dy}{dx} = \\frac{y}{x} + (\\log_e x)\\frac{dy}{dx}$, so $\\frac{1 - y\\log_e x}{y}\\frac{dy}{dx} = \\frac{y}{x} \\implies x(1 - y\\log_e x)\\frac{dy}{dx} = y^2$.",
    difficulty: "Tricky",
    topic: "Logarithmic & Parametric Derivatives",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-46",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $\\sin y = x\\sin(a + y)$ where $\\sin a \\neq 0$, then $\\frac{dy}{dx}$ is equal to:",
    options: [
      "$\\frac{\\sin^2(a + y)}{\\sin a}$",
      "$\\frac{\\sin a}{\\sin^2(a + y)}$",
      "$\\frac{\\sin^2 y}{\\sin a}$",
      "$-\\frac{\\sin^2(a + y)}{\\sin a}$"
    ],
    correctIndex: 0,
    explanation: "Writing $x = \\frac{\\sin y}{\\sin(a + y)}$ and differentiating with respect to $y$ gives $\\frac{dx}{dy} = \\frac{\\sin(a+y)\\cos y - \\sin y\\cos(a+y)}{\\sin^2(a+y)} = \\frac{\\sin(a+y-y)}{\\sin^2(a+y)} = \\frac{\\sin a}{\\sin^2(a+y)}$. Inverting yields $\\frac{dy}{dx} = \\frac{\\sin^2(a + y)}{\\sin a}$.",
    difficulty: "Tricky",
    topic: "Chain Rule & Implicit Differentiation",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-47",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The function $f(x) = \\begin{cases} \\frac{\\sqrt{1 + kx} - \\sqrt{1 - kx}}{x}, & -1 \\le x < 0 \\\\ \\frac{2x + 1}{x - 1}, & 0 \\le x \\le 1 \\end{cases}$ is continuous at $x = 0$. The value of $k$ is:",
    options: ["$1$", "$-1$", "$-\\frac{1}{2}$", "$\\frac{1}{2}$"],
    correctIndex: 1,
    explanation: "At $x = 0$, $f(0) = \\frac{1}{-1} = -1$. Rationalizing the numerator for $x < 0$ gives $\\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^-} \\frac{2kx}{x(\\sqrt{1 + kx} + \\sqrt{1 - kx})} = \\frac{2k}{2} = k$. Equating to $f(0) = -1$ gives $k = -1$.",
    difficulty: "Tricky",
    topic: "Continuity at a Point",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-48",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $(\\cos x)^y = (\\cos y)^x$ for $x, y \\in \\left(0, \\frac{\\pi}{2}\\right)$, then $\\frac{dy}{dx}$ is equal to:",
    options: [
      "$\\frac{x\\tan y + \\log_e\\cos x}{y\\tan x + \\log_e\\cos y}$",
      "$\\frac{y\\tan x - \\log_e\\cos y}{x\\tan y - \\log_e\\cos x}$",
      "$\\frac{y\\tan x + \\log_e\\cos y}{x\\tan y + \\log_e\\cos x}$",
      "$-\\frac{y\\tan x + \\log_e\\cos y}{x\\tan y + \\log_e\\cos x}$"
    ],
    correctIndex: 2,
    explanation: "Taking natural log gives $y\\log_e(\\cos x) = x\\log_e(\\cos y)$. Differentiating implicitly yields $-y\\tan x + (\\log_e\\cos x)\\frac{dy}{dx} = \\log_e(\\cos y) - x\\tan y\\frac{dy}{dx}$, hence $\\frac{dy}{dx} = \\frac{y\\tan x + \\log_e\\cos y}{x\\tan y + \\log_e\\cos x}$.",
    difficulty: "Tricky",
    topic: "Logarithmic & Parametric Derivatives",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-05-49",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = e^{a\\cos^{-1} x}$ for $-1 < x < 1$, then $(1 - x^2)\\frac{d^2y}{dx^2} - x\\frac{dy}{dx}$ is equal to:",
    options: ["$-a^2 y$", "$ay$", "$0$", "$a^2 y$"],
    correctIndex: 3,
    explanation: "Differentiating gives $\\frac{dy}{dx} = -\\frac{ay}{\\sqrt{1 - x^2}}$, so $(1 - x^2)\\left(\\frac{dy}{dx}\\right)^2 = a^2 y^2$. Differentiating again with respect to $x$ and dividing by $2\\frac{dy}{dx}$ yields $(1 - x^2)\\frac{d^2y}{dx^2} - x\\frac{dy}{dx} = a^2 y$.",
    difficulty: "Tricky",
    topic: "Second Order Derivatives",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-05-50",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The function $f(x) = \\sin|x| - |x|$ is:",
    options: [
      "Continuous everywhere but not differentiable at $x = 0$",
      "Discontinuous at $x = 0$",
      "Differentiable on $\\mathbb{R} - \\{0\\}$ only",
      "Differentiable for all $x \\in \\mathbb{R}$"
    ],
    correctIndex: 3,
    explanation: "For $x \\neq 0$, $f$ is clearly differentiable. At $x = 0$, $f(0) = 0$, $\\text{RHD} = \\lim_{h \\to 0^+} \\frac{\\sin h - h}{h} = 1 - 1 = 0$, and $\\text{LHD} = \\lim_{h \\to 0^-} \\frac{\\sin(-h) - (-h)}{h} = -1 + 1 = 0$. Since $\\text{LHD} = \\text{RHD} = 0$, $f$ is differentiable for all $x \\in \\mathbb{R}$.",
    difficulty: "Tricky",
    topic: "Continuity at a Point",
    source: "Self-Made GUJCET 2027"
  },

  // ==========================================
  // Chapter 6: Application of Derivatives (math-6)
  // ==========================================
  {
    id: "MATH-06-16",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A stone is dropped into a quiet lake and waves move in circles at a speed of $5\\text{ cm/s}$. At the instant when the radius of the circular wave is $8\\text{ cm}$, how fast is the enclosed area increasing?",
    options: [
      "$40\\pi\\text{ cm}^2/\\text{s}$",
      "$80\\pi\\text{ cm}^2/\\text{s}$",
      "$64\\pi\\text{ cm}^2/\\text{s}$",
      "$160\\pi\\text{ cm}^2/\\text{s}$"
    ],
    correctIndex: 1,
    explanation: "With $A = \\pi r^2$, we get $\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(8)(5) = 80\\pi\\text{ cm}^2/\\text{s}$.",
    difficulty: "Easy",
    topic: "Rate of Change",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-06-17",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = 3x + 17$ is:",
    options: [
      "Strictly decreasing on $\\mathbb{R}$",
      "Increasing on $(0, \\infty)$ only",
      "Strictly increasing on $\\mathbb{R}$",
      "Constant on $\\mathbb{R}$"
    ],
    correctIndex: 2,
    explanation: "Since $f'(x) = 3 > 0$ for all $x \\in \\mathbb{R}$, $f$ is strictly increasing on $\\mathbb{R}$.",
    difficulty: "Easy",
    topic: "Increasing & Decreasing Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-18",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The total cost $C(x)$ in rupees associated with the production of $x$ units of an item is $C(x) = 0.007x^3 - 0.003x^2 + 15x + 4000$. The marginal cost when $10$ units are produced is (in Rs.):",
    options: ["$17.10$", "$16.94$", "$18.04$", "$17.04$"],
    correctIndex: 3,
    explanation: "Marginal cost is $C'(x) = 0.021x^2 - 0.006x + 15$. At $x = 10$, $C'(10) = 0.021(100) - 0.006(10) + 15 = 2.1 - 0.06 + 15 = 17.04$.",
    difficulty: "Easy",
    topic: "Rate of Change",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-06-19",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The maximum value of $f(x) = -|x + 1| + 3$ for $x \\in \\mathbb{R}$ is:",
    options: ["$3$", "$0$", "$-1$", "$4$"],
    correctIndex: 0,
    explanation: "Since $|x + 1| \\ge 0$ for all $x \\in \\mathbb{R}$, we have $-|x + 1| + 3 \\le 3$, with equality at $x = -1$. Thus the maximum value is $3$.",
    difficulty: "Easy",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-20",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = e^{2x}$ is strictly increasing on:",
    options: [
      "$(0, \\infty)$ only",
      "$(-\\infty, \\infty)$",
      "$(-\\infty, 0)$ only",
      "$[0, 1]$ only"
    ],
    correctIndex: 1,
    explanation: "Since $f'(x) = 2e^{2x} > 0$ for every real $x$, $f$ is strictly increasing on $(-\\infty, \\infty)$.",
    difficulty: "Easy",
    topic: "Increasing & Decreasing Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-21",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The radius of a circle is increasing at the rate of $0.7\\text{ cm/s}$. What is the rate of increase of its circumference?",
    options: [
      "$0.7\\pi\\text{ cm/s}$",
      "$2.8\\pi\\text{ cm/s}$",
      "$1.4\\pi\\text{ cm/s}$",
      "$4.9\\pi\\text{ cm/s}$"
    ],
    correctIndex: 2,
    explanation: "Circumference is $C = 2\\pi r$, so $\\frac{dC}{dt} = 2\\pi \\frac{dr}{dt} = 2\\pi(0.7) = 1.4\\pi\\text{ cm/s}$.",
    difficulty: "Easy",
    topic: "Rate of Change",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-06-22",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The local minimum value of $f(x) = x^2 - 6x + 11$ is:",
    options: ["$3$", "$11$", "$-2$", "$2$"],
    correctIndex: 3,
    explanation: "Setting $f'(x) = 2x - 6 = 0$ gives $x = 3$. Since $f''(3) = 2 > 0$, $x = 3$ is a point of local minimum with value $f(3) = 9 - 18 + 11 = 2$.",
    difficulty: "Easy",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-23",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = \\cos x$ is strictly decreasing on the interval:",
    options: [
      "$(0, \\pi)$",
      "$(\\pi, 2\\pi)$",
      "$(0, 2\\pi)$",
      "$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$"
    ],
    correctIndex: 0,
    explanation: "We have $f'(x) = -\\sin x$. For $f'(x) < 0$, we need $\\sin x > 0$, which holds on $(0, \\pi)$.",
    difficulty: "Easy",
    topic: "Increasing & Decreasing Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-24",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The rate of change of the volume of a sphere with respect to its surface area when its radius is $r$ is:",
    options: ["$r$", "$\\frac{r}{2}$", "$2r$", "$\\frac{r}{4}$"],
    correctIndex: 1,
    explanation: "Since $V = \\frac{4}{3}\\pi r^3$ and $S = 4\\pi r^2$, we have $\\frac{dV}{dr} = 4\\pi r^2$ and $\\frac{dS}{dr} = 8\\pi r$. Thus $\\frac{dV}{dS} = \\frac{4\\pi r^2}{8\\pi r} = \\frac{r}{2}$.",
    difficulty: "Easy",
    topic: "Rate of Change",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-06-25",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The critical points of the function $f(x) = x^3 - 12x + 5$ are:",
    options: ["$x = 0, 2$", "$x = -4, 4$", "$x = -2, 2$", "$x = -5, 5$"],
    correctIndex: 2,
    explanation: "Setting $f'(x) = 3x^2 - 12 = 0$ gives $x^2 = 4$, so the critical points are $x = -2$ and $x = 2$.",
    difficulty: "Easy",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-26",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The minimum value of $f(x) = \\sin 2x + 5$ for $x \\in \\mathbb{R}$ is:",
    options: ["$6$", "$5$", "$3$", "$4$"],
    correctIndex: 3,
    explanation: "Since $-1 \\le \\sin 2x \\le 1$ for all $x \\in \\mathbb{R}$, the minimum value of $\\sin 2x + 5$ is $-1 + 5 = 4$.",
    difficulty: "Easy",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-27",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The length $x$ of a rectangle is decreasing at $3\\text{ cm/min}$ and the width $y$ is increasing at $2\\text{ cm/min}$. The rate of change of its perimeter is:",
    options: [
      "$-2\\text{ cm/min}$",
      "$2\\text{ cm/min}$",
      "$-1\\text{ cm/min}$",
      "$10\\text{ cm/min}$"
    ],
    correctIndex: 0,
    explanation: "Perimeter is $P = 2(x + y)$, so $\\frac{dP}{dt} = 2\\left(\\frac{dx}{dt} + \\frac{dy}{dt}\\right) = 2(-3 + 2) = -2\\text{ cm/min}$.",
    difficulty: "Easy",
    topic: "Rate of Change",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-28",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A balloon which always remains spherical has a variable diameter $\\frac{3}{2}(2x + 1)$. The rate of change of its volume with respect to $x$ is:",
    options: [
      "$\\frac{27\\pi}{8}(2x + 1)^2$",
      "$\\frac{9\\pi}{8}(2x + 1)^2$",
      "$\\frac{27\\pi}{4}(2x + 1)^2$",
      "$\\frac{27\\pi}{16}(2x + 1)^2$"
    ],
    correctIndex: 0,
    explanation: "The radius is $r = \\frac{3}{4}(2x + 1)$, so $V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi\\left(\\frac{27}{64}\\right)(2x + 1)^3 = \\frac{9\\pi}{16}(2x + 1)^3$. Differentiating gives $\\frac{dV}{dx} = \\frac{9\\pi}{16} \\cdot 3(2x + 1)^2 \\cdot 2 = \\frac{27\\pi}{8}(2x + 1)^2$.",
    difficulty: "Moderate",
    topic: "Rate of Change",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-06-29",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The intervals in which $f(x) = 2x^3 - 3x^2 - 36x + 7$ is strictly increasing are:",
    options: [
      "$(-2, 3)$",
      "$(-\\infty, -3) \\cup (2, \\infty)$",
      "$(-\\infty, -2) \\cup (3, \\infty)$",
      "$(3, \\infty)$ only"
    ],
    correctIndex: 2,
    explanation: "We have $f'(x) = 6x^2 - 6x - 36 = 6(x - 3)(x + 2)$. Thus $f'(x) > 0$ when $x \\in (-\\infty, -2) \\cup (3, \\infty)$.",
    difficulty: "Moderate",
    topic: "Increasing & Decreasing Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-30",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A man of height $1.6\\text{ m}$ walks at a uniform speed of $0.3\\text{ m/s}$ away from a lamp post $4\\text{ m}$ high. The rate at which the length of his shadow increases is:",
    options: ["$0.3\\text{ m/s}$", "$0.45\\text{ m/s}$", "$0.15\\text{ m/s}$", "$0.2\\text{ m/s}$"],
    correctIndex: 3,
    explanation: "If the man is at distance $x$ from the lamp post and his shadow has length $s$, similar triangles give $\\frac{4}{x + s} = \\frac{1.6}{s} \\implies 2.4s = 1.6x \\implies s = \\frac{2}{3}x$. Therefore $\\frac{ds}{dt} = \\frac{2}{3}\\frac{dx}{dt} = \\frac{2}{3}(0.3) = 0.2\\text{ m/s}$.",
    difficulty: "Moderate",
    topic: "Rate of Change",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-06-31",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A particle moves along the curve $6y = x^3 + 2$. The points on the curve at which the $y$-coordinate is changing $8$ times as fast as the $x$-coordinate are:",
    options: [
      "$(4, 11)$ and $\\left(-4, -\\frac{31}{3}\\right)$",
      "$(4, 11)$ and $(-4, -11)$",
      "$\\left(2, \\frac{5}{3}\\right)$ and $(-2, -1)$",
      "$(4, 11)$ only"
    ],
    correctIndex: 0,
    explanation: "Differentiating $6y = x^3 + 2$ gives $6\\frac{dy}{dt} = 3x^2\\frac{dx}{dt}$. Setting $\\frac{dy}{dt} = 8\\frac{dx}{dt}$ yields $48 = 3x^2 \\implies x = \\pm 4$. Substituting into $6y = x^3 + 2$ gives $(4, 11)$ and $\\left(-4, -\\frac{31}{3}\\right)$.",
    difficulty: "Moderate",
    topic: "Rate of Change",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-32",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = \\log_e(1 + x) - \\frac{2x}{2 + x}$ for $x > -1$ is:",
    options: [
      "Decreasing on $(-1, \\infty)$",
      "Increasing on $(-1, \\infty)$",
      "Increasing on $(0, \\infty)$ and decreasing on $(-1, 0)$",
      "Neither increasing nor decreasing on $(0, \\infty)$"
    ],
    correctIndex: 1,
    explanation: "We compute $f'(x) = \\frac{1}{1+x} - \\frac{4}{(2+x)^2} = \\frac{x^2}{(1+x)(2+x)^2}$. For all $x > -1$, $(1+x) > 0$ and $x^2 \\ge 0$, so $f'(x) \\ge 0$. Hence $f$ is increasing on $(-1, \\infty)$.",
    difficulty: "Moderate",
    topic: "Increasing & Decreasing Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-06-33",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The local maximum value of the function $f(x) = \\frac{\\log_e x}{x}$ ($x > 0$) is:",
    options: ["$e$", "$1$", "$\\frac{1}{e}$", "$\\frac{2}{e^2}$"],
    correctIndex: 2,
    explanation: "Setting $f'(x) = \\frac{1 - \\log_e x}{x^2} = 0$ gives $x = e$. Since $f'(x) > 0$ for $0 < x < e$ and $f'(x) < 0$ for $x > e$, $f$ attains a local maximum at $x = e$ with value $f(e) = \\frac{\\log_e e}{e} = \\frac{1}{e}$.",
    difficulty: "Moderate",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-34",
    subject: "mathematics",
    chapterId: "math-6",
    question: "Two positive numbers whose sum is $16$ and the sum of whose cubes is minimum are:",
    options: ["$4, 12$", "$6, 10$", "$2, 14$", "$8, 8$"],
    correctIndex: 3,
    explanation: "Let the numbers be $x$ and $16 - x$. Minimize $S(x) = x^3 + (16 - x)^3$. Setting $S'(x) = 3x^2 - 3(16 - x)^2 = 0$ gives $x = 16 - x \\implies x = 8$, with $S''(8) = 96 > 0$. Thus the numbers are $8, 8$.",
    difficulty: "Moderate",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-35",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The absolute minimum value of $f(x) = 3x^4 - 8x^3 + 12x^2 - 48x + 25$ on $[0, 3]$ is:",
    options: ["$25$", "$-39$", "$16$", "$-25$"],
    correctIndex: 1,
    explanation: "Setting $f'(x) = 12x^3 - 24x^2 + 24x - 48 = 12(x^2 + 2)(x - 2) = 0$ gives only $x = 2 \\in [0, 3]$. Evaluating at endpoints and critical point: $f(0) = 25$, $f(2) = 48 - 64 + 48 - 96 + 25 = -39$, and $f(3) = 16$. The absolute minimum is $-39$.",
    difficulty: "Moderate",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-36",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = x^x$ ($x > 0$) attains its minimum value at:",
    options: ["$x = e$", "$x = 1$", "$x = \\frac{1}{e}$", "$x = e^{-e}$"],
    correctIndex: 2,
    explanation: "Writing $\\log_e y = x\\log_e x$ and differentiating gives $\\frac{1}{y}\\frac{dy}{dx} = 1 + \\log_e x = 0 \\implies x = \\frac{1}{e}$. Since $y''(1/e) > 0$, the minimum occurs at $x = \\frac{1}{e}$.",
    difficulty: "Moderate",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-37",
    subject: "mathematics",
    chapterId: "math-6",
    question: "On $\\left[0, \\frac{\\pi}{2}\\right]$, the function $f(x) = \\sin 3x$ is strictly decreasing on the interval:",
    options: [
      "$\\left(0, \\frac{\\pi}{6}\\right)$",
      "$\\left(0, \\frac{\\pi}{3}\\right)$",
      "$\\left(\\frac{\\pi}{3}, \\frac{\\pi}{2}\\right)$",
      "$\\left(\\frac{\\pi}{6}, \\frac{\\pi}{2}\\right)$"
    ],
    correctIndex: 3,
    explanation: "We have $f'(x) = 3\\cos 3x < 0 \\iff 3x \\in \\left(\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\right) \\iff x \\in \\left(\\frac{\\pi}{6}, \\frac{\\pi}{2}\\right)$ within $\\left[0, \\frac{\\pi}{2}\\right]$.",
    difficulty: "Moderate",
    topic: "Increasing & Decreasing Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-06-38",
    subject: "mathematics",
    chapterId: "math-6",
    question: "Sand is pouring from a pipe at $12\\text{ cm}^3/\\text{s}$ to form a cone on the ground such that its height is always one-sixth of the base radius. When the height is $4\\text{ cm}$, the height is increasing at:",
    options: [
      "$\\frac{1}{48\\pi}\\text{ cm/s}$",
      "$\\frac{1}{16\\pi}\\text{ cm/s}$",
      "$\\frac{1}{12\\pi}\\text{ cm/s}$",
      "$\\frac{1}{4\\pi}\\text{ cm/s}$"
    ],
    correctIndex: 0,
    explanation: "Since $h = \\frac{r}{6}$, we have $r = 6h$, so $V = \\frac{1}{3}\\pi r^2 h = 12\\pi h^3$. Differentiating gives $\\frac{dV}{dt} = 36\\pi h^2 \\frac{dh}{dt} = 12 \\implies \\frac{dh}{dt} = \\frac{1}{3\\pi h^2}$. At $h = 4\\text{ cm}$, $\\frac{dh}{dt} = \\frac{1}{48\\pi}\\text{ cm/s}$.",
    difficulty: "Moderate",
    topic: "Rate of Change",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-39",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = \\frac{x}{x^2 + 1}$ is strictly increasing on the interval:",
    options: [
      "$(-\\infty, -1) \\cup (1, \\infty)$",
      "$(-1, 1)$",
      "$(0, \\infty)$",
      "$(-\\infty, 0)$"
    ],
    correctIndex: 1,
    explanation: "We find $f'(x) = \\frac{(x^2 + 1) - x(2x)}{(x^2 + 1)^2} = \\frac{1 - x^2}{(x^2 + 1)^2}$. Thus $f'(x) > 0 \\iff 1 - x^2 > 0 \\iff x \\in (-1, 1)$.",
    difficulty: "Moderate",
    topic: "Increasing & Decreasing Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-40",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The sum of the absolute maximum and absolute minimum values of $f(x) = \\sin x + \\cos x$ on $[0, \\pi]$ is:",
    options: ["$\\sqrt{2} + 1$", "$0$", "$\\sqrt{2} - 1$", "$2\\sqrt{2}$"],
    correctIndex: 2,
    explanation: "Setting $f'(x) = \\cos x - \\sin x = 0$ gives $x = \\frac{\\pi}{4} \\in [0, \\pi]$. Evaluating $f(0) = 1$, $f\\left(\\frac{\\pi}{4}\\right) = \\sqrt{2}$, and $f(\\pi) = -1$, the absolute maximum is $\\sqrt{2}$ and the absolute minimum is $-1$. Their sum is $\\sqrt{2} - 1$.",
    difficulty: "Moderate",
    topic: "Maxima & Minima",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-06-41",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A rectangular sheet of tin $45\\text{ cm}$ by $24\\text{ cm}$ is made into an open box by cutting equal squares of side $x$ from each corner and folding up the flaps. For the volume to be maximum, $x$ equals:",
    options: ["$4\\text{ cm}$", "$6\\text{ cm}$", "$18\\text{ cm}$", "$5\\text{ cm}$"],
    correctIndex: 3,
    explanation: "The volume is $V(x) = x(45 - 2x)(24 - 2x) = 4x^3 - 138x^2 + 1080x$ for $0 < x < 12$. Setting $V'(x) = 12(x^2 - 23x + 90) = 12(x - 5)(x - 18) = 0$ gives $x = 5\\text{ cm}$ (since $x < 12$), with $V''(5) < 0$.",
    difficulty: "Moderate",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-42",
    subject: "mathematics",
    chapterId: "math-6",
    question: "On $[0, \\pi]$, the function $f(x) = \\frac{4\\sin x}{2 + \\cos x} - x$ is increasing on the interval:",
    options: [
      "$\\left[0, \\frac{\\pi}{2}\\right]$",
      "$\\left[\\frac{\\pi}{2}, \\pi\\right]$",
      "$\\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right]$",
      "$\\left[\\frac{\\pi}{3}, \\pi\\right]$"
    ],
    correctIndex: 0,
    explanation: "Differentiating gives $f'(x) = \\frac{4\\cos x(2 + \\cos x) + 4\\sin^2 x}{(2 + \\cos x)^2} - 1 = \\frac{\\cos x(4 - \\cos x)}{(2 + \\cos x)^2}$. Since $4 - \\cos x > 0$, $f'(x) \\ge 0 \\iff \\cos x \\ge 0$, which on $[0, \\pi]$ is $\\left[0, \\frac{\\pi}{2}\\right]$.",
    difficulty: "Moderate",
    topic: "Increasing & Decreasing Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-43",
    subject: "mathematics",
    chapterId: "math-6",
    question: "If $f(x) = ax + \\sin x + 2$ is strictly increasing on $\\mathbb{R}$, then the set of all possible values of $a$ is:",
    options: ["$a > 1$", "$a \\ge 1$", "$a > 0$", "$a \\ge 0$"],
    correctIndex: 1,
    explanation: "We have $f'(x) = a + \\cos x$. For $f$ to be strictly increasing on $\\mathbb{R}$, we need $a + \\cos x \\ge 0$ for all $x \\in \\mathbb{R}$ with equality at isolated points only. Since $\\min(\\cos x) = -1$, $a \\ge 1$ (at $a = 1$, $f'(x) = 0$ only at odd multiples of $\\pi$).",
    difficulty: "Tricky",
    topic: "Increasing & Decreasing Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-06-44",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A point on the parabola $x^2 = 2y$ that is nearest to the point $(0, 5)$ is:",
    options: ["$(2, 2)$", "$(0, 0)$", "$(2\\sqrt{2}, 4)$", "$(4, 8)$"],
    correctIndex: 2,
    explanation: "For any point $(x, y)$ on $x^2 = 2y$, the squared distance to $(0, 5)$ is $D^2 = x^2 + (y - 5)^2 = 2y + (y - 5)^2 = y^2 - 8y + 25$. Minimizing gives $\\frac{d(D^2)}{dy} = 2y - 8 = 0 \\implies y = 4$, whence $x = \\pm 2\\sqrt{2}$. Thus $(2\\sqrt{2}, 4)$ is a nearest point.",
    difficulty: "Tricky",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-45",
    subject: "mathematics",
    chapterId: "math-6",
    question: "If the volume of a right circular cone of semi-vertical angle $\\alpha$ is maximum for a given slant height $l$, then $\\tan\\alpha$ equals:",
    options: ["$1$", "$\\frac{1}{\\sqrt{2}}$", "$2$", "$\\sqrt{2}$"],
    correctIndex: 3,
    explanation: "With $r = l\\sin\\alpha$ and $h = l\\cos\\alpha$, the volume is $V(\\alpha) = \\frac{1}{3}\\pi l^3 \\sin^2\\alpha\\cos\\alpha$. Setting $\\frac{dV}{d\\alpha} = \\frac{1}{3}\\pi l^3(2\\sin\\alpha\\cos^2\\alpha - \\sin^3\\alpha) = 0$ gives $\\tan^2\\alpha = 2 \\implies \\tan\\alpha = \\sqrt{2}$.",
    difficulty: "Tricky",
    topic: "Maxima & Minima",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-06-46",
    subject: "mathematics",
    chapterId: "math-6",
    question: "An open tank with a square base of side $x$ and vertical sides of depth $h$ is to hold a fixed volume $V$. For the total surface area of the tank to be minimum, the ratio $x : h$ is:",
    options: ["$1 : 1$", "$2 : 1$", "$1 : 2$", "$4 : 1$"],
    correctIndex: 1,
    explanation: "With $V = x^2 h$, the surface area is $S(x) = x^2 + 4xh = x^2 + \\frac{4V}{x}$. Setting $S'(x) = 2x - \\frac{4V}{x^2} = 0$ yields $2x^3 = 4V = 4x^2 h \\implies x = 2h$, so $x : h = 2 : 1$.",
    difficulty: "Tricky",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-47",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The absolute maximum value of $f(x) = \\sin x + \\frac{1}{2}\\cos 2x$ on the interval $\\left[0, \\frac{\\pi}{2}\\right]$ is:",
    options: ["$\\frac{1}{2}$", "$1$", "$\\frac{3}{4}$", "$\\frac{5}{4}$"],
    correctIndex: 2,
    explanation: "Setting $f'(x) = \\cos x - \\sin 2x = \\cos x(1 - 2\\sin x) = 0$ gives $x = \\frac{\\pi}{6}$ and $x = \\frac{\\pi}{2}$. Evaluating $f(0) = \\frac{1}{2}$, $f\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4}$, and $f\\left(\\frac{\\pi}{2}\\right) = \\frac{1}{2}$ shows the maximum is $\\frac{3}{4}$.",
    difficulty: "Tricky",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-48",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The maximum area of a triangle that can be inscribed in a circle of radius $R$ is:",
    options: [
      "$\\frac{\\sqrt{3}}{4}R^2$",
      "$\\frac{3}{4}R^2$",
      "$\\frac{3\\sqrt{3}}{2}R^2$",
      "$\\frac{3\\sqrt{3}}{4}R^2$"
    ],
    correctIndex: 3,
    explanation: "For maximum area, the inscribed triangle is equilateral with side $a = \\sqrt{3}R$. Its area is $\\frac{\\sqrt{3}}{4}(\\sqrt{3}R)^2 = \\frac{3\\sqrt{3}}{4}R^2$.",
    difficulty: "Tricky",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-49",
    subject: "mathematics",
    chapterId: "math-6",
    question: "If $x > 0$, $y > 0$, and $x^2 y^3 = 6^5$, then the minimum value of $2x + 3y$ is:",
    options: ["$30$", "$25$", "$36$", "$12$"],
    correctIndex: 0,
    explanation: "Substituting $y = 6^{5/3} x^{-2/3}$ into $S(x) = 2x + 3y$ gives $S'(x) = 2 - 2\\cdot 6^{5/3} x^{-5/3} = 0 \\implies x = 6$, whence $y = 6$. Since $S''(6) > 0$, the minimum value is $2(6) + 3(6) = 30$.",
    difficulty: "Tricky",
    topic: "Maxima & Minima",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-06-50",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A window is in the form of a rectangle surmounted by a semicircular opening. If the total perimeter of the window is $10\\text{ m}$, the radius of the semicircle that admits maximum light is:",
    options: [
      "$\\frac{5}{\\pi + 4}\\text{ m}$",
      "$\\frac{10}{\\pi + 4}\\text{ m}$",
      "$\\frac{10}{\\pi + 2}\\text{ m}$",
      "$\\frac{20}{\\pi + 4}\\text{ m}$"
    ],
    correctIndex: 1,
    explanation: "Let the semicircle have radius $r$ and the rectangle have height $h$. The perimeter is $2r + 2h + \\pi r = 10 \\implies 2h = 10 - (2 + \\pi)r$. Area is $A(r) = 2rh + \\frac{1}{2}\\pi r^2 = 10r - \\left(2 + \\frac{\\pi}{2}\\right)r^2$. Setting $A'(r) = 10 - (4 + \\pi)r = 0$ gives $r = \\frac{10}{\\pi + 4}\\text{ m}$.",
    difficulty: "Tricky",
    topic: "Maxima & Minima",
    source: "GUJCET PYQ Pattern"
  },

  // ==========================================
  // Chapter 7: Integrals (math-7)
  // ==========================================
  {
    id: "MATH-07-16",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{1 - \\sin x}{\\cos^2 x}\\,dx$ is equal to:",
    options: [
      "$\\tan x + \\sec x + C$",
      "$\\sec x - \\tan x + C$",
      "$\\tan x - \\sec x + C$",
      "$-\\tan x - \\sec x + C$"
    ],
    correctIndex: 2,
    explanation: "Splitting the fraction gives $\\int (\\sec^2 x - \\sec x\\tan x)\\,dx = \\tan x - \\sec x + C$.",
    difficulty: "Easy",
    topic: "Substitution & Partial Fractions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-07-17",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For $x > 0$, the integral $\\int \\frac{dx}{x + x\\log_e x}$ equals:",
    options: [
      "$\\log_e|x + \\log_e x| + C$",
      "$\\frac{1}{(1 + \\log_e x)^2} + C$",
      "$\\log_e(\\log_e x) + C$",
      "$\\log_e|1 + \\log_e x| + C$"
    ],
    correctIndex: 3,
    explanation: "Factoring the denominator gives $\\int \\frac{dx}{x(1 + \\log_e x)}$. Substituting $t = 1 + \\log_e x$ ($dt = \\frac{dx}{x}$) yields $\\int \\frac{dt}{t} = \\log_e|1 + \\log_e x| + C$.",
    difficulty: "Easy",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-18",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{dx}{\\sin^2 x \\cos^2 x}$ is equal to:",
    options: [
      "$\\tan x - \\cot x + C$",
      "$\\tan x + \\cot x + C$",
      "$\\cot x - \\tan x + C$",
      "$-\\tan x - \\cot x + C$"
    ],
    correctIndex: 0,
    explanation: "Writing $1 = \\sin^2 x + \\cos^2 x$, the integrand becomes $\\frac{\\sin^2 x + \\cos^2 x}{\\sin^2 x \\cos^2 x} = \\sec^2 x + \\csc^2 x$. Integrating gives $\\tan x - \\cot x + C$.",
    difficulty: "Easy",
    topic: "Substitution & Partial Fractions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-07-19",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For $x > 0$, $\\int \\frac{(\\log_e x)^2}{x}\\,dx$ is equal to:",
    options: [
      "$\\frac{2\\log_e x}{x} + C$",
      "$\\frac{(\\log_e x)^3}{3} + C$",
      "$(\\log_e x)^3 + C$",
      "$\\frac{(\\log_e x)^2}{2} + C$"
    ],
    correctIndex: 1,
    explanation: "Put $t = \\log_e x$, so $dt = \\frac{dx}{x}$. Then $\\int t^2\\,dt = \\frac{t^3}{3} + C = \\frac{(\\log_e x)^3}{3} + C$.",
    difficulty: "Easy",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-20",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of the definite integral $\\int_0^1 x e^{x^2}\\,dx$ is:",
    options: ["$e - 1$", "$\\frac{e + 1}{2}$", "$\\frac{e - 1}{2}$", "$2(e - 1)$"],
    correctIndex: 2,
    explanation: "Substituting $t = x^2$ ($dt = 2x\\,dx$) changes the limits to $0$ and $1$. Thus $\\frac{1}{2}\\int_0^1 e^t\\,dt = \\frac{e - 1}{2}$.",
    difficulty: "Easy",
    topic: "Properties of Definite Integrals",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-21",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For $x > 0$, $\\int \\frac{\\cos\\sqrt{x}}{\\sqrt{x}}\\,dx$ equals:",
    options: [
      "$\\sin\\sqrt{x} + C$",
      "$-2\\sin\\sqrt{x} + C$",
      "$\\frac{1}{2}\\sin\\sqrt{x} + C$",
      "$2\\sin\\sqrt{x} + C$"
    ],
    correctIndex: 3,
    explanation: "Substituting $t = \\sqrt{x}$ ($dt = \\frac{dx}{2\\sqrt{x}}$) transforms the integral to $2\\int \\cos t\\,dt = 2\\sin\\sqrt{x} + C$.",
    difficulty: "Easy",
    topic: "Substitution & Partial Fractions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-07-22",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{dx}{x^2 - 16}$ equals:",
    options: [
      "$\\frac{1}{8}\\log_e\\left|\\frac{x - 4}{x + 4}\\right| + C$",
      "$\\frac{1}{4}\\log_e\\left|\\frac{x - 4}{x + 4}\\right| + C$",
      "$\\frac{1}{8}\\log_e\\left|\\frac{x + 4}{x - 4}\\right| + C$",
      "$\\frac{1}{4}\\tan^{-1}\\left(\\frac{x}{4}\\right) + C$"
    ],
    correctIndex: 0,
    explanation: "Using $\\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\log_e\\left|\\frac{x - a}{x + a}\\right| + C$ with $a = 4$ gives $\\frac{1}{8}\\log_e\\left|\\frac{x - 4}{x + 4}\\right| + C$.",
    difficulty: "Easy",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-23",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The integral $\\int \\sec^2(7 - 4x)\\,dx$ is equal to:",
    options: [
      "$\\frac{1}{4}\\tan(7 - 4x) + C$",
      "$-\\frac{1}{4}\\tan(7 - 4x) + C$",
      "$-4\\tan(7 - 4x) + C$",
      "$\\tan(7 - 4x) + C$"
    ],
    correctIndex: 1,
    explanation: "Substituting $t = 7 - 4x$ ($dt = -4\\,dx$) gives $-\\frac{1}{4}\\int \\sec^2 t\\,dt = -\\frac{1}{4}\\tan(7 - 4x) + C$.",
    difficulty: "Easy",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-24",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The integral $\\int \\frac{\\sin(\\tan^{-1} x)}{1 + x^2}\\,dx$ equals:",
    options: [
      "$\\cos(\\tan^{-1} x) + C$",
      "$\\sin(\\tan^{-1} x) + C$",
      "$-\\cos(\\tan^{-1} x) + C$",
      "$-\\frac{1}{2}\\cos^2(\\tan^{-1} x) + C$"
    ],
    correctIndex: 2,
    explanation: "Putting $t = \\tan^{-1} x$ ($dt = \\frac{dx}{1 + x^2}$) gives $\\int \\sin t\\,dt = -\\cos t + C = -\\cos(\\tan^{-1} x) + C$.",
    difficulty: "Easy",
    topic: "Substitution & Partial Fractions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-07-25",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of the definite integral $\\int_2^3 \\frac{dx}{x^2 - 1}$ is:",
    options: [
      "$\\log_e\\frac{3}{2}$",
      "$\\frac{1}{2}\\log_e\\frac{2}{3}$",
      "$\\frac{1}{2}\\log_e 3$",
      "$\\frac{1}{2}\\log_e\\frac{3}{2}$"
    ],
    correctIndex: 3,
    explanation: "We have $\\left[\\frac{1}{2}\\log_e\\left|\\frac{x - 1}{x + 1}\\right|\\right]_2^3 = \\frac{1}{2}\\left(\\log_e\\frac{2}{4} - \\log_e\\frac{1}{3}\\right) = \\frac{1}{2}\\log_e\\left(\\frac{1}{2} \\cdot 3\\right) = \\frac{1}{2}\\log_e\\frac{3}{2}$.",
    difficulty: "Easy",
    topic: "Properties of Definite Integrals",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-26",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{e^{2x} - 1}{e^{2x} + 1}\\,dx$ is equal to:",
    options: [
      "$\\log_e(e^x + e^{-x}) + C$",
      "$\\log_e|e^x - e^{-x}| + C$",
      "$\\frac{1}{2}\\log_e(e^{2x} + 1) + C$",
      "$e^x + e^{-x} + C$"
    ],
    correctIndex: 0,
    explanation: "Dividing numerator and denominator by $e^x$ yields $\\int \\frac{e^x - e^{-x}}{e^x + e^{-x}}\\,dx$. Putting $t = e^x + e^{-x}$ ($dt = (e^x - e^{-x})\\,dx$) gives $\\log_e(e^x + e^{-x}) + C$.",
    difficulty: "Easy",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-27",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\tan^{-1} x\\,dx$ is equal to:",
    options: [
      "$x\\tan^{-1} x + \\frac{1}{2}\\log_e(1 + x^2) + C$",
      "$x\\tan^{-1} x - \\frac{1}{2}\\log_e(1 + x^2) + C$",
      "$x\\tan^{-1} x - \\log_e(1 + x^2) + C$",
      "$\\frac{1}{1 + x^2} + C$"
    ],
    correctIndex: 1,
    explanation: "Integrating by parts with $u = \\tan^{-1} x$ and $dv = dx$ gives $x\\tan^{-1} x - \\int \\frac{x}{1 + x^2}\\,dx = x\\tan^{-1} x - \\frac{1}{2}\\log_e(1 + x^2) + C$.",
    difficulty: "Easy",
    topic: "Integration by Parts",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-28",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The integral $\\int \\frac{dx}{1 + \\tan x}$ equals:",
    options: [
      "$\\frac{x}{2} - \\frac{1}{2}\\log_e|\\cos x + \\sin x| + C$",
      "$x + \\log_e|\\cos x + \\sin x| + C$",
      "$\\frac{x}{2} + \\frac{1}{2}\\log_e|\\cos x - \\sin x| + C$",
      "$\\frac{x}{2} + \\frac{1}{2}\\log_e|\\cos x + \\sin x| + C$"
    ],
    correctIndex: 3,
    explanation: "Rewrite as $\\int \\frac{\\cos x}{\\cos x + \\sin x}\\,dx = \\frac{1}{2}\\int \\frac{(\\cos x + \\sin x) + (\\cos x - \\sin x)}{\\cos x + \\sin x}\\,dx = \\frac{x}{2} + \\frac{1}{2}\\log_e|\\cos x + \\sin x| + C$.",
    difficulty: "Moderate",
    topic: "Substitution & Partial Fractions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-07-29",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The integral $\\int \\frac{x}{(x - 1)(x - 2)}\\,dx$ is equal to:",
    options: [
      "$\\log_e\\left|\\frac{(x - 2)^2}{x - 1}\\right| + C$",
      "$\\log_e\\left|\\frac{(x - 1)^2}{x - 2}\\right| + C$",
      "$\\log_e|(x - 1)(x - 2)^2| + C$",
      "$\\log_e\\left|\\frac{x - 2}{x - 1}\\right| + C$"
    ],
    correctIndex: 0,
    explanation: "Using partial fractions, $\\frac{x}{(x-1)(x-2)} = \\frac{-1}{x-1} + \\frac{2}{x-2}$. Integrating gives $2\\log_e|x - 2| - \\log_e|x - 1| + C = \\log_e\\left|\\frac{(x - 2)^2}{x - 1}\\right| + C$.",
    difficulty: "Moderate",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-30",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int e^x(\\tan x + \\sec^2 x)\\,dx$ equals:",
    options: [
      "$e^x\\sec^2 x + C$",
      "$e^x\\tan x + C$",
      "$e^x\\sec x + C$",
      "$e^x(\\tan x + \\sec x) + C$"
    ],
    correctIndex: 1,
    explanation: "With $f(x) = \\tan x$, we have $f'(x) = \\sec^2 x$. By $\\int e^x[f(x) + f'(x)]\\,dx = e^x f(x) + C$, the integral is $e^x\\tan x + C$.",
    difficulty: "Moderate",
    topic: "Integration by Parts",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-07-31",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{dx}{\\sqrt{7 - 6x - x^2}}$ is equal to:",
    options: [
      "$\\sin^{-1}\\left(\\frac{x - 3}{4}\\right) + C$",
      "$\\frac{1}{4}\\sin^{-1}\\left(\\frac{x + 3}{4}\\right) + C$",
      "$\\sin^{-1}\\left(\\frac{x + 3}{4}\\right) + C$",
      "$\\log_e\\left|(x + 3) + \\sqrt{7 - 6x - x^2}\\right| + C$"
    ],
    correctIndex: 2,
    explanation: "Completing the square gives $7 - 6x - x^2 = 16 - (x + 3)^2 = 4^2 - (x + 3)^2$. Hence the integral is $\\sin^{-1}\\left(\\frac{x + 3}{4}\\right) + C$.",
    difficulty: "Moderate",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-32",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_0^{\\pi/2} \\frac{\\sin^4 x}{\\sin^4 x + \\cos^4 x}\\,dx$ is:",
    options: ["$\\frac{\\pi}{2}$", "$\\pi$", "$0$", "$\\frac{\\pi}{4}$"],
    correctIndex: 3,
    explanation: "Let $I = \\int_0^{\\pi/2} \\frac{\\sin^4 x}{\\sin^4 x + \\cos^4 x}\\,dx$. Replacing $x$ by $\\frac{\\pi}{2} - x$ gives $I = \\int_0^{\\pi/2} \\frac{\\cos^4 x}{\\cos^4 x + \\sin^4 x}\\,dx$. Adding gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.",
    difficulty: "Moderate",
    topic: "Properties of Definite Integrals",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-07-33",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_0^2 x\\sqrt{2 - x}\\,dx$ is:",
    options: [
      "$\\frac{16\\sqrt{2}}{15}$",
      "$\\frac{8\\sqrt{2}}{15}$",
      "$\\frac{16}{15}$",
      "$\\frac{32\\sqrt{2}}{15}$"
    ],
    correctIndex: 0,
    explanation: "Using the property $x \\to 2 - x$, $\\int_0^2 (2 - x)\\sqrt{x}\\,dx = \\left[\\frac{4}{3}x^{3/2} - \\frac{2}{5}x^{5/2}\\right]_0^2 = \\frac{8\\sqrt{2}}{3} - \\frac{8\\sqrt{2}}{5} = \\frac{16\\sqrt{2}}{15}$.",
    difficulty: "Moderate",
    topic: "Properties of Definite Integrals",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-34",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_{-1}^1 (x^3 + x\\cos x + \\tan^5 x + 1)\\,dx$ is:",
    options: ["$0$", "$2$", "$1$", "$4$"],
    correctIndex: 1,
    explanation: "The terms $x^3$, $x\\cos x$, and $\\tan^5 x$ are odd functions, so their integrals over $[-1, 1]$ are $0$. Thus the integral reduces to $\\int_{-1}^1 1\\,dx = 2$.",
    difficulty: "Moderate",
    topic: "Properties of Definite Integrals",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-35",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of the definite integral $\\int_2^8 |x - 5|\\,dx$ is:",
    options: ["$\\frac{9}{2}$", "$18$", "$9$", "$6$"],
    correctIndex: 2,
    explanation: "Splitting at $x = 5$: $\\int_2^5 (5 - x)\\,dx + \\int_5^8 (x - 5)\\,dx = \\frac{9}{2} + \\frac{9}{2} = 9$.",
    difficulty: "Moderate",
    topic: "Properties of Definite Integrals",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-36",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For $x > 0$, $\\int x^2 \\log_e x\\,dx$ is equal to:",
    options: [
      "$\\frac{x^3}{3}\\log_e x + \\frac{x^3}{9} + C$",
      "$\\frac{x^3}{3}\\log_e x - \\frac{x^3}{3} + C$",
      "$x^3\\log_e x - \\frac{x^3}{3} + C$",
      "$\\frac{x^3}{3}\\log_e x - \\frac{x^3}{9} + C$"
    ],
    correctIndex: 3,
    explanation: "Integrating by parts with $u = \\log_e x$ and $dv = x^2\\,dx$ gives $\\frac{x^3}{3}\\log_e x - \\int \\frac{x^3}{3} \\cdot \\frac{1}{x}\\,dx = \\frac{x^3}{3}\\log_e x - \\frac{x^3}{9} + C$.",
    difficulty: "Moderate",
    topic: "Integration by Parts",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-37",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{x^2}{(x^2 + 1)(x^2 + 4)}\\,dx$ is equal to:",
    options: [
      "$\\frac{2}{3}\\tan^{-1}\\left(\\frac{x}{2}\\right) - \\frac{1}{3}\\tan^{-1} x + C$",
      "$\\frac{4}{3}\\tan^{-1}\\left(\\frac{x}{2}\\right) - \\frac{1}{3}\\tan^{-1} x + C$",
      "$\\frac{1}{3}\\tan^{-1} x - \\frac{2}{3}\\tan^{-1}\\left(\\frac{x}{2}\\right) + C$",
      "$\\frac{2}{3}\\tan^{-1} x - \\frac{1}{3}\\tan^{-1}\\left(\\frac{x}{2}\\right) + C$"
    ],
    correctIndex: 0,
    explanation: "Decomposing in $x^2$: $\\frac{x^2}{(x^2+1)(x^2+4)} = \\frac{4/3}{x^2+4} - \\frac{1/3}{x^2+1}$. Integrating term by term yields $\\frac{4}{3} \\cdot \\frac{1}{2}\\tan^{-1}\\left(\\frac{x}{2}\\right) - \\frac{1}{3}\\tan^{-1} x + C = \\frac{2}{3}\\tan^{-1}\\left(\\frac{x}{2}\\right) - \\frac{1}{3}\\tan^{-1} x + C$.",
    difficulty: "Moderate",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-38",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For $a > 0$, the value of $\\int_0^a \\frac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{a - x}}\\,dx$ is:",
    options: ["$a$", "$\\frac{a}{2}$", "$\\frac{a}{4}$", "$2a$"],
    correctIndex: 1,
    explanation: "Let $I = \\int_0^a \\frac{\\sqrt{x}}{\\sqrt{x} + \\sqrt{a - x}}\\,dx$. Using $x \\to a - x$ and adding gives $2I = \\int_0^a 1\\,dx = a \\implies I = \\frac{a}{2}$.",
    difficulty: "Moderate",
    topic: "Properties of Definite Integrals",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-07-39",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{dx}{9x^2 + 6x + 5}$ equals:",
    options: [
      "$\\frac{1}{2}\\tan^{-1}\\left(\\frac{3x + 1}{2}\\right) + C$",
      "$\\frac{1}{3}\\tan^{-1}\\left(\\frac{3x + 1}{2}\\right) + C$",
      "$\\frac{1}{6}\\tan^{-1}\\left(\\frac{3x + 1}{2}\\right) + C$",
      "$\\frac{1}{12}\\tan^{-1}\\left(\\frac{3x + 1}{2}\\right) + C$"
    ],
    correctIndex: 2,
    explanation: "Completing the square gives $9x^2 + 6x + 5 = (3x + 1)^2 + 2^2$. Substituting $u = 3x + 1$ ($du = 3\\,dx$) gives $\\frac{1}{3} \\cdot \\frac{1}{2}\\tan^{-1}\\left(\\frac{3x + 1}{2}\\right) + C = \\frac{1}{6}\\tan^{-1}\\left(\\frac{3x + 1}{2}\\right) + C$.",
    difficulty: "Moderate",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-40",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_0^{\\pi/2} \\cos^3 x\\,dx$ is:",
    options: ["$\\frac{1}{3}$", "$\\frac{4}{3}$", "$1$", "$\\frac{2}{3}$"],
    correctIndex: 3,
    explanation: "Writing $\\cos^3 x = (1 - \\sin^2 x)\\cos x$ and putting $t = \\sin x$ gives $\\int_0^1 (1 - t^2)\\,dt = \\left[t - \\frac{t^3}{3}\\right]_0^1 = \\frac{2}{3}$.",
    difficulty: "Moderate",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-41",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For $a > 0$, $\\int \\frac{x^2}{x^6 + a^6}\\,dx$ is equal to:",
    options: [
      "$\\frac{1}{3a^3}\\tan^{-1}\\left(\\frac{x^3}{a^3}\\right) + C$",
      "$\\frac{1}{a^3}\\tan^{-1}\\left(\\frac{x^3}{a^3}\\right) + C$",
      "$\\frac{1}{3a^2}\\tan^{-1}\\left(\\frac{x^3}{a^3}\\right) + C$",
      "$\\frac{1}{6a^3}\\log_e\\left|\\frac{x^3 - a^3}{x^3 + a^3}\\right| + C$"
    ],
    correctIndex: 0,
    explanation: "Substitute $t = x^3$, so $dt = 3x^2\\,dx$. The integral becomes $\\frac{1}{3}\\int \\frac{dt}{t^2 + (a^3)^2} = \\frac{1}{3a^3}\\tan^{-1}\\left(\\frac{x^3}{a^3}\\right) + C$.",
    difficulty: "Moderate",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-42",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{e^x(1 + x)}{\\cos^2(x e^x)}\\,dx$ equals:",
    options: [
      "$\\cot(x e^x) + C$",
      "$-\\tan(x e^x) + C$",
      "$\\tan(x e^x) + C$",
      "$\\sec(x e^x) + C$"
    ],
    correctIndex: 2,
    explanation: "Put $t = x e^x$, so $dt = e^x(1 + x)\\,dx$. Then $\\int \\sec^2 t\\,dt = \\tan t + C = \\tan(x e^x) + C$.",
    difficulty: "Moderate",
    topic: "Substitution & Partial Fractions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-07-43",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_0^{\\pi/2} \\log_e(\\sin x)\\,dx$ is:",
    options: [
      "$\\frac{\\pi}{2}\\log_e 2$",
      "$-\\frac{\\pi}{2}\\log_e 2$",
      "$-\\pi\\log_e 2$",
      "$0$"
    ],
    correctIndex: 1,
    explanation: "Using $I = \\int_0^{\\pi/2} \\log_e(\\sin x)\\,dx = \\int_0^{\\pi/2} \\log_e(\\cos x)\\,dx$ and adding gives $2I = \\int_0^{\\pi/2} \\log_e\\left(\\frac{\\sin 2x}{2}\\right)\\,dx = I - \\frac{\\pi}{2}\\log_e 2$, whence $I = -\\frac{\\pi}{2}\\log_e 2$.",
    difficulty: "Tricky",
    topic: "Properties of Definite Integrals",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-07-44",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_0^{\\pi} \\frac{x\\tan x}{\\sec x + \\tan x}\\,dx$ is:",
    options: [
      "$\\frac{\\pi^2}{2}$",
      "$\\pi(\\pi - 2)$",
      "$\\frac{\\pi(\\pi + 2)}{2}$",
      "$\\frac{\\pi(\\pi - 2)}{2}$"
    ],
    correctIndex: 3,
    explanation: "Applying $x \\to \\pi - x$ and adding gives $2I = \\pi\\int_0^{\\pi} \\frac{\\tan x}{\\sec x + \\tan x}\\,dx = \\pi\\int_0^{\\pi} \\frac{\\sin x}{1 + \\sin x}\\,dx = \\pi\\left(\\pi - 2\\int_0^{\\pi/2} \\frac{1 - \\sin x}{\\cos^2 x}\\,dx\\right) = \\pi(\\pi - 2)$, so $I = \\frac{\\pi(\\pi - 2)}{2}$.",
    difficulty: "Tricky",
    topic: "Properties of Definite Integrals",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-45",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int e^x\\left(\\frac{1 + \\sin x}{1 + \\cos x}\\right)\\,dx$ equals:",
    options: [
      "$e^x\\tan\\left(\\frac{x}{2}\\right) + C$",
      "$e^x\\cot\\left(\\frac{x}{2}\\right) + C$",
      "$e^x\\sec\\left(\\frac{x}{2}\\right) + C$",
      "$\\frac{1}{2}e^x\\tan\\left(\\frac{x}{2}\\right) + C$"
    ],
    correctIndex: 0,
    explanation: "Rewrite $\\frac{1 + \\sin x}{1 + \\cos x} = \\frac{1 + 2\\sin(x/2)\\cos(x/2)}{2\\cos^2(x/2)} = \\tan\\left(\\frac{x}{2}\\right) + \\frac{1}{2}\\sec^2\\left(\\frac{x}{2}\\right)$. Recognizing $f(x) = \\tan\\left(\\frac{x}{2}\\right)$ and $f'(x) = \\frac{1}{2}\\sec^2\\left(\\frac{x}{2}\\right)$ gives $e^x\\tan\\left(\\frac{x}{2}\\right) + C$.",
    difficulty: "Tricky",
    topic: "Integration by Parts",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-07-46",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_0^{1.5} [x^2]\\,dx$, where $[\\cdot]$ denotes the greatest integer function, is:",
    options: ["$2 + \\sqrt{2}$", "$\\sqrt{2} - 1$", "$2 - \\sqrt{2}$", "$3 - \\sqrt{2}$"],
    correctIndex: 2,
    explanation: "Splitting at points where $x^2$ is an integer: $[x^2] = 0$ on $[0, 1)$, $[x^2] = 1$ on $[1, \\sqrt{2})$, and $[x^2] = 2$ on $[\\sqrt{2}, 1.5]$. Thus the integral is $0 + (\\sqrt{2} - 1) + 2(1.5 - \\sqrt{2}) = 2 - \\sqrt{2}$.",
    difficulty: "Tricky",
    topic: "Properties of Definite Integrals",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-47",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For $\\sin(a - b) \\neq 0$, the integral $\\int \\frac{dx}{\\cos(x - a)\\cos(x - b)}$ equals:",
    options: [
      "$\\frac{1}{\\cos(a - b)}\\log_e\\left|\\frac{\\cos(x - a)}{\\cos(x - b)}\\right| + C$",
      "$\\frac{1}{\\sin(a - b)}\\log_e\\left|\\frac{\\cos(x - b)}{\\cos(x - a)}\\right| + C$",
      "$\\frac{1}{\\sin(a - b)}\\log_e\\left|\\frac{\\sin(x - a)}{\\sin(x - b)}\\right| + C$",
      "$\\frac{1}{\\sin(a - b)}\\log_e\\left|\\frac{\\cos(x - a)}{\\cos(x - b)}\\right| + C$"
    ],
    correctIndex: 3,
    explanation: "Multiply and divide by $\\sin(a - b) = \\sin((x - b) - (x - a))$. Expanding the numerator gives $\\frac{1}{\\sin(a - b)}\\int [\\tan(x - b) - \\tan(x - a)]\\,dx = \\frac{1}{\\sin(a - b)}\\log_e\\left|\\frac{\\cos(x - a)}{\\cos(x - b)}\\right| + C$.",
    difficulty: "Tricky",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-48",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{x - 3}{(x - 1)^3}e^x\\,dx$ is equal to:",
    options: [
      "$\\frac{e^x}{(x - 1)^2} + C$",
      "$-\\frac{e^x}{(x - 1)^2} + C$",
      "$\\frac{e^x}{x - 1} + C$",
      "$\\frac{2e^x}{(x - 1)^3} + C$"
    ],
    correctIndex: 0,
    explanation: "Write $\\frac{x - 3}{(x - 1)^3} = \\frac{(x - 1) - 2}{(x - 1)^3} = \\frac{1}{(x - 1)^2} - \\frac{2}{(x - 1)^3}$. Taking $f(x) = \\frac{1}{(x - 1)^2}$ gives $f'(x) = -\\frac{2}{(x - 1)^3}$, so the integral is $\\frac{e^x}{(x - 1)^2} + C$.",
    difficulty: "Tricky",
    topic: "Integration by Parts",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-49",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_{-\\pi/2}^{\\pi/2} \\frac{\\cos x}{1 + e^x}\\,dx$ is:",
    options: ["$2$", "$1$", "$0$", "$\\frac{\\pi}{2}$"],
    correctIndex: 1,
    explanation: "Replacing $x$ with $-x$ gives $I = \\int_{-\\pi/2}^{\\pi/2} \\frac{e^x\\cos x}{1 + e^x}\\,dx$. Adding to the original integral gives $2I = \\int_{-\\pi/2}^{\\pi/2} \\cos x\\,dx = [\\sin x]_{-\\pi/2}^{\\pi/2} = 2 \\implies I = 1$.",
    difficulty: "Tricky",
    topic: "Properties of Definite Integrals",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-07-50",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_0^1 \\log_e\\left(\\frac{1}{x} - 1\\right)\\,dx$ is:",
    options: ["$1$", "$-1$", "$0$", "$\\log_e 2$"],
    correctIndex: 2,
    explanation: "Let $I = \\int_0^1 \\log_e\\left(\\frac{1 - x}{x}\\right)\\,dx$. Using $x \\to 1 - x$ gives $I = \\int_0^1 \\log_e\\left(\\frac{x}{1 - x}\\right)\\,dx = -I$, so $2I = 0 \\implies I = 0$.",
    difficulty: "Tricky",
    topic: "Properties of Definite Integrals",
    source: "GUJCET PYQ Pattern"
  }
];
