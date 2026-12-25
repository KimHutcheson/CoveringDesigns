(() => {
"use strict";
const root=window.MATH_TREE;if(!root)return;
const byId=new Map(), ui=new Map(), branchIds=new Set(), rootIDs=["n0002","n3278","n3967"], roots=["pureTree","appliedTree","historyTree"];
const el=id=>document.getElementById(id), search=el("search"), status=el("status"), fmt=new Intl.NumberFormat("en-US"), key="mathCodexAtlasV2";
const norm=s=>s.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
let expanded=new Set(), query="", saved=null;
function index(n,parent,depth){byId.set(n.id,{n,parent,depth});if(n.children.length)branchIds.add(n.id);let count=0;for(const c of n.children)count+=1+index(c,n.id,depth+1);byId.get(n.id).count=count;return count}
index(root,null,0);
function depthSet(level){expanded=new Set([...branchIds].filter(id=>byId.get(id).depth<level));}
depthSet(2);try{const state=JSON.parse(sessionStorage.getItem(key)||"null");if(state&&Array.isArray(state.ids))expanded=new Set(state.ids.filter(x=>branchIds.has(x)));}catch{}
function save(){try{sessionStorage.setItem(key,JSON.stringify({ids:[...expanded]}));}catch{}}
function make(tag,cls,text){const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x;}
function renderNode(n){const li=make("li"), row=make("div","line"+(n.children.length?" branch":"")), control=make(n.children.length?"button":"span",n.children.length?"toggle":"leaf",n.children.length?"▸":"·"), a=make("a","node-link");
a.href=n.file;const label=make("span","node-name",n.name);a.append(label);a.title=n.name;
if(n.children.length){const count=make("span","node-count",fmt.format(byId.get(n.id).count));a.append(count);control.type="button";control.setAttribute("aria-controls","children-"+n.id);control.addEventListener("click",()=>{const open=control.getAttribute("aria-expanded")!=="true";setOpen(n.id,open);open?expanded.add(n.id):expanded.delete(n.id);if(!query)save();updateStatus();});}
else control.setAttribute("aria-hidden","true");
row.append(control,a);li.append(row);let group=null;
if(n.children.length){group=make("ul");group.id="children-"+n.id;for(const child of n.children)group.append(renderNode(child));li.append(group);}
ui.set(n.id,{li,group,control,label});return li;
}
for(let i=0;i<roots.length;i++){const list=make("ul");const n=byId.get(rootIDs[i]).n;for(const c of n.children)list.append(renderNode(c));el(roots[i]).append(list);}
function setOpen(id,open){const u=ui.get(id);if(!u?.group)return;u.group.hidden=!open;u.control.textContent=open?"▾":"▸";u.control.setAttribute("aria-expanded",String(open));u.control.setAttribute("aria-label",(open?"Collapse ":"Expand ")+byId.get(id).n.name);}
function apply(){for(const [id,u] of ui){u.li.hidden=false;u.label.textContent=byId.get(id).n.name;setOpen(id,expanded.has(id));}updateStatus();}
function updateStatus(matched){let count=0;for(const id of branchIds)if(expanded.has(id)&&ui.has(id))count++;status.textContent=matched!==undefined?fmt.format(matched)+" matching topics · ancestor paths retained":fmt.format(byId.size)+" topic pages · "+fmt.format(count)+" branches open";for(const b of document.querySelectorAll("[data-root]")){let ids=descendants(b.dataset.root);b.textContent=ids.every(id=>expanded.has(id))?"Collapse branch":"Expand branch";}}
function descendants(id){let out=[];function walk(n){if(n.children.length&&ui.has(n.id))out.push(n.id);for(const c of n.children)walk(c);}walk(byId.get(id).n);return out;}
function clear(){if(saved){expanded=saved;saved=null;}query="";search.value="";el("clear").hidden=true;apply();}
function filter(){const q=norm(search.value.trim());if(!q){clear();return;}if(!saved)saved=new Set(expanded);query=q;el("clear").hidden=false;
const visible=new Set(), matched=new Set();function includeDesc(n){visible.add(n.id);for(const c of n.children)includeDesc(c);}
for(const [id,info] of byId){if(norm(info.n.name).includes(q)){matched.add(id);includeDesc(info.n);for(let p=id;p;p=byId.get(p)?.parent)visible.add(p);}}
for(const [id,u] of ui){const n=byId.get(id).n;u.li.hidden=!visible.has(id);u.label.textContent=n.name;setOpen(id,visible.has(id)&&n.children.some(c=>visible.has(c.id)));if(matched.has(id)){const start=norm(n.name).indexOf(q);if(start>=0&&start+q.length<=n.name.length){u.label.replaceChildren(document.createTextNode(n.name.slice(0,start)),make("mark","",n.name.slice(start,start+q.length)),document.createTextNode(n.name.slice(start+q.length)));}}}
for(let i=0;i<roots.length;i++){const sec=el(roots[i]).closest(".panel");sec.hidden=!visible.has(rootIDs[i]);}updateStatus(matched.size);}
function reset(){clear();for(const p of document.querySelectorAll(".panel"))p.hidden=false;}
search.addEventListener("input",filter);search.addEventListener("keydown",e=>{if(e.key==="Escape"){reset();search.focus();}});el("clear").onclick=()=>{reset();search.focus()};
el("expand").onclick=()=>{reset();expanded=new Set(branchIds);el("depth").value="9";apply();save();};
el("collapse").onclick=()=>{reset();expanded=new Set();el("depth").value="1";apply();save();};
el("depth").onchange=e=>{reset();depthSet(Number(e.target.value));apply();save();};
for(const b of document.querySelectorAll("[data-root]"))b.onclick=()=>{reset();const ids=descendants(b.dataset.root), open=!ids.every(id=>expanded.has(id));for(const id of ids)open?expanded.add(id):expanded.delete(id);apply();save();};
search.addEventListener("input",()=>{if(!search.value.trim())for(const p of document.querySelectorAll(".panel"))p.hidden=false;});
apply();
})();
