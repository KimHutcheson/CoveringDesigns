(() => {
'use strict';
const data=window.MATH_TREE, tree=document.getElementById('treeNav'), search=document.getElementById('chapterSearch'), status=document.getElementById('navStatus');
if(!data||!tree)return;
document.documentElement.dataset.theme='dark';
const current=document.body.dataset.node, nodes=new Map(), ui=new Map(), branches=[], storeKey='mathematicsCodexNavigationV1';
const countFmt=new Intl.NumberFormat('en-NZ'), norm=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let saved={};try{saved=JSON.parse(sessionStorage.getItem(storeKey)||'{}')}catch(e){}
let expanded=new Set(Array.isArray(saved.expanded)?saved.expanded:[data.id,...data.children.map(c=>c.id)]);
let searchMode=false, queryTimer;
function safeSave(){try{sessionStorage.setItem(storeKey,JSON.stringify({expanded:[...expanded],scroll:tree.scrollTop,scrollX:tree.scrollLeft,width:document.documentElement.style.getPropertyValue('--nav-width')}))}catch(e){}}
function add(node,parent,list){
  const {id,name,file,children}=node; nodes.set(id,{node,parent});
  const li=document.createElement('li'), row=document.createElement('div'), a=document.createElement('a');row.className='node-line';
  const control=document.createElement(children.length?'button':'span');
  if(children.length){
    control.className='node-toggle';control.type='button';control.setAttribute('aria-label','Expand '+name);control.setAttribute('aria-expanded','false');control.textContent='+';
    control.addEventListener('click',()=>{let wasOpen=!ui.get(id).group.hidden;setOpen(id,!wasOpen,true);safeSave()});branches.push(id);
  }else{control.className='node-dot';control.textContent='·';control.setAttribute('aria-hidden','true')}
  a.className='node-label';a.href=file;a.textContent=name;const num=Number(id.slice(1));a.dataset.section=num>=3967?'history':num>=3278?'applied':'pure';
  if(id===current)a.setAttribute('aria-current','page');
  a.addEventListener('click',safeSave);row.append(control,a);li.append(row);list.append(li);
  let group=null;
  if(children.length){group=document.createElement('ul');group.id='children-'+id;control.setAttribute('aria-controls',group.id);li.append(group);for(const child of children)add(child,id,group)}
  const path=(parent?ui.get(parent)?.path||[]:[]).concat(name);
  ui.set(id,{li,row,a,control,group,path,node});
}
function setOpen(id,open,remember=false){const item=ui.get(id);if(!item?.group)return;item.group.hidden=!open;item.control.textContent=open?'−':'+';item.control.setAttribute('aria-expanded',String(open));item.control.setAttribute('aria-label',(open?'Collapse ':'Expand ')+item.node.name);if(remember){if(open)expanded.add(id);else expanded.delete(id)}}
const home=document.createElement('a');home.className='node-label home-link';home.href='index.html';home.textContent='Contents';tree.append(home);if(current==='home')home.setAttribute('aria-current','page');
const rootList=document.createElement('ul');tree.append(rootList);add(data,null,rootList);
for(let p=current;nodes.has(p);p=nodes.get(p).parent){expanded.add(p);if(!nodes.get(p).parent)break}
for(const id of branches)setOpen(id,expanded.has(id));
function clearSearch(){search.value='';searchMode=false;for(const item of ui.values())item.li.hidden=false;for(const id of branches)setOpen(id,expanded.has(id));status.textContent=countFmt.format(nodes.size)+' topic pages';}
function filter(){
 const q=norm(search.value.trim());if(!q){clearSearch();return}searchMode=true;const visible=new Set(),matched=new Set();
 for(const [id,item] of ui){if(norm(item.node.name).includes(q)){matched.add(id);for(let p=id;p&&nodes.has(p);p=nodes.get(p).parent)visible.add(p)}}
 for(const [id,item] of ui){item.li.hidden=!visible.has(id);if(item.group)setOpen(id,visible.has(id)&&item.node.children.some(c=>visible.has(c.id)))}
 status.textContent=countFmt.format(matched.size)+' matching topics';
}
search.addEventListener('input',()=>{clearTimeout(queryTimer);queryTimer=setTimeout(filter,80)});
search.addEventListener('keydown',e=>{if(e.key==='Escape'){clearSearch();search.blur()}});
document.getElementById('expandAll').addEventListener('click',()=>{clearSearch();for(const id of branches)setOpen(id,true,true);safeSave()});
document.getElementById('collapseAll').addEventListener('click',()=>{clearSearch();for(const id of branches)setOpen(id,false,true);safeSave()});
document.getElementById('showCurrent').addEventListener('click',()=>{clearSearch();for(let p=current;p&&nodes.has(p);p=nodes.get(p).parent)setOpen(p,true,true);ui.get(current)?.a.scrollIntoView({block:'center',inline:'nearest'});safeSave()});
clearSearch();
if(saved.width&&/^\d+(\.\d+)?px$/.test(saved.width))document.documentElement.style.setProperty('--nav-width',saved.width);
requestAnimationFrame(()=>{if(Number.isFinite(saved.scroll)){tree.scrollTop=saved.scroll;tree.scrollLeft=saved.scrollX||0}if(current!=='home'){const a=ui.get(current)?.a;if(a){const r=a.getBoundingClientRect(),t=tree.getBoundingClientRect();if(r.top<t.top||r.bottom>t.bottom)a.scrollIntoView({block:'center',inline:'nearest'})}}});
tree.addEventListener('scroll',()=>{clearTimeout(tree.saveTimer);tree.saveTimer=setTimeout(safeSave,100)},{passive:true});
window.addEventListener('pagehide',safeSave);
const mobile=document.getElementById('mobileNav'),side=document.getElementById('sidebar');
if(matchMedia('(max-width:780px)').matches&&current!=='home'){side.classList.add('mobile-collapsed');mobile.setAttribute('aria-expanded','false');mobile.textContent='Show contents'}
mobile.addEventListener('click',()=>{const off=side.classList.toggle('mobile-collapsed');mobile.textContent=off?'Show contents':'Hide contents';mobile.setAttribute('aria-expanded',String(!off))});
const handle=document.getElementById('resizeHandle');
function resize(w){const limit=Math.min(640,window.innerWidth-350);document.documentElement.style.setProperty('--nav-width',Math.max(260,Math.min(limit,w))+'px');safeSave()}
handle.addEventListener('pointerdown',e=>{handle.setPointerCapture(e.pointerId);handle.onpointermove=ev=>resize(ev.clientX);handle.onpointerup=()=>handle.onpointermove=null;handle.onpointercancel=()=>handle.onpointermove=null});
handle.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();resize(side.getBoundingClientRect().width+(e.key==='ArrowRight'?20:-20))}});

// Load the dedicated assets for this physical topic page.
if(nodes.has(current)){
  const topic=nodes.get(current).node, bucket=String(Math.floor((Number(current.slice(1))-1)/250)).padStart(2,'0');
  const stem=topic.file.replace(/\.html$/,'');
  const base='assets/topics/'+bucket+'/'+stem;
  const css=document.createElement('link');css.rel='stylesheet';css.href=base+'.css';document.head.append(css);
  window.registerCodexTopic=function(meta){
    if(meta.id!==current)return;
    const main=document.getElementById('mainContent'), title=main?.querySelector('h1');if(!title)return;
    const actions=document.createElement('div');actions.className='topic-actions';actions.setAttribute('aria-label','Topic page tools');
    const position=document.createElement('span');position.className='topic-position';position.textContent='Topic '+countFmt.format(meta.number)+' of '+countFmt.format(nodes.size)+' · '+meta.section;actions.append(position);
    const link=(url,label)=>{const a=document.createElement('a');a.href=url;a.textContent=label;return a};
    if(meta.previous)actions.append(link(meta.previous,'← Previous topic'));
    if(meta.next)actions.append(link(meta.next,'Next topic →'));
    const copy=document.createElement('button');copy.type='button';copy.textContent='Copy page link';const message=document.createElement('span');message.className='copy-message';message.setAttribute('role','status');
    copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);message.textContent='Link copied'}catch{message.textContent='Copy the address from your browser.'}});
    const print=document.createElement('button');print.type='button';print.textContent='Print page';print.addEventListener('click',()=>window.print());
    actions.append(copy,print,message);title.after(actions);
  };
  const script=document.createElement('script');script.src=base+'.js';document.head.append(script);
}
})();
