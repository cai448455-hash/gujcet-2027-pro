import { Question } from '../../types/exam';

export const DAY1_MATH_1_4: Question[] = [
  // =====================================================
  // Chapter 1: Relations and Functions (math-1) — 27 Qs
  // =====================================================
  {
    id: "D1-MATH-01-01",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\{1, 2, 3, 4\\}$. How many reflexive relations can be defined on $A$?",
    options: ["$2^{16}$", "$2^{12}$", "$2^6$", "$2^{10}$"],
    correctIndex: 1,
    explanation: "For a set with $n = 4$ elements, $A \\times A$ has $n^2 = 16$ ordered pairs. In a reflexive relation, the $n = 4$ diagonal pairs $(a, a)$ must be included, while each of the remaining $n^2 - n = 12$ pairs may be included or excluded. Thus, the number of reflexive relations is $2^{12}$.",
    difficulty: "Easy",
    topic: "Types of Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-01-02",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The total number of symmetric relations on the set $A = \\{1, 2, 3\\}$ is:",
    options: ["$8$", "$16$", "$64$", "$512$"],
    correctIndex: 2,
    explanation: "The number of symmetric relations on a set of $n$ elements is $2^{n(n+1)/2}$. For $n = 3$, this gives $2^{3(4)/2} = 2^6 = 64$.",
    difficulty: "Easy",
    topic: "Types of Relations",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-01-03",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $R$ be the equivalence relation on $\\mathbb{Z}$ defined by $R = \\{(a, b) : a - b \\text{ is divisible by } 5\\}$. Which equivalence class does $-2$ belong to?",
    options: ["$[1]$", "$[2]$", "$[4]$", "$[3]$"],
    correctIndex: 3,
    explanation: "Two integers $a$ and $b$ are in the same equivalence class if $5 \\mid (a - b)$. Since $3 - (-2) = 5$ is divisible by $5$, $-2$ belongs to the equivalence class $[3]$.",
    difficulty: "Easy",
    topic: "Equivalence Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-01-05",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\mathbb{N} \\to \\mathbb{N}$ be defined by $f(x) = 2x$. Then $f$ is:",
    options: [
      "One-one and onto",
      "One-one but not onto",
      "Onto but not one-one",
      "Neither one-one nor onto"
    ],
    correctIndex: 1,
    explanation: "If $f(x_1) = f(x_2)$, then $2x_1 = 2x_2 \\implies x_1 = x_2$, so $f$ is one-one. However, odd natural numbers such as $1$ or $3$ have no pre-image in $\\mathbb{N}$, so $f$ is not onto.",
    difficulty: "Easy",
    topic: "One-One & Onto Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-01-06",
    subject: "mathematics",
    chapterId: "math-1",
    question: "If $n(A) = 4$ and $n(B) = 3$, then the number of one-one (injective) functions from $A$ to $B$ is:",
    options: ["$24$", "$12$", "$81$", "$0$"],
    correctIndex: 3,
    explanation: "For a one-one function from $A$ to $B$ to exist, we must have $n(A) \\le n(B)$. Since $4 > 3$, by the Pigeonhole Principle at least two elements of $A$ must map to the same element of $B$, so there are $0$ one-one functions.",
    difficulty: "Easy",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-01-08",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $R = \\{(a, b) : a = b^2\\}$ be a relation on the set $\\mathbb{N}$ of natural numbers. Then $R$ is:",
    options: [
      "Neither reflexive, nor symmetric, nor transitive",
      "Reflexive only",
      "Symmetric only",
      "Transitive only"
    ],
    correctIndex: 0,
    explanation: "Since $2 \\neq 2^2$, $(2,2) \\notin R$ (not reflexive). Since $(4,2) \\in R$ as $4 = 2^2$ but $(2,4) \\notin R$, $R$ is not symmetric. Also $(16,4), (4,2) \\in R$ but $(16,2) \\notin R$ since $16 \\neq 2^2$ (not transitive).",
    difficulty: "Easy",
    topic: "Types of Relations",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-01-09",
    subject: "mathematics",
    chapterId: "math-1",
    question: "If $A = \\{1, 2, 3, 4\\}$ and $B = \\{a, b, c\\}$, then the total number of functions from $A$ to $B$ is:",
    options: ["$64$", "$81$", "$12$", "$24$"],
    correctIndex: 1,
    explanation: "Each of the $4$ elements in $A$ can be mapped independently to any of the $3$ elements in $B$. Hence the total number of functions is $3^4 = 81$.",
    difficulty: "Easy",
    topic: "Counting Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-01-10",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\mathbb{R} \\to \\mathbb{R}$ be defined by $f(x) = \\frac{x}{1 + x^2}$. The range of $f$ is:",
    options: [
      "$[-1, 1]$",
      "$\\left(-\\frac{1}{2}, \\frac{1}{2}\\right)$",
      "$\\left[-\\frac{1}{2}, \\frac{1}{2}\\right]$",
      "$\\mathbb{R} - \\{0\\}$"
    ],
    correctIndex: 2,
    explanation: "Let $y = \\frac{x}{1 + x^2}$, so $yx^2 - x + y = 0$. For real $x$ when $y \\neq 0$, discriminant $1 - 4y^2 \\ge 0 \\implies y \\in \\left[-\\frac{1}{2}, \\frac{1}{2}\\right] \\setminus \\{0\\}$. Also $f(0) = 0$, $f(1) = \\frac{1}{2}$, $f(-1) = -\\frac{1}{2}$. Thus the range is $\\left[-\\frac{1}{2}, \\frac{1}{2}\\right]$.",
    difficulty: "Moderate",
    topic: "Domain & Range",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-01-11",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The total number of equivalence relations that can be defined on the set $A = \\{1, 2, 3\\}$ is:",
    options: ["$3$", "$6$", "$8$", "$5$"],
    correctIndex: 3,
    explanation: "Equivalence relations on $A$ correspond to partitions of $A$: (i) $\\{1\\}, \\{2\\}, \\{3\\}$, (ii) $\\{1,2\\}, \\{3\\}$, (iii) $\\{1,3\\}, \\{2\\}$, (iv) $\\{2,3\\}, \\{1\\}$, and (v) $\\{1,2,3\\}$. Thus there are $5$ equivalence relations.",
    difficulty: "Moderate",
    topic: "Equivalence Relations",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-01-13",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\{1, 2, 3, 4\\}$ and $B = \\{1, 2\\}$. The number of onto (surjective) functions from $A$ to $B$ is:",
    options: ["$12$", "$14$", "$16$", "$8$"],
    correctIndex: 1,
    explanation: "Total functions from $A$ to $B$ is $2^4 = 16$. Only $2$ of these are not onto (the two constant functions mapping all elements to $1$ or all to $2$). Hence the number of onto functions is $16 - 2 = 14$.",
    difficulty: "Moderate",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-01-14",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Consider the relation $R$ on $\\mathbb{R}$ defined by $(a, b) \\in R \\iff 1 + ab > 0$. Then $R$ is:",
    options: [
      "An equivalence relation",
      "Reflexive and transitive, but not symmetric",
      "Reflexive and symmetric, but not transitive",
      "Symmetric and transitive, but not reflexive"
    ],
    correctIndex: 2,
    explanation: "For all $a \\in \\mathbb{R}$, $1 + a^2 > 0$ (reflexive), and $1 + ab > 0 \\implies 1 + ba > 0$ (symmetric). However, $(1, -\\frac{1}{2}) \\in R$ and $(-\\frac{1}{2}, -2) \\in R$, yet $1 + (1)(-2) = -1 < 0$, so $(1, -2) \\notin R$ (not transitive).",
    difficulty: "Moderate",
    topic: "Types of Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-01-16",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\mathbb{R} \\to \\mathbb{R}$ be defined by $f(x) = 2x + |x|$. Then $f(2x) + f(-x) - f(x)$ is equal to:",
    options: ["$2|x|$", "$2x$", "$-2x$", "$-2|x|$"],
    correctIndex: 0,
    explanation: "We have $f(2x) = 4x + 2|x|$, $f(-x) = -2x + |x|$, and $f(x) = 2x + |x|$. Thus $f(2x) + f(-x) - f(x) = (4x - 2x - 2x) + (2|x| + |x| - |x|) = 2|x|$.",
    difficulty: "Moderate",
    topic: "Functions & Operations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-01-17",
    subject: "mathematics",
    chapterId: "math-1",
    question: "The function $f: \\mathbb{R} \\to B$ defined by $f(x) = x^2 - 4x + 5$ is onto. Then the set $B$ is:",
    options: ["$[0, \\infty)$", "$[1, \\infty)$", "$[5, \\infty)$", "$(-\\infty, 1]$"],
    correctIndex: 1,
    explanation: "Completing the square gives $f(x) = (x - 2)^2 + 1 \\ge 1$ for all $x \\in \\mathbb{R}$, with minimum value $1$ at $x = 2$. Since $f$ is onto, its codomain $B$ must equal its range $[1, \\infty)$.",
    difficulty: "Moderate",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-01-20",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $R$ be the equivalence relation on $\\mathbb{N} \\times \\mathbb{N}$ defined by $(a, b)\\,R\\,(c, d) \\iff a + d = b + c$. Which of the following pairs belongs to the equivalence class of $(2, 5)$?",
    options: ["$(1, 4)$", "$(4, 1)$", "$(3, 5)$", "$(5, 2)$"],
    correctIndex: 0,
    explanation: "A pair $(c, d)$ is related to $(2, 5)$ iff $2 + d = 5 + c \\iff d - c = 3$. Among the choices, only $(1, 4)$ satisfies $4 - 1 = 3$.",
    difficulty: "Moderate",
    topic: "Equivalence Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-01-21",
    subject: "mathematics",
    chapterId: "math-1",
    question: "How many bijections $f: \\{1, 2, 3, 4\\} \\to \\{1, 2, 3, 4\\}$ satisfy the condition $f(1) \\neq 1$?",
    options: ["$16$", "$18$", "$9$", "$12$"],
    correctIndex: 1,
    explanation: "The total number of bijections on a $4$-element set is $4! = 24$. The number of bijections fixing $1$ (i.e., $f(1) = 1$) is $3! = 6$. Thus the number with $f(1) \\neq 1$ is $24 - 6 = 18$.",
    difficulty: "Moderate",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-01-22",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\{1, 2, 3\\}$. The number of relations on $A$ that are reflexive and symmetric, but NOT transitive, is:",
    options: ["$1$", "$2$", "$3$", "$5$"],
    correctIndex: 2,
    explanation: "A reflexive and symmetric relation on $\\{1,2,3\\}$ is determined by choosing a subset of the $3$ unordered pairs $\\{1,2\\}, \\{2,3\\}, \\{1,3\\}$, giving $2^3 = 8$ relations. Choosing $0$, $1$, or all $3$ pairs gives transitive (equivalence) relations ($1 + 3 + 1 = 5$ of them). Choosing exactly $2$ pairs (e.g., $\\{1,2\\}$ and $\\{2,3\\}$ without $\\{1,3\\}$) violates transitivity, giving $\\binom{3}{2} = 3$ such relations.",
    difficulty: "Tricky",
    topic: "Types of Relations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-01-23",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: [a, \\infty) \\to [b, \\infty)$ be defined by $f(x) = x^2 - 6x + 11$. If $f$ is a bijection with the smallest possible value of $a$, then $a + b$ equals:",
    options: ["$3$", "$4$", "$6$", "$5$"],
    correctIndex: 3,
    explanation: "We write $f(x) = (x - 3)^2 + 2$. For $f$ to be one-one on $[a, \\infty)$, it must be monotonic there, so the smallest $a$ is the vertex $x = 3$. On $[3, \\infty)$, the range is $[f(3), \\infty) = [2, \\infty)$, so $b = 2$. Hence $a + b = 3 + 2 = 5$.",
    difficulty: "Tricky",
    topic: "One-One & Onto Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-01-24",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $f: \\mathbb{N} \\to \\mathbb{N}$ be defined by $f(n) = \\begin{cases} \\frac{n+1}{2}, & \\text{if } n \\text{ is odd} \\\\ \\frac{n}{2}, & \\text{if } n \\text{ is even} \\end{cases}$. Then $f$ is:",
    options: [
      "Onto but not one-one",
      "One-one and onto",
      "One-one but not onto",
      "Neither one-one nor onto"
    ],
    correctIndex: 0,
    explanation: "Note that $f(1) = \\frac{1+1}{2} = 1$ and $f(2) = \\frac{2}{2} = 1$, so $f$ is not one-one. For every $k \\in \\mathbb{N}$, $f(2k) = k$, so every element of the codomain has a pre-image, making $f$ onto.",
    difficulty: "Tricky",
    topic: "One-One & Onto Functions",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-01-25",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $A = \\{1, 2, 3, 4, 5\\}$ and $B = \\{1, 2, 3\\}$. The number of onto functions from $A$ to $B$ is:",
    options: ["$120$", "$150$", "$180$", "$243$"],
    correctIndex: 1,
    explanation: "By the Principle of Inclusion-Exclusion, the number of onto functions from a $5$-element set to a $3$-element set is $3^5 - \\binom{3}{1}2^5 + \\binom{3}{2}1^5 = 243 - 3(32) + 3(1) = 150$.",
    difficulty: "Tricky",
    topic: "Counting Functions",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-01-26",
    subject: "mathematics",
    chapterId: "math-1",
    question: "If a function $f: \\mathbb{R} \\to \\mathbb{R}$ satisfies $f(x) + 2f(1 - x) = x^2 + 1$ for all $x \\in \\mathbb{R}$, then $f(2)$ is equal to:",
    options: ["$\\frac{1}{3}$", "$\\frac{5}{3}$", "$-\\frac{1}{3}$", "$-\\frac{5}{3}$"],
    correctIndex: 2,
    explanation: "Putting $x = 2$ gives $f(2) + 2f(-1) = 5$, and putting $x = -1$ gives $f(-1) + 2f(2) = 2$. Substituting $f(-1) = 2 - 2f(2)$ into the first equation yields $f(2) + 2(2 - 2f(2)) = 5 \\implies -3f(2) = 1 \\implies f(2) = -\\frac{1}{3}$.",
    difficulty: "Tricky",
    topic: "Functional Equations",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-01-27",
    subject: "mathematics",
    chapterId: "math-1",
    question: "Let $R$ be the smallest equivalence relation on $A = \\{1, 2, 3, 4\\}$ containing $\\{(1, 2), (2, 3)\\}$. The total number of ordered pairs in $R$ is:",
    options: ["$8$", "$9$", "$16$", "$10$"],
    correctIndex: 3,
    explanation: "By transitivity $(1, 3) \\in R$, and by symmetry $(2,1), (3,2), (3,1) \\in R$. Including the $4$ reflexive pairs $(1,1), (2,2), (3,3), (4,4)$, the set $\\{1, 2, 3\\}$ forms an equivalence class ($3^2 = 9$ pairs) and $\\{4\\}$ forms its own class ($1$ pair). Total pairs $= 9 + 1 = 10$.",
    difficulty: "Tricky",
    topic: "Equivalence Relations",
    source: "Self-Made GUJCET 2027 Daily"
  },

  // ===============================================================
  // Chapter 2: Inverse Trigonometric Functions (math-2) — 27 Qs
  // ===============================================================
  {
    id: "D1-MATH-02-01",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The principal value of $\\cos^{-1}\\left(-\\frac{\\sqrt{3}}{2}\\right)$ is:",
    options: ["$-\\frac{\\pi}{6}$", "$\\frac{\\pi}{6}$", "$\\frac{5\\pi}{6}$", "$\\frac{2\\pi}{3}$"],
    correctIndex: 2,
    explanation: "Using $\\cos^{-1}(-x) = \\pi - \\cos^{-1}(x)$ for $x \\in [-1, 1]$, we have $\\cos^{-1}\\left(-\\frac{\\sqrt{3}}{2}\\right) = \\pi - \\cos^{-1}\\left(\\frac{\\sqrt{3}}{2}\\right) = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6} \\in [0, \\pi]$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-02-02",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The principal value branch (range) of $\\sec^{-1} x$ is:",
    options: [
      "$[0, \\pi]$",
      "$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] - \\{0\\}$",
      "$(0, \\pi)$",
      "$[0, \\pi] - \\left\\{\\frac{\\pi}{2}\\right\\}$"
    ],
    correctIndex: 3,
    explanation: "The principal value branch of $\\sec^{-1} x$ is $[0, \\pi] - \\left\\{\\frac{\\pi}{2}\\right\\}$ because $\\cos\\left(\\frac{\\pi}{2}\\right) = 0$ makes $\\sec\\left(\\frac{\\pi}{2}\\right)$ undefined.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-03",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The domain of the function $f(x) = \\sin^{-1}(2x - 1)$ is:",
    options: ["$[0, 1]$", "$[-1, 1]$", "$[-1, 0]$", "$[0, 2]$"],
    correctIndex: 0,
    explanation: "For $\\sin^{-1}(2x - 1)$ to be defined, $-1 \\le 2x - 1 \\le 1 \\implies 0 \\le 2x \\le 2 \\implies 0 \\le x \\le 1$. Thus the domain is $[0, 1]$.",
    difficulty: "Easy",
    topic: "Domain & Range",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-02-04",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\tan^{-1}(\\sqrt{3}) - \\cot^{-1}(-\\sqrt{3})$ is:",
    options: ["$\\pi$", "$-\\frac{\\pi}{2}$", "$0$", "$\\frac{\\pi}{2}$"],
    correctIndex: 1,
    explanation: "We have $\\tan^{-1}(\\sqrt{3}) = \\frac{\\pi}{3}$ and $\\cot^{-1}(-\\sqrt{3}) = \\pi - \\cot^{-1}(\\sqrt{3}) = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$. Therefore, $\\frac{\\pi}{3} - \\frac{5\\pi}{6} = -\\frac{\\pi}{2}$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-05",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\sin^{-1} x + \\sin^{-1} y = \\frac{2\\pi}{3}$, then $\\cos^{-1} x + \\cos^{-1} y$ is equal to:",
    options: ["$\\frac{2\\pi}{3}$", "$\\frac{\\pi}{6}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{2}$"],
    correctIndex: 2,
    explanation: "Using $\\sin^{-1} t = \\frac{\\pi}{2} - \\cos^{-1} t$, we get $\\left(\\frac{\\pi}{2} - \\cos^{-1} x\\right) + \\left(\\frac{\\pi}{2} - \\cos^{-1} y\\right) = \\frac{2\\pi}{3}$, so $\\cos^{-1} x + \\cos^{-1} y = \\pi - \\frac{2\\pi}{3} = \\frac{\\pi}{3}$.",
    difficulty: "Easy",
    topic: "Identities",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-02-06",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\sin\\left(\\frac{\\pi}{3} - \\sin^{-1}\\left(-\\frac{1}{2}\\right)\\right)$ is:",
    options: ["$\\frac{1}{2}$", "$\\frac{\\sqrt{3}}{2}$", "$-1$", "$1$"],
    correctIndex: 3,
    explanation: "Since $\\sin^{-1}\\left(-\\frac{1}{2}\\right) = -\\frac{\\pi}{6}$, we get $\\sin\\left(\\frac{\\pi}{3} - \\left(-\\frac{\\pi}{6}\\right)\\right) = \\sin\\left(\\frac{\\pi}{2}\\right) = 1$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-07",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\tan^{-1}\\left(\\frac{1}{2}\\right) + \\tan^{-1}\\left(\\frac{1}{3}\\right)$ is:",
    options: ["$\\frac{\\pi}{4}$", "$\\frac{\\pi}{6}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{2}$"],
    correctIndex: 0,
    explanation: "Since $\\frac{1}{2} \\cdot \\frac{1}{3} = \\frac{1}{6} < 1$, we apply $\\tan^{-1} x + \\tan^{-1} y = \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) = \\tan^{-1}\\left(\\frac{1/2 + 1/3}{1 - 1/6}\\right) = \\tan^{-1}(1) = \\frac{\\pi}{4}$.",
    difficulty: "Easy",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-02-08",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The principal value of $\\operatorname{cosec}^{-1}(-2)$ is:",
    options: ["$\\frac{5\\pi}{6}$", "$-\\frac{\\pi}{6}$", "$-\\frac{\\pi}{3}$", "$\\frac{7\\pi}{6}$"],
    correctIndex: 1,
    explanation: "Using $\\operatorname{cosec}^{-1}(-x) = -\\operatorname{cosec}^{-1}(x)$ for $|x| \\ge 1$, we obtain $\\operatorname{cosec}^{-1}(-2) = -\\operatorname{cosec}^{-1}(2) = -\\frac{\\pi}{6} \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] - \\{0\\}$.",
    difficulty: "Easy",
    topic: "Principal Value Branch",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-09",
    subject: "mathematics",
    chapterId: "math-2",
    question: "For $x \\in [-1, 1]$, the expression $\\cos(2\\sin^{-1} x)$ is equal to:",
    options: ["$2x^2 - 1$", "$1 - x^2$", "$1 - 2x^2$", "$2x\\sqrt{1 - x^2}$"],
    correctIndex: 2,
    explanation: "Let $\\theta = \\sin^{-1} x$, so $\\sin\\theta = x$. Then $\\cos(2\\sin^{-1} x) = \\cos(2\\theta) = 1 - 2\\sin^2\\theta = 1 - 2x^2$.",
    difficulty: "Easy",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-10",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\sin^{-1}\\left(\\sin \\frac{3\\pi}{5}\\right)$ is:",
    options: ["$\\frac{3\\pi}{5}$", "$-\\frac{2\\pi}{5}$", "$\\frac{\\pi}{5}$", "$\\frac{2\\pi}{5}$"],
    correctIndex: 3,
    explanation: "Since $\\frac{3\\pi}{5} \\notin \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, we use $\\sin\\left(\\frac{3\\pi}{5}\\right) = \\sin\\left(\\pi - \\frac{3\\pi}{5}\\right) = \\sin\\left(\\frac{2\\pi}{5}\\right)$. Since $\\frac{2\\pi}{5} \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$, the result is $\\frac{2\\pi}{5}$.",
    difficulty: "Moderate",
    topic: "Principal Value Branch",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-02-11",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\cos^{-1}\\left(\\cos \\frac{7\\pi}{6}\\right)$ is:",
    options: ["$\\frac{5\\pi}{6}$", "$\\frac{7\\pi}{6}$", "$-\\frac{\\pi}{6}$", "$\\frac{\\pi}{6}$"],
    correctIndex: 0,
    explanation: "Since $\\frac{7\\pi}{6} \\notin [0, \\pi]$, we rewrite $\\cos\\left(\\frac{7\\pi}{6}\\right) = \\cos\\left(2\\pi - \\frac{7\\pi}{6}\\right) = \\cos\\left(\\frac{5\\pi}{6}\\right)$. Because $\\frac{5\\pi}{6} \\in [0, \\pi]$, the value is $\\frac{5\\pi}{6}$.",
    difficulty: "Moderate",
    topic: "Principal Value Branch",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-12",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\tan^{-1}\\left(\\frac{x - 1}{x - 2}\\right) + \\tan^{-1}\\left(\\frac{x + 1}{x + 2}\\right) = \\frac{\\pi}{4}$, then $x$ is equal to:",
    options: ["$\\pm \\frac{1}{2}$", "$\\pm \\frac{1}{\\sqrt{2}}$", "$\\pm \\sqrt{2}$", "$\\pm 1$"],
    correctIndex: 1,
    explanation: "Applying the tangent addition formula gives $\\frac{\\frac{x-1}{x-2} + \\frac{x+1}{x+2}}{1 - \\frac{x^2-1}{x^2-4}} = \\tan\\frac{\\pi}{4} = 1$, which simplifies to $\\frac{2x^2 - 4}{-3} = 1 \\implies 2x^2 = 1 \\implies x = \\pm \\frac{1}{\\sqrt{2}}$ (both satisfy $xy = \\frac{1}{7} < 1$).",
    difficulty: "Moderate",
    topic: "Inverse Trig Equations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-02-13",
    subject: "mathematics",
    chapterId: "math-2",
    question: "For $-\\frac{\\pi}{4} < x < \\frac{3\\pi}{4}$, the simplest form of $\\tan^{-1}\\left(\\frac{\\cos x - \\sin x}{\\cos x + \\sin x}\\right)$ is:",
    options: ["$\\frac{\\pi}{4} + x$", "$x - \\frac{\\pi}{4}$", "$\\frac{\\pi}{4} - x$", "$\\frac{\\pi}{2} - x$"],
    correctIndex: 2,
    explanation: "Using $\\frac{\\cos x - \\sin x}{\\cos x + \\sin x} = \\tan\\left(\\frac{\\pi}{4} - x\\right)$ and noting that $-\\frac{\\pi}{4} < x < \\frac{3\\pi}{4} \\implies -\\frac{\\pi}{2} < \\frac{\\pi}{4} - x < \\frac{\\pi}{2}$, we obtain $\\tan^{-1}\\left(\\tan\\left(\\frac{\\pi}{4} - x\\right)\\right) = \\frac{\\pi}{4} - x$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-14",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\tan\\left(2\\tan^{-1}\\left(\\frac{1}{5}\\right) - \\frac{\\pi}{4}\\right)$ is:",
    options: ["$\\frac{7}{17}$", "$-\\frac{17}{7}$", "$\\frac{5}{12}$", "$-\\frac{7}{17}$"],
    correctIndex: 3,
    explanation: "Let $\\alpha = \\tan^{-1}\\left(\\frac{1}{5}\\right)$. Then $\\tan(2\\alpha) = \\frac{2(1/5)}{1 - (1/5)^2} = \\frac{2/5}{24/25} = \\frac{5}{12}$. Hence $\\tan\\left(2\\alpha - \\frac{\\pi}{4}\\right) = \\frac{\\frac{5}{12} - 1}{1 + \\frac{5}{12}} = -\\frac{7}{17}$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-02-15",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\sin\\left(\\sin^{-1}\\frac{1}{5} + \\cos^{-1} x\\right) = 1$, then $x$ equals:",
    options: ["$\\frac{1}{5}$", "$1$", "$0$", "$\\frac{4}{5}$"],
    correctIndex: 0,
    explanation: "Since $\\sin\\theta = 1$ with $\\theta = \\sin^{-1}\\frac{1}{5} + \\cos^{-1} x \\in \\left(0, \\frac{3\\pi}{2}\\right)$, we must have $\\sin^{-1}\\frac{1}{5} + \\cos^{-1} x = \\frac{\\pi}{2}$. Because $\\sin^{-1}\\frac{1}{5} + \\cos^{-1}\\frac{1}{5} = \\frac{\\pi}{2}$, it follows that $x = \\frac{1}{5}$.",
    difficulty: "Moderate",
    topic: "Inverse Trig Equations",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-16",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\sec^2(\\tan^{-1} 2) + \\operatorname{cosec}^2(\\cot^{-1} 3)$ is:",
    options: ["$5$", "$15$", "$13$", "$10$"],
    correctIndex: 1,
    explanation: "Using $\\sec^2\\theta = 1 + \\tan^2\\theta$ and $\\operatorname{cosec}^2\\phi = 1 + \\cot^2\\phi$, we get $(1 + 2^2) + (1 + 3^2) = 5 + 10 = 15$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-02-17",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The domain of the function $f(x) = \\cos^{-1}(x^2 - 4)$ is:",
    options: [
      "$[\\sqrt{3}, \\sqrt{5}]$",
      "$[-\\sqrt{5}, \\sqrt{5}]$",
      "$[-\\sqrt{5}, -\\sqrt{3}] \\cup [\\sqrt{3}, \\sqrt{5}]$",
      "$[-5, -3] \\cup [3, 5]$"
    ],
    correctIndex: 2,
    explanation: "For $\\cos^{-1}(x^2 - 4)$ to be real, $-1 \\le x^2 - 4 \\le 1 \\implies 3 \\le x^2 \\le 5 \\implies \\sqrt{3} \\le |x| \\le \\sqrt{5}$. Thus $x \\in [-\\sqrt{5}, -\\sqrt{3}] \\cup [\\sqrt{3}, \\sqrt{5}]$.",
    difficulty: "Moderate",
    topic: "Domain & Range",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-18",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\cot\\left(\\frac{\\pi}{4} - 2\\cot^{-1} 3\\right)$ is:",
    options: ["$\\frac{1}{7}$", "$-7$", "$3$", "$7$"],
    correctIndex: 3,
    explanation: "Let $\\alpha = \\cot^{-1} 3 = \\tan^{-1}\\frac{1}{3}$. Then $\\tan(2\\alpha) = \\frac{2(1/3)}{1 - 1/9} = \\frac{3}{4}$. Therefore $\\tan\\left(\\frac{\\pi}{4} - 2\\alpha\\right) = \\frac{1 - 3/4}{1 + 3/4} = \\frac{1}{7}$, so $\\cot\\left(\\frac{\\pi}{4} - 2\\alpha\\right) = 7$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-02-19",
    subject: "mathematics",
    chapterId: "math-2",
    question: "For $x > 0$, the expression $\\tan^{-1}\\left(\\frac{\\sqrt{1 + x^2} - 1}{x}\\right)$ simplifies to:",
    options: [
      "$\\frac{1}{2}\\tan^{-1} x$",
      "$\\tan^{-1} x$",
      "$2\\tan^{-1} x$",
      "$\\frac{\\pi}{4} - \\frac{1}{2}\\tan^{-1} x$"
    ],
    correctIndex: 0,
    explanation: "Substituting $x = \\tan\\theta$ with $\\theta \\in \\left(0, \\frac{\\pi}{2}\\right)$ gives $\\frac{\\sec\\theta - 1}{\\tan\\theta} = \\frac{1 - \\cos\\theta}{\\sin\\theta} = \\tan\\frac{\\theta}{2}$. Since $\\frac{\\theta}{2} \\in \\left(0, \\frac{\\pi}{4}\\right)$, the expression equals $\\frac{\\theta}{2} = \\frac{1}{2}\\tan^{-1} x$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-20",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\sin\\left(\\cot^{-1}\\left(\\cos(\\tan^{-1} 1)\\right)\\right)$ is:",
    options: [
      "$\\sqrt{\\frac{1}{3}}$",
      "$\\sqrt{\\frac{2}{3}}$",
      "$\\frac{1}{\\sqrt{2}}$",
      "$\\frac{\\sqrt{3}}{2}$"
    ],
    correctIndex: 1,
    explanation: "Since $\\tan^{-1} 1 = \\frac{\\pi}{4}$, we get $\\cos\\left(\\frac{\\pi}{4}\\right) = \\frac{1}{\\sqrt{2}}$. If $\\theta = \\cot^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right) \\in \\left(0, \\frac{\\pi}{2}\\right)$, then $\\cot\\theta = \\frac{1}{\\sqrt{2}}$, so $\\sin\\theta = \\frac{1}{\\sqrt{1 + \\cot^2\\theta}} = \\frac{1}{\\sqrt{1 + 1/2}} = \\sqrt{\\frac{2}{3}}$.",
    difficulty: "Moderate",
    topic: "Simplification Formulas",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-21",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\cos^{-1} x + \\cos^{-1} y + \\cos^{-1} z = 3\\pi$, then $xy + yz + zx$ equals:",
    options: ["$-3$", "$0$", "$3$", "$1$"],
    correctIndex: 2,
    explanation: "Since the maximum value of $\\cos^{-1} t$ is $\\pi$, their sum equals $3\\pi$ if and only if $\\cos^{-1} x = \\cos^{-1} y = \\cos^{-1} z = \\pi$, i.e., $x = y = z = -1$. Therefore $xy + yz + zx = 1 + 1 + 1 = 3$.",
    difficulty: "Moderate",
    topic: "Domain & Range",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-22",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\tan^{-1}(2) + \\tan^{-1}(3)$ is:",
    options: ["$-\\frac{\\pi}{4}$", "$\\frac{\\pi}{4}$", "$\\frac{5\\pi}{4}$", "$\\frac{3\\pi}{4}$"],
    correctIndex: 3,
    explanation: "Here $x = 2 > 0$, $y = 3 > 0$, and $xy = 6 > 1$. Using $\\tan^{-1} x + \\tan^{-1} y = \\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)$, we get $\\pi + \\tan^{-1}\\left(\\frac{5}{-5}\\right) = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$.",
    difficulty: "Tricky",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-02-23",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The exact value of $\\tan^{-1}(\\tan 5)$ (where $5$ is in radians) is:",
    options: ["$5 - 2\\pi$", "$5$", "$5 - \\pi$", "$2\\pi - 5$"],
    correctIndex: 0,
    explanation: "Since $\\frac{3\\pi}{2} \\approx 4.712 < 5 < 2\\pi \\approx 6.283$, we have $5 - 2\\pi \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$ and $\\tan(5) = \\tan(5 - 2\\pi)$. Thus $\\tan^{-1}(\\tan 5) = 5 - 2\\pi$.",
    difficulty: "Tricky",
    topic: "Principal Value Branch",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-24",
    subject: "mathematics",
    chapterId: "math-2",
    question: "If $\\sin^{-1} x - \\cos^{-1} x = \\frac{\\pi}{6}$, then $x$ is equal to:",
    options: ["$\\frac{1}{2}$", "$\\frac{\\sqrt{3}}{2}$", "$-\\frac{1}{2}$", "$\\frac{1}{\\sqrt{2}}$"],
    correctIndex: 1,
    explanation: "Adding $\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2}$ and $\\sin^{-1} x - \\cos^{-1} x = \\frac{\\pi}{6}$ gives $2\\sin^{-1} x = \\frac{2\\pi}{3} \\implies \\sin^{-1} x = \\frac{\\pi}{3} \\implies x = \\frac{\\sqrt{3}}{2}$.",
    difficulty: "Tricky",
    topic: "Inverse Trig Equations",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-02-25",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The number of real solutions of the equation $\\tan^{-1}\\sqrt{x(x+1)} + \\sin^{-1}\\sqrt{x^2 + x + 1} = \\frac{\\pi}{2}$ is:",
    options: ["$0$", "$1$", "$2$", "Infinitely many"],
    correctIndex: 2,
    explanation: "For $\\sin^{-1}\\sqrt{x^2+x+1}$ to be real, $x^2 + x + 1 \\le 1 \\implies x(x+1) \\le 0$. For $\\sqrt{x(x+1)}$ to be real, $x(x+1) \\ge 0$. Combining both forces $x(x+1) = 0$, so $x = 0$ or $x = -1$. Both yield $\\tan^{-1}(0) + \\sin^{-1}(1) = \\frac{\\pi}{2}$, giving $2$ solutions.",
    difficulty: "Tricky",
    topic: "Inverse Trig Equations",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-26",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The range of the function $f(x) = \\sin^{-1} x + \\cos^{-1} x + \\tan^{-1} x$ for $x \\in [-1, 1]$ is:",
    options: [
      "$[0, \\pi]$",
      "$\\left[-\\frac{\\pi}{4}, \\frac{\\pi}{4}\\right]$",
      "$\\left[\\frac{\\pi}{2}, \\pi\\right]$",
      "$\\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right]$"
    ],
    correctIndex: 3,
    explanation: "For all $x \\in [-1, 1]$, $\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2}$, so $f(x) = \\frac{\\pi}{2} + \\tan^{-1} x$. As $x$ varies over $[-1, 1]$, $\\tan^{-1} x \\in \\left[-\\frac{\\pi}{4}, \\frac{\\pi}{4}\\right]$, giving $f(x) \\in \\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right]$.",
    difficulty: "Tricky",
    topic: "Domain & Range",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-02-27",
    subject: "mathematics",
    chapterId: "math-2",
    question: "The value of $\\cos\\left(\\sin^{-1}\\frac{3}{5} + \\cot^{-1}\\frac{3}{2}\\right)$ is:",
    options: [
      "$\\frac{6}{5\\sqrt{13}}$",
      "$\\frac{18}{5\\sqrt{13}}$",
      "$\\frac{17}{5\\sqrt{13}}$",
      "$\\frac{12}{5\\sqrt{13}}$"
    ],
    correctIndex: 0,
    explanation: "Let $\\alpha = \\sin^{-1}\\frac{3}{5}$ (so $\\cos\\alpha = \\frac{4}{5}$) and $\\beta = \\cot^{-1}\\frac{3}{2}$ (so $\\cos\\beta = \\frac{3}{\\sqrt{13}}$ and $\\sin\\beta = \\frac{2}{\\sqrt{13}}$). Then $\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = \\frac{4}{5}\\cdot\\frac{3}{\\sqrt{13}} - \\frac{3}{5}\\cdot\\frac{2}{\\sqrt{13}} = \\frac{6}{5\\sqrt{13}}$.",
    difficulty: "Tricky",
    topic: "Simplification Formulas",
    source: "GUJCET PYQ Pattern"
  },

  // ==========================================
  // Chapter 3: Matrices (math-3) — 27 Qs
  // ==========================================
  {
    id: "D1-MATH-03-01",
    subject: "mathematics",
    chapterId: "math-3",
    question: "The number of all possible matrices of order $3 \\times 3$ with each entry $0$ or $1$ is:",
    options: ["$27$", "$18$", "$512$", "$81$"],
    correctIndex: 2,
    explanation: "A $3 \\times 3$ matrix has $9$ entries, and each entry can be chosen in $2$ ways ($0$ or $1$). Thus the total number of matrices is $2^9 = 512$.",
    difficulty: "Easy",
    topic: "Order & Construction of Matrices",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-02",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If a matrix has $18$ elements, what is the number of all possible orders it can have?",
    options: ["$4$", "$5$", "$8$", "$6$"],
    correctIndex: 3,
    explanation: "The possible orders correspond to ordered factor pairs $(m, n)$ with $mn = 18$: $1 \\times 18$, $18 \\times 1$, $2 \\times 9$, $9 \\times 2$, $3 \\times 6$, and $6 \\times 3$. Thus there are $6$ possible orders.",
    difficulty: "Easy",
    topic: "Order & Construction of Matrices",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-03",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$, $B$, and $C$ are matrices of orders $3 \\times 4$, $4 \\times 2$, and $2 \\times 5$ respectively, then the order of $(AB)C$ is:",
    options: ["$3 \\times 5$", "$5 \\times 3$", "$4 \\times 5$", "$3 \\times 2$"],
    correctIndex: 0,
    explanation: "The product $AB$ has order $3 \\times 2$. Multiplying a $3 \\times 2$ matrix by a $2 \\times 5$ matrix $C$ yields a matrix of order $3 \\times 5$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-04",
    subject: "mathematics",
    chapterId: "math-3",
    question: "The matrix $A = \\begin{bmatrix} 0 & 2 & -3 \\\\ -2 & 0 & 4 \\\\ 3 & -4 & 0 \\end{bmatrix}$ is a:",
    options: ["Symmetric matrix", "Skew-symmetric matrix", "Diagonal matrix", "Scalar matrix"],
    correctIndex: 1,
    explanation: "Taking the transpose gives $A^T = \\begin{bmatrix} 0 & -2 & 3 \\\\ 2 & 0 & -4 \\\\ -3 & 4 & 0 \\end{bmatrix} = -A$, so $A$ is a skew-symmetric matrix.",
    difficulty: "Easy",
    topic: "Symmetric & Skew-Symmetric",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-05",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $\\begin{bmatrix} 2x+y & 4x \\\\ 5x-7 & 4x \\end{bmatrix} = \\begin{bmatrix} 7 & 7y-13 \\\\ y & x+6 \\end{bmatrix}$, then $x + y$ equals:",
    options: ["$4$", "$6$", "$5$", "$9$"],
    correctIndex: 2,
    explanation: "Equating corresponding entries gives $4x = x + 6 \\implies x = 2$, and $y = 5x - 7 = 10 - 7 = 3$ (which also satisfies $2x+y = 7$ and $4x = 7y-13$). Hence $x + y = 2 + 3 = 5$.",
    difficulty: "Easy",
    topic: "Equality of Matrices",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-06",
    subject: "mathematics",
    chapterId: "math-3",
    question: "For any square matrix $A$, the matrix $A - A^T$ is always:",
    options: ["Symmetric", "Identity", "Zero matrix", "Skew-symmetric"],
    correctIndex: 3,
    explanation: "Taking the transpose, $(A - A^T)^T = A^T - (A^T)^T = A^T - A = -(A - A^T)$. Hence $A - A^T$ is always skew-symmetric.",
    difficulty: "Easy",
    topic: "Symmetric & Skew-Symmetric",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-07",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{bmatrix}$ and $A + A^T = I_2$, then the value of $\\alpha \\in \\left[0, \\frac{\\pi}{2}\\right]$ is:",
    options: ["$\\frac{\\pi}{3}$", "$\\frac{\\pi}{6}$", "$\\frac{\\pi}{4}$", "$0$"],
    correctIndex: 0,
    explanation: "Adding $A + A^T = \\begin{bmatrix} 2\\cos\\alpha & 0 \\\\ 0 & 2\\cos\\alpha \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ gives $2\\cos\\alpha = 1 \\implies \\cos\\alpha = \\frac{1}{2} \\implies \\alpha = \\frac{\\pi}{3}$.",
    difficulty: "Easy",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-08",
    subject: "mathematics",
    chapterId: "math-3",
    question: "For a $2 \\times 2$ matrix $A = [a_{ij}]$ whose elements are given by $a_{ij} = \\frac{(i + 2j)^2}{2}$, the value of $a_{21}$ is:",
    options: ["$\\frac{9}{2}$", "$8$", "$\\frac{25}{2}$", "$4$"],
    correctIndex: 1,
    explanation: "Putting $i = 2$ and $j = 1$ gives $a_{21} = \\frac{(2 + 2(1))^2}{2} = \\frac{16}{2} = 8$.",
    difficulty: "Easy",
    topic: "Order & Construction of Matrices",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-09",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ and $B$ are invertible matrices of the same order, then $(AB)^{-1}$ is equal to:",
    options: ["$A^{-1} B^{-1}$", "$AB$", "$B^{-1} A^{-1}$", "$(BA)^{-1}$"],
    correctIndex: 2,
    explanation: "By the reversal law for matrix inverses, $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = I$, so $(AB)^{-1} = B^{-1}A^{-1}$.",
    difficulty: "Easy",
    topic: "Invertible Matrices",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-10",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ and $B$ are symmetric matrices of the same order, then $AB - BA$ is a:",
    options: ["Symmetric matrix", "Zero matrix", "Identity matrix", "Skew-symmetric matrix"],
    correctIndex: 3,
    explanation: "Since $A^T = A$ and $B^T = B$, we have $(AB - BA)^T = B^T A^T - A^T B^T = BA - AB = -(AB - BA)$. Hence $AB - BA$ is skew-symmetric.",
    difficulty: "Moderate",
    topic: "Symmetric & Skew-Symmetric",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-11",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 2 & 3 \\\\ 1 & -2 \\end{bmatrix}$ satisfies $A^2 - kI = O$, then $k$ equals:",
    options: ["$7$", "$1$", "$-7$", "$5$"],
    correctIndex: 0,
    explanation: "Computing $A^2 = \\begin{bmatrix} 2 & 3 \\\\ 1 & -2 \\end{bmatrix}\\begin{bmatrix} 2 & 3 \\\\ 1 & -2 \\end{bmatrix} = \\begin{bmatrix} 7 & 0 \\\\ 0 & 7 \\end{bmatrix} = 7I$, we find $k = 7$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-12",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ satisfies $A^2 - 5A - 2I = O$, then $A^{-1}$ is equal to:",
    options: [
      "$\\frac{1}{2}(5I - A)$",
      "$\\frac{1}{2}(A - 5I)$",
      "$A - 5I$",
      "$2(A - 5I)$"
    ],
    correctIndex: 1,
    explanation: "Multiplying $A^2 - 5A - 2I = O$ by $A^{-1}$ gives $A - 5I - 2A^{-1} = O \\implies 2A^{-1} = A - 5I \\implies A^{-1} = \\frac{1}{2}(A - 5I)$.",
    difficulty: "Moderate",
    topic: "Invertible Matrices",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-13",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 1 & 1 \\\\ 1 & 1 \\end{bmatrix}$, then $A^{10}$ is equal to:",
    options: ["$10A$", "$1024A$", "$512A$", "$256A$"],
    correctIndex: 2,
    explanation: "Notice $A^2 = \\begin{bmatrix} 2 & 2 \\\\ 2 & 2 \\end{bmatrix} = 2A$, $A^3 = 4A$, and in general $A^n = 2^{n-1}A$. Therefore $A^{10} = 2^9 A = 512A$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-14",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $P = \\begin{bmatrix} 0 & 4 & -2 \\\\ x & 0 & -5 \\\\ 2 & y & 0 \\end{bmatrix}$ is a skew-symmetric matrix, then $x + y$ equals:",
    options: ["$-9$", "$-1$", "$9$", "$1$"],
    correctIndex: 3,
    explanation: "For a skew-symmetric matrix, $p_{ij} = -p_{ji}$. Thus $x = -4$ and $y = -(-5) = 5$, giving $x + y = -4 + 5 = 1$.",
    difficulty: "Moderate",
    topic: "Symmetric & Skew-Symmetric",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-15",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $\\begin{bmatrix} 1 & x & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 3 & 2 \\\\ 2 & 5 & 1 \\\\ 15 & 3 & 2 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 2 \\\\ x \\end{bmatrix} = O$, then the values of $x$ are:",
    options: ["$-2, -14$", "$2, 14$", "$-2, 14$", "$2, -14$"],
    correctIndex: 0,
    explanation: "Multiplying the first two matrices gives $[2x + 16, \\; 5x + 6, \\; x + 4]$. Multiplying by $\\begin{bmatrix} 1 \\\\ 2 \\\\ x \\end{bmatrix}$ yields $(2x + 16) + 2(5x + 6) + x(x + 4) = 0 \\implies x^2 + 16x + 28 = 0 \\implies (x + 2)(x + 14) = 0$, so $x = -2, -14$.",
    difficulty: "Moderate",
    topic: "Matrix Multiplication",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-16",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If a square matrix $A$ is both symmetric and skew-symmetric, then $A$ is necessarily:",
    options: [
      "An identity matrix",
      "A zero matrix",
      "A scalar matrix",
      "A diagonal matrix with non-zero entries"
    ],
    correctIndex: 1,
    explanation: "Since $A^T = A$ and $A^T = -A$, we have $A = -A \\implies 2A = O \\implies A = O$, the zero matrix.",
    difficulty: "Moderate",
    topic: "Symmetric & Skew-Symmetric",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-17",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ is a $3 \\times 3$ skew-symmetric matrix and $B$ is a $3 \\times 2$ matrix, then $B^T A B$ is:",
    options: [
      "A $2 \\times 2$ symmetric matrix",
      "A $3 \\times 3$ skew-symmetric matrix",
      "A $2 \\times 2$ skew-symmetric matrix",
      "A $2 \\times 2$ identity matrix"
    ],
    correctIndex: 2,
    explanation: "The product $B^T A B$ has order $(2 \\times 3)(3 \\times 3)(3 \\times 2) = 2 \\times 2$. Taking its transpose gives $(B^T A B)^T = B^T A^T B = B^T (-A) B = -(B^T A B)$, so it is a $2 \\times 2$ skew-symmetric matrix.",
    difficulty: "Moderate",
    topic: "Symmetric & Skew-Symmetric",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-18",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 1 & 2 \\\\ -1 & 3 \\end{bmatrix}$ and $B = \\begin{bmatrix} 4 & 0 \\\\ 1 & 5 \\end{bmatrix}$, then $(AB)^T$ is equal to:",
    options: [
      "$\\begin{bmatrix} 6 & 10 \\\\ -1 & 15 \\end{bmatrix}$",
      "$\\begin{bmatrix} 4 & 2 \\\\ -3 & 15 \\end{bmatrix}$",
      "$\\begin{bmatrix} -1 & 6 \\\\ 15 & 10 \\end{bmatrix}$",
      "$\\begin{bmatrix} 6 & -1 \\\\ 10 & 15 \\end{bmatrix}$"
    ],
    correctIndex: 3,
    explanation: "First, $AB = \\begin{bmatrix} 4+2 & 0+10 \\\\ -4+3 & 0+15 \\end{bmatrix} = \\begin{bmatrix} 6 & 10 \\\\ -1 & 15 \\end{bmatrix}$. Taking the transpose gives $(AB)^T = \\begin{bmatrix} 6 & -1 \\\\ 10 & 15 \\end{bmatrix}$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-19",
    subject: "mathematics",
    chapterId: "math-3",
    question: "When $A = \\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix}$ is expressed as $A = P + Q$ where $P$ is symmetric and $Q$ is skew-symmetric, the matrix $Q$ is:",
    options: [
      "$\\begin{bmatrix} 0 & 3/2 \\\\ -3/2 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 0 & -3/2 \\\\ 3/2 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 3 & 5/2 \\\\ 5/2 & 2 \\end{bmatrix}$",
      "$\\begin{bmatrix} 0 & 3 \\\\ -3 & 0 \\end{bmatrix}$"
    ],
    correctIndex: 0,
    explanation: "The unique skew-symmetric part is $Q = \\frac{1}{2}(A - A^T) = \\frac{1}{2}\\left(\\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix} - \\begin{bmatrix} 3 & 1 \\\\ 4 & 2 \\end{bmatrix}\\right) = \\begin{bmatrix} 0 & 3/2 \\\\ -3/2 & 0 \\end{bmatrix}$.",
    difficulty: "Moderate",
    topic: "Symmetric & Skew-Symmetric",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-20",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $X + Y = \\begin{bmatrix} 7 & 0 \\\\ 2 & 5 \\end{bmatrix}$ and $X - Y = \\begin{bmatrix} 3 & 0 \\\\ 0 & 3 \\end{bmatrix}$, then $X$ equals:",
    options: [
      "$\\begin{bmatrix} 2 & 0 \\\\ 1 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} 5 & 0 \\\\ 1 & 4 \\end{bmatrix}$",
      "$\\begin{bmatrix} 4 & 0 \\\\ 2 & 2 \\end{bmatrix}$",
      "$\\begin{bmatrix} 5 & 0 \\\\ 2 & 4 \\end{bmatrix}$"
    ],
    correctIndex: 1,
    explanation: "Adding the two equations gives $2X = \\begin{bmatrix} 10 & 0 \\\\ 2 & 8 \\end{bmatrix}$, so $X = \\begin{bmatrix} 5 & 0 \\\\ 1 & 4 \\end{bmatrix}$.",
    difficulty: "Moderate",
    topic: "Matrix Algebra & Transpose",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-21",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$, then $A^{2027}$ is equal to:",
    options: [
      "$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} 0 & -1 \\\\ -1 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 2027 & 0 \\\\ 0 & 2027 \\end{bmatrix}$"
    ],
    correctIndex: 2,
    explanation: "We have $A^2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I$. Thus $A^{2027} = (A^2)^{1013}A = I^{1013}A = A = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$.",
    difficulty: "Moderate",
    topic: "Matrix Multiplication",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-22",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} \\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{bmatrix}$, then for any $n \\in \\mathbb{N}$, $A^n$ is equal to:",
    options: [
      "$\\begin{bmatrix} \\cos^n\\theta & \\sin^n\\theta \\\\ -\\sin^n\\theta & \\cos^n\\theta \\end{bmatrix}$",
      "$\\begin{bmatrix} \\cos n\\theta & -\\sin n\\theta \\\\ \\sin n\\theta & \\cos n\\theta \\end{bmatrix}$",
      "$\\begin{bmatrix} n\\cos\\theta & n\\sin\\theta \\\\ -n\\sin\\theta & n\\cos\\theta \\end{bmatrix}$",
      "$\\begin{bmatrix} \\cos n\\theta & \\sin n\\theta \\\\ -\\sin n\\theta & \\cos n\\theta \\end{bmatrix}$"
    ],
    correctIndex: 3,
    explanation: "Computing $A^2 = \\begin{bmatrix} \\cos^2\\theta - \\sin^2\\theta & 2\\sin\\theta\\cos\\theta \\\\ -2\\sin\\theta\\cos\\theta & \\cos^2\\theta - \\sin^2\\theta \\end{bmatrix} = \\begin{bmatrix} \\cos 2\\theta & \\sin 2\\theta \\\\ -\\sin 2\\theta & \\cos 2\\theta \\end{bmatrix}$, and by induction $A^n = \\begin{bmatrix} \\cos n\\theta & \\sin n\\theta \\\\ -\\sin n\\theta & \\cos n\\theta \\end{bmatrix}$.",
    difficulty: "Tricky",
    topic: "Matrix Multiplication",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-23",
    subject: "mathematics",
    chapterId: "math-3",
    question: "How many $3 \\times 3$ symmetric matrices can be formed using entries from the set $\\{0, 1\\}$?",
    options: ["$64$", "$8$", "$512$", "$128$"],
    correctIndex: 0,
    explanation: "In a $3 \\times 3$ symmetric matrix, the $3$ diagonal entries and $3$ entries above the main diagonal can be chosen independently (since $a_{ji} = a_{ij}$). With $6$ independent positions and $2$ choices each, there are $2^6 = 64$ symmetric matrices.",
    difficulty: "Tricky",
    topic: "Symmetric & Skew-Symmetric",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-24",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}$, then for any positive integer $n$, $A^n$ equals:",
    options: [
      "$\\begin{bmatrix} 1 & 2^n \\\\ 0 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} 1 & 2n \\\\ 0 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} n & 2n \\\\ 0 & n \\end{bmatrix}$",
      "$\\begin{bmatrix} 1 & n^2 \\\\ 0 & 1 \\end{bmatrix}$"
    ],
    correctIndex: 1,
    explanation: "Here $A = I + 2N$ where $N = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ satisfies $N^2 = O$. By the binomial theorem, $A^n = I + 2nN = \\begin{bmatrix} 1 & 2n \\\\ 0 & 1 \\end{bmatrix}$.",
    difficulty: "Tricky",
    topic: "Matrix Multiplication",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-03-25",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A$ and $B$ are two square matrices of the same order such that $AB = A$ and $BA = B$, then $A^2 + B^2$ is equal to:",
    options: ["$2AB$", "$I$", "$A + B$", "$O$"],
    correctIndex: 2,
    explanation: "We have $A^2 = A \\cdot A = (AB)A = A(BA) = AB = A$, and similarly $B^2 = B \\cdot B = (BA)B = B(AB) = BA = B$. Hence $A^2 + B^2 = A + B$.",
    difficulty: "Tricky",
    topic: "Matrix Algebra & Transpose",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-26",
    subject: "mathematics",
    chapterId: "math-3",
    question: "For the matrix $A = \\begin{bmatrix} 0 & 0 & -1 \\\\ 0 & -1 & 0 \\\\ -1 & 0 & 0 \\end{bmatrix}$, which of the following statements is true?",
    options: [
      "$A^{-1}$ does not exist",
      "$A = -I_3$",
      "$A$ is a skew-symmetric matrix",
      "$A^2 = I_3$"
    ],
    correctIndex: 3,
    explanation: "Multiplying $A$ by itself gives $A^2 = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} = I_3$. Consequently $A^{-1} = A$ exists, $A \\neq -I_3$, and $A^T = A$ (symmetric).",
    difficulty: "Tricky",
    topic: "Invertible Matrices",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-03-27",
    subject: "mathematics",
    chapterId: "math-3",
    question: "If $A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ a & b & -1 \\end{bmatrix}$, then $A^2$ is equal to:",
    options: ["$I_3$", "$A$", "$-A$", "$O$"],
    correctIndex: 0,
    explanation: "Direct multiplication gives $A^2 = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ a-a & b-b & (-1)^2 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} = I_3$.",
    difficulty: "Tricky",
    topic: "Matrix Multiplication",
    source: "Self-Made GUJCET 2027 Daily"
  },

  // ==============================================
  // Chapter 4: Determinants (math-4) — 27 Qs
  // ==============================================
  {
    id: "D1-MATH-04-01",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $\\begin{vmatrix} x & 2 \\\\ 18 & x \\end{vmatrix} = \\begin{vmatrix} 6 & 2 \\\\ 18 & 6 \\end{vmatrix}$, then $x$ is equal to:",
    options: ["$6$", "$\\pm 6$", "$-6$", "$0$"],
    correctIndex: 1,
    explanation: "Expanding both determinants gives $x^2 - 36 = 36 - 36 = 0 \\implies x^2 = 36 \\implies x = \\pm 6$.",
    difficulty: "Easy",
    topic: "Determinant Evaluation",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-04-02",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a square matrix of order $3$ such that $|A| = 5$, then $|3A|$ is equal to:",
    options: ["$15$", "$45$", "$135$", "$125$"],
    correctIndex: 2,
    explanation: "For a square matrix $A$ of order $n$, $|kA| = k^n |A|$. Here $n = 3$ and $k = 3$, so $|3A| = 3^3 |A| = 27 \\times 5 = 135$.",
    difficulty: "Easy",
    topic: "Determinant Properties",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-03",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The area of the triangle with vertices $(-2, -3)$, $(3, 2)$, and $(-1, -8)$ is:",
    options: ["$30$ sq. units", "$10$ sq. units", "$20$ sq. units", "$15$ sq. units"],
    correctIndex: 3,
    explanation: "Area $= \\frac{1}{2}\\left|\\begin{vmatrix} -2 & -3 & 1 \\\\ 3 & 2 & 1 \\\\ -1 & -8 & 1 \\end{vmatrix}\\right| = \\frac{1}{2}|-2(2 + 8) + 3(3 + 1) + 1(-24 + 2)| = \\frac{1}{2}|-20 + 12 - 22| = 15$ sq. units.",
    difficulty: "Easy",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-04-04",
    subject: "mathematics",
    chapterId: "math-4",
    question: "For what values of $x$ is the matrix $A = \\begin{bmatrix} 5 - x & 2 \\\\ 3 & 4 - x \\end{bmatrix}$ singular?",
    options: ["$2, 7$", "$-2, -7$", "$3, 4$", "$1, 6$"],
    correctIndex: 0,
    explanation: "A matrix is singular when $|A| = 0$: $(5 - x)(4 - x) - 6 = 0 \\implies x^2 - 9x + 14 = 0 \\implies (x - 2)(x - 7) = 0$, so $x = 2, 7$.",
    difficulty: "Easy",
    topic: "Singular Matrices",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-05",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is an invertible matrix of order $2$, then $\\det(A^{-1})$ is equal to:",
    options: ["$\\det(A)$", "$\\frac{1}{\\det(A)}$", "$1$", "$0$"],
    correctIndex: 1,
    explanation: "Since $A A^{-1} = I$, taking determinants gives $\\det(A)\\det(A^{-1}) = \\det(I) = 1$, so $\\det(A^{-1}) = \\frac{1}{\\det(A)}$.",
    difficulty: "Easy",
    topic: "Adjoint & Inverse Properties",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-04-06",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a square matrix of order $3$ and $|A| = 4$, then $|\\operatorname{adj} A|$ is equal to:",
    options: ["$4$", "$12$", "$16$", "$64$"],
    correctIndex: 2,
    explanation: "Using $|\\operatorname{adj} A| = |A|^{n - 1}$ for order $n = 3$, we get $|\\operatorname{adj} A| = 4^{3 - 1} = 4^2 = 16$.",
    difficulty: "Easy",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-07",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $\\Delta = \\begin{vmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\end{vmatrix}$ and $A_{ij}$ is the cofactor of $a_{ij}$, then $a_{11}A_{31} + a_{12}A_{32} + a_{13}A_{33}$ equals:",
    options: ["$\\Delta$", "$-\\Delta$", "$3\\Delta$", "$0$"],
    correctIndex: 3,
    explanation: "The sum of products of elements of any row (here row $1$) with the cofactors of the corresponding elements of any other row (here row $3$) is always $0$.",
    difficulty: "Easy",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-04-08",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The value of the determinant $\\begin{vmatrix} \\cos 15^\\circ & \\sin 15^\\circ \\\\ \\sin 75^\\circ & \\cos 75^\\circ \\end{vmatrix}$ is:",
    options: ["$0$", "$1$", "$-1$", "$\\frac{1}{2}$"],
    correctIndex: 0,
    explanation: "Expanding gives $\\cos 15^\\circ \\cos 75^\\circ - \\sin 15^\\circ \\sin 75^\\circ = \\cos(15^\\circ + 75^\\circ) = \\cos 90^\\circ = 0$.",
    difficulty: "Easy",
    topic: "Determinant Evaluation",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-09",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The adjoint of the matrix $A = \\begin{bmatrix} 2 & 3 \\\\ 1 & 4 \\end{bmatrix}$ is:",
    options: [
      "$\\begin{bmatrix} 4 & 3 \\\\ 1 & 2 \\end{bmatrix}$",
      "$\\begin{bmatrix} 4 & -3 \\\\ -1 & 2 \\end{bmatrix}$",
      "$\\begin{bmatrix} 2 & -3 \\\\ -1 & 4 \\end{bmatrix}$",
      "$\\begin{bmatrix} -4 & 3 \\\\ 1 & -2 \\end{bmatrix}$"
    ],
    correctIndex: 1,
    explanation: "For a $2 \\times 2$ matrix $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$, the adjoint is obtained by interchanging $a$ and $d$ and changing the signs of $b$ and $c$, giving $\\begin{bmatrix} 4 & -3 \\\\ -1 & 2 \\end{bmatrix}$.",
    difficulty: "Easy",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-10",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If the points $(2, -3)$, $(\\lambda, -1)$, and $(0, 4)$ are collinear, then the value of $\\lambda$ is:",
    options: ["$\\frac{7}{10}$", "$-\\frac{10}{7}$", "$\\frac{10}{7}$", "$\\frac{5}{7}$"],
    correctIndex: 2,
    explanation: "For collinearity, $\\begin{vmatrix} 2 & -3 & 1 \\\\ \\lambda & -1 & 1 \\\\ 0 & 4 & 1 \\end{vmatrix} = 0 \\implies 2(-1 - 4) + 3(\\lambda - 0) + 1(4\\lambda - 0) = 0 \\implies -10 + 7\\lambda = 0 \\implies \\lambda = \\frac{10}{7}$.",
    difficulty: "Moderate",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-04-11",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a non-singular square matrix of order $3$ such that $|A| = 3$, then $|A \\cdot (\\operatorname{adj} A)|$ is equal to:",
    options: ["$3$", "$9$", "$81$", "$27$"],
    correctIndex: 3,
    explanation: "Since $A(\\operatorname{adj} A) = |A| I_3 = 3I_3$, we have $|A(\\operatorname{adj} A)| = |3I_3| = 3^3 = 27$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-12",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A = \\begin{bmatrix} 1 & \\tan\\theta \\\\ -\\tan\\theta & 1 \\end{bmatrix}$, then $\\det(A^T A^{-1})$ is equal to:",
    options: ["$1$", "$\\sec^2\\theta$", "$\\cos 2\\theta$", "$\\sec^4\\theta$"],
    correctIndex: 0,
    explanation: "Since $|A| = 1 + \\tan^2\\theta = \\sec^2\\theta \\neq 0$, $A$ is invertible and $\\det(A^T A^{-1}) = \\det(A^T)\\det(A^{-1}) = \\det(A) \\cdot \\frac{1}{\\det(A)} = 1$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-04-13",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a square matrix of order $3$ such that $|\\operatorname{adj} A| = 64$, then $|A^{-1}|$ can be:",
    options: ["$\\pm 8$", "$\\pm \\frac{1}{8}$", "$\\pm \\frac{1}{64}$", "$\\pm 4$"],
    correctIndex: 1,
    explanation: "Since $|\\operatorname{adj} A| = |A|^{3-1} = |A|^2 = 64$, we get $|A| = \\pm 8$. Therefore $|A^{-1}| = \\frac{1}{|A|} = \\pm \\frac{1}{8}$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-14",
    subject: "mathematics",
    chapterId: "math-4",
    question: "In the determinant $\\Delta = \\begin{vmatrix} 2 & -3 & 5 \\\\ 6 & 0 & 4 \\\\ 1 & 5 & -7 \\end{vmatrix}$, the minor $M_{23}$ and cofactor $A_{23}$ of the element $a_{23}$ are respectively:",
    options: ["$-13, 13$", "$7, -7$", "$13, -13$", "$13, 13$"],
    correctIndex: 2,
    explanation: "Deleting row $2$ and column $3$ gives $M_{23} = \\begin{vmatrix} 2 & -3 \\\\ 1 & 5 \\end{vmatrix} = 10 - (-3) = 13$. Then $A_{23} = (-1)^{2+3} M_{23} = -13$.",
    difficulty: "Moderate",
    topic: "Area of Triangle & Minors",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-04-15",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If the area of the triangle with vertices $(-3, 0)$, $(3, 0)$, and $(0, k)$ is $9$ sq. units, then the values of $k$ are:",
    options: ["$3$", "$-3$", "$\\pm 6$", "$\\pm 3$"],
    correctIndex: 3,
    explanation: "Using the determinant formula, $\\frac{1}{2}\\left|\\begin{vmatrix} -3 & 0 & 1 \\\\ 3 & 0 & 1 \\\\ 0 & k & 1 \\end{vmatrix}\\right| = 9 \\implies \\frac{1}{2}|-k(-3 - 3)| = 9 \\implies 3|k| = 9 \\implies k = \\pm 3$.",
    difficulty: "Moderate",
    topic: "Area of Triangle & Minors",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-16",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a skew-symmetric matrix of order $3$, then $\\det(A)$ is always:",
    options: ["$0$", "$1$", "$-1$", "Cannot be determined"],
    correctIndex: 0,
    explanation: "For a skew-symmetric matrix of odd order $3$, $A^T = -A \\implies |A| = |A^T| = |-A| = (-1)^3 |A| = -|A| \\implies 2|A| = 0 \\implies |A| = 0$.",
    difficulty: "Moderate",
    topic: "Determinant Properties",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-04-17",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The system of linear equations $2x + 3y = 5$ and $4x + ky = 10$ has infinitely many solutions if $k$ equals:",
    options: ["$3$", "$6$", "$-6$", "$12$"],
    correctIndex: 1,
    explanation: "Here $|A| = 2k - 12 = 0 \\implies k = 6$. For $k = 6$, $(\\operatorname{adj} A)B = \\begin{bmatrix} 6 & -3 \\\\ -4 & 2 \\end{bmatrix}\\begin{bmatrix} 5 \\\\ 10 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix}$, and the two equations represent the same line, giving infinitely many solutions.",
    difficulty: "Moderate",
    topic: "System of Linear Equations",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-18",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ and $B = \\begin{bmatrix} 5 & 1 \\\\ 2 & 3 \\end{bmatrix}$, then $\\det(\\operatorname{adj}(AB))$ equals:",
    options: ["$26$", "$676$", "$-26$", "$-676$"],
    correctIndex: 2,
    explanation: "We have $|A| = 4 - 6 = -2$ and $|B| = 15 - 2 = 13$, so $|AB| = |A||B| = -26$. Since $AB$ is of order $2$, $|\\operatorname{adj}(AB)| = |AB|^{2-1} = -26$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-04-19",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a $3 \\times 3$ matrix with $|A| = 2$, then $|(2A)^{-1}|$ equals:",
    options: ["$\\frac{1}{4}$", "$\\frac{1}{8}$", "$16$", "$\\frac{1}{16}$"],
    correctIndex: 3,
    explanation: "Using $|(2A)^{-1}| = \\frac{1}{|2A|} = \\frac{1}{2^3 |A|}$, we obtain $\\frac{1}{8 \\times 2} = \\frac{1}{16}$.",
    difficulty: "Moderate",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-20",
    subject: "mathematics",
    chapterId: "math-4",
    question: "Let $f(x) = \\begin{vmatrix} 0 & x - a & x - b \\\\ x + a & 0 & x - c \\\\ x + b & x + c & 0 \\end{vmatrix}$. Then $f(0)$ is equal to:",
    options: ["$0$", "$a + b + c$", "$abc$", "$a^2 + b^2 + c^2$"],
    correctIndex: 0,
    explanation: "At $x = 0$, $f(0) = \\begin{vmatrix} 0 & -a & -b \\\\ a & 0 & -c \\\\ b & c & 0 \\end{vmatrix}$, which is the determinant of a $3 \\times 3$ skew-symmetric matrix. Every skew-symmetric matrix of odd order has determinant $0$.",
    difficulty: "Moderate",
    topic: "Determinant Evaluation",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-21",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $\\begin{vmatrix} 2x & 5 \\\\ 8 & x \\end{vmatrix} = \\begin{vmatrix} 6 & -2 \\\\ 7 & 3 \\end{vmatrix}$, then $x$ is equal to:",
    options: ["$\\pm 3$", "$\\pm 6$", "$\\pm 4$", "$6$"],
    correctIndex: 1,
    explanation: "Expanding both sides yields $2x^2 - 40 = 18 - (-14) = 32 \\implies 2x^2 = 72 \\implies x^2 = 36 \\implies x = \\pm 6$.",
    difficulty: "Moderate",
    topic: "Determinant Evaluation",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-22",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a non-singular square matrix of order $3$ and $|A| = 2$, then $|\\operatorname{adj}(\\operatorname{adj} A)|$ equals:",
    options: ["$4$", "$8$", "$16$", "$64$"],
    correctIndex: 2,
    explanation: "For a non-singular matrix $A$ of order $n$, $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{(n-1)^2}$. Here $n = 3$ and $|A| = 2$, so $|\\operatorname{adj}(\\operatorname{adj} A)| = 2^{(3-1)^2} = 2^4 = 16$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-04-23",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a square matrix of order $3$ with $|A| = 5$, then $\\operatorname{adj}(2A)$ is equal to:",
    options: [
      "$2\\,\\operatorname{adj} A$",
      "$8\\,\\operatorname{adj} A$",
      "$16\\,\\operatorname{adj} A$",
      "$4\\,\\operatorname{adj} A$"
    ],
    correctIndex: 3,
    explanation: "In general, $\\operatorname{adj}(kA) = k^{n-1}\\,\\operatorname{adj} A$ for a square matrix of order $n$ (since $(kA)(k^{n-1}\\operatorname{adj} A) = k^n |A| I = |kA|I$). For $n = 3$ and $k = 2$, $\\operatorname{adj}(2A) = 2^{3-1}\\,\\operatorname{adj} A = 4\\,\\operatorname{adj} A$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-24",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 4 & 5 \\\\ 0 & 0 & 6 \\end{bmatrix}$, then the $(1, 3)$-th entry of $A^{-1}$ is:",
    options: ["$-\\frac{1}{12}$", "$\\frac{1}{12}$", "$-\\frac{5}{24}$", "$0$"],
    correctIndex: 0,
    explanation: "Since $A$ is upper triangular, $|A| = 1 \\times 4 \\times 6 = 24$. The $(1, 3)$-th entry of $A^{-1}$ is $\\frac{A_{31}}{|A|}$, where $A_{31} = (-1)^{3+1}\\begin{vmatrix} 2 & 3 \\\\ 4 & 5 \\end{vmatrix} = 10 - 12 = -2$. Hence $(A^{-1})_{13} = \\frac{-2}{24} = -\\frac{1}{12}$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "GUJCET PYQ Pattern"
  },
  {
    id: "D1-MATH-04-25",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The system of equations $x + y + z = 6$, $x + 2y + 3z = 10$, and $x + 2y + \\lambda z = \\mu$ has NO solution if:",
    options: [
      "$\\lambda = 3, \\mu = 10$",
      "$\\lambda = 3, \\mu \\neq 10$",
      "$\\lambda \\neq 3, \\mu = 10$",
      "$\\lambda \\neq 3, \\mu \\neq 10$"
    ],
    correctIndex: 1,
    explanation: "The coefficient determinant is $\\Delta = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 2 & \\lambda \\end{vmatrix} = 1(2\\lambda - 6) - 1(\\lambda - 3) + 1(2 - 2) = \\lambda - 3$. For no solution, $\\Delta = 0 \\implies \\lambda = 3$. Then the second and third equations are $x + 2y + 3z = 10$ and $x + 2y + 3z = \\mu$, which are inconsistent iff $\\mu \\neq 10$.",
    difficulty: "Tricky",
    topic: "System of Linear Equations",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-26",
    subject: "mathematics",
    chapterId: "math-4",
    question: "If $A$ is a $3 \\times 3$ matrix such that $|A| = 2$, then $|A^{-1} \\cdot \\operatorname{adj}(A^T)|$ equals:",
    options: ["$1$", "$4$", "$2$", "$\\frac{1}{2}$"],
    correctIndex: 2,
    explanation: "We have $|A^{-1} \\cdot \\operatorname{adj}(A^T)| = |A^{-1}| \\cdot |\\operatorname{adj}(A^T)| = \\frac{1}{|A|} \\cdot |A^T|^{3-1} = \\frac{1}{|A|} \\cdot |A|^2 = |A| = 2$.",
    difficulty: "Tricky",
    topic: "Adjoint & Inverse Properties",
    source: "Self-Made GUJCET 2027 Daily"
  },
  {
    id: "D1-MATH-04-27",
    subject: "mathematics",
    chapterId: "math-4",
    question: "The maximum value of $\\Delta(\\theta) = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 1 + \\sin\\theta & 1 \\\\ 1 & 1 & 1 + \\cos\\theta \\end{vmatrix}$ for $\\theta \\in \\mathbb{R}$ is:",
    options: ["$1$", "$\\frac{\\sqrt{2}}{2}$", "$2$", "$\\frac{1}{2}$"],
    correctIndex: 3,
    explanation: "Expanding along the first row: $\\Delta(\\theta) = 1((1+\\sin\\theta)(1+\\cos\\theta) - 1) - 1((1+\\cos\\theta) - 1) + 1(1 - (1+\\sin\\theta)) = \\sin\\theta\\cos\\theta = \\frac{1}{2}\\sin 2\\theta$. Since the maximum value of $\\sin 2\\theta$ is $1$, the maximum value of $\\Delta(\\theta)$ is $\\frac{1}{2}$.",
    difficulty: "Tricky",
    topic: "Determinant Evaluation",
    source: "GUJCET PYQ Pattern"
  }
];
