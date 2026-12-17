import { Question } from '../../types/exam';

export const DROP_20261217_MATH: Question[] = [
  // =====================================================
  // Chapter 1: Relations and Functions (math-1) — 4 Qs
  // =====================================================
  {
    id: "D20261217-MATH-01",
    subject: "mathematics",
    chapterId: "math-1",
    question: "If $f: \\mathbb{R} \\to \\mathbb{R}$ and $g: \\mathbb{R} \\to \\mathbb{R}$ are defined by $f(x) = |x|$ and $g(x) = [x]$ (where $[x]$ denotes the greatest integer $\\le x$), what is the value of $(g \\circ f)\\left(-\\frac{7}{3}\\right) - (f \\circ g)\\left(-\\frac{7}{3}\\right)$?",
    options: ["$1$", "$0$", "$-1$", "$5$"],
    correctIndex: 2,
    explanation: "We have $f\\left(-\\frac{7}{3}\\right) = \\frac{7}{3}$, so $(g \\circ f)\\left(-\\frac{7}{3}\\right) = \\left[\\frac{7}{3}\\right] = 2$. Conversely, $g\\left(-\\frac{7}{3}\\right) = \\left[-\\frac{7}{3}\\right] = -3$, so $(f \\circ g)\\left(-\\frac{7}{3}\\right) = |-3| = 3$, giving $2 - 3 = -1$.",
    difficulty: "Easy",
    topic: "Composition & Invertibility",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-02",
    subject: "mathematics",
    chapterId: "math-1",
    question: "How many equivalence relations can be defined on the set $A = \\{1, 2, 3, 4\\}$?",
    options: ["$15$", "$12$", "$16$", "$14$"],
    correctIndex: 0,
    explanation: "The number of equivalence relations on a 4-element set equals the Bell number $B_4$, i.e., the number of partitions of $A$: $1$ (all singletons) $+ 6$ (sizes $2,1,1$) $+ 3$ (sizes $2,2$) $+ 4$ (sizes $3,1$) $+ 1$ (size $4$) $= 15$.",
    difficulty: "Moderate",
    topic: "Equivalence Relations",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-03",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\mathbb{R} - \\left\\{\\frac{3}{2}\\right\\} \\to \\mathbb{R} - \\left\\{\\frac{1}{2}\\right\\}$ be a bijection defined by $f(x) = \\frac{x + 4}{2x - 3}$. Which expression represents $f^{-1}(x)$?",
    options: [
      "$\\frac{3x - 4}{2x + 1}$",
      "$\\frac{2x - 3}{x + 4}$",
      "$\\frac{3x + 4}{2x + 1}$",
      "$\\frac{3x + 4}{2x - 1}$"
    ],
    correctIndex: 3,
    explanation: "Setting $y = \\frac{x + 4}{2x - 3}$ gives $2xy - 3y = x + 4 \\implies x(2y - 1) = 3y + 4$, hence $f^{-1}(x) = \\frac{3x + 4}{2x - 1}$.",
    difficulty: "Moderate",
    topic: "Composition & Invertibility",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-04",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Consider the relation $R$ on the set of real numbers $\\mathbb{R}$ defined by $R = \\{(a, b) : a \\le b^2\\}$. Which statement correctly describes $R$?",
    options: [
      "Reflexive and transitive, but not symmetric",
      "Neither reflexive, nor symmetric, nor transitive",
      "Symmetric and transitive, but not reflexive",
      "Reflexive only"
    ],
    correctIndex: 1,
    explanation: "It is not reflexive since $\\frac{1}{2} > \\left(\\frac{1}{2}\\right)^2$; not symmetric since $(1, 2) \\in R$ while $(2, 1) \\notin R$; and not transitive since $(5, 3) \\in R$ and $(3, 2) \\in R$ while $5 > 2^2$.",
    difficulty: "Tricky",
    topic: "Types of Relations",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =====================================================
  // Chapter 2: Inverse Trigonometric Functions (math-2) — 3 Qs
  // =====================================================
  {
    id: "D20261217-MATH-05",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The principal value of $\\sin^{-1}\\left(\\sin \\frac{5\\pi}{6}\\right) + \\cos^{-1}\\left(\\cos \\frac{7\\pi}{6}\\right)$ is:",
    options: ["$\\pi$", "$2\\pi$", "$\\frac{\\pi}{3}$", "$\\frac{2\\pi}{3}$"],
    correctIndex: 0,
    explanation: "Since $\\sin\\frac{5\\pi}{6} = \\sin\\frac{\\pi}{6}$ with $\\frac{\\pi}{6} \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ and $\\cos\\frac{7\\pi}{6} = \\cos\\frac{5\\pi}{6}$ with $\\frac{5\\pi}{6} \\in [0, \\pi]$, the sum is $\\frac{\\pi}{6} + \\frac{5\\pi}{6} = \\pi$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-06",
    subject: "mathematics",
    chapterId: "math-2",
    question: "What is the exact numerical value of $\\sec^2(\\tan^{-1} 2) + \\csc^2(\\cot^{-1} 3)$?",
    options: ["$13$", "$10$", "$15$", "$14$"],
    correctIndex: 2,
    explanation: "Using $\\sec^2\\alpha = 1 + \\tan^2\\alpha$ and $\\csc^2\\beta = 1 + \\cot^2\\beta$, we get $(1 + 2^2) + (1 + 3^2) = 5 + 10 = 15$.",
    difficulty: "Tricky",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-07",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The domain of the real-valued function $f(x) = \\sin^{-1}(2x - 3)$ is:",
    options: ["$[-1, 1]$", "$[0, 2]$", "$[-2, 1]$", "$[1, 2]$"],
    correctIndex: 3,
    explanation: "For $\\sin^{-1}(2x - 3)$ to be defined, we require $-1 \\le 2x - 3 \\le 1$. Adding $3$ gives $2 \\le 2x \\le 4$, so $1 \\le x \\le 2$, i.e., $[1, 2]$.",
    difficulty: "Moderate",
    topic: "Domain & Range Identities",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =====================================================
  // Chapter 3: Matrices (math-3) — 4 Qs
  // =====================================================
  {
    id: "D20261217-MATH-08",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = [a_{ij}]$ is a skew-symmetric matrix of order $3 \\times 3$, then the trace $a_{11} + a_{22} + a_{33}$ equals:",
    options: ["$3$", "$0$", "$1$", "$-1$"],
    correctIndex: 1,
    explanation: "In a skew-symmetric matrix, $a_{ij} = -a_{ji}$. Setting $i = j$ gives $a_{ii} = -a_{ii} \\implies a_{ii} = 0$, so every diagonal entry is zero and the trace is $0$.",
    difficulty: "Easy",
    topic: "Symmetric & Skew-Symmetric",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-09",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ is an idempotent square matrix (meaning $A^2 = A$), then the matrix expression $(I + A)^3 - 7A$ simplifies to:",
    options: ["$I$", "$A$", "$I - A$", "$O$"],
    correctIndex: 0,
    explanation: "Since $A^2 = A$ implies $A^3 = A$, expanding gives $(I + A)^3 = I + 3A + 3A^2 + A^3 = I + 7A$. Subtracting $7A$ leaves $I$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-10",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$, then $A^{10}$ is equal to:",
    options: [
      "$\\begin{bmatrix} 1 & 1024 \\\\ 0 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} 10 & 20 \\\\ 0 & 10 \\end{bmatrix}$",
      "$\\begin{bmatrix} 1 & 20 \\\\ 0 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} 1 & 10 \\\\ 0 & 1 \\end{bmatrix}$"
    ],
    correctIndex: 2,
    explanation: "Write $A = I + N$ where $N = \\begin{bmatrix} 0 & 2 \\\\ 0 & 0 \\end{bmatrix}$ satisfies $N^2 = O$. By binomial expansion, $A^{10} = I + 10N = \\begin{bmatrix} 1 & 20 \\\\ 0 & 1 \\end{bmatrix}$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-11",
    subject: "mathematics",
    chapterId: "math-3",
    question: "Given that $M = \\frac{1}{3}\\begin{bmatrix} 1 & 2 & 2 \\\\ 2 & 1 & -2 \\\\ a & 2 & b \\end{bmatrix}$ satisfies $M^T M = I_3$, find the value of $a + b$.",
    options: ["$3$", "$-1$", "$1$", "$-3$"],
    correctIndex: 3,
    explanation: "Orthonormality of rows of $M$ requires $1(a) + 2(2) + 2(b) = 0$ and $2(a) + 1(2) - 2(b) = 0$. Solving $a + 2b = -4$ and $a - b = -1$ gives $a = -2, b = -1$, so $a + b = -3$.",
    difficulty: "Tricky",
    topic: "Invertible Matrices",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =====================================================
  // Chapter 4: Determinants (math-4) — 4 Qs
  // =====================================================
  {
    id: "D20261217-MATH-12",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a square matrix of order $3$ with $|A| = 2$, then the value of $|3\\operatorname{adj}(A)|$ is:",
    options: ["$12$", "$108$", "$54$", "$36$"],
    correctIndex: 1,
    explanation: "Using $|kB| = k^n |B|$ for $n = 3$ and $|\\operatorname{adj}(A)| = |A|^{n-1}$, we obtain $|3\\operatorname{adj}(A)| = 3^3 |\\operatorname{adj}(A)| = 27 \\cdot |A|^2 = 27 \\times 4 = 108$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-13",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a non-singular matrix of order $3$ such that $|\\operatorname{adj}(\\operatorname{adj} A)| = 81$, then the possible values of $|A|$ are:",
    options: ["$3$ only", "$9$ only", "$\\pm 3$", "$\\pm 9$"],
    correctIndex: 2,
    explanation: "For a matrix of order $n$, $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{(n-1)^2}$. With $n = 3$, this gives $|A|^4 = 81 \\implies |A| = \\pm 3$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-14",
    subject: "mathematics",
    chapterId: "math-4",
    question: "For any $3 \\times 3$ matrix $A = [a_{ij}]$ with cofactors $C_{ij}$, what is the value of $a_{11}C_{31} + a_{12}C_{32} + a_{13}C_{33} + a_{21}C_{21} + a_{22}C_{22} + a_{23}C_{23}$?",
    options: ["$|A|$", "$0$", "$2|A|$", "$-|A|$"],
    correctIndex: 0,
    explanation: "Multiplying elements of Row 1 by cofactors of Row 3 gives $a_{11}C_{31} + a_{12}C_{32} + a_{13}C_{33} = 0$, whereas expanding along Row 2 gives $a_{21}C_{21} + a_{22}C_{22} + a_{23}C_{23} = |A|$, so the total is $|A|$.",
    difficulty: "Easy",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-15",
    subject: "mathematics",
    chapterId: "math-4",
    question: "Suppose $A$ and $B$ are invertible $3 \\times 3$ matrices such that $|A| = 5$ and $|2B| = 24$. What is the determinant $|A^{-1}B|$?",
    options: ["$\\frac{24}{5}$", "$\\frac{15}{8}$", "$\\frac{5}{3}$", "$\\frac{3}{5}$"],
    correctIndex: 3,
    explanation: "Since $B$ is $3 \\times 3$, $|2B| = 2^3|B| = 8|B| = 24 \\implies |B| = 3$. Therefore, $|A^{-1}B| = |A|^{-1}|B| = \\frac{3}{5}$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =====================================================
  // Chapter 5: Continuity and Differentiability (math-5) — 5 Qs
  // =====================================================
  {
    id: "D20261217-MATH-16",
    subject: "mathematics",
    chapterId: "math-5",
    question: "How many points in $\\mathbb{R}$ fail to have a derivative for the function $f(x) = (x - 1)|x - 1| + |x - 3|$?",
    options: ["$0$", "$2$", "$1$", "$3$"],
    correctIndex: 2,
    explanation: "Near $x = 1$, $(x - 1)|x - 1| = \\pm(x - 1)^2$ has both one-sided derivatives equal to $0$, so $f$ is differentiable at $x = 1$. At $x = 3$, $|x - 3|$ creates a corner (LHD $\\neq$ RHD), leaving only $1$ non-differentiable point.",
    difficulty: "Easy",
    topic: "Differentiability",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-17",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x^y = y^x$, then $\\frac{dy}{dx}$ is equal to:",
    options: [
      "$\\frac{y(x\\ln y - y)}{x(y\\ln x - x)}$",
      "$\\frac{x(y\\ln x - x)}{y(x\\ln y - y)}$",
      "$\\frac{y(y - x\\ln y)}{x(y\\ln x - x)}$",
      "$\\frac{y\\ln x - x}{x\\ln y - y}$"
    ],
    correctIndex: 0,
    explanation: "Taking natural logs gives $y\\ln x = x\\ln y$. Differentiating w.r.t. $x$ yields $\\frac{y}{x} + \\ln x\\frac{dy}{dx} = \\ln y + \\frac{x}{y}\\frac{dy}{dx}$, which simplifies to $\\frac{dy}{dx} = \\frac{y(x\\ln y - y)}{x(y\\ln x - x)}$.",
    difficulty: "Moderate",
    topic: "Logarithmic & Implicit Differentiation",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-18",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x = a(\\theta - \\sin\\theta)$ and $y = a(1 - \\cos\\theta)$, then $\\frac{d^2y}{dx^2}$ at $\\theta = \\frac{\\pi}{2}$ is:",
    options: ["$\\frac{1}{a}$", "$-\\frac{1}{a}$", "$-\\frac{1}{4a}$", "$-1$"],
    correctIndex: 1,
    explanation: "Here $\\frac{dy}{dx} = \\frac{a\\sin\\theta}{a(1 - \\cos\\theta)} = \\cot\\left(\\frac{\\theta}{2}\\right)$. Differentiating w.r.t. $x$ gives $\\frac{d^2y}{dx^2} = -\\frac{1}{2}\\csc^2\\left(\\frac{\\theta}{2}\\right) \\cdot \\frac{1}{a(1 - \\cos\\theta)}$, which at $\\theta = \\frac{\\pi}{2}$ evaluates to $-\\frac{1}{2}(2)\\cdot\\frac{1}{a(1)} = -\\frac{1}{a}$.",
    difficulty: "Tricky",
    topic: "Parametric Derivatives",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-19",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = \\tan^{-1} x$ and $g(x) = \\sin x$, then the derivative of $f(g(x))$ at $x = \\frac{\\pi}{3}$ is:",
    options: ["$\\frac{4}{7}$", "$\\frac{1}{7}$", "$\\frac{\\sqrt{3}}{7}$", "$\\frac{2}{7}$"],
    correctIndex: 3,
    explanation: "By the chain rule, $(f \\circ g)'(x) = \\frac{\\cos x}{1 + \\sin^2 x}$. At $x = \\frac{\\pi}{3}$, this equals $\\frac{1/2}{1 + (\\sqrt{3}/2)^2} = \\frac{1/2}{7/4} = \\frac{2}{7}$.",
    difficulty: "Moderate",
    topic: "Chain Rule",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-20",
    subject: "mathematics",
    chapterId: "math-5",
    question: "For the function $f(x) = x(x - 2)^2$ on $[0, 2]$, the value of $c \\in (0, 2)$ satisfying Rolle's theorem is:",
    options: ["$\\frac{1}{3}$", "$1$", "$\\frac{2}{3}$", "$\\frac{4}{3}$"],
    correctIndex: 2,
    explanation: "Since $f(0) = f(2) = 0$, Rolle's theorem gives $f'(c) = 0$. Now $f'(x) = (x - 2)^2 + 2x(x - 2) = (x - 2)(3x - 2) = 0$, so the root in $(0, 2)$ is $c = \\frac{2}{3}$.",
    difficulty: "Moderate",
    topic: "Rolle's & Mean Value Theorem",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =====================================================
  // Chapter 6: Application of Derivatives (math-6) — 5 Qs
  // =====================================================
  {
    id: "D20261217-MATH-21",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The radius of a spherical balloon is increasing at the rate of $2\\text{ cm/s}$. At what rate is its surface area increasing when the radius is $7\\text{ cm}$?",
    options: [
      "$112\\pi\\text{ cm}^2/\\text{s}$",
      "$56\\pi\\text{ cm}^2/\\text{s}$",
      "$196\\pi\\text{ cm}^2/\\text{s}$",
      "$392\\pi\\text{ cm}^2/\\text{s}$"
    ],
    correctIndex: 0,
    explanation: "Surface area $S = 4\\pi r^2$, so $\\frac{dS}{dt} = 8\\pi r \\frac{dr}{dt}$. Substituting $r = 7$ and $\\frac{dr}{dt} = 2$ gives $8\\pi(7)(2) = 112\\pi\\text{ cm}^2/\\text{s}$.",
    difficulty: "Easy",
    topic: "Rate of Change",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-22",
    subject: "mathematics",
    chapterId: "math-6",
    question: "Water is leaking from a conical funnel of semi-vertical angle $45^\\circ$ at a uniform rate of $2\\text{ cm}^3/\\text{s}$. When the slant height of the water cone is $4\\text{ cm}$, the rate of decrease of the slant height is:",
    options: [
      "$\\frac{\\sqrt{2}}{2\\pi}\\text{ cm/s}$",
      "$\\frac{\\sqrt{2}}{4\\pi}\\text{ cm/s}$",
      "$\\frac{1}{4\\pi}\\text{ cm/s}$",
      "$\\frac{2\\sqrt{2}}{\\pi}\\text{ cm/s}$"
    ],
    correctIndex: 1,
    explanation: "With $r = h = \\frac{l}{\\sqrt{2}}$, volume $V = \\frac{1}{3}\\pi r^2 h = \\frac{\\pi l^3}{6\\sqrt{2}}$, so $\\left|\\frac{dV}{dt}\\right| = \\frac{\\pi l^2}{2\\sqrt{2}}\\left|\\frac{dl}{dt}\\right|$. Setting $\\left|\\frac{dV}{dt}\\right| = 2$ and $l = 4$ gives $\\left|\\frac{dl}{dt}\\right| = \\frac{2}{4\\sqrt{2}\\pi} = \\frac{\\sqrt{2}}{4\\pi}\\text{ cm/s}$.",
    difficulty: "Moderate",
    topic: "Rate of Change",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-23",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The radius $r$ and height $h$ of a right circular cylinder change with time while maintaining $h = 2r$. If the volume grows at $24\\pi\\text{ cm}^3/\\text{s}$ when $r = 2\\text{ cm}$, how fast is the radius increasing at that instant?",
    options: ["$4\\text{ cm/s}$", "$2\\text{ cm/s}$", "$0.5\\text{ cm/s}$", "$1\\text{ cm/s}$"],
    correctIndex: 3,
    explanation: "Here $V = \\pi r^2(2r) = 2\\pi r^3$, so $\\frac{dV}{dt} = 6\\pi r^2\\frac{dr}{dt}$. Plugging in $\\frac{dV}{dt} = 24\\pi$ and $r = 2$ yields $24\\pi = 24\\pi\\frac{dr}{dt} \\implies \\frac{dr}{dt} = 1\\text{ cm/s}$.",
    difficulty: "Easy",
    topic: "Rate of Change",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-24",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The least value of $a$ for which the function $f(x) = x^2 + ax + 1$ is strictly increasing on $[1, 2]$ is:",
    options: ["$-4$", "$0$", "$-2$", "$2$"],
    correctIndex: 2,
    explanation: "We have $f'(x) = 2x + a$. For $f$ to be strictly increasing on $[1, 2]$, $f'(x) \\ge 0$ throughout $[1, 2]$ (with equality at most at $x = 1$), which requires $2(1) + a \\ge 0 \\implies a \\ge -2$.",
    difficulty: "Tricky",
    topic: "Increasing & Decreasing Functions",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-25",
    subject: "mathematics",
    chapterId: "math-6",
    question: "Two positive numbers $x$ and $y$ satisfy $x + y = 12$. What is the maximum value of $x^2 y$?",
    options: ["$216$", "$256$", "$128$", "$432$"],
    correctIndex: 1,
    explanation: "Let $P(x) = x^2(12 - x) = 12x^2 - x^3$ for $x \\in (0, 12)$. Setting $P'(x) = 24x - 3x^2 = 0$ gives $x = 8$ (with $P''(8) = -24 < 0$), so $y = 4$ and $P_{\\max} = 8^2 \\cdot 4 = 256$.",
    difficulty: "Moderate",
    topic: "Maxima & Minima",
    source: "GUJCET PYQ Pattern"
  },

  // =====================================================
  // Chapter 7: Integrals (math-7) — 5 Qs
  // =====================================================
  {
    id: "D20261217-MATH-26",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\int \\sec^2 x \\csc^2 x \\, dx$ is equal to:",
    options: [
      "$\\tan x + \\cot x + C$",
      "$\\cot x - \\tan x + C$",
      "$\\sec x \\csc x + C$",
      "$\\tan x - \\cot x + C$"
    ],
    correctIndex: 3,
    explanation: "Rewrite the integrand as $\\frac{\\sin^2 x + \\cos^2 x}{\\sin^2 x \\cos^2 x} = \\sec^2 x + \\csc^2 x$. Integrating term-by-term gives $\\tan x - \\cot x + C$.",
    difficulty: "Easy",
    topic: "Trigonometric Integrals",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-27",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\int e^x \\left(\\frac{1 + \\sin x}{1 + \\cos x}\\right) dx$ is equal to:",
    options: [
      "$e^x \\tan\\left(\\frac{x}{2}\\right) + C$",
      "$e^x \\cot\\left(\\frac{x}{2}\\right) + C$",
      "$\\frac{1}{2} e^x \\sec^2\\left(\\frac{x}{2}\\right) + C$",
      "$e^x \\sin x + C$"
    ],
    correctIndex: 0,
    explanation: "Using half-angle identities, $\\frac{1 + \\sin x}{1 + \\cos x} = \\tan\\left(\\frac{x}{2}\\right) + \\frac{1}{2}\\sec^2\\left(\\frac{x}{2}\\right) = f(x) + f'(x)$ for $f(x) = \\tan\\left(\\frac{x}{2}\\right)$, so the integral is $e^x \\tan\\left(\\frac{x}{2}\\right) + C$.",
    difficulty: "Moderate",
    topic: "Integration by Parts",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-28",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_0^{\\pi/2} \\frac{\\sin^{2027} x}{\\sin^{2027} x + \\cos^{2027} x} \\, dx$ is:",
    options: ["$\\frac{\\pi}{2}$", "$\\frac{\\pi}{4}$", "$\\pi$", "$0$"],
    correctIndex: 1,
    explanation: "Applying King's property $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$ flips $\\sin$ and $\\cos$. Adding the two integrals gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}$, hence $I = \\frac{\\pi}{4}$.",
    difficulty: "Easy",
    topic: "Properties of Definite Integrals",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-29",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_{-\\pi/2}^{\\pi/2} \\left(x^3 + x\\cos x + \\sin^5 x + 2\\right) dx$ is:",
    options: ["$0$", "$\\pi$", "$2\\pi$", "$\\frac{\\pi}{2}$"],
    correctIndex: 2,
    explanation: "On $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, $x^3$, $x\\cos x$, and $\\sin^5 x$ are all continuous odd functions, so their definite integrals are $0$. Only the constant term contributes: $\\int_{-\\pi/2}^{\\pi/2} 2\\,dx = 2\\pi$.",
    difficulty: "Tricky",
    topic: "Properties of Definite Integrals",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-30",
    subject: "mathematics",
    chapterId: "math-7",
    question: "$\\int \\frac{dx}{x(x^5 + 1)}$ equals:",
    options: [
      "$\\ln\\left|\\frac{x^5}{x^5 + 1}\\right| + C$",
      "$\\frac{1}{5}\\ln\\left|\\frac{x^5 + 1}{x^5}\\right| + C$",
      "$\\frac{1}{4}\\ln\\left|\\frac{x^4}{x^4 + 1}\\right| + C$",
      "$\\frac{1}{5}\\ln\\left|\\frac{x^5}{x^5 + 1}\\right| + C$"
    ],
    correctIndex: 3,
    explanation: "Multiply numerator and denominator by $x^4$ and substitute $t = x^5$ ($dt = 5x^4\\,dx$). Then $\\frac{1}{5}\\int \\frac{dt}{t(t+1)} = \\frac{1}{5}\\int \\left(\\frac{1}{t} - \\frac{1}{t+1}\\right)dt = \\frac{1}{5}\\ln\\left|\\frac{x^5}{x^5 + 1}\\right| + C$.",
    difficulty: "Moderate",
    topic: "Substitution & Partial Fractions",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =====================================================
  // Chapter 8: Application of Integrals (math-8) — 5 Qs
  // =====================================================
  {
    id: "D20261217-MATH-31",
    subject: "mathematics",
    chapterId: "math-8",
    question: "Determine the exact area enclosed between the curves $y = \\cos x$ and $y = \\sin x$ from $x = 0$ to $x = \\frac{\\pi}{4}$.",
    options: ["$\\sqrt{2} - 1$", "$\\sqrt{2} + 1$", "$1 - \\frac{1}{\\sqrt{2}}$", "$2\\sqrt{2} - 1$"],
    correctIndex: 0,
    explanation: "On $[0, \\frac{\\pi}{4}]$, $\\cos x \\ge \\sin x$, so the area is $\\int_0^{\\pi/4} (\\cos x - \\sin x)\\,dx = [\\sin x + \\cos x]_0^{\\pi/4} = \\sqrt{2} - 1$.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-32",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ in the first quadrant is:",
    options: ["$12\\pi$", "$6\\pi$", "$3\\pi$", "$4\\pi$"],
    correctIndex: 2,
    explanation: "Here $a = 4$ and $b = 3$, so the total area of the ellipse is $\\pi ab = 12\\pi$. By symmetry, the first-quadrant area is $\\frac{1}{4}(12\\pi) = 3\\pi$.",
    difficulty: "Easy",
    topic: "Ellipse & Circle Area",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-33",
    subject: "mathematics",
    chapterId: "math-8",
    question: "Find the area of the smaller part cut off from the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ by the straight line $\\frac{x}{4} + \\frac{y}{3} = 1$.",
    options: ["$3\\pi + 6$", "$3\\pi - 6$", "$6\\pi - 12$", "$\\frac{3\\pi}{2} - 3$"],
    correctIndex: 1,
    explanation: "In Quadrant I, the ellipse encloses area $\\frac{1}{4}\\pi(4)(3) = 3\\pi$, while the chord $\\frac{x}{4} + \\frac{y}{3} = 1$ forms a right triangle of area $\\frac{1}{2}(4)(3) = 6$, leaving $3\\pi - 6$.",
    difficulty: "Moderate",
    topic: "Ellipse & Circle Area",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-34",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the two parabolas $y^2 = 4x$ and $x^2 = 4y$ is:",
    options: ["$\\frac{8}{3}$", "$\\frac{32}{3}$", "$\\frac{4}{3}$", "$\\frac{16}{3}$"],
    correctIndex: 3,
    explanation: "The parabolas intersect at $(0, 0)$ and $(4, 4)$. Computing $\\int_0^4 \\left(2\\sqrt{x} - \\frac{x^2}{4}\\right)dx = \\left[\\frac{4}{3}x^{3/2} - \\frac{x^3}{12}\\right]_0^4 = \\frac{32}{3} - \\frac{16}{3} = \\frac{16}{3}$.",
    difficulty: "Moderate",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-35",
    subject: "mathematics",
    chapterId: "math-8",
    question: "Using definite integration, find the area of the plane region $S = \\{(x, y) : x^2 + y^2 \\le 4,\\; x + y \\ge 2\\}$.",
    options: ["$\\pi - 2$", "$\\pi + 2$", "$2\\pi - 4$", "$\\frac{\\pi}{2} - 1$"],
    correctIndex: 0,
    explanation: "The line $x + y = 2$ meets the circle $x^2 + y^2 = 4$ at $(2, 0)$ and $(0, 2)$. Subtracting the triangle area $\\frac{1}{2}(2)(2) = 2$ from the first-quadrant circular sector $\\frac{1}{4}\\pi(2)^2 = \\pi$ yields $\\pi - 2$.",
    difficulty: "Tricky",
    topic: "Area Under Simple Curves",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =====================================================
  // Chapter 9: Differential Equations (math-9) — 4 Qs
  // =====================================================
  {
    id: "D20261217-MATH-36",
    subject: "mathematics",
    chapterId: "math-9",
    question: "Which differential equation represents the one-parameter family of circles touching the $y$-axis at the origin?",
    options: [
      "$2xy\\frac{dy}{dx} = x^2 - y^2$",
      "$2xy\\frac{dy}{dx} = x^2 + y^2$",
      "$2xy\\frac{dy}{dx} = y^2 - x^2$",
      "$(x^2 - y^2)\\frac{dy}{dx} = 2xy$"
    ],
    correctIndex: 2,
    explanation: "A circle touching the $y$-axis at $(0,0)$ has equation $x^2 + y^2 = 2ax$. Differentiating gives $2x + 2y\\frac{dy}{dx} = 2a = \\frac{x^2 + y^2}{x}$, which simplifies to $2xy\\frac{dy}{dx} = y^2 - x^2$.",
    difficulty: "Tricky",
    topic: "Formation of Differential Equations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-37",
    subject: "mathematics",
    chapterId: "math-9",
    question: "Suppose $p$ and $q$ denote the order and degree respectively of the differential equation $\\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2} = \\left(a\\frac{d^2y}{dx^2}\\right)^{1/3}$ ($a \\neq 0$). What is the value of $p + q$?",
    options: ["$5$", "$4$", "$3$", "$6$"],
    correctIndex: 1,
    explanation: "Raising both sides to the $6$-th power removes all fractional exponents: $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^3 = a^2\\left(\\frac{d^2y}{dx^2}\\right)^2$. Here the order is $p = 2$ and the degree is $q = 2$, so $p + q = 4$.",
    difficulty: "Tricky",
    topic: "Order & Degree",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-38",
    subject: "mathematics",
    chapterId: "math-9",
    question: "If $y(x)$ satisfies the homogeneous equation $x\\frac{dy}{dx} - y = \\sqrt{x^2 + y^2}$ for $x > 0$ with $y(1) = 0$, what is $y(2)$?",
    options: ["$2$", "$\\frac{5}{2}$", "$1$", "$\\frac{3}{2}$"],
    correctIndex: 3,
    explanation: "Substituting $y = vx$ gives $\\frac{dv}{\\sqrt{1 + v^2}} = \\frac{dx}{x}$, so $v + \\sqrt{1 + v^2} = Cx$, i.e., $y + \\sqrt{x^2 + y^2} = Cx^2$. With $y(1) = 0$, $C = 1$; at $x = 2$, $y + \\sqrt{4 + y^2} = 4 \\implies y = \\frac{3}{2}$.",
    difficulty: "Moderate",
    topic: "Variable Separable & Homogeneous",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-39",
    subject: "mathematics",
    chapterId: "math-9",
    question: "If $x(y)$ is the particular solution of $(1 + y^2)\\,dx = (\\tan^{-1} y - x)\\,dy$ passing through $(0, 0)$, what is the value of $x$ when $y = 1$?",
    options: [
      "$\\frac{\\pi}{4} - 1 + e^{-\\pi/4}$",
      "$\\frac{\\pi}{4} + 1 - e^{-\\pi/4}$",
      "$\\frac{\\pi}{4} - 1 - e^{-\\pi/4}$",
      "$1 - \\frac{\\pi}{4} + e^{\\pi/4}$"
    ],
    correctIndex: 0,
    explanation: "Rewriting as $\\frac{dx}{dy} + \\frac{x}{1+y^2} = \\frac{\\tan^{-1} y}{1+y^2}$ gives integrating factor $e^{\\tan^{-1} y}$ and general solution $x = \\tan^{-1} y - 1 + C e^{-\\tan^{-1} y}$. Using $(0,0)$ gives $C = 1$, so at $y = 1$, $x = \\frac{\\pi}{4} - 1 + e^{-\\pi/4}$.",
    difficulty: "Moderate",
    topic: "Linear Differential Equations",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =====================================================
  // Chapter 10: Vector Algebra (math-10) — 3 Qs
  // =====================================================
  {
    id: "D20261217-MATH-40",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The diagonals of a parallelogram are represented by the vectors $\\vec{d}_1 = 3\\hat{i} + \\hat{j} - 2\\hat{k}$ and $\\vec{d}_2 = \\hat{i} - 3\\hat{j} + 4\\hat{k}$. What is the area of this parallelogram?",
    options: ["$10\\sqrt{3}$", "$10$", "$5\\sqrt{3}$", "$5\\sqrt{6}$"],
    correctIndex: 2,
    explanation: "We compute $\\vec{d}_1 \\times \\vec{d}_2 = -2\\hat{i} - 14\\hat{j} - 10\\hat{k}$ with magnitude $\\sqrt{4 + 196 + 100} = 10\\sqrt{3}$. Hence the area is $\\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2| = 5\\sqrt{3}$.",
    difficulty: "Moderate",
    topic: "Area of Triangle & Parallelogram",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-41",
    subject: "mathematics",
    chapterId: "math-10",
    question: "Three vectors $\\vec{a}, \\vec{b}, \\vec{c}$ satisfy $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$. If $|\\vec{a}| = 3$, $|\\vec{b}| = 4$, and $|\\vec{c}| = 5$, then the sum $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$ equals:",
    options: ["$25$", "$-25$", "$-50$", "$0$"],
    correctIndex: 1,
    explanation: "Squaring $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ gives $|\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0$. Substituting $9 + 16 + 25 = 50$ yields $-25$.",
    difficulty: "Easy",
    topic: "Dot & Cross Product",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-42",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a} = 2\\hat{i} + 2\\hat{j} + 3\\hat{k}$, $\\vec{b} = -\\hat{i} + 2\\hat{j} + \\hat{k}$, and $\\vec{c} = 3\\hat{i} + \\hat{j}$ are such that $\\vec{a} + \\lambda\\vec{b}$ is perpendicular to $\\vec{c}$, then $\\lambda$ equals:",
    options: ["$-8$", "$4$", "$-4$", "$8$"],
    correctIndex: 3,
    explanation: "Since $(\\vec{a} + \\lambda\\vec{b}) \\cdot \\vec{c} = 0$, we have $\\vec{a}\\cdot\\vec{c} + \\lambda(\\vec{b}\\cdot\\vec{c}) = (6 + 2) + \\lambda(-3 + 2) = 8 - \\lambda = 0$, which gives $\\lambda = 8$.",
    difficulty: "Easy",
    topic: "Dot & Cross Product",
    source: "GUJCET PYQ Pattern"
  },

  // =====================================================
  // Chapter 11: Three Dimensional Geometry (math-11) — 3 Qs
  // =====================================================
  {
    id: "D20261217-MATH-43",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The points $A(2, 3, -4)$, $B(1, -2, 3)$, and $C(3, \\lambda, -11)$ are collinear. What is the value of $\\lambda$?",
    options: ["$8$", "$-8$", "$2$", "$-2$"],
    correctIndex: 0,
    explanation: "Direction ratios of $AB$ are $(-1, -5, 7)$ and of $AC$ are $(1, \\lambda - 3, -7)$. Since $\\vec{AC} = -\\vec{AB}$, equating $y$-components gives $\\lambda - 3 = 5 \\implies \\lambda = 8$.",
    difficulty: "Easy",
    topic: "Direction Cosines & Ratios",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-44",
    subject: "mathematics",
    chapterId: "math-11",
    question: "Find the coordinates of the foot of the perpendicular dropped from $P(1, 6, 3)$ onto the line $\\frac{x}{1} = \\frac{y - 1}{2} = \\frac{z - 2}{3}$.",
    options: ["$(2, 5, 8)$", "$(0, 1, 2)$", "$(1, 3, 5)$", "$(1, 2, 3)$"],
    correctIndex: 2,
    explanation: "Any point on the line is $Q(t, 2t + 1, 3t + 2)$. Requiring $\\vec{PQ}\\cdot(1, 2, 3) = 0$ gives $(t - 1) + 2(2t - 5) + 3(3t - 1) = 14t - 14 = 0 \\implies t = 1$, so $Q = (1, 3, 5)$.",
    difficulty: "Moderate",
    topic: "Line Equations in Space",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-45",
    subject: "mathematics",
    chapterId: "math-11",
    question: "What is the reflection (mirror image) of the point $P(2, 2, 4)$ across the line $\\frac{x + 1}{1} = \\frac{y - 3}{-2} = \\frac{z - 2}{2}$?",
    options: ["$(0, 1, 4)$", "$(-2, 0, 4)$", "$(2, 0, -4)$", "$(-1, 3, 2)$"],
    correctIndex: 1,
    explanation: "Let the foot of the perpendicular be $Q(t - 1, -2t + 3, 2t + 2)$. From $\\vec{PQ}\\cdot(1, -2, 2) = 9t - 9 = 0$, we get $t = 1$ and $Q = (0, 1, 4)$. Since $Q$ is the midpoint of $P$ and its image $P'$, $P' = 2Q - P = (-2, 0, 4)$.",
    difficulty: "Tricky",
    topic: "Line Equations in Space",
    source: "GUJCET PYQ Pattern"
  },

  // =====================================================
  // Chapter 12: Linear Programming (math-12) — 2 Qs
  // =====================================================
  {
    id: "D20261217-MATH-46",
    subject: "mathematics",
    chapterId: "math-12",
    question: "For a linear programming problem, the objective function $Z = px + qy$ ($p, q > 0$) attains its maximum value simultaneously at the two adjacent corner points $(4, 2)$ and $(8, 0)$. Which relation must hold between $p$ and $q$?",
    options: ["$p = 2q$", "$p = q$", "$q = 4p$", "$q = 2p$"],
    correctIndex: 3,
    explanation: "Equal objective values at both vertices give $4p + 2q = 8p + 0 \\implies 2q = 4p$, hence $q = 2p$.",
    difficulty: "Moderate",
    topic: "Feasible Region & Corner Points",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-47",
    subject: "mathematics",
    chapterId: "math-12",
    question: "In a linear programming problem with an unbounded feasible region, suppose the minimum value of the objective function $Z = ax + by$ evaluated over all corner points is $m$. When is $m$ guaranteed to be the true minimum of $Z$?",
    options: [
      "When the open half-plane $ax + by < m$ has no point in common with the feasible region",
      "When the closed half-plane $ax + by \\le m$ lies completely inside the feasible region",
      "When $m$ is attained at more than one corner point",
      "Always, because the minimum of any LPP must occur at a corner point"
    ],
    correctIndex: 0,
    explanation: "For an unbounded feasible region, $m$ is the global minimum if and only if the open half-plane $ax + by < m$ does not intersect the feasible region at any point.",
    difficulty: "Easy",
    topic: "Bounded & Unbounded Optimization",
    source: "Self-Made GUJCET 2027 Expected"
  },

  // =====================================================
  // Chapter 13: Probability (math-13) — 3 Qs
  // =====================================================
  {
    id: "D20261217-MATH-48",
    subject: "mathematics",
    chapterId: "math-13",
    question: "A machine operates only if a main switch $S$ works and at least one of two independent backup relays $R_1, R_2$ functions. Given $P(S) = 0.9$, $P(R_1) = 0.8$, and $P(R_2) = 0.7$ independently, what is the probability that the machine operates?",
    options: ["$0.504$", "$0.940$", "$0.846$", "$0.994$"],
    correctIndex: 2,
    explanation: "The probability that at least one backup relay works is $1 - (1 - 0.8)(1 - 0.7) = 1 - 0.06 = 0.94$. Multiplying by $P(S) = 0.9$ gives $0.9 \\times 0.94 = 0.846$.",
    difficulty: "Moderate",
    topic: "Independent Events & Multiplication Theorem",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D20261217-MATH-49",
    subject: "mathematics",
    chapterId: "math-13",
    question: "If $P(C) = 0.5$, $P(A \\cap C) = 0.2$, $P(B \\cap C) = 0.3$, and $P(A \\cap B \\cap C) = 0.1$, then $P(A \\cup B \\mid C)$ is equal to:",
    options: ["$0.4$", "$0.8$", "$1.0$", "$0.6$"],
    correctIndex: 1,
    explanation: "Using $P((A \\cup B) \\cap C) = P(A \\cap C) + P(B \\cap C) - P(A \\cap B \\cap C) = 0.2 + 0.3 - 0.1 = 0.4$, we obtain $P(A \\cup B \\mid C) = \\frac{0.4}{0.5} = 0.8$.",
    difficulty: "Tricky",
    topic: "Conditional Probability",
    source: "Self-Made GUJCET 2027 Expected"
  },
  {
    id: "D20261217-MATH-50",
    subject: "mathematics",
    chapterId: "math-13",
    question: "In a screening camp, $10\\%$ of tested individuals have a viral infection. A diagnostic kit returns a positive result for $90\\%$ of infected individuals and a false positive for $5\\%$ of healthy individuals. If a randomly tested person tests positive, what is the probability that they are actually infected?",
    options: ["$\\frac{1}{3}$", "$\\frac{9}{10}$", "$\\frac{1}{2}$", "$\\frac{2}{3}$"],
    correctIndex: 3,
    explanation: "By Bayes' theorem, $P(\\text{Infected} \\mid +) = \\frac{0.10 \\times 0.90}{0.10 \\times 0.90 + 0.90 \\times 0.05} = \\frac{0.090}{0.090 + 0.045} = \\frac{0.090}{0.135} = \\frac{2}{3}$.",
    difficulty: "Moderate",
    topic: "Bayes' Theorem",
    source: "GUJCET PYQ Pattern"
  }
];
