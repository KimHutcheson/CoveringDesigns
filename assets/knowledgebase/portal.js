(()=>{
'use strict';
const $=id=>document.getElementById(id);
const data=window.KNOWLEDGEBASE||[];
const nav=$('treeNav'),main=$('mainContent'),search=$('chapterSearch'),filter=$('publishedOnly');
const nf=new Intl.NumberFormat('en-NZ');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalized=s=>String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const map=new Map(),all=[];
let maxDepth=0;
// A worklist rather than a depth-limited recursion; parent records are indexed first.
const work=data.slice().reverse().map(n=>({n,parent:null,depth:1}));
while(work.length){
 const {n,parent,depth}=work.pop();
 n.children=Array.isArray(n.children)?n.children:[];
 const stem=normalized(n.name).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'topic';
 const base=n.id||(parent?parent.id+'--'+stem:stem);let id=base,serial=2;while(map.has(id))id=base+'-'+serial++;n.id=id;
 n.parent=parent;n.depth=depth;n.path=parent?[...parent.path,n.name]:[n.name];
 n.text=normalized(n.path.join(' '));map.set(n.id,n);all.push(n);maxDepth=Math.max(maxDepth,depth);
 for(let i=n.children.length-1;i>=0;i--)work.push({n:n.children[i],parent:n,depth:depth+1});
}
for(let i=all.length-1;i>=0;i--){
 const n=all[i];n.leaves=n.children.length?n.children.reduce((sum,c)=>sum+c.leaves,0):1;
 n.published=(n.url?1:0)+n.children.reduce((sum,c)=>sum+c.published,0);
}
const leaves=all.filter(n=>!n.children.length);
const published=all.filter(n=>n.url);
const uniquePublished=[...new Map(published.map(n=>[n.url,n])).values()];
const wiki=n=>'https://en.wikipedia.org/w/index.php?search='+encodeURIComponent(n.wiki||n.name);
const route=n=>(n&&(!n.children.length&&!n.url)?'page_underway.html':'index.html')+(n?'?topic='+encodeURIComponent(n.id):'');
const label=n=>n.children.length?nf.format(n.leaves)+' subjects':n.url?'Published article':'Under development';
function anchor(n,cls='',text=n.name,forceInternal=false){
 const external=n.url&&!forceInternal;
 return '<a class="'+esc(cls)+'" href="'+esc(external?n.url:route(n))+'" data-topic="'+esc(n.id)+'" '+(external?'data-published="1" target="_blank" rel="noopener"':'')+'>'+esc(text)+'</a>';
}
const settings={
 get(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}},
 set(key,val){try{localStorage.setItem(key,JSON.stringify(val))}catch{}}
};
const savedOpen=settings.get('blogKbOpenV1',[]);
const expanded=new Set(Array.isArray(savedOpen)?savedOpen:[]);
const navEls=new Map();
const overview=document.createElement('a');overview.className='tree-overview';overview.href='index.html';overview.dataset.home='';overview.textContent='Overview';nav.appendChild(overview);
function createTree(n,container){
 if(n.children.length){
  const detail=document.createElement('details');detail.dataset.nid=n.id;detail.open=expanded.has(n.id);
  const summary=document.createElement('summary');summary.dataset.topic=n.id;summary.append(document.createTextNode(n.name));
  const num=document.createElement('span');num.className='branch-count';num.textContent=nf.format(n.leaves);num.setAttribute('aria-hidden','true');summary.append(num);
  const sub=document.createElement('div');sub.className='tree-children';
  detail.append(summary,sub);container.append(detail);
  navEls.set(n.id,{el:detail,head:summary});

  summary.addEventListener('click',()=>{
   if(!detail.open){show(n,true,false);expanded.add(n.id)}else expanded.delete(n.id);
   settings.set('blogKbOpenV1',[...expanded]);
  });
  return sub;
 }else{
  const a=document.createElement('a');a.className='leaf'+(n.url?' published':'');a.dataset.topic=n.id;a.href=n.url||route(n);
  if(n.url){a.target='_blank';a.rel='noopener';a.dataset.published='1'}
  a.title=n.name+' · '+label(n);const name=document.createElement('span');name.textContent=n.name;a.append(name);container.append(a);navEls.set(n.id,{el:a,head:a});
 }
}
const renderWork=data.slice().reverse().map(n=>({n,container:nav}));
while(renderWork.length){const {n,container}=renderWork.pop();const sub=createTree(n,container);if(sub)for(let i=n.children.length-1;i>=0;i--)renderWork.push({n:n.children[i],container:sub});}
const empty=document.createElement('p');empty.className='empty';empty.textContent='No matching subjects.';empty.hidden=true;nav.append(empty);
const legend=document.createElement('p');legend.className='status-legend';legend.textContent='● Published article   ○ Under development';nav.append(legend);
let selected=null,activeFilter=false,preSearch=null;
function activate(n,scroll){
 nav.querySelectorAll('[aria-current]').forEach(e=>e.removeAttribute('aria-current'));
 if(!n){overview.setAttribute('aria-current','page');return}
 for(let p=n.parent;p;p=p.parent){const el=navEls.get(p.id)?.el;if(el){el.open=true;if(!activeFilter)expanded.add(p.id)}}
 navEls.get(n.id)?.head.setAttribute('aria-current','page');
 if(scroll)navEls.get(n.id)?.head.scrollIntoView({block:'nearest'});
 if(!activeFilter)settings.set('blogKbOpenV1',[...expanded]);
}
function footer(){return '<footer class="footer"><a href="https://kimhutcheson.github.io/CoveringDesigns/merlin/" target="_blank" rel="noopener">MERLIN lab</a><a href="https://github.com/KimHutcheson/CoveringDesigns" target="_blank" rel="noopener">GitHub repository</a><span>Research and reference · K. L. Hutcheson, Ph.D.</span></footer>'}
function crumbs(n){let chain=[];for(let p=n;p;p=p.parent)chain.unshift(p);return '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html" data-home>Knowledgebase</a>'+chain.map((p,i)=>' <span aria-hidden="true">›</span> '+(i===chain.length-1?'<span aria-current="page">'+esc(p.name)+'</span>':anchor(p,'',p.name,true))).join('')+'</nav>'}
function metric(num,name){return '<div class="number-card"><span class="number">'+nf.format(num)+'</span><span>'+esc(name)+'</span></div>'}
function card(n,forceInternal=false){
 const external=n.url&&!forceInternal;
 const desc=n.desc||(n.children.length?'Explore '+n.children.length+' related fields and topics.':null);
 return '<a class="topic-card" data-topic="'+esc(n.id)+'" href="'+esc(external?n.url:route(n))+'" '+(external?'data-published="1" target="_blank" rel="noopener"':'')+'><h3>'+esc(n.name)+'</h3>'+(desc?'<p>'+esc(desc)+'</p>':'')+'<span class="meta">'+esc(label(n))+'</span></a>';
}
function relatedRows(ns){return '<div class="published-links">'+ns.map(n=>'<a class="published-row" data-topic="'+esc(n.id)+'" data-published="1" href="'+esc(n.url)+'" target="_blank" rel="noopener"><span>'+esc(n.name)+'</span><small>Open article</small></a>').join('')+'</div>'}
const byName=new Map(data.map(n=>[n.name,n]));
function mapBranch(title,names){return '<div class="map-branch"><h3>'+esc(title)+'</h3><div class="map-links">'+names.map(k=>byName.get(k)).filter(Boolean).map(n=>anchor(n,'',n.name,true)).join('')+'</div></div>'}
const featuredNames=['MERLIN mathematics guide','Lottery Coverage Theory','MERLIN Monte Carlo comparison lab','Interactive coverage laboratory','Binary sequence raster plots','Exact match probabilities','Lottery Science · Chapter 1','The Theorem of Calculus · Liouville’s theorem'];
const highlighted=featuredNames.map(name=>published.find(n=>n.name===name)).filter(Boolean);
function overviewPage(){
 const lottery=all.find(n=>n.name==='Lottery Mathematics');
 const design=all.find(n=>n.name==='Combinatorial Design');
 return '<p class="kicker">Research, ideas and personal interests</p><h1 class="hero-title">Knowledgebase</h1><p class="dek">An interconnected reference to mathematics, emergent systems, computation, artificial intelligence, engineering and life beyond research.</p><hr class="rule">'+
 '<div class="number-grid numbers-3">'+metric(leaves.length,'indexed subject leaves')+metric(data.length,'principal domains')+metric(uniquePublished.length,'linked articles and tools')+'</div>'+
 '<h2>Explore the knowledgebase</h2><figure class="figure tree-map" aria-label="Knowledgebase subject landscape"><div class="map-root">Knowledgebase</div><div class="map-stem"></div><div class="map-branches">'+
 mapBranch('Mathematics and systems',['Combinatorics','Mathematics','Emergence','Adaptive Complex Systems','Physics and Relativity'])+
 mapBranch('Computing and engineering',['Automata and Computation','Computer Science','Generative AI','Traffic Flow and Transport Engineering'])+
 mapBranch('Life and interests',['Travel','Cooking','Psychology','Lost and Found'])+
 mapBranch('Research and publications',['Academic Writing and Publications'])+
 '</div><figcaption>Select a subject in the diagram or expand the permanent tree on the left.</figcaption></figure>'+
 '<h2>Lottery Mathematics and MERLIN</h2><div class="callout research-path">'+anchor(data[0],'','Combinatorics',true)+' <span aria-hidden="true">›</span> '+anchor(design,'','Combinatorial Design',true)+' <span aria-hidden="true">›</span> '+anchor(lottery,'','Lottery Mathematics',true)+'<p>Every MERLIN help chapter, lottery wheel research topic, coverage design and simulation tool is indexed under this branch.</p></div>'+
 '<div class="topic-grid">'+[lottery,lottery.children[0],lottery.children[1],lottery.children.find(n=>n.name==='Software and interactive laboratories')].filter(Boolean).map(n=>card(n,true)).join('')+'</div>'+
 '<h2>Principal domains</h2><div class="topic-grid">'+data.map(n=>card(n,true)).join('')+'</div>'+
 '<h2>Published articles and interactive laboratories</h2>'+relatedRows(highlighted)+
 '<div class="reading-actions"><button type="button" id="showPublished">View all published references</button></div>'+footer();
}
function branchPage(n){
 const items=n.children;
 return crumbs(n)+'<h1 class="hero-title">'+esc(n.name)+'</h1><p class="dek">'+esc(n.desc||'Explore the subjects, research topics and related mathematical disciplines within this branch.')+'</p><hr class="rule"><div class="number-grid numbers-3">'+metric(items.length,'direct branches and topics')+metric(n.leaves,'subject leaves')+metric(n.published,'published links')+'</div>'+
 (n.url?'<div class="reading-actions"><a class="primary" href="'+esc(n.url)+'" target="_blank" rel="noopener">Read the existing article</a></div>':'')+
 '<h2>Contents</h2><div class="topic-grid">'+items.map(c=>card(c)).join('')+'</div><div class="reading-actions"><a href="'+esc(wiki(n))+'" target="_blank" rel="noopener">Find this subject on Wikipedia</a></div>'+footer();
}
function topicPage(n){
 const isLive=!!n.url;
 let related=n.parent?n.parent.children.filter(c=>c!==n).slice(0,10):[];
 let html=crumbs(n)+'<h1 class="hero-title">'+esc(n.name)+'</h1><p class="dek">'+esc(n.desc||(isLive?'A linked article or interactive tool from the existing GitHub Pages knowledgebase.':'This topic is part of the mathematical knowledgebase. Its dedicated article has not yet been published.'))+'</p><hr class="rule">';
 if(isLive)html+='<div class="callout"><p>The article is available on GitHub Pages. Open the original or preview it below without leaving this knowledgebase.</p></div><div class="reading-actions"><a class="primary" href="'+esc(n.url)+'" target="_blank" rel="noopener">Open original article</a><button type="button" id="previewArticle">Preview here</button><a href="'+esc(wiki(n))+'" target="_blank" rel="noopener">Wikipedia reference</a></div><div id="articlePreview"></div>';
 else html+='<div class="card"><div class="placeholder-icon" aria-hidden="true">∑</div><h2 style="margin:0 0 8px">Page under development</h2><p>The dedicated article for '+esc(n.name)+' is underway. You can continue exploring its parent branch or look up the subject on Wikipedia.</p><div class="reading-actions">'+(n.parent?anchor(n.parent,'primary','Browse '+n.parent.name,true):'')+'<a href="'+esc(wiki(n))+'" target="_blank" rel="noopener">Wikipedia reference</a></div></div>';
 if(related.length)html+='<h2>Related subjects</h2><div class="topic-grid">'+related.map(c=>card(c)).join('')+'</div>';
 return html+footer();
}
function show(n,push=false,scroll=true){
 selected=n||null;
 if(push){const url=route(n);if(location.pathname.split('/').pop()+location.search!==url)history.pushState({topic:n?.id||null},'',url)}
 document.title=(n?n.name:'Knowledgebase')+' | K. L. Hutcheson';
 main.innerHTML=!n?overviewPage():n.children.length?branchPage(n):topicPage(n);
 activate(n,scroll);
 if(scroll)window.scrollTo(0,0);
 $('showPublished')?.addEventListener('click',()=>{filter.checked=true;applyFilter();$('sidebar').scrollTop=0;search.focus();main.innerHTML='<p class="kicker">Published references</p><h1>Articles and laboratories</h1><p class="dek">'+nf.format(uniquePublished.length)+' distinct destinations from your GitHub Pages references.</p><hr class="rule">'+relatedRows(uniquePublished)+footer();window.scrollTo(0,0)});
 $('previewArticle')?.addEventListener('click',e=>{const frame=document.createElement('iframe');frame.className='reading-frame';frame.title=n.name+' article preview';frame.src=n.url;frame.loading='lazy';$('articlePreview').replaceChildren(frame);e.currentTarget.disabled=true;frame.scrollIntoView({block:'nearest'});});
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-topic],a[data-home]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
 if(a.hasAttribute('data-home')){e.preventDefault();show(null,true);return}
 const n=map.get(a.dataset.topic);if(!n)return;
 if(!a.dataset.published)e.preventDefault();
 show(n,true,true);
 if(n.children.length){const el=navEls.get(n.id)?.el;if(el)el.open=true;expanded.add(n.id);settings.set('blogKbOpenV1',[...expanded])}
});
function currentTopic(){return map.get(new URLSearchParams(location.search).get('topic'))||null}
window.addEventListener('popstate',()=>show(currentTopic(),false,true));
function applyFilter(){
 const terms=normalized(search.value.trim()).split(/\s+/).filter(Boolean);
 const only=filter.checked,active=!!terms.length||only;
 if(active&&!activeFilter)preSearch=new Map([...navEls].filter(([,o])=>o.el.tagName==='DETAILS').map(([k,o])=>[k,o.el.open]));
 let count=0;
 const visibility=new Map();
 for(let i=all.length-1;i>=0;i--){
  const n=all[i];const hit=terms.every(t=>n.text.includes(t));
  const direct=hit&&(!only||!!n.url);
  const vis=direct||n.children.some(c=>visibility.get(c.id));
  visibility.set(n.id,vis);
  const ui=navEls.get(n.id);ui.el.hidden=active&&!vis;
  if(!n.children.length&&vis)count++;
  if(active&&n.children.length&&vis)ui.el.open=true;
 }
 if(!active&&activeFilter&&preSearch){for(const [k,open] of preSearch)navEls.get(k).el.open=open;preSearch=null}
 activeFilter=active;
 empty.hidden=!!count;
 $('searchStatus').textContent=active?nf.format(count)+' matching subjects':nf.format(leaves.length)+' subjects';
}
let debounce;
search.addEventListener('input',()=>{clearTimeout(debounce);debounce=setTimeout(applyFilter,90)});
filter.addEventListener('change',applyFilter);
function setAll(open){for(const [id,o] of navEls)if(o.el.tagName==='DETAILS'&&!o.el.hidden){o.el.open=open;if(!activeFilter){if(open)expanded.add(id);else expanded.delete(id)}}if(!activeFilter)settings.set('blogKbOpenV1',[...expanded])}
$('expandAll').addEventListener('click',()=>setAll(true));
$('collapseAll').addEventListener('click',()=>setAll(false));
function theme(t){document.documentElement.dataset.theme=t;const toggle=$('themeToggle');toggle.setAttribute('aria-pressed',String(t==='dark'));toggle.innerHTML=t==='dark'?'◐ <span>Light theme</span>':'◐ <span>Dark theme</span>';try{localStorage.setItem('merlinThemeV1',t)}catch{}}
theme(document.documentElement.dataset.theme==='dark'?'dark':'light');
$('themeToggle').addEventListener('click',()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
function resize(w){w=Math.max(250,Math.min(580,Math.min(window.innerWidth*.48,w)));document.documentElement.style.setProperty('--nav-width',w+'px');settings.set('blogKbWidthV1',w)}
const handle=$('resizeHandle'),oldWidth=settings.get('blogKbWidthV1',318);
if(window.innerWidth>780)resize(oldWidth);
let dragging=false;
handle.addEventListener('pointerdown',e=>{if(window.innerWidth<=780)return;dragging=true;handle.setPointerCapture(e.pointerId);document.body.style.userSelect='none'});
handle.addEventListener('pointermove',e=>{if(dragging)resize(e.clientX)});
handle.addEventListener('pointerup',()=>{dragging=false;document.body.style.userSelect=''});
handle.addEventListener('pointercancel',()=>{dragging=false;document.body.style.userSelect=''});
handle.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();resize($('sidebar').offsetWidth+(e.key==='ArrowLeft'?-16:16))}});
window.addEventListener('resize',()=>{if(window.innerWidth<=780)document.documentElement.style.removeProperty('--nav-width');else resize(settings.get('blogKbWidthV1',318))});
applyFilter();show(currentTopic(),false,false);
})();
