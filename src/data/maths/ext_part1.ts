import { Question } from '../../types/exam';

export const MATHS_EXT_PART1: Question[] = [
  // ==========================================
  // Chapter 1: Relations and Functions (math-1)
  // ==========================================
  {
    id: "MATH-01-16",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The number of symmetric relations that can be defined on a set $A$ with $n(A) = 3$ is:",
    options: ["$8$", "$32$", "$64$", "$512$"],
    correctIndex: 2,
    explanation: "For a finite set $A$ with $n$ elements, the number of symmetric relations is $2^{\\\\frac{n(n+1)}{2}}$. Substituting $n = 3$ gives $\\\\frac{3 \\\\times 4}{2} = 6$, so the total number of symmetric relations is $2^6 = 64$.",
    difficulty: "Easy",
    topic: "Number of Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-17",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\\\{1, 2, 3\\\\}$. The relation $R = \\\\{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)\\\\}$ on $A$ is:",
    options: [
      "Equivalence relation",
      "Reflexive and symmetric only",
      "Symmetric and transitive only",
      "Reflexive and transitive only"
    ],
    correctIndex: 0,
    explanation: "$R$ contains $(1, 1), (2, 2), (3, 3)$, so it is reflexive. Since $(1, 2) \\\\in R$ and $(2, 1) \\\\in R$, it is symmetric. Also, $(1, 2), (2, 1) \\\\in R \\\\implies (1, 1) \\\\in R$ and $(2, 1), (1, 2) \\\\in R \\\\implies (2, 2) \\\\in R$, so it is transitive. Hence $R$ is an equivalence relation.",
    difficulty: "Easy",
    topic: "Equivalence Relations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-18",
    subject: "mathematics",
    chapterId: "math-1",
    question: "On the set $\\\\mathbb{N}$ of natural numbers, a relation $R$ is defined by $(a, b) \\\\in R \\\\iff a \\\\le b$. Then $R$ is:",
    options: [
      "Equivalence relation",
      "Symmetric and transitive, but not reflexive",
      "Reflexive and symmetric, but not transitive",
      "Reflexive and transitive, but not symmetric"
    ],
    correctIndex: 3,
    explanation: "Every natural number satisfies $a \\\\le a$ (reflexive). If $a \\\\le b$ and $b \\\\le c$, then $a \\\\le c$ (transitive). However, $1 \\\\le 2$ does not imply $2 \\\\le 1$, so $R$ is not symmetric.",
    difficulty: "Easy",
    topic: "Types of Relations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-19",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The function $f: \\\\mathbb{N} \\\\to \\\\mathbb{N}$ defined by $f(x) = 2x$ is:",
    options: [
      "Both one-one and onto",
      "One-one but not onto",
      "Onto but not one-one",
      "Neither one-one nor onto"
    ],
    correctIndex: 1,
    explanation: "If $f(x_1) = f(x_2)$, then $2x_1 = 2x_2 \\\\implies x_1 = x_2$, so $f$ is one-one. However, odd natural numbers such as $1 \\\\in \\\\mathbb{N}$ have no pre-image in $\\\\mathbb{N}$, so $f$ is not onto.",
    difficulty: "Easy",
    topic: "One-One & Onto Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-20",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The modulus function $f: \\\\mathbb{R} \\\\to \\\\mathbb{R}$ defined by $f(x) = |x|$ is:",
    options: [
      "One-one but not onto",
      "Onto but not one-one",
      "Neither one-one nor onto",
      "Both one-one and onto"
    ],
    correctIndex: 2,
    explanation: "Since $f(-1) = f(1) = 1$, $f$ is not one-one. Also, $|x| \\\\ge 0$ for all $x \\\\in \\\\mathbb{R}$, so negative real numbers in the codomain $\\\\mathbb{R}$ have no pre-image; thus $f$ is not onto.",
    difficulty: "Easy",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-21",
    subject: "mathematics",
    chapterId: "math-1",
    question: "If $f: \\\\mathbb{R} \\\\to \\\\mathbb{R}$ is defined by $f(x) = 4x - 7$, then $f^{-1}(x)$ is:",
    options: [
      "$\\\\frac{x + 7}{4}$",
      "$\\\\frac{x - 7}{4}$",
      "$\\\\frac{7 - x}{4}$",
      "$4x + 7$"
    ],
    correctIndex: 0,
    explanation: "Setting $y = 4x - 7$ gives $4x = y + 7 \\\\implies x = \\\\frac{y + 7}{4}$. Replacing $y$ by $x$ yields $f^{-1}(x) = \\\\frac{x + 7}{4}$.",
    difficulty: "Easy",
    topic: "Composition & Invertibility",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-22",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\\\{1, 2, 3\\\\}$ and $B = \\\\{4, 5, 6, 7\\\\}$. The total number of one-one functions from $A$ to $B$ is:",
    options: ["$12$", "$64$", "$81$", "$24$"],
    correctIndex: 3,
    explanation: "The element $1$ can be mapped in $4$ ways, $2$ in $3$ remaining ways, and $3$ in $2$ remaining ways. Thus the total number of one-one functions is ${}^4P_3 = 4 \\\\times 3 \\\\times 2 = 24$.",
    difficulty: "Easy",
    topic: "One-One & Onto Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-23",
    subject: "mathematics",
    chapterId: "math-1",
    question: "If $f, g: \\\\mathbb{R} \\\\to \\\\mathbb{R}$ are defined by $f(x) = \\\\cos x$ and $g(x) = 3x^2$, then $(g \\\\circ f)(x)$ equals:",
    options: ["$\\\\cos(3x^2)$", "$3\\\\cos^2 x$", "$3\\\\cos(x^2)$", "$9\\\\cos^2 x$"],
    correctIndex: 1,
    explanation: "By definition, $(g \\\\circ f)(x) = g(f(x)) = g(\\\\cos x) = 3(\\\\cos x)^2 = 3\\\\cos^2 x$.",
    difficulty: "Easy",
    topic: "Composition & Invertibility",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-24",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\\\{1, 2, 3, 4\\\\}$. The number of bijective functions from $A$ onto $A$ is:",
    options: ["$4$", "$16$", "$24$", "$256$"],
    correctIndex: 2,
    explanation: "A bijective function from a finite set $A$ of size $n$ onto itself is a permutation of $A$. Hence the number of bijections is $4! = 24$.",
    difficulty: "Easy",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-25",
    subject: "mathematics",
    chapterId: "math-1",
    question: "On the set $\\\\mathbb{Z}$ of integers, a relation $R$ is defined by $(a, b) \\\\in R \\\\iff |a - b|$ is a multiple of $3$. The equivalence class $[1]$ is:",
    options: [
      "$\\\\{3k + 1 : k \\\\in \\\\mathbb{Z}\\\\}$",
      "$\\\\{3k : k \\\\in \\\\mathbb{Z}\\\\}$",
      "$\\\\{3k + 2 : k \\\\in \\\\mathbb{Z}\\\\}$",
      "$\\\\{k + 3 : k \\\\in \\\\mathbb{Z}\\\\}$"
    ],
    correctIndex: 0,
    explanation: "An integer $x \\\\in [1]$ satisfies $|x - 1| = 3m$ for some integer $m \\\\ge 0$, which means $x - 1 = 3k$ for $k \\\\in \\\\mathbb{Z}$. Hence $[1] = \\\\{3k + 1 : k \\\\in \\\\mathbb{Z}\\\\}$.",
    difficulty: "Easy",
    topic: "Equivalence Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-26",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $R = \\\\{(a, b) : a = b^2\\\\}$ be a relation on $\\\\mathbb{N}$. Which of the following ordered pairs belongs to $R$?",
    options: ["$(2, 4)$", "$(9, 3)$", "$(3, 9)$", "$(4, 16)$"],
    correctIndex: 1,
    explanation: "For $(a, b) \\\\in R$, the first coordinate $a$ must equal the square of the second coordinate $b$. Checking $(9, 3)$ gives $9 = 3^2$, which is true.",
    difficulty: "Easy",
    topic: "Types of Relations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-27",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The total number of functions that can be defined from $A = \\\\{1, 2, 3\\\\}$ to $B = \\\\{a, b\\\\}$ is:",
    options: ["$6$", "$9$", "$16$", "$8$"],
    correctIndex: 3,
    explanation: "Each of the $3$ elements in $A$ can independently map to any of the $2$ elements in $B$, giving $2^3 = 8$ functions.",
    difficulty: "Easy",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-28",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The number of reflexive relations that can be defined on a set $A$ with $n(A) = 4$ is:",
    options: ["$2^4$", "$2^{16}$", "$2^{12}$", "$2^6$"],
    correctIndex: 2,
    explanation: "In $A \\\\times A$, there are $4^2 = 16$ ordered pairs, of which $4$ diagonal pairs $(a, a)$ must be included for reflexivity. Each of the remaining $16 - 4 = 12$ pairs can either be included or excluded, giving $2^{12}$ reflexive relations.",
    difficulty: "Moderate",
    topic: "Number of Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-29",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\\\mathbb{R} \\\\to \\\\mathbb{R}$ be the greatest integer function defined by $f(x) = [x]$. Then $f$ is:",
    options: [
      "Neither one-one nor onto",
      "One-one but not onto",
      "Onto but not one-one",
      "Both one-one and onto"
    ],
    correctIndex: 0,
    explanation: "Since $f(1.2) = [1.2] = 1$ and $f(1.8) = [1.8] = 1$, $f$ is not one-one. Moreover, the range of $[x]$ is $\\\\mathbb{Z} \\\\neq \\\\mathbb{R}$, so non-integers like $0.5$ have no pre-image; thus $f$ is not onto.",
    difficulty: "Moderate",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-30",
    subject: "mathematics",
    chapterId: "math-1",
    question: "If $f: \\\\mathbb{R} \\\\to \\\\mathbb{R}$ is defined by $f(x) = (3 - x^3)^{1/3}$, then $(f \\\\circ f)(x)$ equals:",
    options: ["$x^3$", "$x$", "$3 - x$", "$x^{1/3}$"],
    correctIndex: 1,
    explanation: "Computing $(f \\\\circ f)(x) = f(f(x)) = \\\\left(3 - \\\\left[(3 - x^3)^{1/3}\\\\right]^3\\\\right)^{1/3} = (3 - (3 - x^3))^{1/3} = (x^3)^{1/3} = x$.",
    difficulty: "Moderate",
    topic: "Composition & Invertibility",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-31",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\\\mathbb{R} - \\\\left\\\\{-\\\\frac{4}{3}\\\\right\\\\} \\\\to \\\\mathbb{R} - \\\\left\\\\{\\\\frac{4}{3}\\\\right\\\\}$ be defined by $f(x) = \\\\frac{4x}{3x + 4}$. The inverse of $f$ is given by:",
    options: [
      "$f^{-1}(y) = \\\\frac{4y}{3y + 4}$",
      "$f^{-1}(y) = \\\\frac{3y}{4 - 3y}$",
      "$f^{-1}(y) = \\\\frac{4y}{3y - 4}$",
      "$f^{-1}(y) = \\\\frac{4y}{4 - 3y}$"
    ],
    correctIndex: 3,
    explanation: "Let $y = \\\\frac{4x}{3x + 4}$. Cross-multiplying gives $3xy + 4y = 4x \\\\implies x(4 - 3y) = 4y \\\\implies x = \\\\frac{4y}{4 - 3y}$. Hence $f^{-1}(y) = \\\\frac{4y}{4 - 3y}$.",
    difficulty: "Moderate",
    topic: "Composition & Invertibility",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-32",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $R$ be a relation on $\\\\mathbb{R}$ defined by $(a, b) \\\\in R \\\\iff a^2 + b^2 = 1$. Then $R$ is:",
    options: [
      "Symmetric only",
      "Reflexive and symmetric only",
      "Transitive only",
      "Equivalence relation"
    ],
    correctIndex: 0,
    explanation: "Since $1^2 + 1^2 = 2 \\\\neq 1$, $R$ is not reflexive. Since $a^2 + b^2 = 1 \\\\implies b^2 + a^2 = 1$, $R$ is symmetric. Also $(1, 0) \\\\in R$ and $(0, -1) \\\\in R$, but $1^2 + (-1)^2 = 2 \\\\neq 1$, so $(1, -1) \\\\notin R$ (not transitive).",
    difficulty: "Moderate",
    topic: "Types of Relations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-33",
    subject: "mathematics",
    chapterId: "math-1",
    question: "If $f, g: \\\\mathbb{R} \\\\to \\\\mathbb{R}$ are defined by $f(x) = 8x^3$ and $g(x) = x^{1/3}$, then $(g \\\\circ f)(x)$ equals:",
    options: ["$8x$", "$4x$", "$2x$", "$x$"],
    correctIndex: 2,
    explanation: "We have $(g \\\\circ f)(x) = g(f(x)) = g(8x^3) = (8x^3)^{1/3} = 2x$.",
    difficulty: "Moderate",
    topic: "Composition & Invertibility",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-34",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $T$ be the set of all triangles in a plane and $R = \\\\{(T_1, T_2) : T_1 \\\\text{ is similar to } T_2\\\\}$. Then $R$ is:",
    options: [
      "Symmetric and transitive only",
      "An equivalence relation",
      "Reflexive and symmetric only",
      "Reflexive and transitive only"
    ],
    correctIndex: 1,
    explanation: "Every triangle is similar to itself (reflexive). If $T_1 \\\\sim T_2$, then $T_2 \\\\sim T_1$ (symmetric). If $T_1 \\\\sim T_2$ and $T_2 \\\\sim T_3$, then $T_1 \\\\sim T_3$ (transitive). Thus $R$ is an equivalence relation.",
    difficulty: "Moderate",
    topic: "Equivalence Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-35",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\\\{1, 2, 3\\\\}$ and $B = \\\\{a, b, c, d\\\\}$. The number of onto functions from $A$ to $B$ is:",
    options: ["$24$", "$64$", "$12$", "$0$"],
    correctIndex: 3,
    explanation: "A function from $A$ to $B$ can have at most $n(A) = 3$ distinct images in $B$. Since $n(B) = 4 > 3$, at least one element of $B$ must remain unmapped, so there are $0$ onto functions.",
    difficulty: "Moderate",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-36",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: [2, \\\\infty) \\\\to [1, \\\\infty)$ be defined by $f(x) = x^2 - 4x + 5$. Then $f^{-1}(x)$ is given by:",
    options: [
      "$2 + \\\\sqrt{x - 1}$",
      "$2 - \\\\sqrt{x - 1}$",
      "$1 + \\\\sqrt{x - 2}$",
      "$\\\\sqrt{x + 1} - 2$"
    ],
    correctIndex: 0,
    explanation: "Rewrite $y = x^2 - 4x + 5 = (x - 2)^2 + 1$. Thus $(x - 2)^2 = y - 1$. Since $x \\\\ge 2$, $x - 2 = \\\\sqrt{y - 1} \\\\ge 0$, giving $x = 2 + \\\\sqrt{y - 1}$. Replacing $y$ with $x$ yields $f^{-1}(x) = 2 + \\\\sqrt{x - 1}$.",
    difficulty: "Moderate",
    topic: "Composition & Invertibility",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-37",
    subject: "mathematics",
    chapterId: "math-1",
    question: "If $f, g: \\\\mathbb{R} \\\\to \\\\mathbb{R}$ are defined by $f(x) = |x|$ and $g(x) = |5x - 2|$, then $(g \\\\circ f)(-1) - (f \\\\circ g)(-1)$ equals:",
    options: ["$4$", "$10$", "$-4$", "$0$"],
    correctIndex: 2,
    explanation: "First, $(g \\\\circ f)(-1) = g(f(-1)) = g(1) = |5(1) - 2| = 3$. Next, $(f \\\\circ g)(-1) = f(g(-1)) = f(|-5 - 2|) = f(7) = 7$. Hence $(g \\\\circ f)(-1) - (f \\\\circ g)(-1) = 3 - 7 = -4$.",
    difficulty: "Moderate",
    topic: "Composition & Invertibility",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-38",
    subject: "mathematics",
    chapterId: "math-1",
    question: "On the set $\\\\mathbb{N}$ of natural numbers, let $R = \\\\{(a, b) : a \\\\text{ divides } b\\\\}$. Then $R$ is:",
    options: [
      "Symmetric and transitive only",
      "Reflexive and transitive, but not symmetric",
      "Reflexive and symmetric, but not transitive",
      "An equivalence relation"
    ],
    correctIndex: 1,
    explanation: "Every $a \\\\in \\\\mathbb{N}$ divides itself (reflexive). If $a$ divides $b$ and $b$ divides $c$, then $a$ divides $c$ (transitive). However, $2$ divides $4$ while $4$ does not divide $2$, so $R$ is not symmetric.",
    difficulty: "Moderate",
    topic: "Types of Relations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-39",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\\\mathbb{N} \\\\to \\\\mathbb{N}$ be defined by $f(x) = x^2 + x + 1$. Then $f$ is:",
    options: [
      "Both one-one and onto",
      "Onto but not one-one",
      "Neither one-one nor onto",
      "One-one but not onto"
    ],
    correctIndex: 3,
    explanation: "If $f(x_1) = f(x_2)$, then $(x_1 - x_2)(x_1 + x_2 + 1) = 0$. Since $x_1, x_2 \\\\in \\\\mathbb{N}$, $x_1 + x_2 + 1 > 0$, so $x_1 = x_2$ (one-one). For $x \\\\ge 1$, $f(x) \\\\ge 3$, so $1, 2 \\\\in \\\\mathbb{N}$ have no pre-image (not onto).",
    difficulty: "Moderate",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-40",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $R = \\\\{(1, 2), (2, 2), (1, 1), (4, 4), (1, 3), (3, 3), (3, 2)\\\\}$ be a relation on $A = \\\\{1, 2, 3, 4\\\\}$. Then $R$ is:",
    options: [
      "Reflexive and transitive, but not symmetric",
      "Reflexive and symmetric, but not transitive",
      "Symmetric and transitive, but not reflexive",
      "An equivalence relation"
    ],
    correctIndex: 0,
    explanation: "All diagonal pairs $(1,1), (2,2), (3,3), (4,4)$ belong to $R$ (reflexive). $(1,2) \\\\in R$ but $(2,1) \\\\notin R$ (not symmetric). Checking all composable pairs, $(1,3), (3,2) \\\\in R$ and $(1,2) \\\\in R$, so $R$ is transitive.",
    difficulty: "Moderate",
    topic: "Types of Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-41",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The exponential function $f: \\\\mathbb{R} \\\\to \\\\mathbb{R}$ defined by $f(x) = e^x$ is:",
    options: [
      "Both one-one and onto",
      "Onto but not one-one",
      "One-one but not onto",
      "Neither one-one nor onto"
    ],
    correctIndex: 2,
    explanation: "Since $e^{x_1} = e^{x_2} \\\\implies x_1 = x_2$, $f$ is one-one. Because $e^x > 0$ for all $x \\\\in \\\\mathbb{R}$, non-positive real numbers in the codomain $\\\\mathbb{R}$ have no pre-image, so $f$ is not onto.",
    difficulty: "Moderate",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-42",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The function $f: \\\\mathbb{R} \\\\to \\\\mathbb{R}$ defined by $f(x) = \\\\frac{x}{x^2 + 1}$ is:",
    options: [
      "One-one but not onto",
      "Neither one-one nor onto",
      "Onto but not one-one",
      "Both one-one and onto"
    ],
    correctIndex: 1,
    explanation: "Notice that $f(2) = \\\\frac{2}{5}$ and $f\\\\left(\\\\frac{1}{2}\\\\right) = \\\\frac{1/2}{5/4} = \\\\frac{2}{5}$, so $f$ is not one-one. Also $|f(x)| \\\\le \\\\frac{1}{2}$ for all $x \\\\in \\\\mathbb{R}$ (since $(|x| - 1)^2 \\\\ge 0$), so $f$ is not onto $\\\\mathbb{R}$.",
    difficulty: "Moderate",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-43",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\\\{1, 2, 3\\\\}$. The number of relations on $A$ containing $(1, 2)$ and $(1, 3)$ which are reflexive and symmetric, but NOT transitive, is:",
    options: ["$4$", "$3$", "$2$", "$1$"],
    correctIndex: 3,
    explanation: "To be reflexive and symmetric while containing $(1, 2)$ and $(1, 3)$, $R$ must contain $(1,1), (2,2), (3,3), (1,2), (2,1), (1,3), (3,1)$. The only remaining pair up to symmetry is $\\\\{(2, 3), (3, 2)\\\\}$. Including it yields $A \\\\times A$, which is transitive; excluding it gives $(2, 1), (1, 3) \\\\in R$ with $(2, 3) \\\\notin R$, which is not transitive. Hence there is only $1$ such relation.",
    difficulty: "Tricky",
    topic: "Number of Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-44",
    subject: "mathematics",
    chapterId: "math-1",
    question: "How many relations on a set $A$ with $n(A) = 3$ are BOTH reflexive and symmetric?",
    options: ["$8$", "$16$", "$64$", "$32$"],
    correctIndex: 0,
    explanation: "All $3$ diagonal pairs must be included for reflexivity. The remaining $6$ off-diagonal pairs form $3$ symmetric pairs: $\\\\{(1,2),(2,1)\\\\}$, $\\\\{(1,3),(3,1)\\\\}$, and $\\\\{(2,3),(3,2)\\\\}$. Each pair can be either included or excluded, giving $2^3 = 8$ such relations.",
    difficulty: "Tricky",
    topic: "Number of Relations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-45",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: A \\\\to B$ and $g: B \\\\to C$ be two functions such that $g \\\\circ f: A \\\\to C$ is one-one. Which of the following statements MUST be true?",
    options: [
      "$g$ must be one-one",
      "Both $f$ and $g$ must be onto",
      "$f$ must be one-one",
      "$f$ must be onto"
    ],
    correctIndex: 2,
    explanation: "If $f(x_1) = f(x_2)$, then $g(f(x_1)) = g(f(x_2))$, i.e., $(g \\\\circ f)(x_1) = (g \\\\circ f)(x_2)$. Since $g \\\\circ f$ is one-one, $x_1 = x_2$, proving that $f$ must be one-one (while $g$ need not be one-one outside the range of $f$).",
    difficulty: "Tricky",
    topic: "Composition & Invertibility",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-46",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $R$ be a relation on $\\\\mathbb{R}$ defined by $(x, y) \\\\in R \\\\iff x^2 - 4xy + 3y^2 = 0$. Then $R$ is:",
    options: [
      "An equivalence relation",
      "Reflexive only",
      "Reflexive and transitive only",
      "Reflexive and symmetric only"
    ],
    correctIndex: 1,
    explanation: "For any $x \\\\in \\\\mathbb{R}$, $x^2 - 4x^2 + 3x^2 = 0$, so $R$ is reflexive. Since $(3, 1) \\\\in R$ ($9 - 12 + 3 = 0$) while $(1, 3) \\\\notin R$ ($1 - 12 + 27 = 16 \\\\neq 0$), $R$ is not symmetric. Also $(9, 3) \\\\in R$ and $(3, 1) \\\\in R$, yet $(9, 1) \\\\notin R$ ($81 - 36 + 3 = 48 \\\\neq 0$), so $R$ is not transitive.",
    difficulty: "Tricky",
    topic: "Types of Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-47",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The polynomial function $f: \\\\mathbb{R} \\\\to \\\\mathbb{R}$ defined by $f(x) = x^3 - 3x$ is:",
    options: [
      "Onto but not one-one",
      "One-one but not onto",
      "Both one-one and onto",
      "Neither one-one nor onto"
    ],
    correctIndex: 0,
    explanation: "Since $f(0) = 0$ and $f(\\\\sqrt{3}) = 0$, $f$ is not one-one. Because $f$ is a continuous odd-degree polynomial with $\\\\lim_{x \\\\to \\\\pm\\\\infty} f(x) = \\\\pm\\\\infty$, its range is all of $\\\\mathbb{R}$, so $f$ is onto.",
    difficulty: "Tricky",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-48",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\\\mathbb{R} - \\\\{-1\\\\} \\\\to \\\\mathbb{R} - \\\\{1\\\\}$ be defined by $f(x) = \\\\frac{x - 1}{x + 1}$. If $f^n$ denotes the $n$-fold composition of $f$ with itself, then $f^4(2)$ equals:",
    options: ["$\\\\frac{1}{3}$", "$-3$", "$2$", "$-\\\\frac{1}{2}$"],
    correctIndex: 2,
    explanation: "We compute $f(2) = \\\\frac{1}{3}$, $f^2(2) = f\\\\left(\\\\frac{1}{3}\\\\right) = -\\\\frac{1}{2}$, $f^3(2) = f\\\\left(-\\\\frac{1}{2}\\\\right) = -3$, and $f^4(2) = f(-3) = \\\\frac{-4}{-2} = 2$.",
    difficulty: "Tricky",
    topic: "Composition & Invertibility",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-01-49",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\\\{1, 2, 3, 4, 5\\\\}$ and $B = \\\\{a, b, c\\\\}$. The total number of onto functions from $A$ to $B$ is:",
    options: ["$243$", "$150$", "$125$", "$180$"],
    correctIndex: 1,
    explanation: "By the Principle of Inclusion-Exclusion, the number of onto functions from a $5$-element set to a $3$-element set is $3^5 - \\\\binom{3}{1}2^5 + \\\\binom{3}{2}1^5 = 243 - 3(32) + 3(1) = 150$.",
    difficulty: "Tricky",
    topic: "One-One & Onto Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-01-50",
    subject: "mathematics",
    chapterId: "math-1",
    question: "If $f: \\\\mathbb{R} \\\\to \\\\mathbb{R}$ is a linear function $f(x) = ax + b$ ($a \\\\neq 1$) satisfying $(f \\\\circ f)(x) = x$ for all $x \\\\in \\\\mathbb{R}$, then $a$ must be equal to:",
    options: ["$0$", "$2$", "$-2$", "$-1$"],
    correctIndex: 3,
    explanation: "We have $(f \\\\circ f)(x) = a(ax + b) + b = a^2 x + b(a + 1) = x$ for all $x \\\\in \\\\mathbb{R}$. Comparing coefficients gives $a^2 = 1$ and $b(a + 1) = 0$. Since $a \\\\neq 1$, we get $a = -1$.",
    difficulty: "Tricky",
    topic: "Composition & Invertibility",
    source: "Self-Made GUJCET 2027"
  },

  // ==========================================
  // Chapter 2: Inverse Trigonometric Functions (math-2)
  // ==========================================
  {
    id: "MATH-02-16",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The principal value of $\\\\csc^{-1}(-\\\\sqrt{2})$ is:",
    options: ["$\\\\frac{\\\\pi}{4}$", "$-\\\\frac{\\\\pi}{4}$", "$\\\\frac{3\\\\pi}{4}$", "$-\\\\frac{3\\\\pi}{4}$"],
    correctIndex: 1,
    explanation: "The principal value branch of $\\\\csc^{-1} x$ is $\\\\left[-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right] - \\\\{0\\\\}$. Since $\\\\csc\\\\left(-\\\\frac{\\\\pi}{4}\\\\right) = -\\\\sqrt{2}$ and $-\\\\frac{\\\\pi}{4}$ lies in this branch, the principal value is $-\\\\frac{\\\\pi}{4}$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-17",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The principal value of $\\\\cos^{-1}\\\\left(-\\\\frac{1}{2}\\\\right)$ is:",
    options: ["$\\\\frac{\\\\pi}{3}$", "$-\\\\frac{\\\\pi}{3}$", "$\\\\frac{5\\\\pi}{6}$", "$\\\\frac{2\\\\pi}{3}$"],
    correctIndex: 3,
    explanation: "Using $\\\\cos^{-1}(-x) = \\\\pi - \\\\cos^{-1} x$ for $x \\\\in [-1, 1]$, we obtain $\\\\cos^{-1}\\\\left(-\\\\frac{1}{2}\\\\right) = \\\\pi - \\\\frac{\\\\pi}{3} = \\\\frac{2\\\\pi}{3}$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-18",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The domain of the function $f(x) = \\\\sin^{-1} x + \\\\cos x$ is:",
    options: ["$[-1, 1]$", "$\\\\mathbb{R}$", "$[0, \\\\pi]$", "$(-1, 1)$"],
    correctIndex: 0,
    explanation: "The function $\\\\sin^{-1} x$ is defined on $[-1, 1]$ while $\\\\cos x$ is defined on $\\\\mathbb{R}$. Their intersection gives the domain $[-1, 1]$.",
    difficulty: "Easy",
    topic: "Domain & Range Identities",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-19",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\tan^{-1}(1) + \\\\cos^{-1}\\\\left(-\\\\frac{1}{2}\\\\right) + \\\\sin^{-1}\\\\left(-\\\\frac{1}{2}\\\\right)$ is:",
    options: ["$\\\\frac{\\\\pi}{2}$", "$\\\\frac{5\\\\pi}{6}$", "$\\\\frac{3\\\\pi}{4}$", "$\\\\pi$"],
    correctIndex: 2,
    explanation: "Evaluating each principal value gives $\\\\tan^{-1}(1) = \\\\frac{\\\\pi}{4}$, $\\\\cos^{-1}\\\\left(-\\\\frac{1}{2}\\\\right) = \\\\frac{2\\\\pi}{3}$, and $\\\\sin^{-1}\\\\left(-\\\\frac{1}{2}\\\\right) = -\\\\frac{\\\\pi}{6}$. Their sum is $\\\\frac{\\\\pi}{4} + \\\\frac{2\\\\pi}{3} - \\\\frac{\\\\pi}{6} = \\\\frac{3\\\\pi}{4}$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-20",
    subject: "mathematics",
    chapterId: "math-2",
    question: "For $|x| \\\\ge 1$, the value of $\\\\cos(\\\\sec^{-1} x + \\\\csc^{-1} x)$ is:",
    options: ["$0$", "$1$", "$-1$", "$\\\\frac{\\\\pi}{2}$"],
    correctIndex: 0,
    explanation: "Since $\\\\sec^{-1} x + \\\\csc^{-1} x = \\\\frac{\\\\pi}{2}$ for all $|x| \\\\ge 1$, we have $\\\\cos\\\\left(\\\\frac{\\\\pi}{2}\\\\right) = 0$.",
    difficulty: "Easy",
    topic: "Domain & Range Identities",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-21",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The principal value branch (range) of the function $f(x) = \\\\cot^{-1} x$ is:",
    options: [
      "$[0, \\\\pi]$",
      "$\\\\left(-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right)$",
      "$(0, \\\\pi)$",
      "$\\\\left[-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right]$"
    ],
    correctIndex: 2,
    explanation: "By standard definition, $\\\\cot^{-1}: \\\\mathbb{R} \\\\to (0, \\\\pi)$ has the open interval $(0, \\\\pi)$ as its principal value branch.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-22",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\tan^{-1}\\\\left(\\\\tan\\\\frac{3\\\\pi}{4}\\\\right)$ is:",
    options: ["$\\\\frac{3\\\\pi}{4}$", "$-\\\\frac{\\\\pi}{4}$", "$\\\\frac{\\\\pi}{4}$", "$-\\\\frac{3\\\\pi}{4}$"],
    correctIndex: 1,
    explanation: "Since $\\\\tan\\\\frac{3\\\\pi}{4} = -1$, we have $\\\\tan^{-1}(-1) = -\\\\frac{\\\\pi}{4}$, which lies in the principal value branch $\\\\left(-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right)$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-23",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\sin^{-1}\\\\left(\\\\cos\\\\frac{\\\\pi}{9}\\\\right)$ is:",
    options: ["$\\\\frac{\\\\pi}{9}$", "$\\\\frac{2\\\\pi}{9}$", "$\\\\frac{5\\\\pi}{18}$", "$\\\\frac{7\\\\pi}{18}$"],
    correctIndex: 3,
    explanation: "Write $\\\\cos\\\\frac{\\\\pi}{9} = \\\\sin\\\\left(\\\\frac{\\\\pi}{2} - \\\\frac{\\\\pi}{9}\\\\right) = \\\\sin\\\\frac{7\\\\pi}{18}$. Since $\\\\frac{7\\\\pi}{18} \\\\in \\\\left[-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right]$, the value is $\\\\frac{7\\\\pi}{18}$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-24",
    subject: "mathematics",
    chapterId: "math-2",
    question: "For any real number $x$, $\\\\sin(\\\\tan^{-1} x)$ is equal to:",
    options: [
      "$\\\\frac{x}{\\\\sqrt{1 + x^2}}$",
      "$\\\\frac{1}{\\\\sqrt{1 + x^2}}$",
      "$\\\\frac{x}{\\\\sqrt{1 - x^2}}$",
      "$\\\\frac{x}{1 + x^2}$"
    ],
    correctIndex: 0,
    explanation: "Let $\\\\theta = \\\\tan^{-1} x \\\\in \\\\left(-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right)$, so $\\\\tan\\\\theta = x$ and $\\\\sec\\\\theta = \\\\sqrt{1 + x^2} > 0$. Thus $\\\\sin\\\\theta = \\\\frac{\\\\tan\\\\theta}{\\\\sec\\\\theta} = \\\\frac{x}{\\\\sqrt{1 + x^2}}$.",
    difficulty: "Easy",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-25",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\\\cos^{-1} x = y$, then $y$ satisfies:",
    options: [
      "$0 < y < \\\\pi$",
      "$-\\\\frac{\\\\pi}{2} \\\\le y \\\\le \\\\frac{\\\\pi}{2}$",
      "$0 \\\\le y \\\\le \\\\pi$",
      "$-\\\\frac{\\\\pi}{2} < y < \\\\frac{\\\\pi}{2}$"
    ],
    correctIndex: 2,
    explanation: "The principal value branch (range) of $\\\\cos^{-1} x$ is the closed interval $[0, \\\\pi]$, so $0 \\\\le y \\\\le \\\\pi$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-26",
    subject: "mathematics",
    chapterId: "math-2",
    question: "For any $a \\\\in \\\\mathbb{R}$, the value of $\\\\cot(\\\\tan^{-1} a + \\\\cot^{-1} a)$ is:",
    options: ["$1$", "$0$", "$-1$", "$\\\\frac{\\\\pi}{2}$"],
    correctIndex: 1,
    explanation: "Using the identity $\\\\tan^{-1} a + \\\\cot^{-1} a = \\\\frac{\\\\pi}{2}$ for all $a \\\\in \\\\mathbb{R}$, we get $\\\\cot\\\\left(\\\\frac{\\\\pi}{2}\\\\right) = 0$.",
    difficulty: "Easy",
    topic: "Domain & Range Identities",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-27",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\cos^{-1}\\\\left(\\\\cos\\\\left(-\\\\frac{\\\\pi}{3}\\\\right)\\\\right)$ is:",
    options: ["$-\\\\frac{\\\\pi}{3}$", "$\\\\frac{2\\\\pi}{3}$", "$\\\\frac{5\\\\pi}{3}$", "$\\\\frac{\\\\pi}{3}$"],
    correctIndex: 3,
    explanation: "Since $\\\\cos\\\\left(-\\\\frac{\\\\pi}{3}\\\\right) = \\\\cos\\\\left(\\\\frac{\\\\pi}{3}\\\\right) = \\\\frac{1}{2}$ and $\\\\frac{\\\\pi}{3} \\\\in [0, \\\\pi]$, we get $\\\\cos^{-1}\\\\left(\\\\frac{1}{2}\\\\right) = \\\\frac{\\\\pi}{3}$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-28",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\sin^{-1}\\\\left(\\\\sin\\\\frac{2\\\\pi}{3}\\\\right)$ is:",
    options: ["$\\\\frac{2\\\\pi}{3}$", "$\\\\frac{\\\\pi}{3}$", "$-\\\\frac{\\\\pi}{3}$", "$\\\\frac{\\\\pi}{6}$"],
    correctIndex: 1,
    explanation: "Because $\\\\frac{2\\\\pi}{3} \\\\notin \\\\left[-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right]$, rewrite $\\\\sin\\\\frac{2\\\\pi}{3} = \\\\sin\\\\left(\\\\pi - \\\\frac{\\\\pi}{3}\\\\right) = \\\\sin\\\\frac{\\\\pi}{3}$. Since $\\\\frac{\\\\pi}{3} \\\\in \\\\left[-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right]$, the answer is $\\\\frac{\\\\pi}{3}$.",
    difficulty: "Moderate",
    topic: "Principal Value Branch",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-29",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The domain of the function $f(x) = \\\\sin^{-1}(x^2 - 3)$ is:",
    options: [
      "$[-2, 2]$",
      "$[\\\\sqrt{2}, 2]$",
      "$[-\\\\sqrt{2}, \\\\sqrt{2}]$",
      "$[-2, -\\\\sqrt{2}] \\\\cup [\\\\sqrt{2}, 2]$"
    ],
    correctIndex: 3,
    explanation: "We require $-1 \\\\le x^2 - 3 \\\\le 1 \\\\implies 2 \\\\le x^2 \\\\le 4$, which gives $\\\\sqrt{2} \\\\le |x| \\\\le 2$. Hence the domain is $[-2, -\\\\sqrt{2}] \\\\cup [\\\\sqrt{2}, 2]$.",
    difficulty: "Moderate",
    topic: "Domain & Range Identities",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-30",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\sec^2(\\\\tan^{-1} 2) + \\\\csc^2(\\\\cot^{-1} 3)$ is:",
    options: ["$15$", "$13$", "$12$", "$10$"],
    correctIndex: 0,
    explanation: "Using $\\\\sec^2\\\\alpha = 1 + \\\\tan^2\\\\alpha$ and $\\\\csc^2\\\\beta = 1 + \\\\cot^2\\\\beta$, we get $(1 + 2^2) + (1 + 3^2) = 5 + 10 = 15$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-31",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\tan^{-1}\\\\left(\\\\frac{2}{11}\\\\right) + \\\\tan^{-1}\\\\left(\\\\frac{7}{24}\\\\right)$ is:",
    options: [
      "$\\\\tan^{-1}\\\\left(\\\\frac{1}{3}\\\\right)$",
      "$\\\\tan^{-1}\\\\left(\\\\frac{3}{4}\\\\right)$",
      "$\\\\tan^{-1}\\\\left(\\\\frac{1}{2}\\\\right)$",
      "$\\\\frac{\\\\pi}{4}$"
    ],
    correctIndex: 2,
    explanation: "Since $\\\\frac{2}{11} \\\\cdot \\\\frac{7}{24} < 1$, we use the sum formula: $\\\\tan^{-1}\\\\left(\\\\frac{\\\\frac{2}{11} + \\\\frac{7}{24}}{1 - \\\\frac{14}{264}}\\\\right) = \\\\tan^{-1}\\\\left(\\\\frac{48 + 77}{264 - 14}\\\\right) = \\\\tan^{-1}\\\\left(\\\\frac{125}{250}\\\\right) = \\\\tan^{-1}\\\\left(\\\\frac{1}{2}\\\\right)$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-32",
    subject: "mathematics",
    chapterId: "math-2",
    question: "For $-\\\\frac{\\\\pi}{4} < x < \\\\frac{3\\\\pi}{4}$, the simplest form of $\\\\tan^{-1}\\\\left(\\\\frac{\\\\cos x - \\\\sin x}{\\\\cos x + \\\\sin x}\\\\right)$ is:",
    options: [
      "$\\\\frac{\\\\pi}{4} + x$",
      "$\\\\frac{\\\\pi}{4} - x$",
      "$x - \\\\frac{\\\\pi}{4}$",
      "$\\\\frac{\\\\pi}{2} - x$"
    ],
    correctIndex: 1,
    explanation: "Dividing numerator and denominator by $\\\\cos x$ gives $\\\\frac{1 - \\\\tan x}{1 + \\\\tan x} = \\\\tan\\\\left(\\\\frac{\\\\pi}{4} - x\\\\right)$. Since $-\\\\frac{\\\\pi}{2} < \\\\frac{\\\\pi}{4} - x < \\\\frac{\\\\pi}{2}$ on the given interval, the expression simplifies to $\\\\frac{\\\\pi}{4} - x$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-33",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The identity $\\\\sin^{-1}(3x - 4x^3) = 3\\\\sin^{-1} x$ holds true for all $x$ in:",
    options: [
      "$[-1, 1]$",
      "$\\\\left[0, \\\\frac{1}{2}\\\\right]$",
      "$\\\\left[-\\\\frac{1}{\\\\sqrt{2}}, \\\\frac{1}{\\\\sqrt{2}}\\\\right]$",
      "$\\\\left[-\\\\frac{1}{2}, \\\\frac{1}{2}\\\\right]$"
    ],
    correctIndex: 3,
    explanation: "For $3\\\\sin^{-1} x$ to lie in the principal range $\\\\left[-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right]$, we need $-\\\\frac{\\\\pi}{6} \\\\le \\\\sin^{-1} x \\\\le \\\\frac{\\\\pi}{6}$, which means $-\\\\frac{1}{2} \\\\le x \\\\le \\\\frac{1}{2}$.",
    difficulty: "Moderate",
    topic: "Domain & Range Identities",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-34",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $2\\\\tan^{-1}\\\\left(\\\\frac{1}{2}\\\\right) + \\\\tan^{-1}\\\\left(\\\\frac{1}{7}\\\\right)$ is:",
    options: [
      "$\\\\tan^{-1}\\\\left(\\\\frac{17}{31}\\\\right)$",
      "$\\\\frac{\\\\pi}{4}$",
      "$\\\\tan^{-1}\\\\left(\\\\frac{31}{17}\\\\right)$",
      "$\\\\tan^{-1}\\\\left(\\\\frac{15}{17}\\\\right)$"
    ],
    correctIndex: 2,
    explanation: "First, $2\\\\tan^{-1}\\\\left(\\\\frac{1}{2}\\\\right) = \\\\tan^{-1}\\\\left(\\\\frac{2(1/2)}{1 - 1/4}\\\\right) = \\\\tan^{-1}\\\\left(\\\\frac{4}{3}\\\\right)$. Then $\\\\tan^{-1}\\\\left(\\\\frac{4}{3}\\\\right) + \\\\tan^{-1}\\\\left(\\\\frac{1}{7}\\\\right) = \\\\tan^{-1}\\\\left(\\\\frac{\\\\frac{4}{3} + \\\\frac{1}{7}}{1 - \\\\frac{4}{21}}\\\\right) = \\\\tan^{-1}\\\\left(\\\\frac{31}{17}\\\\right)$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-35",
    subject: "mathematics",
    chapterId: "math-2",
    question: "For $|x| < a$ ($a > 0$), the simplest form of $\\\\tan^{-1}\\\\left(\\\\frac{x}{\\\\sqrt{a^2 - x^2}}\\\\right)$ is:",
    options: [
      "$\\\\sin^{-1}\\\\left(\\\\frac{x}{a}\\\\right)$",
      "$\\\\cos^{-1}\\\\left(\\\\frac{x}{a}\\\\right)$",
      "$\\\\tan^{-1}\\\\left(\\\\frac{x}{a}\\\\right)$",
      "$\\\\frac{1}{a}\\\\sin^{-1} x$"
    ],
    correctIndex: 0,
    explanation: "Substitute $x = a\\\\sin\\\\theta$ with $\\\\theta \\\\in \\\\left(-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right)$. Then $\\\\frac{x}{\\\\sqrt{a^2 - x^2}} = \\\\frac{a\\\\sin\\\\theta}{a\\\\cos\\\\theta} = \\\\tan\\\\theta$, so $\\\\tan^{-1}(\\\\tan\\\\theta) = \\\\theta = \\\\sin^{-1}\\\\left(\\\\frac{x}{a}\\\\right)$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-36",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\cos\\\\left(2\\\\sin^{-1}\\\\frac{3}{5}\\\\right)$ is:",
    options: ["$\\\\frac{24}{25}$", "$\\\\frac{7}{25}$", "$-\\\\frac{7}{25}$", "$\\\\frac{16}{25}$"],
    correctIndex: 1,
    explanation: "Let $\\\\theta = \\\\sin^{-1}\\\\frac{3}{5}$, so $\\\\sin\\\\theta = \\\\frac{3}{5}$. Then $\\\\cos(2\\\\theta) = 1 - 2\\\\sin^2\\\\theta = 1 - 2\\\\left(\\\\frac{9}{25}\\\\right) = \\\\frac{7}{25}$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-37",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\\\sin^{-1}(1 - x) - 2\\\\sin^{-1} x = \\\\frac{\\\\pi}{2}$, then $x$ is equal to:",
    options: ["$0, \\\\frac{1}{2}$", "$\\\\frac{1}{2}$", "$-1$", "$0$"],
    correctIndex: 3,
    explanation: "Rewriting gives $\\\\sin^{-1}(1 - x) = \\\\frac{\\\\pi}{2} + 2\\\\sin^{-1} x$. Taking sine on both sides yields $1 - x = \\\\cos(2\\\\sin^{-1} x) = 1 - 2x^2 \\\\implies 2x^2 - x = 0 \\\\implies x = 0$ or $x = \\\\frac{1}{2}$. Checking in the original equation, $x = \\\\frac{1}{2}$ gives $-\\\\frac{\\\\pi}{6} \\\\neq \\\\frac{\\\\pi}{2}$, while $x = 0$ gives $\\\\frac{\\\\pi}{2}$. Hence $x = 0$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-38",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $x < 0$, then $\\\\tan^{-1} x + \\\\tan^{-1}\\\\left(\\\\frac{1}{x}\\\\right)$ is equal to:",
    options: ["$\\\\frac{\\\\pi}{2}$", "$0$", "$-\\\\frac{\\\\pi}{2}$", "$\\\\pi$"],
    correctIndex: 2,
    explanation: "For $x < 0$, $\\\\cot^{-1} x = \\\\pi + \\\\tan^{-1}\\\\left(\\\\frac{1}{x}\\\\right)$. Substituting into $\\\\tan^{-1} x + \\\\cot^{-1} x = \\\\frac{\\\\pi}{2}$ gives $\\\\tan^{-1} x + \\\\pi + \\\\tan^{-1}\\\\left(\\\\frac{1}{x}\\\\right) = \\\\frac{\\\\pi}{2} \\\\implies \\\\tan^{-1} x + \\\\tan^{-1}\\\\left(\\\\frac{1}{x}\\\\right) = -\\\\frac{\\\\pi}{2}$.",
    difficulty: "Moderate",
    topic: "Domain & Range Identities",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-39",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\tan\\\\left(\\\\frac{1}{2}\\\\cos^{-1}\\\\frac{\\\\sqrt{5}}{3}\\\\right)$ is:",
    options: [
      "$\\\\frac{3 - \\\\sqrt{5}}{2}$",
      "$\\\\frac{3 + \\\\sqrt{5}}{2}$",
      "$\\\\frac{\\\\sqrt{5} - 3}{2}$",
      "$\\\\frac{2}{3 - \\\\sqrt{5}}$"
    ],
    correctIndex: 0,
    explanation: "Let $\\\\theta = \\\\cos^{-1}\\\\frac{\\\\sqrt{5}}{3} \\\\in \\\\left(0, \\\\frac{\\\\pi}{2}\\\\right)$, so $\\\\cos\\\\theta = \\\\frac{\\\\sqrt{5}}{3}$. Then $\\\\tan\\\\frac{\\\\theta}{2} = \\\\sqrt{\\\\frac{1 - \\\\cos\\\\theta}{1 + \\\\cos\\\\theta}} = \\\\sqrt{\\\\frac{3 - \\\\sqrt{5}}{3 + \\\\sqrt{5}}} = \\\\frac{3 - \\\\sqrt{5}}{\\\\sqrt{9 - 5}} = \\\\frac{3 - \\\\sqrt{5}}{2}$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-40",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\\\tan^{-1}\\\\left(\\\\frac{x - 1}{x - 2}\\\\right) + \\\\tan^{-1}\\\\left(\\\\frac{x + 1}{x + 2}\\\\right) = \\\\frac{\\\\pi}{4}$, then $x$ equals:",
    options: [
      "$\\\\pm\\\\frac{1}{2}$",
      "$\\\\pm\\\\frac{1}{\\\\sqrt{2}}$",
      "$\\\\frac{1}{\\\\sqrt{2}}$ only",
      "$\\\\pm\\\\sqrt{2}$"
    ],
    correctIndex: 1,
    explanation: "Applying $\\\\tan(A + B) = 1$ gives $\\\\frac{\\\\frac{x-1}{x-2} + \\\\frac{x+1}{x+2}}{1 - \\\\frac{x^2-1}{x^2-4}} = 1$, which simplifies to $\\\\frac{2x^2 - 4}{-3} = 1 \\\\implies 2x^2 = 1 \\\\implies x = \\\\pm\\\\frac{1}{\\\\sqrt{2}}$. Both values satisfy the product condition for $\\\\tan^{-1}$ addition.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-41",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\sin\\\\left(\\\\cot^{-1}(\\\\cos(\\\\tan^{-1} 1))\\\\right)$ is:",
    options: [
      "$\\\\frac{1}{\\\\sqrt{3}}$",
      "$\\\\frac{1}{\\\\sqrt{2}}$",
      "$\\\\sqrt{\\\\frac{3}{2}}$",
      "$\\\\sqrt{\\\\frac{2}{3}}$"
    ],
    correctIndex: 3,
    explanation: "Here $\\\\tan^{-1} 1 = \\\\frac{\\\\pi}{4}$, so $\\\\cos(\\\\tan^{-1} 1) = \\\\frac{1}{\\\\sqrt{2}}$. Let $\\\\theta = \\\\cot^{-1}\\\\left(\\\\frac{1}{\\\\sqrt{2}}\\\\right)$, so $\\\\cot\\\\theta = \\\\frac{1}{\\\\sqrt{2}}$ and $\\\\sin\\\\theta = \\\\frac{1}{\\\\sqrt{1 + \\\\cot^2\\\\theta}} = \\\\frac{1}{\\\\sqrt{1 + 1/2}} = \\\\sqrt{\\\\frac{2}{3}}$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-42",
    subject: "mathematics",
    chapterId: "math-2",
    question: "For $a > 0$ and $-\\\\frac{a}{\\\\sqrt{3}} < x < \\\\frac{a}{\\\\sqrt{3}}$, the simplest form of $\\\\tan^{-1}\\\\left(\\\\frac{3a^2 x - x^3}{a^3 - 3a x^2}\\\\right)$ is:",
    options: [
      "$\\\\tan^{-1}\\\\left(\\\\frac{x}{a}\\\\right)$",
      "$3\\\\sin^{-1}\\\\left(\\\\frac{x}{a}\\\\right)$",
      "$3\\\\tan^{-1}\\\\left(\\\\frac{x}{a}\\\\right)$",
      "$\\\\frac{1}{3}\\\\tan^{-1}\\\\left(\\\\frac{x}{a}\\\\right)$"
    ],
    correctIndex: 2,
    explanation: "Substitute $x = a\\\\tan\\\\theta$ with $\\\\theta \\\\in \\\\left(-\\\\frac{\\\\pi}{6}, \\\\frac{\\\\pi}{6}\\\\right)$. Then $\\\\frac{3a^2 x - x^3}{a^3 - 3ax^2} = \\\\frac{3\\\\tan\\\\theta - \\\\tan^3\\\\theta}{1 - 3\\\\tan^2\\\\theta} = \\\\tan(3\\\\theta)$. Since $3\\\\theta \\\\in \\\\left(-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right)$, the value is $3\\\\theta = 3\\\\tan^{-1}\\\\left(\\\\frac{x}{a}\\\\right)$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-43",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\sin^{-1}(\\\\sin 5) + \\\\cos^{-1}(\\\\cos 5)$ (where $5$ is in radians) is:",
    options: ["$0$", "$10$", "$2\\\\pi - 10$", "$10 - 2\\\\pi$"],
    correctIndex: 0,
    explanation: "Since $\\\\frac{3\\\\pi}{2} < 5 < 2\\\\pi$, we have $5 - 2\\\\pi \\\\in \\\\left[-\\\\frac{\\\\pi}{2}, \\\\frac{\\\\pi}{2}\\\\right]$ and $2\\\\pi - 5 \\\\in [0, \\\\pi]$. Thus $\\\\sin^{-1}(\\\\sin 5) = 5 - 2\\\\pi$ and $\\\\cos^{-1}(\\\\cos 5) = 2\\\\pi - 5$. Their sum is $(5 - 2\\\\pi) + (2\\\\pi - 5) = 0$.",
    difficulty: "Tricky",
    topic: "Principal Value Branch",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-44",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\\\sin^{-1} x + \\\\sin^{-1} y + \\\\sin^{-1} z = \\\\frac{3\\\\pi}{2}$, then $x^{2027} + y^{2027} + z^{2027} - \\\\frac{9}{x^{2027} + y^{2027} + z^{2027}}$ equals:",
    options: ["$3$", "$6$", "$0$", "$-3$"],
    correctIndex: 2,
    explanation: "Because $\\\\sin^{-1} t \\\\le \\\\frac{\\\\pi}{2}$ for all $t \\\\in [-1, 1]$, equality holds if and only if $\\\\sin^{-1} x = \\\\sin^{-1} y = \\\\sin^{-1} z = \\\\frac{\\\\pi}{2}$, i.e., $x = y = z = 1$. Substituting gives $(1 + 1 + 1) - \\\\frac{9}{3} = 0$.",
    difficulty: "Tricky",
    topic: "Domain & Range Identities",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-45",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The set of all real values of $x$ satisfying $\\\\cos^{-1} x > \\\\sin^{-1} x$ is:",
    options: [
      "$\\\\left(-1, \\\\frac{1}{\\\\sqrt{2}}\\\\right)$",
      "$\\\\left[-1, \\\\frac{1}{\\\\sqrt{2}}\\\\right)$",
      "$\\\\left(\\\\frac{1}{\\\\sqrt{2}}, 1\\\\right]$",
      "$\\\\left[0, \\\\frac{1}{\\\\sqrt{2}}\\\\right)$"
    ],
    correctIndex: 1,
    explanation: "For $x \\\\in [-1, 1]$, using $\\\\sin^{-1} x = \\\\frac{\\\\pi}{2} - \\\\cos^{-1} x$, the inequality becomes $\\\\cos^{-1} x > \\\\frac{\\\\pi}{2} - \\\\cos^{-1} x \\\\iff \\\\cos^{-1} x > \\\\frac{\\\\pi}{4}$. Since $\\\\cos^{-1} x$ is strictly decreasing on $[-1, 1]$, this holds for $-1 \\\\le x < \\\\frac{1}{\\\\sqrt{2}}$.",
    difficulty: "Tricky",
    topic: "Domain & Range Identities",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-46",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $2\\\\tan^{-1}(\\\\cos x) = \\\\tan^{-1}(2\\\\csc x)$ for $x \\\\in (0, \\\\pi)$, then the value of $x$ is:",
    options: ["$\\\\frac{\\\\pi}{3}$", "$\\\\frac{\\\\pi}{6}$", "$\\\\frac{3\\\\pi}{4}$", "$\\\\frac{\\\\pi}{4}$"],
    correctIndex: 3,
    explanation: "Using $2\\\\tan^{-1} u = \\\\tan^{-1}\\\\left(\\\\frac{2u}{1 - u^2}\\\\right)$ for $|u| < 1$, we get $\\\\frac{2\\\\cos x}{1 - \\\\cos^2 x} = \\\\frac{2}{\\\\sin x} \\\\implies \\\\frac{2\\\\cos x}{\\\\sin^2 x} = \\\\frac{2}{\\\\sin x}$. Since $\\\\sin x \\\\neq 0$, this gives $\\\\cos x = \\\\sin x \\\\implies x = \\\\frac{\\\\pi}{4}$.",
    difficulty: "Tricky",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-47",
    subject: "mathematics",
    chapterId: "math-2",
    question: "For $x > 1$, the expression $\\\\sin^{-1}\\\\left(\\\\frac{2x}{1 + x^2}\\\\right)$ is equal to:",
    options: [
      "$2\\\\tan^{-1} x$",
      "$\\\\pi - 2\\\\tan^{-1} x$",
      "$-2\\\\tan^{-1} x$",
      "$2\\\\tan^{-1} x - \\\\pi$"
    ],
    correctIndex: 1,
    explanation: "Let $x = \\\\tan\\\\theta$. For $x > 1$, $\\\\theta \\\\in \\\\left(\\\\frac{\\\\pi}{4}, \\\\frac{\\\\pi}{2}\\\\right)$, so $2\\\\theta \\\\in \\\\left(\\\\frac{\\\\pi}{2}, \\\\pi\\\\right)$. Then $\\\\sin^{-1}(\\\\sin 2\\\\theta) = \\\\pi - 2\\\\theta = \\\\pi - 2\\\\tan^{-1} x$.",
    difficulty: "Tricky",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-48",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\\\cos^{-1}\\\\left(\\\\cos\\\\frac{5\\\\pi}{3}\\\\right) + \\\\sin^{-1}\\\\left(\\\\sin\\\\frac{5\\\\pi}{3}\\\\right)$ is:",
    options: ["$0$", "$\\\\frac{10\\\\pi}{3}$", "$\\\\frac{2\\\\pi}{3}$", "$-\\\\frac{2\\\\pi}{3}$"],
    correctIndex: 0,
    explanation: "Note that $\\\\cos\\\\frac{5\\\\pi}{3} = \\\\cos\\\\frac{\\\\pi}{3}$, so $\\\\cos^{-1}\\\\left(\\\\cos\\\\frac{5\\\\pi}{3}\\\\right) = \\\\frac{\\\\pi}{3}$. Also $\\\\sin\\\\frac{5\\\\pi}{3} = \\\\sin\\\\left(-\\\\frac{\\\\pi}{3}\\\\right)$, so $\\\\sin^{-1}\\\\left(\\\\sin\\\\frac{5\\\\pi}{3}\\\\right) = -\\\\frac{\\\\pi}{3}$. Their sum is $0$.",
    difficulty: "Tricky",
    topic: "Principal Value Branch",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-02-49",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\\\cos^{-1}\\\\left(\\\\frac{x}{2}\\\\right) + \\\\cos^{-1}\\\\left(\\\\frac{y}{3}\\\\right) = \\\\theta$, then $9x^2 - 12xy\\\\cos\\\\theta + 4y^2$ equals:",
    options: ["$36$", "$36\\\\cos^2\\\\theta$", "$36\\\\sin^2\\\\theta$", "$18\\\\sin^2\\\\theta$"],
    correctIndex: 2,
    explanation: "Using $\\\\cos(\\\\alpha + \\\\beta) = \\\\cos\\\\alpha\\\\cos\\\\beta - \\\\sin\\\\alpha\\\\sin\\\\beta$, we obtain $\\\\cos\\\\theta = \\\\frac{xy}{6} - \\\\sqrt{1 - \\\\frac{x^2}{4}}\\\\sqrt{1 - \\\\frac{y^2}{9}}$. Squaring $\\\\left(\\\\frac{xy}{6} - \\\\cos\\\\theta\\\\right)^2 = \\\\left(1 - \\\\frac{x^2}{4}\\\\right)\\\\left(1 - \\\\frac{y^2}{9}\\\\right)$ and multiplying by $36$ yields $9x^2 - 12xy\\\\cos\\\\theta + 4y^2 = 36(1 - \\\\cos^2\\\\theta) = 36\\\\sin^2\\\\theta$.",
    difficulty: "Tricky",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-02-50",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The number of real solutions of the equation $\\\\tan^{-1}\\\\sqrt{x(x + 1)} + \\\\sin^{-1}\\\\sqrt{x^2 + x + 1} = \\\\frac{\\\\pi}{2}$ is:",
    options: ["$0$", "$1$", "$4$", "$2$"],
    correctIndex: 3,
    explanation: "For $\\\\tan^{-1}\\\\sqrt{x(x + 1)}$ to be real, $x(x + 1) \\\\ge 0 \\\\implies x \\\\le -1$ or $x \\\\ge 0$. For $\\\\sin^{-1}\\\\sqrt{x^2 + x + 1}$ to be real, $x^2 + x + 1 \\\\le 1 \\\\implies x(x + 1) \\\\le 0 \\\\implies -1 \\\\le x \\\\le 0$. Thus only $x = 0$ and $x = -1$ are in the domain, and both satisfy $0 + \\\\frac{\\\\pi}{2} = \\\\frac{\\\\pi}{2}$. Hence there are $2$ solutions.",
    difficulty: "Tricky",
    topic: "Domain & Range Identities",
    source: "Self-Made GUJCET 2027"
  },

  // ==========================================
  // Chapter 3: Matrices (math-3)
  // ==========================================
  {
    id: "MATH-03-16",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If a matrix has $24$ elements, the total number of possible orders it can have is:",
    options: ["$8$", "$6$", "$4$", "$12$"],
    correctIndex: 0,
    explanation: "The possible orders correspond to ordered pairs $(m, n)$ of positive integers with $mn = 24$: $1 \\\\times 24$, $2 \\\\times 12$, $3 \\\\times 8$, $4 \\\\times 6$, $6 \\\\times 4$, $8 \\\\times 3$, $12 \\\\times 2$, and $24 \\\\times 1$, which gives $8$ orders.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-17",
    subject: "mathematics",
    chapterId: "math-3",
    question: "For a $2 \\\\times 2$ matrix $A = [a_{ij}]$ whose elements are given by $a_{ij} = \\\\frac{(i + j)^2}{2}$, the element $a_{21}$ is:",
    options: ["$2$", "$8$", "$\\\\frac{9}{2}$", "$\\\\frac{5}{2}$"],
    correctIndex: 2,
    explanation: "Putting $i = 2$ and $j = 1$ gives $a_{21} = \\\\frac{(2 + 1)^2}{2} = \\\\frac{9}{2}$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-18",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 2 & 3 \\\\ 1 & 4 \\\\end{bmatrix}$ and $B = \\\\begin{bmatrix} 1 & -1 \\\\ 0 & 2 \\\\end{bmatrix}$, then $2A - 3B$ equals:",
    options: [
      "$\\\\begin{bmatrix} 1 & 3 \\\\ 2 & 2 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 1 & 9 \\\\ 2 & 2 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 7 & 3 \\\\ 2 & 14 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 1 & 9 \\\\ 2 & 14 \\\\end{bmatrix}$"
    ],
    correctIndex: 1,
    explanation: "We compute $2A - 3B = \\\\begin{bmatrix} 4 & 6 \\\\ 2 & 8 \\\\end{bmatrix} - \\\\begin{bmatrix} 3 & -3 \\\\ 0 & 6 \\\\end{bmatrix} = \\\\begin{bmatrix} 1 & 9 \\\\ 2 & 2 \\\\end{bmatrix}$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-19",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 0 & 2 & -1 \\\\ -2 & 0 & 3 \\\\ x & -3 & y \\\\end{bmatrix}$ is a skew-symmetric matrix, then $x + y$ equals:",
    options: ["$-1$", "$0$", "$2$", "$1$"],
    correctIndex: 3,
    explanation: "In a skew-symmetric matrix, all diagonal entries are $0$ (so $y = 0$) and $a_{31} = -a_{13}$ (so $x = -(-1) = 1$). Therefore $x + y = 1 + 0 = 1$.",
    difficulty: "Easy",
    topic: "Symmetric & Skew-Symmetric",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-20",
    subject: "mathematics",
    chapterId: "math-3",
    question: "The number of all possible $2 \\\\times 2$ matrices with each entry from the set $\\\\{0, 1, 2\\\\}$ is:",
    options: ["$81$", "$16$", "$27$", "$64$"],
    correctIndex: 0,
    explanation: "A $2 \\\\times 2$ matrix has $4$ entries, and each entry can be chosen in $3$ ways. Thus the total number of matrices is $3^4 = 81$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-21",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ is a matrix of order $3 \\\\times 2$ and $B$ is a matrix of order $2 \\\\times 3$, then the order of $BA$ is:",
    options: ["$3 \\\\times 3$", "$3 \\\\times 2$", "$2 \\\\times 2$", "$2 \\\\times 3$"],
    correctIndex: 2,
    explanation: "Since $B$ has order $2 \\\\times 3$ and $A$ has order $3 \\\\times 2$, the product $BA$ is defined and has order $2 \\\\times 2$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-22",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & -2 & 0 \\\\ 0 & 0 & 3 \\\\end{bmatrix}$, then $A^2$ is equal to:",
    options: [
      "$\\\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & -4 & 0 \\\\ 0 & 0 & 9 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 4 & 0 \\\\ 0 & 0 & 9 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & -4 & 0 \\\\ 0 & 0 & 6 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\\\end{bmatrix}$"
    ],
    correctIndex: 1,
    explanation: "Squaring a diagonal matrix squares each diagonal entry: $A^2 = \\\\text{diag}(1^2, (-2)^2, 3^2) = \\\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 4 & 0 \\\\ 0 & 0 & 9 \\\\end{bmatrix}$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-23",
    subject: "mathematics",
    chapterId: "math-3",
    question: "The trace (sum of principal diagonal elements) of $A = \\\\begin{bmatrix} 5 & -2 & 4 \\\\ 1 & -3 & 7 \\\\ 6 & 0 & 8 \\\\end{bmatrix}$ is:",
    options: ["$16$", "$12$", "$8$", "$10$"],
    correctIndex: 3,
    explanation: "The trace of $A$ is the sum of its diagonal entries: $a_{11} + a_{22} + a_{33} = 5 + (-3) + 8 = 10$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-24",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ and $B$ are square matrices of the same order such that $AB = BA$, then $(A + B)^2$ equals:",
    options: [
      "$A^2 + 2AB + B^2$",
      "$A^2 + B^2$",
      "$A^2 - 2AB + B^2$",
      "$A^2 + AB + B^2$"
    ],
    correctIndex: 0,
    explanation: "Expanding gives $(A + B)^2 = A^2 + AB + BA + B^2$. Since $AB = BA$, this simplifies to $A^2 + 2AB + B^2$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-25",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $X + Y = \\\\begin{bmatrix} 5 & 2 \\\\ 0 & 9 \\\\end{bmatrix}$ and $X - Y = \\\\begin{bmatrix} 3 & 6 \\\\ 0 & -1 \\\\end{bmatrix}$, then matrix $X$ is:",
    options: [
      "$\\\\begin{bmatrix} 1 & -2 \\\\ 0 & 5 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 8 & 8 \\\\ 0 & 8 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 4 & 4 \\\\ 0 & 4 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 4 & -2 \\\\ 0 & 4 \\\\end{bmatrix}$"
    ],
    correctIndex: 2,
    explanation: "Adding the two equations gives $2X = \\\\begin{bmatrix} 8 & 8 \\\\ 0 & 8 \\\\end{bmatrix}$, so dividing by $2$ yields $X = \\\\begin{bmatrix} 4 & 4 \\\\ 0 & 4 \\\\end{bmatrix}$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-26",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ is any square matrix, then $A + A^T$ is always a:",
    options: [
      "Skew-symmetric matrix",
      "Symmetric matrix",
      "Diagonal matrix",
      "Zero matrix"
    ],
    correctIndex: 1,
    explanation: "Taking the transpose gives $(A + A^T)^T = A^T + (A^T)^T = A^T + A = A + A^T$, so $A + A^T$ is always symmetric.",
    difficulty: "Easy",
    topic: "Symmetric & Skew-Symmetric",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-27",
    subject: "mathematics",
    chapterId: "math-3",
    question: "Which of the following is a scalar matrix of order $3$?",
    options: [
      "$\\\\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 0 \\\\ 0 & 0 & 4 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 0 & 0 & 5 \\\\ 0 & 5 & 0 \\\\ 5 & 0 & 0 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 4 & 1 & 0 \\\\ 0 & 4 & 0 \\\\ 0 & 0 & 4 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} -4 & 0 & 0 \\\\ 0 & -4 & 0 \\\\ 0 & 0 & -4 \\\\end{bmatrix}$"
    ],
    correctIndex: 3,
    explanation: "A scalar matrix is a diagonal matrix whose principal diagonal elements are all equal. Only $\\\\begin{bmatrix} -4 & 0 & 0 \\\\ 0 & -4 & 0 \\\\ 0 & 0 & -4 \\\\end{bmatrix}$ satisfies this condition.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-28",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} \\\\cos\\\\theta & \\\\sin\\\\theta \\\\ -\\\\sin\\\\theta & \\\\cos\\\\theta \\\\end{bmatrix}$, then $A^3$ is equal to:",
    options: [
      "$\\\\begin{bmatrix} \\\\cos^3\\\\theta & \\\\sin^3\\\\theta \\\\ -\\\\sin^3\\\\theta & \\\\cos^3\\\\theta \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 3\\\\cos\\\\theta & 3\\\\sin\\\\theta \\\\ -3\\\\sin\\\\theta & 3\\\\cos\\\\theta \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} \\\\cos 3\\\\theta & \\\\sin 3\\\\theta \\\\ -\\\\sin 3\\\\theta & \\\\cos 3\\\\theta \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} \\\\cos 3\\\\theta & -\\\\sin 3\\\\theta \\\\ \\\\sin 3\\\\theta & \\\\cos 3\\\\theta \\\\end{bmatrix}$"
    ],
    correctIndex: 2,
    explanation: "Direct multiplication gives $A^2 = \\\\begin{bmatrix} \\\\cos 2\\\\theta & \\\\sin 2\\\\theta \\\\ -\\\\sin 2\\\\theta & \\\\cos 2\\\\theta \\\\end{bmatrix}$, and multiplying by $A$ again yields $A^3 = \\\\begin{bmatrix} \\\\cos 3\\\\theta & \\\\sin 3\\\\theta \\\\ -\\\\sin 3\\\\theta & \\\\cos 3\\\\theta \\\\end{bmatrix}$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-29",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $\\\\begin{bmatrix} 2 & -1 \\\\ 1 & 0 \\\\ -3 & 4 \\\\end{bmatrix} A = \\\\begin{bmatrix} -1 & -8 & -10 \\\\ 1 & -2 & -5 \\\\ 9 & 22 & 15 \\\\end{bmatrix}$, then the order of matrix $A$ is:",
    options: ["$2 \\\\times 3$", "$3 \\\\times 2$", "$3 \\\\times 3$", "$2 \\\\times 2$"],
    correctIndex: 0,
    explanation: "The left matrix has order $3 \\\\times 2$ and the product has order $3 \\\\times 3$. For the product to be defined and have $3$ columns, $A$ must have order $2 \\\\times 3$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-30",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\\\end{bmatrix}$, then $A^3$ is equal to:",
    options: ["$2A$", "$3A$", "$8A$", "$4A$"],
    correctIndex: 3,
    explanation: "Here $A^2 = \\\\begin{bmatrix} 2 & -2 \\\\ -2 & 2 \\\\end{bmatrix} = 2A$. Multiplying by $A$ gives $A^3 = 2A^2 = 2(2A) = 4A$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-31",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ and $B$ are symmetric matrices of the same order, then $AB$ is symmetric if and only if:",
    options: ["$AB = -BA$", "$AB = BA$", "$A = B$", "$AB = I$"],
    correctIndex: 1,
    explanation: "Since $A^T = A$ and $B^T = B$, we have $(AB)^T = B^T A^T = BA$. Hence $(AB)^T = AB$ holds if and only if $AB = BA$.",
    difficulty: "Moderate",
    topic: "Symmetric & Skew-Symmetric",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-32",
    subject: "mathematics",
    chapterId: "math-3",
    question: "The matrix $A = \\\\begin{bmatrix} 2 & 3 \\\\ 1 & 2 \\\\end{bmatrix}$ satisfies $A^2 - 4A + I = O$. Using this equation, $A^{-1}$ equals:",
    options: [
      "$\\\\begin{bmatrix} 2 & 3 \\\\ 1 & 2 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} -2 & 3 \\\\ 1 & -2 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 2 & -3 \\\\ -1 & 2 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 4 & -3 \\\\ -1 & 4 \\\\end{bmatrix}$"
    ],
    correctIndex: 2,
    explanation: "Multiplying $A^2 - 4A + I = O$ by $A^{-1}$ gives $A - 4I + A^{-1} = O \\\\implies A^{-1} = 4I - A = \\\\begin{bmatrix} 4 - 2 & 0 - 3 \\\\ 0 - 1 & 4 - 2 \\\\end{bmatrix} = \\\\begin{bmatrix} 2 & -3 \\\\ -1 & 2 \\\\end{bmatrix}$.",
    difficulty: "Moderate",
    topic: "Invertible Matrices",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-33",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $B$ is a skew-symmetric matrix and $A$ is any square matrix of the same order, then $A^T B A$ is always:",
    options: ["Skew-symmetric", "Symmetric", "Identity", "Diagonal"],
    correctIndex: 0,
    explanation: "Since $B^T = -B$, we get $(A^T B A)^T = A^T B^T (A^T)^T = A^T (-B) A = -(A^T B A)$, so $A^T B A$ is skew-symmetric.",
    difficulty: "Moderate",
    topic: "Symmetric & Skew-Symmetric",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-34",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 0 & 0 & 1 \\\\ 0 & 1 & 0 \\\\ 1 & 0 & 0 \\\\end{bmatrix}$, then $A^{-1}$ is equal to:",
    options: ["$-A$", "$I$", "$O$", "$A$"],
    correctIndex: 3,
    explanation: "Direct multiplication yields $A^2 = I$. Since $A \\\\cdot A = I$, the inverse of $A$ is $A$ itself, i.e., $A^{-1} = A$.",
    difficulty: "Moderate",
    topic: "Invertible Matrices",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-35",
    subject: "mathematics",
    chapterId: "math-3",
    question: "The total number of $3 \\\\times 3$ symmetric matrices that can be formed with entries from $\\\\{0, 1\\\\}$ is:",
    options: ["$512$", "$64$", "$8$", "$128$"],
    correctIndex: 1,
    explanation: "A $3 \\\\times 3$ symmetric matrix is completely determined by its $3$ diagonal entries and $3$ entries above the diagonal ($6$ independent entries in total). Since each has $2$ choices, there are $2^6 = 64$ such matrices.",
    difficulty: "Moderate",
    topic: "Symmetric & Skew-Symmetric",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-36",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & -3 & 0 \\\\ 0 & 0 & 4 \\\\end{bmatrix}$, then $A^{-1}$ is:",
    options: [
      "$\\\\begin{bmatrix} -2 & 0 & 0 \\\\ 0 & 3 & 0 \\\\ 0 & 0 & -4 \\\\end{bmatrix}$",
      "$\\\\frac{1}{24}A$",
      "$\\\\begin{bmatrix} 1/2 & 0 & 0 \\\\ 0 & -1/3 & 0 \\\\ 0 & 0 & 1/4 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 0 \\\\ 0 & 0 & 4 \\\\end{bmatrix}$"
    ],
    correctIndex: 2,
    explanation: "The inverse of an invertible diagonal matrix is obtained by taking the reciprocal of each diagonal element: $A^{-1} = \\\\begin{bmatrix} 1/2 & 0 & 0 \\\\ 0 & -1/3 & 0 \\\\ 0 & 0 & 1/4 \\\\end{bmatrix}$.",
    difficulty: "Moderate",
    topic: "Invertible Matrices",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-37",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 4 & 2 \\\\ -1 & 1 \\\\end{bmatrix}$, then $(A - 2I)(A - 3I)$ equals:",
    options: ["$O$", "$I$", "$A$", "$-I$"],
    correctIndex: 0,
    explanation: "Here $A - 2I = \\\\begin{bmatrix} 2 & 2 \\\\ -1 & -1 \\\\end{bmatrix}$ and $A - 3I = \\\\begin{bmatrix} 1 & 2 \\\\ -1 & -2 \\\\end{bmatrix}$. Their product is $\\\\begin{bmatrix} 2 - 2 & 4 - 4 \\\\ -1 + 1 & -2 + 2 \\\\end{bmatrix} = O$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-38",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 1 & 3 \\\\ 2 & 5 \\\\end{bmatrix}$ is expressed as $A = P + Q$, where $P$ is symmetric and $Q$ is skew-symmetric, then $P$ is:",
    options: [
      "$\\\\begin{bmatrix} 0 & 1/2 \\\\ -1/2 & 0 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 1 & 3 \\\\ 3 & 5 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 1 & 2 \\\\ 2 & 5 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 1 & 5/2 \\\\ 5/2 & 5 \\\\end{bmatrix}$"
    ],
    correctIndex: 3,
    explanation: "The symmetric part is $P = \\\\frac{1}{2}(A + A^T) = \\\\frac{1}{2}\\\\left(\\\\begin{bmatrix} 1 & 3 \\\\ 2 & 5 \\\\end{bmatrix} + \\\\begin{bmatrix} 1 & 2 \\\\ 3 & 5 \\\\end{bmatrix}\\\\right) = \\\\begin{bmatrix} 1 & 5/2 \\\\ 5/2 & 5 \\\\end{bmatrix}$.",
    difficulty: "Moderate",
    topic: "Symmetric & Skew-Symmetric",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-39",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $\\\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\end{bmatrix} \\\\begin{bmatrix} x \\\\ y \\\\end{bmatrix} = \\\\begin{bmatrix} 5 \\\\ 11 \\\\end{bmatrix}$, then $x + y$ is equal to:",
    options: ["$2$", "$4$", "$3$", "$5$"],
    correctIndex: 2,
    explanation: "Multiplying gives $x + 2y = 5$ and $3x + 4y = 11$. Doubling the first gives $2x + 4y = 10$; subtracting from the second yields $x = 1$ and $y = 2$. Hence $x + y = 3$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-40",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 0 & 5 \\\\ 0 & 0 \\\\end{bmatrix}$, then $A^{16}$ equals:",
    options: ["$O$", "$5^{16}I$", "$16A$", "$5^{15}A$"],
    correctIndex: 0,
    explanation: "Computing $A^2 = \\\\begin{bmatrix} 0 & 5 \\\\ 0 & 0 \\\\end{bmatrix}\\\\begin{bmatrix} 0 & 5 \\\\ 0 & 0 \\\\end{bmatrix} = \\\\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\\\end{bmatrix} = O$. Therefore $A^{16} = (A^2)^8 = O$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-41",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ and $B$ are invertible matrices of the same order, then $(A^{-1} B)^T$ is equal to:",
    options: [
      "$(A^T)^{-1} B^T$",
      "$B^T (A^T)^{-1}$",
      "$A^T B^T$",
      "$B^{-1} A^T$"
    ],
    correctIndex: 1,
    explanation: "Using the reversal law $(XY)^T = Y^T X^T$ and $(A^{-1})^T = (A^T)^{-1}$, we obtain $(A^{-1} B)^T = B^T (A^{-1})^T = B^T (A^T)^{-1}$.",
    difficulty: "Moderate",
    topic: "Invertible Matrices",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-42",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 1 & 2 & 2 \\\\ 2 & 1 & -2 \\\\ a & 2 & b \\\\end{bmatrix}$ satisfies $A A^T = 9I$, then the ordered pair $(a, b)$ is:",
    options: ["$(2, -1)$", "$(-2, 1)$", "$(1, -2)$", "$(-2, -1)$"],
    correctIndex: 3,
    explanation: "Orthogonality of rows in $A A^T = 9I$ requires Row 1 $\\\\cdot$ Row 3 $= a + 4 + 2b = 0$ and Row 2 $\\\\cdot$ Row 3 $= 2a + 2 - 2b = 0$. Adding gives $3a + 6 = 0 \\\\implies a = -2$, and substituting back gives $b = -1$. Also $(-2)^2 + 2^2 + (-1)^2 = 9$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-43",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ is a square matrix such that $A^2 = I$, then $(A - I)^3 + (A + I)^3 - 7A$ equals:",
    options: ["$I$", "$-A$", "$A$", "$3A$"],
    correctIndex: 2,
    explanation: "Expanding gives $(A^3 - 3A^2 + 3A - I) + (A^3 + 3A^2 + 3A + I) - 7A = 2A^3 - A$. Since $A^2 = I$, we have $A^3 = A^2 A = A$, so $2A - A = A$.",
    difficulty: "Tricky",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-44",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ is a skew-symmetric matrix, then which of the following statements is true?",
    options: [
      "$A^2$ is symmetric and $A^3$ is skew-symmetric",
      "$A^2$ is skew-symmetric and $A^3$ is symmetric",
      "Both $A^2$ and $A^3$ are symmetric",
      "Both $A^2$ and $A^3$ are skew-symmetric"
    ],
    correctIndex: 0,
    explanation: "Since $A^T = -A$, we have $(A^2)^T = (A^T)^2 = (-A)^2 = A^2$ (symmetric) and $(A^3)^T = (A^T)^3 = (-A)^3 = -A^3$ (skew-symmetric).",
    difficulty: "Tricky",
    topic: "Symmetric & Skew-Symmetric",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-45",
    subject: "mathematics",
    chapterId: "math-3",
    question: "Let $A = \\\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ a & b & -1 \\\\end{bmatrix}$, where $a, b \\\\in \\\\mathbb{R}$. Then $A^2 + 2A^4 + 3A^6$ is equal to:",
    options: ["$6A$", "$I$", "$3I$", "$6I$"],
    correctIndex: 3,
    explanation: "Direct multiplication shows $A^2 = \\\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ a - a & b - b & 1 \\\\end{bmatrix} = I$. Thus $A^4 = I$ and $A^6 = I$, giving $A^2 + 2A^4 + 3A^6 = I + 2I + 3I = 6I$.",
    difficulty: "Tricky",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-46",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\end{bmatrix}$ satisfies $A^2 - 5A + kI = O$, then the value of $k$ is:",
    options: ["$2$", "$-2$", "$5$", "$-5$"],
    correctIndex: 1,
    explanation: "We compute $A^2 = \\\\begin{bmatrix} 7 & 10 \\\\ 15 & 22 \\\\end{bmatrix}$ and $5A = \\\\begin{bmatrix} 5 & 10 \\\\ 15 & 20 \\\\end{bmatrix}$. Hence $A^2 - 5A = \\\\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\\\end{bmatrix} = 2I$, so $2I + kI = O \\\\implies k = -2$.",
    difficulty: "Tricky",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-47",
    subject: "mathematics",
    chapterId: "math-3",
    question: "Let $P$ be a $3 \\\\times 3$ matrix such that $P^T = 2P + I$, where $I$ is the $3 \\\\times 3$ identity matrix. Then $P$ is equal to:",
    options: ["$I$", "$O$", "$-I$", "$2I$"],
    correctIndex: 2,
    explanation: "Taking the transpose of $P^T = 2P + I$ gives $P = 2P^T + I$. Substituting $P^T = 2P + I$ gives $P = 2(2P + I) + I = 4P + 3I \\\\implies 3P = -3I \\\\implies P = -I$.",
    difficulty: "Tricky",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-48",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\end{bmatrix}$, then $A^5$ equals:",
    options: ["$81A$", "$243A$", "$27A$", "$15A$"],
    correctIndex: 0,
    explanation: "Here $A^2 = 3A$, $A^3 = 3^2 A$, and by induction $A^n = 3^{n-1} A$. Thus $A^5 = 3^4 A = 81A$.",
    difficulty: "Tricky",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-03-49",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 0 & -\\\\tan(\\\\alpha/2) \\\\ \\\\tan(\\\\alpha/2) & 0 \\\\end{bmatrix}$ and $I$ is the $2 \\\\times 2$ identity matrix, then $(I - A)\\\\begin{bmatrix} \\\\cos\\\\alpha & -\\\\sin\\\\alpha \\\\ \\\\sin\\\\alpha & \\\\cos\\\\alpha \\\\end{bmatrix}$ equals:",
    options: ["$I - A$", "$A - I$", "$2I + A$", "$I + A$"],
    correctIndex: 3,
    explanation: "Let $t = \\\\tan(\\\\alpha/2)$, so $\\\\cos\\\\alpha = \\\\frac{1-t^2}{1+t^2}$ and $\\\\sin\\\\alpha = \\\\frac{2t}{1+t^2}$. Multiplying $\\\\begin{bmatrix} 1 & t \\\\ -t & 1 \\\\end{bmatrix}\\\\begin{bmatrix} \\\\frac{1-t^2}{1+t^2} & \\\\frac{-2t}{1+t^2} \\\\ \\\\frac{2t}{1+t^2} & \\\\frac{1-t^2}{1+t^2} \\\\end{bmatrix}$ simplifies to $\\\\begin{bmatrix} 1 & -t \\\\ t & 1 \\\\end{bmatrix} = I + A$.",
    difficulty: "Tricky",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-03-50",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\\\begin{bmatrix} 2 & -4 \\\\ -1 & 2 \\\\end{bmatrix}$ and $B$ is a non-zero $2 \\\\times 2$ matrix such that $AB = O$, then $B$ can be:",
    options: [
      "$\\\\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 2 & 6 \\\\ 1 & 3 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\end{bmatrix}$",
      "$\\\\begin{bmatrix} 2 & -1 \\\\ -4 & 2 \\\\end{bmatrix}$"
    ],
    correctIndex: 1,
    explanation: "For $B = \\\\begin{bmatrix} 2 & 6 \\\\ 1 & 3 \\\\end{bmatrix}$, we get $AB = \\\\begin{bmatrix} 4 - 4 & 12 - 12 \\\\ -2 + 2 & -6 + 6 \\\\end{bmatrix} = \\\\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\\\end{bmatrix} = O$.",
    difficulty: "Tricky",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027"
  },

  // ==========================================
  // Chapter 4: Determinants (math-4)
  // ==========================================
  {
    id: "MATH-04-16",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The value of the determinant $\\\\begin{vmatrix} \\\\cos 15^\\\\circ & \\\\sin 15^\\\\circ \\\\ \\\\sin 75^\\\\circ & \\\\cos 75^\\\\circ \\\\end{vmatrix}$ is:",
    options: ["$1$", "$\\\\frac{1}{2}$", "$-1$", "$0$"],
    correctIndex: 3,
    explanation: "Expanding gives $\\\\cos 15^\\\\circ \\\\cos 75^\\\\circ - \\\\sin 15^\\\\circ \\\\sin 75^\\\\circ = \\\\cos(15^\\\\circ + 75^\\\\circ) = \\\\cos 90^\\\\circ = 0$.",
    difficulty: "Easy",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-17",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The value of $\\\\begin{vmatrix} x & x + 1 \\\\ x - 1 & x \\\\end{vmatrix}$ is:",
    options: ["$1$", "$-1$", "$2x$", "$0$"],
    correctIndex: 0,
    explanation: "Expanding the $2 \\\\times 2$ determinant gives $x^2 - (x + 1)(x - 1) = x^2 - (x^2 - 1) = 1$.",
    difficulty: "Easy",
    topic: "Area of Triangle & Minors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-18",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a square matrix of order $3$ and $|A| = -4$, then $|A^T|$ equals:",
    options: ["$4$", "$-4$", "$-64$", "$-\\\\frac{1}{4}$"],
    correctIndex: 1,
    explanation: "The determinant of the transpose of a square matrix is equal to the determinant of the matrix itself, so $|A^T| = |A| = -4$.",
    difficulty: "Easy",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-19",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The value of $\\\\begin{vmatrix} 1 & a & b + c \\\\ 1 & b & c + a \\\\ 1 & c & a + b \\\\end{vmatrix}$ is:",
    options: ["$a + b + c$", "$abc$", "$1$", "$0$"],
    correctIndex: 3,
    explanation: "Applying $C_3 \\\\to C_3 + C_2$ makes every entry of the third column equal to $a + b + c$. Factoring $(a + b + c)$ out leaves $C_3$ identical to $C_1$, so the determinant is $0$.",
    difficulty: "Easy",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-20",
    subject: "mathematics",
    chapterId: "math-4",
    question: "In the determinant $\\\\Delta = \\\\begin{vmatrix} 2 & -3 & 5 \\\\ 6 & 0 & 4 \\\\ 1 & 5 & -7 \\\\end{vmatrix}$, the cofactor $A_{32}$ is:",
    options: ["$22$", "$-22$", "$38$", "$-38$"],
    correctIndex: 0,
    explanation: "The cofactor is $A_{32} = (-1)^{3+2} M_{32} = -\\\\begin{vmatrix} 2 & 5 \\\\ 6 & 4 \\\\end{vmatrix} = -(8 - 30) = 22$.",
    difficulty: "Easy",
    topic: "Area of Triangle & Minors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-21",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a square matrix of order $2$ and $|A| = 5$, then $|2A|$ equals:",
    options: ["$10$", "$20$", "$40$", "$25$"],
    correctIndex: 1,
    explanation: "For a matrix of order $n$, $|kA| = k^n |A|$. Here $n = 2$ and $k = 2$, so $|2A| = 2^2 \\\\times 5 = 20$.",
    difficulty: "Easy",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-22",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The area of the triangle with vertices $(1, 0)$, $(6, 0)$, and $(4, 3)$ is:",
    options: [
      "$15$ sq. units",
      "$\\\\frac{13}{2}$ sq. units",
      "$7$ sq. units",
      "$\\\\frac{15}{2}$ sq. units"
    ],
    correctIndex: 3,
    explanation: "Area $= \\\\frac{1}{2}\\\\left|\\\\begin{vmatrix} 1 & 0 & 1 \\\\ 6 & 0 & 1 \\\\ 4 & 3 & 1 \\\\end{vmatrix}\\\\right| = \\\\frac{1}{2}|1(0 - 3) + 1(18 - 0)| = \\\\frac{15}{2}$ sq. units.",
    difficulty: "Easy",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-23",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ and $B$ are square matrices of order $3$ such that $|A| = 3$ and $|B| = -2$, then $|AB|$ is equal to:",
    options: ["$-6$", "$6$", "$-54$", "$1$"],
    correctIndex: 0,
    explanation: "Using the multiplicative property of determinants, $|AB| = |A||B| = 3 \\\\times (-2) = -6$.",
    difficulty: "Easy",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-24",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The value of $\\\\begin{vmatrix} \\\\sin 10^\\\\circ & -\\\\cos 10^\\\\circ \\\\ \\\\sin 80^\\\\circ & \\\\cos 80^\\\\circ \\\\end{vmatrix}$ is:",
    options: ["$0$", "$1$", "$-1$", "$\\\\frac{1}{2}$"],
    correctIndex: 1,
    explanation: "Expanding gives $\\\\sin 10^\\\\circ \\\\cos 80^\\\\circ + \\\\cos 10^\\\\circ \\\\sin 80^\\\\circ = \\\\sin(10^\\\\circ + 80^\\\\circ) = \\\\sin 90^\\\\circ = 1$.",
    difficulty: "Easy",
    topic: "Area of Triangle & Minors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-25",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is an invertible matrix of order $3$ with $|A| = 6$, then $|\\\\text{adj}(A^T)|$ is equal to:",
    options: ["$6$", "$216$", "$36$", "$12$"],
    correctIndex: 2,
    explanation: "Since $|A^T| = |A| = 6$, we have $|\\\\text{adj}(A^T)| = |A^T|^{3-1} = 6^2 = 36$.",
    difficulty: "Easy",
    topic: "Adjoint & Inverse Properties",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-26",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The equation of the line passing through $(1, 2)$ and $(3, 6)$ obtained using determinants is:",
    options: [
      "$2x - y = 0$",
      "$x - 2y = 0$",
      "$2x + y = 4$",
      "$x + 2y = 5$"
    ],
    correctIndex: 0,
    explanation: "Setting $\\\\begin{vmatrix} x & y & 1 \\\\ 1 & 2 & 1 \\\\ 3 & 6 & 1 \\\\end{vmatrix} = 0$ gives $x(2 - 6) - y(1 - 3) + 1(6 - 6) = 0 \\\\implies -4x + 2y = 0 \\\\implies 2x - y = 0$.",
    difficulty: "Easy",
    topic: "Area of Triangle & Minors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-27",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $\\\\Delta = \\\\begin{vmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\\\end{vmatrix}$ and $A_{ij}$ is the cofactor of $a_{ij}$, then $\\\\Delta$ is given by:",
    options: [
      "$a_{11}A_{31} + a_{12}A_{32} + a_{13}A_{33}$",
      "$a_{11}A_{12} + a_{21}A_{22} + a_{31}A_{32}$",
      "$a_{11}A_{11} + a_{21}A_{21} + a_{31}A_{31}$",
      "$a_{21}A_{11} + a_{22}A_{12} + a_{23}A_{13}$"
    ],
    correctIndex: 2,
    explanation: "The determinant equals the sum of the products of elements of any row (or column) with their own corresponding cofactors. Expanding along the first column gives $a_{11}A_{11} + a_{21}A_{21} + a_{31}A_{31}$.",
    difficulty: "Easy",
    topic: "Area of Triangle & Minors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-28",
    subject: "mathematics",
    chapterId: "math-4",
    question: "For $x, y \\\\neq 0$, the value of $\\\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 1 + x & 1 \\\\ 1 & 1 & 1 + y \\\\end{vmatrix}$ is:",
    options: ["$x + y$", "$xy$", "$1 + x + y$", "$x - y$"],
    correctIndex: 1,
    explanation: "Applying $R_2 \\\\to R_2 - R_1$ and $R_3 \\\\to R_3 - R_1$ transforms the determinant into $\\\\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & x & 0 \\\\ 0 & 0 & y \\\\end{vmatrix} = 1 \\\\cdot x \\\\cdot y = xy$.",
    difficulty: "Moderate",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-29",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A = \\\\begin{bmatrix} 2 & 3 \\\\ 5 & -2 \\\\end{bmatrix}$ satisfies $A^{-1} = kA$, then the value of $k$ is:",
    options: ["$-\\\\frac{1}{19}$", "$19$", "$-19$", "$\\\\frac{1}{19}$"],
    correctIndex: 3,
    explanation: "Here $|A| = 2(-2) - 3(5) = -19$, and $\\\\text{adj } A = \\\\begin{bmatrix} -2 & -3 \\\\ -5 & 2 \\\\end{bmatrix} = -A$. Therefore $A^{-1} = \\\\frac{1}{|A|}\\\\text{adj } A = \\\\frac{-A}{-19} = \\\\frac{1}{19}A$, so $k = \\\\frac{1}{19}$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-30",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a non-singular square matrix of order $3$ such that $|\\\\text{adj } A| = 64$, then $|A|$ can be:",
    options: ["$\\\\pm 8$", "$8$ only", "$\\\\pm 4$", "$32$"],
    correctIndex: 0,
    explanation: "Since $|\\\\text{adj } A| = |A|^{n - 1}$ with $n = 3$, we have $|A|^2 = 64 \\\\implies |A| = \\\\pm 8$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-31",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The value of $\\\\begin{vmatrix} x + a & x & x \\\\ x & x + a & x \\\\ x & x & x + a \\\\end{vmatrix}$ is:",
    options: ["$a^3$", "$a^2(x + a)$", "$a^2(3x + a)$", "$3x a^2$"],
    correctIndex: 2,
    explanation: "Applying $C_1 \\\\to C_1 + C_2 + C_3$ and factoring out $(3x + a)$ gives $(3x + a)\\\\begin{vmatrix} 1 & x & x \\\\ 1 & x + a & x \\\\ 1 & x & x + a \\\\end{vmatrix}$. Subtracting $R_1$ from $R_2$ and $R_3$ leaves $(3x + a)\\\\begin{vmatrix} 1 & x & x \\\\ 0 & a & 0 \\\\ 0 & 0 & a \\\\end{vmatrix} = a^2(3x + a)$.",
    difficulty: "Moderate",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-32",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is an orthogonal matrix (meaning $A A^T = I$), then $|A|$ is equal to:",
    options: ["$1$ only", "$\\\\pm 1$", "$0$", "$\\\\pm 2$"],
    correctIndex: 1,
    explanation: "Taking determinants on both sides of $A A^T = I$ gives $|A||A^T| = |I| \\\\implies |A|^2 = 1 \\\\implies |A| = \\\\pm 1$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-33",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The value of the determinant $\\\\begin{vmatrix} \\\\log_3 512 & \\\\log_4 3 \\\\ \\\\log_3 8 & \\\\log_4 9 \\\\end{vmatrix}$ is:",
    options: ["$15$", "$\\\\frac{15}{4}$", "$\\\\frac{7}{2}$", "$\\\\frac{15}{2}$"],
    correctIndex: 3,
    explanation: "Expanding gives $(\\\\log_3 2^9)(\\\\log_4 3^2) - (\\\\log_4 3)(\\\\log_3 2^3) = (18 - 3)(\\\\log_3 2)(\\\\log_4 3) = 15 \\\\log_4 2 = 15 \\\\cdot \\\\frac{1}{2} = \\\\frac{15}{2}$.",
    difficulty: "Moderate",
    topic: "Area of Triangle & Minors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-34",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If the homogeneous system $x + ky + 3z = 0$, $3x + ky - 2z = 0$, $2x + 3y - 4z = 0$ has a non-trivial solution, then $k$ equals:",
    options: ["$\\\\frac{33}{2}$", "$-\\\\frac{33}{2}$", "$11$", "$\\\\frac{22}{3}$"],
    correctIndex: 0,
    explanation: "For a non-trivial solution, $\\\\begin{vmatrix} 1 & k & 3 \\\\ 3 & k & -2 \\\\ 2 & 3 & -4 \\\\end{vmatrix} = 0$. Expanding along row 1 gives $1(-4k + 6) - k(-12 + 4) + 3(9 - 2k) = -2k + 33 = 0 \\\\implies k = \\\\frac{33}{2}$.",
    difficulty: "Moderate",
    topic: "System of Linear Equations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-35",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a square matrix of order $3$ with $|A| = 4$, then $|A(\\\\text{adj } A)|$ is equal to:",
    options: ["$16$", "$12$", "$64$", "$256$"],
    correctIndex: 2,
    explanation: "Since $A(\\\\text{adj } A) = |A|I_3 = 4I_3$, its determinant is $|4I_3| = 4^3 = 64$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-36",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The determinant $\\\\begin{vmatrix} 1 & a & a^2 \\\\ 1 & b & b^2 \\\\ 1 & c & c^2 \\\\end{vmatrix}$ is equal to:",
    options: [
      "$(a + b)(b + c)(c + a)$",
      "$(a - b)(b - c)(c - a)$",
      "$(a - b)(b - c)(a - c)$",
      "$a^2 + b^2 + c^2 - ab - bc - ca$"
    ],
    correctIndex: 1,
    explanation: "Applying $R_1 \\\\to R_1 - R_2$ and $R_2 \\\\to R_2 - R_3$ factors out $(a - b)(b - c)$, leaving $(a - b)(b - c)\\\\begin{vmatrix} 0 & 1 & a + b \\\\ 0 & 1 & b + c \\\\ 1 & c & c^2 \\\\end{vmatrix} = (a - b)(b - c)(c - a)$.",
    difficulty: "Moderate",
    topic: "Area of Triangle & Minors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-37",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A = \\\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\\\end{bmatrix}$ and $B = \\\\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\\\end{bmatrix}$, then $|(AB)^{-1}|$ equals:",
    options: ["$-6$", "$6$", "$\\\\frac{1}{6}$", "$-\\\\frac{1}{6}$"],
    correctIndex: 3,
    explanation: "Here $|A| = 4 - 6 = -2$ and $|B| = 4 - 1 = 3$. Thus $|AB| = |A||B| = -6$, and $|(AB)^{-1}| = \\\\frac{1}{|AB|} = -\\\\frac{1}{6}$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-38",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If the matrix $A = \\\\begin{bmatrix} x - 1 & 1 & 1 \\\\ 1 & x - 1 & 1 \\\\ 1 & 1 & x - 1 \\\\end{bmatrix}$ is singular, then the real values of $x$ are:",
    options: ["$-1, 2$", "$1, -2$", "$2$ only", "$-1$ only"],
    correctIndex: 0,
    explanation: "Setting $|A| = 0$ and applying $C_1 \\\\to C_1 + C_2 + C_3$ gives $(x + 1)\\\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & x - 1 & 1 \\\\ 1 & 1 & x - 1 \\\\end{vmatrix} = (x + 1)(x - 2)^2 = 0$. Hence $x = -1$ or $x = 2$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-39",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a $3 \\\\times 3$ non-singular matrix with $|A| = 2$, then $|(\\\\text{adj } A)^{-1}|$ is equal to:",
    options: ["$4$", "$\\\\frac{1}{2}$", "$\\\\frac{1}{4}$", "$\\\\frac{1}{8}$"],
    correctIndex: 2,
    explanation: "First, $|\\\\text{adj } A| = |A|^{3-1} = 2^2 = 4$. Therefore $|(\\\\text{adj } A)^{-1}| = \\\\frac{1}{|\\\\text{adj } A|} = \\\\frac{1}{4}$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-40",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The area of the triangle with vertices $(a, b + c)$, $(b, c + a)$, and $(c, a + b)$ is:",
    options: [
      "$\\\\frac{1}{2}(a + b + c)$",
      "$0$",
      "$a + b + c$",
      "$ab + bc + ca$"
    ],
    correctIndex: 1,
    explanation: "Area $= \\\\frac{1}{2}\\\\left|\\\\begin{vmatrix} a & b + c & 1 \\\\ b & c + a & 1 \\\\ c & a + b & 1 \\\\end{vmatrix}\\\\right|$. Applying $C_1 \\\\to C_1 + C_2$ makes every element of $C_1$ equal to $a + b + c$, which is proportional to $C_3$, so the determinant is $0$.",
    difficulty: "Moderate",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-41",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a square matrix of order $3$ with $|A| = 2$, then $|A^2 \\\\cdot \\\\text{adj}(A)|$ equals:",
    options: ["$8$", "$32$", "$64$", "$16$"],
    correctIndex: 3,
    explanation: "Using $|AB| = |A||B|$ and $|\\\\text{adj } A| = |A|^2$, we get $|A^2 \\\\cdot \\\\text{adj}(A)| = |A|^2 \\\\cdot |A|^2 = |A|^4 = 2^4 = 16$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-42",
    subject: "mathematics",
    chapterId: "math-4",
    question: "For the system of linear equations $x + 2y = 4$ and $2x + 5y = 9$, the value of $y - x$ is:",
    options: ["$1$", "$3$", "$-1$", "$0$"],
    correctIndex: 2,
    explanation: "Here $|A| = 5 - 4 = 1$, so $A^{-1} = \\\\begin{bmatrix} 5 & -2 \\\\ -2 & 1 \\\\end{bmatrix}$. Then $\\\\begin{bmatrix} x \\\\ y \\\\end{bmatrix} = \\\\begin{bmatrix} 5 & -2 \\\\ -2 & 1 \\\\end{bmatrix}\\\\begin{bmatrix} 4 \\\\ 9 \\\\end{bmatrix} = \\\\begin{bmatrix} 2 \\\\ 1 \\\\end{bmatrix}$, giving $y - x = 1 - 2 = -1$.",
    difficulty: "Moderate",
    topic: "System of Linear Equations",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-43",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $a, b, c$ are non-zero real numbers, then the value of $\\\\begin{vmatrix} 1 + a & 1 & 1 \\\\ 1 & 1 + b & 1 \\\\ 1 & 1 & 1 + c \\\\end{vmatrix}$ is:",
    options: [
      "$abc$",
      "$abc\\\\left(1 + \\\\frac{1}{a} + \\\\frac{1}{b} + \\\\frac{1}{c}\\\\right)$",
      "$1 + a + b + c$",
      "$abc(a + b + c)$"
    ],
    correctIndex: 1,
    explanation: "Factoring $a, b, c$ from rows $1, 2, 3$ respectively gives $abc\\\\begin{vmatrix} 1 + \\\\frac{1}{a} & \\\\frac{1}{a} & \\\\frac{1}{a} \\\\ \\\\frac{1}{b} & 1 + \\\\frac{1}{b} & \\\\frac{1}{b} \\\\ \\\\frac{1}{c} & \\\\frac{1}{c} & 1 + \\\\frac{1}{c} \\\\end{vmatrix}$. Applying $R_1 \\\\to R_1 + R_2 + R_3$ factors out $\\\\left(1 + \\\\frac{1}{a} + \\\\frac{1}{b} + \\\\frac{1}{c}\\\\right)$ and leaves an upper-triangular determinant equal to $1$.",
    difficulty: "Tricky",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-44",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a $3 \\\\times 3$ matrix such that $A^2 = A$, then the possible value(s) of $|A|$ are:",
    options: ["$1$ only", "$0$ only", "$-1, 0, 1$", "$0$ or $1$"],
    correctIndex: 3,
    explanation: "Taking determinants on both sides of $A^2 = A$ gives $|A^2| = |A| \\\\implies |A|^2 = |A| \\\\implies |A|(|A| - 1) = 0$. Therefore $|A| = 0$ or $|A| = 1$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-45",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A = \\\\begin{bmatrix} 1 & 2 & 0 \\\\ -2 & -1 & -2 \\\\ 0 & -1 & 1 \\\\end{bmatrix}$, then the $(1, 3)$-entry of $A^{-1}$ is:",
    options: ["$-4$", "$4$", "$2$", "$-2$"],
    correctIndex: 0,
    explanation: "First compute $|A| = 1(-1 - 2) - 2(-2 - 0) + 0 = 1$. The $(1, 3)$-entry of $A^{-1} = \\\\frac{1}{|A|}\\\\text{adj } A$ is $\\\\frac{A_{31}}{|A|}$, where $A_{31} = (-1)^{3+1}\\\\begin{vmatrix} 2 & 0 \\\\ -1 & -2 \\\\end{vmatrix} = -4$. Thus the $(1, 3)$-entry is $-4$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-46",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ and $B$ are non-singular square matrices of order $3$, then $\\\\text{adj}(AB)$ is equal to:",
    options: [
      "$(\\\\text{adj } A)(\\\\text{adj } B)$",
      "$(\\\\text{adj } B)(\\\\text{adj } A)$",
      "$|AB|(\\\\text{adj } A)$",
      "$(\\\\text{adj } A)^T (\\\\text{adj } B)^T$"
    ],
    correctIndex: 1,
    explanation: "Using $M \\\\cdot \\\\text{adj}(M) = |M|I$ and $(AB)^{-1} = B^{-1}A^{-1}$, we get $\\\\text{adj}(AB) = |AB|(AB)^{-1} = |A||B|B^{-1}A^{-1} = (|B|B^{-1})(|A|A^{-1}) = (\\\\text{adj } B)(\\\\text{adj } A)$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-47",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a square matrix of order $n$ ($n \\\\ge 2$) and $k$ is any scalar, then $\\\\text{adj}(kA)$ is equal to:",
    options: [
      "$k^n \\\\text{adj}(A)$",
      "$k \\\\text{adj}(A)$",
      "$k^{n+1}\\\\text{adj}(A)$",
      "$k^{n-1}\\\\text{adj}(A)$"
    ],
    correctIndex: 3,
    explanation: "Each cofactor of $kA$ is a determinant of an $(n - 1) \\\\times (n - 1)$ submatrix of $kA$, which scales by $k^{n - 1}$. Hence $\\\\text{adj}(kA) = k^{n-1}\\\\text{adj}(A)$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-48",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $a, b, c$ are in Arithmetic Progression (A.P.), then the value of $\\\\begin{vmatrix} x + 2 & x + 3 & x + 2a \\\\ x + 3 & x + 4 & x + 2b \\\\ x + 4 & x + 5 & x + 2c \\\\end{vmatrix}$ is:",
    options: ["$0$", "$1$", "$x$", "$a + b + c$"],
    correctIndex: 0,
    explanation: "Since $a, b, c$ are in A.P., $2b = a + c$, so $4b = 2a + 2c$. Applying $R_2 \\\\to 2R_2 - (R_1 + R_3)$ makes every element of $R_2$ equal to $0$: $2(x + 3) - (2x + 6) = 0$, $2(x + 4) - (2x + 8) = 0$, and $2(x + 2b) - (2x + 2a + 2c) = 0$. Hence the determinant is $0$.",
    difficulty: "Tricky",
    topic: "Area of Triangle & Minors",
    source: "Self-Made GUJCET 2027"
  },
  {
    id: "MATH-04-49",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The unique real root of the determinant equation $\\\\begin{vmatrix} x & 3 & 6 \\\\ 3 & 6 & x \\\\ 6 & x & 3 \\\\end{vmatrix} = 0$ is:",
    options: ["$9$", "$3$", "$-9$", "$-3$"],
    correctIndex: 2,
    explanation: "Applying $C_1 \\\\to C_1 + C_2 + C_3$ factors out $(x + 9)$, giving $(x + 9)\\\\begin{vmatrix} 1 & 3 & 6 \\\\ 1 & 6 & x \\\\ 1 & x & 3 \\\\end{vmatrix} = -(x + 9)(x^2 - 9x + 27) = 0$. Since $x^2 - 9x + 27$ has discriminant $81 - 108 < 0$, the unique real root is $x = -9$.",
    difficulty: "Tricky",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "MATH-04-50",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a $3 \\\\times 3$ invertible matrix such that $|A| = 3$, then $|\\\\text{adj}(2A^{-1})|$ equals:",
    options: ["$\\\\frac{8}{3}$", "$\\\\frac{16}{9}$", "$\\\\frac{64}{9}$", "$\\\\frac{64}{3}$"],
    correctIndex: 2,
    explanation: "First, $|2A^{-1}| = 2^3 |A^{-1}| = \\\\frac{8}{|A|} = \\\\frac{8}{3}$. Since $2A^{-1}$ has order $3$, $|\\\\text{adj}(2A^{-1})| = |2A^{-1}|^{3 - 1} = \\\\left(\\\\frac{8}{3}\\\\right)^2 = \\\\frac{64}{9}$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027"
  }
];
