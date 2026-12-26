# Mathematics Codex editorial completion

Baseline: repository commit `57927403252eb2fa0bf0c11b7e54caa58ca57c8a`.

The 3,545 number is the Knowledgebase portal's count of subject nodes, including branches, with neither a linked publication nor original paragraph content. It is not the 4,009-page Mathematics Codex manifest's reference-entry count. The exact baseline is preserved in [editorial-inventory.csv](editorial-inventory.csv). Every row uses the existing portal ID and URL; a unique static Codex mapping is recorded only where the normalized taxonomy paths match unambiguously. A blank mapping is not a claim that the topic does not exist in the Codex.

## Editorial batch 3

22 original subject articles, published in 29 existing standalone HTML pages and 29 corresponding portal entries. Each contains a topic-specific definition or statement, mathematical properties or theorem, proof or rationale where appropriate, worked example, applications and reading links. Displayed formulas use native MathML with a matching LaTeX source in an application/x-tex annotation and the existing equation style. Existing source research notes and published articles were not overwritten. Repeated topic occurrences retain their existing contextual navigation and share the subject article.

Portal baseline pending: 3,545. Completed: 29. Remaining: **3,516**. Static manifest: 814 articles, 323 topic overviews, 2,848 reference entries, 24 research notes; total 4,009.

| Domain | Initial pending | Batch 3 | Remaining |
|---|---:|---:|---:|
| Combinatorics | 175 | 25 | 150 |
| Emergence | 25 | 0 | 25 |
| Adaptive Complex Systems | 37 | 0 | 37 |
| Automata and Computation | 43 | 0 | 43 |
| Computer Science | 52 | 0 | 52 |
| Generative AI | 42 | 0 | 42 |
| Mathematics | 2944 | 4 | 2940 |
| Traffic Flow and Transport Engineering | 46 | 0 | 46 |
| Travel | 31 | 0 | 31 |
| Cooking | 36 | 0 | 36 |
| Psychology | 29 | 0 | 29 |
| Physics and Relativity | 22 | 0 | 22 |
| Academic Writing and Publications | 30 | 0 | 30 |
| Lost and Found | 18 | 0 | 18 |
| Research Articles and PDF Library | 15 | 0 | 15 |

## Verification

The original taxonomy and navigation files are unchanged. All 29 page shells, breadcrumb markup, unique local links, related links, page identifiers and footers were checked against the original file contents. JavaScript was syntax checked. Replaying the source taxonomy and editorial data in a JavaScript test verified that exactly 29 existing pending portal nodes switch to editorial status, leaving 3,516. All 46 unique LaTeX expressions have balanced grouping and their MathML representations pass structural nesting and arity checks. The original manifest nodes and total count remain unchanged. Live graphical browser testing and independent verification of every external reading link were not performed.

## Completion criterion

Only entries containing original subject-specific explanatory content and properly rendered symbols are counted as authored. Existing references, branch indexes, short external excerpts and stub pages must not be marked complete. The remaining baseline rows remain pending until explicitly authored and verified.
