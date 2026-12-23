(() => {
  "use strict";
  const byId = id => document.getElementById(id);

  // Keep the full chapter tree available without pushing the article off small screens.
  const chapters = byId("chapters");
  const menu = byId("chaptersButton");
  const compact = window.matchMedia("(max-width: 780px)");
  function showChapters(open) {
    chapters.hidden = !open;
    menu.setAttribute("aria-expanded", String(open));
  }
  function layout() {
    menu.hidden = !compact.matches;
    showChapters(!compact.matches);
  }
  layout();
  compact.addEventListener("change", layout);
  menu.addEventListener("click", () => {
    showChapters(chapters.hidden);
    if (!chapters.hidden) byId("chapterSearch").focus();
  });
  chapters.addEventListener("keydown", event => {
    if (event.key === "Escape" && compact.matches) {
      showChapters(false);
      menu.focus();
    }
  });

  // Construct an example with exactly r hits. Only the count matters for the odds.
  const line = [4, 6, 19, 23, 26, 34];
  const hitOrder = [19, 6, 34, 23, 4, 26];
  const misses = [11, 28, 38, 2, 31, 15];
  const number = n => String(n).padStart(2, "0");
  const format = n => n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  const buttons = [...byId("picker").querySelectorAll("button")];

  function choose(n, k) {
    let ways = 1;
    for (let i = 1; i <= k; i++) ways = ways * (n - i + 1) / i;
    return ways;
  }
  const total = choose(40, 6);
  const counts = Array.from({ length: 7 }, (_, r) => choose(6, r) * choose(34, 6 - r));

  function renderRow(id, values, hits) {
    Array.from(byId(id).children).forEach((ball, i) => {
      ball.textContent = number(values[i]);
      ball.classList.toggle("hit", hits.includes(values[i]));
    });
  }

  function report(id, label, count) {
    byId(id + "-label").textContent = label;
    byId(id + "-rate").textContent = (100 * count / total).toFixed(6) + "%";
    byId(id + "-count").textContent = format(count) + (count === 1 ? " draw" : " draws");
    byId(id + "-odds").textContent = count === total ? "Certain" : "1 in " + format(total / count);
  }

  function setMatches(r) {
    const hits = hitOrder.slice(0, r).sort((a, b) => a - b);
    const draw = hits.concat(misses.slice(0, 6 - r)).sort((a, b) => a - b);
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === r)));
    renderRow("line", line, hits);
    renderRow("draw", draw, hits);
    byId("match-summary").textContent =
      "Your line is " + line.map(number).join(", ") + ". The sample draw is " +
      draw.map(number).join(", ") + ". Matching numbers: " +
      (hits.map(number).join(", ") || "none") + ".";
    report("exact", "Exactly " + r, counts[r]);
    report("tail", "At least " + r, counts.slice(r).reduce((sum, count) => sum + count, 0));
  }

  buttons.forEach((button, r) => button.addEventListener("click", () => setMatches(r)));
  byId("picker").hidden = false;
  byId("try-it").hidden = false;
})();
