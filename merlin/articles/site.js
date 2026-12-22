(()=>{
const groups=[
 {title:"Mathematical foundations",items:[
  ["Pick n from K","pick-n-from-k.html"],["Drawing without replacement","without-replacement.html"],["Exact match probabilities","match-probabilities.html"],["The Bonus Ball","bonus-ball.html"],["Separate and ordered draws","independent-draws.html"]
 ]},
 {title:"Wheels and coverage",items:[
  ["Ticket and wheel anatomy","wheel-anatomy.html"],["Full and reduced systems","full-reduced.html"],["Covering designs","covering-designs.html"],["IF X THEN Y guarantees","guarantees.html"],["Coverage measures","coverage.html"],["Overlap between lines","overlap.html"],["Families of wheel designs","design-families.html"]
 ]},
 {title:"Statistics and computation",items:[
  ["Statistics and expected value","statistics.html"],["Monte Carlo verification","monte-carlo.html"],["Binary sequence raster plots","binary-sequence-raster.html"],["Computational complexity","complexity.html"],["Optimization methods","optimization.html"],["Exact certification","certification.html"]
 ]},
 {title:"Worked examples and claims",items:[
  ["Seven number ticket anatomy","ticket-anatomy.html"],["Reading winning claims","claims.html"]
 ]}
];
const page=document.body.dataset.page||"overview";
const isOverview=page==="overview";
const prefix=isOverview?"articles/":"";
const nav=document.getElementById("treeNav");
const search=document.getElementById("chapterSearch");
const overviewLink=document.createElement("a");
overviewLink.className="tree-overview";overviewLink.href=isOverview?"help.html":"../help.html";overviewLink.textContent="Overview";
if(isOverview)overviewLink.setAttribute("aria-current","page");
nav.appendChild(overviewLink);
for(const group of groups){
 const details=document.createElement("details");details.open=true;
 const summary=document.createElement("summary");summary.textContent=group.title;details.appendChild(summary);
 const children=document.createElement("div");children.className="tree-children";
 for(const [title,file] of group.items){
  const link=document.createElement("a");link.href=prefix+file;link.textContent=title;
  if(page===file.replace(/\.html$/,""))link.setAttribute("aria-current","page");
  link.dataset.searchText=(group.title+" "+title).toLocaleLowerCase();children.appendChild(link);
 }
 details.appendChild(children);nav.appendChild(details);
}
const back=document.getElementById("merlinBack");
if(back)back.href=isOverview?"index.html":"../index.html";
const toggle=document.getElementById("themeToggle");
function setTheme(value){document.documentElement.dataset.theme=value;if(toggle){toggle.setAttribute("aria-pressed",String(value==="dark"));toggle.setAttribute("aria-label",value==="dark"?"Switch to light theme":"Switch to dark theme");toggle.innerHTML=value==="dark"?"◐ <span>Light theme</span>":"◐ <span>Dark theme</span>"}}
let saved="light";try{saved=localStorage.getItem("merlinThemeV1")==="dark"?"dark":"light"}catch(e){}
setTheme(saved);
toggle?.addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="dark"?"light":"dark";setTheme(next);try{localStorage.setItem("merlinThemeV1",next)}catch(e){}});
search?.addEventListener("input",()=>{const q=search.value.trim().toLocaleLowerCase();for(const item of nav.querySelectorAll(".tree-children a"))item.classList.toggle("hidden-by-search",Boolean(q)&&!item.dataset.searchText.includes(q));for(const group of nav.querySelectorAll("details")){const visible=[...group.querySelectorAll(".tree-children a")].some(a=>!a.classList.contains("hidden-by-search"));group.classList.toggle("hidden-by-search",Boolean(q)&&!visible);if(q&&visible)group.open=true}});
})();