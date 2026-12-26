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
 n.text=normalized(n.path.join(' ')+' '+(n.desc||'')+' '+(n.paragraphs||[]).join(' ')+' '+(n.editorial?.sections||[]).map(s=>s.heading+' '+s.text).join(' '));map.set(n.id,n);all.push(n);maxDepth=Math.max(maxDepth,depth);
 for(let i=n.children.length-1;i>=0;i--)work.push({n:n.children[i],parent:n,depth:depth+1});
}
for(let i=all.length-1;i>=0;i--){
 const n=all[i];n.leaves=n.children.length?n.children.reduce((sum,c)=>sum+c.leaves,0):1;
 n.published=(n.url||n.paragraphs?.length?1:0)+n.children.reduce((sum,c)=>sum+c.published,0);
}
// Include the nearest distinguishing ancestors for repeated subject names.
const titleGroups=new Map();
for(const n of all){
 const key=normalized(n.name);
 if(!titleGroups.has(key))titleGroups.set(key,[]);
 titleGroups.get(key).push(n);
}
const usedTitles=new Set(['knowledgebase','editorial coverage']);
for(const group of titleGroups.values()){
 for(const n of group){
  let label=n.name;
  if(group.length>1){
   for(let depth=2;depth<=n.path.length;depth++){
    const suffix=n.path.slice(-depth).join(' › ');
    label=n.name+' — '+n.path.slice(-depth,-1).join(' › ');
    if(!group.some(other=>other!==n && normalized(other.path.slice(-depth).join(' › '))===normalized(suffix)))break;
   }
  }
  n.pageTitle=label;
  let number=2;
  while(usedTitles.has(normalized(n.pageTitle)))n.pageTitle=label+' ('+(number++)+')';
  usedTitles.add(normalized(n.pageTitle));
 }
}
const leaves=all.filter(n=>!n.children.length);
const published=all.filter(n=>n.url);
const populated=all.filter(n=>n.paragraphs?.length);
const editorial=all.filter(n=>n.editorial);
const pending=all.filter(n=>!n.url&&!n.paragraphs?.length);
const queueSize=80;
let queuePage=0,queueDomain='';
const uniquePublished=[...new Map(published.map(n=>[n.url,n])).values()];
const wiki=n=>'https://en.wikipedia.org/w/index.php?search='+encodeURIComponent(n.wiki||n.name);
const route=n=>'index.html'+(n?'?topic='+encodeURIComponent(n.id):'');
const label=n=>n.children.length?nf.format(n.leaves)+' subjects'+(n.editorial?' · Article':''):n.url?'Linked publication':n.editorial?'Original article':n.paragraphs?.length?'Research article':'Reference entry';
function anchor(n,cls='',text=n.name,forceInternal=false){
 const external=false;
 return '<a class="'+esc(cls)+'" href="'+esc(external?n.url:route(n))+'" data-topic="'+esc(n.id)+'" '+(external?'data-published="1" target="_blank" rel="noopener"':'')+'>'+esc(text)+'</a>';
}
const settings={
 get(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}},
 set(key,val){try{localStorage.setItem(key,JSON.stringify(val))}catch{}}
};
const savedOpen=settings.get('blogKbOpenV2',[]);
const expanded=new Set(Array.isArray(savedOpen)?savedOpen:[]);
const navEls=new Map();
const overview=document.createElement('a');overview.className='tree-overview';overview.href='index.html';overview.dataset.home='';overview.textContent='Overview';nav.appendChild(overview);
function createTree(n,container){
 if(n.children.length){
  const detail=document.createElement('details');detail.dataset.nid=n.id;detail.open=expanded.has(n.id);
  const summary=document.createElement('summary');summary.dataset.topic=n.id;const title=document.createElement('span');title.className='node-title';title.textContent=n.name;summary.append(title);summary.title=n.name+' · '+(n.editorial?'Original article':n.paragraphs?.length?'Research article':n.url?'Linked publication':'Branch index');
  const num=document.createElement('span');num.className='branch-count';num.textContent=nf.format(n.leaves);num.setAttribute('aria-hidden','true');summary.append(num);
  const sub=document.createElement('div');sub.className='tree-children';
  detail.append(summary,sub);container.append(detail);
  navEls.set(n.id,{el:detail,head:summary});

  summary.addEventListener('click',()=>{
   if(!detail.open){show(n,true,false);expanded.add(n.id)}else expanded.delete(n.id);
   settings.set('blogKbOpenV2',[...expanded]);
  });
  return sub;
 }else{
  const a=document.createElement('a');a.className='leaf'+(n.url||n.paragraphs?.length?' published':'');a.dataset.topic=n.id;a.href=route(n);
  
  a.title=n.name+' · '+label(n);const name=document.createElement('span');name.className='node-title';name.textContent=n.name;a.append(name);container.append(a);navEls.set(n.id,{el:a,head:a});
 }
}
const renderWork=data.slice().reverse().map(n=>({n,container:nav}));
while(renderWork.length){const {n,container}=renderWork.pop();const sub=createTree(n,container);if(sub)for(let i=n.children.length-1;i>=0;i--)renderWork.push({n:n.children[i],container:sub});}
const empty=document.createElement('p');empty.className='empty';empty.textContent='No matching subjects.';empty.hidden=true;nav.append(empty);
const legend=document.createElement('p');legend.className='status-legend';legend.textContent='● Article or application   ○ Reference entry';nav.append(legend);
let selected=null,activeFilter=false,preSearch=null;
function activate(n,scroll){
 nav.querySelectorAll('[aria-current]').forEach(e=>e.removeAttribute('aria-current'));
 if(!n){overview.setAttribute('aria-current','page');return}
 for(let p=n.parent;p;p=p.parent){const el=navEls.get(p.id)?.el;if(el){el.open=true;if(!activeFilter)expanded.add(p.id)}}
 navEls.get(n.id)?.head.setAttribute('aria-current','page');
 if(scroll)navEls.get(n.id)?.head.scrollIntoView({block:'nearest'});
 if(!activeFilter)settings.set('blogKbOpenV2',[...expanded]);
}
function footer(){return '<footer class="footer"><a href="https://kimhutcheson.github.io/home/merlin/" target="_blank" rel="noopener">MERLIN lab</a><a href="https://github.com/KimHutcheson/home" target="_blank" rel="noopener">GitHub repository</a><span>Research and reference · K. L. Hutcheson, Ph.D.</span></footer>'}
function crumbs(n){let chain=[];for(let p=n;p;p=p.parent)chain.unshift(p);return '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html" data-home>Knowledgebase</a>'+chain.map((p,i)=>' <span aria-hidden="true">›</span> '+(i===chain.length-1?'<span aria-current="page">'+esc(p.name)+'</span>':anchor(p,'',p.name,true))).join('')+'</nav>'}
function metric(num,name){return '<div class="number-card"><span class="number">'+nf.format(num)+'</span><span>'+esc(name)+'</span></div>'}
function card(n,forceInternal=false){
 const external=false;
 const desc=n.desc||(n.children.length?'Explore '+n.children.length+' related fields and topics.':null);
 return '<a class="topic-card" data-topic="'+esc(n.id)+'" href="'+esc(external?n.url:route(n))+'" '+(external?'data-published="1" target="_blank" rel="noopener"':'')+'><h3>'+esc(n.name)+'</h3>'+(desc?'<p>'+esc(desc)+'</p>':'')+'<span class="meta">'+esc(label(n))+'</span></a>';
}
function relatedRows(ns){return '<div class="published-links">'+ns.map(n=>'<a class="published-row" data-topic="'+esc(n.id)+'" href="'+esc(route(n))+'"><span>'+esc(n.name)+'</span><small>Open article</small></a>').join('')+'</div>'}
const byName=new Map(data.map(n=>[n.name,n]));
function mapBranch(title,names){return '<div class="map-branch"><h3>'+esc(title)+'</h3><div class="map-links">'+names.map(k=>byName.get(k)).filter(Boolean).map(n=>anchor(n,'',n.name,true)).join('')+'</div></div>'}
const featuredNames=['MERLIN mathematics guide','Lottery Coverage Theory','MERLIN Monte Carlo comparison lab','Interactive coverage laboratory','Binary sequence raster plots','Exact match probabilities','Lottery Science · Chapter 1','The Theorem of Calculus · Liouville’s theorem'];
const highlighted=featuredNames.map(name=>published.find(n=>n.name===name)).filter(Boolean);
function overviewPage(){
 const lottery=all.find(n=>n.name==='Lottery Mathematics');
 const design=all.find(n=>n.name==='Combinatorial Design');
 return '<p class="kicker">Research, ideas and personal interests</p><h1 class="hero-title">Knowledgebase</h1><p class="dek">An interconnected reference to mathematics, emergent systems, computation, artificial intelligence, engineering and life beyond research.</p><hr class="rule">'+
 '<div class="number-grid numbers-3">'+metric(leaves.length,'indexed subject leaves')+metric(data.length,'principal domains')+metric(uniquePublished.length,'linked articles and tools')+metric(populated.length,'populated article entries')+metric(window.KNOWLEDGEBASE_RESEARCH?.sourceCount||16,'PDF sources')+metric(pending.length,'subjects awaiting original articles')+'</div>'+
 '<h2>Explore the knowledgebase</h2><figure class="figure tree-map" aria-label="Knowledgebase subject landscape"><div class="map-root">Knowledgebase</div><div class="map-stem"></div><div class="map-branches">'+
 mapBranch('Mathematics and systems',['Combinatorics','Mathematics','Emergence','Adaptive Complex Systems','Physics and Relativity'])+
 mapBranch('Computing and engineering',['Automata and Computation','Computer Science','Generative AI','Traffic Flow and Transport Engineering'])+
 mapBranch('Life and interests',['Travel','Cooking','Psychology','Lost and Found'])+
 mapBranch('Research and publications',['Academic Writing and Publications','Research Articles and PDF Library'])+
 '</div><figcaption>Select a subject in the diagram or expand the permanent tree on the left.</figcaption></figure>'+
 '<h2>Lottery Mathematics and MERLIN</h2><div class="callout research-path">'+anchor(data[0],'','Combinatorics',true)+' <span aria-hidden="true">›</span> '+anchor(design,'','Combinatorial Design',true)+' <span aria-hidden="true">›</span> '+anchor(lottery,'','Lottery Mathematics',true)+'<p>Every MERLIN help chapter, lottery wheel research topic, coverage design and simulation tool is indexed under this branch.</p></div>'+
 '<div class="topic-grid">'+[lottery,lottery.children[0],lottery.children[1],lottery.children.find(n=>n.name==='Software and interactive laboratories')].filter(Boolean).map(n=>card(n,true)).join('')+'</div>'+
 '<h2>Source based research library</h2><div class="callout"><p>Sixteen PDF sources covering 4,999 pages have been reviewed for original research notes. The ongoing editorial programme adds original explanations, worked examples, precise definitions and Wikipedia reading links. Entries without original articles remain identified as references or branch indexes.</p><p>'+nf.format(editorial.length)+' subject entries now carry expanded original articles, representing '+nf.format(window.KNOWLEDGEBASE_EDITORIAL?.uniqueArticles||0)+' authored topics in the editorial collections.</p><div class="reading-actions"><a href="index.html?view=editorial" data-editorial-queue>View editorial coverage and remaining subjects</a></div>'+anchor(byName.get('Research Articles and PDF Library'),'','Explore research articles and source references',true)+'</div>'+
 '<h2>Principal domains</h2><div class="topic-grid">'+data.map(n=>card(n,true)).join('')+'</div>'+
 '<h2>Published articles and interactive laboratories</h2>'+relatedRows(highlighted)+
 '<div class="reading-actions"><button type="button" id="showPublished">View all published references</button></div>'+footer();
}
function branchPage(n){
 const items=n.children;
 return crumbs(n)+'<h1 class="hero-title">'+esc(n.name)+'</h1><p class="dek">'+esc(n.desc||'Explore the subjects, research topics and related mathematical disciplines within this branch.')+'</p><hr class="rule"><div class="number-grid numbers-3">'+metric(items.length,'direct branches and topics')+metric(n.leaves,'subject leaves')+metric(n.published,'published links')+'</div>'+
 (n.url?'<div class="reading-actions"><a class="primary" href="'+esc(n.url)+'" target="_blank" rel="noopener">Read the existing article</a></div>':'')+
 referenceBlock(n)+'<h2>Contents</h2><div class="topic-grid">'+items.map(c=>card(c)).join('')+'</div><div class="reading-actions"><a href="'+esc(wiki(n))+'" target="_blank" rel="noopener">Find this subject on Wikipedia</a></div>'+footer();
}
function readingReferences(n){
 return n.sources?.length?'<h2>Reading references</h2><div class="card">'+n.sources.map(r=>'<p>'+esc(r.author)+'. <cite>'+esc(r.title)+'</cite>. PDF pages '+esc(r.pages)+' (of '+esc(r.total)+').</p>').join('')+'<p class="small-note">PDF page numbers refer to the supplied files. These are original summaries, not redistributed book chapters.</p></div>':'';
}
function linkedTerms(text,refs){
 const lookup=new Map(refs.map(r=>[r.name.toLowerCase(),r]));
 const terms=[...lookup.keys()].sort((a,b)=>b.length-a.length).map(t=>t.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&'));
 if(!terms.length)return esc(text);
 const pattern=new RegExp('\\b('+terms.join('|')+')\\b','gi');
 let last=0,match,out='',used=new Set();
 while((match=pattern.exec(text))){
   const ref=lookup.get(match[0].toLowerCase());if(!ref||used.has(ref.name))continue;
   out+=esc(text.slice(last,match.index))+'<a href="'+esc(ref.url)+'" target="_blank" rel="noopener">'+esc(match[0])+'</a>';
   last=match.index+match[0].length;used.add(ref.name);
 }
 return out+esc(text.slice(last));
}
function referenceBlock(n){
 if(!n.paragraphs?.length)return '';
 if(!n.editorial)return '<section class="research-article"><h2>Overview</h2>'+n.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+readingReferences(n)+'</section>';
 const a=n.editorial;
 const renderEquation=f=>f?'<div class="equation" style="overflow-x:auto;margin:1.4rem 0;font-size:1.2em"><math display="block" aria-label="'+esc(f[0])+'"><semantics>'+f[1]+'<annotation encoding="application/x-tex">'+esc('\\displaystyle '+f[0])+'</annotation></semantics></math></div>':'';
 const formula=renderEquation(a.formula);
 return '<article class="research-article"><h2>Introduction</h2><p>'+linkedTerms(a.intro,a.refs)+'</p>'+
 a.sections.map((s,i)=>'<h2>'+esc(s.heading)+'</h2><p>'+linkedTerms(s.text,a.refs)+'</p>'+(i===0?formula:'')+(s.formulas||[]).map(renderEquation).join('')).join('')+
 (!n.editorialAdded&&n.paragraphs.length?'<h2>Related research notes</h2>'+n.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join(''):'')+
 (n.codexFile?'<div class="reading-actions"><a href="mathematics-codex/'+esc(n.codexFile)+'">Open dedicated Codex page</a></div>':'')+readingReferences(n)+'<h2>Further reading</h2><div class="published-links">'+a.refs.map(ref=>'<a class="published-row" href="'+esc(ref.url)+'" target="_blank" rel="noopener"><span>'+esc(ref.name)+'</span><small>'+esc(ref.source||'Wikipedia')+'</small></a>').join('')+'</div></article>';
}
function queueView(push=false){
 selected=null;
 if(referenceController){referenceController.abort();referenceController=null}
 if(push)history.pushState({view:'editorial'},'','index.html?view=editorial');
 document.title='Editorial coverage | K. L. Hutcheson';
 activate(null,false);
 const list=queueDomain?pending.filter(n=>n.path[0]===queueDomain):pending;
 const pages=Math.max(1,Math.ceil(list.length/queueSize));queuePage=Math.max(0,Math.min(queuePage,pages-1));
 const start=queuePage*queueSize;
 main.innerHTML='<nav class="breadcrumbs"><a href="index.html" data-home>Knowledgebase</a> › <span>Editorial coverage</span></nav><h1 class="hero-title">Editorial coverage</h1><p class="dek">Original articles, linked publications and remaining subjects at every nesting level.</p><hr class="rule"><div class="number-grid numbers-3">'+metric(all.length,'all subject nodes')+metric(populated.length,'original content entries')+metric(published.length,'linked publication entries')+metric(pending.length,'awaiting original articles')+metric(editorial.length,'expanded editorial entries')+metric(maxDepth,'deepest current level')+'</div><h2>Remaining subjects</h2><p>The list includes intermediate branches as well as leaves. Each entry links to its existing knowledgebase location.</p><label for="queueDomain">Principal domain </label><select id="queueDomain"><option value="">All domains</option>'+data.map(n=>'<option value="'+esc(n.name)+'"'+(queueDomain===n.name?' selected':'')+'>'+esc(n.name)+'</option>').join('')+'</select><p>'+nf.format(list.length)+' remaining subjects · Page '+(queuePage+1)+' of '+pages+'</p><div class="reading-actions"><button type="button" id="queuePrev" '+(queuePage===0?'disabled':'')+'>Previous</button><button type="button" id="queueNext" '+(queuePage>=pages-1?'disabled':'')+'>Next</button></div><div class="published-links">'+list.slice(start,start+queueSize).map(n=>'<a class="published-row" href="'+esc(route(n))+'" data-topic="'+esc(n.id)+'"><span>'+esc(n.path.join(' › '))+'</span><small>Level '+n.depth+'</small></a>').join('')+'</div>'+footer();
 $('queueDomain').addEventListener('change',e=>{queueDomain=e.target.value;queuePage=0;queueView()});
 $('queuePrev').addEventListener('click',()=>{queuePage--;queueView();window.scrollTo(0,0)});
 $('queueNext').addEventListener('click',()=>{queuePage++;queueView();window.scrollTo(0,0)});
 window.scrollTo(0,0);
}
function topicPage(n){
 const isLive=!!n.url;
 const related=n.parent?n.parent.children.filter(c=>c!==n).slice(0,10):[];
 let html=crumbs(n)+'<h1 class="hero-title">'+esc(n.name)+'</h1><p class="dek">'+esc(n.desc||(isLive?'A linked article or interactive tool from the existing GitHub Pages knowledgebase.':n.paragraphs?.length?'An introductory research article.':'A reference entry in '+(n.parent?.name||'the knowledgebase')+'.'))+'</p><hr class="rule">';
 if(isLive)html+='<div class="reading-actions"><a class="primary" href="'+esc(n.url)+'" target="_blank" rel="noopener">Open original article ↗</a><a href="'+esc(wiki(n))+'" target="_blank" rel="noopener">Wikipedia reference</a></div><div id="articlePreview"><iframe class="reading-frame" title="'+esc(n.name)+'" src="'+esc(n.url)+'"></iframe></div>';
 else if(n.paragraphs?.length)html+=referenceBlock(n);
 else html+='<section class="card" id="externalReference"><h2 style="margin-top:0">Reference introduction</h2><p id="referenceStatus" aria-live="polite">Finding an attributed reference for '+esc(n.name)+'…</p><div class="reading-actions"><a href="'+esc(wiki(n))+'" target="_blank" rel="noopener">Find this subject on Wikipedia ↗</a></div></section>';
 if(related.length)html+='<h2>Related subjects</h2><div class="topic-grid">'+related.map(c=>card(c)).join('')+'</div>';
 return html+footer();
}
let referenceController=null;
const referenceCache=new Map();
async function loadReference(n){
 const status=$('referenceStatus');if(!status)return;
 const key=n.wiki||n.name;
 const draw=result=>{
   if(selected!==n||!$('referenceStatus'))return;
   const node=$('referenceStatus');
   if(!result){node.textContent='No unambiguous reference introduction was returned. Use the linked reference search or consult the neighboring subjects.';return;}
   node.replaceChildren(document.createTextNode(result.extract));
   const attribution=document.createElement('p');attribution.className='small-note';
   const a=document.createElement('a');a.href=result.url;a.target='_blank';a.rel='noopener';a.textContent='Wikipedia contributors: '+result.title;
   const license=document.createElement('a');license.href='https://creativecommons.org/licenses/by-sa/4.0/';license.target='_blank';license.rel='noopener';license.textContent='CC BY-SA 4.0';
   attribution.append(document.createTextNode('Source: '),a,document.createTextNode(' · '),license,document.createTextNode(' · Introductory excerpt, shortened for this reference.'));
   node.after(attribution);
 };
 if(referenceCache.has(key)){draw(referenceCache.get(key));return;}
 const controller=new AbortController();referenceController=controller;
 const timer=setTimeout(()=>controller.abort(),10000);
 try{
   const params=new URLSearchParams({action:'query',titles:key,redirects:'1',prop:'extracts|info|pageprops',exintro:'1',explaintext:'1',exchars:'1100',inprop:'url',format:'json',formatversion:'2',origin:'*'});
   const r=await fetch('https://en.wikipedia.org/w/api.php?'+params,{signal:controller.signal});
   if(!r.ok)throw Error('Reference service unavailable');
   const data=await r.json(),p=data.query?.pages?.[0];
   let result=null;
   if(p&&!p.missing&&!('disambiguation' in (p.pageprops||{}))&&p.extract&&p.fullurl){
     const u=new URL(p.fullurl);
     if(u.origin==='https://en.wikipedia.org')result={title:p.title,extract:p.extract,url:u.href};
   }
   referenceCache.set(key,result);draw(result);
 }catch{if(selected===n)draw(null)}finally{clearTimeout(timer)}
}
function show(n,push=false,scroll=true){
 if(referenceController){referenceController.abort();referenceController=null}
 selected=n||null;
 if(push){const url=route(n);if(location.pathname.split('/').pop()+location.search!==url)history.pushState({topic:n?.id||null},'',url)}
 document.title=(n?n.pageTitle:'Knowledgebase')+' | K. L. Hutcheson';
 main.innerHTML=!n?overviewPage():n.children.length?branchPage(n):topicPage(n);
 activate(n,scroll);
 if(n&&!n.children.length&&!n.url&&!n.paragraphs?.length)loadReference(n);
 if(scroll)window.scrollTo(0,0);
 $('showPublished')?.addEventListener('click',()=>{filter.checked=true;applyFilter();$('sidebar').scrollTop=0;search.focus();main.innerHTML='<p class="kicker">Published references</p><h1>Articles and laboratories</h1><p class="dek">'+nf.format(uniquePublished.length)+' distinct destinations from your GitHub Pages references.</p><hr class="rule">'+relatedRows(uniquePublished)+footer();window.scrollTo(0,0)});
 $('previewArticle')?.addEventListener('click',e=>{const frame=document.createElement('iframe');frame.className='reading-frame';frame.title=n.name+' article preview';frame.src=n.url;frame.loading='lazy';$('articlePreview').replaceChildren(frame);e.currentTarget.disabled=true;frame.scrollIntoView({block:'nearest'});});
}
document.addEventListener('click',e=>{
 const q=e.target.closest('a[data-editorial-queue]');if(q&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();queuePage=0;queueDomain='';queueView(true);return;}
 const a=e.target.closest('a[data-topic],a[data-home]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
 if(a.hasAttribute('data-home')){e.preventDefault();show(null,true);return}
 const n=map.get(a.dataset.topic);if(!n)return;
 e.preventDefault();
 show(n,true,true);
 if(n.children.length){const el=navEls.get(n.id)?.el;if(el)el.open=true;expanded.add(n.id);settings.set('blogKbOpenV2',[...expanded])}
});
function currentTopic(){return map.get(new URLSearchParams(location.search).get('topic'))||null}
window.addEventListener('popstate',()=>new URLSearchParams(location.search).get('view')==='editorial'?queueView():show(currentTopic(),false,true));
function applyFilter(){
 const terms=normalized(search.value.trim()).split(/\s+/).filter(Boolean);
 const only=filter.checked,active=!!terms.length||only;
 if(active&&!activeFilter)preSearch=new Map([...navEls].filter(([,o])=>o.el.tagName==='DETAILS').map(([k,o])=>[k,o.el.open]));
 let count=0;
 const visibility=new Map();
 for(let i=all.length-1;i>=0;i--){
  const n=all[i];const hit=terms.every(t=>n.text.includes(t));
  const direct=hit&&(!only||!!n.url||!!n.paragraphs?.length);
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
nav.addEventListener('keydown',e=>{
 const t=e.target;if(!t.matches('summary,a'))return;
 const visible=[...nav.querySelectorAll('summary,a')].filter(x=>x.getClientRects().length);
 const i=visible.indexOf(t);let target;
 if(e.key==='ArrowDown')target=visible[i+1];else if(e.key==='ArrowUp')target=visible[i-1];
 else if(e.key==='Home')target=visible[0];else if(e.key==='End')target=visible.at(-1);
 else if(e.key==='ArrowRight'&&t.tagName==='SUMMARY'){if(!t.parentElement.open){t.click();e.preventDefault();return}target=visible[i+1]}
 else if(e.key==='ArrowLeft'){if(t.tagName==='SUMMARY'&&t.parentElement.open){t.click();e.preventDefault();return}target=t.closest('.tree-children')?.parentElement.querySelector(':scope > summary')}
 if(target){e.preventDefault();target.focus()}
});
let debounce;
search.addEventListener('input',()=>{clearTimeout(debounce);debounce=setTimeout(applyFilter,90)});
filter.addEventListener('change',applyFilter);
function setAll(open){for(const [id,o] of navEls)if(o.el.tagName==='DETAILS'&&!o.el.hidden){o.el.open=open;if(!activeFilter){if(open)expanded.add(id);else expanded.delete(id)}}if(!activeFilter)settings.set('blogKbOpenV2',[...expanded])}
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
applyFilter();if(new URLSearchParams(location.search).get('view')==='editorial')queueView();else show(currentTopic(),false,false);
})();
