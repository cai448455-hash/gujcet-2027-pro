import { Question } from '../../types/exam';

export const DROP_20261222_MATH: Question[] = [
  {
    "id": "D20261222-MATH-5-01",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $y = A\\sin(2x) + B\\cos(2x)$, then $\\frac{d^2y}{dx^2}$ is identically equal to:",
    "options": [
      "$4y$",
      "$-2y$",
      "$2\\cos(2x)$",
      "$-4y$"
    ],
    "correctIndex": 3,
    "explanation": "Differentiating twice yields $\\frac{d^2y}{dx^2} = -4(A\\sin(2x) + B\\cos(2x)) = -4y$.",
    "difficulty": "Easy",
    "topic": "Second Order Derivatives",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-6-01",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "Find the open intervals in which $f(x) = x^3 - 15x^2 + 63x + 5$ is strictly increasing:",
    "options": [
      "$(-\\infty, 7)$",
      "$(3, \\infty)$",
      "$(-\\infty, 3) \\cup (7, \\infty)$",
      "$(3, 7)$"
    ],
    "correctIndex": 2,
    "explanation": "$f'(x) = 3x^2 - 30x + 63 = 3(x - 3)(x - 7) > 0$ for $x \\in (-\\infty, 3) \\cup (7, \\infty)$.",
    "difficulty": "Moderate",
    "topic": "Increasing & Decreasing Functions",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-5-02",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $y = x^{5x}$ ($x > 0$), what is the value of $\\frac{dy}{dx}$ at $x = 1$?",
    "options": [
      "$5$",
      "$0$",
      "$25$",
      "$1$"
    ],
    "correctIndex": 0,
    "explanation": "Taking $\\ln y = 5x\\ln x$ and differentiating: $\\frac{1}{y}\\frac{dy}{dx} = 5(1 + \\ln x)$. At $x = 1$, $y = 1$ and $\\ln 1 = 0$, giving $\\frac{dy}{dx} = 5$.",
    "difficulty": "Moderate",
    "topic": "Logarithmic Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-8-01",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using integration, find the area of the region bounded by the circle $x^2 + y^2 = 64$ strictly in the **first quadrant**:",
    "options": [
      "$16\\pi\\text{ sq. units}$",
      "$64\\pi\\text{ sq. units}$",
      "$8\\pi\\text{ sq. units}$",
      "$32\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 0,
    "explanation": "Total area of circle is $\\pi r^2 = 64\\pi$; the first-quadrant area is one-fourth of the circle: $16\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area Under Circle",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261222-MATH-10-01",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "Find the area of a parallelogram whose adjacent sides are represented by $\\vec{a} = \\hat{i} + 2\\hat{j}$ and $\\vec{b} = 3\\hat{j} + \\hat{k}$.",
    "options": [
      "$\\sqrt{18}$",
      "$14$",
      "$\\sqrt{14}$",
      "$\\frac{1}{2}\\sqrt{14}$"
    ],
    "correctIndex": 2,
    "explanation": "$\\vec{a} \\times \\vec{b} = 2\\hat{i} - \\hat{j} + 3\\hat{k}$, whose magnitude is $\\sqrt{2^2 + (-1)^2 + 3^2} = \\sqrt{14}$.",
    "difficulty": "Moderate",
    "topic": "Cross Product & Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-11-01",
    "subject": "mathematics",
    "chapterId": "math-11",
    "question": "Two lines in 3D space $\\frac{x-1}{1} = \\frac{y-2}{2} = \\frac{z-3}{4}$ and $\\frac{x}{-4} = \\frac{y+1}{-1} = \\frac{z-5}{k}$ are perpendicular to each other. Find $k$:",
    "options": [
      "$1.5$",
      "$4$",
      "$-1.5$",
      "$3.5$"
    ],
    "correctIndex": 0,
    "explanation": "Condition for perpendicular lines: $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0 \\implies 1(-4) + 2(-1) + 4k = 0 \\implies k = 1.5$.",
    "difficulty": "Easy",
    "topic": "3D Lines & Direction Ratios",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-12-01",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 3x + 2y$ attains its minimum value $M = 24$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Intersects the feasible region at two corner points",
      "Has no common points with the feasible region",
      "Passes through the origin $(0,0)$",
      "Is strictly parallel to the x-axis"
    ],
    "correctIndex": 1,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $3x + 2y < 24$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-13-01",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.4$, $P(B) = 0.5$, and $P(A \\cap B) = 0.1$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.2$",
      "$1.6$",
      "$0.1$",
      "$0.25$"
    ],
    "correctIndex": 0,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.1}{0.5} = 0.2$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-5-03",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 16}{x - 4} + 1, & x \\neq 4 \\\\ k, & x = 4 \\end{cases}$ is continuous at $x = 4$, then $k$ equals:",
    "options": [
      "$1$",
      "$5$",
      "$8$",
      "$9$"
    ],
    "correctIndex": 3,
    "explanation": "$\\lim_{x \\to 4} \\left((x + 4) + 1\\right) = 2(4) + 1 = 9 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-6-02",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 4\\text{ cm/s}$. At the instant $r = 6\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$144\\pi\\text{ cm}^2/\\text{s}$",
      "$24\\pi\\text{ cm}^2/\\text{s}$",
      "$96\\pi\\text{ cm}^2/\\text{s}$",
      "$48\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 3,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(6)(4) = 48\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-7-01",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-1}^{1} (5x^5 + 3x^2 + 5\\sin x)\\,dx$ is:",
    "options": [
      "$2$",
      "$12$",
      "$1$",
      "$0$"
    ],
    "correctIndex": 0,
    "explanation": "The odd terms $5x^5$ and $5\\sin x$ integrate to $0$ over $[-1,1]$, leaving $2\\int_0^{1} 3x^2\\,dx = 2$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261222-MATH-10-02",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "What is the scalar projection of vector $\\vec{a} = 2\\hat{i} - 1\\hat{j} + 1\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?",
    "options": [
      "$2$",
      "$\\frac{2}{3}$",
      "$\\frac{5}{3}$",
      "$-\\frac{2}{3}$"
    ],
    "correctIndex": 1,
    "explanation": "Since $|\\vec{b}| = \\sqrt{1^2 + 2^2 + 2^2} = 3$, projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{2}{3} = \\frac{2}{3}$.",
    "difficulty": "Easy",
    "topic": "Projection & Unit Vectors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-12-02",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 3x + 4y$ attains its optimal maximum value at two adjacent corner points $(3, 5)$ and $(7, 2)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$33$",
      "$32$",
      "$29$",
      "$25$"
    ],
    "correctIndex": 2,
    "explanation": "Evaluating $Z$ at $(3, 5)$ gives $3(3) + 4(5) = 29$ (identical at $(7, 2)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-13-02",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.4$ and $P(B) = 0.2$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.52$",
      "$0.92$",
      "$0.48$",
      "$0.08$"
    ],
    "correctIndex": 2,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.4)(1 - 0.2) = 0.48$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-1-01",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "Let set $A$ contain $n(A) = 2$ distinct elements. How many **reflexive** relations can be defined on $A$?",
    "options": [
      "$2^{2}$",
      "$2^{4}$",
      "$2$",
      "$2^{3}$"
    ],
    "correctIndex": 0,
    "explanation": "All $n$ diagonal pairs $(a,a)$ are mandatory; the remaining $n^2 - n = 2$ off-diagonal pairs are free, yielding $2^{2}$ reflexive relations.",
    "difficulty": "Moderate",
    "topic": "Types of Relations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-1-02",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "If set $A$ has $5$ elements, find the total number of **bijective (one-one and onto)** functions from $A$ to $A$.",
    "options": [
      "$3125$",
      "$120$",
      "$60$",
      "$25$"
    ],
    "correctIndex": 1,
    "explanation": "The number of bijections on a finite set of size $n$ equals $n! = 5! = 120$.",
    "difficulty": "Easy",
    "topic": "One-One & Onto Functions",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-3-01",
    "subject": "mathematics",
    "chapterId": "math-3",
    "question": "If the matrix $A = \\begin{bmatrix} x & 3 & 2 \\\\ y & 0 & -2 \\\\ -2 & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.",
    "options": [
      "$x = 0,\\ y = -3$",
      "$x = 2,\\ y = 3$",
      "$x = 3,\\ y = -3$",
      "$x = 0,\\ y = 3$"
    ],
    "correctIndex": 0,
    "explanation": "For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -3$.",
    "difficulty": "Easy",
    "topic": "Symmetric & Skew-Symmetric Matrices",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-4-01",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $4$ with $|A| = 2$, then the determinant $|2A|$ is equal to:",
    "options": [
      "$8$",
      "$4$",
      "$-32$",
      "$32$"
    ],
    "correctIndex": 3,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (2)^{4}(2) = 32$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-5-04",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "For the parametric curve $x = 4t^2$, $y = 3t^3$, find $\\frac{dy}{dx}$ at $t = 2$:",
    "options": [
      "$\\frac{3}{2}$",
      "$\\frac{3}{4}$",
      "$\\frac{4}{9}$",
      "$\\frac{9}{4}$"
    ],
    "correctIndex": 3,
    "explanation": "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{9t^2}{8t} = \\frac{9t}{8}$. Substituting $t = 2$ gives $\\frac{9}{4}$.",
    "difficulty": "Easy",
    "topic": "Parametric Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-6-03",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "Find the open intervals in which $f(x) = x^3 - 6x^2 + 9x + 5$ is strictly increasing:",
    "options": [
      "$(-\\infty, 3)$",
      "$(1, \\infty)$",
      "$(-\\infty, 1) \\cup (3, \\infty)$",
      "$(1, 3)$"
    ],
    "correctIndex": 2,
    "explanation": "$f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) > 0$ for $x \\in (-\\infty, 1) \\cup (3, \\infty)$.",
    "difficulty": "Moderate",
    "topic": "Increasing & Decreasing Functions",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-6-04",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 6\\sin x + 8\\cos x + 5$ for real $x$?",
    "options": [
      "$19$",
      "$13$",
      "$5$",
      "$15$"
    ],
    "correctIndex": 3,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = 10$, so $f_{\\max} = 10 + 5$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-7-02",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "Evaluate the definite integral $I = \\int_0^{\\pi/2} \\frac{\\sin^{7} x}{\\sin^{7} x + \\cos^{7} x}\\,dx$:",
    "options": [
      "$0$",
      "$\\frac{\\pi}{2}$",
      "$\\pi$",
      "$\\frac{\\pi}{4}$"
    ],
    "correctIndex": 3,
    "explanation": "Applying $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$ gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$ (independent of the exponent 7).",
    "difficulty": "Easy",
    "topic": "Definite Integral Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-8-02",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Find the area enclosed between the parabola $y^2 = 16x$ and its latus rectum $x = 4$:",
    "options": [
      "$\\frac{128}{3}\\text{ sq. units}$",
      "$\\frac{64}{3}\\text{ sq. units}$",
      "$32\\text{ sq. units}$",
      "$\\frac{256}{3}\\text{ sq. units}$"
    ],
    "correctIndex": 0,
    "explanation": "Area $= 2\\int_0^{4} \\sqrt{16x}\\,dx = \\frac{8}{3}a^2 = \\frac{128}{3}\\text{ sq. units}$.",
    "difficulty": "Moderate",
    "topic": "Area Bounded by Parabola",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-10-03",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "Find the area of a parallelogram whose adjacent sides are represented by $\\vec{a} = \\hat{i} + 2\\hat{j}$ and $\\vec{b} = 4\\hat{j} + \\hat{k}$.",
    "options": [
      "$\\sqrt{25}$",
      "$21$",
      "$\\sqrt{21}$",
      "$\\frac{1}{2}\\sqrt{21}$"
    ],
    "correctIndex": 2,
    "explanation": "$\\vec{a} \\times \\vec{b} = 2\\hat{i} - \\hat{j} + 4\\hat{k}$, whose magnitude is $\\sqrt{2^2 + (-1)^2 + 4^2} = \\sqrt{21}$.",
    "difficulty": "Moderate",
    "topic": "Cross Product & Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-12-03",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 4x + 2y$ attains its minimum value $M = 30$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Has no common points with the feasible region",
      "Passes through the origin $(0,0)$",
      "Is strictly parallel to the x-axis",
      "Intersects the feasible region at two corner points"
    ],
    "correctIndex": 0,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $4x + 2y < 30$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-13-03",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.5$, $P(B) = 0.5$, and $P(A \\cap B) = 0.1$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.25$",
      "$0.2$",
      "$1.8$",
      "$0.1$"
    ],
    "correctIndex": 1,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.1}{0.5} = 0.2$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-13-04",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $3$ red and $5$ black balls while Bag II contains $5$ red and $3$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{5}{8}$",
      "$\\frac{3}{8}$ (1)",
      "$\\frac{3}{8}$"
    ],
    "correctIndex": 3,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($8$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.375}{0.375 + 0.625} = $\\frac{3}{8}$$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-1-03",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "If set $A$ contains $n(A) = 2$ elements, how many distinct reflexive relations can be defined on $A$?",
    "options": [
      "$4$ (1)",
      "$4$",
      "$16$",
      "$8$"
    ],
    "correctIndex": 1,
    "explanation": "All $2$ diagonal pairs $(a,a)$ are fixed, leaving $n^2 - n = 2$ off-diagonal pairs free, giving $2^{2} = 4$ reflexive relations.",
    "difficulty": "Moderate",
    "topic": "Equivalence Relations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-4-02",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a non-singular $3 \\times 3$ square matrix with $|A| = 2$, then the value of $|3\\,\\text{adj}(A)|$ is:",
    "options": [
      "$12$",
      "$4$",
      "$54$",
      "$108$"
    ],
    "correctIndex": 3,
    "explanation": "For order $n = 3$, $|3\\,\\text{adj}(A)| = 3^3 |\\text{adj}(A)| = 27 |A|^{3-1} = 27 (2)^2 = 108$.",
    "difficulty": "Moderate",
    "topic": "Adjoint & Inverse Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-5-05",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} + 2, & x \\neq 2 \\\\ k, & x = 2 \\end{cases}$ is continuous at $x = 2$, then $k$ equals:",
    "options": [
      "$2$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "correctIndex": 2,
    "explanation": "$\\lim_{x \\to 2} \\left((x + 2) + 2\\right) = 2(2) + 2 = 6 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-6-05",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 2\\text{ cm/s}$. At the instant $r = 4\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$8\\pi\\text{ cm}^2/\\text{s}$",
      "$16\\pi\\text{ cm}^2/\\text{s}$",
      "$4\\pi\\text{ cm}^2/\\text{s}$",
      "$32\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 1,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(4)(2) = 16\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-7-03",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-3}^{3} (3x^5 + 3x^2 + 3\\sin x)\\,dx$ is:",
    "options": [
      "$60$",
      "$0$",
      "$54$",
      "$27$"
    ],
    "correctIndex": 2,
    "explanation": "The odd terms $3x^5$ and $3\\sin x$ integrate to $0$ over $[-3,3]$, leaving $2\\int_0^{3} 3x^2\\,dx = 54$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261222-MATH-8-03",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{25} + \\frac{y^2}{49} = 1$ is:",
    "options": [
      "$\\frac{35}{2}\\pi\\text{ sq. units}$",
      "$12\\pi\\text{ sq. units}$",
      "$35\\pi\\text{ sq. units}$",
      "$70\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 2,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(5)(7) = 35\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-9-01",
    "subject": "mathematics",
    "chapterId": "math-9",
    "question": "Let $m$ and $n$ be the order and degree respectively of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{1/2} = \\frac{d^3y}{dx^3}$. Then $m + n$ equals:",
    "options": [
      "$4$",
      "$5$",
      "$6$",
      "$3$"
    ],
    "correctIndex": 1,
    "explanation": "Raising both sides to power $2$ clears fractional powers, giving order $m = 3$ and degree $n = 2$, so $m + n = 5$.",
    "difficulty": "Moderate",
    "topic": "Order & Degree",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-10-04",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "What is the scalar projection of vector $\\vec{a} = 3\\hat{i} + 2\\hat{j} + 1\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?",
    "options": [
      "$9$",
      "$-3$",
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
    "id": "D20261222-MATH-12-04",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 4x + 4y$ attains its optimal maximum value at two adjacent corner points $(3, 6)$ and $(7, 2)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$40$",
      "$36$",
      "$16$",
      "$32$"
    ],
    "correctIndex": 1,
    "explanation": "Evaluating $Z$ at $(3, 6)$ gives $4(3) + 4(6) = 36$ (identical at $(7, 2)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-13-05",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.2$ and $P(B) = 0.5$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.9$",
      "$0.1$",
      "$0.4$",
      "$0.6$"
    ],
    "correctIndex": 2,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.2)(1 - 0.5) = 0.4$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-1-04",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "Let set $A$ contain $n(A) = 3$ distinct elements. How many **reflexive** relations can be defined on $A$?",
    "options": [
      "$2^{9}$",
      "$6$",
      "$2^{3}$",
      "$2^{6}$"
    ],
    "correctIndex": 3,
    "explanation": "All $n$ diagonal pairs $(a,a)$ are mandatory; the remaining $n^2 - n = 6$ off-diagonal pairs are free, yielding $2^{6}$ reflexive relations.",
    "difficulty": "Moderate",
    "topic": "Types of Relations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-1-05",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "If set $A$ has $4$ elements, find the total number of **bijective (one-one and onto)** functions from $A$ to $A$.",
    "options": [
      "$256$",
      "$12$",
      "$24$",
      "$16$"
    ],
    "correctIndex": 2,
    "explanation": "The number of bijections on a finite set of size $n$ equals $n! = 4! = 24$.",
    "difficulty": "Easy",
    "topic": "One-One & Onto Functions",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-3-02",
    "subject": "mathematics",
    "chapterId": "math-3",
    "question": "If the matrix $A = \\begin{bmatrix} x & 7 & -6 \\\\ y & 0 & -2 \\\\ 6 & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.",
    "options": [
      "$x = 0,\\ y = 7$",
      "$x = -6,\\ y = 7$",
      "$x = 7,\\ y = -7$",
      "$x = 0,\\ y = -7$"
    ],
    "correctIndex": 3,
    "explanation": "For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -7$.",
    "difficulty": "Easy",
    "topic": "Symmetric & Skew-Symmetric Matrices",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-4-03",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "Using determinants, find the area of the triangle whose vertices are $(0, 0)$, $(5, 0)$, and $(2, 4)$.",
    "options": [
      "$10\\text{ sq. units}$",
      "$9\\text{ sq. units}$",
      "$20\\text{ sq. units}$",
      "$12\\text{ sq. units}$"
    ],
    "correctIndex": 0,
    "explanation": "$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} 0 & 0 & 1 \\\\ 5 & 0 & 1 \\\\ 2 & 4 & 1 \\end{vmatrix}\\right| = \\frac{1}{2} |5 \\cdot 4| = 10\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area of Triangle via Determinants",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-4-04",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $3$ with $|A| = 5$, then the determinant $|3A|$ is equal to:",
    "options": [
      "$15$",
      "$-135$",
      "$135$",
      "$45$"
    ],
    "correctIndex": 2,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (3)^{3}(5) = 135$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-5-06",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "For the parametric curve $x = 3t^2$, $y = 3t^3$, find $\\frac{dy}{dx}$ at $t = 2$:",
    "options": [
      "$\\frac{1}{3}$",
      "$1$",
      "$3$",
      "$2$"
    ],
    "correctIndex": 2,
    "explanation": "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{9t^2}{6t} = \\frac{9t}{6}$. Substituting $t = 2$ gives $3$.",
    "difficulty": "Easy",
    "topic": "Parametric Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-6-06",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "Find the open intervals in which $f(x) = x^3 - 9x^2 + 15x + 5$ is strictly increasing:",
    "options": [
      "$(-\\infty, 5)$",
      "$(1, 5)$",
      "$(-\\infty, 1) \\cup (5, \\infty)$",
      "$(1, \\infty)$"
    ],
    "correctIndex": 2,
    "explanation": "$f'(x) = 3x^2 - 18x + 15 = 3(x - 1)(x - 5) > 0$ for $x \\in (-\\infty, 1) \\cup (5, \\infty)$.",
    "difficulty": "Moderate",
    "topic": "Increasing & Decreasing Functions",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261222-MATH-6-07",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 6\\sin x + 4\\cos x + 5$ for real $x$?",
    "options": [
      "$\\sqrt{52} + 5$",
      "$11$",
      "$\\sqrt{52} - 5$",
      "$15$"
    ],
    "correctIndex": 0,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{52}$, so $f_{\\max} = \\sqrt{52} + 5$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  }
];
