import { Question } from '../../types/exam';

export const DROP_20261224_MATH: Question[] = [
  {
    "id": "D20261224-MATH-12-01",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 4x + 3y$ attains its minimum value $M = 18$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Passes through the origin $(0,0)$",
      "Has no common points with the feasible region",
      "Is strictly parallel to the x-axis",
      "Intersects the feasible region at two corner points"
    ],
    "correctIndex": 1,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $4x + 3y < 18$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-13-01",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "For two events $A$ and $B$, $P(A) = 0.5$, $P(B) = 0.3$, and $P(A \\cap B) = 0.2$. Compute the conditional probability $P(A|B)$:",
    "options": [
      "$0.67$",
      "$0.4$",
      "$0.2$",
      "$0.15$"
    ],
    "correctIndex": 0,
    "explanation": "$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.2}{0.3} = 0.67$.",
    "difficulty": "Easy",
    "topic": "Conditional Probability",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-13-02",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $4$ red and $4$ black balls while Bag II contains $5$ red and $2$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{4}{9}$",
      "$\\frac{5}{9}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$"
    ],
    "correctIndex": 0,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($8$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.5}{0.5 + 0.714} = \\frac{4}{9}$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-4-01",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a non-singular $3 \\times 3$ square matrix with $|A| = 4$, then the value of $|3\\,\\text{adj}(A)|$ is:",
    "options": [
      "$16$",
      "$108$",
      "$48$",
      "$432$"
    ],
    "correctIndex": 3,
    "explanation": "For order $n = 3$, $|3\\,\\text{adj}(A)| = 3^3 |\\text{adj}(A)| = 27 |A|^{3-1} = 27 (4)^2 = 432$.",
    "difficulty": "Moderate",
    "topic": "Adjoint & Inverse Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-5-01",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} + 4, & x \\neq 3 \\\\ k, & x = 3 \\end{cases}$ is continuous at $x = 3$, then $k$ equals:",
    "options": [
      "$7$",
      "$4$",
      "$10$",
      "$6$"
    ],
    "correctIndex": 2,
    "explanation": "$\\lim_{x \\to 3} \\left((x + 3) + 4\\right) = 2(3) + 4 = 10 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-6-01",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 4\\text{ cm/s}$. At the instant $r = 5\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$40\\pi\\text{ cm}^2/\\text{s}$",
      "$80\\pi\\text{ cm}^2/\\text{s}$",
      "$20\\pi\\text{ cm}^2/\\text{s}$",
      "$100\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 0,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(5)(4) = 40\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-7-01",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-2}^{2} (3x^5 + 3x^2 + 3\\sin x)\\,dx$ is:",
    "options": [
      "$0$",
      "$22$",
      "$8$",
      "$16$"
    ],
    "correctIndex": 3,
    "explanation": "The odd terms $3x^5$ and $3\\sin x$ integrate to $0$ over $[-2,2]$, leaving $2\\int_0^{2} 3x^2\\,dx = 16$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-MATH-8-01",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ is:",
    "options": [
      "$12\\pi\\text{ sq. units}$",
      "$7\\pi\\text{ sq. units}$",
      "$24\\pi\\text{ sq. units}$",
      "$6\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 0,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(4)(3) = 12\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-10-01",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "What is the scalar projection of vector $\\vec{a} = 4\\hat{i} - 1\\hat{j} + 1\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?",
    "options": [
      "$\\frac{7}{3}$",
      "$\\frac{4}{3}$",
      "$4$",
      "$-\\frac{4}{3}$"
    ],
    "correctIndex": 1,
    "explanation": "Since $|\\vec{b}| = \\sqrt{1^2 + 2^2 + 2^2} = 3$, projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{4}{3} = \\frac{4}{3}$.",
    "difficulty": "Easy",
    "topic": "Projection & Unit Vectors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-12-02",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 4x + 3y$ attains its optimal maximum value at two adjacent corner points $(2, 6)$ and $(5, 2)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$26$",
      "$23$",
      "$30$",
      "$29$"
    ],
    "correctIndex": 0,
    "explanation": "Evaluating $Z$ at $(2, 6)$ gives $4(2) + 3(6) = 26$ (identical at $(5, 2)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-1-01",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "Let set $A$ contain $n(A) = 2$ distinct elements. How many **symmetric** relations can be defined on $A$?",
    "options": [
      "$3$",
      "$2^{4}$",
      "$2^{2}$",
      "$2^{3}$"
    ],
    "correctIndex": 3,
    "explanation": "Choosing diagonal pairs ($n$) and upper-triangular pairs ($n(n-1)/2$) gives $\\frac{n(n+1)}{2} = 3$ independent binary choices, so $2^{3}$ symmetric relations.",
    "difficulty": "Moderate",
    "topic": "Types of Relations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-6-02",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "Find the open intervals in which $f(x) = x^3 - 12x^2 + 36x + 5$ is strictly increasing:",
    "options": [
      "$(-\\infty, 6)$",
      "$(2, \\infty)$",
      "$(-\\infty, 2) \\cup (6, \\infty)$",
      "$(2, 6)$"
    ],
    "correctIndex": 2,
    "explanation": "$f'(x) = 3x^2 - 24x + 36 = 3(x - 2)(x - 6) > 0$ for $x \\in (-\\infty, 2) \\cup (6, \\infty)$.",
    "difficulty": "Moderate",
    "topic": "Increasing & Decreasing Functions",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-6-03",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 5\\sin x + 8\\cos x + 2$ for real $x$?",
    "options": [
      "$10$",
      "$15$",
      "$\\sqrt{89} - 2$",
      "$\\sqrt{89} + 2$"
    ],
    "correctIndex": 3,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{89}$, so $f_{\\max} = \\sqrt{89} + 2$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-7-02",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "Evaluate the definite integral $I = \\int_0^{\\pi/2} \\frac{\\sin^{3} x}{\\sin^{3} x + \\cos^{3} x}\\,dx$:",
    "options": [
      "$\\pi$",
      "$0$",
      "$\\frac{\\pi}{2}$",
      "$\\frac{\\pi}{4}$"
    ],
    "correctIndex": 3,
    "explanation": "Applying $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$ gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$ (independent of the exponent 3).",
    "difficulty": "Easy",
    "topic": "Definite Integral Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-12-03",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 4x + 2y$ attains its minimum value $M = 18$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Has no common points with the feasible region",
      "Passes through the origin $(0,0)$",
      "Is strictly parallel to the x-axis",
      "Intersects the feasible region at two corner points"
    ],
    "correctIndex": 0,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $4x + 2y < 18$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-13-03",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Bag I contains $3$ red and $5$ black balls while Bag II contains $6$ red and $3$ black balls. One bag is picked at random and a ball drawn from it turns out to be red. Find the probability that it came from Bag I:",
    "options": [
      "$\\frac{2}{3}$",
      "$\\frac{5}{8}$",
      "$\\frac{1}{3}$",
      "$\\frac{3}{8}$"
    ],
    "correctIndex": 2,
    "explanation": "By Bayes' theorem with equal bag priors ($\\frac{1}{2}$) and equal bag totals ($8$), $P(\\text{Bag I}|\\text{Red}) = \\frac{0.375}{0.375 + 0.667} = \\frac{1}{3}$.",
    "difficulty": "Moderate",
    "topic": "Bayes' Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-5-02",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "If $f(x) = \\begin{cases} \\frac{x^2 - 25}{x - 5} + 3, & x \\neq 5 \\\\ k, & x = 5 \\end{cases}$ is continuous at $x = 5$, then $k$ equals:",
    "options": [
      "$10$",
      "$3$",
      "$8$",
      "$13$"
    ],
    "correctIndex": 3,
    "explanation": "$\\lim_{x \\to 5} \\left((x + 5) + 3\\right) = 2(5) + 3 = 13 = k$.",
    "difficulty": "Easy",
    "topic": "Continuity at a Point",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-7-03",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-2}^{2} (3x^5 + 9x^2 + 3\\sin x)\\,dx$ is:",
    "options": [
      "$54$",
      "$24$",
      "$0$",
      "$48$"
    ],
    "correctIndex": 3,
    "explanation": "The odd terms $3x^5$ and $3\\sin x$ integrate to $0$ over $[-2,2]$, leaving $2\\int_0^{2} 9x^2\\,dx = 48$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-MATH-8-02",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{9} + \\frac{y^2}{49} = 1$ is:",
    "options": [
      "$21\\pi\\text{ sq. units}$",
      "$42\\pi\\text{ sq. units}$",
      "$\\frac{21}{2}\\pi\\text{ sq. units}$",
      "$10\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 0,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(3)(7) = 21\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-10-02",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "What is the scalar projection of vector $\\vec{a} = 3\\hat{i} + 2\\hat{j} - 2\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?",
    "options": [
      "$2$",
      "$-1$",
      "$3$",
      "$1$"
    ],
    "correctIndex": 3,
    "explanation": "Since $|\\vec{b}| = \\sqrt{1^2 + 2^2 + 2^2} = 3$, projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{3}{3} = 1$.",
    "difficulty": "Easy",
    "topic": "Projection & Unit Vectors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-12-04",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 2x + 3y$ attains its optimal maximum value at two adjacent corner points $(3, 4)$ and $(6, 2)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$15$",
      "$21$",
      "$18$",
      "$20$"
    ],
    "correctIndex": 2,
    "explanation": "Evaluating $Z$ at $(3, 4)$ gives $2(3) + 3(4) = 18$ (identical at $(6, 2)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-1-02",
    "subject": "mathematics",
    "chapterId": "math-1",
    "question": "Let set $A$ contain $n(A) = 4$ distinct elements. How many **reflexive** relations can be defined on $A$?",
    "options": [
      "$2^{4}$",
      "$2^{12}$",
      "$2^{16}$",
      "$2^{10}$"
    ],
    "correctIndex": 1,
    "explanation": "All $n$ diagonal pairs $(a,a)$ are mandatory; the remaining $n^2 - n = 12$ off-diagonal pairs are free, yielding $2^{12}$ reflexive relations.",
    "difficulty": "Moderate",
    "topic": "Types of Relations",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-3-01",
    "subject": "mathematics",
    "chapterId": "math-3",
    "question": "If the matrix $A = \\begin{bmatrix} x & 3 & 8 \\\\ y & 0 & -2 \\\\ -8 & 2 & 0 \\end{bmatrix}$ is **skew-symmetric**, find $x$ and $y$.",
    "options": [
      "$x = 8,\\ y = 3$",
      "$x = 0,\\ y = 3$",
      "$x = 3,\\ y = -3$",
      "$x = 0,\\ y = -3$"
    ],
    "correctIndex": 3,
    "explanation": "For a skew-symmetric matrix, all main diagonal elements vanish ($x = 0$) and $A^T = -A$ implies $y = -3$.",
    "difficulty": "Easy",
    "topic": "Symmetric & Skew-Symmetric Matrices",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-4-02",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $3$ with $|A| = 3$, then the determinant $|3A|$ is equal to:",
    "options": [
      "$9$",
      "$81$",
      "$-81$",
      "$27$"
    ],
    "correctIndex": 1,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (3)^{3}(3) = 81$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-5-03",
    "subject": "mathematics",
    "chapterId": "math-5",
    "question": "For the parametric curve $x = 2t^2$, $y = 5t^3$, find $\\frac{dy}{dx}$ at $t = 2$:",
    "options": [
      "$\\frac{15}{2}$",
      "$\\frac{2}{15}$",
      "$5$",
      "$\\frac{5}{2}$"
    ],
    "correctIndex": 0,
    "explanation": "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{15t^2}{4t} = \\frac{15t}{4}$. Substituting $t = 2$ gives $\\frac{15}{2}$.",
    "difficulty": "Easy",
    "topic": "Parametric Differentiation",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-6-04",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 6\\sin x + 15\\cos x + 2$ for real $x$?",
    "options": [
      "$23$",
      "$17$",
      "$\\sqrt{261} - 2$",
      "$\\sqrt{261} + 2$"
    ],
    "correctIndex": 3,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{261}$, so $f_{\\max} = \\sqrt{261} + 2$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-8-03",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using integration, find the area of the region bounded by the circle $x^2 + y^2 = 16$ strictly in the **first quadrant**:",
    "options": [
      "$8\\pi\\text{ sq. units}$",
      "$16\\pi\\text{ sq. units}$",
      "$2\\pi\\text{ sq. units}$",
      "$4\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "Total area of circle is $\\pi r^2 = 16\\pi$; the first-quadrant area is one-fourth of the circle: $4\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area Under Circle",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-MATH-12-05",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "Suppose a linear objective function $Z = 4x + 3y$ attains its minimum value $M = 30$ at a corner point of an **unbounded** feasible region. When is $M$ confirmed to be the true minimum of $Z$?",
    "options": [
      "Has no common points with the feasible region",
      "Passes through the origin $(0,0)$",
      "Intersects the feasible region at two corner points",
      "Is strictly parallel to the x-axis"
    ],
    "correctIndex": 0,
    "explanation": "For an unbounded feasible region, $M$ is the true minimum if and only if the open half-plane $4x + 3y < 30$ shares no point in common with the feasible region.",
    "difficulty": "Moderate",
    "topic": "Unbounded LPP Verification",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-6-05",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 3\\text{ cm/s}$. At the instant $r = 5\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$60\\pi\\text{ cm}^2/\\text{s}$",
      "$30\\pi\\text{ cm}^2/\\text{s}$",
      "$75\\pi\\text{ cm}^2/\\text{s}$",
      "$15\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 1,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(5)(3) = 30\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-7-04",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-2}^{2} (7x^5 + 9x^2 + 7\\sin x)\\,dx$ is:",
    "options": [
      "$62$",
      "$24$",
      "$48$",
      "$0$"
    ],
    "correctIndex": 2,
    "explanation": "The odd terms $7x^5$ and $7\\sin x$ integrate to $0$ over $[-2,2]$, leaving $2\\int_0^{2} 9x^2\\,dx = 48$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-MATH-8-04",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{16} + \\frac{y^2}{25} = 1$ is:",
    "options": [
      "$9\\pi\\text{ sq. units}$",
      "$40\\pi\\text{ sq. units}$",
      "$10\\pi\\text{ sq. units}$",
      "$20\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(4)(5) = 20\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-9-01",
    "subject": "mathematics",
    "chapterId": "math-9",
    "question": "Let $m$ and $n$ be the order and degree respectively of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{1/4} = \\frac{d^3y}{dx^3}$. Then $m + n$ equals:",
    "options": [
      "$7$",
      "$4$",
      "$12$",
      "$8$"
    ],
    "correctIndex": 0,
    "explanation": "Raising both sides to power $4$ clears fractional powers, giving order $m = 3$ and degree $n = 4$, so $m + n = 7$.",
    "difficulty": "Moderate",
    "topic": "Order & Degree",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-10-03",
    "subject": "mathematics",
    "chapterId": "math-10",
    "question": "What is the scalar projection of vector $\\vec{a} = 3\\hat{i} - 1\\hat{j} + 1\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?",
    "options": [
      "$3$",
      "$1$",
      "$-1$",
      "$2$"
    ],
    "correctIndex": 1,
    "explanation": "Since $|\\vec{b}| = \\sqrt{1^2 + 2^2 + 2^2} = 3$, projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{3}{3} = 1$.",
    "difficulty": "Easy",
    "topic": "Projection & Unit Vectors",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-12-06",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 2x + 3y$ attains its optimal maximum value at two adjacent corner points $(4, 4)$ and $(7, 2)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$20$",
      "$22$",
      "$17$",
      "$23$"
    ],
    "correctIndex": 0,
    "explanation": "Evaluating $Z$ at $(4, 4)$ gives $2(4) + 3(4) = 20$ (identical at $(7, 2)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-13-04",
    "subject": "mathematics",
    "chapterId": "math-13",
    "question": "Events $A$ and $B$ are independent with $P(A) = 0.5$ and $P(B) = 0.2$. What is the probability that neither $A$ nor $B$ occurs?",
    "options": [
      "$0.4$",
      "$0.9$",
      "$0.6$",
      "$0.1$"
    ],
    "correctIndex": 0,
    "explanation": "By independence, $P(A' \\cap B') = P(A')P(B') = (1 - 0.5)(1 - 0.2) = 0.4$.",
    "difficulty": "Easy",
    "topic": "Independent Events & Multiplication Theorem",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-4-03",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "Using determinants, find the area of the triangle whose vertices are $(0, 0)$, $(4, 0)$, and $(2, 4)$.",
    "options": [
      "$16\\text{ sq. units}$",
      "$8\\text{ sq. units}$",
      "$10\\text{ sq. units}$",
      "$7\\text{ sq. units}$"
    ],
    "correctIndex": 1,
    "explanation": "$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} 0 & 0 & 1 \\\\ 4 & 0 & 1 \\\\ 2 & 4 & 1 \\end{vmatrix}\\right| = \\frac{1}{2} |4 \\cdot 4| = 8\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Area of Triangle via Determinants",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-4-04",
    "subject": "mathematics",
    "chapterId": "math-4",
    "question": "If $A$ is a square matrix of order $3$ with $|A| = 2$, then the determinant $|2A|$ is equal to:",
    "options": [
      "$8$",
      "$-16$",
      "$16$",
      "$4$"
    ],
    "correctIndex": 2,
    "explanation": "For an $n \\times n$ matrix, $|kA| = k^n |A| = (2)^{3}(2) = 16$.",
    "difficulty": "Easy",
    "topic": "Determinant Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-6-06",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "What is the absolute maximum value of $f(x) = 6\\sin x + 15\\cos x + 7$ for real $x$?",
    "options": [
      "$22$",
      "$28$",
      "$\\sqrt{261} + 7$",
      "$\\sqrt{261} - 7$"
    ],
    "correctIndex": 2,
    "explanation": "The maximum of $a\\sin x + b\\cos x$ is $\\sqrt{a^2 + b^2} = \\sqrt{261}$, so $f_{\\max} = \\sqrt{261} + 7$.",
    "difficulty": "Easy",
    "topic": "Maxima & Minima",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-7-05",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "Evaluate the definite integral $I = \\int_0^{\\pi/2} \\frac{\\sin^{2027} x}{\\sin^{2027} x + \\cos^{2027} x}\\,dx$:",
    "options": [
      "$\\frac{\\pi}{2}$",
      "$0$",
      "$\\frac{\\pi}{4}$",
      "$\\pi$"
    ],
    "correctIndex": 2,
    "explanation": "Applying $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$ gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$ (independent of the exponent 2027).",
    "difficulty": "Easy",
    "topic": "Definite Integral Properties",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-8-05",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Find the area enclosed between the parabola $y^2 = 12x$ and its latus rectum $x = 3$:",
    "options": [
      "$48\\text{ sq. units}$",
      "$18\\text{ sq. units}$",
      "$12\\text{ sq. units}$",
      "$24\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "Area $= 2\\int_0^{3} \\sqrt{12x}\\,dx = \\frac{8}{3}a^2 = 24\\text{ sq. units}$.",
    "difficulty": "Moderate",
    "topic": "Area Bounded by Parabola",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-6-07",
    "subject": "mathematics",
    "chapterId": "math-6",
    "question": "The radius of a circular ripple increases uniformly at $\\frac{dr}{dt} = 3\\text{ cm/s}$. At the instant $r = 3\\text{ cm}$, the rate at which its area increases is:",
    "options": [
      "$27\\pi\\text{ cm}^2/\\text{s}$",
      "$18\\pi\\text{ cm}^2/\\text{s}$",
      "$36\\pi\\text{ cm}^2/\\text{s}$",
      "$9\\pi\\text{ cm}^2/\\text{s}$"
    ],
    "correctIndex": 1,
    "explanation": "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt} = 2\\pi(3)(3) = 18\\pi\\text{ cm}^2/\\text{s}$.",
    "difficulty": "Easy",
    "topic": "Rate of Change",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-7-06",
    "subject": "mathematics",
    "chapterId": "math-7",
    "question": "The value of the definite integral $\\int_{-3}^{3} (5x^5 + 3x^2 + 5\\sin x)\\,dx$ is:",
    "options": [
      "$27$",
      "$54$",
      "$0$",
      "$64$"
    ],
    "correctIndex": 1,
    "explanation": "The odd terms $5x^5$ and $5\\sin x$ integrate to $0$ over $[-3,3]$, leaving $2\\int_0^{3} 3x^2\\,dx = 54$.",
    "difficulty": "Moderate",
    "topic": "Properties of Definite Integrals",
    "source": "Self-Made GUJCET 2027 Expected"
  },
  {
    "id": "D20261224-MATH-8-06",
    "subject": "mathematics",
    "chapterId": "math-8",
    "question": "Using definite integration, the total area enclosed by the ellipse $\\frac{x^2}{36} + \\frac{y^2}{9} = 1$ is:",
    "options": [
      "$18\\pi\\text{ sq. units}$ (1)",
      "$9\\pi\\text{ sq. units}$",
      "$36\\pi\\text{ sq. units}$",
      "$18\\pi\\text{ sq. units}$"
    ],
    "correctIndex": 3,
    "explanation": "For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, enclosed area $= \\pi a b = \\pi(6)(3) = 18\\pi\\text{ sq. units}$.",
    "difficulty": "Easy",
    "topic": "Ellipse & Circle Area",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-9-02",
    "subject": "mathematics",
    "chapterId": "math-9",
    "question": "Let $m$ and $n$ be the order and degree respectively of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{2/2} = \\frac{d^3y}{dx^3}$. Then $m + n$ equals:",
    "options": [
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "correctIndex": 2,
    "explanation": "Raising both sides to power $2$ clears fractional powers, giving order $m = 3$ and degree $n = 2$, so $m + n = 5$.",
    "difficulty": "Moderate",
    "topic": "Order & Degree",
    "source": "GUJCET PYQ Pattern"
  },
  {
    "id": "D20261224-MATH-12-07",
    "subject": "mathematics",
    "chapterId": "math-12",
    "question": "If the objective function $Z = 2x + 4y$ attains its optimal maximum value at two adjacent corner points $(3, 4)$ and $(7, 2)$ of a bounded feasible region, that maximum value is:",
    "options": [
      "$26$",
      "$22$",
      "$24$",
      "$18$"
    ],
    "correctIndex": 1,
    "explanation": "Evaluating $Z$ at $(3, 4)$ gives $2(3) + 4(4) = 22$ (identical at $(7, 2)$).",
    "difficulty": "Moderate",
    "topic": "Feasible Region & Corner Points",
    "source": "GUJCET PYQ Pattern"
  }
];
