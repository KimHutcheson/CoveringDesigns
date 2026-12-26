(() => {
  "use strict";
  const groups = [
    {title:"Using MERLIN", items:[
      ["Using the comparison lab","@quick-start"], ["Ticket controls","@ticket-controls"]
    ]},
    {title:"Mathematical foundations",items:[
      ["Pick n from K","pick-n-from-k.html"],["Drawing without replacement","without-replacement.html"],["Exact match probabilities","match-probabilities.html"],["The Bonus Ball","bonus-ball.html"],["Separate and ordered draws","independent-draws.html"]
    ]},
    {title:"Wheels and coverage",items:[
      ["Ticket and wheel anatomy","wheel-anatomy.html"],["Full and reduced Lotto wheels","full-and-reduced-lotto-wheels.html"],["Covering designs","covering-designs.html"],["IF X THEN Y guarantees","guarantees.html"],["Coverage measures","coverage.html"],["Overlap between lines","overlap.html"],["Families of wheel designs","design-families.html"]
    ]},
    {title:"Statistics and computation",items:[
      ["Statistics and expected value","statistics.html"],["Monte Carlo verification","monte-carlo.html"],["Binary sequence raster plots","binary-sequence-raster.html"],["Computational complexity","complexity.html"],["Optimization methods","optimization.html"],["Exact certification","certification.html"]
    ]},
    {title:"Worked examples and claims",items:[
      ["Seven number ticket anatomy","ticket-anatomy.html"],["Reading winning claims","claims.html"]
    ]}
  ];
  const byId = id => document.getElementById(id);
  const page = document.body.dataset.page || "overview";
  const isOverview = page === "overview";
  const prefix = isOverview ? "articles/" : "";
  const helpHref = isOverview ? "help.html" : "../help.html";
  const nav = byId("treeNav"), search = byId("chapterSearch"), status = byId("chapterStatus");
  if (!nav) return;
  const stateKey = "merlinHelpTreeLightV1";
  let remembering = true;
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(stateKey) || "{}"); } catch (_) {}
  const branches = [], links = [];
  const overview = document.createElement("a");
  overview.className = "tree-overview"; overview.href = helpHref; overview.textContent = "Help overview";
  nav.append(overview);
  function activeLocation() {
    const hash = isOverview ? location.hash.slice(1) : "";
    if (isOverview && !hash) overview.setAttribute("aria-current","page");
    else overview.removeAttribute("aria-current");
    for (const link of links) {
      const key = link.dataset.page;
      if (isOverview && key.startsWith("@") && key.slice(1) === hash) link.setAttribute("aria-current","location");
      else if (!isOverview && key === page) link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    }
  }
  function save() {
    if (!remembering) return;
    saved = Object.fromEntries(branches.map(b=>[b.title,b.element.open]));
    try { sessionStorage.setItem(stateKey, JSON.stringify(saved)); } catch (_) {}
  }
  for (const group of groups) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = group.title; details.append(summary);
    const children = document.createElement("div"); children.className = "tree-children";
    let containsCurrent = false;
    for (const [title, file] of group.items) {
      const link = document.createElement("a");
      const anchor = file.startsWith("@");
      const key = anchor ? file : file.replace(/\.html$/, "");
      link.href = anchor ? helpHref + "#" + file.slice(1) : prefix + file;
      link.textContent = title; link.dataset.page = key;
      link.dataset.searchText = (group.title + " " + title).toLocaleLowerCase();
      if (key === page || (isOverview && anchor && file.slice(1) === location.hash.slice(1))) containsCurrent = true;
      links.push(link); children.append(link);
    }
    details.open = containsCurrent || saved[group.title] !== false;
    details.append(children); nav.append(details);
    branches.push({title:group.title,element:details,children});
    details.addEventListener("toggle", () => { if (!search.value.trim()) save(); });
  }
  activeLocation();
  window.addEventListener("hashchange",activeLocation);
  function report(n) { status.textContent = n + (n === 1 ? " topic" : " topics"); }
  function filter() {
    const q = search.value.trim().toLocaleLowerCase();
    remembering = !q;
    let matches = 0;
    for (const link of links) {
      const match = !q || link.dataset.searchText.includes(q);
      link.classList.toggle("hidden-by-search",!match);
      if (match) matches++;
    }
    for (const branch of branches) {
      const visible = Array.from(branch.children.children).some(a => !a.classList.contains("hidden-by-search"));
      branch.element.classList.toggle("hidden-by-search",!!q && !visible);
      if(q && visible) branch.element.open = true;
      if(!q) branch.element.open = saved[branch.title] !== false || !!branch.children.querySelector('[aria-current]');
    }
    report(matches);
  }
  function all(open) {
    search.value = "";
    remembering = true;
    for (const link of links) link.classList.remove("hidden-by-search");
    for (const branch of branches) {
      branch.element.classList.remove("hidden-by-search"); branch.element.open = open; saved[branch.title] = open;
    }
    report(links.length); save();
  }
  byId("expandAll").addEventListener("click",()=>all(true));
  byId("collapseAll").addEventListener("click",()=>all(false));
  search.addEventListener("input",filter);
  search.addEventListener("keydown",e=>{ if(e.key==="Escape" && search.value){ search.value=""; filter(); e.stopPropagation(); }});
  report(links.length);
  // Mobile chapter drawer shared by all chapters. It never changes the lab's theme.
  const chapters = byId("chapters"), menu = byId("chaptersButton");
  const compact = window.matchMedia("(max-width: 780px)");
  function showChapters(open) {
    chapters.hidden = !open;
    menu.setAttribute("aria-expanded",String(open));
    menu.textContent = open ? "Hide contents" : "Contents";
  }
  function layout() {
    menu.hidden = !compact.matches;
    showChapters(!compact.matches);
  }
  layout(); compact.addEventListener("change",layout);
  menu.addEventListener("click",()=>{
    showChapters(chapters.hidden);
    if(!chapters.hidden) search.focus();
  });
  chapters.addEventListener("keydown",e=>{
    if(e.key==="Escape" && compact.matches && !e.defaultPrevented){showChapters(false); menu.focus();}
  });
})();
