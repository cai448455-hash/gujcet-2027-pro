import { Question } from '../../types/exam';

export const OUTSIDE_MATHS_EXT: Question[] = [
  // ==========================================
  // Chapter 1: Relations and Functions (math-1)
  // ==========================================
  {
    id: "OUT-MATH-01-07",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The total number of relations on a set $A$ with $n(A) = 3$ that are both reflexive and symmetric is:",
    options: ["$8$", "$64$", "$16$", "$512$"],
    correctIndex: 0,
    explanation: "For a relation on $A$ ($n = 3$) to be reflexive, all $3$ diagonal pairs $(a, a)$ must be included. To be symmetric, the $\\frac{3(3 - 1)}{2} = 3$ off-diagonal pair sets $\\{(a, b), (b, a)\\}$ can each be either included or excluded. Thus there are $2^3 = 8$ such relations.",
    difficulty: "Easy",
    topic: "Types of Relations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-01-08",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\{1, 2, 3\\}$ and $B = \\{4, 5, 6, 7\\}$. The number of one-one (injective) functions from $A$ to $B$ is:",
    options: ["$64$", "$12$", "$24$", "$81$"],
    correctIndex: 2,
    explanation: "Each element of $A$ must map to a distinct element of $B$. The number of one-one functions from a $3$-element set to a $4$-element set is $^4P_3 = 4 \\times 3 \\times 2 = 24$.",
    difficulty: "Easy",
    topic: "One-One & Onto Functions",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-01-09",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The relation $R = \\{(1, 2), (2, 1), (1, 1)\\}$ defined on the set $A = \\{1, 2, 3\\}$ is:",
    options: [
      "Reflexive and symmetric, but not transitive",
      "Symmetric only",
      "Symmetric and transitive, but not reflexive",
      "Reflexive and transitive, but not symmetric"
    ],
    correctIndex: 1,
    explanation: "Since $(2, 2) \\notin R$ and $(3, 3) \\notin R$, $R$ is not reflexive. Since $(1, 2) \\in R \\implies (2, 1) \\in R$, $R$ is symmetric. Since $(2, 1) \\in R$ and $(1, 2) \\in R$ but $(2, 2) \\notin R$, $R$ is not transitive. Hence $R$ is symmetric only.",
    difficulty: "Easy",
    topic: "Types of Relations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-01-10",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f, g: \\mathbb{R} \\to \\mathbb{R}$ be defined by $f(x) = |x|$ and $g(x) = [x]$, where $[x]$ denotes the greatest integer less than or equal to $x$. Then $(g \\circ f)\\left(-\\frac{5}{2}\\right) - (f \\circ g)\\left(-\\frac{5}{2}\\right)$ equals:",
    options: ["$1$", "$0$", "$-5$", "$-1$"],
    correctIndex: 3,
    explanation: "We have $f(-2.5) = |-2.5| = 2.5$, so $(g \\circ f)(-2.5) = [2.5] = 2$. Also $g(-2.5) = [-2.5] = -3$, so $(f \\circ g)(-2.5) = |-3| = 3$. Therefore the difference is $2 - 3 = -1$.",
    difficulty: "Moderate",
    topic: "Composition of Functions",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-01-11",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\mathbb{R} - \\{3\\} \\to \\mathbb{R} - \\{1\\}$ be defined by $f(x) = \\frac{x - 2}{x - 3}$. Then $f^{-1}(x)$ is given by:",
    options: [
      "$\\frac{3x - 2}{x - 1}$",
      "$\\frac{x - 3}{x - 2}$",
      "$\\frac{2x - 3}{x - 1}$",
      "$\\frac{3x + 2}{x + 1}$"
    ],
    correctIndex: 0,
    explanation: "Setting $y = \\frac{x - 2}{x - 3}$ gives $xy - 3y = x - 2 \\implies x(y - 1) = 3y - 2 \\implies x = \\frac{3y - 2}{y - 1}$. Replacing $y$ with $x$, we obtain $f^{-1}(x) = \\frac{3x - 2}{x - 1}$ for $x \\neq 1$.",
    difficulty: "Moderate",
    topic: "Invertible Functions",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-01-12",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\mathbb{R} \\to \\mathbb{R}$ be defined by $f(x) = \\frac{x}{x^2 + 1}$. The range of $f$ is:",
    options: [
      "$(-1, 1)$",
      "$[-1, 1]$",
      "$\\left[-\\frac{1}{2}, \\frac{1}{2}\\right]$",
      "$\\left(-\\frac{1}{2}, \\frac{1}{2}\\right)$"
    ],
    correctIndex: 2,
    explanation: "Let $y = \\frac{x}{x^2 + 1}$, so $yx^2 - x + y = 0$. For $y = 0$, $x = 0$ is a real solution. For $y \\neq 0$, real $x$ exists iff the discriminant $1 - 4y^2 \\ge 0$, which gives $y \\in \\left[-\\frac{1}{2}, \\frac{1}{2}\\right]$. Thus the range is $\\left[-\\frac{1}{2}, \\frac{1}{2}\\right]$.",
    difficulty: "Moderate",
    topic: "Domain & Range",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-01-13",
    subject: "mathematics",
    chapterId: "math-1",
    question: "On the set $\\mathbb{N} \\times \\mathbb{N}$, a relation $R$ is defined by $(a, b) \\, R \\, (c, d) \\iff ad = bc$. Then $R$ is:",
    options: [
      "Reflexive and symmetric, but not transitive",
      "An equivalence relation",
      "Symmetric and transitive, but not reflexive",
      "Reflexive and transitive, but not symmetric"
    ],
    correctIndex: 1,
    explanation: "Reflexive: $ab = ba$ holds for all $(a, b) \\in \\mathbb{N} \\times \\mathbb{N}$. Symmetric: $ad = bc \\implies cb = da$. Transitive: if $ad = bc$ and $cf = de$, multiplying gives $adcf = bcde$, and since $c, d \\in \\mathbb{N}$ ($c, d \\neq 0$), wait: $adf = bcf = bde \\implies af = be$ (cancelling $d \\neq 0$). Hence $R$ is an equivalence relation.",
    difficulty: "Moderate",
    topic: "Equivalence Relations",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-01-14",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\{1, 2, 3, 4, 5\\}$ and $B = \\{1, 2, 3\\}$. The total number of onto (surjective) functions from $A$ to $B$ is:",
    options: ["$243$", "$120$", "$180$", "$150$"],
    correctIndex: 3,
    explanation: "By the inclusion-exclusion principle, the number of onto functions from a $5$-element set to a $3$-element set is $3^5 - \\binom{3}{1}2^5 + \\binom{3}{2}1^5 = 243 - 3(32) + 3(1) = 243 - 96 + 3 = 150$.",
    difficulty: "Tricky",
    topic: "One-One & Onto Functions",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-01-15",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The function $f: \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = x^3 + x + \\sin x$ is:",
    options: [
      "Both one-one and onto",
      "One-one but not onto",
      "Onto but not one-one",
      "Neither one-one nor onto"
    ],
    correctIndex: 0,
    explanation: "Differentiating gives $f'(x) = 3x^2 + 1 + \\cos x$. Since $1 + \\cos x \\ge 0$ and $3x^2 = 0$ only at $x = 0$ where $1 + \\cos 0 = 2 > 0$, we have $f'(x) > 0$ for all $x \\in \\mathbb{R}$. Thus $f$ is strictly increasing (hence one-one). Since $f$ is continuous with $\\lim_{x \\to \\pm\\infty} f(x) = \\pm\\infty$, its range is $\\mathbb{R}$ (onto).",
    difficulty: "Tricky",
    topic: "One-One & Onto Functions",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-01-16",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $S = \\{1, 2, 3, 4\\}$. The number of equivalence relations $R$ on $S$ such that $(1, 2) \\in R$ and $(2, 3) \\in R$ is:",
    options: ["$1$", "$4$", "$2$", "$5$"],
    correctIndex: 2,
    explanation: "Since $R$ is an equivalence relation containing $(1, 2)$ and $(2, 3)$, transitivity and symmetry force $1, 2, 3$ to lie in the same equivalence class. The element $4$ can either belong to that class (partition $\\{\\{1, 2, 3, 4\\}\\}$) or form a singleton class (partition $\\{\\{1, 2, 3\\}, \\{4\\}\\}$). Hence there are $2$ such equivalence relations.",
    difficulty: "Tricky",
    topic: "Equivalence Relations",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 2: Inverse Trigonometric Functions (math-2)
  // ==========================================
  {
    id: "OUT-MATH-02-07",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The principal value of $\\operatorname{cosec}^{-1}(-2)$ is:",
    options: ["$\\frac{\\pi}{6}$", "$-\\frac{\\pi}{6}$", "$\\frac{5\\pi}{6}$", "$-\\frac{\\pi}{3}$"],
    correctIndex: 1,
    explanation: "The principal value branch of $\\operatorname{cosec}^{-1} x$ is $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] - \\{0\\}$. Since $\\operatorname{cosec}\\left(-\\frac{\\pi}{6}\\right) = -2$ and $-\\frac{\\pi}{6}$ lies in this branch, $\\operatorname{cosec}^{-1}(-2) = -\\frac{\\pi}{6}$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-02-08",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The domain of the function $f(x) = \\sec^{-1}(2x + 1)$ is:",
    options: [
      "$[-1, 0]$",
      "$(-\\infty, -1) \\cup (0, \\infty)$",
      "$[-1, 1]$",
      "$(-\\infty, -1] \\cup [0, \\infty)$"
    ],
    correctIndex: 3,
    explanation: "For $\\sec^{-1}(2x + 1)$ to be defined, we require $|2x + 1| \\ge 1$, meaning $2x + 1 \\le -1$ or $2x + 1 \\ge 1$. Solving gives $x \\le -1$ or $x \\ge 0$, so the domain is $(-\\infty, -1] \\cup [0, \\infty)$.",
    difficulty: "Easy",
    topic: "Domain & Range",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-02-09",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\tan\\left(\\frac{1}{2}\\cos^{-1}\\left(\\frac{\\sqrt{5}}{3}\\right)\\right)$ is:",
    options: [
      "$\\frac{3 - \\sqrt{5}}{2}$",
      "$\\frac{3 + \\sqrt{5}}{2}$",
      "$\\frac{\\sqrt{5} - 1}{2}$",
      "$\\frac{3 - \\sqrt{5}}{4}$"
    ],
    correctIndex: 0,
    explanation: "Let $\\theta = \\cos^{-1}\\left(\\frac{\\sqrt{5}}{3}\\right) \\in \\left(0, \\frac{\\pi}{2}\\right)$, so $\\cos\\theta = \\frac{\\sqrt{5}}{3}$. Then $\\tan\\frac{\\theta}{2} = \\sqrt{\\frac{1 - \\cos\\theta}{1 + \\cos\\theta}} = \\sqrt{\\frac{3 - \\sqrt{5}}{3 + \\sqrt{5}}} = \\sqrt{\\frac{(3 - \\sqrt{5})^2}{9 - 5}} = \\frac{3 - \\sqrt{5}}{2}$.",
    difficulty: "Easy",
    topic: "Simplification Formulas",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-02-10",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\cos^{-1}\\left(\\cos\\frac{5\\pi}{3}\\right) + \\sin^{-1}\\left(\\sin\\frac{5\\pi}{3}\\right)$ is:",
    options: ["$\\frac{10\\pi}{3}$", "$\\frac{2\\pi}{3}$", "$0$", "$\\pi$"],
    correctIndex: 2,
    explanation: "Note that $\\cos\\frac{5\\pi}{3} = \\cos\\left(2\\pi - \\frac{\\pi}{3}\\right) = \\cos\\frac{\\pi}{3}$, and $\\frac{\\pi}{3} \\in [0, \\pi]$, so $\\cos^{-1}\\left(\\cos\\frac{5\\pi}{3}\\right) = \\frac{\\pi}{3}$. Also $\\sin\\frac{5\\pi}{3} = \\sin\\left(-\\frac{\\pi}{3}\\right)$ with $-\\frac{\\pi}{3} \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, so $\\sin^{-1}\\left(\\sin\\frac{5\\pi}{3}\\right) = -\\frac{\\pi}{3}$. Adding gives $0$.",
    difficulty: "Moderate",
    topic: "Principal Value Branch",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-02-11",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\tan^{-1} x + \\tan^{-1} y = \\frac{\\pi}{4}$ with $xy < 1$, then $x + y + xy$ is equal to:",
    options: ["$0$", "$1$", "$-1$", "$2$"],
    correctIndex: 1,
    explanation: "Since $xy < 1$, $\\tan^{-1}\\left(\\frac{x + y}{1 - xy}\\right) = \\frac{\\pi}{4} \\implies \\frac{x + y}{1 - xy} = \\tan\\frac{\\pi}{4} = 1 \\implies x + y = 1 - xy \\implies x + y + xy = 1$.",
    difficulty: "Moderate",
    topic: "Identities",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-02-12",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\sec^2(\\tan^{-1} 2) + \\operatorname{cosec}^2(\\cot^{-1} 3)$ is:",
    options: ["$12$", "$13$", "$14$", "$15$"],
    correctIndex: 3,
    explanation: "Using $\\sec^2\\theta = 1 + \\tan^2\\theta$ and $\\operatorname{cosec}^2\\phi = 1 + \\cot^2\\phi$, we get $[1 + \\tan^2(\\tan^{-1} 2)] + [1 + \\cot^2(\\cot^{-1} 3)] = (1 + 2^2) + (1 + 3^2) = 5 + 10 = 15$.",
    difficulty: "Moderate",
    topic: "Identities",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-02-13",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The real solution(s) of the equation $\\sin^{-1}(1 - x) - 2\\sin^{-1} x = \\frac{\\pi}{2}$ is/are:",
    options: ["$0$ only", "$\\frac{1}{2}$ only", "$0$ and $\\frac{1}{2}$", "No solution"],
    correctIndex: 0,
    explanation: "Rewriting as $\\sin^{-1}(1 - x) = \\frac{\\pi}{2} + 2\\sin^{-1} x$ and taking $\\sin$ on both sides gives $1 - x = \\cos(2\\sin^{-1} x) = 1 - 2x^2 \\implies 2x^2 - x = 0 \\implies x = 0$ or $x = \\frac{1}{2}$. Checking $x = \\frac{1}{2}$ gives $\\frac{\\pi}{6} - \\frac{\\pi}{3} = -\\frac{\\pi}{6} \\neq \\frac{\\pi}{2}$, whereas $x = 0$ satisfies $\\frac{\\pi}{2} - 0 = \\frac{\\pi}{2}$.",
    difficulty: "Moderate",
    topic: "Inverse Trig Equations",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-02-14",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The number of real values of $x$ satisfying $\\tan^{-1}\\left(\\frac{x - 1}{x - 2}\\right) + \\tan^{-1}\\left(\\frac{x + 1}{x + 2}\\right) = \\frac{\\pi}{4}$ is:",
    options: ["$0$", "$1$", "$2$", "$4$"],
    correctIndex: 2,
    explanation: "Let $A = \\frac{x - 1}{x - 2}$ and $B = \\frac{x + 1}{x + 2}$. Taking $\\tan$ on both sides gives $\\frac{A + B}{1 - AB} = 1 \\implies \\frac{(x - 1)(x + 2) + (x + 1)(x - 2)}{(x^2 - 4) - (x^2 - 1)} = 1 \\implies \\frac{2x^2 - 4}{-3} = 1 \\implies 2x^2 = 1 \\implies x = \\pm\\frac{1}{\\sqrt{2}}$. For both roots, $A > 0, B > 0$ and $AB = \\frac{1}{7} < 1$, so both satisfy the equation. Thus there are $2$ solutions.",
    difficulty: "Tricky",
    topic: "Inverse Trig Equations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-02-15",
    subject: "mathematics",
    chapterId: "math-2",
    question: "For all $x \\in \\mathbb{R}$, the expression $\\sin\\left(\\cot^{-1}\\left(\\cos(\\tan^{-1} x)\\right)\\right)$ simplifies to:",
    options: [
      "$\\sqrt{\\frac{2 + x^2}{1 + x^2}}$",
      "$\\sqrt{\\frac{1 + x^2}{2 + x^2}}$",
      "$\\frac{1}{\\sqrt{2 + x^2}}$",
      "$\\frac{x}{\\sqrt{2 + x^2}}$"
    ],
    correctIndex: 1,
    explanation: "Let $\\theta = \\tan^{-1} x \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$, so $\\cos\\theta = \\frac{1}{\\sqrt{1 + x^2}} > 0$. Setting $\\alpha = \\cot^{-1}(\\cos\\theta) \\in \\left(0, \\frac{\\pi}{2}\\right)$, we have $\\cot\\alpha = \\frac{1}{\\sqrt{1 + x^2}}$. Hence $\\sin\\alpha = \\frac{1}{\\sqrt{1 + \\cot^2\\alpha}} = \\frac{1}{\\sqrt{1 + \\frac{1}{1 + x^2}}} = \\sqrt{\\frac{1 + x^2}{2 + x^2}}$.",
    difficulty: "Tricky",
    topic: "Simplification Formulas",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-02-16",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\sum_{r=1}^{10} \\cos^{-1}(x_r) = 0$, then the value of $\\sum_{r=1}^{10} x_r^2$ is:",
    options: ["$0$", "$1$", "$5$", "$10$"],
    correctIndex: 3,
    explanation: "Since $\\cos^{-1}(x_r) \\in [0, \\pi]$ is always non-negative, $\\sum_{r=1}^{10} \\cos^{-1}(x_r) = 0$ holds if and only if $\\cos^{-1}(x_r) = 0$, i.e., $x_r = 1$ for every $r = 1, 2, \\dots, 10$. Therefore $\\sum_{r=1}^{10} x_r^2 = 10 \\times 1^2 = 10$.",
    difficulty: "Tricky",
    topic: "Domain & Range",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 3: Matrices (math-3)
  // ==========================================
  {
    id: "OUT-MATH-03-07",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ is a matrix of order $3 \\times 4$ and $B$ is a matrix such that both $A^T B$ and $B A^T$ are defined, then the order of matrix $B$ is:",
    options: ["$3 \\times 4$", "$4 \\times 3$", "$3 \\times 3$", "$4 \\times 4$"],
    correctIndex: 0,
    explanation: "Since $A$ has order $3 \\times 4$, $A^T$ has order $4 \\times 3$. For $A^T B$ to be defined, $B$ must have $3$ rows; for $B A^T$ to be defined, $B$ must have $4$ columns. Thus $B$ has order $3 \\times 4$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-03-08",
    subject: "mathematics",
    chapterId: "math-3",
    question: "The number of all possible symmetric matrices of order $3 \\times 3$ with each entry $0$ or $1$ is:",
    options: ["$512$", "$128$", "$64$", "$32$"],
    correctIndex: 2,
    explanation: "A $3 \\times 3$ symmetric matrix is uniquely determined by its $3$ diagonal entries and $3$ entries above the main diagonal ($6$ independent entries in total). Since each entry has $2$ choices, there are $2^6 = 64$ such matrices.",
    difficulty: "Easy",
    topic: "Symmetric & Skew-Symmetric",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-03-09",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 0 & 2 & -1 \\\\ -2 & 0 & 3 \\\\ 1 & -3 & 0 \\end{bmatrix}$, then $A + A^T$ is equal to:",
    options: ["$2A$", "$O$", "$I_3$", "$-2A$"],
    correctIndex: 1,
    explanation: "Since $A^T = \\begin{bmatrix} 0 & -2 & 1 \\\\ 2 & 0 & -3 \\\\ -1 & 3 & 0 \\end{bmatrix} = -A$, $A$ is skew-symmetric and therefore $A + A^T = O$ (the $3 \\times 3$ zero matrix).",
    difficulty: "Easy",
    topic: "Symmetric & Skew-Symmetric",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-03-10",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If the matrix $A = \\begin{bmatrix} 2 & -1 \\\\ -1 & 2 \\end{bmatrix}$ satisfies $A^2 - 4A + kI = O$, then the value of $k$ is:",
    options: ["$-3$", "$1$", "$4$", "$3$"],
    correctIndex: 3,
    explanation: "We compute $A^2 = \\begin{bmatrix} 2 & -1 \\\\ -1 & 2 \\end{bmatrix}\\begin{bmatrix} 2 & -1 \\\\ -1 & 2 \\end{bmatrix} = \\begin{bmatrix} 5 & -4 \\\\ -4 & 5 \\end{bmatrix}$. Then $A^2 - 4A = \\begin{bmatrix} 5 - 8 & -4 + 4 \\\\ -4 + 4 & 5 - 8 \\end{bmatrix} = -3I$. Hence $k = 3$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-03-11",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ and $B$ are symmetric matrices of the same order, then $AB + BA$ is always:",
    options: [
      "A symmetric matrix",
      "A skew-symmetric matrix",
      "A zero matrix",
      "An identity matrix"
    ],
    correctIndex: 0,
    explanation: "Taking the transpose, $(AB + BA)^T = (AB)^T + (BA)^T = B^T A^T + A^T B^T = BA + AB = AB + BA$ (since $A^T = A$ and $B^T = B$). Thus $AB + BA$ is symmetric.",
    difficulty: "Moderate",
    topic: "Symmetric & Skew-Symmetric",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-03-12",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ and $B = \\begin{bmatrix} a & 0 \\\\ 0 & b \\end{bmatrix}$ satisfy $AB = BA$, then:",
    options: ["$a = -b$", "$a = 2b$", "$a = b$", "$a + b = 0$"],
    correctIndex: 2,
    explanation: "We have $AB = \\begin{bmatrix} a & 2b \\\\ 3a & 4b \\end{bmatrix}$ and $BA = \\begin{bmatrix} a & 2a \\\\ 3b & 4b \\end{bmatrix}$. Equating $AB = BA$ gives $2b = 2a$ and $3a = 3b$, so $a = b$.",
    difficulty: "Moderate",
    topic: "Matrix Multiplication",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-03-13",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 0 & 1 \\\\ -1 & 0 \\end{bmatrix}$, then $(I + A)^2 (I - A)$ is equal to:",
    options: ["$2I - 2A$", "$2I + 2A$", "$I + A$", "$2A$"],
    correctIndex: 1,
    explanation: "First, $A^2 = \\begin{bmatrix} -1 & 0 \\\\ 0 & -1 \\end{bmatrix} = -I$. Thus $(I + A)(I - A) = I - A^2 = I - (-I) = 2I$. Consequently, $(I + A)^2(I - A) = (I + A)(2I) = 2I + 2A$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-03-14",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} \\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{bmatrix}$ satisfies $A^3 = I_2$ for $\\theta \\in (0, \\pi)$, then $\\theta$ is equal to:",
    options: ["$\\frac{\\pi}{3}$", "$\\frac{\\pi}{6}$", "$\\frac{\\pi}{2}$", "$\\frac{2\\pi}{3}$"],
    correctIndex: 3,
    explanation: "By induction, $A^3 = \\begin{bmatrix} \\cos 3\\theta & \\sin 3\\theta \\\\ -\\sin 3\\theta & \\cos 3\\theta \\end{bmatrix}$. Setting $A^3 = I_2$ requires $\\cos 3\\theta = 1$ and $\\sin 3\\theta = 0$, so $3\\theta = 2k\\pi$. Since $\\theta \\in (0, \\pi)$, $3\\theta \\in (0, 3\\pi)$, giving $3\\theta = 2\\pi \\implies \\theta = \\frac{2\\pi}{3}$.",
    difficulty: "Tricky",
    topic: "Matrix Powers",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-03-15",
    subject: "mathematics",
    chapterId: "math-3",
    question: "Let $P = \\begin{bmatrix} 1 & 0 & 0 \\\\ 4 & 1 & 0 \\\\ 16 & 4 & 1 \\end{bmatrix}$. Then $P^{10} - P^9$ is equal to:",
    options: [
      "$\\begin{bmatrix} 0 & 0 & 0 \\\\ 4 & 0 & 0 \\\\ 160 & 4 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 0 & 0 & 0 \\\\ 4 & 0 & 0 \\\\ 16 & 4 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 0 & 0 & 0 \\\\ 40 & 0 & 0 \\\\ 160 & 40 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 1 & 0 & 0 \\\\ 4 & 1 & 0 \\\\ 160 & 4 & 1 \\end{bmatrix}$"
    ],
    correctIndex: 0,
    explanation: "Write $P = I + N$, where $N = \\begin{bmatrix} 0 & 0 & 0 \\\\ 4 & 0 & 0 \\\\ 16 & 4 & 0 \\end{bmatrix}$. Here $N^2 = \\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 16 & 0 & 0 \\end{bmatrix}$ and $N^3 = O$. Using the binomial expansion, $P^{10} - P^9 = (I + 10N + 45N^2) - (I + 9N + 36N^2) = N + 9N^2 = \\begin{bmatrix} 0 & 0 & 0 \\\\ 4 & 0 & 0 \\\\ 160 & 4 & 0 \\end{bmatrix}$.",
    difficulty: "Tricky",
    topic: "Matrix Powers",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-03-16",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ and $B$ are invertible matrices of order $3$ such that $B^T A^{-1} = I_3$ and $A^2 = B$, then $A^3$ equals:",
    options: ["$A$", "$O$", "$I_3$", "$-I_3$"],
    correctIndex: 2,
    explanation: "From $B^T A^{-1} = I_3$, we get $B^T = A$, so $B = A^T$. Substituting $B = A^2$ gives $A^2 = A^T$. Taking the transpose yields $(A^T)^2 = A$, hence $(A^2)^2 = A \\implies A^4 = A$. Since $A$ is invertible, multiplying by $A^{-1}$ gives $A^3 = I_3$.",
    difficulty: "Tricky",
    topic: "Invertible Matrices",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 4: Determinants (math-4)
  // ==========================================
  {
    id: "OUT-MATH-04-07",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $\\begin{vmatrix} x & 2 \\\\ 18 & x \\end{vmatrix} = \\begin{vmatrix} 6 & 2 \\\\ 18 & 6 \\end{vmatrix}$, then $x$ is equal to:",
    options: ["$6$ only", "$\\pm 6$", "$-6$ only", "$0$"],
    correctIndex: 1,
    explanation: "Expanding both determinants gives $x^2 - 36 = 36 - 36 = 0 \\implies x^2 = 36 \\implies x = \\pm 6$.",
    difficulty: "Easy",
    topic: "Determinant Evaluation",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-04-08",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The equation of the line joining the points $(1, 2)$ and $(3, 6)$ using determinants is:",
    options: ["$x = 2y$", "$y = x + 1$", "$2x + y = 0$", "$y = 2x$"],
    correctIndex: 3,
    explanation: "Any point $(x, y)$ on the line satisfies $\\begin{vmatrix} x & y & 1 \\\\ 1 & 2 & 1 \\\\ 3 & 6 & 1 \\end{vmatrix} = 0$. Expanding along the first row: $x(2 - 6) - y(1 - 3) + 1(6 - 6) = 0 \\implies -4x + 2y = 0 \\implies y = 2x$.",
    difficulty: "Easy",
    topic: "Area of Triangle & Collinearity",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-04-09",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a square matrix of order $3$ and $|A| = -2$, then $|A(\\operatorname{adj} A)|$ equals:",
    options: ["$-8$", "$4$", "$-2$", "$8$"],
    correctIndex: 0,
    explanation: "Using $A(\\operatorname{adj} A) = |A|I_3$, we have $|A(\\operatorname{adj} A)| = ||A|I_3| = |A|^3 = (-2)^3 = -8$.",
    difficulty: "Easy",
    topic: "Adjoint & Inverse Properties",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-04-10",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The matrix $A = \\begin{bmatrix} 2 & \\lambda & -3 \\\\ 0 & 2 & 5 \\\\ 1 & 1 & 3 \\end{bmatrix}$ is invertible if and only if:",
    options: [
      "$\\lambda = -\\frac{8}{5}$",
      "$\\lambda \\neq \\frac{8}{5}$",
      "$\\lambda \\neq -\\frac{8}{5}$",
      "$\\lambda \\neq -\\frac{2}{5}$"
    ],
    correctIndex: 2,
    explanation: "$A$ is invertible iff $|A| \\neq 0$. Expanding along the first row: $|A| = 2(6 - 5) - \\lambda(0 - 5) - 3(0 - 2) = 2 + 5\\lambda + 6 = 5\\lambda + 8$. Thus $|A| \\neq 0 \\iff \\lambda \\neq -\\frac{8}{5}$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-04-11",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is an invertible matrix of order $3$ such that $|A^{-1}| = \\frac{1}{5}$, then $|2A|$ is equal to:",
    options: ["$10$", "$40$", "$\\frac{8}{5}$", "$25$"],
    correctIndex: 1,
    explanation: "Since $|A^{-1}| = \\frac{1}{|A|} = \\frac{1}{5}$, we have $|A| = 5$. For a $3 \\times 3$ matrix, $|2A| = 2^3 |A| = 8 \\times 5 = 40$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-04-12",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The maximum value of $\\Delta = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 1 + \\sin\\theta & 1 \\\\ 1 & 1 & 1 + \\cos\\theta \\end{vmatrix}$ for $\\theta \\in \\mathbb{R}$ is:",
    options: ["$1$", "$\\sqrt{2}$", "$2$", "$\\frac{1}{2}$"],
    correctIndex: 3,
    explanation: "Applying $R_2 \\to R_2 - R_1$ and $R_3 \\to R_3 - R_1$ gives $\\Delta = \\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & \\sin\\theta & 0 \\\\ 0 & 0 & \\cos\\theta \\end{vmatrix} = \\sin\\theta\\cos\\theta = \\frac{1}{2}\\sin 2\\theta$. Since $\\sin 2\\theta \\le 1$, the maximum value is $\\frac{1}{2}$.",
    difficulty: "Moderate",
    topic: "Determinant Evaluation",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-04-13",
    subject: "mathematics",
    chapterId: "math-4",
    question: "For the matrix $A = \\begin{bmatrix} 1 & -1 & 1 \\\\ 2 & 1 & -3 \\\\ 1 & 1 & 1 \\end{bmatrix}$, the sum of the elements of the second row of $\\operatorname{adj} A$ is:",
    options: ["$0$", "$10$", "$-5$", "$5$"],
    correctIndex: 0,
    explanation: "The second row of $\\operatorname{adj} A$ consists of the cofactors $A_{12}, A_{22}, A_{32}$ of the second column of $A$. Here $A_{12} = -(2 + 3) = -5$, $A_{22} = +(1 - 1) = 0$, and $A_{32} = -(-3 - 2) = 5$. Their sum is $-5 + 0 + 5 = 0$.",
    difficulty: "Moderate",
    topic: "Minors & Cofactors",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-04-14",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a $3 \\times 3$ matrix satisfying $A^T A = I_3$ and $|A| > 0$, then $|2\\operatorname{adj}(A)|$ equals:",
    options: ["$2$", "$4$", "$8$", "$16$"],
    correctIndex: 2,
    explanation: "From $A^T A = I_3$, taking determinants gives $|A^T||A| = 1 \\implies |A|^2 = 1$. Since $|A| > 0$, $|A| = 1$. Then $|\\operatorname{adj} A| = |A|^{3-1} = 1$, and $|2\\operatorname{adj} A| = 2^3 |\\operatorname{adj} A| = 8$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-04-15",
    subject: "mathematics",
    chapterId: "math-4",
    question: "Let $f(x) = \\begin{vmatrix} \\cos x & x & 1 \\\\ 2\\sin x & x^2 & 2x \\\\ \\tan x & x & 1 \\end{vmatrix}$. Then $\\lim_{x \\to 0} \\frac{f(x)}{x^2}$ is equal to:",
    options: ["$0$", "$-1$", "$1$", "$2$"],
    correctIndex: 1,
    explanation: "Applying $R_3 \\to R_3 - R_1$ gives $f(x) = \\begin{vmatrix} \\cos x & x & 1 \\\\ 2\\sin x & x^2 & 2x \\\\ \\tan x - \\cos x & 0 & 0 \\end{vmatrix} = (\\tan x - \\cos x)(2x^2 - x^2) = x^2(\\tan x - \\cos x)$. Hence $\\lim_{x \\to 0} \\frac{f(x)}{x^2} = \\lim_{x \\to 0}(\\tan x - \\cos x) = 0 - 1 = -1$.",
    difficulty: "Tricky",
    topic: "Determinant Evaluation",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-04-16",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The number of distinct real values of $k$ for which the homogeneous system $kx + y + z = 0$, $x + ky + z = 0$, $x + y + kz = 0$ has a non-trivial solution is:",
    options: ["$0$", "$1$", "$3$", "$2$"],
    correctIndex: 3,
    explanation: "A non-trivial solution exists iff the coefficient determinant vanishes: $\\begin{vmatrix} k & 1 & 1 \\\\ 1 & k & 1 \\\\ 1 & 1 & k \\end{vmatrix} = (k + 2)(k - 1)^2 = 0$. This gives $k = 1$ or $k = -2$, so there are $2$ distinct real values of $k$.",
    difficulty: "Tricky",
    topic: "System of Linear Equations",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 5: Continuity and Differentiability (math-5)
  // ==========================================
  {
    id: "OUT-MATH-05-07",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The derivative of $\\log_e(\\cos e^x)$ with respect to $x$ is:",
    options: ["$e^x \\tan e^x$", "$-\\tan e^x$", "$-e^x \\tan e^x$", "$-e^x \\cot e^x$"],
    correctIndex: 2,
    explanation: "By the chain rule, $\\frac{d}{dx}[\\log_e(\\cos e^x)] = \\frac{1}{\\cos e^x} \\cdot (-\\sin e^x) \\cdot e^x = -e^x \\tan e^x$.",
    difficulty: "Easy",
    topic: "Chain Rule",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-05-08",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = 5^{\\sin x}$, then $\\frac{dy}{dx}$ is equal to:",
    options: [
      "$5^{\\sin x} \\cos x \\log_e 5$",
      "$5^{\\sin x} \\cos x$",
      "$\\sin x \\cdot 5^{\\sin x - 1} \\cos x$",
      "$\\frac{5^{\\sin x} \\cos x}{\\log_e 5}$"
    ],
    correctIndex: 0,
    explanation: "Using $\\frac{d}{du}(a^u) = a^u \\log_e a$ and the chain rule, $\\frac{dy}{dx} = 5^{\\sin x}(\\log_e 5)\\cos x$.",
    difficulty: "Easy",
    topic: "Exponential & Logarithmic Derivatives",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-05-09",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = \\begin{cases} \\frac{\\sin 5x}{3x}, & x \\neq 0 \\\\ k, & x = 0 \\end{cases}$ is continuous at $x = 0$, then the value of $k$ is:",
    options: ["$\\frac{3}{5}$", "$5$", "$1$", "$\\frac{5}{3}$"],
    correctIndex: 3,
    explanation: "For continuity at $x = 0$, $k = \\lim_{x \\to 0} \\frac{\\sin 5x}{3x} = \\frac{5}{3} \\lim_{x \\to 0} \\frac{\\sin 5x}{5x} = \\frac{5}{3}(1) = \\frac{5}{3}$.",
    difficulty: "Easy",
    topic: "Continuity at a Point",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-05-10",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\tan^{-1}\\left(\\frac{\\sqrt{1 + x^2} + \\sqrt{1 - x^2}}{\\sqrt{1 + x^2} - \\sqrt{1 - x^2}}\\right)$ for $0 < x < 1$, then $\\frac{dy}{dx}$ is equal to:",
    options: [
      "$\\frac{x}{\\sqrt{1 - x^4}}$",
      "$-\\frac{x}{\\sqrt{1 - x^4}}$",
      "$-\\frac{2x}{\\sqrt{1 - x^4}}$",
      "$\\frac{1}{\\sqrt{1 - x^4}}$"
    ],
    correctIndex: 1,
    explanation: "Put $x^2 = \\cos 2\\theta$ with $\\theta \\in \\left(0, \\frac{\\pi}{4}\\right)$. Then $\\sqrt{1 + x^2} = \\sqrt{2}\\cos\\theta$ and $\\sqrt{1 - x^2} = \\sqrt{2}\\sin\\theta$, so $y = \\tan^{-1}\\left(\\frac{\\cos\\theta + \\sin\\theta}{\\cos\\theta - \\sin\\theta}\\right) = \\tan^{-1}\\left(\\tan\\left(\\frac{\\pi}{4} + \\theta\\right)\\right) = \\frac{\\pi}{4} + \\frac{1}{2}\\cos^{-1}(x^2)$. Differentiating gives $\\frac{dy}{dx} = \\frac{1}{2} \\cdot \\frac{-2x}{\\sqrt{1 - x^4}} = -\\frac{x}{\\sqrt{1 - x^4}}$.",
    difficulty: "Moderate",
    topic: "Inverse Trig Derivatives",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-05-11",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x = e^t(\\sin t + \\cos t)$ and $y = e^t(\\sin t - \\cos t)$, then $\\frac{dy}{dx}$ at $t = \\frac{\\pi}{4}$ is:",
    options: ["$0$", "$-1$", "$1$", "$e^{\\pi/4}$"],
    correctIndex: 2,
    explanation: "We have $\\frac{dx}{dt} = e^t(\\sin t + \\cos t + \\cos t - \\sin t) = 2e^t\\cos t$ and $\\frac{dy}{dt} = e^t(\\sin t - \\cos t + \\cos t + \\sin t) = 2e^t\\sin t$. Thus $\\frac{dy}{dx} = \\tan t$, which equals $1$ at $t = \\frac{\\pi}{4}$.",
    difficulty: "Moderate",
    topic: "Parametric Derivatives",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-05-12",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = \\begin{cases} ax + b, & x \\le 1 \\\\ x^2 + 3x + 2, & x > 1 \\end{cases}$ is differentiable at $x = 1$, then the value of $a - b$ is:",
    options: ["$4$", "$6$", "$5$", "$-4$"],
    correctIndex: 0,
    explanation: "Differentiability at $x = 1$ requires matching left and right derivatives: $f'(1^-) = a$ and $f'(1^+) = 2(1) + 3 = 5$, so $a = 5$. Continuity at $x = 1$ gives $a(1) + b = 1 + 3 + 2 = 6 \\implies b = 1$. Hence $a - b = 5 - 1 = 4$.",
    difficulty: "Moderate",
    topic: "Differentiability",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-05-13",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = e^{a\\cos^{-1} x}$ for $-1 < x < 1$, then $(1 - x^2)\\frac{d^2y}{dx^2} - x\\frac{dy}{dx}$ is equal to:",
    options: ["$-a^2 y$", "$a y$", "$0$", "$a^2 y$"],
    correctIndex: 3,
    explanation: "Differentiating gives $y' = -\\frac{ay}{\\sqrt{1 - x^2}} \\implies (1 - x^2)(y')^2 = a^2 y^2$. Differentiating again with respect to $x$: $(1 - x^2)(2y'y'') - 2x(y')^2 = 2a^2 y y'$. Dividing by $2y'$ yields $(1 - x^2)\\frac{d^2y}{dx^2} - x\\frac{dy}{dx} = a^2 y$.",
    difficulty: "Moderate",
    topic: "Second Order Derivatives",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-05-14",
    subject: "mathematics",
    chapterId: "math-5",
    question: "The derivative of $\\sec^{-1}\\left(\\frac{1}{2x^2 - 1}\\right)$ with respect to $\\sqrt{1 - x^2}$ at $x = \\frac{1}{2}$ is:",
    options: ["$-4$", "$4$", "$2$", "$-2$"],
    correctIndex: 1,
    explanation: "Let $u = \\sec^{-1}\\left(\\frac{1}{2x^2 - 1}\\right)$ and $v = \\sqrt{1 - x^2}$. For $x \\in \\left(0, \\frac{1}{\\sqrt{2}}\\right)$ (which includes $x = \\frac{1}{2}$), setting $x = \\cos\\theta$ with $\\theta \\in \\left(\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right)$ gives $u = \\cos^{-1}(\\cos 2\\theta) = 2\\theta = 2\\cos^{-1} x$. Thus $\\frac{du}{dx} = -\\frac{2}{\\sqrt{1 - x^2}}$ and $\\frac{dv}{dx} = -\\frac{x}{\\sqrt{1 - x^2}}$, so $\\frac{du}{dv} = \\frac{2}{x} = 4$ at $x = \\frac{1}{2}$.",
    difficulty: "Tricky",
    topic: "Parametric Derivatives",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-05-15",
    subject: "mathematics",
    chapterId: "math-5",
    question: "Let $f(x) = [x] + |1 - x|$ for $x \\in (-1, 3)$, where $[x]$ denotes the greatest integer function. The number of points in $(-1, 3)$ where $f(x)$ is discontinuous is:",
    options: ["$1$", "$2$", "$3$", "$4$"],
    correctIndex: 2,
    explanation: "The function $|1 - x|$ is continuous everywhere on $\\mathbb{R}$, while $[x]$ has jump discontinuities at every integer. In the open interval $(-1, 3)$, the integers are $0, 1, 2$. Therefore $f(x)$ is discontinuous at $3$ points.",
    difficulty: "Tricky",
    topic: "Continuity at a Point",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-05-16",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = (\\cos x)^{(\\cos x)^{(\\cos x)^{\\dots \\infty}}}$ for $0 < x < \\frac{\\pi}{2}$, then $\\frac{dy}{dx}$ equals:",
    options: [
      "$-\\frac{y^2 \\tan x}{1 - y\\log_e(\\cos x)}$",
      "$\\frac{y^2 \\tan x}{1 - y\\log_e(\\cos x)}$",
      "$-\\frac{y \\tan x}{1 - y\\log_e(\\cos x)}$",
      "$-\\frac{y^2 \\cot x}{1 + y\\log_e(\\cos x)}$"
    ],
    correctIndex: 0,
    explanation: "We can write $y = (\\cos x)^y$, so $\\log_e y = y\\log_e(\\cos x)$. Differentiating both sides with respect to $x$ gives $\\frac{1}{y}\\frac{dy}{dx} = \\frac{dy}{dx}\\log_e(\\cos x) - y\\tan x \\implies \\frac{dy}{dx}\\left(\\frac{1 - y\\log_e(\\cos x)}{y}\\right) = -y\\tan x$, which yields $\\frac{dy}{dx} = -\\frac{y^2 \\tan x}{1 - y\\log_e(\\cos x)}$.",
    difficulty: "Tricky",
    topic: "Logarithmic Differentiation",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 6: Application of Derivatives (math-6)
  // ==========================================
  {
    id: "OUT-MATH-06-07",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The radius of a circle is increasing at a uniform rate of $3\\text{ cm/s}$. At the instant when the radius is $10\\text{ cm}$, the rate of increase of its area is:",
    options: [
      "$30\\pi\\text{ cm}^2/\\text{s}$",
      "$60\\pi\\text{ cm}^2/\\text{s}$",
      "$20\\pi\\text{ cm}^2/\\text{s}$",
      "$100\\pi\\text{ cm}^2/\\text{s}$"
    ],
    correctIndex: 1,
    explanation: "The area is $A = \\pi r^2$, so $\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}$. Substituting $r = 10\\text{ cm}$ and $\\frac{dr}{dt} = 3\\text{ cm/s}$ gives $\\frac{dA}{dt} = 2\\pi(10)(3) = 60\\pi\\text{ cm}^2/\\text{s}$.",
    difficulty: "Easy",
    topic: "Rate of Change",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-06-08",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The total cost $C(x)$ in rupees associated with the production of $x$ units of an item is given by $C(x) = 0.005x^3 - 0.02x^2 + 30x + 5000$. The marginal cost when $3$ units are produced is:",
    options: ["₹$30.15$", "₹$30.02$", "₹$30.135$", "₹$30.015$"],
    correctIndex: 3,
    explanation: "Marginal cost is $C'(x) = 0.015x^2 - 0.04x + 30$. At $x = 3$, $C'(3) = 0.015(9) - 0.04(3) + 30 = 0.135 - 0.12 + 30 = 30.015$, i.e., ₹$30.015$.",
    difficulty: "Easy",
    topic: "Rate of Change",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-06-09",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = 2x^3 - 3x^2 - 12x + 4$ is strictly decreasing on the interval:",
    options: ["$(-1, 2)$", "$(-\\infty, -1)$", "$(2, \\infty)$", "$(-2, 1)$"],
    correctIndex: 0,
    explanation: "Differentiating gives $f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1)$. We have $f'(x) < 0$ when $x \\in (-1, 2)$, so $f$ is strictly decreasing on $(-1, 2)$.",
    difficulty: "Easy",
    topic: "Increasing & Decreasing Functions",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-06-10",
    subject: "mathematics",
    chapterId: "math-6",
    question: "Water is poured at a constant rate of $5\\text{ m}^3/\\text{h}$ into an inverted right circular conical tank whose semi-vertical angle is $\\tan^{-1}(0.5)$. When the depth of water is $4\\text{ m}$, the rate at which the water level is rising is:",
    options: [
      "$\\frac{5}{\\pi}\\text{ m/h}$",
      "$\\frac{5}{16\\pi}\\text{ m/h}$",
      "$\\frac{5}{4\\pi}\\text{ m/h}$",
      "$\\frac{4}{5\\pi}\\text{ m/h}$"
    ],
    correctIndex: 2,
    explanation: "Here $\\frac{r}{h} = \\tan\\alpha = 0.5 \\implies r = \\frac{h}{2}$. Thus $V = \\frac{1}{3}\\pi r^2 h = \\frac{\\pi}{12}h^3$, and $\\frac{dV}{dt} = \\frac{\\pi}{4}h^2\\frac{dh}{dt}$. With $\\frac{dV}{dt} = 5$ and $h = 4$, we get $5 = 4\\pi\\frac{dh}{dt} \\implies \\frac{dh}{dt} = \\frac{5}{4\\pi}\\text{ m/h}$.",
    difficulty: "Moderate",
    topic: "Rate of Change",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-06-11",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The maximum value of $f(x) = \\frac{\\log_e x}{x}$ for $x > 0$ is:",
    options: ["$e$", "$\\frac{1}{e}$", "$1$", "$\\frac{2}{e}$"],
    correctIndex: 1,
    explanation: "We have $f'(x) = \\frac{1 - \\log_e x}{x^2} = 0 \\implies x = e$. Since $f'(x) > 0$ for $0 < x < e$ and $f'(x) < 0$ for $x > e$, $f$ attains its maximum at $x = e$, with maximum value $f(e) = \\frac{1}{e}$.",
    difficulty: "Moderate",
    topic: "Maxima & Minima",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-06-12",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = \\frac{4\\sin x}{2 + \\cos x} - x$ is increasing on the interval:",
    options: [
      "$\\left[\\frac{\\pi}{2}, \\pi\\right]$",
      "$\\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right]$",
      "$\\left[\\pi, \\frac{3\\pi}{2}\\right]$",
      "$\\left[0, \\frac{\\pi}{2}\\right]$"
    ],
    correctIndex: 3,
    explanation: "Differentiating gives $f'(x) = \\frac{4\\cos x(2 + \\cos x) + 4\\sin^2 x}{(2 + \\cos x)^2} - 1 = \\frac{8\\cos x + 4 - (4 + 4\\cos x + \\cos^2 x)}{(2 + \\cos x)^2} = \\frac{\\cos x(4 - \\cos x)}{(2 + \\cos x)^2}$. Since $4 - \\cos x > 0$, $f'(x) \\ge 0 \\iff \\cos x \\ge 0$, which holds on $\\left[0, \\frac{\\pi}{2}\\right]$.",
    difficulty: "Moderate",
    topic: "Increasing & Decreasing Functions",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-06-13",
    subject: "mathematics",
    chapterId: "math-6",
    question: "An open-top box with a square base is to be constructed from a cardboard sheet of area $c^2$. The maximum possible volume of the box is:",
    options: [
      "$\\frac{c^3}{6\\sqrt{3}}$",
      "$\\frac{c^3}{3\\sqrt{3}}$",
      "$\\frac{c^3}{12\\sqrt{3}}$",
      "$\\frac{c^3}{4\\sqrt{3}}$"
    ],
    correctIndex: 0,
    explanation: "Let base side be $x$ and height be $h$. Then $x^2 + 4xh = c^2 \\implies h = \\frac{c^2 - x^2}{4x}$, so volume $V(x) = x^2 h = \\frac{c^2 x - x^3}{4}$. Setting $V'(x) = \\frac{c^2 - 3x^2}{4} = 0$ gives $x = \\frac{c}{\\sqrt{3}}$ (where $V''(x) < 0$). Thus $V_{\\max} = \\frac{1}{4}\\left(\\frac{c^3}{\\sqrt{3}} - \\frac{c^3}{3\\sqrt{3}}\\right) = \\frac{c^3}{6\\sqrt{3}}$.",
    difficulty: "Moderate",
    topic: "Maxima & Minima",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-06-14",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The semi-vertical angle of a right circular cone of given slant height $l$ and maximum volume is:",
    options: [
      "$\\tan^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right)$",
      "$\\frac{\\pi}{4}$",
      "$\\tan^{-1}(\\sqrt{2})$",
      "$\\cos^{-1}\\left(\\frac{1}{3}\\right)$"
    ],
    correctIndex: 2,
    explanation: "With semi-vertical angle $\\theta$, $r = l\\sin\\theta$ and $h = l\\cos\\theta$, so $V = \\frac{1}{3}\\pi l^3 \\sin^2\\theta\\cos\\theta = \\frac{1}{3}\\pi l^3(\\cos\\theta - \\cos^3\\theta)$. Setting $\\frac{dV}{d\\theta} = \\frac{1}{3}\\pi l^3(-\\sin\\theta + 3\\cos^2\\theta\\sin\\theta) = 0$ for $\\theta \\in \\left(0, \\frac{\\pi}{2}\\right)$ gives $\\cos\\theta = \\frac{1}{\\sqrt{3}}$, hence $\\tan\\theta = \\sqrt{2}$ and $\\theta = \\tan^{-1}(\\sqrt{2})$.",
    difficulty: "Tricky",
    topic: "Maxima & Minima",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-06-15",
    subject: "mathematics",
    chapterId: "math-6",
    question: "If $f(x) = x^3 + ax^2 + bx + c$ has a local maximum at $x = -1$ and a local minimum at $x = 3$, then the ordered pair $(a, b)$ is:",
    options: ["$(3, -9)$", "$(-3, -9)$", "$(-3, 9)$", "$(3, 9)$"],
    correctIndex: 1,
    explanation: "Here $f'(x) = 3x^2 + 2ax + b$. Since $x = -1$ and $x = 3$ are roots of $f'(x) = 0$, the sum of roots is $-1 + 3 = -\\frac{2a}{3} \\implies a = -3$, and the product of roots is $(-1)(3) = \\frac{b}{3} \\implies b = -9$. Also $f''(-1) = -12 < 0$ and $f''(3) = 12 > 0$, confirming the extrema.",
    difficulty: "Tricky",
    topic: "Maxima & Minima",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-06-16",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The sum of the absolute maximum and absolute minimum values of $f(x) = \\sin x + \\frac{1}{2}\\cos 2x$ on $\\left[0, \\frac{\\pi}{2}\\right]$ is:",
    options: ["$1$", "$\\frac{3}{4}$", "$\\frac{3}{2}$", "$\\frac{5}{4}$"],
    correctIndex: 3,
    explanation: "Setting $f'(x) = \\cos x - \\sin 2x = \\cos x(1 - 2\\sin x) = 0$ on $\\left[0, \\frac{\\pi}{2}\\right]$ gives $x = \\frac{\\pi}{6}$ and $x = \\frac{\\pi}{2}$. Evaluating at endpoints and critical points: $f(0) = \\frac{1}{2}$, $f\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4}$, and $f\\left(\\frac{\\pi}{2}\\right) = 1 - \\frac{1}{2} = \\frac{1}{2}$. Thus the sum is $\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}$.",
    difficulty: "Tricky",
    topic: "Absolute Extrema",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 7: Integrals (math-7)
  // ==========================================
  {
    id: "OUT-MATH-07-07",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{1 + \\tan^2 x}{1 + \\cot^2 x}\\,dx$ is equal to:",
    options: [
      "$\\tan x - x + C$",
      "$\\tan x + x + C$",
      "$\\sec^2 x - x + C$",
      "$\\cot x - x + C$"
    ],
    correctIndex: 0,
    explanation: "Using $1 + \\tan^2 x = \\sec^2 x$ and $1 + \\cot^2 x = \\operatorname{cosec}^2 x$, the integrand becomes $\\frac{\\sec^2 x}{\\operatorname{cosec}^2 x} = \\tan^2 x = \\sec^2 x - 1$. Integrating gives $\\tan x - x + C$.",
    difficulty: "Easy",
    topic: "Standard Integrals",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-07-08",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For $x > 1$, the integral $\\int \\frac{dx}{x\\log_e x}$ equals:",
    options: [
      "$\\frac{(\\log_e x)^2}{2} + C$",
      "$-\\frac{1}{(\\log_e x)^2} + C$",
      "$\\log_e(\\log_e x) + C$",
      "$\\log_e x + C$"
    ],
    correctIndex: 2,
    explanation: "Put $t = \\log_e x$, so $dt = \\frac{1}{x}\\,dx$. Then $\\int \\frac{dx}{x\\log_e x} = \\int \\frac{dt}{t} = \\log_e |t| + C = \\log_e(\\log_e x) + C$ for $x > 1$.",
    difficulty: "Easy",
    topic: "Integration by Substitution",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-07-09",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of the definite integral $\\int_0^2 \\frac{x}{x^2 + 1}\\,dx$ is:",
    options: ["$\\log_e 5$", "$\\frac{1}{2}\\log_e 5$", "$2\\log_e 5$", "$\\frac{1}{2}\\log_e 4$"],
    correctIndex: 1,
    explanation: "Let $t = x^2 + 1$, so $x\\,dx = \\frac{1}{2}\\,dt$. As $x$ goes from $0$ to $2$, $t$ goes from $1$ to $5$. Thus $\\int_1^5 \\frac{1}{2t}\\,dt = \\frac{1}{2}[\\log_e t]_1^5 = \\frac{1}{2}\\log_e 5$.",
    difficulty: "Easy",
    topic: "Definite Integrals",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-07-10",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{e^x(1 + x)}{\\cos^2(x e^x)}\\,dx$ is equal to:",
    options: [
      "$-\\cot(x e^x) + C$",
      "$\\tan(e^x) + C$",
      "$\\sec(x e^x) + C$",
      "$\\tan(x e^x) + C$"
    ],
    correctIndex: 3,
    explanation: "Put $t = x e^x$, so $dt = (e^x + x e^x)\\,dx = e^x(1 + x)\\,dx$. The integral becomes $\\int \\sec^2 t\\,dt = \\tan t + C = \\tan(x e^x) + C$.",
    difficulty: "Moderate",
    topic: "Integration by Substitution",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-07-11",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of the definite integral $\\int_{-\\pi/2}^{\\pi/2} \\frac{\\cos x}{1 + e^x}\\,dx$ is:",
    options: ["$1$", "$2$", "$0$", "$\\frac{\\pi}{2}$"],
    correctIndex: 0,
    explanation: "Let $I = \\int_{-\\pi/2}^{\\pi/2} \\frac{\\cos x}{1 + e^x}\\,dx$. Replacing $x$ by $-x$ gives $I = \\int_{-\\pi/2}^{\\pi/2} \\frac{\\cos x}{1 + e^{-x}}\\,dx = \\int_{-\\pi/2}^{\\pi/2} \\frac{e^x \\cos x}{1 + e^x}\\,dx$. Adding both expressions gives $2I = \\int_{-\\pi/2}^{\\pi/2} \\cos x\\,dx = [\\sin x]_{-\\pi/2}^{\\pi/2} = 2$, so $I = 1$.",
    difficulty: "Moderate",
    topic: "Properties of Definite Integrals",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-07-12",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{x^2}{(x^2 + 1)(x^2 + 4)}\\,dx$ equals:",
    options: [
      "$\\frac{4}{3}\\tan^{-1}\\left(\\frac{x}{2}\\right) - \\frac{1}{3}\\tan^{-1} x + C$",
      "$\\frac{1}{3}\\tan^{-1} x - \\frac{2}{3}\\tan^{-1}\\left(\\frac{x}{2}\\right) + C$",
      "$\\frac{2}{3}\\tan^{-1}\\left(\\frac{x}{2}\\right) - \\frac{1}{3}\\tan^{-1} x + C$",
      "$\\frac{2}{3}\\tan^{-1}\\left(\\frac{x}{2}\\right) + \\frac{1}{3}\\tan^{-1} x + C$"
    ],
    correctIndex: 2,
    explanation: "Using partial fractions in $x^2$, $\\frac{x^2}{(x^2 + 1)(x^2 + 4)} = \\frac{4/3}{x^2 + 4} - \\frac{1/3}{x^2 + 1}$. Integrating term-by-term gives $\\frac{4}{3} \\cdot \\frac{1}{2}\\tan^{-1}\\left(\\frac{x}{2}\\right) - \\frac{1}{3}\\tan^{-1} x + C = \\frac{2}{3}\\tan^{-1}\\left(\\frac{x}{2}\\right) - \\frac{1}{3}\\tan^{-1} x + C$.",
    difficulty: "Moderate",
    topic: "Partial Fractions",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-07-13",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{dx}{\\sin x + \\sqrt{3}\\cos x}$ is equal to:",
    options: [
      "$\\log_e\\left|\\tan\\left(\\frac{x}{2} + \\frac{\\pi}{6}\\right)\\right| + C$",
      "$\\frac{1}{2}\\log_e\\left|\\tan\\left(\\frac{x}{2} + \\frac{\\pi}{6}\\right)\\right| + C$",
      "$\\frac{1}{2}\\log_e\\left|\\tan\\left(\\frac{x}{2} + \\frac{\\pi}{3}\\right)\\right| + C$",
      "$\\frac{1}{2}\\log_e\\left|\\sec\\left(x + \\frac{\\pi}{3}\\right) + \\tan\\left(x + \\frac{\\pi}{3}\\right)\\right| + C$"
    ],
    correctIndex: 1,
    explanation: "Write $\\sin x + \\sqrt{3}\\cos x = 2\\left(\\frac{1}{2}\\sin x + \\frac{\\sqrt{3}}{2}\\cos x\\right) = 2\\sin\\left(x + \\frac{\\pi}{3}\\right)$. Thus the integral is $\\frac{1}{2}\\int \\operatorname{cosec}\\left(x + \\frac{\\pi}{3}\\right)\\,dx = \\frac{1}{2}\\log_e\\left|\\tan\\left(\\frac{x}{2} + \\frac{\\pi}{6}\\right)\\right| + C$.",
    difficulty: "Moderate",
    topic: "Trigonometric Integrals",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-07-14",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_0^{\\pi} \\frac{x\\tan x}{\\sec x + \\tan x}\\,dx$ is:",
    options: [
      "$\\pi(\\pi - 2)$",
      "$\\frac{\\pi(\\pi + 2)}{2}$",
      "$\\frac{\\pi^2}{2}$",
      "$\\frac{\\pi(\\pi - 2)}{2}$"
    ],
    correctIndex: 3,
    explanation: "Let $I = \\int_0^{\\pi} \\frac{x\\tan x}{\\sec x + \\tan x}\\,dx$. Using $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$, we get $I = \\int_0^{\\pi} \\frac{(\\pi - x)\\tan x}{\\sec x + \\tan x}\\,dx$. Adding gives $2I = \\pi\\int_0^{\\pi} \\frac{\\tan x}{\\sec x + \\tan x}\\,dx = \\pi\\int_0^{\\pi} \\tan x(\\sec x - \\tan x)\\,dx = \\pi[\\sec x - \\tan x + x]_0^{\\pi} = \\pi(\\pi - 2)$, so $I = \\frac{\\pi(\\pi - 2)}{2}$.",
    difficulty: "Tricky",
    topic: "Properties of Definite Integrals",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-07-15",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_0^{3/2} |x\\sin(\\pi x)|\\,dx$ is:",
    options: [
      "$\\frac{2\\pi + 1}{\\pi^2}$",
      "$\\frac{2\\pi - 1}{\\pi^2}$",
      "$\\frac{1}{\\pi} + \\frac{1}{\\pi^2}$",
      "$\\frac{3\\pi + 1}{\\pi^2}$"
    ],
    correctIndex: 0,
    explanation: "Since $\\sin(\\pi x) \\ge 0$ on $[0, 1]$ and $\\sin(\\pi x) \\le 0$ on $[1, 3/2]$, the integral splits as $\\int_0^1 x\\sin(\\pi x)\\,dx - \\int_1^{3/2} x\\sin(\\pi x)\\,dx$. Using $F(x) = -\\frac{x\\cos(\\pi x)}{\\pi} + \\frac{\\sin(\\pi x)}{\\pi^2}$, we get $[F(1) - F(0)] + [F(1) - F(3/2)] = \\frac{1}{\\pi} + \\left(\\frac{1}{\\pi} + \\frac{1}{\\pi^2}\\right) = \\frac{2\\pi + 1}{\\pi^2}$.",
    difficulty: "Tricky",
    topic: "Integration by Parts",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-07-16",
    subject: "mathematics",
    chapterId: "math-7",
    question: "For a constant $\\alpha$, the indefinite integral $\\int \\frac{\\sin x}{\\sin(x - \\alpha)}\\,dx$ is equal to:",
    options: [
      "$x\\sin\\alpha + \\cos\\alpha\\log_e|\\sin(x - \\alpha)| + C$",
      "$x\\cos\\alpha - \\sin\\alpha\\log_e|\\sin(x - \\alpha)| + C$",
      "$x\\cos\\alpha + \\sin\\alpha\\log_e|\\sin(x - \\alpha)| + C$",
      "$x\\cos\\alpha + \\sin\\alpha\\log_e|\\cos(x - \\alpha)| + C$"
    ],
    correctIndex: 2,
    explanation: "Writing $\\sin x = \\sin((x - \\alpha) + \\alpha) = \\sin(x - \\alpha)\\cos\\alpha + \\cos(x - \\alpha)\\sin\\alpha$, the integrand becomes $\\cos\\alpha + \\sin\\alpha\\cot(x - \\alpha)$. Integrating gives $x\\cos\\alpha + \\sin\\alpha\\log_e|\\sin(x - \\alpha)| + C$.",
    difficulty: "Tricky",
    topic: "Integration by Substitution",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 8: Application of Integrals (math-8)
  // ==========================================
  {
    id: "OUT-MATH-08-07",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curve $y^2 = 9x$, the $x$-axis, and the lines $x = 1$ and $x = 4$ in the first quadrant is (in sq. units):",
    options: ["$7$", "$14$", "$28$", "$21$"],
    correctIndex: 1,
    explanation: "In the first quadrant, $y = 3\\sqrt{x}$. The required area is $\\int_1^4 3\\sqrt{x}\\,dx = 3 \\cdot \\frac{2}{3}\\left[x^{3/2}\\right]_1^4 = 2(8 - 1) = 14$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-08-08",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The total area enclosed by the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ is (in sq. units):",
    options: ["$6\\pi$", "$24\\pi$", "$144\\pi$", "$12\\pi$"],
    correctIndex: 3,
    explanation: "For the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ with $a = 4$ and $b = 3$, the enclosed area is $\\pi ab = \\pi(4)(3) = 12\\pi$ sq. units.",
    difficulty: "Easy",
    topic: "Ellipse & Circle Area",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-08-09",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curve $y = e^x$, the $x$-axis, and the ordinates $x = 0$ and $x = 1$ is (in sq. units):",
    options: ["$e - 1$", "$e$", "$e + 1$", "$1$"],
    correctIndex: 0,
    explanation: "The area is $\\int_0^1 e^x\\,dx = [e^x]_0^1 = e^1 - e^0 = e - 1$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-08-10",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the parabola $y^2 = 4x$ and the line $y = 2x$ is (in sq. units):",
    options: ["$\\frac{2}{3}$", "$\\frac{4}{3}$", "$\\frac{1}{3}$", "$\\frac{1}{6}$"],
    correctIndex: 2,
    explanation: "Solving $(2x)^2 = 4x$ gives intersection points at $x = 0$ and $x = 1$. The enclosed area is $\\int_0^1 (2\\sqrt{x} - 2x)\\,dx = \\left[\\frac{4}{3}x^{3/2} - x^2\\right]_0^1 = \\frac{4}{3} - 1 = \\frac{1}{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-08-11",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curve $y = x^2 + 2$, the $x$-axis, and the lines $x = 0$ and $x = 3$ is (in sq. units):",
    options: ["$9$", "$15$", "$12$", "$18$"],
    correctIndex: 1,
    explanation: "The required area is $\\int_0^3 (x^2 + 2)\\,dx = \\left[\\frac{x^3}{3} + 2x\\right]_0^3 = 9 + 6 = 15$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Under Simple Curves",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-08-12",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the parabola $x^2 = y$ and the curve $y = |x|$ is (in sq. units):",
    options: ["$\\frac{1}{6}$", "$\\frac{2}{3}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$"],
    correctIndex: 3,
    explanation: "By symmetry about the $y$-axis, the area is twice the area in the first quadrant bounded by $y = x$ and $y = x^2$ from $x = 0$ to $x = 1$: $2\\int_0^1 (x - x^2)\\,dx = 2\\left(\\frac{1}{2} - \\frac{1}{3}\\right) = \\frac{1}{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-08-13",
    subject: "mathematics",
    chapterId: "math-8",
    question: "Using integration, the area of the triangle whose vertices are $A(1, 0)$, $B(2, 2)$, and $C(3, 1)$ is (in sq. units):",
    options: ["$\\frac{3}{2}$", "$3$", "$\\frac{5}{2}$", "$2$"],
    correctIndex: 0,
    explanation: "The lines $AB$, $BC$, and $AC$ have equations $y = 2(x - 1)$, $y = 4 - x$, and $y = \\frac{1}{2}(x - 1)$ respectively. The area is $\\int_1^2 2(x - 1)\\,dx + \\int_2^3 (4 - x)\\,dx - \\int_1^3 \\frac{1}{2}(x - 1)\\,dx = 1 + \\frac{3}{2} - 1 = \\frac{3}{2}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Under Simple Curves",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-08-14",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region $\\{(x, y) : 0 \\le y \\le x^2 + 1,\\ 0 \\le y \\le x + 1,\\ 0 \\le x \\le 2\\}$ is (in sq. units):",
    options: ["$\\frac{19}{6}$", "$\\frac{17}{6}$", "$\\frac{23}{6}$", "$\\frac{25}{6}$"],
    correctIndex: 2,
    explanation: "The curves $y = x^2 + 1$ and $y = x + 1$ intersect at $x = 0$ and $x = 1$. On $[0, 1]$, $x^2 + 1 \\le x + 1$; on $[1, 2]$, $x + 1 \\le x^2 + 1$. Thus the area is $\\int_0^1 (x^2 + 1)\\,dx + \\int_1^2 (x + 1)\\,dx = \\frac{4}{3} + \\frac{5}{2} = \\frac{23}{6}$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-08-15",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region common to the circles $x^2 + y^2 = 4$ and $(x - 2)^2 + y^2 = 4$ is (in sq. units):",
    options: [
      "$\\frac{4\\pi}{3} - \\sqrt{3}$",
      "$\\frac{8\\pi}{3} - 2\\sqrt{3}$",
      "$\\frac{8\\pi}{3} - \\sqrt{3}$",
      "$\\frac{8\\pi}{3} + 2\\sqrt{3}$"
    ],
    correctIndex: 1,
    explanation: "The circles intersect at $x = 1$, $y = \\pm\\sqrt{3}$. By symmetry across both $x = 1$ and the $x$-axis, the common area is $4\\int_1^2 \\sqrt{4 - x^2}\\,dx = 4\\left[\\frac{x}{2}\\sqrt{4 - x^2} + 2\\sin^{-1}\\left(\\frac{x}{2}\\right)\\right]_1^2 = 4\\left(\\pi - \\frac{\\sqrt{3}}{2} - \\frac{\\pi}{3}\\right) = \\frac{8\\pi}{3} - 2\\sqrt{3}$ sq. units.",
    difficulty: "Tricky",
    topic: "Ellipse & Circle Area",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-08-16",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curve $y = \\sqrt{16 - x^2}$, the $x$-axis, and the lines $x = 0$ and $x = 2$ is (in sq. units):",
    options: [
      "$2\\sqrt{3} + \\frac{2\\pi}{3}$",
      "$\\sqrt{3} + \\frac{4\\pi}{3}$",
      "$4\\sqrt{3} + \\frac{4\\pi}{3}$",
      "$2\\sqrt{3} + \\frac{4\\pi}{3}$"
    ],
    correctIndex: 3,
    explanation: "Evaluating the standard integral $\\int_0^2 \\sqrt{16 - x^2}\\,dx = \\left[\\frac{x}{2}\\sqrt{16 - x^2} + 8\\sin^{-1}\\left(\\frac{x}{4}\\right)\\right]_0^2 = \\sqrt{12} + 8\\left(\\frac{\\pi}{6}\\right) = 2\\sqrt{3} + \\frac{4\\pi}{3}$ sq. units.",
    difficulty: "Tricky",
    topic: "Ellipse & Circle Area",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 9: Differential Equations (math-9)
  // ==========================================
  {
    id: "OUT-MATH-09-07",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The order and degree of the differential equation $\\frac{d^3y}{dx^3} + 2\\left(\\frac{d^2y}{dx^2}\\right)^2 - \\frac{dy}{dx} + y = 0$ are respectively:",
    options: ["$3, 1$", "$3, 2$", "$2, 2$", "$1, 3$"],
    correctIndex: 0,
    explanation: "The highest-order derivative appearing in the equation is $\\frac{d^3y}{dx^3}$, so the order is $3$. Since the equation is a polynomial in derivatives and the highest power of $\\frac{d^3y}{dx^3}$ is $1$, the degree is $1$.",
    difficulty: "Easy",
    topic: "Order & Degree",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-09-08",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of the differential equation $\\frac{dy}{dx} = \\frac{1 - \\cos x}{1 + \\cos x}$ is:",
    options: [
      "$y = \\tan\\frac{x}{2} - x + C$",
      "$y = 2\\tan\\frac{x}{2} + x + C$",
      "$y = 2\\tan\\frac{x}{2} - x + C$",
      "$y = \\frac{1}{2}\\tan\\frac{x}{2} - x + C$"
    ],
    correctIndex: 2,
    explanation: "We have $\\frac{1 - \\cos x}{1 + \\cos x} = \\tan^2\\frac{x}{2} = \\sec^2\\frac{x}{2} - 1$. Integrating both sides with respect to $x$ yields $y = 2\\tan\\frac{x}{2} - x + C$.",
    difficulty: "Easy",
    topic: "Variable Separable",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-09-09",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The integrating factor of the linear differential equation $\\frac{dy}{dx} + y\\tan x = \\sec x$ $\\left(-\\frac{\\pi}{2} < x < \\frac{\\pi}{2}\\right)$ is:",
    options: ["$\\cos x$", "$\\sec x$", "$e^{\\tan x}$", "$\\sec^2 x$"],
    correctIndex: 1,
    explanation: "Here $P(x) = \\tan x$. The integrating factor is $e^{\\int \\tan x\\,dx} = e^{\\log_e(\\sec x)} = \\sec x$ (since $\\sec x > 0$ on $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$).",
    difficulty: "Easy",
    topic: "Linear Differential Equations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-09-10",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of the differential equation $\\log_e\\left(\\frac{dy}{dx}\\right) = 3x + 4y$ is:",
    options: [
      "$3e^{3x} + 4e^{-4y} = C$",
      "$4e^{3x} - 3e^{-4y} = C$",
      "$4e^{-3x} + 3e^{4y} = C$",
      "$4e^{3x} + 3e^{-4y} = C$"
    ],
    correctIndex: 3,
    explanation: "Exponentiating gives $\\frac{dy}{dx} = e^{3x + 4y} = e^{3x}e^{4y}$, so $e^{-4y}\\,dy = e^{3x}\\,dx$. Integrating both sides gives $-\\frac{e^{-4y}}{4} = \\frac{e^{3x}}{3} + C_1$, which rearranges to $4e^{3x} + 3e^{-4y} = C$.",
    difficulty: "Moderate",
    topic: "Variable Separable",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-09-11",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The integrating factor of the differential equation $(1 - y^2)\\frac{dx}{dy} + yx = ay$ ($-1 < y < 1$) is:",
    options: [
      "$\\frac{1}{\\sqrt{1 - y^2}}$",
      "$\\sqrt{1 - y^2}$",
      "$\\frac{1}{1 - y^2}$",
      "$1 - y^2$"
    ],
    correctIndex: 0,
    explanation: "Rewriting in standard linear form $\\frac{dx}{dy} + \\frac{y}{1 - y^2}x = \\frac{ay}{1 - y^2}$, we have $P(y) = \\frac{y}{1 - y^2}$. Then $\\int P(y)\\,dy = -\\frac{1}{2}\\log_e(1 - y^2)$, so the integrating factor is $e^{-\\frac{1}{2}\\log_e(1 - y^2)} = \\frac{1}{\\sqrt{1 - y^2}}$.",
    difficulty: "Moderate",
    topic: "Linear Differential Equations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-09-12",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The particular solution of $\\frac{dy}{dx} = y\\tan x$, given that $y = 1$ when $x = 0$, is:",
    options: ["$y = \\cos x$", "$y = \\tan x$", "$y = \\sec x$", "$y = e^{\\tan x}$"],
    correctIndex: 2,
    explanation: "Separating variables gives $\\frac{dy}{y} = \\tan x\\,dx$, so $\\log_e|y| = \\log_e|\\sec x| + \\log_e C \\implies y = C\\sec x$. Using $y(0) = 1$, we find $C = 1$, giving $y = \\sec x$.",
    difficulty: "Moderate",
    topic: "Variable Separable",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-09-13",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of the differential equation $(x + y)\\frac{dy}{dx} = 1$ is:",
    options: [
      "$x + y + 1 = C e^{-y}$",
      "$x + y + 1 = C e^y$",
      "$x - y - 1 = C e^y$",
      "$x + y - 1 = C e^y$"
    ],
    correctIndex: 1,
    explanation: "Writing $\\frac{dx}{dy} - x = y$, the integrating factor is $e^{-y}$. Multiplying by $e^{-y}$ and integrating gives $x e^{-y} = \\int y e^{-y}\\,dy = -(y + 1)e^{-y} + C$, hence $x + y + 1 = C e^y$.",
    difficulty: "Moderate",
    topic: "Linear Differential Equations",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-09-14",
    subject: "mathematics",
    chapterId: "math-9",
    question: "Let $y(x)$ ($y \\ge 0$) be the solution of $(x^2 + y^2)\\,dx - 2xy\\,dy = 0$ passing through $(1, 0)$. Then $y(2)$ is equal to:",
    options: ["$1$", "$2$", "$\\sqrt{3}$", "$\\sqrt{2}$"],
    correctIndex: 3,
    explanation: "Setting $y = vx$ in the homogeneous equation $\\frac{dy}{dx} = \\frac{x^2 + y^2}{2xy}$ gives $v + x\\frac{dv}{dx} = \\frac{1 + v^2}{2v} \\implies \\frac{2v}{1 - v^2}\\,dv = \\frac{dx}{x}$. Integrating yields $|x(1 - v^2)| = C$, or $\\left|\\frac{x^2 - y^2}{x}\\right| = C$. Passing through $(1, 0)$ gives $C = 1$, so $x^2 - y^2 = x$. At $x = 2$, $4 - y^2 = 2 \\implies y(2) = \\sqrt{2}$.",
    difficulty: "Tricky",
    topic: "Homogeneous Differential Equations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-09-15",
    subject: "mathematics",
    chapterId: "math-9",
    question: "If $y(x)$ satisfies $\\frac{dy}{dx} + \\frac{y}{x} = \\sin x$ ($x > 0$) with $y(\\pi) = 0$, then $y\\left(\\frac{\\pi}{2}\\right)$ equals:",
    options: [
      "$\\frac{2(1 - \\pi)}{\\pi}$",
      "$\\frac{2(1 + \\pi)}{\\pi}$",
      "$\\frac{1 - \\pi}{\\pi}$",
      "$\\frac{2}{\\pi}$"
    ],
    correctIndex: 0,
    explanation: "The integrating factor is $e^{\\int \\frac{1}{x}\\,dx} = x$, so $\\frac{d}{dx}(xy) = x\\sin x$. Integrating by parts gives $xy = -x\\cos x + \\sin x + C$. Since $y(\\pi) = 0$, $0 = \\pi + 0 + C \\implies C = -\\pi$. Evaluating at $x = \\frac{\\pi}{2}$ gives $\\frac{\\pi}{2}y\\left(\\frac{\\pi}{2}\\right) = 1 - \\pi \\implies y\\left(\\frac{\\pi}{2}\\right) = \\frac{2(1 - \\pi)}{\\pi}$.",
    difficulty: "Tricky",
    topic: "Linear Differential Equations",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-09-16",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The degrees of the differential equations $\\left(\\frac{d^2y}{dx^2}\\right)^2 + \\cos\\left(\\frac{dy}{dx}\\right) = 0$ and $\\left(\\frac{dy}{dx}\\right)^{1/2} + \\frac{d^2y}{dx^2} = 0$ are respectively:",
    options: [
      "$2$ and $2$",
      "Not defined and $1$",
      "Not defined and $2$",
      "$1$ and $2$"
    ],
    correctIndex: 2,
    explanation: "The first equation contains $\\cos\\left(\\frac{dy}{dx}\\right)$, so it is not a polynomial in derivatives; hence its degree is not defined. Rewriting the second equation as $\\left(\\frac{d^2y}{dx^2}\\right)^2 = \\frac{dy}{dx}$ eliminates fractional powers, giving a polynomial in derivatives of order $2$ and degree $2$.",
    difficulty: "Tricky",
    topic: "Order & Degree",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 10: Vector Algebra (math-10)
  // ==========================================
  {
    id: "OUT-MATH-10-07",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The value of $\\lambda$ for which the vectors $3\\hat{i} - 6\\hat{j} + \\hat{k}$ and $2\\hat{i} - 4\\hat{j} + \\lambda\\hat{k}$ are parallel is:",
    options: ["$\\frac{3}{2}$", "$\\frac{2}{3}$", "$-\\frac{2}{3}$", "$6$"],
    correctIndex: 1,
    explanation: "Two vectors are parallel if their corresponding components are proportional: $\\frac{2}{3} = \\frac{-4}{-6} = \\frac{\\lambda}{1} \\implies \\lambda = \\frac{2}{3}$.",
    difficulty: "Easy",
    topic: "Collinear & Parallel Vectors",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-10-08",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The value of $\\hat{i} \\cdot (\\hat{j} \\times \\hat{k}) + \\hat{j} \\cdot (\\hat{i} \\times \\hat{k}) + \\hat{k} \\cdot (\\hat{i} \\times \\hat{j})$ is:",
    options: ["$0$", "$-1$", "$3$", "$1$"],
    correctIndex: 3,
    explanation: "Since $\\hat{j} \\times \\hat{k} = \\hat{i}$, $\\hat{i} \\times \\hat{k} = -\\hat{j}$, and $\\hat{i} \\times \\hat{j} = \\hat{k}$, the expression evaluates to $\\hat{i}\\cdot\\hat{i} + \\hat{j}\\cdot(-\\hat{j}) + \\hat{k}\\cdot\\hat{k} = 1 - 1 + 1 = 1$.",
    difficulty: "Easy",
    topic: "Dot & Cross Product",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-10-09",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $|\\vec{a}| = 4$ and $-3 \\le \\lambda \\le 2$, then the range of $|\\lambda\\vec{a}|$ is:",
    options: ["$[0, 12]$", "$[-12, 8]$", "$[8, 12]$", "$[0, 8]$"],
    correctIndex: 0,
    explanation: "We have $|\\lambda\\vec{a}| = |\\lambda||\\vec{a}| = 4|\\lambda|$. For $\\lambda \\in [-3, 2]$, $|\\lambda|$ ranges from $0$ to $3$, so $|\\lambda\\vec{a}| \\in [0, 12]$.",
    difficulty: "Easy",
    topic: "Magnitude of Vectors",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-10-10",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a} = \\hat{i} + \\hat{j} + \\hat{k}$ and $\\vec{b} = \\hat{j} - \\hat{k}$, then the vector $\\vec{c}$ satisfying $\\vec{a} \\times \\vec{c} = \\vec{b}$ and $\\vec{a} \\cdot \\vec{c} = 3$ is:",
    options: [
      "$\\frac{2}{3}\\hat{i} + \\frac{5}{3}\\hat{j} + \\frac{2}{3}\\hat{k}$",
      "$\\frac{5}{3}\\hat{i} - \\frac{2}{3}\\hat{j} + \\frac{2}{3}\\hat{k}$",
      "$\\frac{5}{3}\\hat{i} + \\frac{2}{3}\\hat{j} + \\frac{2}{3}\\hat{k}$",
      "$2\\hat{i} + \\frac{1}{2}\\hat{j} + \\frac{1}{2}\\hat{k}$"
    ],
    correctIndex: 2,
    explanation: "Let $\\vec{c} = x\\hat{i} + y\\hat{j} + z\\hat{k}$. From $\\vec{a} \\times \\vec{c} = (z - y)\\hat{i} + (x - z)\\hat{j} + (y - x)\\hat{k} = \\hat{j} - \\hat{k}$, we get $y = z$ and $x = z + 1$. Substituting into $\\vec{a}\\cdot\\vec{c} = x + y + z = 3$ gives $3z + 1 = 3 \\implies z = \\frac{2}{3}$, $y = \\frac{2}{3}$, $x = \\frac{5}{3}$.",
    difficulty: "Moderate",
    topic: "Dot & Cross Product",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-10-11",
    subject: "mathematics",
    chapterId: "math-10",
    question: "Let $\\vec{a} = 3\\hat{i} + 2\\hat{j} + 2\\hat{k}$ and $\\vec{b} = \\hat{i} + 2\\hat{j} - 2\\hat{k}$. A unit vector perpendicular to both $\\vec{a} + \\vec{b}$ and $\\vec{a} - \\vec{b}$ has direction cosines:",
    options: [
      "$\\left(\\frac{2}{3}, \\frac{2}{3}, -\\frac{1}{3}\\right)$",
      "$\\left(\\frac{2}{3}, -\\frac{2}{3}, -\\frac{1}{3}\\right)$",
      "$\\left(\\frac{1}{3}, -\\frac{2}{3}, -\\frac{2}{3}\\right)$",
      "$\\left(\\frac{2}{3}, -\\frac{1}{3}, -\\frac{2}{3}\\right)$"
    ],
    correctIndex: 1,
    explanation: "Here $\\vec{a} + \\vec{b} = 4\\hat{i} + 4\\hat{j}$ and $\\vec{a} - \\vec{b} = 2\\hat{i} + 4\\hat{k}$. Their cross product is $(4\\hat{i} + 4\\hat{j}) \\times (2\\hat{i} + 4\\hat{k}) = 16\\hat{i} - 16\\hat{j} - 8\\hat{k} = 8(2\\hat{i} - 2\\hat{j} - \\hat{k})$. Dividing by its magnitude $8\\sqrt{4 + 4 + 1} = 24$ yields the unit vector $\\frac{2}{3}\\hat{i} - \\frac{2}{3}\\hat{j} - \\frac{1}{3}\\hat{k}$.",
    difficulty: "Moderate",
    topic: "Unit Vectors & Cross Product",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-10-12",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a} = 2\\hat{i} - \\hat{j} + \\hat{k}$, $\\vec{b} = \\hat{i} + \\hat{j} - 2\\hat{k}$, and $\\vec{c} = \\hat{i} + 3\\hat{j} - \\hat{k}$, then the value of $\\lambda$ such that $\\vec{a}$ is perpendicular to $\\lambda\\vec{b} + \\vec{c}$ is:",
    options: ["$2$", "$1$", "$-1$", "$-2$"],
    correctIndex: 3,
    explanation: "Perpendicularity requires $\\vec{a} \\cdot (\\lambda\\vec{b} + \\vec{c}) = 0$, i.e., $\\lambda(\\vec{a}\\cdot\\vec{b}) + \\vec{a}\\cdot\\vec{c} = 0$. Since $\\vec{a}\\cdot\\vec{b} = 2 - 1 - 2 = -1$ and $\\vec{a}\\cdot\\vec{c} = 2 - 3 - 1 = -2$, we obtain $-\\lambda - 2 = 0 \\implies \\lambda = -2$.",
    difficulty: "Moderate",
    topic: "Dot Product",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-10-13",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If two vectors $\\vec{a}$ and $\\vec{b}$ satisfy $|\\vec{a}| = 2$, $|\\vec{b}| = 3$, and $\\vec{a} \\cdot \\vec{b} = 4$, then $|\\vec{a} - \\vec{b}|$ equals:",
    options: ["$\\sqrt{5}$", "$\\sqrt{21}$", "$5$", "$\\sqrt{13}$"],
    correctIndex: 0,
    explanation: "Using $|\\vec{a} - \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 - 2(\\vec{a}\\cdot\\vec{b}) = 2^2 + 3^2 - 2(4) = 4 + 9 - 8 = 5$, we obtain $|\\vec{a} - \\vec{b}| = \\sqrt{5}$.",
    difficulty: "Moderate",
    topic: "Dot Product",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-10-14",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a}, \\vec{b}, \\vec{c}$ are unit vectors satisfying $|\\vec{a} - \\vec{b}|^2 + |\\vec{b} - \\vec{c}|^2 + |\\vec{c} - \\vec{a}|^2 = 9$, then $|2\\vec{a} + 5\\vec{b} + 5\\vec{c}|$ equals:",
    options: ["$1$", "$2$", "$3$", "$5$"],
    correctIndex: 2,
    explanation: "Expanding the sum gives $2(|\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2) - 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 6 - 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 9$, so $2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = -3$. Hence $|\\vec{a} + \\vec{b} + \\vec{c}|^2 = 3 - 3 = 0 \\implies \\vec{b} + \\vec{c} = -\\vec{a}$. Therefore $|2\\vec{a} + 5(\\vec{b} + \\vec{c})| = |-3\\vec{a}| = 3$.",
    difficulty: "Tricky",
    topic: "Dot Product",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-10-15",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $|\\vec{a}| = 3$, $|\\vec{b}| = 5$, $|\\vec{c}| = 4$, and $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$, then $|\\vec{a} \\times \\vec{b}|$ is equal to:",
    options: ["$6$", "$12$", "$15$", "$9$"],
    correctIndex: 1,
    explanation: "From $\\vec{a} + \\vec{b} = -\\vec{c}$, squaring both sides gives $|\\vec{a}|^2 + |\\vec{b}|^2 + 2(\\vec{a}\\cdot\\vec{b}) = |\\vec{c}|^2 \\implies 9 + 25 + 2(\\vec{a}\\cdot\\vec{b}) = 16 \\implies \\vec{a}\\cdot\\vec{b} = -9$. Then $|\\vec{a} \\times \\vec{b}| = \\sqrt{|\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a}\\cdot\\vec{b})^2} = \\sqrt{9(25) - 81} = \\sqrt{144} = 12$.",
    difficulty: "Tricky",
    topic: "Cross Product",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-10-16",
    subject: "mathematics",
    chapterId: "math-10",
    question: "Let $\\vec{a} = 2\\hat{i} + \\hat{j} - 2\\hat{k}$ and $\\vec{b} = \\hat{i} + \\hat{j}$. If $\\vec{c}$ is a vector such that $\\vec{a} \\cdot \\vec{c} = |\\vec{c}|$, $|\\vec{c} - \\vec{a}| = 2\\sqrt{2}$, and the angle between $\\vec{a} \\times \\vec{b}$ and $\\vec{c}$ is $30^\\circ$, then $|(\\vec{a} \\times \\vec{b}) \\times \\vec{c}|$ equals:",
    options: ["$3$", "$\\frac{3\\sqrt{3}}{2}$", "$2$", "$\\frac{3}{2}$"],
    correctIndex: 3,
    explanation: "Here $|\\vec{a}| = 3$. Expanding $|\\vec{c} - \\vec{a}|^2 = 8$ gives $|\\vec{c}|^2 + 9 - 2|\\vec{c}| = 8 \\implies (|\\vec{c}| - 1)^2 = 0 \\implies |\\vec{c}| = 1$. Also $\\vec{a} \\times \\vec{b} = 2\\hat{i} - 2\\hat{j} + \\hat{k}$, so $|\\vec{a} \\times \\vec{b}| = 3$. Hence $|(\\vec{a} \\times \\vec{b}) \\times \\vec{c}| = 3 \\cdot 1 \\cdot \\sin 30^\\circ = \\frac{3}{2}$.",
    difficulty: "Tricky",
    topic: "Dot & Cross Product",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 11: Three Dimensional Geometry (math-11)
  // ==========================================
  {
    id: "OUT-MATH-11-07",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The direction ratios of the line $\\frac{2x - 1}{3} = \\frac{4 - y}{2} = \\frac{z + 1}{5}$ are proportional to:",
    options: ["$3, -4, 10$", "$3, 2, 5$", "$3, -2, 5$", "$6, -4, 5$"],
    correctIndex: 0,
    explanation: "Converting to symmetric form $\\frac{x - 1/2}{3/2} = \\frac{y - 4}{-2} = \\frac{z + 1}{5}$, the direction ratios are $\\left(\\frac{3}{2}, -2, 5\\right)$, which are proportional to $(3, -4, 10)$.",
    difficulty: "Easy",
    topic: "Direction Cosines & Ratios",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-11-08",
    subject: "mathematics",
    chapterId: "math-11",
    question: "If a line has direction cosines $\\left(\\frac{1}{2}, \\frac{1}{\\sqrt{2}}, n\\right)$ with $n > 0$, then the angle it makes with the positive $z$-axis is:",
    options: ["$\\frac{\\pi}{6}$", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{2}$"],
    correctIndex: 2,
    explanation: "Using $l^2 + m^2 + n^2 = 1$, we get $\\frac{1}{4} + \\frac{1}{2} + n^2 = 1 \\implies n^2 = \\frac{1}{4} \\implies n = \\frac{1}{2}$ (since $n > 0$). Thus $\\cos\\gamma = \\frac{1}{2} \\implies \\gamma = \\frac{\\pi}{3}$.",
    difficulty: "Easy",
    topic: "Direction Cosines & Ratios",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-11-09",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The vector equation of the line passing through the points $A(1, -2, 3)$ and $B(4, 1, -1)$ is:",
    options: [
      "$\\vec{r} = (4\\hat{i} + \\hat{j} - \\hat{k}) + \\lambda(3\\hat{i} - 3\\hat{j} - 4\\hat{k})$",
      "$\\vec{r} = (\\hat{i} - 2\\hat{j} + 3\\hat{k}) + \\lambda(3\\hat{i} + 3\\hat{j} - 4\\hat{k})$",
      "$\\vec{r} = (\\hat{i} - 2\\hat{j} + 3\\hat{k}) + \\lambda(5\\hat{i} - \\hat{j} + 2\\hat{k})$",
      "$\\vec{r} = (3\\hat{i} + 3\\hat{j} - 4\\hat{k}) + \\lambda(\\hat{i} - 2\\hat{j} + 3\\hat{k})$"
    ],
    correctIndex: 1,
    explanation: "The direction vector from $A$ to $B$ is $\\overrightarrow{AB} = (4 - 1)\\hat{i} + (1 - (-2))\\hat{j} + (-1 - 3)\\hat{k} = 3\\hat{i} + 3\\hat{j} - 4\\hat{k}$. Hence the line is $\\vec{r} = (\\hat{i} - 2\\hat{j} + 3\\hat{k}) + \\lambda(3\\hat{i} + 3\\hat{j} - 4\\hat{k})$.",
    difficulty: "Easy",
    topic: "Line Equations in Space",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-11-10",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The acute angle between the lines $\\frac{x - 2}{2} = \\frac{y - 1}{2} = \\frac{z + 3}{1}$ and $\\frac{x + 1}{-1} = \\frac{y - 4}{8} = \\frac{z - 5}{4}$ is:",
    options: [
      "$\\cos^{-1}\\left(\\frac{1}{3}\\right)$",
      "$\\cos^{-1}\\left(\\frac{2}{9}\\right)$",
      "$\\sin^{-1}\\left(\\frac{2}{3}\\right)$",
      "$\\cos^{-1}\\left(\\frac{2}{3}\\right)$"
    ],
    correctIndex: 3,
    explanation: "The direction vectors are $\\vec{b}_1 = 2\\hat{i} + 2\\hat{j} + \\hat{k}$ ($|\\vec{b}_1| = 3$) and $\\vec{b}_2 = -\\hat{i} + 8\\hat{j} + 4\\hat{k}$ ($|\\vec{b}_2| = 9$). Thus $\\cos\\theta = \\frac{|\\vec{b}_1 \\cdot \\vec{b}_2|}{|\\vec{b}_1||\\vec{b}_2|} = \\frac{|-2 + 16 + 4|}{3 \\times 9} = \\frac{18}{27} = \\frac{2}{3}$, so $\\theta = \\cos^{-1}\\left(\\frac{2}{3}\\right)$.",
    difficulty: "Moderate",
    topic: "Angle Between Lines",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-11-11",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The shortest distance between the parallel lines $\\frac{x - 1}{2} = \\frac{y + 1}{1} = \\frac{z - 2}{-2}$ and $\\frac{x + 1}{2} = \\frac{y - 1}{1} = \\frac{z}{-2}$ is:",
    options: [
      "$\\frac{2\\sqrt{26}}{3}$",
      "$\\frac{\\sqrt{26}}{3}$",
      "$2\\sqrt{26}$",
      "$\\frac{4\\sqrt{6}}{3}$"
    ],
    correctIndex: 0,
    explanation: "Here $\\vec{a}_1 = \\hat{i} - \\hat{j} + 2\\hat{k}$, $\\vec{a}_2 = -\\hat{i} + \\hat{j}$, and $\\vec{b} = 2\\hat{i} + \\hat{j} - 2\\hat{k}$ ($|\\vec{b}| = 3$). Since $\\vec{a}_2 - \\vec{a}_1 = -2\\hat{i} + 2\\hat{j} - 2\\hat{k}$, we have $(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b} = -2\\hat{i} - 8\\hat{j} - 6\\hat{k}$, whose magnitude is $\\sqrt{4 + 64 + 36} = 2\\sqrt{26}$. Thus the distance is $\\frac{2\\sqrt{26}}{3}$.",
    difficulty: "Moderate",
    topic: "Shortest Distance Between Lines",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-11-12",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The Cartesian equation of the line passing through $(2, -1, 3)$ and perpendicular to both $\\frac{x - 1}{1} = \\frac{y + 2}{2} = \\frac{z - 3}{3}$ and $\\frac{x}{-3} = \\frac{y - 1}{2} = \\frac{z + 1}{5}$ is:",
    options: [
      "$\\frac{x - 2}{2} = \\frac{y + 1}{7} = \\frac{z - 3}{4}$",
      "$\\frac{x + 2}{2} = \\frac{y - 1}{-7} = \\frac{z + 3}{4}$",
      "$\\frac{x - 2}{2} = \\frac{y + 1}{-7} = \\frac{z - 3}{4}$",
      "$\\frac{x - 2}{4} = \\frac{y + 1}{14} = \\frac{z - 3}{8}$"
    ],
    correctIndex: 2,
    explanation: "The direction vector of the required line is $(\\hat{i} + 2\\hat{j} + 3\\hat{k}) \\times (-3\\hat{i} + 2\\hat{j} + 5\\hat{k}) = 4\\hat{i} - 14\\hat{j} + 8\\hat{k} = 2(2\\hat{i} - 7\\hat{j} + 4\\hat{k})$. Passing through $(2, -1, 3)$ with direction ratios $(2, -7, 4)$ gives $\\frac{x - 2}{2} = \\frac{y + 1}{-7} = \\frac{z - 3}{4}$.",
    difficulty: "Moderate",
    topic: "Line Equations in Space",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-11-13",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The point of intersection of the lines $\\frac{x - 1}{3} = \\frac{y + 1}{2} = \\frac{z - 1}{5}$ and $\\frac{x}{4} = \\frac{y + 2}{3} = \\frac{z - 8}{-2}$ is:",
    options: ["$(1, -1, 1)$", "$(4, 1, 6)$", "$(-2, -3, -4)$", "$(7, 3, 11)$"],
    correctIndex: 1,
    explanation: "General points on the two lines are $(3\\lambda + 1, 2\\lambda - 1, 5\\lambda + 1)$ and $(4\\mu, 3\\mu - 2, -2\\mu + 8)$. Equating the $x$ and $y$ coordinates gives $3\\lambda - 4\\mu = -1$ and $2\\lambda - 3\\mu = -1$, whose solution is $\\lambda = 1, \\mu = 1$. Substituting into $z$ confirms $5(1) + 1 = 6 = -2(1) + 8$, so the intersection point is $(4, 1, 6)$.",
    difficulty: "Moderate",
    topic: "Intersection of Lines",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-11-14",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The shortest distance between the skew lines $\\frac{x - 1}{2} = \\frac{y - 2}{3} = \\frac{z - 3}{4}$ and $\\frac{x - 2}{3} = \\frac{y - 4}{4} = \\frac{z - 5}{5}$ is:",
    options: ["$\\frac{1}{6}$", "$\\frac{2}{\\sqrt{6}}$", "$0$", "$\\frac{1}{\\sqrt{6}}$"],
    correctIndex: 3,
    explanation: "Here $\\vec{a}_2 - \\vec{a}_1 = \\hat{i} + 2\\hat{j} + 2\\hat{k}$, $\\vec{b}_1 = 2\\hat{i} + 3\\hat{j} + 4\\hat{k}$, and $\\vec{b}_2 = 3\\hat{i} + 4\\hat{j} + 5\\hat{k}$. Then $\\vec{b}_1 \\times \\vec{b}_2 = -\\hat{i} + 2\\hat{j} - \\hat{k}$ ($|\\vec{b}_1 \\times \\vec{b}_2| = \\sqrt{6}$), and $|(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)| = |-1 + 4 - 2| = 1$. Hence the shortest distance is $\\frac{1}{\\sqrt{6}}$.",
    difficulty: "Tricky",
    topic: "Shortest Distance Between Lines",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-11-15",
    subject: "mathematics",
    chapterId: "math-11",
    question: "If a line makes angles $\\alpha, \\beta, \\gamma, \\delta$ with the four diagonals of a cube, then $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta$ equals:",
    options: ["$\\frac{4}{3}$", "$\\frac{8}{3}$", "$\\frac{2}{3}$", "$2$"],
    correctIndex: 0,
    explanation: "The four diagonals of a unit cube have direction cosines $\\left(\\frac{1}{\\sqrt{3}}, \\frac{\\pm 1}{\\sqrt{3}}, \\frac{\\pm 1}{\\sqrt{3}}\\right)$. If the line has direction cosines $(l, m, n)$ with $l^2 + m^2 + n^2 = 1$, then $\\sum \\cos^2\\theta_i = \\frac{1}{3}[(l + m + n)^2 + (l + m - n)^2 + (l - m + n)^2 + (l - m - n)^2] = \\frac{4(l^2 + m^2 + n^2)}{3} = \\frac{4}{3}$.",
    difficulty: "Tricky",
    topic: "Direction Cosines & Ratios",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-11-16",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The coordinates of the point on the line $\\frac{x - 1}{2} = \\frac{y + 2}{3} = \\frac{z - 3}{6}$ at a distance of $7$ units from $(1, -2, 3)$ on the side where $z > 3$ are:",
    options: ["$(-1, -5, -3)$", "$(5, 4, 15)$", "$(3, 1, 9)$", "$(2, 1, 9)$"],
    correctIndex: 2,
    explanation: "Notice $(1, -2, 3)$ lies on the line, and the direction ratios $(2, 3, 6)$ have magnitude $\\sqrt{2^2 + 3^2 + 6^2} = 7$. Thus the unit direction vector with $z$-component positive is $\\left(\\frac{2}{7}, \\frac{3}{7}, \\frac{6}{7}\\right)$. Moving $7$ units from $(1, -2, 3)$ gives $(1 + 2, -2 + 3, 3 + 6) = (3, 1, 9)$.",
    difficulty: "Tricky",
    topic: "Line Equations in Space",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 12: Linear Programming (math-12)
  // ==========================================
  {
    id: "OUT-MATH-12-07",
    subject: "mathematics",
    chapterId: "math-12",
    question: "The maximum value of $Z = 3x + 2y$ subject to the constraints $x + 2y \\le 10$, $3x + y \\le 15$, $x \\ge 0$, $y \\ge 0$ is:",
    options: ["$15$", "$18$", "$10$", "$20$"],
    correctIndex: 1,
    explanation: "The corner points of the bounded feasible region are $(0, 0)$, $(5, 0)$, $(0, 5)$, and $(4, 3)$ (intersection of $x + 2y = 10$ and $3x + y = 15$). Evaluating $Z$: $Z(0, 0) = 0$, $Z(5, 0) = 15$, $Z(0, 5) = 10$, and $Z(4, 3) = 18$. Hence the maximum value is $18$.",
    difficulty: "Easy",
    topic: "Feasible Region & Corner Points",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-12-08",
    subject: "mathematics",
    chapterId: "math-12",
    question: "Which corner point of the feasible region determined by $2x + y \\le 8$, $x + 2y \\le 10$, $x \\ge 0$, $y \\ge 0$ maximizes $Z = 5x + 7y$?",
    options: ["$(0, 5)$", "$(4, 0)$", "$(0, 0)$", "$(2, 4)$"],
    correctIndex: 3,
    explanation: "The corner points are $(0, 0)$, $(4, 0)$, $(0, 5)$, and $(2, 4)$ (solving $2x + y = 8$ and $x + 2y = 10$). The values of $Z$ are $0, 20, 35$, and $5(2) + 7(4) = 38$ respectively. Thus $(2, 4)$ maximizes $Z$.",
    difficulty: "Easy",
    topic: "Feasible Region & Corner Points",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-12-09",
    subject: "mathematics",
    chapterId: "math-12",
    question: "In a Linear Programming Problem, the linear inequalities or restrictions imposed on the decision variables are known as:",
    options: ["Constraints", "Objective function", "Feasible region", "Corner points"],
    correctIndex: 0,
    explanation: "By definition, the linear inequalities or equations restricting the decision variables of an LPP (including non-negativity conditions) are called constraints.",
    difficulty: "Easy",
    topic: "LPP Formulation",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-12-10",
    subject: "mathematics",
    chapterId: "math-12",
    question: "The minimum value of $Z = 6x + 3y$ subject to the constraints $4x + y \\ge 80$, $x + 5y \\ge 115$, $3x + 2y \\le 150$, $x \\ge 0$, $y \\ge 0$ is:",
    options: ["$228$", "$285$", "$150$", "$120$"],
    correctIndex: 2,
    explanation: "The bounded feasible triangle has corner points $(15, 20)$ (from $4x + y = 80, x + 5y = 115$), $(2, 72)$ (from $4x + y = 80, 3x + 2y = 150$), and $(40, 15)$ (from $x + 5y = 115, 3x + 2y = 150$). Evaluating $Z$: $Z(15, 20) = 150$, $Z(2, 72) = 228$, and $Z(40, 15) = 285$. Thus the minimum is $150$.",
    difficulty: "Moderate",
    topic: "Bounded Optimization",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-12-11",
    subject: "mathematics",
    chapterId: "math-12",
    question: "For the LPP: Minimize $Z = 4x + y$ subject to $x + y \\ge 4$, $2x + y \\ge 6$, $x \\ge 0$, $y \\ge 0$, the minimum value of $Z$ is attained at:",
    options: ["$(2, 2)$", "$(0, 6)$", "$(4, 0)$", "$(3, 0)$"],
    correctIndex: 1,
    explanation: "The unbounded feasible region has corner points $(0, 6)$, $(2, 2)$, and $(4, 0)$, where $Z$ takes values $6$, $10$, and $16$ respectively. Since $4x + y = 2x + (2x + y) \\ge 0 + 6 = 6$ for all feasible points, the open half-plane $4x + y < 6$ contains no feasible points. Hence $Z_{\\min} = 6$ at $(0, 6)$.",
    difficulty: "Moderate",
    topic: "Unbounded Optimization",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-12-12",
    subject: "mathematics",
    chapterId: "math-12",
    question: "The maximum value of $Z = 50x + 15y$ subject to $5x + y \\le 100$, $x + y \\le 60$, $x \\ge 0$, $y \\ge 0$ is:",
    options: ["$1000$", "$900$", "$1150$", "$1250$"],
    correctIndex: 3,
    explanation: "The corner points are $(0, 0)$, $(20, 0)$, $(0, 60)$, and $(10, 50)$ (intersection of $5x + y = 100$ and $x + y = 60$). Evaluating $Z$: $Z(0, 0) = 0$, $Z(20, 0) = 1000$, $Z(0, 60) = 900$, and $Z(10, 50) = 500 + 750 = 1250$.",
    difficulty: "Moderate",
    topic: "Bounded Optimization",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-12-13",
    subject: "mathematics",
    chapterId: "math-12",
    question: "For the LPP: Maximize $Z = 3x + 9y$ subject to $x + 3y \\le 60$, $x + y \\ge 10$, $x \\le y$, $x \\ge 0$, $y \\ge 0$, the maximum value of $Z$ occurs:",
    options: [
      "At every point on the line segment joining $(0, 20)$ and $(15, 15)$",
      "Uniquely at $(15, 15)$",
      "Uniquely at $(0, 20)$",
      "At every point on the line segment joining $(0, 10)$ and $(5, 5)$"
    ],
    correctIndex: 0,
    explanation: "The corner points of the feasible region are $(0, 10)$, $(5, 5)$, $(15, 15)$, and $(0, 20)$, giving $Z = 90, 60, 180, 180$ respectively. Since the maximum value $180$ is attained at both $(0, 20)$ and $(15, 15)$, it occurs at every point on the segment joining them.",
    difficulty: "Moderate",
    topic: "Bounded Optimization",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-12-14",
    subject: "mathematics",
    chapterId: "math-12",
    question: "Consider the LPP: Maximize $Z = 2x + 3y$ subject to $x - y \\le 1$, $x + y \\ge 3$, $x \\ge 0$, $y \\ge 0$. Which statement is correct?",
    options: [
      "Maximum value of $Z$ is $9$ at $(0, 3)$",
      "Maximum value of $Z$ is $7$ at $(2, 1)$",
      "The LPP has no finite maximum value (unbounded solution)",
      "The feasible region is empty (infeasible)"
    ],
    correctIndex: 2,
    explanation: "All points $(0, t)$ with $t \\ge 3$ satisfy $0 - t \\le 1$ and $0 + t \\ge 3$, so the feasible region is unbounded. Since $Z(0, t) = 3t \\to \\infty$ as $t \\to \\infty$, $Z$ has no finite maximum value.",
    difficulty: "Tricky",
    topic: "Unbounded Optimization",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-12-15",
    subject: "mathematics",
    chapterId: "math-12",
    question: "The corner points of a bounded feasible region are $(0, 0)$, $(6, 0)$, $(4, 3)$, and $(0, 5)$. If $Z = ax + by$ ($a, b > 0$) attains its maximum at both $(6, 0)$ and $(4, 3)$, then $a$ and $b$ satisfy:",
    options: ["$3a = 2b$", "$2a = 3b$", "$a = 3b$", "$a = b$"],
    correctIndex: 1,
    explanation: "Since the maximum value occurs at both $(6, 0)$ and $(4, 3)$, we must have $Z(6, 0) = Z(4, 3)$, which gives $6a = 4a + 3b \\implies 2a = 3b$.",
    difficulty: "Tricky",
    topic: "Multiple Optimal Solutions",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-12-16",
    subject: "mathematics",
    chapterId: "math-12",
    question: "For the LPP: Minimize $Z = 5x + 10y$ subject to $x + 2y \\le 120$, $x + y \\ge 60$, $x - 2y \\ge 0$, $x \\ge 0$, $y \\ge 0$, the minimum value of $Z$ is attained at:",
    options: ["$(40, 20)$", "$(60, 30)$", "$(120, 0)$", "$(60, 0)$"],
    correctIndex: 3,
    explanation: "The corner points of the bounded feasible region are $(60, 0)$, $(120, 0)$, $(60, 30)$, and $(40, 20)$. Evaluating $Z = 5x + 10y$ gives $300$, $600$, $600$, and $400$ respectively. Hence the minimum value $300$ occurs uniquely at $(60, 0)$.",
    difficulty: "Tricky",
    topic: "Bounded Optimization",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 13: Probability (math-13)
  // ==========================================
  {
    id: "OUT-MATH-13-07",
    subject: "mathematics",
    chapterId: "math-13",
    question: "If $P(A) = \\frac{3}{8}$, $P(B) = \\frac{1}{2}$, and $P(A \\cap B) = \\frac{1}{4}$, then $P(A' \\mid B')$ is equal to:",
    options: ["$\\frac{3}{4}$", "$\\frac{3}{8}$", "$\\frac{1}{4}$", "$\\frac{5}{8}$"],
    correctIndex: 0,
    explanation: "First, $P(A \\cup B) = \\frac{3}{8} + \\frac{1}{2} - \\frac{1}{4} = \\frac{5}{8}$, so $P(A' \\cap B') = 1 - P(A \\cup B) = \\frac{3}{8}$. Since $P(B') = 1 - \\frac{1}{2} = \\frac{1}{2}$, we get $P(A' \\mid B') = \\frac{P(A' \\cap B')}{P(B')} = \\frac{3/8}{1/2} = \\frac{3}{4}$.",
    difficulty: "Easy",
    topic: "Conditional Probability",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-13-08",
    subject: "mathematics",
    chapterId: "math-13",
    question: "If $A$ and $B$ are independent events with $P(A) = 0.3$ and $P(B) = 0.6$, then $P(A \\text{ and not } B)$ equals:",
    options: ["$0.18$", "$0.42$", "$0.12$", "$0.28$"],
    correctIndex: 2,
    explanation: "Since $A$ and $B$ are independent, $A$ and $B'$ are also independent. Therefore $P(A \\cap B') = P(A)P(B') = 0.3 \\times (1 - 0.6) = 0.3 \\times 0.4 = 0.12$.",
    difficulty: "Easy",
    topic: "Independent Events",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-13-09",
    subject: "mathematics",
    chapterId: "math-13",
    question: "A fair die is tossed three times. The probability of getting an odd number at least once is:",
    options: ["$\\frac{1}{8}$", "$\\frac{7}{8}$", "$\\frac{3}{8}$", "$\\frac{1}{2}$"],
    correctIndex: 1,
    explanation: "The probability of getting an even number on a single toss is $\\frac{1}{2}$. Thus $P(\\text{at least one odd}) = 1 - P(\\text{all three even}) = 1 - \\left(\\frac{1}{2}\\right)^3 = 1 - \\frac{1}{8} = \\frac{7}{8}$.",
    difficulty: "Easy",
    topic: "Independent Events",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-13-10",
    subject: "mathematics",
    chapterId: "math-13",
    question: "Two cards are drawn successively with replacement from a well-shuffled pack of $52$ cards. The probability that both cards are kings is:",
    options: ["$\\frac{1}{221}$", "$\\frac{2}{169}$", "$\\frac{1}{13}$", "$\\frac{1}{169}$"],
    correctIndex: 3,
    explanation: "Because the draw is with replacement, the two draws are independent, each having probability $\\frac{4}{52} = \\frac{1}{13}$ of drawing a king. Hence the required probability is $\\frac{1}{13} \\times \\frac{1}{13} = \\frac{1}{169}$.",
    difficulty: "Moderate",
    topic: "Multiplication Theorem",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-13-11",
    subject: "mathematics",
    chapterId: "math-13",
    question: "Let $E$ and $F$ be two events such that $P(E) = \\frac{1}{3}$, $P(F) = \\frac{1}{5}$, and $P(E \\cup F) = \\frac{11}{30}$. Then $P(F \\mid E')$ is equal to:",
    options: ["$\\frac{1}{20}$", "$\\frac{1}{10}$", "$\\frac{1}{30}$", "$\\frac{1}{15}$"],
    correctIndex: 0,
    explanation: "We have $P(E \\cap F) = \\frac{1}{3} + \\frac{1}{5} - \\frac{11}{30} = \\frac{1}{6}$, so $P(F \\cap E') = P(F) - P(E \\cap F) = \\frac{1}{5} - \\frac{1}{6} = \\frac{1}{30}$. With $P(E') = \\frac{2}{3}$, we obtain $P(F \\mid E') = \\frac{1/30}{2/3} = \\frac{1}{20}$.",
    difficulty: "Moderate",
    topic: "Conditional Probability",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-13-12",
    subject: "mathematics",
    chapterId: "math-13",
    question: "Three identical boxes I, II, and III each contain two coins. Box I has both gold coins, Box II has both silver coins, and Box III has one gold and one silver coin. A box is chosen at random and one coin is drawn. If the drawn coin is gold, the probability that the other coin in that box is also gold is:",
    options: ["$\\frac{1}{3}$", "$\\frac{1}{2}$", "$\\frac{2}{3}$", "$\\frac{3}{4}$"],
    correctIndex: 2,
    explanation: "The other coin is gold iff Box I was chosen. By Bayes' theorem, $P(\\text{I} \\mid G) = \\frac{\\frac{1}{3} \\cdot 1}{\\frac{1}{3}(1) + \\frac{1}{3}(0) + \\frac{1}{3}\\left(\\frac{1}{2}\\right)} = \\frac{1}{3/2} = \\frac{2}{3}$.",
    difficulty: "Moderate",
    topic: "Bayes' Theorem",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-13-13",
    subject: "mathematics",
    chapterId: "math-13",
    question: "In a bolt factory, machines $A$, $B$, and $C$ manufacture respectively $25\\%$, $35\\%$, and $40\\%$ of the total bolts. Of their outputs, $5\\%$, $4\\%$, and $2\\%$ respectively are defective. A bolt drawn at random is found to be defective. The probability that it was manufactured by machine $B$ is:",
    options: ["$\\frac{25}{69}$", "$\\frac{28}{69}$", "$\\frac{16}{69}$", "$\\frac{14}{69}$"],
    correctIndex: 1,
    explanation: "By Bayes' theorem, $P(B \\mid D) = \\frac{0.35 \\times 0.04}{0.25 \\times 0.05 + 0.35 \\times 0.04 + 0.40 \\times 0.02} = \\frac{140}{125 + 140 + 80} = \\frac{140}{345} = \\frac{28}{69}$.",
    difficulty: "Moderate",
    topic: "Bayes' Theorem",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-13-14",
    subject: "mathematics",
    chapterId: "math-13",
    question: "A girl throws a fair die. If she gets $5$ or $6$, she tosses a coin $3$ times and notes the number of heads; if she gets $1, 2, 3$, or $4$, she tosses a coin once. If she obtained exactly one head, the probability that she threw $1, 2, 3$, or $4$ with the die is:",
    options: ["$\\frac{3}{11}$", "$\\frac{4}{11}$", "$\\frac{1}{2}$", "$\\frac{8}{11}$"],
    correctIndex: 3,
    explanation: "Let $E_1 = \\{5, 6\\}$ ($P(E_1) = \\frac{1}{3}$) and $E_2 = \\{1, 2, 3, 4\\}$ ($P(E_2) = \\frac{2}{3}$). For getting exactly one head ($A$), $P(A \\mid E_1) = \\frac{3}{8}$ and $P(A \\mid E_2) = \\frac{1}{2}$. By Bayes' theorem, $P(E_2 \\mid A) = \\frac{\\frac{2}{3} \\cdot \\frac{1}{2}}{\\frac{1}{3} \\cdot \\frac{3}{8} + \\frac{2}{3} \\cdot \\frac{1}{2}} = \\frac{1/3}{1/8 + 1/3} = \\frac{8}{11}$.",
    difficulty: "Tricky",
    topic: "Bayes' Theorem",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-13-15",
    subject: "mathematics",
    chapterId: "math-13",
    question: "An insurance company insured $2000$ scooter drivers, $4000$ car drivers, and $6000$ truck drivers, with accident probabilities $0.01$, $0.03$, and $0.15$ respectively. One insured person meets with an accident. The probability that he is a scooter driver is:",
    options: ["$\\frac{1}{52}$", "$\\frac{3}{52}$", "$\\frac{6}{52}$", "$\\frac{1}{26}$"],
    correctIndex: 0,
    explanation: "Out of $12000$ drivers, the prior probabilities are $\\frac{1}{6}, \\frac{2}{6}, \\frac{3}{6}$. By Bayes' theorem, $P(\\text{Scooter} \\mid \\text{Accident}) = \\frac{\\frac{1}{6}(0.01)}{\\frac{1}{6}(0.01) + \\frac{2}{6}(0.03) + \\frac{3}{6}(0.15)} = \\frac{0.01}{0.01 + 0.06 + 0.45} = \\frac{1}{52}$.",
    difficulty: "Tricky",
    topic: "Bayes' Theorem",
    source: "Outside PYQ Challenge"
  },
  {
    id: "OUT-MATH-13-16",
    subject: "mathematics",
    chapterId: "math-13",
    question: "Let $A$ and $B$ be two events such that $P(A) = \\frac{1}{2}$, $P(B) = \\frac{1}{3}$, and $P(A \\mid B) = \\frac{1}{4}$. Then $P(A' \\cap B')$ equals:",
    options: ["$\\frac{1}{12}$", "$\\frac{3}{4}$", "$\\frac{1}{4}$", "$\\frac{1}{6}$"],
    correctIndex: 2,
    explanation: "We compute $P(A \\cap B) = P(B)P(A \\mid B) = \\frac{1}{3} \\times \\frac{1}{4} = \\frac{1}{12}$. Then $P(A \\cup B) = \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{12} = \\frac{9}{12} = \\frac{3}{4}$, so $P(A' \\cap B') = 1 - P(A \\cup B) = \\frac{1}{4}$.",
    difficulty: "Tricky",
    topic: "Conditional Probability",
    source: "Outside Bank Exclusive"
  }
];
