import { Question } from '../../types/exam';

export const DROP_20261225_MATH: Question[] = [
  {
    "id": "D20261225-MATH-13-01",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $4$ red and $4$ black balls while Bag II contains $6$ red and $2$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{2}{3}$",
      "$\\frac{2}{5}$",
      "$\\frac{3}{5}$",
      "$\\frac{1}{2}$"
    ],
    "correctIndex": 1,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($8$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.5}{0.5 + 0.75} = \\frac{2}{5}$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-4-01",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a non-singular $3 \\times 3$ square matrix with $|A| = 5$, then the value of $|2\\,\\text{adj}(A)|$ is:",
    "options": [
      "$50$",
      "$40$",
      "$25$",
      "$200$"
    ],
    "correctIndex": 3,
    "explanation": "For order $n = 3$, $|2\\,\\text{adj}(A)| = 2^3 |\\text{adj}(A)| = 8 |A|^{3-1} = 8 (5)^2 = 200$.",
    "difficulty": "Moderate",
    "topic": "Adjoint & Inverse Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-5-01",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 16}{x - 4} + 3, & x \\neq 4 \\\\ k, & x = 4 \\end{cases}$ is continuous at $x = 4$, then $k$ equals:",
    "options": [
      "$3$",
      "$7$",
      "$11$",
      "$8$"
    ],
    "correctIndex": 2,
    "explanation": "$\\lim_{x \\to 4} \\left((x + 4) + 3\\right) = 2(4) + 3 = 11 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-7-01",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-1}^{1} (3x^5 + 3x^2 + 3\\sin x)\\,dx$ is:",
    "options": [
      "$0$",
      "$2$",
      "$8$",
      "$1$"
    ],
    "correctIndex": 1,
    "explanation": "The odd terms $3x^5$ and $3\\sin x$ integrate to $0$ over $[-1,1]$, leaving $2\\int_0^{1} 3x^2\\,dx = 2$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261225-MATH-12-01",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 2x + 4y$ attains its optimal maximum value at two adjacent corner points $(2, 4)$ and $(6, 2)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$20$",
      "$22$",
      "$24$",
      "$16$"
    ],
    "correctIndex": 0,
    "explanation": "Evaluating $Z$ at $(2, 4)$ gives $2(2) + 4(4) = 20$ (identical at $(6, 2)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-13-02",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.5$ and $P(B) = 0.6$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.3$",
      "$0.7$",
      "$0.8$",
      "$0.2$"
    ],
    "correctIndex": 3,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.5)(1 - 0.6) = 0.2$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-3-01",
    "subject": "mathematics",
    "chapterId": "math-3",
    "question": "If the matrix $A = \\begin{bmatrix} x & 7 & 8 \\\\ y & 0 & -2 \\\\ -8 & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.",
    "options": [
      "$x = 7,\\ y = -7$",
      "$x = 0,\\ y = -7$",
      "$x = 0,\\ y = 7$",
      "$x = 8,\\ y = 7$"
    ],
    "correctIndex": 1,
    "explanation": "For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -7$.",
    "difficulty": "Easy",
    "topic": "Symmetric & Skew-Symmetric Matrices",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-4-02",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "Using determinants, find the area of the triangle whose vertices are $(0, 0)$, $(3, 0)$, and $(2, 8)$.",
    "options": [
      "$14\\text{ sq. units}$",
      "$12\\text{ sq. units}$",
      "$24\\text{ sq. units}$",
      "$11\\text{ sq. units}$"
    ],
    "correctIndex": 1,
    "explanation": "$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} 0 & 0 & 1 \\\\ 3 & 0 & 1 \\\\ 2 & 8 & 1 \\end{vmatrix}\\right| = \\frac{1}{2} |3 \\cdot 8| = 12\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area of Triangle via Determinants",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-6-01",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 5\\sin x + 15\\cos x + 2$ for real $x$?",
    "options": [
      "$22$",
      "$\\sqrt{250} + 2$",
      "$17$",
      "$\\sqrt{250} - 2$"
    ],
    "correctIndex": 1,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{250}$, so $f_{\\max} = \\sqrt{250} + 2$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-12-02",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 5x + 7y$ attains its minimum value $M = 24$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Passes through the origin $(0,0)$",
      "Is strictly parallel to the x-axis",
      "Has no common points with the feasible region",
      "Intersects the feasible region at two corner points"
    ],
    "correctIndex": 2,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $5x + 7y < 24$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-13-03",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $4$ red and $4$ black balls while Bag II contains $5$ red and $3$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{5}{9}$",
      "$\\frac{4}{7}$",
      "$\\frac{1}{2}$",
      "$\\frac{4}{9}$"
    ],
    "correctIndex": 3,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($8$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.5}{0.5 + 0.625} = \\frac{4}{9}$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-6-02",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 4\\text{ cm/s}$. At the instant $r = 4\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$64\\pi\\text{ cm}^2/\\text{s}$",
      "$32\\pi\\text{ cm}^2/\\text{s}$",
      "$16\\pi\\text{ cm}^2/\\text{s}$",
      "$8\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 1,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(4)(4) = 32\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-7-02",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-2}^{2} (7x^5 + 3x^2 + 7\\sin x)\\,dx$ is:",
    "options": [
      "$16$",
      "$0$",
      "$8$",
      "$30$"
    ],
    "correctIndex": 0,
    "explanation": "The odd terms $7x^5$ and $7\\sin x$ integrate to $0$ over $[-2,2]$, leaving $2\\int_0^{2} 3x^2\\,dx = 16$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261225-MATH-9-01",
    "subject": "mathematics",
    "chapterId": "math-9",
    "question": "Let $m$ and $n$ be the order and degree respectively of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{1/3} = \\frac{d^3y}{dx^3}$. Then $m + n$ equals:",
    "options": [
      "$9$",
      "$4$",
      "$7$",
      "$6$"
    ],
    "correctIndex": 3,
    "explanation": "Raising both sides to power $3$ clears fractional powers, giving order $m = 3$ and degree $n = 3$, so $m + n = 6$.",
    "difficulty": "Moderate",
    "topic": "Order & Degree",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-4-03",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $3$ with $|A| = 5$, then the determinant $|2A|$ is equal to:",
    "options": [
      "$10$",
      "$20$",
      "$40$",
      "$-40$"
    ],
    "correctIndex": 2,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (2)^{3}(5) = 40$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-6-03",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 6\\sin x + 15\\cos x + 5$ for real $x$?",
    "options": [
      "$20$",
      "$26$",
      "$\\sqrt{261} - 5$",
      "$\\sqrt{261} + 5$"
    ],
    "correctIndex": 3,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{261}$, so $f_{\\max} = \\sqrt{261} + 5$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-10-01",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "If vectors $\\vec{a} = 2\\hat{i} - \\hat{j} + \\hat{k}$ and $\\vec{b} = 1\\hat{i} - 3\\hat{j} - \\lambda\\hat{k}$ are mutually perpendicular, find $\\lambda$:",
    "options": [
      "$5$",
      "$-1$",
      "$-5$",
      "$4$"
    ],
    "correctIndex": 0,
    "explanation": "Perpendicular vectors satisfy $\\vec{a}\\cdot\\vec{b} = 0 \\implies 2(1) + (-1)(-3) + 1(-\\lambda) = 0 \\implies \\lambda = 5$.",
    "difficulty": "Easy",
    "topic": "Dot Product & Orthogonality",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-12-03",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 4x + 7y$ attains its minimum value $M = 30$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Is strictly parallel to the x-axis",
      "Passes through the origin $(0,0)$",
      "Intersects the feasible region at two corner points",
      "Has no common points with the feasible region"
    ],
    "correctIndex": 3,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $4x + 7y < 30$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-13-04",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.6$, $P(B) = 0.3$, and $P(A \\cap B) = 0.2$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.2$",
      "$0.33$",
      "$0.67$",
      "$0.18$"
    ],
    "correctIndex": 2,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.2}{0.3} = 0.67$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-13-05",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $4$ red and $5$ black balls while Bag II contains $5$ red and $2$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{4}{9}$",
      "$\\frac{5}{7}$",
      "$\\frac{5}{9}$",
      "$\\frac{9}{16}$"
    ],
    "correctIndex": 0,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($9$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.444}{0.444 + 0.714} = \\frac{4}{9}$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-5-02",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 25}{x - 5} + 2, & x \\neq 5 \\\\ k, & x = 5 \\end{cases}$ is continuous at $x = 5$, then $k$ equals:",
    "options": [
      "$12$",
      "$2$",
      "$7$",
      "$10$"
    ],
    "correctIndex": 0,
    "explanation": "$\\lim_{x \\to 5} \\left((x + 5) + 2\\right) = 2(5) + 2 = 12 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-8-01",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$ is:",
    "options": [
      "$6\\pi\\text{ sq. units}$",
      "$12\\pi\\text{ sq. units}$",
      "$5\\pi\\text{ sq. units}$",
      "$3\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 0,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(3)(2) = 6\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-12-04",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 5x + 4y$ attains its optimal maximum value at two adjacent corner points $(3, 6)$ and $(7, 1)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$44$",
      "$39$",
      "$43$",
      "$35$"
    ],
    "correctIndex": 1,
    "explanation": "Evaluating $Z$ at $(3, 6)$ gives $5(3) + 4(6) = 39$ (identical at $(7, 1)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-3-02",
    "subject": "mathematics",
    "chapterId": "math-3",
    "question": "If the matrix $A = \\begin{bmatrix} x & 9 & -6 \\\\ y & 0 & -2 \\\\ 6 & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.",
    "options": [
      "$x = 0,\\ y = -9$",
      "$x = -6,\\ y = 9$",
      "$x = 0,\\ y = 9$",
      "$x = 9,\\ y = -9$"
    ],
    "correctIndex": 0,
    "explanation": "For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -9$.",
    "difficulty": "Easy",
    "topic": "Symmetric & Skew-Symmetric Matrices",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-4-04",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "Using determinants, find the area of the triangle whose vertices are $(0, 0)$, $(2, 0)$, and $(2, 6)$.",
    "options": [
      "$8\\text{ sq. units}$",
      "$12\\text{ sq. units}$",
      "$5\\text{ sq. units}$",
      "$6\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} 0 & 0 & 1 \\\\ 2 & 0 & 1 \\\\ 2 & 6 & 1 \\end{vmatrix}\\right| = \\frac{1}{2} |2 \\cdot 6| = 6\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area of Triangle via Determinants",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-13-06",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.5$, $P(B) = 0.4$, and $P(A \\cap B) = 0.2$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.5$",
      "$1.75$",
      "$0.4$",
      "$0.2$"
    ],
    "correctIndex": 0,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.2}{0.4} = 0.5$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-13-07",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $3$ red and $4$ black balls while Bag II contains $6$ red and $3$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{4}{7}$",
      "$\\frac{1}{3}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{7}$"
    ],
    "correctIndex": 1,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($7$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.429}{0.429 + 0.667} = \\frac{1}{3}$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-5-03",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 16}{x - 4} + 4, & x \\neq 4 \\\\ k, & x = 4 \\end{cases}$ is continuous at $x = 4$, then $k$ equals:",
    "options": [
      "$8$",
      "$12$",
      "$14$",
      "$4$"
    ],
    "correctIndex": 1,
    "explanation": "$\\lim_{x \\to 4} \\left((x + 4) + 4\\right) = 2(4) + 4 = 12 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-13-08",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.4$ and $P(B) = 0.5$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.8$",
      "$0.2$",
      "$0.7$",
      "$0.3$"
    ],
    "correctIndex": 3,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.4)(1 - 0.5) = 0.3$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-1-01",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "Let set $A$ contain $n(A) = 4$ distinct elements. How many **symmetric** relations can be defined on $A$?",
    "options": [
      "$2^{10}$",
      "$2^{4}$",
      "$2^{12}$",
      "$2^{16}$"
    ],
    "correctIndex": 0,
    "explanation": "Choosing diagonal pairs ($n$) and upper-triangular pairs ($n(n-1)/2$) gives $\\frac{n(n+1)}{2} = 10$ independent binary choices, so $2^{10}$ symmetric relations.",
    "difficulty": "Moderate",
    "topic": "Types of Relations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-4-05",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $4$ with $|A| = 2$, then the determinant $|3A|$ is equal to:",
    "options": [
      "$18$",
      "$6$",
      "$-162$",
      "$162$"
    ],
    "correctIndex": 3,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (3)^{4}(2) = 162$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-13-09",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $3$ red and $4$ black balls while Bag II contains $6$ red and $2$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{3}{5}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{7}$",
      "$\\frac{1}{3}$"
    ],
    "correctIndex": 3,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($7$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.429}{0.429 + 0.75} = \\frac{1}{3}$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-5-04",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} + 1, & x \\neq 3 \\\\ k, & x = 3 \\end{cases}$ is continuous at $x = 3$, then $k$ equals:",
    "options": [
      "$4$",
      "$6$",
      "$7$",
      "$1$"
    ],
    "correctIndex": 2,
    "explanation": "$\\lim_{x \\to 3} \\left((x + 3) + 1\\right) = 2(3) + 1 = 7 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-7-03",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-1}^{1} (5x^5 + 9x^2 + 5\\sin x)\\,dx$ is:",
    "options": [
      "$0$",
      "$6$",
      "$16$",
      "$3$"
    ],
    "correctIndex": 1,
    "explanation": "The odd terms $5x^5$ and $5\\sin x$ integrate to $0$ over $[-1,1]$, leaving $2\\int_0^{1} 9x^2\\,dx = 6$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261225-MATH-8-02",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{9} + \\frac{y^2}{25} = 1$ is:",
    "options": [
      "$30\\pi\\text{ sq. units}$",
      "$\\frac{15}{2}\\pi\\text{ sq. units}$",
      "$8\\pi\\text{ sq. units}$",
      "$15\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(3)(5) = 15\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-10-02",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "What is the scalar projection of vector $\\vec{a} = 2\\hat{i} - 1\\hat{j} - 2\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?",
    "options": [
      "$\\frac{4}{3}$",
      "$-\\frac{4}{3}$",
      "$-\\frac{1}{3}$",
      "$-4$"
    ],
    "correctIndex": 1,
    "explanation": "Since $|\\vec{b}| = \\sqrt{1^2 + 2^2 + 2^2} = 3$, projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{-4}{3} = -\\frac{4}{3}$.",
    "difficulty": "Easy",
    "topic": "Projection & Unit Vectors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-12-05",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 2x + 4y$ attains its optimal maximum value at two adjacent corner points $(4, 4)$ and $(8, 2)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$28$",
      "$26$",
      "$24$",
      "$20$"
    ],
    "correctIndex": 2,
    "explanation": "Evaluating $Z$ at $(4, 4)$ gives $2(4) + 4(4) = 24$ (identical at $(8, 2)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-13-10",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.2$ and $P(B) = 0.2$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.96$",
      "$0.64$",
      "$0.36$",
      "$0.04$"
    ],
    "correctIndex": 1,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.2)(1 - 0.2) = 0.64$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-4-06",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $3$ with $|A| = -4$, then the determinant $|3A|$ is equal to:",
    "options": [
      "$-12$",
      "$-36$",
      "$108$",
      "$-108$"
    ],
    "correctIndex": 3,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (3)^{3}(-4) = -108$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-5-05",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "For the parametric curve $x = 2t^2$, $y = 3t^3$, find $\\frac{dy}{dx}$ at $t = 2$:",
    "options": [
      "$\\frac{9}{2}$",
      "$\\frac{3}{2}$",
      "$3$",
      "$\\frac{2}{9}$"
    ],
    "correctIndex": 0,
    "explanation": "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{9t^2}{4t} = \\frac{9t}{4}$. Substituting $t = 2$ gives $\\frac{9}{2}$.",
    "difficulty": "Easy",
    "topic": "Parametric Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-6-04",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 5\\sin x + 4\\cos x + 5$ for real $x$?",
    "options": [
      "$\\sqrt{41} - 5$",
      "$10$",
      "$\\sqrt{41} + 5$",
      "$14$"
    ],
    "correctIndex": 2,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{41}$, so $f_{\\max} = \\sqrt{41} + 5$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-12-06",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 5x + 7y$ attains its minimum value $M = 18$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Is strictly parallel to the x-axis",
      "Intersects the feasible region at two corner points",
      "Has no common points with the feasible region",
      "Passes through the origin $(0,0)$"
    ],
    "correctIndex": 2,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $5x + 7y < 18$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-4-07",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a non-singular $3 \\times 3$ square matrix with $|A| = 4$, then the value of $|2\\,\\text{adj}(A)|$ is:",
    "options": [
      "$128$",
      "$64$",
      "$32$",
      "$16$"
    ],
    "correctIndex": 0,
    "explanation": "For order $n = 3$, $|2\\,\\text{adj}(A)| = 2^3 |\\text{adj}(A)| = 8 |A|^{3-1} = 8 (4)^2 = 128$.",
    "difficulty": "Moderate",
    "topic": "Adjoint & Inverse Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-6-05",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 4\\text{ cm/s}$. At the instant $r = 7\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$196\\pi\\text{ cm}^2/\\text{s}$",
      "$56\\pi\\text{ cm}^2/\\text{s}$",
      "$112\\pi\\text{ cm}^2/\\text{s}$",
      "$28\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 1,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(7)(4) = 56\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261225-MATH-8-03",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{36} + \\frac{y^2}{49} = 1$ is:",
    "options": [
      "$84\\pi\\text{ sq. units}$",
      "$42\\pi\\text{ sq. units}$",
      "$13\\pi\\text{ sq. units}$",
      "$21\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 1,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(6)(7) = 42\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  }
];
