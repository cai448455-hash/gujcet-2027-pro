import { Question } from '../../types/exam';

export const DROP_20261221_MATH: Question[] = [
  {
    "id": "D20261221-MATH-1-01",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "If set $A$ contains $n(A) = 4$ elements, how many distinct reflexive relations can be defined on $A$?",
    "options": [
      "$1024$",
      "$4096$",
      "$16$",
      "$65536$"
    ],
    "correctIndex": 1,
    "explanation": "All $4$ diagonal pairs $(a,a)$ are fixed, leaving $n^2 - n = 12$ off-diagonal pairs free, giving $2^{12} = 4096$ reflexive relations.",
    "difficulty": "Moderate",
    "topic": "Equivalence Relations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-2-01",
    "subject": "mathematics",
    "chapterId": "math-2",
    "question": "The principal value of $\\sin^{-1}\\left(\\frac{1}{2}\\right)$ in $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ is:",
    "options": [
      "$-\\frac{\\pi}{6}$",
      "$\\frac{2\\pi}{6}$",
      "$\\frac{\\pi}{6}$",
      "$\\frac{\\pi}{7}$"
    ],
    "correctIndex": 2,
    "explanation": "Inside the principal branch $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, $\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$.",
    "difficulty": "Easy",
    "topic": "Principal Value Branch",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-4-01",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a non-singular $3 \\times 3$ square matrix with $|A| = 3$, then the value of $|2\\,\\text{adj}(A)|$ is:",
    "options": [
      "$24$",
      "$72$",
      "$18$",
      "$9$"
    ],
    "correctIndex": 1,
    "explanation": "For order $n = 3$, $|2\\,\\text{adj}(A)| = 2^3 |\\text{adj}(A)| = 8 |A|^{3-1} = 8 (3)^2 = 72$.",
    "difficulty": "Moderate",
    "topic": "Adjoint & Inverse Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-6-01",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 3\\text{ cm/s}$. At the instant $r = 4\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$24\\pi\\text{ cm}^2/\\text{s}$",
      "$48\\pi\\text{ cm}^2/\\text{s}$",
      "$12\\pi\\text{ cm}^2/\\text{s}$",
      "$6\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 0,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(4)(3) = 24\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-8-01",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{36} + \\frac{y^2}{4} = 1$ is:",
    "options": [
      "$6\\pi\\text{ sq. units}$",
      "$8\\pi\\text{ sq. units}$",
      "$24\\pi\\text{ sq. units}$",
      "$12\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(6)(2) = 12\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-9-01",
    "subject": "mathematics",
    "chapterId": "math-9",
    "question": "Let $m$ and $n$ be the order and degree respectively of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{1/3} = \\frac{d^2y}{dx^2}$. Then $m + n$ equals:",
    "options": [
      "$3$",
      "$6$",
      "$5$",
      "$5$ (1)"
    ],
    "correctIndex": 2,
    "explanation": "Raising both sides to power $3$ clears fractional powers, giving order $m = 2$ and degree $n = 3$, so $m + n = 5$.",
    "difficulty": "Moderate",
    "topic": "Order & Degree",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-10-01",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "What is the scalar projection of vector $\\vec{a} = 4\\hat{i} + 1\\hat{j} - 2\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?",
    "options": [
      "$-\\frac{2}{3}$",
      "$2$",
      "$\\frac{5}{3}$",
      "$\\frac{2}{3}$"
    ],
    "correctIndex": 3,
    "explanation": "Since $|\\vec{b}| = \\sqrt{1^2 + 2^2 + 2^2} = 3$, projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{2}{3} = \\frac{2}{3}$.",
    "difficulty": "Easy",
    "topic": "Projection & Unit Vectors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-12-01",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 4x + 3y$ attains its optimal maximum value at two adjacent corner points $(4, 6)$ and $(7, 2)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$31$",
      "$37$",
      "$34$",
      "$38$"
    ],
    "correctIndex": 2,
    "explanation": "Evaluating $Z$ at $(4, 6)$ gives $4(4) + 3(6) = 34$ (identical at $(7, 2)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-1-02",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "Let set $A$ contain $n(A) = 3$ distinct elements. How many **symmetric** relations can be defined on $A$?",
    "options": [
      "$2^{3}$",
      "$2^{6}$",
      "$6$",
      "$2^{9}$"
    ],
    "correctIndex": 1,
    "explanation": "Choosing diagonal pairs ($n$) and upper-triangular pairs ($n(n-1)/2$) gives $\\frac{n(n+1)}{2} = 6$ independent binary choices, so $2^{6}$ symmetric relations.",
    "difficulty": "Moderate",
    "topic": "Types of Relations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-1-03",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "If set $A$ has $6$ elements, find the total number of **bijective (one-one and onto)** functions from $A$ to $A$.",
    "options": [
      "$36$",
      "$46656$",
      "$720$",
      "$360$"
    ],
    "correctIndex": 2,
    "explanation": "The number of bijections on a finite set of size $n$ equals $n! = 6! = 720$.",
    "difficulty": "Easy",
    "topic": "One-One & Onto Functions",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-2-02",
    "subject": "mathematics",
    "chapterId": "math-2",
    "question": "Evaluate the exact value of $\\tan^{-1}\\left(\\frac{1}{2}\\right) + \\tan^{-1}\\left(\\frac{1}{3}\\right)$:",
    "options": [
      "$\\frac{\\pi}{4}$",
      "$\\frac{\\pi}{2}$",
      "$\\frac{\\pi}{3}$",
      "$\\frac{\\pi}{6}$"
    ],
    "correctIndex": 0,
    "explanation": "Since $xy < 1$, use $\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)$, yielding $\\frac{\\pi}{4}$.",
    "difficulty": "Easy",
    "topic": "Inverse Trigonometric Identities",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-3-01",
    "subject": "mathematics",
    "chapterId": "math-3",
    "question": "If the matrix $A = \\begin{bmatrix} x & 3 & -6 \\\\ y & 0 & -2 \\\\ 6 & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.",
    "options": [
      "$x = 0,\\ y = -3$",
      "$x = 3,\\ y = -3$",
      "$x = -6,\\ y = 3$",
      "$x = 0,\\ y = 3$"
    ],
    "correctIndex": 0,
    "explanation": "For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -3$.",
    "difficulty": "Easy",
    "topic": "Symmetric & Skew-Symmetric Matrices",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-4-02",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "Using determinants, find the area of the triangle whose vertices are $(0, 0)$, $(2, 0)$, and $(2, 8)$.",
    "options": [
      "$7\\text{ sq. units}$",
      "$8\\text{ sq. units}$",
      "$16\\text{ sq. units}$",
      "$10\\text{ sq. units}$"
    ],
    "correctIndex": 1,
    "explanation": "$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} 0 & 0 & 1 \\\\ 2 & 0 & 1 \\\\ 2 & 8 & 1 \\end{vmatrix}\\right| = \\frac{1}{2} |2 \\cdot 8| = 8\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area of Triangle via Determinants",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-4-03",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $3$ with $|A| = 2$, then the determinant $|3A|$ is equal to:",
    "options": [
      "$6$",
      "$18$",
      "$54$",
      "$-54$"
    ],
    "correctIndex": 2,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (3)^{3}(2) = 54$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-5-01",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $y = x^{4x}$ ($x > 0$), what is the value of $\\frac{dy}{dx}$ at $x = 1$?",
    "options": [
      "$16$",
      "$1$",
      "$4$",
      "$0$"
    ],
    "correctIndex": 2,
    "explanation": "Taking $\\ln y = 4x\\ln x$ and differentiating: $\\frac{1}{y}\\frac{dy}{dx} = 4(1 + \\ln x)$. At $x = 1$, $y = 1$ and $\\ln 1 = 0$, giving $\\frac{dy}{dx} = 4$.",
    "difficulty": "Moderate",
    "topic": "Logarithmic Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-5-02",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "For the parametric curve $x = 4t^2$, $y = 5t^3$, find $\\frac{dy}{dx}$ at $t = 2$:",
    "options": [
      "$\\frac{5}{4}$",
      "$\\frac{4}{15}$",
      "$\\frac{15}{4}$",
      "$\\frac{5}{2}$"
    ],
    "correctIndex": 2,
    "explanation": "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{15t^2}{8t} = \\frac{15t}{8}$. Substituting $t = 2$ gives $\\frac{15}{4}$.",
    "difficulty": "Easy",
    "topic": "Parametric Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-5-03",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $y = A\\sin(4x) + B\\cos(4x)$, then $\\frac{d^2y}{dx^2}$ is identically equal to:",
    "options": [
      "$16y$",
      "$4\\cos(4x)$",
      "$-16y$",
      "$-4y$"
    ],
    "correctIndex": 2,
    "explanation": "Differentiating twice yields $\\frac{d^2y}{dx^2} = -16(A\\sin(4x) + B\\cos(4x)) = -16y$.",
    "difficulty": "Easy",
    "topic": "Second Order Derivatives",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-6-02",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "Find the open intervals in which $f(x) = x^3 - 12x^2 + 45x + 5$ is strictly increasing:",
    "options": [
      "$(3, \\infty)$",
      "$(-\\infty, 3) \\cup (5, \\infty)$",
      "$(3, 5)$",
      "$(-\\infty, 5)$"
    ],
    "correctIndex": 1,
    "explanation": "$f'(x) = 3x^2 - 24x + 45 = 3(x - 3)(x - 5) > 0$ for $x \\in (-\\infty, 3) \\cup (5, \\infty)$.",
    "difficulty": "Moderate",
    "topic": "Increasing & Decreasing Functions",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-6-03",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 5\\sin x + 15\\cos x + 5$ for real $x$?",
    "options": [
      "$\\sqrt{250} - 5$",
      "$\\sqrt{250} + 5$",
      "$25$",
      "$20$"
    ],
    "correctIndex": 1,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{250}$, so $f_{\\max} = \\sqrt{250} + 5$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-7-01",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "Evaluate the indefinite integral $\\int e^x\\left(\\frac{1}{x} - \\frac{1}{x^2}\\right)dx$:",
    "options": [
      "$e^x \\ln x + C$",
      "$\\frac{e^x}{x} + C$",
      "$\\frac{e^x}{x^2} + C$",
      "$-\\frac{e^x}{x} + C$"
    ],
    "correctIndex": 1,
    "explanation": "Using $\\int e^x[f(x) + f'(x)]dx = e^x f(x) + C$ directly gives $\\frac{e^x}{x} + C$.",
    "difficulty": "Easy",
    "topic": "Integration by Parts Pattern",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-7-02",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "Evaluate the definite integral $I = \\int_0^{\\pi/2} \\frac{\\sin^{5} x}{\\sin^{5} x + \\cos^{5} x}\\,dx$:",
    "options": [
      "$\\frac{\\pi}{2}$",
      "$\\pi$",
      "$\\frac{\\pi}{4}$",
      "$0$"
    ],
    "correctIndex": 2,
    "explanation": "Applying $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$ gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$ (independent of the exponent 5).",
    "difficulty": "Easy",
    "topic": "Definite Integral Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-8-02",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Find the area enclosed between the parabola $y^2 = 8x$ and its latus rectum $x = 2$:",
    "options": [
      "$\\frac{32}{3}\\text{ sq. units}$",
      "$\\frac{64}{3}\\text{ sq. units}$",
      "$8\\text{ sq. units}$",
      "$\\frac{16}{3}\\text{ sq. units}$"
    ],
    "correctIndex": 0,
    "explanation": "Area $= 2\\int_0^{2} \\sqrt{8x}\\,dx = \\frac{8}{3}a^2 = \\frac{32}{3}\\text{ sq. units}$.",
    "difficulty": "Moderate",
    "topic": "Area Bounded by Parabola",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-8-03",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using integration, find the area of the region bounded by the circle $x^2 + y^2 = 36$ strictly in the **first quadrant**:",
    "options": [
      "$18\\pi\\text{ sq. units}$",
      "$36\\pi\\text{ sq. units}$",
      "$6\\pi\\text{ sq. units}$",
      "$9\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "Total area of circle is $\\pi r^2 = 36\\pi$; the first-quadrant area is one-fourth of the circle: $9\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area Under Circle",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261221-MATH-9-02",
    "subject": "mathematics",
    "chapterId": "math-9",
    "question": "What is the Integrating Factor (I.F.) of the first-order linear differential equation $\\frac{dy}{dx} + \\left(\\frac{2}{x}\\right)y = x^3$?",
    "options": [
      "$\\frac{1}{x^2}$",
      "$x^2$",
      "$2\\ln x$",
      "$e^{2x}$"
    ],
    "correctIndex": 1,
    "explanation": "I.F. $= e^{\\int P(x)dx} = e^{\\int \\frac{2}{x}\\,dx} = x^2$.",
    "difficulty": "Easy",
    "topic": "Linear Differential Equations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-10-02",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "If vectors $\\vec{a} = 2\\hat{i} - \\hat{j} + \\hat{k}$ and $\\vec{b} = 2\\hat{i} - 3\\hat{j} - \\lambda\\hat{k}$ are mutually perpendicular, find $\\lambda$:",
    "options": [
      "$-7$",
      "$5$",
      "$7$",
      "$1$"
    ],
    "correctIndex": 2,
    "explanation": "Perpendicular vectors satisfy $\\vec{a}\\cdot\\vec{b} = 0 \\implies 2(2) + (-1)(-3) + 1(-\\lambda) = 0 \\implies \\lambda = 7$.",
    "difficulty": "Easy",
    "topic": "Dot Product & Orthogonality",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-11-01",
    "subject": "mathematics",
    "chapterId": "math-11",
    "question": "Two lines in 3D space $\\frac{x-1}{1} = \\frac{y-2}{2} = \\frac{z-3}{2}$ and $\\frac{x}{-4} = \\frac{y+1}{-1} = \\frac{z-5}{k}$ are perpendicular to each other. Find $k$:",
    "options": [
      "$2$",
      "$3$",
      "$5$",
      "$-3$"
    ],
    "correctIndex": 1,
    "explanation": "Condition for perpendicular lines: $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0 \\implies 1(-4) + 2(-1) + 2k = 0 \\implies k = 3$.",
    "difficulty": "Easy",
    "topic": "3D Lines & Direction Ratios",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-12-02",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 3x + 3y$ attains its minimum value $M = 24$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Intersects the feasible region at two corner points",
      "Has no common points with the feasible region",
      "Is strictly parallel to the x-axis",
      "Passes through the origin $(0,0)$"
    ],
    "correctIndex": 1,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $3x + 3y < 24$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-13-01",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.5$, $P(B) = 0.4$, and $P(A \\cap B) = 0.1$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.1$",
      "$2$",
      "$0.2$",
      "$0.25$"
    ],
    "correctIndex": 3,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.1}{0.4} = 0.25$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-13-02",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $4$ red and $5$ black balls while Bag II contains $6$ red and $3$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{2}{5}$",
      "$\\frac{4}{9}$",
      "$\\frac{5}{8}$",
      "$\\frac{3}{5}$"
    ],
    "correctIndex": 0,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($9$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.444}{0.444 + 0.667} = $\\frac{2}{5}$$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-5-04",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $y = x^{2x}$ ($x > 0$), what is the value of $\\frac{dy}{dx}$ at $x = 1$?",
    "options": [
      "$0$",
      "$4$",
      "$1$",
      "$2$"
    ],
    "correctIndex": 3,
    "explanation": "Taking $\\ln y = 2x\\ln x$ and differentiating: $\\frac{1}{y}\\frac{dy}{dx} = 2(1 + \\ln x)$. At $x = 1$, $y = 1$ and $\\ln 1 = 0$, giving $\\frac{dy}{dx} = 2$.",
    "difficulty": "Moderate",
    "topic": "Logarithmic Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-5-05",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $y = A\\sin(5x) + B\\cos(5x)$, then $\\frac{d^2y}{dx^2}$ is identically equal to:",
    "options": [
      "$5\\cos(5x)$",
      "$-25y$",
      "$25y$",
      "$-5y$"
    ],
    "correctIndex": 1,
    "explanation": "Differentiating twice yields $\\frac{d^2y}{dx^2} = -25(A\\sin(5x) + B\\cos(5x)) = -25y$.",
    "difficulty": "Easy",
    "topic": "Second Order Derivatives",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-6-04",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "Find the open intervals in which $f(x) = x^3 - 9x^2 + 24x + 5$ is strictly increasing:",
    "options": [
      "$(-\\infty, 2) \\cup (4, \\infty)$",
      "$(2, \\infty)$",
      "$(2, 4)$",
      "$(-\\infty, 4)$"
    ],
    "correctIndex": 0,
    "explanation": "$f'(x) = 3x^2 - 18x + 24 = 3(x - 2)(x - 4) > 0$ for $x \\in (-\\infty, 2) \\cup (4, \\infty)$.",
    "difficulty": "Moderate",
    "topic": "Increasing & Decreasing Functions",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-2-03",
    "subject": "mathematics",
    "chapterId": "math-2",
    "question": "The principal value of $\\sin^{-1}\\left(1\\right)$ in $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$ is:",
    "options": [
      "$\\frac{\\pi}{2}$",
      "$-\\frac{\\pi}{2}$",
      "$\\frac{\\pi}{3}$",
      "$\\frac{2\\pi}{2}$"
    ],
    "correctIndex": 0,
    "explanation": "Inside the principal branch $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, $\\sin\\left(\\frac{\\pi}{2}\\right) = 1$.",
    "difficulty": "Easy",
    "topic": "Principal Value Branch",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-5-06",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $y = x^{3x}$ ($x > 0$), what is the value of $\\frac{dy}{dx}$ at $x = 1$?",
    "options": [
      "$1$",
      "$3$",
      "$0$",
      "$9$"
    ],
    "correctIndex": 1,
    "explanation": "Taking $\\ln y = 3x\\ln x$ and differentiating: $\\frac{1}{y}\\frac{dy}{dx} = 3(1 + \\ln x)$. At $x = 1$, $y = 1$ and $\\ln 1 = 0$, giving $\\frac{dy}{dx} = 3$.",
    "difficulty": "Moderate",
    "topic": "Logarithmic Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-5-07",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $y = A\\sin(3x) + B\\cos(3x)$, then $\\frac{d^2y}{dx^2}$ is identically equal to:",
    "options": [
      "$-3y$",
      "$3\\cos(3x)$",
      "$-9y$",
      "$9y$"
    ],
    "correctIndex": 2,
    "explanation": "Differentiating twice yields $\\frac{d^2y}{dx^2} = -9(A\\sin(3x) + B\\cos(3x)) = -9y$.",
    "difficulty": "Easy",
    "topic": "Second Order Derivatives",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-8-04",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Find the area enclosed between the parabola $y^2 = 4x$ and its latus rectum $x = 1$:",
    "options": [
      "$\\frac{16}{3}\\text{ sq. units}$",
      "$2\\text{ sq. units}$",
      "$\\frac{8}{3}\\text{ sq. units}$",
      "$\\frac{4}{3}\\text{ sq. units}$"
    ],
    "correctIndex": 2,
    "explanation": "Area $= 2\\int_0^{1} \\sqrt{4x}\\,dx = \\frac{8}{3}a^2 = \\frac{8}{3}\\text{ sq. units}$.",
    "difficulty": "Moderate",
    "topic": "Area Bounded by Parabola",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-8-05",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using integration, find the area of the region bounded by the circle $x^2 + y^2 = 4$ strictly in the **first quadrant**:",
    "options": [
      "$1\\pi\\text{ sq. units}$ (1)",
      "$2\\pi\\text{ sq. units}$",
      "$4\\pi\\text{ sq. units}$",
      "$1\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "Total area of circle is $\\pi r^2 = 4\\pi$; the first-quadrant area is one-fourth of the circle: $1\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area Under Circle",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261221-MATH-9-03",
    "subject": "mathematics",
    "chapterId": "math-9",
    "question": "What is the Integrating Factor (I.F.) of the first-order linear differential equation $\\frac{dy}{dx} + \\left(\\cot x\\right)y = x^3$?",
    "options": [
      "$\\csc x$",
      "$\\ln|\\sin x|$",
      "$\\sin x$",
      "$\\cos x$"
    ],
    "correctIndex": 2,
    "explanation": "I.F. $= e^{\\int P(x)dx} = e^{\\int \\cot x\\,dx} = \\sin x$.",
    "difficulty": "Easy",
    "topic": "Linear Differential Equations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-10-03",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "If vectors $\\vec{a} = 2\\hat{i} - \\hat{j} + \\hat{k}$ and $\\vec{b} = 3\\hat{i} - 3\\hat{j} - \\lambda\\hat{k}$ are mutually perpendicular, find $\\lambda$:",
    "options": [
      "$6$",
      "$3$",
      "$9$",
      "$-9$"
    ],
    "correctIndex": 2,
    "explanation": "Perpendicular vectors satisfy $\\vec{a}\\cdot\\vec{b} = 0 \\implies 2(3) + (-1)(-3) + 1(-\\lambda) = 0 \\implies \\lambda = 9$.",
    "difficulty": "Easy",
    "topic": "Dot Product & Orthogonality",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-10-04",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "Find the area of a parallelogram whose adjacent sides are represented by $\\vec{a} = \\hat{i} + 2\\hat{j}$ and $\\vec{b} = 2\\hat{j} + \\hat{k}$.",
    "options": [
      "$\\frac{1}{2}\\sqrt{9}$",
      "$\\sqrt{9}$",
      "$9$",
      "$\\sqrt{13}$"
    ],
    "correctIndex": 1,
    "explanation": "$\\vec{a} \\times \\vec{b} = 2\\hat{i} - \\hat{j} + 2\\hat{k}$, whose magnitude is $\\sqrt{2^2 + (-1)^2 + 2^2} = \\sqrt{9}$.",
    "difficulty": "Moderate",
    "topic": "Cross Product & Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-11-02",
    "subject": "mathematics",
    "chapterId": "math-11",
    "question": "Two lines in 3D space $\\frac{x-1}{1} = \\frac{y-2}{2} = \\frac{z-3}{6}$ and $\\frac{x}{-4} = \\frac{y+1}{-1} = \\frac{z-5}{k}$ are perpendicular to each other. Find $k$:",
    "options": [
      "$-1$",
      "$6$",
      "$1$",
      "$3$"
    ],
    "correctIndex": 2,
    "explanation": "Condition for perpendicular lines: $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0 \\implies 1(-4) + 2(-1) + 6k = 0 \\implies k = 1$.",
    "difficulty": "Easy",
    "topic": "3D Lines & Direction Ratios",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-13-03",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.5$, $P(B) = 0.3$, and $P(A \\cap B) = 0.1$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.1$",
      "$0.15$",
      "$0.33$",
      "$0.2$"
    ],
    "correctIndex": 2,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.1}{0.3} = 0.33$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-13-04",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $4$ red and $5$ black balls while Bag II contains $6$ red and $2$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{3}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{4}{9}$",
      "$\\frac{5}{7}$"
    ],
    "correctIndex": 1,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($9$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.444}{0.444 + 0.75} = $\\frac{2}{5}$$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-1-04",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "If set $A$ contains $n(A) = 3$ elements, how many distinct reflexive relations can be defined on $A$?",
    "options": [
      "$64$",
      "$512$",
      "$9$",
      "$8$"
    ],
    "correctIndex": 0,
    "explanation": "All $3$ diagonal pairs $(a,a)$ are fixed, leaving $n^2 - n = 6$ off-diagonal pairs free, giving $2^{6} = 64$ reflexive relations.",
    "difficulty": "Moderate",
    "topic": "Equivalence Relations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261221-MATH-4-04",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a non-singular $3 \\times 3$ square matrix with $|A| = -2$, then the value of $|2\\,\\text{adj}(A)|$ is:",
    "options": [
      "$4$",
      "$32$",
      "$-16$",
      "$8$"
    ],
    "correctIndex": 1,
    "explanation": "For order $n = 3$, $|2\\,\\text{adj}(A)| = 2^3 |\\text{adj}(A)| = 8 |A|^{3-1} = 8 (-2)^2 = 32$.",
    "difficulty": "Moderate",
    "topic": "Adjoint & Inverse Properties",
    "source": "GUJCET PYQ Pattern"
  }
];
