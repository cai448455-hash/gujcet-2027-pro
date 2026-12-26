import { Question } from '../../types/exam';

export const DROP_20261226_MATH: Question[] = [
  {
    "id": "D20261226-MATH-4-01",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a non-singular $3 \\times 3$ square matrix with $|A| = 5$, then the value of $|3\\,\\text{adj}(A)|$ is:",
    "options": [
      "$75$",
      "$25$",
      "$675$",
      "$135$"
    ],
    "correctIndex": 2,
    "explanation": "For order $n = 3$, $|3\\,\\text{adj}(A)| = 3^3 |\\text{adj}(A)| = 27 |A|^{3-1} = 27 (5)^2 = 675$.",
    "difficulty": "Moderate",
    "topic": "Adjoint & Inverse Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-6-01",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 3\\text{ cm/s}$. At the instant $r = 6\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$18\\pi\\text{ cm}^2/\\text{s}$",
      "$72\\pi\\text{ cm}^2/\\text{s}$",
      "$108\\pi\\text{ cm}^2/\\text{s}$",
      "$36\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 3,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(6)(3) = 36\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-7-01",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-1}^{1} (7x^5 + 3x^2 + 7\\sin x)\\,dx$ is:",
    "options": [
      "$16$",
      "$0$",
      "$2$",
      "$1$"
    ],
    "correctIndex": 2,
    "explanation": "The odd terms $7x^5$ and $7\\sin x$ integrate to $0$ over $[-1,1]$, leaving $2\\int_0^{1} 3x^2\\,dx = 2$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-MATH-8-01",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{16} + \\frac{y^2}{49} = 1$ is:",
    "options": [
      "$14\\pi\\text{ sq. units}$",
      "$28\\pi\\text{ sq. units}$",
      "$56\\pi\\text{ sq. units}$",
      "$11\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 1,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(4)(7) = 28\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-9-01",
    "subject": "mathematics",
    "chapterId": "math-9",
    "question": "Let $m$ and $n$ be the order and degree respectively of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{2/3} = \\frac{d^3y}{dx^3}$. Then $m + n$ equals:",
    "options": [
      "$6$",
      "$9$",
      "$4$",
      "$7$"
    ],
    "correctIndex": 0,
    "explanation": "Raising both sides to power $3$ clears fractional powers, giving order $m = 3$ and degree $n = 3$, so $m + n = 6$.",
    "difficulty": "Moderate",
    "topic": "Order & Degree",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-12-01",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 3x + 4y$ attains its optimal maximum value at two adjacent corner points $(3, 4)$ and $(7, 1)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$28$",
      "$29$",
      "$25$",
      "$21$"
    ],
    "correctIndex": 2,
    "explanation": "Evaluating $Z$ at $(3, 4)$ gives $3(3) + 4(4) = 25$ (identical at $(7, 1)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-3-01",
    "subject": "mathematics",
    "chapterId": "math-3",
    "question": "If the matrix $A = \\begin{bmatrix} x & 5 & 2 \\\\ y & 0 & -2 \\\\ -2 & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.",
    "options": [
      "$x = 0,\\ y = -5$",
      "$x = 2,\\ y = 5$",
      "$x = 0,\\ y = 5$",
      "$x = 5,\\ y = -5$"
    ],
    "correctIndex": 0,
    "explanation": "For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -5$.",
    "difficulty": "Easy",
    "topic": "Symmetric & Skew-Symmetric Matrices",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-4-02",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "Using determinants, find the area of the triangle whose vertices are $(0, 0)$, $(4, 0)$, and $(2, 6)$.",
    "options": [
      "$24\\text{ sq. units}$",
      "$14\\text{ sq. units}$",
      "$11\\text{ sq. units}$",
      "$12\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} 0 & 0 & 1 \\\\ 4 & 0 & 1 \\\\ 2 & 6 & 1 \\end{vmatrix}\\right| = \\frac{1}{2} |4 \\cdot 6| = 12\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area of Triangle via Determinants",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-4-03",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $3$ with $|A| = 3$, then the determinant $|2A|$ is equal to:",
    "options": [
      "$24$",
      "$12$",
      "$6$",
      "$-24$"
    ],
    "correctIndex": 0,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (2)^{3}(3) = 24$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-5-01",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "For the parametric curve $x = 3t^2$, $y = 5t^3$, find $\\frac{dy}{dx}$ at $t = 2$:",
    "options": [
      "$5$",
      "$\\frac{10}{3}$",
      "$\\frac{1}{5}$",
      "$\\frac{5}{3}$"
    ],
    "correctIndex": 0,
    "explanation": "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{15t^2}{6t} = \\frac{15t}{6}$. Substituting $t = 2$ gives $5$.",
    "difficulty": "Easy",
    "topic": "Parametric Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-6-02",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 6\\sin x + 4\\cos x + 2$ for real $x$?",
    "options": [
      "$8$",
      "$12$",
      "$\\sqrt{52} - 2$",
      "$\\sqrt{52} + 2$"
    ],
    "correctIndex": 3,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{52}$, so $f_{\\max} = \\sqrt{52} + 2$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-13-01",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.6$, $P(B) = 0.3$, and $P(A \\cap B) = 0.1$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.1$",
      "$0.33$",
      "$0.17$",
      "$0.18$"
    ],
    "correctIndex": 1,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.1}{0.3} = 0.33$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-13-02",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $3$ red and $4$ black balls while Bag II contains $5$ red and $2$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{3}{8}$",
      "$\\frac{3}{7}$",
      "$\\frac{2}{3}$",
      "$\\frac{5}{8}$"
    ],
    "correctIndex": 0,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($7$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.429}{0.429 + 0.714} = \\frac{3}{8}$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-7-02",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-2}^{2} (3x^5 + 6x^2 + 3\\sin x)\\,dx$ is:",
    "options": [
      "$38$",
      "$16$",
      "$0$",
      "$32$"
    ],
    "correctIndex": 3,
    "explanation": "The odd terms $3x^5$ and $3\\sin x$ integrate to $0$ over $[-2,2]$, leaving $2\\int_0^{2} 6x^2\\,dx = 32$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-MATH-10-01",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "What is the scalar projection of vector $\\vec{a} = 4\\hat{i} + 2\\hat{j} + 2\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?",
    "options": [
      "$-4$",
      "$5$",
      "$12$",
      "$4$"
    ],
    "correctIndex": 3,
    "explanation": "Since $|\\vec{b}| = \\sqrt{1^2 + 2^2 + 2^2} = 3$, projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{12}{3} = 4$.",
    "difficulty": "Easy",
    "topic": "Projection & Unit Vectors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-13-03",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.3$ and $P(B) = 0.6$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.82$",
      "$0.18$",
      "$0.28$",
      "$0.72$"
    ],
    "correctIndex": 2,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.3)(1 - 0.6) = 0.28$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-4-04",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "Using determinants, find the area of the triangle whose vertices are $(0, 0)$, $(5, 0)$, and $(2, 6)$.",
    "options": [
      "$15\\text{ sq. units}$",
      "$30\\text{ sq. units}$",
      "$14\\text{ sq. units}$",
      "$17\\text{ sq. units}$"
    ],
    "correctIndex": 0,
    "explanation": "$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} 0 & 0 & 1 \\\\ 5 & 0 & 1 \\\\ 2 & 6 & 1 \\end{vmatrix}\\right| = \\frac{1}{2} |5 \\cdot 6| = 15\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area of Triangle via Determinants",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-4-05",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $4$ with $|A| = 5$, then the determinant $|2A|$ is equal to:",
    "options": [
      "$20$",
      "$80$",
      "$10$",
      "$-80$"
    ],
    "correctIndex": 1,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (2)^{4}(5) = 80$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-6-03",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 5\\sin x + 12\\cos x + 5$ for real $x$?",
    "options": [
      "$17$",
      "$22$",
      "$8$",
      "$18$"
    ],
    "correctIndex": 3,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = 13$, so $f_{\\max} = 13 + 5$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-12-02",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 3x + 7y$ attains its minimum value $M = 30$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Has no common points with the feasible region",
      "Is strictly parallel to the x-axis",
      "Intersects the feasible region at two corner points",
      "Passes through the origin $(0,0)$"
    ],
    "correctIndex": 0,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $3x + 7y < 30$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-13-04",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.4$, $P(B) = 0.5$, and $P(A \\cap B) = 0.2$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.2$",
      "$0.5$",
      "$0.4$",
      "$1.4$"
    ],
    "correctIndex": 2,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.2}{0.5} = 0.4$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-13-05",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $3$ red and $5$ black balls while Bag II contains $5$ red and $2$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{3}{8}$",
      "$\\frac{5}{7}$",
      "$\\frac{8}{15}$",
      "$\\frac{5}{8}$"
    ],
    "correctIndex": 0,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($8$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.375}{0.375 + 0.714} = \\frac{3}{8}$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-7-03",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-1}^{1} (5x^5 + 6x^2 + 5\\sin x)\\,dx$ is:",
    "options": [
      "$4$",
      "$2$",
      "$14$",
      "$0$"
    ],
    "correctIndex": 0,
    "explanation": "The odd terms $5x^5$ and $5\\sin x$ integrate to $0$ over $[-1,1]$, leaving $2\\int_0^{1} 6x^2\\,dx = 4$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-MATH-12-03",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 3x + 3y$ attains its optimal maximum value at two adjacent corner points $(4, 4)$ and $(7, 1)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$27$",
      "$9$",
      "$21$",
      "$24$"
    ],
    "correctIndex": 3,
    "explanation": "Evaluating $Z$ at $(4, 4)$ gives $3(4) + 3(4) = 24$ (identical at $(7, 1)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-6-04",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 6\\sin x + 4\\cos x + 7$ for real $x$?",
    "options": [
      "$\\sqrt{52} - 7$",
      "$13$",
      "$\\sqrt{52} + 7$",
      "$17$"
    ],
    "correctIndex": 2,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{52}$, so $f_{\\max} = \\sqrt{52} + 7$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-13-06",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.6$, $P(B) = 0.5$, and $P(A \\cap B) = 0.1$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.2$",
      "$0.3$",
      "$0.17$",
      "$0.1$"
    ],
    "correctIndex": 0,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.1}{0.5} = 0.2$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-13-07",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $4$ red and $4$ black balls while Bag II contains $6$ red and $3$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{2}{5}$",
      "$\\frac{1}{2}$",
      "$\\frac{3}{5}$",
      "$\\frac{4}{7}$"
    ],
    "correctIndex": 0,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($8$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.5}{0.5 + 0.667} = \\frac{2}{5}$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-5-02",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 25}{x - 5} + 1, & x \\neq 5 \\\\ k, & x = 5 \\end{cases}$ is continuous at $x = 5$, then $k$ equals:",
    "options": [
      "$6$",
      "$10$",
      "$11$",
      "$1$"
    ],
    "correctIndex": 2,
    "explanation": "$\\lim_{x \\to 5} \\left((x + 5) + 1\\right) = 2(5) + 1 = 11 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-3-02",
    "subject": "mathematics",
    "chapterId": "math-3",
    "question": "If the matrix $A = \\begin{bmatrix} x & 9 & 2 \\\\ y & 0 & -2 \\\\ -2 & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.",
    "options": [
      "$x = 0,\\ y = 9$",
      "$x = 0,\\ y = -9$",
      "$x = 2,\\ y = 9$",
      "$x = 9,\\ y = -9$"
    ],
    "correctIndex": 1,
    "explanation": "For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -9$.",
    "difficulty": "Easy",
    "topic": "Symmetric & Skew-Symmetric Matrices",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-6-05",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 8\\sin x + 12\\cos x + 2$ for real $x$?",
    "options": [
      "$22$",
      "$14$",
      "$\\sqrt{208} - 2$",
      "$\\sqrt{208} + 2$"
    ],
    "correctIndex": 3,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{208}$, so $f_{\\max} = \\sqrt{208} + 2$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-13-08",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $4$ red and $5$ black balls while Bag II contains $5$ red and $3$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{5}{9}$",
      "$\\frac{4}{9}$",
      "$\\frac{9}{17}$",
      "$\\frac{5}{8}$"
    ],
    "correctIndex": 1,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($9$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.444}{0.444 + 0.625} = \\frac{4}{9}$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-5-03",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 25}{x - 5} + 4, & x \\neq 5 \\\\ k, & x = 5 \\end{cases}$ is continuous at $x = 5$, then $k$ equals:",
    "options": [
      "$4$",
      "$10$",
      "$9$",
      "$14$"
    ],
    "correctIndex": 3,
    "explanation": "$\\lim_{x \\to 5} \\left((x + 5) + 4\\right) = 2(5) + 4 = 14 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-7-04",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-3}^{3} (7x^5 + 9x^2 + 7\\sin x)\\,dx$ is:",
    "options": [
      "$176$",
      "$0$",
      "$81$",
      "$162$"
    ],
    "correctIndex": 3,
    "explanation": "The odd terms $7x^5$ and $7\\sin x$ integrate to $0$ over $[-3,3]$, leaving $2\\int_0^{3} 9x^2\\,dx = 162$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261226-MATH-13-09",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.4$ and $P(B) = 0.4$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.84$",
      "$0.64$",
      "$0.16$",
      "$0.36$"
    ],
    "correctIndex": 3,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.4)(1 - 0.4) = 0.36$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-3-03",
    "subject": "mathematics",
    "chapterId": "math-3",
    "question": "If the matrix $A = \\begin{bmatrix} x & 5 & 8 \\\\ y & 0 & -2 \\\\ -8 & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.",
    "options": [
      "$x = 5,\\ y = -5$",
      "$x = 0,\\ y = -5$",
      "$x = 8,\\ y = 5$",
      "$x = 0,\\ y = 5$"
    ],
    "correctIndex": 1,
    "explanation": "For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -5$.",
    "difficulty": "Easy",
    "topic": "Symmetric & Skew-Symmetric Matrices",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-4-06",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $3$ with $|A| = -4$, then the determinant $|2A|$ is equal to:",
    "options": [
      "$-16$",
      "$32$",
      "$-32$",
      "$-8$"
    ],
    "correctIndex": 2,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (2)^{3}(-4) = -32$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-6-06",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 3\\sin x + 8\\cos x + 2$ for real $x$?",
    "options": [
      "$10$",
      "$\\sqrt{73} - 2$",
      "$13$",
      "$\\sqrt{73} + 2$"
    ],
    "correctIndex": 3,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{73}$, so $f_{\\max} = \\sqrt{73} + 2$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-12-04",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 3x + 7y$ attains its minimum value $M = 18$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Intersects the feasible region at two corner points",
      "Passes through the origin $(0,0)$",
      "Has no common points with the feasible region",
      "Is strictly parallel to the x-axis"
    ],
    "correctIndex": 2,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $3x + 7y < 18$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-13-10",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.4$, $P(B) = 0.4$, and $P(A \\cap B) = 0.1$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.16$",
      "$1.75$",
      "$0.25$",
      "$0.1$"
    ],
    "correctIndex": 2,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.1}{0.4} = 0.25$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-13-11",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.5$ and $P(B) = 0.5$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.01$",
      "$0.25$",
      "$0.25$ (1)",
      "$0.75$"
    ],
    "correctIndex": 1,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.5)(1 - 0.5) = 0.25$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-12-05",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 4x + 3y$ attains its optimal maximum value at two adjacent corner points $(4, 5)$ and $(7, 1)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$35$",
      "$34$",
      "$31$",
      "$28$"
    ],
    "correctIndex": 2,
    "explanation": "Evaluating $Z$ at $(4, 5)$ gives $4(4) + 3(5) = 31$ (identical at $(7, 1)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-4-07",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $4$ with $|A| = -4$, then the determinant $|2A|$ is equal to:",
    "options": [
      "$-64$",
      "$-8$",
      "$-16$",
      "$64$"
    ],
    "correctIndex": 0,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (2)^{4}(-4) = -64$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-6-07",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 6\\sin x + 8\\cos x + 7$ for real $x$?",
    "options": [
      "$21$",
      "$15$",
      "$3$",
      "$17$"
    ],
    "correctIndex": 3,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = 10$, so $f_{\\max} = 10 + 7$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-12-06",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 3x + 3y$ attains its minimum value $M = 18$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Passes through the origin $(0,0)$",
      "Has no common points with the feasible region",
      "Intersects the feasible region at two corner points",
      "Is strictly parallel to the x-axis"
    ],
    "correctIndex": 1,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $3x + 3y < 18$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261226-MATH-6-08",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 2\\text{ cm/s}$. At the instant $r = 5\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$20\\pi\\text{ cm}^2/\\text{s}$",
      "$40\\pi\\text{ cm}^2/\\text{s}$",
      "$50\\pi\\text{ cm}^2/\\text{s}$",
      "$10\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 0,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(5)(2) = 20\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  }
];
