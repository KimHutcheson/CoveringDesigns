# MERLIN | Wheel vs Quick Pick Comparison Lab

**K. L. Hutcheson, Ph.D.**

[Live comparison lab](https://kimhutcheson.github.io/CoveringDesigns/merlin/) · [Full user and mathematical guide](https://kimhutcheson.github.io/CoveringDesigns/merlin/help.html)

## Operating the lab

Choose a pool of 7 to 40 numbers, choose Full combinatorial wheel or Reduced sample of unique lines, then Generate matched tickets. Both sides use the same number of ticket lines and the same simulated draw sequence. Built-in reduced samples are not optimized designs; certify any proposed guarantee using Exact coverage only.

In Matched ticket sets, **Couple scrollbars** is checked by default. Vertically scroll either list by mouse, scrollbar or keyboard and the other follows. Clear the checkbox for independent scrolling. Rechecking it aligns Quick Pick to the Wheel. Both lists use the same 20-line page controls. The checkbox controls vertical movement only; it does not affect tickets, draws or simulation.

Use Edit or Paste lines to change tickets. Importing a Wheel updates the common count; Quick Pick imports must match that count. Regenerate Quick Pick changes only the baseline. Use Save experiment and Load experiment for portable JSON configuration backups, and Export CSV for reported results.

## Appearance and accessibility

Use Light theme / Dark theme in either the lab or help header. Both pages share the browser preference. Theme changes do not regenerate tickets. The controls, tables, dialogs, results and scrollbars use theme-specific colors. Both lists can receive keyboard focus; standard checkbox and button controls support keyboard navigation. The supplied LOTTOLAB / MERLIN artwork is embedded directly in both pages so the standalone lab retains the banner. The guide uses a 210 mm A4 portrait backdrop and an A4 print stylesheet; the wider lab preserves side-by-side ticket comparison.

Local storage keys:

| Key | Purpose |
| --- | --- |
| merlinThemeV1 | Light or dark theme |
| merlinCoupleScrollV1 | Coupled or independent vertical scrolling |
| merlinExperimentV2 | Current experiment configuration |

If storage is unavailable, default to light theme and coupled scrolling. Download the experiment JSON to retain the setup independently of local storage. Simulation results must be generated again after reopening an experiment.

## Files and deployment

* `index.html`: standalone application, including styles, ticket and scoring algorithms, exact coverage engine, worker source and interface code.
* `help.html`: searchable user guide, mathematical foundations and control reference.

No runtime library dependencies or build step are required. GitHub Pages serves these files from the main branch, in the `merlin/` directory. Changes to the HTML files deploy through the repository's Pages workflow.

## Regression checks

Verify equal ticket counts under generation, regeneration, edits, imports and pages; scroll both lists with coupling checked; uncheck and confirm independent scrolling; recheck and confirm alignment; refresh and confirm preferences persist; switch between the lab and Help in both themes; check controls at desktop and narrow widths; run exact coverage with an 8-number full wheel and IF 4 THEN 4 (expected 70 covered local subsets of 70, 70 of 91,390 global 4-subsets); run reproducible Monte Carlo comparisons for all three game profiles; check JSON save/load and CSV export; confirm the browser reports no JavaScript errors.

The simulated payouts are editable assumptions, not predictions of current dividends, and no design changes the marginal probability of an individual uniform lottery line.

## Knowledgebase supplement

[Binary Sequence Raster Plots](https://kimhutcheson.github.io/CoveringDesigns/merlin/articles/binary-sequence-raster.html) adds a formal treatment of streaks, an exact longest-run calculator and a simulated Pick 6 from 40 incidence matrix. The shared academic style includes bundled TeX Gyre Schola text and math webfonts, with attribution and license in `../assets/fonts/`.
