import { Question } from '../../types/exam';

export const OUTSIDE_MATHS: Question[] = [
  // ==========================================
  // Chapter 1: Relations and Functions (math-1)
  // ==========================================
  {
    id: "OUT-MATH-01-01",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The total number of symmetric relations that can be defined on a set $A$ having $4$ elements is:",
    options: ["$512$", "$1024$", "$256$", "$4096$"],
    correctIndex: 1,
    explanation: "For a set $A$ with $n$ elements, the number of symmetric relations is $2^{\\frac{n(n+1)}{2}}$. For $n = 4$, $\\frac{4(5)}{2} = 10$, so the number of symmetric relations is $2^{10} = 1024$.",
    difficulty: "Easy",
    topic: "Types of Relations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-01-02",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The function $f: \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = \\cos x$ is:",
    options: [
      "One-one but not onto",
      "Onto but not one-one",
      "Both one-one and onto",
      "Neither one-one nor onto"
    ],
    correctIndex: 3,
    explanation: "Since $f(0) = f(2\\pi) = 1$, $f$ is not one-one. Also, the range of $\\cos x$ is $[-1, 1] \\neq \\mathbb{R}$, so $f$ is not onto. Hence $f$ is neither one-one nor onto.",
    difficulty: "Easy",
    topic: "One-One & Onto Functions",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-01-03",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $R$ be a relation on $\\mathbb{N}$ defined by $R = \\{(x, y) : x + 2y = 8,\\ x, y \\in \\mathbb{N}\\}$. The range of $R$ is:",
    options: ["$\\{2, 4, 6\\}$", "$\\{1, 2, 3, 4\\}$", "$\\{1, 2, 3\\}$", "$\\{1, 3, 5\\}$"],
    correctIndex: 2,
    explanation: "For $x, y \\in \\mathbb{N} = \\{1, 2, 3, \\dots\\}$, $x = 8 - 2y \\ge 1 \\implies 2y \\le 7 \\implies y \\in \\{1, 2, 3\\}$. The pairs in $R$ are $(6, 1), (4, 2), (2, 3)$, so the range of $R$ is $\\{1, 2, 3\\}$.",
    difficulty: "Moderate",
    topic: "Relations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-01-04",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: [1, \\infty) \\to [1, \\infty)$ be defined by $f(x) = 2^{x(x - 1)}$. Then $f^{-1}(x)$ is given by:",
    options: [
      "$\\frac{1 + \\sqrt{1 + 4\\log_2 x}}{2}$",
      "$\\frac{1 - \\sqrt{1 + 4\\log_2 x}}{2}$",
      "$\\left(\\frac{1}{2}\\right)^{x(x - 1)}$",
      "$\\frac{1 + \\sqrt{1 - 4\\log_2 x}}{2}$"
    ],
    correctIndex: 0,
    explanation: "Let $y = 2^{x(x - 1)}$, so $x(x - 1) = \\log_2 y$, giving $x^2 - x - \\log_2 y = 0$. By the quadratic formula, $x = \\frac{1 \\pm \\sqrt{1 + 4\\log_2 y}}{2}$. Since the domain of $f$ is $[1, \\infty)$, we take the $+$ sign, yielding $f^{-1}(x) = \\frac{1 + \\sqrt{1 + 4\\log_2 x}}{2}$.",
    difficulty: "Moderate",
    topic: "Composition & Invertibility",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-01-05",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The total number of distinct equivalence relations that can be defined on the set $A = \\{1, 2, 3, 4\\}$ is:",
    options: ["$12$", "$16$", "$15$", "$24$"],
    correctIndex: 2,
    explanation: "The number of equivalence relations on a set of $4$ elements equals the number of partitions of $4$ elements (Bell number $B_4$): $1$ partition of size $4$, $4$ partitions of sizes $3+1$, $3$ partitions of sizes $2+2$, $6$ partitions of sizes $2+1+1$, and $1$ partition of sizes $1+1+1+1$. Total $= 1 + 4 + 3 + 6 + 1 = 15$.",
    difficulty: "Tricky",
    topic: "Equivalence Relations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-01-06",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\mathbb{R} \\to (-1, 1)$ be defined by $f(x) = \\frac{x}{1 + |x|}$. Then $f^{-1}(x)$ for $x \\in (-1, 1)$ is:",
    options: [
      "$\\frac{x}{|x| - 1}$",
      "$\\frac{x}{1 + x^2}$",
      "$\\frac{|x|}{1 - |x|}$",
      "$\\frac{x}{1 - |x|}$"
    ],
    correctIndex: 3,
    explanation: "If $x \\ge 0$, $y = \\frac{x}{1+x} \\in [0, 1)$, so $x = \\frac{y}{1-y} = \\frac{y}{1-|y|}$. If $x < 0$, $y = \\frac{x}{1-x} \\in (-1, 0)$, so $x = \\frac{y}{1+y} = \\frac{y}{1-|y|}$ since $|y| = -y$. Thus $f^{-1}(x) = \\frac{x}{1 - |x|}$ for all $x \\in (-1, 1)$.",
    difficulty: "Tricky",
    topic: "Composition & Invertibility",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 2: Inverse Trigonometric Functions (math-2)
  // ==========================================
  {
    id: "OUT-MATH-02-01",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The principal value of $\\cot^{-1}(-\\sqrt{3})$ is:",
    options: ["$\\frac{5\\pi}{6}$", "$-\\frac{\\pi}{6}$", "$\\frac{2\\pi}{3}$", "$-\\frac{\\pi}{3}$"],
    correctIndex: 0,
    explanation: "The principal value branch of $\\cot^{-1}$ is $(0, \\pi)$. Since $\\cot\\left(\\frac{5\\pi}{6}\\right) = \\cot\\left(\\pi - \\frac{\\pi}{6}\\right) = -\\sqrt{3}$ and $\\frac{5\\pi}{6} \\in (0, \\pi)$, the principal value is $\\frac{5\\pi}{6}$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-02-02",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The domain of the function $f(x) = \\cos^{-1}(3x - 2)$ is:",
    options: [
      "$[-1, 1]$",
      "$\\left[-\\frac{1}{3}, 1\\right]$",
      "$\\left[0, \\frac{2}{3}\\right]$",
      "$\\left[\\frac{1}{3}, 1\\right]$"
    ],
    correctIndex: 3,
    explanation: "For $\\cos^{-1}(3x - 2)$ to be defined, we require $-1 \\le 3x - 2 \\le 1$. Adding $2$ gives $1 \\le 3x \\le 3$, and dividing by $3$ yields $x \\in \\left[\\frac{1}{3}, 1\\right]$.",
    difficulty: "Easy",
    topic: "Domain & Range Identities",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-02-03",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\tan^{-1}\\left(\\tan\\frac{7\\pi}{6}\\right) + \\cos^{-1}\\left(\\cos\\frac{7\\pi}{6}\\right)$ is:",
    options: ["$\\frac{7\\pi}{3}$", "$\\pi$", "$\\frac{2\\pi}{3}$", "$\\frac{\\pi}{3}$"],
    correctIndex: 1,
    explanation: "We have $\\tan^{-1}\\left(\\tan\\frac{7\\pi}{6}\\right) = \\tan^{-1}\\left(\\tan\\frac{\\pi}{6}\\right) = \\frac{\\pi}{6}$, and $\\cos^{-1}\\left(\\cos\\frac{7\\pi}{6}\\right) = \\cos^{-1}\\left(\\cos\\frac{5\\pi}{6}\\right) = \\frac{5\\pi}{6}$. Adding them gives $\\frac{\\pi}{6} + \\frac{5\\pi}{6} = \\pi$.",
    difficulty: "Moderate",
    topic: "Principal Value Branch",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-02-04",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\tan^{-1}\\left(\\frac{1}{2}\\right) + \\tan^{-1}\\left(\\frac{1}{5}\\right) + \\tan^{-1}\\left(\\frac{1}{k}\\right) = \\frac{\\pi}{4}$, then the value of $k$ is:",
    options: ["$6$", "$7$", "$8$", "$10$"],
    correctIndex: 2,
    explanation: "First, $\\tan^{-1}\\frac{1}{2} + \\tan^{-1}\\frac{1}{5} = \\tan^{-1}\\left(\\frac{\\frac{1}{2} + \\frac{1}{5}}{1 - \\frac{1}{10}}\\right) = \\tan^{-1}\\left(\\frac{7}{9}\\right)$. Then $\\tan^{-1}\\frac{7}{9} + \\tan^{-1}\\frac{1}{k} = \\frac{\\pi}{4} \\implies \\frac{\\frac{7}{9} + \\frac{1}{k}}{1 - \\frac{7}{9k}} = 1$, which simplifies to $7k + 9 = 9k - 7 \\implies k = 8$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-02-05",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The number of real solutions of the equation $\\sin^{-1} x + \\sin^{-1}(1 - x) = \\cos^{-1} x$ is:",
    options: ["$2$", "$0$", "$1$", "$3$"],
    correctIndex: 0,
    explanation: "Rewriting gives $\\sin^{-1}(1 - x) = \\cos^{-1} x - \\sin^{-1} x$. Taking sine on both sides (for $x \\in [0, 1]$) yields $1 - x = \\sin(\\cos^{-1} x)\\cos(\\sin^{-1} x) - \\cos(\\cos^{-1} x)\\sin(\\sin^{-1} x) = (1 - x^2) - x^2 = 1 - 2x^2$. Thus $2x^2 - x = 0 \\implies x = 0$ or $x = \\frac{1}{2}$, both of which satisfy the original equation. Hence there are $2$ real solutions.",
    difficulty: "Tricky",
    topic: "Simplification Formulas",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-02-06",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\cos^{-1} x + \\cos^{-1} y + \\cos^{-1} z = 3\\pi$, then the value of $x(y + z) + y(z + x) + z(x + y)$ is:",
    options: ["$-6$", "$6$", "$0$", "$3$"],
    correctIndex: 1,
    explanation: "Since $\\cos^{-1} t \\le \\pi$ for all $t \\in [-1, 1]$, the sum of three inverse cosines equals $3\\pi$ if and only if each equals $\\pi$, i.e., $x = y = z = -1$. Substituting gives $2(xy + yz + zx) = 2(1 + 1 + 1) = 6$.",
    difficulty: "Tricky",
    topic: "Domain & Range Identities",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 3: Matrices (math-3)
  // ==========================================
  {
    id: "OUT-MATH-03-01",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If a matrix has $18$ elements, the total number of possible orders it can have is:",
    options: ["$4$", "$3$", "$6$", "$8$"],
    correctIndex: 2,
    explanation: "The possible orders correspond to ordered pairs $(m, n)$ of positive integers such that $mn = 18$: $1 \\times 18$, $2 \\times 9$, $3 \\times 6$, $6 \\times 3$, $9 \\times 2$, and $18 \\times 1$. Thus there are $6$ possible orders.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-03-02",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = [a_{ij}]$ is a $2 \\times 2$ matrix whose elements are given by $a_{ij} = 2i - j$, then the sum of all elements of $A$ is:",
    options: ["$6$", "$4$", "$5$", "$8$"],
    correctIndex: 0,
    explanation: "The elements are $a_{11} = 2(1) - 1 = 1$, $a_{12} = 2(1) - 2 = 0$, $a_{21} = 2(2) - 1 = 3$, and $a_{22} = 2(2) - 2 = 2$. Their sum is $1 + 0 + 3 + 2 = 6$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-03-03",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$, then for any positive integer $n$, $A^n$ equals:",
    options: [
      "$\\begin{bmatrix} 1 & 2^n \\\\ 0 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} n & 2n \\\\ 0 & n \\end{bmatrix}$",
      "$\\begin{bmatrix} 1 & n^2 \\\\ 0 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} 1 & 2n \\\\ 0 & 1 \\end{bmatrix}$"
    ],
    correctIndex: 3,
    explanation: "Computing $A^2 = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}\\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 4 \\\\ 0 & 1 \\end{bmatrix}$. By mathematical induction, $A^n = \\begin{bmatrix} 1 & 2n \\\\ 0 & 1 \\end{bmatrix}$ for all $n \\in \\mathbb{N}$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-03-04",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If the matrix $A = \\begin{bmatrix} 3 & 5 \\\\ 1 & -1 \\end{bmatrix}$ is expressed as $A = P + Q$, where $P$ is symmetric and $Q$ is skew-symmetric, then $Q$ is:",
    options: [
      "$\\begin{bmatrix} 0 & 4 \\\\ -4 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 0 & -2 \\\\ 2 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 3 & 3 \\\\ 3 & -1 \\end{bmatrix}$"
    ],
    correctIndex: 1,
    explanation: "The skew-symmetric part of $A$ is $Q = \\frac{1}{2}(A - A^T) = \\frac{1}{2}\\left(\\begin{bmatrix} 3 & 5 \\\\ 1 & -1 \\end{bmatrix} - \\begin{bmatrix} 3 & 1 \\\\ 5 & -1 \\end{bmatrix}\\right) = \\frac{1}{2}\\begin{bmatrix} 0 & 4 \\\\ -4 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}$.",
    difficulty: "Moderate",
    topic: "Symmetric & Skew-Symmetric",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-03-05",
    subject: "mathematics",
    chapterId: "math-3",
    question: "Let $A = \\begin{bmatrix} 0 & 1 & 2 \\\\ 1 & 2 & 3 \\\\ 3 & a & 1 \\end{bmatrix}$ and $A^{-1} = \\begin{bmatrix} 1/2 & -1/2 & 1/2 \\\\ -4 & 3 & c \\\\ 5/2 & -3/2 & 1/2 \\end{bmatrix}$. Then the values of $a$ and $c$ are respectively:",
    options: [
      "$a = 1,\\ c = -1$",
      "$a = -1,\\ c = 1$",
      "$a = 2,\\ c = -1$",
      "$a = 1,\\ c = 1$"
    ],
    correctIndex: 0,
    explanation: "Using $A A^{-1} = I$, the $(1, 3)$-entry gives $0\\left(\\frac{1}{2}\\right) + 1(c) + 2\\left(\\frac{1}{2}\\right) = 0 \\implies c = -1$. The $(3, 1)$-entry gives $3\\left(\\frac{1}{2}\\right) + a(-4) + 1\\left(\\frac{5}{2}\\right) = 0 \\implies 4 - 4a = 0 \\implies a = 1$.",
    difficulty: "Tricky",
    topic: "Invertible Matrices",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-03-06",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ and $B$ are two square matrices of order $3$ such that $AB = A$ and $BA = B$, then $(A + B)^5$ is equal to:",
    options: ["$5(A + B)$", "$32(A + B)$", "$16(A + B)$", "$8(A + B)$"],
    correctIndex: 2,
    explanation: "Since $AB = A$ and $BA = B$, we have $A^2 = (AB)A = A(BA) = AB = A$, and similarly $B^2 = (BA)B = B(AB) = BA = B$. Thus $(A + B)^2 = A^2 + AB + BA + B^2 = 2(A + B)$, and by induction $(A + B)^5 = 2^4(A + B) = 16(A + B)$.",
    difficulty: "Tricky",
    topic: "Matrix Algebra & Transpose",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 4: Determinants (math-4)
  // ==========================================
  {
    id: "OUT-MATH-04-01",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is an invertible square matrix of order $3$ with $|A| = 5$, then $|2A^{-1}|$ equals:",
    options: ["$\\frac{2}{5}$", "$\\frac{5}{8}$", "$40$", "$\\frac{8}{5}$"],
    correctIndex: 3,
    explanation: "For a $3 \\times 3$ matrix, $|kB| = k^3 |B|$. Therefore, $|2A^{-1}| = 2^3 |A^{-1}| = \\frac{8}{|A|} = \\frac{8}{5}$.",
    difficulty: "Easy",
    topic: "Adjoint & Inverse Properties",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-04-02",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $\\omega$ is a non-real cube root of unity (so $1 + \\omega + \\omega^2 = 0$), then the value of $\\begin{vmatrix} 1 & \\omega & \\omega^2 \\\\ \\omega & \\omega^2 & 1 \\\\ \\omega^2 & 1 & \\omega \\end{vmatrix}$ is:",
    options: ["$1$", "$0$", "$\\omega$", "$3$"],
    correctIndex: 1,
    explanation: "Applying the column operation $C_1 \\to C_1 + C_2 + C_3$ makes every element of the first column equal to $1 + \\omega + \\omega^2 = 0$. Hence the determinant is $0$.",
    difficulty: "Easy",
    topic: "Properties of Determinants",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-04-03",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a $3 \\times 3$ non-singular matrix such that $|A| = 3$, then $|\\text{adj}(\\text{adj } A)|$ equals:",
    options: ["$81$", "$9$", "$27$", "$243$"],
    correctIndex: 0,
    explanation: "For a non-singular matrix $A$ of order $n$, $|\\text{adj}(\\text{adj } A)| = |A|^{(n-1)^2}$. Here $n = 3$ and $|A| = 3$, so $|\\text{adj}(\\text{adj } A)| = 3^{(3-1)^2} = 3^4 = 81$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-04-04",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The system of linear equations $x + y + z = 6$, $x + 2y + 3z = 10$, $x + 2y + \\lambda z = \\mu$ has infinitely many solutions if:",
    options: [
      "$\\lambda = 3,\\ \\mu \\neq 10$",
      "$\\lambda \\neq 3,\\ \\mu = 10$",
      "$\\lambda = 3,\\ \\mu = 10$",
      "$\\lambda = 2,\\ \\mu = 10$"
    ],
    correctIndex: 2,
    explanation: "Subtracting the second equation from the third gives $(\\lambda - 3)z = \\mu - 10$. For infinitely many solutions, both coefficients must vanish simultaneously, i.e., $\\lambda = 3$ and $\\mu = 10$ (making the second and third equations identical while the first two form two independent planes).",
    difficulty: "Moderate",
    topic: "System of Linear Equations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-04-05",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $x, y, z$ are distinct real numbers and $\\begin{vmatrix} x & x^2 & 1 + x^3 \\\\ y & y^2 & 1 + y^3 \\\\ z & z^2 & 1 + z^3 \\end{vmatrix} = 0$, then $xyz$ is equal to:",
    options: ["$1$", "$-1$", "$0$", "$2$"],
    correctIndex: 1,
    explanation: "Splitting the third column gives $\\begin{vmatrix} x & x^2 & 1 \\\\ y & y^2 & 1 \\\\ z & z^2 & 1 \\end{vmatrix} + xyz \\begin{vmatrix} 1 & x & x^2 \\\\ 1 & y & y^2 \\\\ 1 & z & z^2 \\end{vmatrix} = (1 + xyz)(x - y)(y - z)(z - x) = 0$. Since $x, y, z$ are distinct, $1 + xyz = 0 \\implies xyz = -1$.",
    difficulty: "Tricky",
    topic: "Properties of Determinants",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-04-06",
    subject: "mathematics",
    chapterId: "math-4",
    question: "Let $A$ and $B$ be $3 \\times 3$ matrices such that $|A| = 2$ and $|B| = -3$. The value of $|3 A^T B^{-1} \\text{adj}(A)|$ is:",
    options: ["$-72$", "$-24$", "$72$", "$-36$"],
    correctIndex: 0,
    explanation: "Using determinant properties for order $3$: $|3 A^T B^{-1} \\text{adj}(A)| = 3^3 |A^T| |B^{-1}| |\\text{adj}(A)| = 27 \\cdot |A| \\cdot \\frac{1}{|B|} \\cdot |A|^2 = 27 \\cdot 2 \\cdot \\left(-\\frac{1}{3}\\right) \\cdot 4 = -72$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 5: Continuity and Differentiability (math-5)
  // ==========================================
  {
    id: "OUT-MATH-05-01",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\log_e(\\sec x + \\tan x)$, then $\\frac{dy}{dx}$ is equal to:",
    options: ["$\\tan x$", "$\\sec x$", "$\\sec x \\tan x$", "$\\csc x$"],
    correctIndex: 1,
    explanation: "By the chain rule, $\\frac{dy}{dx} = \\frac{1}{\\sec x + \\tan x} \\cdot (\\sec x \\tan x + \\sec^2 x) = \\frac{\\sec x(\\tan x + \\sec x)}{\\sec x + \\tan x} = \\sec x$.",
    difficulty: "Easy",
    topic: "Chain Rule & Implicit Differentiation",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-05-02",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x = a\\cos^3\\theta$ and $y = a\\sin^3\\theta$, then $\\frac{dy}{dx}$ at $\\theta = \\frac{\\pi}{6}$ is:",
    options: ["$-\\sqrt{3}$", "$\\frac{1}{\\sqrt{3}}$", "$-\\frac{1}{\\sqrt{3}}$", "$\\sqrt{3}$"],
    correctIndex: 2,
    explanation: "We have $\\frac{dy}{d\\theta} = 3a\\sin^2\\theta\\cos\\theta$ and $\\frac{dx}{d\\theta} = -3a\\cos^2\\theta\\sin\\theta$. Hence $\\frac{dy}{dx} = -\\tan\\theta$, which at $\\theta = \\frac{\\pi}{6}$ equals $-\\frac{1}{\\sqrt{3}}$.",
    difficulty: "Easy",
    topic: "Logarithmic & Parametric Derivatives",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-05-03",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $f(x) = \\begin{cases} \\frac{1 - \\cos 4x}{x^2}, & x \\neq 0 \\\\ k, & x = 0 \\end{cases}$ is continuous at $x = 0$, then $k$ equals:",
    options: ["$4$", "$2$", "$16$", "$8$"],
    correctIndex: 3,
    explanation: "For continuity at $x = 0$, $k = \\lim_{x \\to 0} \\frac{1 - \\cos 4x}{x^2} = \\lim_{x \\to 0} \\frac{2\\sin^2 2x}{x^2} = 2 \\cdot 4 \\lim_{x \\to 0} \\left(\\frac{\\sin 2x}{2x}\\right)^2 = 8$.",
    difficulty: "Moderate",
    topic: "Continuity at a Point",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-05-04",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $x^y = e^{x - y}$ ($x > 0$), then $\\frac{dy}{dx}$ is equal to:",
    options: [
      "$\\frac{\\log_e x}{(1 + \\log_e x)^2}$",
      "$\\frac{1 + \\log_e x}{(\\log_e x)^2}$",
      "$\\frac{\\log_e x}{1 + \\log_e x}$",
      "$\\frac{1 - \\log_e x}{(1 + \\log_e x)^2}$"
    ],
    correctIndex: 0,
    explanation: "Taking $\\log_e$ on both sides gives $y\\log_e x = x - y \\implies y = \\frac{x}{1 + \\log_e x}$. Differentiating by the quotient rule gives $\\frac{dy}{dx} = \\frac{(1 + \\log_e x)(1) - x\\left(\\frac{1}{x}\\right)}{(1 + \\log_e x)^2} = \\frac{\\log_e x}{(1 + \\log_e x)^2}$.",
    difficulty: "Moderate",
    topic: "Logarithmic & Parametric Derivatives",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-05-05",
    subject: "mathematics",
    chapterId: "math-5",
    question: "Let $f(x) = |x - 1| + |x - 2| + |x - 3|$. Then $f'(2.5) + f'(0)$ equals:",
    options: ["$-1$", "$-2$", "$2$", "$0$"],
    correctIndex: 1,
    explanation: "On $(2, 3)$, $f(x) = (x - 1) + (x - 2) + (3 - x) = x$, so $f'(2.5) = 1$. On $(-\\infty, 1)$, $f(x) = (1 - x) + (2 - x) + (3 - x) = 6 - 3x$, so $f'(0) = -3$. Therefore $f'(2.5) + f'(0) = 1 + (-3) = -2$.",
    difficulty: "Tricky",
    topic: "Differentiability",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-05-06",
    subject: "mathematics",
    chapterId: "math-5",
    question: "If $y = \\sin(m\\sin^{-1} x)$ for $|x| < 1$, then $(1 - x^2)\\frac{d^2y}{dx^2} - x\\frac{dy}{dx}$ is equal to:",
    options: ["$m^2 y$", "$-m y$", "$m y$", "$-m^2 y$"],
    correctIndex: 3,
    explanation: "Differentiating gives $\\sqrt{1 - x^2}\\frac{dy}{dx} = m\\cos(m\\sin^{-1} x)$. Squaring both sides yields $(1 - x^2)\\left(\\frac{dy}{dx}\\right)^2 = m^2(1 - y^2)$. Differentiating again and dividing by $2\\frac{dy}{dx}$ gives $(1 - x^2)\\frac{d^2y}{dx^2} - x\\frac{dy}{dx} = -m^2 y$.",
    difficulty: "Tricky",
    topic: "Second Order Derivatives",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 6: Application of Derivatives (math-6)
  // ==========================================
  {
    id: "OUT-MATH-06-01",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A spherical balloon is being inflated such that its radius increases at $0.5\\text{ cm/s}$. The rate of increase of its volume when its radius is $4\\text{ cm}$ is:",
    options: [
      "$32\\pi\\text{ cm}^3/\\text{s}$",
      "$16\\pi\\text{ cm}^3/\\text{s}$",
      "$64\\pi\\text{ cm}^3/\\text{s}$",
      "$8\\pi\\text{ cm}^3/\\text{s}$"
    ],
    correctIndex: 0,
    explanation: "Since $V = \\frac{4}{3}\\pi r^3$, we have $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt} = 4\\pi(4^2)(0.5) = 32\\pi\\text{ cm}^3/\\text{s}$.",
    difficulty: "Easy",
    topic: "Rate of Change",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-06-02",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The minimum value of the function $f(x) = x + \\frac{1}{x}$ for $x > 0$ is:",
    options: ["$1$", "$0$", "$4$", "$2$"],
    correctIndex: 3,
    explanation: "Setting $f'(x) = 1 - \\frac{1}{x^2} = 0$ for $x > 0$ gives $x = 1$. Since $f''(1) = \\frac{2}{1^3} = 2 > 0$, the minimum occurs at $x = 1$ with minimum value $f(1) = 1 + 1 = 2$.",
    difficulty: "Easy",
    topic: "Maxima & Minima",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-06-03",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The function $f(x) = \\tan x - 4x$ is strictly decreasing on the interval:",
    options: [
      "$\\left(\\frac{\\pi}{3}, \\frac{\\pi}{2}\\right)$",
      "$\\left(-\\frac{\\pi}{2}, -\\frac{\\pi}{3}\\right)$",
      "$\\left(-\\frac{\\pi}{3}, \\frac{\\pi}{3}\\right)$",
      "$\\left(-\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right)$"
    ],
    correctIndex: 2,
    explanation: "We have $f'(x) = \\sec^2 x - 4$. For $f$ to be strictly decreasing, $\\sec^2 x < 4 \\iff \\cos^2 x > \\frac{1}{4} \\iff |\\cos x| > \\frac{1}{2}$, which holds on $\\left(-\\frac{\\pi}{3}, \\frac{\\pi}{3}\\right)$.",
    difficulty: "Moderate",
    topic: "Increasing & Decreasing Functions",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-06-04",
    subject: "mathematics",
    chapterId: "math-6",
    question: "A wire of length $20\\text{ m}$ is bent into the form of a circular sector of maximum area. The radius of the sector is:",
    options: ["$4\\text{ m}$", "$5\\text{ m}$", "$10\\text{ m}$", "$2.5\\text{ m}$"],
    correctIndex: 1,
    explanation: "If the sector has radius $r$ and arc length $l$, its perimeter is $2r + l = 20 \\implies l = 20 - 2r$. Its area is $A(r) = \\frac{1}{2}rl = 10r - r^2$. Setting $A'(r) = 10 - 2r = 0$ gives $r = 5\\text{ m}$ (and $A''(5) = -2 < 0$).",
    difficulty: "Moderate",
    topic: "Maxima & Minima",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-06-05",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The point on the parabola $y^2 = 2x$ that is closest to the point $(1, 4)$ is:",
    options: [
      "$(1, \\sqrt{2})$",
      "$\\left(\\frac{1}{2}, 1\\right)$",
      "$(8, 4)$",
      "$(2, 2)$"
    ],
    correctIndex: 3,
    explanation: "Any point on $y^2 = 2x$ can be written as $\\left(\\frac{t^2}{2}, t\\right)$. The squared distance to $(1, 4)$ is $D^2(t) = \\left(\\frac{t^2}{2} - 1\\right)^2 + (t - 4)^2$. Differentiating gives $\\frac{d(D^2)}{dt} = 2\\left(\\frac{t^2}{2} - 1\\right)t + 2(t - 4) = t^3 - 8 = 0 \\implies t = 2$. Thus the closest point is $(2, 2)$.",
    difficulty: "Tricky",
    topic: "Maxima & Minima",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-06-06",
    subject: "mathematics",
    chapterId: "math-6",
    question: "The maximum volume of a right circular cylinder that can be inscribed in a sphere of radius $R$ is:",
    options: [
      "$\\frac{4\\pi R^3}{3\\sqrt{3}}$",
      "$\\frac{2\\pi R^3}{3\\sqrt{3}}$",
      "$\\frac{4\\pi R^3}{3}$",
      "$\\frac{8\\pi R^3}{3\\sqrt{3}}$"
    ],
    correctIndex: 0,
    explanation: "Let the cylinder have radius $r$ and height $2h$, so $r^2 + h^2 = R^2$. Its volume is $V(h) = 2\\pi(R^2 - h^2)h = 2\\pi(R^2 h - h^3)$. Setting $V'(h) = 2\\pi(R^2 - 3h^2) = 0$ gives $h = \\frac{R}{\\sqrt{3}}$, yielding $V_{\\max} = 2\\pi\\left(\\frac{2R^3}{3\\sqrt{3}}\\right) = \\frac{4\\pi R^3}{3\\sqrt{3}}$.",
    difficulty: "Tricky",
    topic: "Maxima & Minima",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 7: Integrals (math-7)
  // ==========================================
  {
    id: "OUT-MATH-07-01",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{\\sin 2x}{1 + \\cos^2 x}\\,dx$ equals:",
    options: [
      "$\\log_e(1 + \\cos^2 x) + C$",
      "$\\tan^{-1}(\\cos x) + C$",
      "$-\\log_e(1 + \\cos^2 x) + C$",
      "$-2\\log_e(1 + \\cos^2 x) + C$"
    ],
    correctIndex: 2,
    explanation: "Substitute $t = 1 + \\cos^2 x$, so $dt = -2\\cos x\\sin x\\,dx = -\\sin 2x\\,dx$. Then $\\int \\frac{\\sin 2x}{1 + \\cos^2 x}\\,dx = -\\int \\frac{dt}{t} = -\\log_e(1 + \\cos^2 x) + C$.",
    difficulty: "Easy",
    topic: "Substitution & Partial Fractions",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-07-02",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of the definite integral $\\int_0^{\\pi/2} \\sin^2 x\\,dx$ is:",
    options: ["$\\frac{\\pi}{4}$", "$\\frac{\\pi}{2}$", "$\\frac{\\pi}{8}$", "$1$"],
    correctIndex: 0,
    explanation: "Using $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$, we get $\\int_0^{\\pi/2} \\frac{1 - \\cos 2x}{2}\\,dx = \\left[\\frac{x}{2} - \\frac{\\sin 2x}{4}\\right]_0^{\\pi/2} = \\frac{\\pi}{4}$.",
    difficulty: "Easy",
    topic: "Definite Integrals",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-07-03",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The indefinite integral $\\int \\frac{dx}{\\sqrt{x^2 + 4x + 8}}$ is equal to:",
    options: [
      "$\\frac{1}{2}\\tan^{-1}\\left(\\frac{x + 2}{2}\\right) + C$",
      "$\\log_e\\left|(x + 2) + \\sqrt{x^2 + 4x + 8}\\right| + C$",
      "$\\sin^{-1}\\left(\\frac{x + 2}{2}\\right) + C$",
      "$2\\sqrt{x^2 + 4x + 8} + C$"
    ],
    correctIndex: 1,
    explanation: "Completing the square gives $x^2 + 4x + 8 = (x + 2)^2 + 2^2$. Using $\\int \\frac{du}{\\sqrt{u^2 + a^2}} = \\log_e\\left|u + \\sqrt{u^2 + a^2}\\right| + C$, we obtain $\\log_e\\left|(x + 2) + \\sqrt{x^2 + 4x + 8}\\right| + C$.",
    difficulty: "Moderate",
    topic: "Standard Integrals",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-07-04",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_1^4 \\frac{\\sqrt{x}}{\\sqrt{5 - x} + \\sqrt{x}}\\,dx$ is:",
    options: ["$3$", "$2$", "$\\frac{5}{2}$", "$\\frac{3}{2}$"],
    correctIndex: 3,
    explanation: "Let $I = \\int_1^4 \\frac{\\sqrt{x}}{\\sqrt{5 - x} + \\sqrt{x}}\\,dx$. Replacing $x$ with $1 + 4 - x = 5 - x$ gives $I = \\int_1^4 \\frac{\\sqrt{5 - x}}{\\sqrt{x} + \\sqrt{5 - x}}\\,dx$. Adding the two equations gives $2I = \\int_1^4 1\\,dx = 3 \\implies I = \\frac{3}{2}$.",
    difficulty: "Moderate",
    topic: "Properties of Definite Integrals",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-07-05",
    subject: "mathematics",
    chapterId: "math-7",
    question: "The value of $\\int_0^{\\pi/4} \\log_e(1 + \\tan x)\\,dx$ is:",
    options: [
      "$\\frac{\\pi}{4}\\log_e 2$",
      "$\\frac{\\pi}{2}\\log_e 2$",
      "$\\frac{\\pi}{8}\\log_e 2$",
      "$\\frac{\\pi}{16}\\log_e 2$"
    ],
    correctIndex: 2,
    explanation: "Let $I = \\int_0^{\\pi/4} \\log_e(1 + \\tan x)\\,dx$. Using $x \\to \\frac{\\pi}{4} - x$, $\\tan\\left(\\frac{\\pi}{4} - x\\right) = \\frac{1 - \\tan x}{1 + \\tan x}$, so $I = \\int_0^{\\pi/4} \\log_e\\left(\\frac{2}{1 + \\tan x}\\right)\\,dx = \\frac{\\pi}{4}\\log_e 2 - I$. Hence $2I = \\frac{\\pi}{4}\\log_e 2 \\implies I = \\frac{\\pi}{8}\\log_e 2$.",
    difficulty: "Tricky",
    topic: "Properties of Definite Integrals",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-07-06",
    subject: "mathematics",
    chapterId: "math-7",
    question: "If $f(x) = \\int_0^{x^2} \\frac{t^2 - 5t + 4}{2 + e^t}\\,dt$ for $x \\in \\mathbb{R}$, then the number of real values of $x$ at which $f'(x) = 0$ is:",
    options: ["$2$", "$5$", "$4$", "$3$"],
    correctIndex: 1,
    explanation: "By the Fundamental Theorem of Calculus and chain rule, $f'(x) = \\frac{x^4 - 5x^2 + 4}{2 + e^{x^2}} \\cdot 2x = \\frac{2x(x^2 - 1)(x^2 - 4)}{2 + e^{x^2}}$. Since $2 + e^{x^2} > 0$, $f'(x) = 0$ when $x \\in \\{0, -1, 1, -2, 2\\}$, which is $5$ real values.",
    difficulty: "Tricky",
    topic: "Fundamental Theorem of Calculus",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 8: Application of Integrals (math-8)
  // ==========================================
  {
    id: "OUT-MATH-08-01",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the curve $y = x^3$, the $x$-axis, and the lines $x = 0$ and $x = 2$ (in sq. units) is:",
    options: ["$2$", "$8$", "$16$", "$4$"],
    correctIndex: 3,
    explanation: "Since $x^3 \\ge 0$ on $[0, 2]$, the required area is $\\int_0^2 x^3\\,dx = \\left[\\frac{x^4}{4}\\right]_0^2 = \\frac{16}{4} - 0 = 4$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-08-02",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the parabola $y = 4 - x^2$ and the $x$-axis (in sq. units) is:",
    options: ["$\\frac{16}{3}$", "$\\frac{32}{3}$", "$\\frac{64}{3}$", "$8$"],
    correctIndex: 1,
    explanation: "The curve meets the $x$-axis at $x = \\pm 2$. By symmetry, the area is $2\\int_0^2 (4 - x^2)\\,dx = 2\\left[4x - \\frac{x^3}{3}\\right]_0^2 = 2\\left(8 - \\frac{8}{3}\\right) = \\frac{32}{3}$ sq. units.",
    difficulty: "Easy",
    topic: "Area Under Simple Curves",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-08-03",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region enclosed between the two parabolas $y^2 = 4x$ and $x^2 = 4y$ (in sq. units) is:",
    options: ["$\\frac{8}{3}$", "$\\frac{32}{3}$", "$\\frac{16}{3}$", "$4$"],
    correctIndex: 2,
    explanation: "The parabolas intersect at $(0, 0)$ and $(4, 4)$. The enclosed area is $\\int_0^4 \\left(2\\sqrt{x} - \\frac{x^2}{4}\\right)\\,dx = \\left[\\frac{4}{3}x^{3/2} - \\frac{x^3}{12}\\right]_0^4 = \\frac{32}{3} - \\frac{16}{3} = \\frac{16}{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-08-04",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region bounded by the parabola $y = x^2$ and the line $y = x + 2$ (in sq. units) is:",
    options: ["$\\frac{9}{2}$", "$\\frac{7}{2}$", "$4$", "$5$"],
    correctIndex: 0,
    explanation: "Solving $x^2 = x + 2$ gives $x = -1$ and $x = 2$. The area is $\\int_{-1}^2 (x + 2 - x^2)\\,dx = \\left[\\frac{x^2}{2} + 2x - \\frac{x^3}{3}\\right]_{-1}^2 = \\left(2 + 4 - \\frac{8}{3}\\right) - \\left(\\frac{1}{2} - 2 + \\frac{1}{3}\\right) = \\frac{10}{3} + \\frac{7}{6} = \\frac{9}{2}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-08-05",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region $\\{(x, y) : x^2 \\le y \\le |x|\\}$ (in sq. units) is:",
    options: ["$\\frac{1}{6}$", "$\\frac{2}{3}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$"],
    correctIndex: 3,
    explanation: "Since the region is symmetric about the $y$-axis and $x^2 = x$ for $x \\ge 0$ gives $x = 0, 1$, the total area is $2\\int_0^1 (x - x^2)\\,dx = 2\\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 = 2\\left(\\frac{1}{2} - \\frac{1}{3}\\right) = \\frac{1}{3}$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Bounded by Lines & Parabolas",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-08-06",
    subject: "mathematics",
    chapterId: "math-8",
    question: "The area of the region enclosed by the curve $|x| + |y| = 3$ (in sq. units) is:",
    options: ["$9$", "$18$", "$12$", "$36$"],
    correctIndex: 1,
    explanation: "The equation $|x| + |y| = 3$ forms a square with vertices $(3, 0), (0, 3), (-3, 0), (0, -3)$. By symmetry, the total area is $4\\int_0^3 (3 - x)\\,dx = 4\\left(\\frac{9}{2}\\right) = 18$ sq. units.",
    difficulty: "Tricky",
    topic: "Area Under Simple Curves",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 9: Differential Equations (math-9)
  // ==========================================
  {
    id: "OUT-MATH-09-01",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The integrating factor of the linear differential equation $\\frac{dy}{dx} + \\frac{2}{x}y = x^2$ ($x > 0$) is:",
    options: ["$x^2$", "$x$", "$\\frac{1}{x^2}$", "$e^{2x}$"],
    correctIndex: 0,
    explanation: "Here $P(x) = \\frac{2}{x}$, so the integrating factor is $e^{\\int \\frac{2}{x}\\,dx} = e^{2\\log_e x} = x^2$.",
    difficulty: "Easy",
    topic: "Linear Differential Equations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-09-02",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The number of arbitrary constants in the particular solution of a differential equation of third order is:",
    options: ["$3$", "$2$", "$0$", "$1$"],
    correctIndex: 2,
    explanation: "A particular solution is obtained by assigning specific values to all arbitrary constants in the general solution. Therefore, a particular solution of any order contains $0$ arbitrary constants.",
    difficulty: "Easy",
    topic: "Order & Degree",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-09-03",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The order and degree of the differential equation $\\sqrt{1 + \\frac{d^2y}{dx^2}} = \\left(\\frac{dy}{dx}\\right)^2$ are respectively:",
    options: ["$2$ and $2$", "$1$ and $4$", "$2$ and $4$", "$2$ and $1$"],
    correctIndex: 3,
    explanation: "Squaring both sides to remove the radical gives $1 + \\frac{d^2y}{dx^2} = \\left(\\frac{dy}{dx}\\right)^4$. The highest order derivative is $\\frac{d^2y}{dx^2}$ (order $2$) and its power is $1$ (degree $1$).",
    difficulty: "Moderate",
    topic: "Order & Degree",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-09-04",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The general solution of $\\frac{dy}{dx} + y\\cot x = 2\\cos x$ ($0 < x < \\pi$) is:",
    options: [
      "$y\\cos x = \\sin^2 x + C$",
      "$y\\sin x = \\sin^2 x + C$",
      "$y\\sin x = \\cos^2 x + C$",
      "$y\\sin x = 2\\sin x + C$"
    ],
    correctIndex: 1,
    explanation: "The integrating factor is $e^{\\int \\cot x\\,dx} = \\sin x$. Multiplying through gives $\\frac{d}{dx}(y\\sin x) = 2\\sin x\\cos x$, so integrating yields $y\\sin x = \\sin^2 x + C$.",
    difficulty: "Moderate",
    topic: "Linear Differential Equations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-09-05",
    subject: "mathematics",
    chapterId: "math-9",
    question: "If $y(x)$ satisfies $(1 + x^2)\\frac{dy}{dx} + 2xy = \\frac{1}{1 + x^2}$ with $y(0) = 0$, then $y(1)$ equals:",
    options: ["$\\frac{\\pi}{8}$", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{2}$", "$\\frac{\\pi}{16}$"],
    correctIndex: 0,
    explanation: "The left-hand side is $\\frac{d}{dx}\\left[(1 + x^2)y\\right] = \\frac{1}{1 + x^2}$. Integrating gives $(1 + x^2)y = \\tan^{-1} x + C$. Using $y(0) = 0$ gives $C = 0$. At $x = 1$, $2y(1) = \\frac{\\pi}{4} \\implies y(1) = \\frac{\\pi}{8}$.",
    difficulty: "Tricky",
    topic: "Linear Differential Equations",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-09-06",
    subject: "mathematics",
    chapterId: "math-9",
    question: "The particular solution of the differential equation $x\\,dy - y\\,dx = \\sqrt{x^2 - y^2}\\,dx$ ($x > 0$) passing through $(1, 0)$ is:",
    options: [
      "$y = x\\cos(\\log_e x)$",
      "$y = x e^{\\sin x}$",
      "$y = x\\sin(\\log_e x)$",
      "$y = \\sin(x\\log_e x)$"
    ],
    correctIndex: 2,
    explanation: "Dividing by $x\\,dx$ gives $\\frac{dy}{dx} = \\frac{y}{x} + \\sqrt{1 - \\left(\\frac{y}{x}\\right)^2}$. Substituting $y = vx$ gives $v + x\\frac{dv}{dx} = v + \\sqrt{1 - v^2} \\implies \\int \\frac{dv}{\\sqrt{1 - v^2}} = \\int \\frac{dx}{x}$, so $\\sin^{-1}\\left(\\frac{y}{x}\\right) = \\log_e x + C$. Since $y(1) = 0$, $C = 0$, giving $y = x\\sin(\\log_e x)$.",
    difficulty: "Tricky",
    topic: "Variable Separable & Homogeneous",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 10: Vector Algebra (math-10)
  // ==========================================
  {
    id: "OUT-MATH-10-01",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\vec{a} = 2\\hat{i} - 3\\hat{j} + \\hat{k}$ and $\\vec{b} = \\hat{i} + 2\\hat{j} - 2\\hat{k}$, then $|\\vec{a} + 2\\vec{b}|$ equals:",
    options: ["$\\sqrt{24}$", "$\\sqrt{26}$", "$\\sqrt{29}$", "$\\sqrt{18}$"],
    correctIndex: 1,
    explanation: "We compute $\\vec{a} + 2\\vec{b} = (2 + 2)\\hat{i} + (-3 + 4)\\hat{j} + (1 - 4)\\hat{k} = 4\\hat{i} + \\hat{j} - 3\\hat{k}$. Its magnitude is $\\sqrt{4^2 + 1^2 + (-3)^2} = \\sqrt{26}$.",
    difficulty: "Easy",
    topic: "Vector Addition & Magnitude",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-10-02",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If two non-zero vectors $\\vec{a}$ and $\\vec{b}$ satisfy $|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|$, then the angle between $\\vec{a}$ and $\\vec{b}$ is:",
    options: ["$0$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{2}$"],
    correctIndex: 3,
    explanation: "Squaring both sides gives $|\\vec{a}|^2 + |\\vec{b}|^2 + 2\\vec{a}\\cdot\\vec{b} = |\\vec{a}|^2 + |\\vec{b}|^2 - 2\\vec{a}\\cdot\\vec{b} \\implies 4(\\vec{a}\\cdot\\vec{b}) = 0 \\implies \\vec{a} \\perp \\vec{b}$. Thus the angle between them is $\\frac{\\pi}{2}$.",
    difficulty: "Easy",
    topic: "Dot & Cross Product",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-10-03",
    subject: "mathematics",
    chapterId: "math-10",
    question: "The area of the parallelogram whose diagonals are $\\vec{d}_1 = 3\\hat{i} + \\hat{j} - 2\\hat{k}$ and $\\vec{d}_2 = \\hat{i} - 3\\hat{j} + 4\\hat{k}$ is (in sq. units):",
    options: ["$5\\sqrt{3}$", "$10\\sqrt{3}$", "$5\\sqrt{6}$", "$15\\sqrt{3}$"],
    correctIndex: 0,
    explanation: "The area of a parallelogram with diagonals $\\vec{d}_1, \\vec{d}_2$ is $\\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|$. Here $\\vec{d}_1 \\times \\vec{d}_2 = -2\\hat{i} - 14\\hat{j} - 10\\hat{k}$, whose magnitude is $\\sqrt{4 + 196 + 100} = 10\\sqrt{3}$. Hence the area is $\\frac{1}{2}(10\\sqrt{3}) = 5\\sqrt{3}$ sq. units.",
    difficulty: "Moderate",
    topic: "Area of Triangle & Parallelogram",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-10-04",
    subject: "mathematics",
    chapterId: "math-10",
    question: "Let $\\vec{a} = \\hat{i} + 4\\hat{j} + 2\\hat{k}$, $\\vec{b} = 3\\hat{i} - 2\\hat{j} + 7\\hat{k}$, and $\\vec{c} = 2\\hat{i} - \\hat{j} + 4\\hat{k}$. A vector $\\vec{d}$ perpendicular to both $\\vec{a}$ and $\\vec{b}$ such that $\\vec{c} \\cdot \\vec{d} = 15$ is:",
    options: [
      "$\\frac{1}{3}(160\\hat{i} + 5\\hat{j} - 70\\hat{k})$",
      "$\\frac{1}{3}(32\\hat{i} - \\hat{j} - 14\\hat{k})$",
      "$\\frac{1}{3}(160\\hat{i} - 5\\hat{j} - 70\\hat{k})$",
      "$5(32\\hat{i} - \\hat{j} - 14\\hat{k})$"
    ],
    correctIndex: 2,
    explanation: "Since $\\vec{d} \\perp \\vec{a}$ and $\\vec{d} \\perp \\vec{b}$, $\\vec{d} = \\lambda(\\vec{a} \\times \\vec{b}) = \\lambda(32\\hat{i} - \\hat{j} - 14\\hat{k})$. Then $\\vec{c} \\cdot \\vec{d} = \\lambda(64 + 1 - 56) = 9\\lambda = 15 \\implies \\lambda = \\frac{5}{3}$, giving $\\vec{d} = \\frac{1}{3}(160\\hat{i} - 5\\hat{j} - 70\\hat{k})$.",
    difficulty: "Moderate",
    topic: "Dot & Cross Product",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-10-05",
    subject: "mathematics",
    chapterId: "math-10",
    question: "Let $\\vec{a}, \\vec{b}, \\vec{c}$ be vectors of magnitudes $3, 4, 12$ respectively. If the projection of $\\vec{b}$ along $\\vec{a}$ equals the projection of $\\vec{c}$ along $\\vec{a}$, and $\\vec{b} \\perp \\vec{c}$, then $|\\vec{a} - \\vec{b} + \\vec{c}|$ equals:",
    options: ["$11$", "$13$", "$15$", "$17$"],
    correctIndex: 1,
    explanation: "Equal projections along $\\vec{a}$ imply $\\vec{a} \\cdot \\vec{b} = \\vec{a} \\cdot \\vec{c}$, while $\\vec{b} \\perp \\vec{c}$ implies $\\vec{b} \\cdot \\vec{c} = 0$. Expanding $|\\vec{a} - \\vec{b} + \\vec{c}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 - 2\\vec{a}\\cdot\\vec{b} + 2\\vec{a}\\cdot\\vec{c} - 2\\vec{b}\\cdot\\vec{c} = 3^2 + 4^2 + 12^2 = 169$. Hence $|\\vec{a} - \\vec{b} + \\vec{c}| = 13$.",
    difficulty: "Tricky",
    topic: "Projection & Dot Product",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-10-06",
    subject: "mathematics",
    chapterId: "math-10",
    question: "If $\\hat{a}$ and $\\hat{b}$ are two unit vectors inclined at an angle $\\theta \\in [0, \\pi]$ such that $|\\hat{a} - \\hat{b}| < 1$, then $\\theta$ lies in:",
    options: [
      "$\\left(\\frac{\\pi}{3}, \\frac{2\\pi}{3}\\right)$",
      "$\\left(\\frac{\\pi}{2}, \\pi\\right]$",
      "$\\left(\\frac{2\\pi}{3}, \\pi\\right]$",
      "$\\left[0, \\frac{\\pi}{3}\\right)$"
    ],
    correctIndex: 3,
    explanation: "We have $|\\hat{a} - \\hat{b}|^2 = 1 + 1 - 2\\cos\\theta = 4\\sin^2\\frac{\\theta}{2} < 1$. Since $\\theta \\in [0, \\pi]$, $\\sin\\frac{\\theta}{2} \\ge 0$, so $\\sin\\frac{\\theta}{2} < \\frac{1}{2} \\implies \\frac{\\theta}{2} < \\frac{\\pi}{6} \\implies \\theta \\in \\left[0, \\frac{\\pi}{3}\\right)$.",
    difficulty: "Tricky",
    topic: "Projection & Unit Vectors",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 11: Three Dimensional Geometry (math-11)
  // ==========================================
  {
    id: "OUT-MATH-11-01",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The vector equation of the line passing through $(2, -1, 4)$ and parallel to the $z$-axis is:",
    options: [
      "$\\vec{r} = (2\\hat{i} - \\hat{j} + 4\\hat{k}) + \\lambda\\hat{i}$",
      "$\\vec{r} = \\hat{k} + \\lambda(2\\hat{i} - \\hat{j} + 4\\hat{k})$",
      "$\\vec{r} = (2\\hat{i} - \\hat{j} + 4\\hat{k}) + \\lambda\\hat{k}$",
      "$\\vec{r} = (2\\hat{i} - \\hat{j} + 4\\hat{k}) + \\lambda(\\hat{i} + \\hat{j})$"
    ],
    correctIndex: 2,
    explanation: "The position vector of $(2, -1, 4)$ is $2\\hat{i} - \\hat{j} + 4\\hat{k}$ and the direction vector parallel to the $z$-axis is $\\hat{k}$. Thus the line is $\\vec{r} = (2\\hat{i} - \\hat{j} + 4\\hat{k}) + \\lambda\\hat{k}$.",
    difficulty: "Easy",
    topic: "Line Equations in Space",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-11-02",
    subject: "mathematics",
    chapterId: "math-11",
    question: "If a line makes angles $\\frac{\\pi}{3}$ and $\\frac{\\pi}{4}$ with the positive $x$-axis and $y$-axis respectively, then the acute angle it makes with the $z$-axis is:",
    options: ["$\\frac{\\pi}{3}$", "$\\frac{\\pi}{6}$", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{2}$"],
    correctIndex: 0,
    explanation: "Using $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$, we get $\\left(\\frac{1}{2}\\right)^2 + \\left(\\frac{1}{\\sqrt{2}}\\right)^2 + \\cos^2\\gamma = 1 \\implies \\cos^2\\gamma = \\frac{1}{4}$. For an acute angle $\\gamma$, $\\cos\\gamma = \\frac{1}{2} \\implies \\gamma = \\frac{\\pi}{3}$.",
    difficulty: "Easy",
    topic: "Direction Cosines & Ratios",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-11-03",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The perpendicular distance of the point $P(1, 2, 3)$ from the $x$-axis is:",
    options: ["$1$", "$\\sqrt{5}$", "$\\sqrt{14}$", "$\\sqrt{13}$"],
    correctIndex: 3,
    explanation: "The foot of the perpendicular from $P(1, 2, 3)$ to the $x$-axis is $(1, 0, 0)$. Hence the perpendicular distance is $\\sqrt{(1 - 1)^2 + (2 - 0)^2 + (3 - 0)^2} = \\sqrt{13}$.",
    difficulty: "Moderate",
    topic: "3D Distance",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-11-04",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The shortest distance between the skew lines $\\vec{r} = (\\hat{i} + \\hat{j}) + \\lambda(2\\hat{i} - \\hat{j} + \\hat{k})$ and $\\vec{r} = (2\\hat{i} + \\hat{j} - \\hat{k}) + \\mu(3\\hat{i} - 5\\hat{j} + 2\\hat{k})$ is:",
    options: [
      "$\\frac{4}{\\sqrt{59}}$",
      "$\\frac{10}{\\sqrt{59}}$",
      "$\\frac{7}{\\sqrt{59}}$",
      "$\\frac{5}{\\sqrt{59}}$"
    ],
    correctIndex: 1,
    explanation: "Here $\\vec{a}_2 - \\vec{a}_1 = \\hat{i} - \\hat{k}$ and $\\vec{b}_1 \\times \\vec{b}_2 = 3\\hat{i} - \\hat{j} - 7\\hat{k}$, with $|\\vec{b}_1 \\times \\vec{b}_2| = \\sqrt{9 + 1 + 49} = \\sqrt{59}$. The shortest distance is $\\frac{|(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|} = \\frac{|3 + 0 + 7|}{\\sqrt{59}} = \\frac{10}{\\sqrt{59}}$.",
    difficulty: "Moderate",
    topic: "Angle & Shortest Distance Between Lines",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-11-05",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The length of the perpendicular drawn from the point $(2, 4, -1)$ to the line $\\frac{x + 5}{1} = \\frac{y + 3}{4} = \\frac{z - 6}{-9}$ is:",
    options: ["$5$", "$\\sqrt{41}$", "$7$", "$9$"],
    correctIndex: 2,
    explanation: "Any point on the line is $Q(\\lambda - 5, 4\\lambda - 3, -9\\lambda + 6)$. The vector $\\vec{PQ} = (\\lambda - 7, 4\\lambda - 7, -9\\lambda + 7)$ is perpendicular to $(1, 4, -9)$, giving $(\\lambda - 7) + 4(4\\lambda - 7) - 9(-9\\lambda + 7) = 98\\lambda - 98 = 0 \\implies \\lambda = 1$. Thus $\\vec{PQ} = (-6, -3, -2)$ and its length is $\\sqrt{36 + 9 + 4} = 7$.",
    difficulty: "Tricky",
    topic: "Line Equations in Space",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-11-06",
    subject: "mathematics",
    chapterId: "math-11",
    question: "The image (reflection) of the point $P(1, 2, 3)$ in the line $\\frac{x - 6}{3} = \\frac{y - 7}{2} = \\frac{z - 7}{-2}$ is:",
    options: [
      "$(5, 8, 15)$",
      "$(3, 5, 9)$",
      "$(4, 7, 12)$",
      "$(7, 10, 17)$"
    ],
    correctIndex: 0,
    explanation: "The foot of the perpendicular $Q(3\\lambda + 6, 2\\lambda + 7, -2\\lambda + 7)$ satisfies $\\vec{PQ} \\cdot (3, 2, -2) = 0 \\implies 3(3\\lambda + 5) + 2(2\\lambda + 5) - 2(-2\\lambda + 4) = 17\\lambda + 17 = 0 \\implies \\lambda = -1$, so $Q = (3, 5, 9)$. Since $Q$ is the midpoint of $P$ and its image $P'$, we get $P' = 2Q - P = (5, 8, 15)$.",
    difficulty: "Tricky",
    topic: "Line Equations in Space",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 12: Linear Programming (math-12)
  // ==========================================
  {
    id: "OUT-MATH-12-01",
    subject: "mathematics",
    chapterId: "math-12",
    question: "The maximum value of $Z = 5x + 2y$ subject to the constraints $x + 2y \\le 10$, $x \\ge 0$, $y \\ge 0$ is:",
    options: ["$10$", "$25$", "$60$", "$50$"],
    correctIndex: 3,
    explanation: "The corner points of the feasible region are $(0, 0)$, $(10, 0)$, and $(0, 5)$. Evaluating $Z = 5x + 2y$ gives $0$, $50$, and $10$ respectively. Thus the maximum value is $50$.",
    difficulty: "Easy",
    topic: "Feasible Region & Corner Points",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-12-02",
    subject: "mathematics",
    chapterId: "math-12",
    question: "If a linear programming problem with a bounded feasible region attains its maximum value of $Z = ax + by$ at two adjacent corner points $P$ and $Q$, then:",
    options: [
      "$Z$ attains its minimum at the midpoint of $PQ$",
      "$Z$ attains the same maximum value at every point on the line segment $PQ$",
      "The feasible region must be unbounded",
      "The objective function has no optimal value"
    ],
    correctIndex: 1,
    explanation: "By the Fundamental Theorem of Linear Programming, if $Z = ax + by$ attains the same optimal value at two corner points $P$ and $Q$, then every point on the line segment joining $P$ and $Q$ yields the same optimal value.",
    difficulty: "Easy",
    topic: "Feasible Region & Corner Points",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-12-03",
    subject: "mathematics",
    chapterId: "math-12",
    question: "For the LPP: Minimize $Z = 3x + 2y$ subject to $x + y \\ge 8$, $3x + 5y \\le 15$, $x \\ge 0$, $y \\ge 0$, the minimum value of $Z$ is:",
    options: [
      "No feasible solution exists",
      "$16$",
      "$24$",
      "$15$"
    ],
    correctIndex: 0,
    explanation: "Since $x, y \\ge 0$ and $x + y \\ge 8$, we must have $3x + 5y \\ge 3(x + y) \\ge 24$, which contradicts $3x + 5y \\le 15$. Thus the feasible region is empty and no feasible solution exists.",
    difficulty: "Moderate",
    topic: "LPP Formulation & Feasibility",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-12-04",
    subject: "mathematics",
    chapterId: "math-12",
    question: "The corner points of the bounded feasible region determined by $2x + y \\le 10$, $x + 3y \\le 15$, $x \\ge 0$, $y \\ge 0$ are $(0, 0)$, $(5, 0)$, $(0, 5)$, and $(p, q)$. Then $p + q$ equals:",
    options: ["$5$", "$6$", "$7$", "$8$"],
    correctIndex: 2,
    explanation: "Solving $2x + y = 10$ and $x + 3y = 15$ simultaneously gives $x + 3(10 - 2x) = 15 \\implies 5x = 15 \\implies x = 3$, and $y = 10 - 6 = 4$. Hence $(p, q) = (3, 4)$ and $p + q = 7$.",
    difficulty: "Moderate",
    topic: "Feasible Region & Corner Points",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-12-05",
    subject: "mathematics",
    chapterId: "math-12",
    question: "Consider minimizing $Z = x + 2y$ subject to $x + y \\ge 3$, $x + 3y \\ge 6$, $x \\ge 0$, $y \\ge 0$. What is the minimum value of $Z$?",
    options: ["$6$", "$3$", "No minimum exists", "$\\frac{9}{2}$"],
    correctIndex: 3,
    explanation: "The corner points of the unbounded feasible region are $(6, 0)$, $\\left(\\frac{3}{2}, \\frac{3}{2}\\right)$, and $(0, 3)$, at which $Z = 6, \\frac{9}{2}, 6$ respectively. Since $x + 2y = \\frac{1}{2}(x + y) + \\frac{1}{2}(x + 3y) \\ge \\frac{3}{2} + 3 = \\frac{9}{2}$ for all feasible points, the half-plane $x + 2y < \\frac{9}{2}$ is disjoint from the feasible region. Thus the minimum value is $\\frac{9}{2}$.",
    difficulty: "Tricky",
    topic: "Bounded & Unbounded Optimization",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-12-06",
    subject: "mathematics",
    chapterId: "math-12",
    question: "A bounded feasible region has corner points $(0, 0)$, $(6, 0)$, $(4, 4)$, and $(0, 5)$. If $Z = px + qy$ ($p > 0, q > 0$) attains its unique maximum at $(4, 4)$ and $Z(4, 4) = 2Z(6, 0)$, then the ratio $p : q$ is:",
    options: ["$2 : 1$", "$1 : 2$", "$3 : 2$", "$1 : 3$"],
    correctIndex: 1,
    explanation: "Given $4p + 4q = 2(6p) = 12p$, we get $4q = 8p \\implies q = 2p$, so $p : q = 1 : 2$. Checking the other corners: $Z(0, 5) = 5q = 10p < 12p = Z(4, 4)$ and $Z(6, 0) = 6p$, confirming $(4, 4)$ is the unique maximum.",
    difficulty: "Tricky",
    topic: "Bounded & Unbounded Optimization",
    source: "Outside Bank Exclusive"
  },

  // ==========================================
  // Chapter 13: Probability (math-13)
  // ==========================================
  {
    id: "OUT-MATH-13-01",
    subject: "mathematics",
    chapterId: "math-13",
    question: "If $A$ and $B$ are two mutually exclusive events with $P(A) = \\frac{3}{5}$ and $P(B) = \\frac{1}{5}$, then $P(A \\mid B')$ is equal to:",
    options: ["$\\frac{3}{4}$", "$\\frac{3}{5}$", "$\\frac{4}{5}$", "$\\frac{1}{4}$"],
    correctIndex: 0,
    explanation: "Since $A$ and $B$ are mutually exclusive, $A \\subseteq B'$ so $P(A \\cap B') = P(A) = \\frac{3}{5}$. Also $P(B') = 1 - \\frac{1}{5} = \\frac{4}{5}$. Therefore $P(A \\mid B') = \\frac{P(A \\cap B')}{P(B')} = \\frac{3/5}{4/5} = \\frac{3}{4}$.",
    difficulty: "Easy",
    topic: "Conditional Probability",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-13-02",
    subject: "mathematics",
    chapterId: "math-13",
    question: "A fair die is rolled. Consider the events $E = \\{1, 3, 5\\}$ and $F = \\{2, 3\\}$. Then $P(E \\mid F)$ equals:",
    options: ["$\\frac{1}{3}$", "$\\frac{1}{6}$", "$\\frac{1}{2}$", "$\\frac{2}{3}$"],
    correctIndex: 2,
    explanation: "Here $E \\cap F = \\{3\\}$, so $P(E \\cap F) = \\frac{1}{6}$ and $P(F) = \\frac{2}{6} = \\frac{1}{3}$. Thus $P(E \\mid F) = \\frac{1/6}{2/6} = \\frac{1}{2}$.",
    difficulty: "Easy",
    topic: "Conditional Probability",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-13-03",
    subject: "mathematics",
    chapterId: "math-13",
    question: "A card from a standard pack of $52$ cards is lost. From the remaining $51$ cards, two cards are drawn at random and are found to be both diamonds. The probability that the lost card was a diamond is:",
    options: ["$\\frac{13}{50}$", "$\\frac{11}{50}$", "$\\frac{1}{4}$", "$\\frac{12}{51}$"],
    correctIndex: 1,
    explanation: "Let $E_1$ be the event that the lost card is a diamond ($P(E_1) = \\frac{1}{4}$) and $E_2$ that it is not ($P(E_2) = \\frac{3}{4}$). Given $A$ (two diamonds drawn from $51$), $P(A \\mid E_1) = \\frac{\\binom{12}{2}}{\\binom{51}{2}}$ and $P(A \\mid E_2) = \\frac{\\binom{13}{2}}{\\binom{51}{2}}$. By Bayes' theorem, $P(E_1 \\mid A) = \\frac{\\frac{1}{4}(12 \\times 11)}{\\frac{1}{4}(12 \\times 11) + \\frac{3}{4}(13 \\times 12)} = \\frac{11}{11 + 39} = \\frac{11}{50}$.",
    difficulty: "Moderate",
    topic: "Bayes' Theorem",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-13-04",
    subject: "mathematics",
    chapterId: "math-13",
    question: "Two balls are drawn at random with replacement from a box containing $10$ black and $8$ red balls. The probability that one ball is black and the other is red is:",
    options: ["$\\frac{20}{81}$", "$\\frac{80}{153}$", "$\\frac{25}{81}$", "$\\frac{40}{81}$"],
    correctIndex: 3,
    explanation: "With replacement, $P(\\text{Black}) = \\frac{10}{18} = \\frac{5}{9}$ and $P(\\text{Red}) = \\frac{8}{18} = \\frac{4}{9}$. The required event occurs as (Black, Red) or (Red, Black), so the probability is $2 \\times \\frac{5}{9} \\times \\frac{4}{9} = \\frac{40}{81}$.",
    difficulty: "Moderate",
    topic: "Independent Events & Multiplication Theorem",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-13-05",
    subject: "mathematics",
    chapterId: "math-13",
    question: "An urn contains $5$ red and $5$ black balls. A ball is drawn at random, its colour is noted, and it is returned to the urn along with $2$ additional balls of the same colour. A second ball is then drawn and found to be red. The probability that the first ball drawn was also red is:",
    options: ["$\\frac{7}{12}$", "$\\frac{1}{2}$", "$\\frac{5}{12}$", "$\\frac{7}{10}$"],
    correctIndex: 0,
    explanation: "Let $R_1, B_1$ be the events of drawing red or black first ($P(R_1) = P(B_1) = \\frac{1}{2}$). Then $P(R_2 \\mid R_1) = \\frac{7}{12}$ and $P(R_2 \\mid B_1) = \\frac{5}{12}$. By Bayes' theorem, $P(R_1 \\mid R_2) = \\frac{\\frac{1}{2} \\cdot \\frac{7}{12}}{\\frac{1}{2} \\cdot \\frac{7}{12} + \\frac{1}{2} \\cdot \\frac{5}{12}} = \\frac{7}{12}$.",
    difficulty: "Tricky",
    topic: "Bayes' Theorem",
    source: "Outside Bank Exclusive"
  },
  {
    id: "OUT-MATH-13-06",
    subject: "mathematics",
    chapterId: "math-13",
    question: "Let $A$ and $B$ be two events such that $P(A) = \\frac{1}{3}$, $P(B) = \\frac{1}{4}$, and $P(A \\cup B) = \\frac{1}{2}$. Then the value of $P(A' \\mid B')$ is:",
    options: ["$\\frac{1}{3}$", "$\\frac{3}{4}$", "$\\frac{2}{3}$", "$\\frac{1}{2}$"],
    correctIndex: 2,
    explanation: "By De Morgan's law, $P(A' \\cap B') = 1 - P(A \\cup B) = 1 - \\frac{1}{2} = \\frac{1}{2}$. Since $P(B') = 1 - \\frac{1}{4} = \\frac{3}{4}$, we obtain $P(A' \\mid B') = \\frac{P(A' \\cap B')}{P(B')} = \\frac{1/2}{3/4} = \\frac{2}{3}$.",
    difficulty: "Tricky",
    topic: "Conditional Probability",
    source: "Outside Bank Exclusive"
  }
];
