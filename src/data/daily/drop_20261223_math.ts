import { Question } from '../../types/exam';

export const DROP_20261223_MATH: Question[] = [
  {
    "id": "D20261223-MATH-2-01",
    "subject": "mathematics",
    "chapterId": "math-2",
    "question": "The principal value of $\\sin^{-1}\\left(\\frac{\\sqrt{3}}{2}\\right)$ in $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ is:",
    "options": [
      "$-\\frac{\\pi}{3}$",
      "$\\frac{\\pi}{3}$",
      "$\\frac{\\pi}{4}$",
      "$\\frac{2\\pi}{3}$"
    ],
    "correctIndex": 1,
    "explanation": "Inside the principal branch $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, $\\sin\\left(\\frac{\\pi}{3}\\right) = \\frac{\\sqrt{3}}{2}$.",
    "difficulty": "Easy",
    "topic": "Principal Value Branch",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-10-01",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "If vectors $\\vec{a} = 2\\hat{i} - \\hat{j} + \\hat{k}$ and $\\vec{b} = 4\\hat{i} - 3\\hat{j} - \\lambda\\hat{k}$ are mutually perpendicular, find $\\lambda$:",
    "options": [
      "$-11$",
      "$7$",
      "$11$",
      "$5$"
    ],
    "correctIndex": 2,
    "explanation": "Perpendicular vectors satisfy $\\vec{a}\\cdot\\vec{b} = 0 \\implies 2(4) + (-1)(-3) + 1(-\\lambda) = 0 \\implies \\lambda = 11$.",
    "difficulty": "Easy",
    "topic": "Dot Product & Orthogonality",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-13-01",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $3$ red and $5$ black balls while Bag II contains $6$ red and $2$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{2}{3}$",
      "$\\frac{3}{8}$",
      "$\\frac{5}{7}$",
      "$\\frac{1}{3}$"
    ],
    "correctIndex": 3,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($8$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.375}{0.375 + 0.75} = $\\frac{1}{3}$$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-6-01",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 4\\text{ cm/s}$. At the instant $r = 3\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$12\\pi\\text{ cm}^2/\\text{s}$",
      "$36\\pi\\text{ cm}^2/\\text{s}$",
      "$24\\pi\\text{ cm}^2/\\text{s}$",
      "$48\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 2,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(3)(4) = 24\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-7-01",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-2}^{2} (5x^5 + 6x^2 + 5\\sin x)\\,dx$ is:",
    "options": [
      "$16$",
      "$0$",
      "$32$",
      "$42$"
    ],
    "correctIndex": 2,
    "explanation": "The odd terms $5x^5$ and $5\\sin x$ integrate to $0$ over $[-2,2]$, leaving $2\\int_0^{2} 6x^2\\,dx = 32$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-MATH-8-01",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{25} + \\frac{y^2}{4} = 1$ is:",
    "options": [
      "$5\\pi\\text{ sq. units}$",
      "$7\\pi\\text{ sq. units}$",
      "$20\\pi\\text{ sq. units}$",
      "$10\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(5)(2) = 10\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-9-01",
    "subject": "mathematics",
    "chapterId": "math-9",
    "question": "Let $m$ and $n$ be the order and degree respectively of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{2/4} = \\frac{d^2y}{dx^2}$. Then $m + n$ equals:",
    "options": [
      "$8$",
      "$3$",
      "$6$",
      "$7$"
    ],
    "correctIndex": 2,
    "explanation": "Raising both sides to power $4$ clears fractional powers, giving order $m = 2$ and degree $n = 4$, so $m + n = 6$.",
    "difficulty": "Moderate",
    "topic": "Order & Degree",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-12-01",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 3x + 3y$ attains its optimal maximum value at two adjacent corner points $(2, 4)$ and $(5, 1)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$15$",
      "$18$",
      "$9$",
      "$21$"
    ],
    "correctIndex": 1,
    "explanation": "Evaluating $Z$ at $(2, 4)$ gives $3(2) + 3(4) = 18$ (identical at $(5, 1)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-13-02",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.2$ and $P(B) = 0.6$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.32$",
      "$0.68$",
      "$0.88$",
      "$0.12$"
    ],
    "correctIndex": 0,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.2)(1 - 0.6) = 0.32$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-3-01",
    "subject": "mathematics",
    "chapterId": "math-3",
    "question": "If the matrix $A = \\begin{bmatrix} x & 5 & -4 \\\\ y & 0 & -2 \\\\ 4 & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.",
    "options": [
      "$x = 5,\\ y = -5$",
      "$x = 0,\\ y = 5$",
      "$x = -4,\\ y = 5$",
      "$x = 0,\\ y = -5$"
    ],
    "correctIndex": 3,
    "explanation": "For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -5$.",
    "difficulty": "Easy",
    "topic": "Symmetric & Skew-Symmetric Matrices",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-4-01",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "Using determinants, find the area of the triangle whose vertices are $(0, 0)$, $(5, 0)$, and $(2, 8)$.",
    "options": [
      "$20\\text{ sq. units}$",
      "$40\\text{ sq. units}$",
      "$22\\text{ sq. units}$",
      "$19\\text{ sq. units}$"
    ],
    "correctIndex": 0,
    "explanation": "$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} 0 & 0 & 1 \\\\ 5 & 0 & 1 \\\\ 2 & 8 & 1 \\end{vmatrix}\\right| = \\frac{1}{2} |5 \\cdot 8| = 20\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area of Triangle via Determinants",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-4-02",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $4$ with $|A| = 5$, then the determinant $|3A|$ is equal to:",
    "options": [
      "$-405$",
      "$15$",
      "$45$",
      "$405$"
    ],
    "correctIndex": 3,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (3)^{4}(5) = 405$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-5-01",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "For the parametric curve $x = 3t^2$, $y = 7t^3$, find $\\frac{dy}{dx}$ at $t = 2$:",
    "options": [
      "$\\frac{1}{7}$",
      "$\\frac{7}{3}$",
      "$7$",
      "$\\frac{14}{3}$"
    ],
    "correctIndex": 2,
    "explanation": "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{21t^2}{6t} = \\frac{21t}{6}$. Substituting $t = 2$ gives $7$.",
    "difficulty": "Easy",
    "topic": "Parametric Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-6-02",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 3\\sin x + 15\\cos x + 7$ for real $x$?",
    "options": [
      "$22$",
      "$25$",
      "$\\sqrt{234} + 7$",
      "$\\sqrt{234} - 7$"
    ],
    "correctIndex": 2,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{234}$, so $f_{\\max} = \\sqrt{234} + 7$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-7-02",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "Evaluate the indefinite integral $\\int e^x\\left(\\tan x + \\sec^2 x\\right)dx$:",
    "options": [
      "$-e^x \\tan x + C$",
      "$e^x \\tan x + C$",
      "$e^x \\sec^2 x + C$",
      "$e^x \\sec x + C$"
    ],
    "correctIndex": 1,
    "explanation": "Using $\\int e^x[f(x) + f'(x)]dx = e^x f(x) + C$ directly gives $e^x \\tan x + C$.",
    "difficulty": "Easy",
    "topic": "Integration by Parts Pattern",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-12-02",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 4x + 3y$ attains its minimum value $M = 24$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Is strictly parallel to the x-axis",
      "Intersects the feasible region at two corner points",
      "Has no common points with the feasible region",
      "Passes through the origin $(0,0)$"
    ],
    "correctIndex": 2,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $4x + 3y < 24$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-13-03",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.4$, $P(B) = 0.3$, and $P(A \\cap B) = 0.2$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.67$",
      "$0.2$",
      "$0.12$",
      "$0.5$"
    ],
    "correctIndex": 0,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.2}{0.3} = 0.67$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-5-02",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} + 1, & x \\neq 2 \\\\ k, & x = 2 \\end{cases}$ is continuous at $x = 2$, then $k$ equals:",
    "options": [
      "$4$",
      "$5$",
      "$3$",
      "$1$"
    ],
    "correctIndex": 1,
    "explanation": "$\\lim_{x \\to 2} \\left((x + 2) + 1\\right) = 2(2) + 1 = 5 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-6-03",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 2\\text{ cm/s}$. At the instant $r = 6\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$48\\pi\\text{ cm}^2/\\text{s}$",
      "$24\\pi\\text{ cm}^2/\\text{s}$",
      "$72\\pi\\text{ cm}^2/\\text{s}$",
      "$12\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 1,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(6)(2) = 24\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-7-03",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-3}^{3} (3x^5 + 6x^2 + 3\\sin x)\\,dx$ is:",
    "options": [
      "$0$",
      "$114$",
      "$108$",
      "$54$"
    ],
    "correctIndex": 2,
    "explanation": "The odd terms $3x^5$ and $3\\sin x$ integrate to $0$ over $[-3,3]$, leaving $2\\int_0^{3} 6x^2\\,dx = 108$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261223-MATH-8-02",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{16} + \\frac{y^2}{4} = 1$ is:",
    "options": [
      "$8\\pi\\text{ sq. units}$",
      "$4\\pi\\text{ sq. units}$",
      "$6\\pi\\text{ sq. units}$",
      "$16\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 0,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(4)(2) = 8\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-9-02",
    "subject": "mathematics",
    "chapterId": "math-9",
    "question": "Let $m$ and $n$ be the order and degree respectively of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{2/2} = \\frac{d^2y}{dx^2}$. Then $m + n$ equals:",
    "options": [
      "$3$",
      "$2$",
      "$5$",
      "$4$"
    ],
    "correctIndex": 3,
    "explanation": "Raising both sides to power $2$ clears fractional powers, giving order $m = 2$ and degree $n = 2$, so $m + n = 4$.",
    "difficulty": "Moderate",
    "topic": "Order & Degree",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-10-02",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "What is the scalar projection of vector $\\vec{a} = 3\\hat{i} + 1\\hat{j} + 2\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?",
    "options": [
      "$-3$",
      "$9$",
      "$3$",
      "$4$"
    ],
    "correctIndex": 2,
    "explanation": "Since $|\\vec{b}| = \\sqrt{1^2 + 2^2 + 2^2} = 3$, projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{9}{3} = 3$.",
    "difficulty": "Easy",
    "topic": "Projection & Unit Vectors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-12-03",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 4x + 4y$ attains its optimal maximum value at two adjacent corner points $(4, 5)$ and $(8, 1)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$36$",
      "$40$",
      "$16$",
      "$32$"
    ],
    "correctIndex": 0,
    "explanation": "Evaluating $Z$ at $(4, 5)$ gives $4(4) + 4(5) = 36$ (identical at $(8, 1)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-13-04",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.2$ and $P(B) = 0.4$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.52$",
      "$0.08$",
      "$0.92$",
      "$0.48$"
    ],
    "correctIndex": 3,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.2)(1 - 0.4) = 0.48$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-2-02",
    "subject": "mathematics",
    "chapterId": "math-2",
    "question": "Evaluate the exact value of $\\tan^{-1}\\left(\\frac{1}{4}\\right) + \\tan^{-1}\\left(\\frac{1}{5}\\right)$:",
    "options": [
      "$\\tan^{-1}\\left(\\frac{1}{9}\\right)$",
      "$\\tan^{-1}\\left(\\frac{9}{19}\\right)$",
      "$\\tan^{-1}\\left(\\frac{9}{20}\\right)$",
      "$\\frac{\\pi}{4}$"
    ],
    "correctIndex": 1,
    "explanation": "Since $xy < 1$, use $\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)$, yielding $\\tan^{-1}\\left(\\frac{9}{19}\\right)$.",
    "difficulty": "Easy",
    "topic": "Inverse Trigonometric Identities",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-4-03",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "Using determinants, find the area of the triangle whose vertices are $(0, 0)$, $(3, 0)$, and $(2, 6)$.",
    "options": [
      "$11\\text{ sq. units}$",
      "$18\\text{ sq. units}$",
      "$9\\text{ sq. units}$",
      "$8\\text{ sq. units}$"
    ],
    "correctIndex": 2,
    "explanation": "$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} 0 & 0 & 1 \\\\ 3 & 0 & 1 \\\\ 2 & 6 & 1 \\end{vmatrix}\\right| = \\frac{1}{2} |3 \\cdot 6| = 9\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area of Triangle via Determinants",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-4-04",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $4$ with $|A| = 3$, then the determinant $|2A|$ is equal to:",
    "options": [
      "$6$",
      "$12$",
      "$48$",
      "$-48$"
    ],
    "correctIndex": 2,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (2)^{4}(3) = 48$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-6-04",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 8\\sin x + 12\\cos x + 7$ for real $x$?",
    "options": [
      "$\\sqrt{208} + 7$",
      "$27$",
      "$\\sqrt{208} - 7$",
      "$19$"
    ],
    "correctIndex": 0,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{208}$, so $f_{\\max} = \\sqrt{208} + 7$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-7-04",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "Evaluate the indefinite integral $\\int e^x\\left(\\sin x + \\cos x\\right)dx$:",
    "options": [
      "$-e^x \\sin x + C$",
      "$e^x \\sin x + C$",
      "$e^x(\\sin x - \\cos x) + C$",
      "$e^x \\cos x + C$"
    ],
    "correctIndex": 1,
    "explanation": "Using $\\int e^x[f(x) + f'(x)]dx = e^x f(x) + C$ directly gives $e^x \\sin x + C$.",
    "difficulty": "Easy",
    "topic": "Integration by Parts Pattern",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-5-03",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} + 3, & x \\neq 2 \\\\ k, & x = 2 \\end{cases}$ is continuous at $x = 2$, then $k$ equals:",
    "options": [
      "$4$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "correctIndex": 3,
    "explanation": "$\\lim_{x \\to 2} \\left((x + 2) + 3\\right) = 2(2) + 3 = 7 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-10-03",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "What is the scalar projection of vector $\\vec{a} = 2\\hat{i} + 2\\hat{j} + 1\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?",
    "options": [
      "$-\\frac{8}{3}$",
      "$8$",
      "$\\frac{11}{3}$",
      "$\\frac{8}{3}$"
    ],
    "correctIndex": 3,
    "explanation": "Since $|\\vec{b}| = \\sqrt{1^2 + 2^2 + 2^2} = 3$, projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{8}{3} = \\frac{8}{3}$.",
    "difficulty": "Easy",
    "topic": "Projection & Unit Vectors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-12-04",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 5x + 4y$ attains its optimal maximum value at two adjacent corner points $(2, 6)$ and $(6, 1)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$39$",
      "$38$",
      "$34$",
      "$30$"
    ],
    "correctIndex": 2,
    "explanation": "Evaluating $Z$ at $(2, 6)$ gives $5(2) + 4(6) = 34$ (identical at $(6, 1)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-13-05",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.4$ and $P(B) = 0.6$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.24$ (1)",
      "$0.76$",
      "$0.24$",
      "$0.2$"
    ],
    "correctIndex": 2,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.4)(1 - 0.6) = 0.24$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-2-03",
    "subject": "mathematics",
    "chapterId": "math-2",
    "question": "Evaluate the exact value of $\\tan^{-1}\\left(\\frac{1}{3}\\right) + \\tan^{-1}\\left(\\frac{1}{5}\\right)$:",
    "options": [
      "$\\tan^{-1}\\left(\\frac{8}{15}\\right)$",
      "$\\tan^{-1}\\left(\\frac{4}{7}\\right)$",
      "$\\frac{\\pi}{4}$",
      "$\\tan^{-1}\\left(\\frac{2}{7}\\right)$"
    ],
    "correctIndex": 1,
    "explanation": "Since $xy < 1$, use $\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)$, yielding $\\tan^{-1}\\left(\\frac{4}{7}\\right)$.",
    "difficulty": "Easy",
    "topic": "Inverse Trigonometric Identities",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-3-02",
    "subject": "mathematics",
    "chapterId": "math-3",
    "question": "If the matrix $A = \\begin{bmatrix} x & 7 & 2 \\\\ y & 0 & -2 \\\\ -2 & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.",
    "options": [
      "$x = 0,\\ y = -7$",
      "$x = 7,\\ y = -7$",
      "$x = 0,\\ y = 7$",
      "$x = 2,\\ y = 7$"
    ],
    "correctIndex": 0,
    "explanation": "For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -7$.",
    "difficulty": "Easy",
    "topic": "Symmetric & Skew-Symmetric Matrices",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-4-05",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "Using determinants, find the area of the triangle whose vertices are $(0, 0)$, $(4, 0)$, and $(2, 8)$.",
    "options": [
      "$32\\text{ sq. units}$",
      "$18\\text{ sq. units}$",
      "$15\\text{ sq. units}$",
      "$16\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} 0 & 0 & 1 \\\\ 4 & 0 & 1 \\\\ 2 & 8 & 1 \\end{vmatrix}\\right| = \\frac{1}{2} |4 \\cdot 8| = 16\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area of Triangle via Determinants",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-4-06",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $4$ with $|A| = 3$, then the determinant $|3A|$ is equal to:",
    "options": [
      "$-243$",
      "$243$",
      "$9$",
      "$27$"
    ],
    "correctIndex": 1,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (3)^{4}(3) = 243$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-5-04",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "For the parametric curve $x = 4t^2$, $y = 7t^3$, find $\\frac{dy}{dx}$ at $t = 2$:",
    "options": [
      "$\\frac{7}{4}$",
      "$\\frac{4}{21}$",
      "$\\frac{21}{4}$",
      "$\\frac{7}{2}$"
    ],
    "correctIndex": 2,
    "explanation": "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{21t^2}{8t} = \\frac{21t}{8}$. Substituting $t = 2$ gives $\\frac{21}{4}$.",
    "difficulty": "Easy",
    "topic": "Parametric Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-6-05",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 8\\sin x + 12\\cos x + 5$ for real $x$?",
    "options": [
      "$\\sqrt{208} - 5$",
      "$17$",
      "$\\sqrt{208} + 5$",
      "$25$"
    ],
    "correctIndex": 2,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{208}$, so $f_{\\max} = \\sqrt{208} + 5$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-12-05",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 3x + 3y$ attains its minimum value $M = 30$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Is strictly parallel to the x-axis",
      "Intersects the feasible region at two corner points",
      "Has no common points with the feasible region",
      "Passes through the origin $(0,0)$"
    ],
    "correctIndex": 2,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $3x + 3y < 30$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-13-06",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.5$, $P(B) = 0.5$, and $P(A \\cap B) = 0.2$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.4$",
      "$0.2$",
      "$0.25$",
      "$1.6$"
    ],
    "correctIndex": 0,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.2}{0.5} = 0.4$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-4-07",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a non-singular $3 \\times 3$ square matrix with $|A| = -3$, then the value of $|3\\,\\text{adj}(A)|$ is:",
    "options": [
      "$9$",
      "$243$",
      "$-81$",
      "$27$"
    ],
    "correctIndex": 1,
    "explanation": "For order $n = 3$, $|3\\,\\text{adj}(A)| = 3^3 |\\text{adj}(A)| = 27 |A|^{3-1} = 27 (-3)^2 = 243$.",
    "difficulty": "Moderate",
    "topic": "Adjoint & Inverse Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-5-05",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} + 4, & x \\neq 2 \\\\ k, & x = 2 \\end{cases}$ is continuous at $x = 2$, then $k$ equals:",
    "options": [
      "$10$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "correctIndex": 3,
    "explanation": "$\\lim_{x \\to 2} \\left((x + 2) + 4\\right) = 2(2) + 4 = 8 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261223-MATH-6-06",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 3\\text{ cm/s}$. At the instant $r = 7\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$21\\pi\\text{ cm}^2/\\text{s}$",
      "$147\\pi\\text{ cm}^2/\\text{s}$",
      "$84\\pi\\text{ cm}^2/\\text{s}$",
      "$42\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 3,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(7)(3) = 42\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  }
];
