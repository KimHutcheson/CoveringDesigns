// Original editorial articles, batch 3. Targeted against the 3,545-entry baseline.
(()=>{
'use strict';
const records=[
  {
    "title": "Clique number",
    "intro": "The clique number is an invariant of a finite undirected simple graph. It measures the largest set of vertices in which every pair is joined by an edge. Unlike degree, which measures the neighbors of one vertex, clique number requires those neighbors to be mutually adjacent.",
    "sections": [
      {
        "heading": "Definition",
        "text": "Let G have vertex set V and edge set E. A clique is a subset S of V such that every two distinct members of S are adjacent. The clique number is the maximum cardinality of such a subset; for the empty graph with no vertices it is zero.",
        "formulas": [
          [
            "\\omega(G)=\\max\\{|S|:S\\subseteq V,\\ \\forall u\\ne v\\in S,\\ \\{u,v\\}\\in E\\}",
            "<mrow><mi>ω</mi><mo>(</mo><mi>G</mi><mo>)</mo><mo>=</mo><mtext>max</mtext><mo>{</mo><mo>|</mo><mi>S</mi><mo>|</mo><mo>:</mo><mi>S</mi><mo>⊆</mo><mi>V</mi><mo>,</mo><mo>∀</mo><mi>u</mi><mo>≠</mo><mi>v</mi><mo>∈</mo><mi>S</mi><mo>,</mo><mo>{</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo>}</mo><mo>∈</mo><mi>E</mi><mo>}</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: relation to coloring",
        "text": "The clique number is at most the chromatic number. Indeed, in any proper vertex coloring, the vertices of a clique must all receive different colors. Conversely, a graph whose largest clique has only two vertices can require more than two colors: the cycle on five vertices is triangle free but has odd length. The clique number also equals the independence number of the graph complement.",
        "formulas": [
          [
            "\\omega(G)=\\alpha(\\overline G)\\leq\\chi(G)",
            "<mrow><mi>ω</mi><mo>(</mo><mi>G</mi><mo>)</mo><mo>=</mo><mi>α</mi><mo>(</mo><mover><mi>G</mi><mo>¯</mo></mover><mo>)</mo><mo>≤</mo><mi>χ</mi><mo>(</mo><mi>G</mi><mo>)</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "Consider a graph on five vertices with edges forming a triangle on the first three vertices and one additional edge joining the third to the fourth. The fifth vertex is isolated. The triangle proves a lower bound of three. A clique of four vertices would require six edges and cannot contain an isolated vertex or the fourth vertex, which has degree one. Therefore the clique number is exactly three.",
        "formulas": []
      },
      {
        "heading": "Algorithms and applications",
        "text": "A maximal clique is one that cannot be enlarged by adding a vertex; it need not achieve the maximum size. Exact maximum clique search uses methods such as branch and bound, often with coloring based upper bounds. Clique decisions are NP complete in general. In a graph of compatible objects, a maximum clique represents the largest mutually compatible selection, so the invariant occurs in scheduling, coding and combinatorial design.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Clique (graph theory)",
        "url": "https://en.wikipedia.org/wiki/Clique_(graph_theory)",
        "source": "Wikipedia"
      },
      {
        "name": "Chromatic number",
        "url": "https://en.wikipedia.org/wiki/Chromatic_number",
        "source": "Wikipedia"
      },
      {
        "name": "Independent set (graph theory)",
        "url": "https://en.wikipedia.org/wiki/Independent_set_(graph_theory)",
        "source": "Wikipedia"
      },
      {
        "name": "Maximum clique problem",
        "url": "https://en.wikipedia.org/wiki/Clique_problem",
        "source": "Wikipedia"
      },
      {
        "name": "Graph theory",
        "url": "https://en.wikipedia.org/wiki/Graph_theory",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--research-focus--clique-number",
        "name": "Clique number",
        "file": "clique-number.html"
      }
    ]
  },
  {
    "title": "Permutation group",
    "intro": "A permutation group is a group whose elements are bijections of a set to itself, with composition as the operation. It represents symmetry by recording how transformations rearrange a collection of objects, rather than how those transformations are described.",
    "sections": [
      {
        "heading": "Definition",
        "text": "For a set X, its symmetric group consists of all bijections from X to X. A permutation group on X is a subgroup of that symmetric group. Composition is taken from right to left: first apply the second map, then the first map. The identity fixes every object, and every permutation has a bijective inverse.",
        "formulas": [
          [
            "G\\leq \\operatorname{Sym}(X),\\qquad (\\sigma\\circ\\tau)(x)=\\sigma(\\tau(x))",
            "<mrow><mi>G</mi><mo>≤</mo><mi>Sym</mi><mo>(</mo><mi>X</mi><mo>)</mo><mo>,</mo><mo>(</mo><mi>σ</mi><mo>∘</mo><mi>τ</mi><mo>)</mo><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>σ</mi><mo>(</mo><mi>τ</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>)</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: Cayley's representation",
        "text": "Every abstract group is isomorphic to a permutation group. For an element g of a group H, define the left translation that sends each element h to their product. Its inverse is left translation by the inverse of g. Composition respects multiplication, and two translations that agree at the identity have the same defining element. Thus the representation is an injective homomorphism.",
        "formulas": [
          [
            "L_g(h)=gh,\\qquad L_g\\circ L_k=L_{gk}",
            "<mrow><msub><mi>L</mi><mi>g</mi></msub><mo>(</mo><mi>h</mi><mo>)</mo><mo>=</mo><mi>g</mi><mi>h</mi><mo>,</mo><msub><mi>L</mi><mi>g</mi></msub><mo>∘</mo><msub><mi>L</mi><mi>k</mi></msub><mo>=</mo><msub><mi>L</mi><mrow><mi>g</mi><mi>k</mi></mrow></msub></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "The rotations of an equilateral triangle are the identity, the rotation that sends vertex one to two to three to one, and its inverse. Composition corresponds to adding rotation counts modulo three. Adding all reflections gives six symmetries, isomorphic to the symmetric group on three letters.",
        "formulas": []
      },
      {
        "heading": "Orbits, stabilizers and applications",
        "text": "An action of a permutation group partitions its underlying set into orbits of mutually reachable elements. For a finite group, the orbit of an object has size equal to the group order divided by the size of the subgroup fixing that object. This orbit stabilizer theorem supports the enumeration of designs up to symmetry, molecular configurations, graph automorphisms and equivalent search states.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Permutation group",
        "url": "https://en.wikipedia.org/wiki/Permutation_group",
        "source": "Wikipedia"
      },
      {
        "name": "Symmetric group",
        "url": "https://en.wikipedia.org/wiki/Symmetric_group",
        "source": "Wikipedia"
      },
      {
        "name": "Cayley's theorem",
        "url": "https://en.wikipedia.org/wiki/Cayley's_theorem",
        "source": "Wikipedia"
      },
      {
        "name": "Group action",
        "url": "https://en.wikipedia.org/wiki/Group_action",
        "source": "Wikipedia"
      },
      {
        "name": "Orbit–stabilizer theorem",
        "url": "https://en.wikipedia.org/wiki/Orbit-stabilizer_theorem",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--enumerative-combinatorics--permutation--permutation-group",
        "name": "Permutation group",
        "file": "permutation-group.html"
      },
      {
        "id": "mathematics--algebra--finite-group-theory--permutation-group",
        "name": "Permutation group",
        "file": "permutation-group--finite-group-theory.html"
      }
    ]
  },
  {
    "title": "Permutation pattern",
    "intro": "A permutation pattern records relative order, not actual numerical values. A longer permutation contains a pattern when a subsequence of its entries has exactly the same comparisons as the entries of that pattern. This concept separates structural order from the labels being arranged.",
    "sections": [
      {
        "heading": "Definition",
        "text": "Let a permutation of length n be written as an ordered list of its values. It contains a permutation pattern of length k if there are increasing indices whose selected values have the relative order specified by the pattern. If no such choice exists, the longer permutation avoids the pattern.",
        "formulas": [
          [
            "\\pi_{i_a}<\\pi_{i_b}\\ \\Longleftrightarrow\\ \\tau_a<\\tau_b,\\qquad 1\\leq i_1<\\cdots<i_k\\leq n",
            "<mrow><msub><mi>π</mi><msub><mi>i</mi><mi>a</mi></msub></msub><mo>&lt;</mo><msub><mi>π</mi><msub><mi>i</mi><mi>b</mi></msub></msub><mo>⇔</mo><msub><mi>τ</mi><mi>a</mi></msub><mo>&lt;</mo><msub><mi>τ</mi><mi>b</mi></msub><mo>,</mo><mn>1</mn><mo>≤</mo><msub><mi>i</mi><mn>1</mn></msub><mo>&lt;</mo><mo>⋯</mo><mo>&lt;</mo><msub><mi>i</mi><mi>k</mi></msub><mo>≤</mo><mi>n</mi></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: the Catalan family",
        "text": "The number of permutations of length n avoiding the classical pattern 132 is the nth Catalan number. To see the recurrence, split an avoiding permutation immediately before and after its maximum. Every value on its left must exceed every value on its right: otherwise a left value, the maximum and a right value form 132. Each side must separately avoid 132, and these constraints also suffice. Summing over the possible left lengths gives the Catalan recurrence.",
        "formulas": [
          [
            "C_0=1,\\qquad C_n=\\sum_{j=0}^{n-1}C_jC_{n-1-j}=\\frac{1}{n+1}\\binom{2n}{n}",
            "<mrow><msub><mi>C</mi><mn>0</mn></msub><mo>=</mo><mn>1</mn><mo>,</mo><msub><mi>C</mi><mi>n</mi></msub><mo>=</mo><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></munderover><msub><mi>C</mi><mi>j</mi></msub><msub><mi>C</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn><mo>−</mo><mi>j</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></mfrac><mrow><mo>(</mo><mfrac linethickness=\"0\"><mrow><mn>2</mn><mi>n</mi></mrow><mi>n</mi></mfrac><mo>)</mo></mrow></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "In the permutation 4, 1, 3, 2, the subsequence 1, 3, 2 realizes the pattern 132. The subsequence 4, 3, 2 realizes 321. Merely finding the actual numbers 1, 3 and 2 is not required: any triple with the same rank order realizes the first pattern.",
        "formulas": []
      },
      {
        "heading": "Applications and limitations",
        "text": "Pattern avoidance defines permutation classes that are closed under taking smaller patterns. These classes connect enumeration with sorting algorithms, lattice paths and generating functions. Classical patterns allow nonconsecutive selected positions; consecutive patterns impose adjacency of positions and generally lead to different counts.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Permutation pattern",
        "url": "https://en.wikipedia.org/wiki/Permutation_pattern",
        "source": "Wikipedia"
      },
      {
        "name": "Catalan number",
        "url": "https://en.wikipedia.org/wiki/Catalan_number",
        "source": "Wikipedia"
      },
      {
        "name": "Permutation class",
        "url": "https://en.wikipedia.org/wiki/Permutation_class",
        "source": "Wikipedia"
      },
      {
        "name": "Generating function",
        "url": "https://en.wikipedia.org/wiki/Generating_function",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--enumerative-combinatorics--permutation--permutation-pattern",
        "name": "Permutation pattern",
        "file": "permutation-pattern.html"
      }
    ]
  },
  {
    "title": "Derangement",
    "intro": "A derangement is a permutation in which no element remains in its original position. It is the precise model for assigning distinct objects to distinct positions while prohibiting every originally corresponding pair.",
    "sections": [
      {
        "heading": "Definition and enumeration",
        "text": "A permutation is a derangement when it has no fixed point. Apply inclusion exclusion to the forbidden events that a particular element stays fixed. For any specified set of j fixed positions, the other positions admit (n minus j) factorial permutations. Summing the alternating contributions gives the exact count.",
        "formulas": [
          [
            "!n=\\sum_{j=0}^{n}(-1)^j\\binom nj(n-j)!=n!\\sum_{j=0}^{n}\\frac{(-1)^j}{j!}",
            "<mrow><mo>!</mo><mi>n</mi><mo>=</mo><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow><mi>n</mi></munderover><msup><mrow><mo>(</mo><mo>−</mo><mn>1</mn><mo>)</mo></mrow><mi>j</mi></msup><mrow><mo>(</mo><mfrac linethickness=\"0\"><mi>n</mi><mi>j</mi></mfrac><mo>)</mo></mrow><mo>(</mo><mi>n</mi><mo>−</mo><mi>j</mi><mo>)</mo><mo>!</mo><mo>=</mo><mi>n</mi><mo>!</mo><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow><mi>n</mi></munderover><mfrac><msup><mrow><mo>(</mo><mo>−</mo><mn>1</mn><mo>)</mo></mrow><mi>j</mi></msup><mrow><mi>j</mi><mo>!</mo></mrow></mfrac></mrow>"
          ]
        ]
      },
      {
        "heading": "Recurrence and limiting probability",
        "text": "Set the derangement count of the empty set to one, since the empty permutation has no fixed points. For n at least two, choose the image of element one. If that image maps back to one, remove the resulting two cycle; otherwise remove one from its longer cycle, leaving a derangement on n minus one elements. These mutually exclusive cases yield the recurrence. For a uniform random permutation the derangement probability tends to the reciprocal of Euler's number, by the exponential series.",
        "formulas": [
          [
            "D_n=(n-1)(D_{n-1}+D_{n-2}),\\qquad \\lim_{n\\to\\infty}\\frac{D_n}{n!}=e^{-1}",
            "<mrow><msub><mi>D</mi><mi>n</mi></msub><mo>=</mo><mo>(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo>)</mo><mo>(</mo><msub><mi>D</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>+</mo><msub><mi>D</mi><mrow><mi>n</mi><mo>−</mo><mn>2</mn></mrow></msub><mo>)</mo><mo>,</mo><munder><mi>lim</mi><mrow><mi>n</mi><mo>→</mo><mo>∞</mo></mrow></munder><mfrac><msub><mi>D</mi><mi>n</mi></msub><mrow><mi>n</mi><mo>!</mo></mrow></mfrac><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "Four objects have twenty four permutations. The recurrence gives nine derangements, so the probability that every object moves is nine twenty fourths, or three eighths. The result is not obtained by multiplying four independent probabilities, since fixed point events under a permutation are dependent.",
        "formulas": []
      },
      {
        "heading": "Applications",
        "text": "Derangements occur in restricted matching and allocation problems, including assignments in which no person receives their own object. General forbidden positions need a permanent or rook polynomial calculation; the derangement formula applies only to this specific diagonal prohibition.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Derangement",
        "url": "https://en.wikipedia.org/wiki/Derangement",
        "source": "Wikipedia"
      },
      {
        "name": "Inclusion–exclusion principle",
        "url": "https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle",
        "source": "Wikipedia"
      },
      {
        "name": "Permutation",
        "url": "https://en.wikipedia.org/wiki/Permutation",
        "source": "Wikipedia"
      },
      {
        "name": "Fixed point (mathematics)",
        "url": "https://en.wikipedia.org/wiki/Fixed_point_(mathematics)",
        "source": "Wikipedia"
      },
      {
        "name": "Rook polynomial",
        "url": "https://en.wikipedia.org/wiki/Rook_polynomial",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--enumerative-combinatorics--permutation--derangement",
        "name": "Derangement",
        "file": "derangement.html"
      }
    ]
  },
  {
    "title": "Inversion (discrete mathematics)",
    "intro": "An inversion is a pair of positions in a sequence whose entries occur in the opposite order to ascending order. In a permutation, the inversion number measures disorder and gives an exact measure of the number of adjacent swaps needed to sort the sequence.",
    "sections": [
      {
        "heading": "Definition",
        "text": "For a permutation of n distinct ordered values, an inversion consists of two increasing indices whose associated values are decreasing. Count all such pairs. The count is zero for an increasing permutation and largest for the reverse permutation.",
        "formulas": [
          [
            "\\operatorname{inv}(\\pi)=|\\{(i,j):1\\leq i<j\\leq n,\\ \\pi_i>\\pi_j\\}|",
            "<mrow><mi>inv</mi><mo>(</mo><mi>π</mi><mo>)</mo><mo>=</mo><mo>|</mo><mo>{</mo><mo>(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo>)</mo><mo>:</mo><mn>1</mn><mo>≤</mo><mi>i</mi><mo>&lt;</mo><mi>j</mi><mo>≤</mo><mi>n</mi><mo>,</mo><msub><mi>π</mi><mi>i</mi></msub><mo>&gt;</mo><msub><mi>π</mi><mi>j</mi></msub><mo>}</mo><mo>|</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Lemma: adjacent transpositions",
        "text": "Swapping two adjacent distinct values changes the inversion number by exactly one. Comparisons with every other value contribute the same total before and after the swap, and only the comparison between the two swapped values changes. Consequently the minimum number of adjacent transpositions required to sort a permutation is its inversion number. The lower bound follows from the lemma, and repeatedly swapping an adjacent descent realizes it.",
        "formulas": [
          [
            "0\\leq\\operatorname{inv}(\\pi)\\leq\\binom n2,\\qquad \\operatorname{sgn}(\\pi)=(-1)^{\\operatorname{inv}(\\pi)}",
            "<mrow><mn>0</mn><mo>≤</mo><mi>inv</mi><mo>(</mo><mi>π</mi><mo>)</mo><mo>≤</mo><mrow><mo>(</mo><mfrac linethickness=\"0\"><mi>n</mi><mn>2</mn></mfrac><mo>)</mo></mrow><mo>,</mo><mi>sgn</mi><mo>(</mo><mi>π</mi><mo>)</mo><mo>=</mo><msup><mrow><mo>(</mo><mo>−</mo><mn>1</mn><mo>)</mo></mrow><mrow><mi>inv</mi><mo>(</mo><mi>π</mi><mo>)</mo></mrow></msup></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "The permutation written 3, 1, 4, 2 has three inversions: the pair containing 3 and 1, the pair containing 3 and 2, and the pair containing 4 and 2. Sorting by adjacent swaps takes precisely three operations, and its sign is negative.",
        "formulas": []
      },
      {
        "heading": "Computation and applications",
        "text": "Direct pair enumeration uses quadratic time. A merge sort variant counts the inversions crossing the two halves while merging, reducing the time to order n log n. Inversion counts also define a distance between rankings: Kendall distance counts discordant pairs after converting the rankings to a common order.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Inversion (discrete mathematics)",
        "url": "https://en.wikipedia.org/wiki/Inversion_(discrete_mathematics)",
        "source": "Wikipedia"
      },
      {
        "name": "Parity of a permutation",
        "url": "https://en.wikipedia.org/wiki/Parity_of_a_permutation",
        "source": "Wikipedia"
      },
      {
        "name": "Kendall tau distance",
        "url": "https://en.wikipedia.org/wiki/Kendall_tau_distance",
        "source": "Wikipedia"
      },
      {
        "name": "Merge sort",
        "url": "https://en.wikipedia.org/wiki/Merge_sort",
        "source": "Wikipedia"
      },
      {
        "name": "Permutation",
        "url": "https://en.wikipedia.org/wiki/Permutation",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--enumerative-combinatorics--permutation--inversion-discrete-mathematics",
        "name": "Inversion (discrete mathematics)",
        "file": "inversion-discrete-mathematics.html"
      }
    ]
  },
  {
    "title": "Cycle notation",
    "intro": "Cycle notation describes a permutation through the trajectories of its elements under repeated application. It makes structural facts such as the order, fixed points and parity of a finite permutation immediately accessible.",
    "sections": [
      {
        "heading": "Definition",
        "text": "A cycle lists distinct elements in the order that the permutation sends each one to the next; the last is sent back to the first. Elements absent from all displayed cycles are fixed. Disjoint cycles act on disjoint sets and commute, whereas overlapping cycles need not commute.",
        "formulas": [
          [
            "(a_1\\ a_2\\ \\cdots\\ a_k):\\quad a_i\\mapsto a_{i+1},\\quad a_k\\mapsto a_1",
            "<mrow><mo>(</mo><msub><mi>a</mi><mn>1</mn></msub><msub><mi>a</mi><mn>2</mn></msub><mo>⋯</mo><msub><mi>a</mi><mi>k</mi></msub><mo>)</mo><mo>:</mo><msub><mi>a</mi><mi>i</mi></msub><mo>↦</mo><msub><mi>a</mi><mrow><mi>i</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>,</mo><msub><mi>a</mi><mi>k</mi></msub><mo>↦</mo><msub><mi>a</mi><mn>1</mn></msub></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: disjoint cycle decomposition",
        "text": "Every permutation of a finite set decomposes uniquely into disjoint cycles, apart from the order of cycles and the choice of starting point within each cycle. Repeated iteration from an element eventually returns to the same element by finiteness and injectivity. Its orbit is a cycle; removing that orbit and repeating partitions the set. The order of the permutation is the least common multiple of the cycle lengths.",
        "formulas": [
          [
            "\\operatorname{ord}(\\pi)=\\operatorname{lcm}(\\ell_1,\\ldots,\\ell_r)",
            "<mrow><mi>ord</mi><mo>(</mo><mi>π</mi><mo>)</mo><mo>=</mo><mi>lcm</mi><mo>(</mo><msub><mi>ℓ</mi><mn>1</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>ℓ</mi><mi>r</mi></msub><mo>)</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "A permutation on six elements sends 1 to 3, 3 to 5 and 5 back to 1; it also interchanges 2 and 4 while fixing 6. Its disjoint cycle lengths are three, two and one, so its order is six. The three cycle is even, the two cycle is odd, and therefore the entire permutation is odd.",
        "formulas": []
      },
      {
        "heading": "Parity and enumeration",
        "text": "A cycle of length k can be expressed as k minus one transpositions. Its sign is therefore negative precisely when k is even. The cycle lengths determine conjugacy classes of symmetric groups and are the basis of cycle index polynomials used for counting arrangements up to symmetry.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Permutation",
        "url": "https://en.wikipedia.org/wiki/Permutation",
        "source": "Wikipedia"
      },
      {
        "name": "Cycle notation",
        "url": "https://en.wikipedia.org/wiki/Permutation",
        "source": "Wikipedia"
      },
      {
        "name": "Symmetric group",
        "url": "https://en.wikipedia.org/wiki/Symmetric_group",
        "source": "Wikipedia"
      },
      {
        "name": "Parity of a permutation",
        "url": "https://en.wikipedia.org/wiki/Parity_of_a_permutation",
        "source": "Wikipedia"
      },
      {
        "name": "Cycle index",
        "url": "https://en.wikipedia.org/wiki/Cycle_index",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--enumerative-combinatorics--permutation--cycle-notation",
        "name": "Cycle notation",
        "file": "cycle-notation.html"
      }
    ]
  },
  {
    "title": "Permutation matrix",
    "intro": "A permutation matrix represents a finite permutation as a linear transformation. It rearranges coordinate vectors, making the relationship between discrete symmetries and matrix algebra explicit.",
    "sections": [
      {
        "heading": "Definition",
        "text": "Choose a permutation of the indices from one to n. The corresponding matrix sends each standard basis vector to the basis vector indexed by its image. Equivalently the entry in row i and column j is one when i is the image of j, and zero otherwise. Each row and each column contains exactly one unit entry.",
        "formulas": [
          [
            "P_\\pi e_j=e_{\\pi(j)},\\qquad (P_\\pi)_{ij}=\\delta_{i,\\pi(j)}",
            "<mrow><msub><mi>P</mi><mi>π</mi></msub><msub><mi>e</mi><mi>j</mi></msub><mo>=</mo><msub><mi>e</mi><mrow><mi>π</mi><mo>(</mo><mi>j</mi><mo>)</mo></mrow></msub><mo>,</mo><msub><mrow><mo>(</mo><msub><mi>P</mi><mi>π</mi></msub><mo>)</mo></mrow><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><msub><mi>δ</mi><mrow><mi>i</mi><mo>,</mo><mi>π</mi><mo>(</mo><mi>j</mi><mo>)</mo></mrow></msub></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: orthogonality and multiplication",
        "text": "Columns are distinct basis vectors, so their pairwise inner products form an identity matrix. Consequently permutation matrices are orthogonal and the transpose equals the inverse. Composition of the underlying permutations agrees with multiplication of their matrices under the stated column convention. The determinant equals the sign of the permutation.",
        "formulas": [
          [
            "P_\\pi^{\\mathsf T}P_\\pi=I,\\qquad P_\\sigma P_\\tau=P_{\\sigma\\circ\\tau},\\qquad \\det(P_\\pi)=\\operatorname{sgn}(\\pi)",
            "<mrow><msup><msub><mi>P</mi><mi>π</mi></msub><mi>T</mi></msup><msub><mi>P</mi><mi>π</mi></msub><mo>=</mo><mi>I</mi><mo>,</mo><msub><mi>P</mi><mi>σ</mi></msub><msub><mi>P</mi><mi>τ</mi></msub><mo>=</mo><msub><mi>P</mi><mrow><mi>σ</mi><mo>∘</mo><mi>τ</mi></mrow></msub><mo>,</mo><mi>det</mi><mo>(</mo><msub><mi>P</mi><mi>π</mi></msub><mo>)</mo><mo>=</mo><mi>sgn</mi><mo>(</mo><mi>π</mi><mo>)</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "Interchanging the first and third coordinates in a three dimensional vector leaves its second coordinate unchanged. The corresponding matrix has unit entries at row three column one, row two column two, and row one column three. Applying it twice gives the identity, and its determinant is negative one.",
        "formulas": []
      },
      {
        "heading": "Applications",
        "text": "Permutation matrices describe row and column exchanges in numerical linear algebra, graph relabeling by similarity transformations, pivoting and assignments. They are also the vertices of the polytope of doubly stochastic matrices by the Birkhoff von Neumann theorem. Arbitrary orthogonal matrices need not be permutation matrices, because an orthogonal transformation may form continuous linear combinations of coordinates.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Permutation matrix",
        "url": "https://en.wikipedia.org/wiki/Permutation_matrix",
        "source": "Wikipedia"
      },
      {
        "name": "Orthogonal matrix",
        "url": "https://en.wikipedia.org/wiki/Orthogonal_matrix",
        "source": "Wikipedia"
      },
      {
        "name": "Determinant",
        "url": "https://en.wikipedia.org/wiki/Determinant",
        "source": "Wikipedia"
      },
      {
        "name": "Birkhoff–von Neumann theorem",
        "url": "https://en.wikipedia.org/wiki/Doubly_stochastic_matrix",
        "source": "Wikipedia"
      },
      {
        "name": "Permutation",
        "url": "https://en.wikipedia.org/wiki/Permutation",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--enumerative-combinatorics--permutation--permutation-matrix",
        "name": "Permutation matrix",
        "file": "permutation-matrix.html"
      }
    ]
  },
  {
    "title": "Multivariate generating function",
    "intro": "A multivariate generating function encodes a family of numbers indexed by more than one integer. Its variables can mark independent statistics of a discrete object, such as size, weight, number of components or number of selected elements.",
    "sections": [
      {
        "heading": "Definition",
        "text": "For an array of coefficients indexed by two nonnegative integers, the ordinary generating function is a formal power series in two variables. Coefficient extraction recovers the value associated with a specified pair of indices. Formal power series manipulations do not require analytic convergence.",
        "formulas": [
          [
            "F(x,y)=\\sum_{m,n\\geq0}a_{m,n}x^my^n,\\qquad a_{m,n}=[x^my^n]F(x,y)",
            "<mrow><mi>F</mi><mo>(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>)</mo><mo>=</mo><munder><mo>∑</mo><mrow><mi>m</mi><mo>,</mo><mi>n</mi><mo>≥</mo><mn>0</mn></mrow></munder><msub><mi>a</mi><mrow><mi>m</mi><mo>,</mo><mi>n</mi></mrow></msub><msup><mi>x</mi><mi>m</mi></msup><msup><mi>y</mi><mi>n</mi></msup><mo>,</mo><msub><mi>a</mi><mrow><mi>m</mi><mo>,</mo><mi>n</mi></mrow></msub><mo>=</mo><mo>[</mo><msup><mi>x</mi><mi>m</mi></msup><msup><mi>y</mi><mi>n</mi></msup><mo>]</mo><mi>F</mi><mo>(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>)</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Product principle",
        "text": "The product of generating functions represents independent choices when marked statistics add. For example, selecting or excluding each of N distinct items, with each selected item contributing its numerical weight and one to cardinality, gives the product below. The coefficient of the weight variable to power w and cardinality variable to power k counts subsets of that weight and size.",
        "formulas": [
          [
            "F(x,y)=\\prod_{j=1}^{N}(1+yx^{w_j}),\\qquad [x^wy^k]F(x,y)",
            "<mrow><mi>F</mi><mo>(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>)</mo><mo>=</mo><munderover><mo>∏</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>N</mi></munderover><mo>(</mo><mn>1</mn><mo>+</mo><mi>y</mi><msup><mi>x</mi><msub><mi>w</mi><mi>j</mi></msub></msup><mo>)</mo><mo>,</mo><mo>[</mo><msup><mi>x</mi><mi>w</mi></msup><msup><mi>y</mi><mi>k</mi></msup><mo>]</mo><mi>F</mi><mo>(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>)</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "Take three labeled items with weights one, two and three. Exactly one subset of cardinality two has total weight four, namely the first and third items. The same total weight can also be obtained only if two weights sum to four; the generating function verifies that the coefficient selecting size two and total weight four is one.",
        "formulas": []
      },
      {
        "heading": "Applications and limitations",
        "text": "Additional variables can track parity, multiplicity or several simultaneous capacity constraints. This permits exact enumeration of constrained lottery selections and other combinatorial objects. Coefficients are not automatically probabilities: they must be normalized by the relevant sample space size and weighted appropriately when outcomes are not equally likely.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Generating function",
        "url": "https://en.wikipedia.org/wiki/Generating_function",
        "source": "Wikipedia"
      },
      {
        "name": "Formal power series",
        "url": "https://en.wikipedia.org/wiki/Formal_power_series",
        "source": "Wikipedia"
      },
      {
        "name": "Coefficient",
        "url": "https://en.wikipedia.org/wiki/Coefficient",
        "source": "Wikipedia"
      },
      {
        "name": "Subset sum problem",
        "url": "https://en.wikipedia.org/wiki/Subset_sum_problem",
        "source": "Wikipedia"
      },
      {
        "name": "Enumerative combinatorics",
        "url": "https://en.wikipedia.org/wiki/Enumerative_combinatorics",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--enumerative-combinatorics--generating-function--multivariate-generating-function",
        "name": "Multivariate generating function",
        "file": "multivariate-generating-function.html"
      }
    ]
  },
  {
    "title": "Rational generating function",
    "intro": "A rational ordinary generating function is expressible as a quotient of polynomials. Such generating functions encode many counting sequences whose values obey finite linear recurrence relations with constant coefficients.",
    "sections": [
      {
        "heading": "Definition",
        "text": "Let A be the formal ordinary generating function of a sequence over a field. It is rational if it can be written as the quotient of two polynomials and the denominator has a nonzero constant term. This last condition makes the denominator invertible in the formal power series ring.",
        "formulas": [
          [
            "A(z)=\\sum_{n\\geq0}a_nz^n=\\frac{P(z)}{Q(z)},\\qquad Q(0)\\ne0",
            "<mrow><mi>A</mi><mo>(</mo><mi>z</mi><mo>)</mo><mo>=</mo><munder><mo>∑</mo><mrow><mi>n</mi><mo>≥</mo><mn>0</mn></mrow></munder><msub><mi>a</mi><mi>n</mi></msub><msup><mi>z</mi><mi>n</mi></msup><mo>=</mo><mfrac><mrow><mi>P</mi><mo>(</mo><mi>z</mi><mo>)</mo></mrow><mrow><mi>Q</mi><mo>(</mo><mi>z</mi><mo>)</mo></mrow></mfrac><mo>,</mo><mi>Q</mi><mo>(</mo><mn>0</mn><mo>)</mo><mo>≠</mo><mn>0</mn></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: equivalence with a recurrence",
        "text": "Normalize the denominator so its constant term is one. Multiply the generating function by the denominator and compare coefficients beyond the degree of the numerator. These coefficients must vanish, giving a linear homogeneous recurrence with constant coefficients. Conversely, if a sequence satisfies such a recurrence from some index onward, multiplying its generating function by the corresponding denominator leaves only finitely many nonzero coefficients, so the generating function is rational.",
        "formulas": [
          [
            "Q(z)=1-q_1z-\\cdots-q_dz^d\\ \\Longrightarrow\\ a_n=\\sum_{j=1}^d q_ja_{n-j}\\quad(n>\\deg P,\\ n\\ge d)",
            "<mrow><mi>Q</mi><mo>(</mo><mi>z</mi><mo>)</mo><mo>=</mo><mn>1</mn><mo>−</mo><msub><mi>q</mi><mn>1</mn></msub><mi>z</mi><mo>−</mo><mo>⋯</mo><mo>−</mo><msub><mi>q</mi><mi>d</mi></msub><msup><mi>z</mi><mi>d</mi></msup><mo>⇒</mo><msub><mi>a</mi><mi>n</mi></msub><mo>=</mo><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><msub><mi>q</mi><mi>j</mi></msub><msub><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mi>j</mi></mrow></msub><mo>,</mo><mi>n</mi><mo>&gt;</mo><mi>deg</mi><mi>P</mi><mo>,</mo><mi>n</mi><mo>≥</mo><mi>d</mi></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "The Fibonacci sequence begins with zero and one; subsequent terms are sums of the preceding two. Multiplying its generating function by one minus z minus z squared cancels every coefficient from degree two onward. The sole remaining term is z, establishing the expression below.",
        "formulas": [
          [
            "\\sum_{n=0}^{\\infty}F_nz^n=\\frac{z}{1-z-z^2}",
            "<mrow><munderover><mo>∑</mo><mrow><mi>n</mi><mo>=</mo><mn>0</mn></mrow><mo>∞</mo></munderover><msub><mi>F</mi><mi>n</mi></msub><msup><mi>z</mi><mi>n</mi></msup><mo>=</mo><mfrac><mi>z</mi><mrow><mn>1</mn><mo>−</mo><mi>z</mi><mo>−</mo><msup><mi>z</mi><mn>2</mn></msup></mrow></mfrac></mrow>"
          ]
        ]
      },
      {
        "heading": "Applications",
        "text": "Finite state enumeration, regular languages and transfer matrix methods often produce rational generating functions. Partial fractions can yield explicit sequence formulas over a field in which the denominator splits. Not every useful generating function is rational; the ordinary generating function of the Catalan numbers, for instance, is algebraic but not rational.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Rational function",
        "url": "https://en.wikipedia.org/wiki/Rational_function",
        "source": "Wikipedia"
      },
      {
        "name": "Generating function",
        "url": "https://en.wikipedia.org/wiki/Generating_function",
        "source": "Wikipedia"
      },
      {
        "name": "Recurrence relation",
        "url": "https://en.wikipedia.org/wiki/Recurrence_relation",
        "source": "Wikipedia"
      },
      {
        "name": "Fibonacci sequence",
        "url": "https://en.wikipedia.org/wiki/Fibonacci_sequence",
        "source": "Wikipedia"
      },
      {
        "name": "Transfer-matrix method",
        "url": "https://en.wikipedia.org/wiki/Transfer-matrix_method",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--enumerative-combinatorics--generating-function--rational-generating-function",
        "name": "Rational generating function",
        "file": "rational-generating-function.html"
      }
    ]
  },
  {
    "title": "Counting Principles",
    "intro": "The fundamental counting principles determine the cardinality of finite collections without requiring an explicit list of their members. They are the building blocks from which most basic permutation, combination and probability formulas are derived.",
    "sections": [
      {
        "heading": "Sum and product rules",
        "text": "The sum rule applies to mutually disjoint alternatives: the total number of outcomes is the sum of the sizes of the alternatives. The product rule applies to successive choices: when each choice from the first set permits exactly the same number of choices from the second set, the total is the product. For two finite sets, the corresponding structural statements use disjoint union and Cartesian product.",
        "formulas": [
          [
            "|A\\sqcup B|=|A|+|B|,\\qquad |A\\times B|=|A||B|",
            "<mrow><mo>|</mo><mi>A</mi><mo>⊔</mo><mi>B</mi><mo>|</mo><mo>=</mo><mo>|</mo><mi>A</mi><mo>|</mo><mo>+</mo><mo>|</mo><mi>B</mi><mo>|</mo><mo>,</mo><mo>|</mo><mi>A</mi><mo>×</mo><mi>B</mi><mo>|</mo><mo>=</mo><mo>|</mo><mi>A</mi><mo>|</mo><mo>|</mo><mi>B</mi><mo>|</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: counting subsets",
        "text": "An ordered selection of k distinct objects from n objects has n choices for its first position, n minus one choices for its second, and so on. Every unordered subset of size k occurs exactly k factorial times in this list of ordered selections. Division by that common multiplicity gives the binomial coefficient.",
        "formulas": [
          [
            "\\binom nk=\\frac{n(n-1)\\cdots(n-k+1)}{k!}=\\frac{n!}{k!(n-k)!}",
            "<mrow><mrow><mo>(</mo><mfrac linethickness=\"0\"><mi>n</mi><mi>k</mi></mfrac><mo>)</mo></mrow><mo>=</mo><mfrac><mrow><mi>n</mi><mo>(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo>)</mo><mo>⋯</mo><mo>(</mo><mi>n</mi><mo>−</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mrow><mi>k</mi><mo>!</mo></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>n</mi><mo>!</mo></mrow><mrow><mi>k</mi><mo>!</mo><mo>(</mo><mi>n</mi><mo>−</mo><mi>k</mi><mo>)</mo><mo>!</mo></mrow></mfrac></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "There are three possible starter courses and four main courses. If every pairing is permitted, twelve meals are possible. If exactly two specific pairings are prohibited, ten meals are possible. If the diner instead chooses a starter or a main course but not both, there are seven choices. Applying multiplication to that last situation would answer a different question.",
        "formulas": []
      },
      {
        "heading": "Inclusion exclusion and applications",
        "text": "If alternatives overlap, simple addition counts shared outcomes more than once. For two sets, subtract the size of their intersection from the sum of their sizes. For more sets, use alternating intersection counts or partition outcomes into disjoint cases. In lottery mathematics, first determine whether outcomes are ordered, whether replacement is permitted and whether labels are distinguishable. Only then select a counting rule.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Combinatorial principles",
        "url": "https://en.wikipedia.org/wiki/Combinatorial_principles",
        "source": "Wikipedia"
      },
      {
        "name": "Rule of sum",
        "url": "https://en.wikipedia.org/wiki/Rule_of_sum",
        "source": "Wikipedia"
      },
      {
        "name": "Rule of product",
        "url": "https://en.wikipedia.org/wiki/Rule_of_product",
        "source": "Wikipedia"
      },
      {
        "name": "Inclusion–exclusion principle",
        "url": "https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle",
        "source": "Wikipedia"
      },
      {
        "name": "Combination",
        "url": "https://en.wikipedia.org/wiki/Combination",
        "source": "Wikipedia"
      },
      {
        "name": "Enumerative combinatorics",
        "url": "https://en.wikipedia.org/wiki/Enumerative_combinatorics",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--enumerative-combinatorics--counting-principles",
        "name": "Counting Principles",
        "file": "counting-principles.html"
      }
    ]
  },
  {
    "title": "Bijection Methods",
    "intro": "A bijective proof establishes that two finite collections have the same size by constructing an explicit one to one correspondence. It proves a counting identity through structure rather than through algebraic manipulation of the resulting formulas.",
    "sections": [
      {
        "heading": "Definition",
        "text": "A function from A to B is a bijection if every element of B has exactly one preimage in A. This is equivalent to being both injective and surjective. In finite enumeration, establishing a bijection permits the known cardinality of one collection to be transferred to the other.",
        "formulas": [
          [
            "f:A\\longrightarrow B,\\qquad \\forall b\\in B\\ \\exists!a\\in A:\\ f(a)=b",
            "<mrow><mi>f</mi><mo>:</mo><mi>A</mi><mo>→</mo><mi>B</mi><mo>,</mo><mo>∀</mo><mi>b</mi><mo>∈</mo><mi>B</mi><mo>∃!</mo><mi>a</mi><mo>∈</mo><mi>A</mi><mo>:</mo><mi>f</mi><mo>(</mo><mi>a</mi><mo>)</mo><mo>=</mo><mi>b</mi></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: complements of subsets",
        "text": "Let a finite set have n elements. Map a chosen k element subset to the subset of elements not chosen. This map lands among the subsets of size n minus k; its own inverse is the same complement operation. Therefore the two classes have the same cardinality.",
        "formulas": [
          [
            "\\binom nk=\\binom n{n-k}",
            "<mrow><mrow><mo>(</mo><mfrac linethickness=\"0\"><mi>n</mi><mi>k</mi></mfrac><mo>)</mo></mrow><mo>=</mo><mrow><mo>(</mo><mfrac linethickness=\"0\"><mi>n</mi><mrow><mi>n</mi><mo>−</mo><mi>k</mi></mrow></mfrac><mo>)</mo></mrow></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example: subsets and bit strings",
        "text": "Assign a fixed ordering to five objects. Represent each subset by a string of five zero or one entries, writing one precisely when the corresponding object belongs to the subset. Each string determines exactly one subset and each subset determines exactly one string. There are thirty two strings, hence thirty two subsets. Exactly ten have two unit entries, matching the ten two element subsets.",
        "formulas": []
      },
      {
        "heading": "Applications and proof obligations",
        "text": "Bijections explain many identities involving partitions, lattice paths, trees and permutations. A correspondence that is merely injective proves an inequality, not equality, unless a reverse correspondence or surjectivity is also demonstrated. In counting problems involving symmetries, orbit representatives must be unique or multiplicities must be explicitly accounted for.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Bijective proof",
        "url": "https://en.wikipedia.org/wiki/Bijective_proof",
        "source": "Wikipedia"
      },
      {
        "name": "Bijection",
        "url": "https://en.wikipedia.org/wiki/Bijection",
        "source": "Wikipedia"
      },
      {
        "name": "Combination",
        "url": "https://en.wikipedia.org/wiki/Combination",
        "source": "Wikipedia"
      },
      {
        "name": "Power set",
        "url": "https://en.wikipedia.org/wiki/Power_set",
        "source": "Wikipedia"
      },
      {
        "name": "Enumerative combinatorics",
        "url": "https://en.wikipedia.org/wiki/Enumerative_combinatorics",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--enumerative-combinatorics--bijection-methods",
        "name": "Bijection Methods",
        "file": "bijection-methods.html"
      }
    ]
  },
  {
    "title": "Burnside's lemma",
    "intro": "Burnside's lemma counts equivalence classes of objects when equivalence is generated by a finite group of symmetries. It replaces direct classification of the equivalence classes by counting objects fixed under each symmetry.",
    "sections": [
      {
        "heading": "Definition and statement",
        "text": "Let a finite group G act on a finite set X. An orbit consists of all objects obtainable from one another by the group action. For a group element g, its fixed set consists of the objects that remain unchanged when g acts. The lemma says that the number of orbits is the average number of fixed objects over the group.",
        "formulas": [
          [
            "|X/G|=\\frac{1}{|G|}\\sum_{g\\in G}|\\operatorname{Fix}(g)|",
            "<mrow><mo>|</mo><mi>X</mi><mo>/</mo><mi>G</mi><mo>|</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mo>|</mo><mi>G</mi><mo>|</mo></mrow></mfrac><munder><mo>∑</mo><mrow><mi>g</mi><mo>∈</mo><mi>G</mi></mrow></munder><mo>|</mo><mi>Fix</mi><mo>(</mo><mi>g</mi><mo>)</mo><mo>|</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Proof by double counting",
        "text": "Count pairs consisting of a group element and an object that it fixes. Grouping the pairs by group element gives the sum of fixed set sizes. Grouping them by object gives the sum of stabilizer sizes. The orbit stabilizer theorem says that the size of an orbit multiplied by the stabilizer size of any member is the group order. Each orbit therefore contributes precisely the group order to the double count. Dividing by the group order gives the result.",
        "formulas": []
      },
      {
        "heading": "Worked example: two colors on a triangle",
        "text": "Consider three vertices of a triangle, each independently colored black or white, and identify colorings under rotations only. The identity fixes all eight colorings. Each of the two nonidentity rotations fixes exactly two colorings, namely the constant ones. The average is four. These four classes can also be distinguished by the number of black vertices.",
        "formulas": [
          [
            "\\frac{8+2+2}{3}=4",
            "<mrow><mfrac><mrow><mn>8</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>2</mn></mrow><mn>3</mn></mfrac><mo>=</mo><mn>4</mn></mrow>"
          ]
        ]
      },
      {
        "heading": "Applications and scope",
        "text": "The lemma underlies enumeration of bracelets, unlabeled graphs, chemical arrangements and combinatorial designs modulo symmetry. The acting group must represent exactly the equivalences intended: adding reflections to rotations may merge previously distinct orbits. Pólya enumeration refines the lemma by tracking the cycle structure of each symmetry and the statistics of the colors.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Burnside's lemma",
        "url": "https://en.wikipedia.org/wiki/Burnside's_lemma",
        "source": "Wikipedia"
      },
      {
        "name": "Group action",
        "url": "https://en.wikipedia.org/wiki/Group_action",
        "source": "Wikipedia"
      },
      {
        "name": "Orbit–stabilizer theorem",
        "url": "https://en.wikipedia.org/wiki/Orbit-stabilizer_theorem",
        "source": "Wikipedia"
      },
      {
        "name": "Pólya enumeration theorem",
        "url": "https://en.wikipedia.org/wiki/P%C3%B3lya_enumeration_theorem",
        "source": "Wikipedia"
      },
      {
        "name": "Group theory",
        "url": "https://en.wikipedia.org/wiki/Group_theory",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--advanced-enumeration--burnside-s-lemma",
        "name": "Burnside's lemma",
        "file": "burnside-s-lemma.html"
      }
    ]
  },
  {
    "title": "Pólya enumeration theorem",
    "intro": "Pólya enumeration counts colorings of a finite set of positions up to a permutation group's action. It extends Burnside's lemma by exploiting the cycle decomposition of each symmetry and permitting the number of occurrences of individual colors to be recorded.",
    "sections": [
      {
        "heading": "Cycle index",
        "text": "Let a finite permutation group act on n positions. For each group element, let c sub j denote the number of cycles of length j in the permutation. The cycle index is the average of the monomials that record these cycle counts. This polynomial depends on the action, not merely the abstract group.",
        "formulas": [
          [
            "Z_G(x_1,\\ldots,x_n)=\\frac{1}{|G|}\\sum_{g\\in G}\\prod_{j=1}^{n}x_j^{c_j(g)}",
            "<mrow><msub><mi>Z</mi><mi>G</mi></msub><mo>(</mo><msub><mi>x</mi><mn>1</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>x</mi><mi>n</mi></msub><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mo>|</mo><mi>G</mi><mo>|</mo></mrow></mfrac><munder><mo>∑</mo><mrow><mi>g</mi><mo>∈</mo><mi>G</mi></mrow></munder><munderover><mo>∏</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><msub><mi>x</mi><mi>j</mi></msub><mrow><msub><mi>c</mi><mi>j</mi></msub><mo>(</mo><mi>g</mi><mo>)</mo></mrow></msup></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: color substitutions",
        "text": "Suppose there are q available colors. A coloring fixed by a permutation must assign one constant color to every cycle of that permutation; the choices for distinct cycles are independent. Substituting q for every variable of the cycle index therefore counts orbits by Burnside's lemma. To track each color's multiplicity instead, substitute the sum of the jth powers of the color variables for the variable marking cycles of length j.",
        "formulas": [
          [
            "N(q)=Z_G(q,\\ldots,q),\\qquad x_j\\mapsto y_1^j+\\cdots+y_q^j",
            "<mrow><mi>N</mi><mo>(</mo><mi>q</mi><mo>)</mo><mo>=</mo><msub><mi>Z</mi><mi>G</mi></msub><mo>(</mo><mi>q</mi><mo>,</mo><mo>…</mo><mo>,</mo><mi>q</mi><mo>)</mo><mo>,</mo><msub><mi>x</mi><mi>j</mi></msub><mo>↦</mo><msup><msub><mi>y</mi><mn>1</mn></msub><mi>j</mi></msup><mo>+</mo><mo>⋯</mo><mo>+</mo><msup><msub><mi>y</mi><mi>q</mi></msub><mi>j</mi></msup></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "The rotations of four positions arranged around a square consist of the identity, two quarter turns and a half turn. Their cycle structures are four singleton cycles, one four cycle twice, and two two cycles. With two colors this gives sixteen fixed colorings for the identity, two for each quarter turn and four for the half turn. The orbit count is six.",
        "formulas": [
          [
            "Z_{C_4}=\\frac{x_1^4+2x_4+x_2^2}{4},\\qquad Z_{C_4}(2,2,2,2)=6",
            "<mrow><msub><mi>Z</mi><msub><mi>C</mi><mn>4</mn></msub></msub><mo>=</mo><mfrac><mrow><msup><msub><mi>x</mi><mn>1</mn></msub><mn>4</mn></msup><mo>+</mo><mn>2</mn><msub><mi>x</mi><mn>4</mn></msub><mo>+</mo><msup><msub><mi>x</mi><mn>2</mn></msub><mn>2</mn></msup></mrow><mn>4</mn></mfrac><mo>,</mo><msub><mi>Z</mi><msub><mi>C</mi><mn>4</mn></msub></msub><mo>(</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>)</mo><mo>=</mo><mn>6</mn></mrow>"
          ]
        ]
      },
      {
        "heading": "Applications and limitations",
        "text": "The weighted form reveals the number of inequivalent colorings with prescribed counts of each color. It is useful for chemical isomers, necklaces, graph structures and symmetry reduced search. If constraints forbid some colorings, the admissible set must be invariant under the group, and the unrestricted cycle substitutions may no longer count it correctly.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Pólya enumeration theorem",
        "url": "https://en.wikipedia.org/wiki/P%C3%B3lya_enumeration_theorem",
        "source": "Wikipedia"
      },
      {
        "name": "Cycle index",
        "url": "https://en.wikipedia.org/wiki/Cycle_index",
        "source": "Wikipedia"
      },
      {
        "name": "Burnside's lemma",
        "url": "https://en.wikipedia.org/wiki/Burnside's_lemma",
        "source": "Wikipedia"
      },
      {
        "name": "Permutation group",
        "url": "https://en.wikipedia.org/wiki/Permutation_group",
        "source": "Wikipedia"
      },
      {
        "name": "Necklace (combinatorics)",
        "url": "https://en.wikipedia.org/wiki/Necklace_(combinatorics)",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--advanced-enumeration--polya-enumeration-theorem",
        "name": "Pólya enumeration theorem",
        "file": "polya-enumeration-theorem.html"
      }
    ]
  },
  {
    "title": "Graph homomorphism",
    "intro": "A graph homomorphism is a map of vertices that preserves adjacency. It need not preserve nonadjacency or distinguish all vertices, so it generalizes the much stronger concept of graph isomorphism.",
    "sections": [
      {
        "heading": "Definition",
        "text": "For undirected simple graphs G and H, a graph homomorphism from G to H is a function mapping vertices of G to vertices of H such that the images of adjacent vertices are adjacent in H. Since H has no loops, adjacent vertices in G cannot receive the same image. Nonadjacent vertices may receive the same image.",
        "formulas": [
          [
            "f:V(G)\\to V(H),\\qquad uv\\in E(G)\\ \\Rightarrow\\ f(u)f(v)\\in E(H)",
            "<mrow><mi>f</mi><mo>:</mo><mi>V</mi><mo>(</mo><mi>G</mi><mo>)</mo><mo>→</mo><mi>V</mi><mo>(</mo><mi>H</mi><mo>)</mo><mo>,</mo><mi>u</mi><mi>v</mi><mo>∈</mo><mi>E</mi><mo>(</mo><mi>G</mi><mo>)</mo><mo>⇒</mo><mi>f</mi><mo>(</mo><mi>u</mi><mo>)</mo><mi>f</mi><mo>(</mo><mi>v</mi><mo>)</mo><mo>∈</mo><mi>E</mi><mo>(</mo><mi>H</mi><mo>)</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: coloring as a homomorphism",
        "text": "A proper k coloring of G exists exactly when there is a homomorphism to the complete graph on k vertices. In the forward direction, assign each vertex the complete graph vertex representing its color. Edges join distinct colors and therefore map to edges. In the reverse direction, the homomorphism images define colors; looplessness prevents adjacent vertices from sharing a color.",
        "formulas": [
          [
            "\\chi(G)\\leq k\\quad\\Longleftrightarrow\\quad G\\longrightarrow K_k",
            "<mrow><mi>χ</mi><mo>(</mo><mi>G</mi><mo>)</mo><mo>≤</mo><mi>k</mi><mo>⇔</mo><mi>G</mi><mo>→</mo><msub><mi>K</mi><mi>k</mi></msub></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "A path of four vertices maps to the complete graph on two vertices by sending successive vertices alternately to the two target vertices. Every path edge maps to the one edge of the target. A triangle cannot map to that target, since its three pairwise adjacent vertices require three different images.",
        "formulas": []
      },
      {
        "heading": "Applications",
        "text": "Graph homomorphisms provide a common language for graph coloring, constraint satisfaction, independent set related constructions and network transformations. A bijective adjacency preserving map alone need not be an isomorphism when the graphs have different edge sets; an isomorphism additionally requires its inverse to preserve adjacency.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Graph homomorphism",
        "url": "https://en.wikipedia.org/wiki/Graph_homomorphism",
        "source": "Wikipedia"
      },
      {
        "name": "Graph coloring",
        "url": "https://en.wikipedia.org/wiki/Graph_coloring",
        "source": "Wikipedia"
      },
      {
        "name": "Graph isomorphism",
        "url": "https://en.wikipedia.org/wiki/Graph_isomorphism",
        "source": "Wikipedia"
      },
      {
        "name": "Complete graph",
        "url": "https://en.wikipedia.org/wiki/Complete_graph",
        "source": "Wikipedia"
      },
      {
        "name": "Constraint satisfaction problem",
        "url": "https://en.wikipedia.org/wiki/Constraint_satisfaction_problem",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--graph-theory--graph-homomorphism",
        "name": "Graph homomorphism",
        "file": "graph-homomorphism.html"
      }
    ]
  },
  {
    "title": "Mantel's theorem",
    "intro": "Mantel's theorem gives the exact largest number of edges in a triangle free simple graph on a fixed number of vertices. It is the first nontrivial case of Turán's theorem, a fundamental result in extremal graph theory.",
    "sections": [
      {
        "heading": "Theorem",
        "text": "Every simple undirected graph with n vertices and no triangle has at most the integer part of one quarter of n squared edges. This bound is attained by a complete bipartite graph with the two parts differing in size by at most one.",
        "formulas": [
          [
            "\\operatorname{ex}(n,K_3)=\\left\\lfloor\\frac{n^2}{4}\\right\\rfloor",
            "<mrow><mi>ex</mi><mo>(</mo><mi>n</mi><mo>,</mo><msub><mi>K</mi><mn>3</mn></msub><mo>)</mo><mo>=</mo><mo>⌊</mo><mfrac><msup><mi>n</mi><mn>2</mn></msup><mn>4</mn></mfrac><mo>⌋</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Proof",
        "text": "Let m be the edge count and d of v the degree of vertex v. For any edge, its endpoints have disjoint neighbor sets, otherwise a common neighbor would form a triangle. Hence their degree sum is at most n. Summing over edges counts the square of each vertex degree. Cauchy Schwarz bounds that sum from below by the square of the sum of all degrees divided by n. The degree sum is twice m, so, for positive m, cancellation yields the desired upper bound; zero edges satisfy it trivially.",
        "formulas": [
          [
            "\\frac{4m^2}{n}\\leq\\sum_{v\\in V}d(v)^2=\\sum_{uv\\in E}(d(u)+d(v))\\leq nm",
            "<mrow><mfrac><mrow><mn>4</mn><msup><mi>m</mi><mn>2</mn></msup></mrow><mi>n</mi></mfrac><mo>≤</mo><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><msup><mrow><mi>d</mi><mo>(</mo><mi>v</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><munder><mo>∑</mo><mrow><mi>u</mi><mi>v</mi><mo>∈</mo><mi>E</mi></mrow></munder><mo>(</mo><mi>d</mi><mo>(</mo><mi>u</mi><mo>)</mo><mo>+</mo><mi>d</mi><mo>(</mo><mi>v</mi><mo>)</mo><mo>)</mo><mo>≤</mo><mi>n</mi><mi>m</mi></mrow>"
          ]
        ]
      },
      {
        "heading": "Construction and worked example",
        "text": "Split seven vertices into parts of three and four, include every edge crossing between the parts and include none within either part. This gives twelve edges and no triangle, because among any three vertices two must lie in the same part. The bound is the integer part of forty nine divided by four, namely twelve. Every triangle free graph on seven vertices therefore has at most twelve edges.",
        "formulas": []
      },
      {
        "heading": "Generalization",
        "text": "Turán's theorem determines the extremal number for graphs avoiding larger complete subgraphs; the corresponding constructions are balanced complete multipartite graphs. Mantel's theorem does not require connectedness, regularity or bipartiteness of the graph under consideration. Bipartiteness describes an extremal construction, not all triangle free graphs; a cycle of length five is a counterexample.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Mantel's theorem",
        "url": "https://en.wikipedia.org/wiki/Mantel's_theorem",
        "source": "Wikipedia"
      },
      {
        "name": "Turán's theorem",
        "url": "https://en.wikipedia.org/wiki/Tur%C3%A1n's_theorem",
        "source": "Wikipedia"
      },
      {
        "name": "Extremal graph theory",
        "url": "https://en.wikipedia.org/wiki/Extremal_graph_theory",
        "source": "Wikipedia"
      },
      {
        "name": "Complete bipartite graph",
        "url": "https://en.wikipedia.org/wiki/Complete_bipartite_graph",
        "source": "Wikipedia"
      },
      {
        "name": "Cauchy–Schwarz inequality",
        "url": "https://en.wikipedia.org/wiki/Cauchy%E2%80%93Schwarz_inequality",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--extremal-graph-theory--turan-s-theorem--mantel-s-theorem",
        "name": "Mantel's theorem",
        "file": "mantel-s-theorem.html"
      },
      {
        "id": "combinatorics--extremal-graph-theory--mantel-s-theorem",
        "name": "Mantel's theorem",
        "file": "mantel-s-theorem--extremal-graph-theory.html"
      }
    ]
  },
  {
    "title": "Adjacency matrix",
    "intro": "An adjacency matrix encodes a graph using a square array. This turns questions about connections and walks into questions about matrix operations, eigenvalues and linear transformations.",
    "sections": [
      {
        "heading": "Definition",
        "text": "For a finite undirected simple graph with numbered vertices, the entry in row i and column j equals one if the vertices are adjacent and zero otherwise. The adjacency matrix is symmetric and has a zero diagonal. For a directed graph, symmetry is not generally required, and for weighted graphs the entries can represent weights.",
        "formulas": [
          [
            "A_{ij}=\\begin{cases}1,&\\{i,j\\}\\in E,\\\\0,&\\{i,j\\}\\notin E.\\end{cases}",
            "<mrow><msub><mi>A</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mo>{</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mrow><mo>{</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo>}</mo><mo>∈</mo><mi>E</mi></mrow></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mrow><mo>{</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo>}</mo><mo>∉</mo><mi>E</mi></mrow></mtd></mtr></mtable></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: counting walks",
        "text": "For nonnegative integer k, the entry in row i and column j of the kth matrix power counts walks of length k from i to j. For one step this is the definition. The induction step decomposes a walk by its penultimate vertex; matrix multiplication sums over that vertex. The zero power is the identity matrix, representing the zero length walk.",
        "formulas": [
          [
            "(A^{k+1})_{ij}=\\sum_{r=1}^{n}(A^k)_{ir}A_{rj}",
            "<mrow><msub><mrow><mo>(</mo><msup><mi>A</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msup><mo>)</mo></mrow><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><munderover><mo>∑</mo><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mrow><mo>(</mo><msup><mi>A</mi><mi>k</mi></msup><mo>)</mo></mrow><mrow><mi>i</mi><mi>r</mi></mrow></msub><msub><mi>A</mi><mrow><mi>r</mi><mi>j</mi></mrow></msub></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "A triangle has three vertices, and each vertex is adjacent to the other two. From any vertex there are two walks of length two returning to that same vertex, one through each neighbor. Thus every diagonal entry of the square of its adjacency matrix is two. A walk need not be a simple path because vertices and edges may be revisited.",
        "formulas": []
      },
      {
        "heading": "Spectral and computational applications",
        "text": "The trace of the square of a simple graph's adjacency matrix equals twice its edge count. The trace of its cube equals six times its number of triangles, since each triangle contributes three choices of starting vertex and two orientations. Sparse matrix storage can make adjacency operations efficient for large networks, although dense matrix powers can lose sparsity.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Adjacency matrix",
        "url": "https://en.wikipedia.org/wiki/Adjacency_matrix",
        "source": "Wikipedia"
      },
      {
        "name": "Graph theory",
        "url": "https://en.wikipedia.org/wiki/Graph_theory",
        "source": "Wikipedia"
      },
      {
        "name": "Walk (graph theory)",
        "url": "https://en.wikipedia.org/wiki/Path_(graph_theory)",
        "source": "Wikipedia"
      },
      {
        "name": "Matrix multiplication",
        "url": "https://en.wikipedia.org/wiki/Matrix_multiplication",
        "source": "Wikipedia"
      },
      {
        "name": "Spectral graph theory",
        "url": "https://en.wikipedia.org/wiki/Spectral_graph_theory",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--spectral-graph-theory--adjacency-matrix",
        "name": "Adjacency matrix",
        "file": "adjacency-matrix.html"
      }
    ]
  },
  {
    "title": "Laplacian matrix",
    "intro": "The combinatorial graph Laplacian is a matrix that compares each vertex value with the values at its neighbors. It measures variation across edges and reveals connectivity through the eigenvalues of a symmetric positive semidefinite matrix.",
    "sections": [
      {
        "heading": "Definition",
        "text": "For a finite undirected simple graph, let A be the adjacency matrix and D the diagonal matrix of vertex degrees. The combinatorial Laplacian is their difference. Every row sums to zero, and the constant vector is therefore in its kernel. This is distinct from the normalized Laplacian, which rescales by degrees.",
        "formulas": [
          [
            "L=D-A,\\qquad L\\mathbf 1=0",
            "<mrow><mi>L</mi><mo>=</mo><mi>D</mi><mo>−</mo><mi>A</mi><mo>,</mo><mi>L</mi><mn mathvariant=\"bold\">1</mn><mo>=</mo><mn>0</mn></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: quadratic form and kernel",
        "text": "For a real vector indexed by vertices, expand the quadratic form of the Laplacian. The degree term counts each squared coordinate once for each incident edge, and the adjacency term counts each undirected edge twice. Grouping by edges gives a sum of squared differences. It follows that all eigenvalues are nonnegative. A vector is in the kernel precisely when it is constant on each connected component, so the multiplicity of eigenvalue zero equals the number of connected components.",
        "formulas": [
          [
            "x^{\\mathsf T}Lx=\\sum_{\\{u,v\\}\\in E}(x_u-x_v)^2\\geq0",
            "<mrow><msup><mi>x</mi><mi>T</mi></msup><mi>L</mi><mi>x</mi><mo>=</mo><munder><mo>∑</mo><mrow><mo>{</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo>}</mo><mo>∈</mo><mi>E</mi></mrow></munder><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>u</mi></msub><mo>−</mo><msub><mi>x</mi><mi>v</mi></msub><mo>)</mo></mrow><mn>2</mn></msup><mo>≥</mo><mn>0</mn></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "For a path with three vertices, the end vertices have degree one and the middle vertex degree two. For a vector whose successive entries are one, two and four, the two edge differences have magnitudes one and two. The Laplacian quadratic form is therefore five. The graph is connected, so the kernel is one dimensional.",
        "formulas": []
      },
      {
        "heading": "Applications",
        "text": "Graph Laplacians underlie spectral clustering, random walk analysis, electrical networks, diffusion on graphs and consensus algorithms. Kirchhoff's matrix tree theorem states that deleting the same row and column from the Laplacian of a connected graph and taking the resulting determinant counts its spanning trees. Distinguish the combinatorial, random walk and normalized Laplacians because their matrix entries and spectra are generally different.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Laplacian matrix",
        "url": "https://en.wikipedia.org/wiki/Laplacian_matrix",
        "source": "Wikipedia"
      },
      {
        "name": "Adjacency matrix",
        "url": "https://en.wikipedia.org/wiki/Adjacency_matrix",
        "source": "Wikipedia"
      },
      {
        "name": "Positive-semidefinite matrix",
        "url": "https://en.wikipedia.org/wiki/Positive-semidefinite_matrix",
        "source": "Wikipedia"
      },
      {
        "name": "Kirchhoff's theorem",
        "url": "https://en.wikipedia.org/wiki/Kirchhoff's_theorem",
        "source": "Wikipedia"
      },
      {
        "name": "Spectral graph theory",
        "url": "https://en.wikipedia.org/wiki/Spectral_graph_theory",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--spectral-graph-theory--laplacian-matrix",
        "name": "Laplacian matrix",
        "file": "laplacian-matrix.html"
      }
    ]
  },
  {
    "title": "Algebraic connectivity",
    "intro": "The algebraic connectivity of a finite undirected graph with at least two vertices is the second smallest eigenvalue of its combinatorial Laplacian. It is also known as the Fiedler value and quantifies connectivity in a way that can be studied through spectral methods.",
    "sections": [
      {
        "heading": "Definition",
        "text": "Order the eigenvalues of the real symmetric combinatorial Laplacian from smallest to largest, with multiplicities. All are nonnegative and the first equals zero because the constant vector lies in the kernel. The second eigenvalue is the algebraic connectivity.",
        "formulas": [
          [
            "0=\\lambda_1\\leq\\lambda_2\\leq\\cdots\\leq\\lambda_n,\\qquad a(G)=\\lambda_2",
            "<mrow><mn>0</mn><mo>=</mo><msub><mi>λ</mi><mn>1</mn></msub><mo>≤</mo><msub><mi>λ</mi><mn>2</mn></msub><mo>≤</mo><mo>⋯</mo><mo>≤</mo><msub><mi>λ</mi><mi>n</mi></msub><mo>,</mo><mi>a</mi><mo>(</mo><mi>G</mi><mo>)</mo><mo>=</mo><msub><mi>λ</mi><mn>2</mn></msub></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: connectivity and variational form",
        "text": "The graph is connected if and only if its algebraic connectivity is positive. The Laplacian kernel consists of vectors constant on each connected component, so a connected graph has exactly one zero eigenvalue, while a disconnected graph has at least two. By the Rayleigh quotient characterization, algebraic connectivity is the minimum edge variation relative to squared vector length over nonzero real vectors orthogonal to the constant vector.",
        "formulas": [
          [
            "\\lambda_2=\\min_{\\substack{x\\ne0\\\\x\\perp\\mathbf1}}\\frac{x^{\\mathsf T}Lx}{x^{\\mathsf T}x}",
            "<mrow><msub><mi>λ</mi><mn>2</mn></msub><mo>=</mo><munder><mi>min</mi><mtable><mtr><mtd><mrow><mi>x</mi><mo>≠</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mi>x</mi><mo>⊥</mo><mn>1</mn></mrow></mtd></mtr></mtable></munder><mfrac><mrow><msup><mi>x</mi><mi>T</mi></msup><mi>L</mi><mi>x</mi></mrow><mrow><msup><mi>x</mi><mi>T</mi></msup><mi>x</mi></mrow></mfrac></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "A complete graph on n vertices has Laplacian equal to n times the identity minus the all ones matrix. On any vector orthogonal to the constant vector, the all ones matrix vanishes. Therefore every nonzero Laplacian eigenvalue equals n, and the algebraic connectivity of the complete graph is n. By contrast, a disjoint union of two complete graphs has algebraic connectivity zero.",
        "formulas": []
      },
      {
        "heading": "Applications and limitations",
        "text": "An eigenvector associated with the second eigenvalue, called a Fiedler vector, can help partition a network by exposing regions weakly linked to one another. Adding an edge cannot decrease the algebraic connectivity: it adds a nonnegative squared difference to every numerator in the variational formula. However, the eigenvalue is not the same integer invariant as edge connectivity or vertex connectivity, and the normalized Laplacian uses a different scale.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Algebraic connectivity",
        "url": "https://en.wikipedia.org/wiki/Algebraic_connectivity",
        "source": "Wikipedia"
      },
      {
        "name": "Laplacian matrix",
        "url": "https://en.wikipedia.org/wiki/Laplacian_matrix",
        "source": "Wikipedia"
      },
      {
        "name": "Rayleigh quotient",
        "url": "https://en.wikipedia.org/wiki/Rayleigh_quotient",
        "source": "Wikipedia"
      },
      {
        "name": "Spectral clustering",
        "url": "https://en.wikipedia.org/wiki/Spectral_clustering",
        "source": "Wikipedia"
      },
      {
        "name": "Connectivity (graph theory)",
        "url": "https://en.wikipedia.org/wiki/Connectivity_(graph_theory)",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--spectral-graph-theory--algebraic-connectivity",
        "name": "Algebraic connectivity",
        "file": "algebraic-connectivity.html"
      }
    ]
  },
  {
    "title": "Ramsey number",
    "intro": "A Ramsey number is a finite threshold beyond which certain patterns of order are unavoidable. The standard two color graph Ramsey number concerns complete subgraphs whose edges all have the same color.",
    "sections": [
      {
        "heading": "Definition",
        "text": "For positive integers s and t, the Ramsey number is the smallest N such that every coloring of the edges of the complete graph on N vertices in red and blue contains a red complete subgraph of order s or a blue complete subgraph of order t. Equivalently, every simple graph on N vertices contains a clique of size s or an independent set of size t.",
        "formulas": [
          [
            "R(s,t)=\\min\\{N:K_N\\to(K_s,K_t)\\}",
            "<mrow><mi>R</mi><mo>(</mo><mi>s</mi><mo>,</mo><mi>t</mi><mo>)</mo><mo>=</mo><mi>min</mi><mo>{</mo><mi>N</mi><mo>:</mo><msub><mi>K</mi><mi>N</mi></msub><mo>→</mo><mo>(</mo><msub><mi>K</mi><mi>s</mi></msub><mo>,</mo><msub><mi>K</mi><mi>t</mi></msub><mo>)</mo><mo>}</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: recursive upper bound",
        "text": "Assume s and t are at least two. Choose one vertex in a complete graph having the number of vertices given by the right hand side below. Partition its neighbors according to the color of their incident edge. One class has enough vertices to apply the definition of the corresponding smaller Ramsey number. Either it already contains a complete subgraph of the required other color, or the selected vertex extends a monochromatic complete subgraph by one. This proves the bound; together with the trivial boundary cases it proves finiteness.",
        "formulas": [
          [
            "R(s,t)\\leq R(s-1,t)+R(s,t-1)",
            "<mrow><mi>R</mi><mo>(</mo><mi>s</mi><mo>,</mo><mi>t</mi><mo>)</mo><mo>≤</mo><mi>R</mi><mo>(</mo><mi>s</mi><mo>−</mo><mn>1</mn><mo>,</mo><mi>t</mi><mo>)</mo><mo>+</mo><mi>R</mi><mo>(</mo><mi>s</mi><mo>,</mo><mi>t</mi><mo>−</mo><mn>1</mn><mo>)</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example: the six vertex threshold",
        "text": "In every two coloring of a complete graph on six vertices, a chosen vertex has at least three incident edges of one color. If any edge among the three opposite endpoints has that color, it forms a triangle with the chosen vertex. Otherwise those endpoints form a triangle in the other color. On five vertices, color the edges of a five cycle red and the remaining edges blue. Both colors form five cycles, so neither contains a triangle. The lower and upper bounds coincide.",
        "formulas": [
          [
            "R(3,3)=6",
            "<mrow><mi>R</mi><mo>(</mo><mn>3</mn><mo>,</mo><mn>3</mn><mo>)</mo><mo>=</mo><mn>6</mn></mrow>"
          ]
        ]
      },
      {
        "heading": "Scope and applications",
        "text": "Ramsey theory concerns unavoidable structure under arbitrary colorings, not merely typical behavior under random colorings. Establishing existence is generally much easier than finding exact values. An upper or lower bound must not be represented as an exact Ramsey number. Hypergraph Ramsey numbers introduce additional parameters and are a distinct generalization.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Ramsey's theorem",
        "url": "https://en.wikipedia.org/wiki/Ramsey's_theorem",
        "source": "Wikipedia"
      },
      {
        "name": "Ramsey number",
        "url": "https://en.wikipedia.org/wiki/Ramsey's_theorem",
        "source": "Wikipedia"
      },
      {
        "name": "Complete graph",
        "url": "https://en.wikipedia.org/wiki/Complete_graph",
        "source": "Wikipedia"
      },
      {
        "name": "Clique (graph theory)",
        "url": "https://en.wikipedia.org/wiki/Clique_(graph_theory)",
        "source": "Wikipedia"
      },
      {
        "name": "Independent set (graph theory)",
        "url": "https://en.wikipedia.org/wiki/Independent_set_(graph_theory)",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--extremal-graph-theory--ramsey-s-theorem--ramsey-number",
        "name": "Ramsey number",
        "file": "ramsey-number.html"
      },
      {
        "id": "combinatorics--ramsey-theory--ramsey-s-theorem--ramsey-number",
        "name": "Ramsey number",
        "file": "ramsey-number--ramsey-s-theorem.html"
      },
      {
        "id": "combinatorics--ramsey-theory--ramsey-number",
        "name": "Ramsey number",
        "file": "ramsey-number--ramsey-theory.html"
      }
    ]
  },
  {
    "title": "Möbius inversion",
    "intro": "Möbius inversion recovers a function from cumulative sums over divisors of an integer or, more generally, over a partially ordered set. It is a powerful algebraic form of inclusion exclusion.",
    "sections": [
      {
        "heading": "Definition",
        "text": "The number theoretic Möbius function equals one at one, zero when an integer is divisible by the square of a prime, and otherwise has sign determined by the parity of the number of distinct prime factors. Its divisor sum is one at one and zero at every larger integer. The last assertion follows by summing alternating signs over all subsets of the distinct prime factors.",
        "formulas": [
          [
            "\\sum_{d\\mid n}\\mu(d)=\\begin{cases}1,&n=1,\\\\0,&n>1.\\end{cases}",
            "<mrow><munder><mo>∑</mo><mrow><mi>d</mi><mo>|</mo><mi>n</mi></mrow></munder><mi>μ</mi><mo>(</mo><mi>d</mi><mo>)</mo><mo>=</mo><mo>{</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mi>n</mi><mo>=</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mi>n</mi><mo>&gt;</mo><mn>1</mn></mtd></mtr></mtable></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: inversion under divisibility",
        "text": "Suppose F at a positive integer is the sum of f over its positive divisors. Multiply the values of F at complementary divisors by the Möbius function and sum. Reordering the two finite divisor sums gives the Möbius divisor sum as the coefficient of each value of f. Every coefficient vanishes except the coefficient of f at the original argument, which is one.",
        "formulas": [
          [
            "F(n)=\\sum_{d\\mid n}f(d)\\quad\\Longleftrightarrow\\quad f(n)=\\sum_{d\\mid n}\\mu(d)F(n/d)",
            "<mrow><mi>F</mi><mo>(</mo><mi>n</mi><mo>)</mo><mo>=</mo><munder><mo>∑</mo><mrow><mi>d</mi><mo>|</mo><mi>n</mi></mrow></munder><mi>f</mi><mo>(</mo><mi>d</mi><mo>)</mo><mo>⇔</mo><mi>f</mi><mo>(</mo><mi>n</mi><mo>)</mo><mo>=</mo><munder><mo>∑</mo><mrow><mi>d</mi><mo>|</mo><mi>n</mi></mrow></munder><mi>μ</mi><mo>(</mo><mi>d</mi><mo>)</mo><mi>F</mi><mo>(</mo><mi>n</mi><mo>/</mo><mi>d</mi><mo>)</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "Euler's totient function counts positive integers up to a given integer that are relatively prime to it. The sum of the totients over all positive divisors of n is n, since integers can be classified by their greatest common divisor with n. For twelve, inversion gives twelve minus six minus four plus two, equaling four. The residues 1, 5, 7 and 11 are precisely those relatively prime to twelve.",
        "formulas": []
      },
      {
        "heading": "Generalization",
        "text": "On a locally finite partially ordered set, the Möbius function is defined as the convolution inverse of the zeta function in its incidence algebra. This formulation applies to set partitions, subspace lattices and other structures. The classical formula uses the divisibility ordering of positive integers.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Möbius inversion formula",
        "url": "https://en.wikipedia.org/wiki/M%C3%B6bius_inversion_formula",
        "source": "Wikipedia"
      },
      {
        "name": "Möbius function",
        "url": "https://en.wikipedia.org/wiki/M%C3%B6bius_function",
        "source": "Wikipedia"
      },
      {
        "name": "Incidence algebra",
        "url": "https://en.wikipedia.org/wiki/Incidence_algebra",
        "source": "Wikipedia"
      },
      {
        "name": "Dirichlet convolution",
        "url": "https://en.wikipedia.org/wiki/Dirichlet_convolution",
        "source": "Wikipedia"
      },
      {
        "name": "Euler's totient function",
        "url": "https://en.wikipedia.org/wiki/Euler's_totient_function",
        "source": "Wikipedia"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--advanced-enumeration--mobius-inversion",
        "name": "Möbius inversion",
        "file": "mobius-inversion.html"
      }
    ]
  },
  {
    "title": "Order of a projective plane",
    "intro": "The order of a finite projective plane is one less than the number of points incident with each line. This parameter determines the total point and line counts and the incidence parameters of the plane.",
    "sections": [
      {
        "heading": "Definition",
        "text": "A projective plane is a nondegenerate incidence structure in which two distinct points determine one line and two distinct lines meet at one point. Nondegeneracy requires four points, no three collinear. In a finite plane of order q, every line contains q plus one points and every point lies on q plus one lines.",
        "formulas": [
          [
            "k=r=q+1",
            "<mrow><mi>k</mi><mo>=</mo><mi>r</mi><mo>=</mo><mi>q</mi><mo>+</mo><mn>1</mn></mrow>"
          ]
        ]
      },
      {
        "heading": "Theorem: incidence parameters",
        "text": "Fix a point P. Every other point belongs to exactly one line through P. Each line through P contributes q different points other than P, and there are q plus one such lines. Counting P and all the other points yields the total. Applying the dual argument gives the number of lines. Since each pair of distinct points occurs on one line, the plane is a symmetric balanced incomplete block design.",
        "formulas": [
          [
            "v=b=1+q(q+1)=q^2+q+1,\\qquad (v,k,\\lambda)=(q^2+q+1,q+1,1)",
            "<mrow><mi>v</mi><mo>=</mo><mi>b</mi><mo>=</mo><mn>1</mn><mo>+</mo><mi>q</mi><mo>(</mo><mi>q</mi><mo>+</mo><mn>1</mn><mo>)</mo><mo>=</mo><msup><mi>q</mi><mn>2</mn></msup><mo>+</mo><mi>q</mi><mo>+</mo><mn>1</mn><mo>,</mo><mo>(</mo><mi>v</mi><mo>,</mo><mi>k</mi><mo>,</mo><mi>λ</mi><mo>)</mo><mo>=</mo><mo>(</mo><msup><mi>q</mi><mn>2</mn></msup><mo>+</mo><mi>q</mi><mo>+</mo><mn>1</mn><mo>,</mo><mi>q</mi><mo>+</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo>)</mo></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example: the Fano plane",
        "text": "For order two, each line contains three points, and three lines pass through every point. The total number of points and lines is seven. Each line contains three unordered pairs, so the seven lines collectively account for twenty one pairs, exactly the number of distinct pairs among seven points.",
        "formulas": []
      },
      {
        "heading": "Existence and limits",
        "text": "Every prime power q admits a projective plane constructed from a three dimensional vector space over the field with q elements. Its projective points are one dimensional subspaces and its projective lines are two dimensional subspaces. This construction does not prove that a plane exists for every integer q. Incidence identities are necessary, not in general sufficient for the existence of a plane.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Projective plane",
        "url": "https://en.wikipedia.org/wiki/Projective_plane",
        "source": "Wikipedia"
      },
      {
        "name": "Fano plane",
        "url": "https://en.wikipedia.org/wiki/Fano_plane",
        "source": "Wikipedia"
      },
      {
        "name": "Finite geometry",
        "url": "https://en.wikipedia.org/wiki/Finite_geometry",
        "source": "Wikipedia"
      },
      {
        "name": "Block design",
        "url": "https://en.wikipedia.org/wiki/Block_design",
        "source": "Wikipedia"
      },
      {
        "name": "Finite field",
        "url": "https://en.wikipedia.org/wiki/Finite_field",
        "source": "Wikipedia"
      },
      {
        "name": "Encyclopedia of Mathematics: Projective plane",
        "url": "https://encyclopediaofmath.org/wiki/Projective_plane",
        "source": "Encyclopedia of Mathematics"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--finite-incidence-structures--finite-projective-plane--order-of-a-projective-plane",
        "name": "Order of a projective plane",
        "file": "order-of-a-projective-plane.html"
      },
      {
        "id": "mathematics--geometry--finite-geometry--finite-projective-plane--order-of-a-projective-plane",
        "name": "Order of a projective plane",
        "file": "order-of-a-projective-plane--finite-projective-plane.html"
      }
    ]
  },
  {
    "title": "Desarguesian plane",
    "intro": "A Desarguesian projective plane is a projective plane in which Desargues's theorem holds. Its incidence structure has an algebraic representation using homogeneous coordinates over a division ring.",
    "sections": [
      {
        "heading": "Definition: Desargues's property",
        "text": "Consider two nondegenerate triangles for which the lines joining corresponding vertices meet at a common point. Desargues's theorem asserts that, when their corresponding side intersections are defined, those intersections lie on one line. A projective plane satisfying this property for all such configurations is Desarguesian.",
        "formulas": []
      },
      {
        "heading": "Coordinatization theorem",
        "text": "A Desarguesian projective plane can be represented as the projective plane of a division ring, with the appropriate left or right coordinate convention. Conversely the plane constructed over a division ring satisfies Desargues's theorem. In the finite case, Wedderburn's little theorem ensures that the division ring is a commutative finite field. Hence the finite Desarguesian plane has prime power order.",
        "formulas": [
          [
            "\\operatorname{PG}(2,q),\\qquad q=p^h,\\quad p\\ \\text{prime},\\ h\\geq1",
            "<mrow><mi>PG</mi><mo>(</mo><mn>2</mn><mo>,</mo><mi>q</mi><mo>)</mo><mo>,</mo><mi>q</mi><mo>=</mo><msup><mi>p</mi><mi>h</mi></msup><mo>,</mo><mi>p</mi><mtext> prime</mtext><mo>,</mo><mi>h</mi><mo>≥</mo><mn>1</mn></mrow>"
          ]
        ]
      },
      {
        "heading": "Worked example",
        "text": "The Fano plane is the projective plane over the field of two elements. Its seven nonzero triples represent seven different projective points because the only nonzero scalar is one. For instance, the first two coordinate basis vectors and their sum are collinear: all three lie in their common two dimensional span.",
        "formulas": []
      },
      {
        "heading": "Applications and distinctions",
        "text": "Desarguesian planes provide explicit algebraic constructions of symmetric designs and incidence codes. Not every abstract projective plane is Desarguesian; the incidence axioms alone do not guarantee coordinatization by a division ring. Finite Desarguesian planes of the same order are isomorphic, whereas non Desarguesian examples exist for some orders.",
        "formulas": []
      }
    ],
    "refs": [
      {
        "name": "Desarguesian plane",
        "url": "https://en.wikipedia.org/wiki/Desarguesian_plane",
        "source": "Wikipedia"
      },
      {
        "name": "Desargues's theorem",
        "url": "https://en.wikipedia.org/wiki/Desargues's_theorem",
        "source": "Wikipedia"
      },
      {
        "name": "Projective plane",
        "url": "https://en.wikipedia.org/wiki/Projective_plane",
        "source": "Wikipedia"
      },
      {
        "name": "Division ring",
        "url": "https://en.wikipedia.org/wiki/Division_ring",
        "source": "Wikipedia"
      },
      {
        "name": "Wedderburn's little theorem",
        "url": "https://en.wikipedia.org/wiki/Wedderburn's_little_theorem",
        "source": "Wikipedia"
      },
      {
        "name": "Encyclopedia of Mathematics: Projective plane",
        "url": "https://encyclopediaofmath.org/wiki/Projective_plane",
        "source": "Encyclopedia of Mathematics"
      }
    ],
    "targets": [
      {
        "id": "combinatorics--finite-incidence-structures--finite-projective-plane--desarguesian-plane",
        "name": "Desarguesian plane",
        "file": "desarguesian-plane.html"
      },
      {
        "id": "mathematics--geometry--finite-geometry--finite-projective-plane--desarguesian-plane",
        "name": "Desarguesian plane",
        "file": "desarguesian-plane--finite-projective-plane.html"
      },
      {
        "id": "mathematics--geometry--finite-geometry--desarguesian-plane",
        "name": "Desarguesian plane",
        "file": "desarguesian-plane--finite-geometry.html"
      }
    ]
  }
];
const index=new Map();for(const article of records)for(const target of article.targets)index.set(target.id,{article,target});
const seen=new Set();let added=0;
function visit(n,parentId){
 const stem=String(n.name).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'topic';
 const base=n.id||(parentId?parentId+'--'+stem:stem);let id=base,serial=2;while(seen.has(id))id=base+'-'+serial++;seen.add(id);
 const match=index.get(id);
 if(match&&n.name===match.target.name&&!n.url&&!n.paragraphs?.length&&!n.editorial){
  const {article,target}=match;
  n.editorial={title:article.title,intro:article.intro,sections:article.sections,refs:article.refs};
  n.paragraphs=[article.intro,...article.sections.map(s=>s.text)];n.editorialAdded=true;n.codexFile=target.file;added++;
 }
 for(const child of n.children||[])visit(child,id);
}
for(const root of window.KNOWLEDGEBASE||[])visit(root,null);
const prior=window.KNOWLEDGEBASE_EDITORIAL||{};
window.KNOWLEDGEBASE_EDITORIAL={batch:3,uniqueArticles:(prior.uniqueArticles||0)+records.length,added:(prior.added||0)+added,expanded:prior.expanded||0};
})();
