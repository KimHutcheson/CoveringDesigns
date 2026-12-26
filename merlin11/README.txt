MERLIN 11 | Configurable New Zealand Lotto simulator and general Pick n from K engine

Open index.html via a static HTTP server or GitHub Pages. To run locally:
  python -m http.server 8000
  Open http://localhost:8000/

Browser workflow
The left-hand ticket grid supports entry, editing by clicking a row, validation, selection, deletion, copy and paste. Paste lines as MAIN | PB | STRIKE; omit the Strike field to use the first submitted main numbers in their submitted order. The pad creates base sets for full wheels (8, 9, 10, 11 or custom). A randomized independent equal-size control is regenerated whenever set A changes. Generate new controls without changing A. Configure game play and simulation count, start draw, seed and update delay, then run. The worker evaluates every draw and all tickets. The display does not show every intermediate draw. Stop retains partial results; reset clears counters. Simulations start fresh, not appended to previous runs.

Rules
Default profile follows the user's specified 13 September 2026 profile: n=6, K=40, bonus from remaining 34, independent PB 1..14, Strike first four raw positions. Lotto matches are unordered, Strike matches positions. Payouts are illustrative, configurable fixed amounts, not official current prizes. Powerball is the add-on cost (0.80); total Lotto+PB is 1.50. The exact theoretical probabilities are based on the configured rules. A division is mutually exclusive within its own game; separate games can both pay. A Strike ticket is encoded alongside each Lotto line; no real ticket purchase. The theoretical return assumes the configured fixed prize amounts and ignores jackpot sharing. Actual game minimum purchase requirements and pari-mutuel prize variations are not enforced. This is a simulator.

Configuration
merlin.ini is the shared format. For the browser, choose Load INI to load from your device, or edit on the Configuration tab and Apply INI. Save INI exports changes. Reloading the page returns defaults. General profile supports n=1..12, K=2..99, bonus optional, PB pool 0..99, Strike positions 0..n; custom rule rows use matches,bonus status (0 absent, 1 present, * either). Maximum 50,000 lines; large runs can take substantial time. The Python CLI uses its adjacent merlin.ini by default. It uses Python's random.Random, whereas browser uses seeded Mulberry32, so equal seeds are reproducible within each environment but not cross-engine identical.

Python
  python MERLIN.py --odds
  python MERLIN.py --draws 1000 --quick-picks 10
  python MERLIN.py --draws 1000 --wheel 1 2 3 4 5 6 7 8
  python MERLIN.py --tickets tickets.txt --start 3000 --draws 10000
