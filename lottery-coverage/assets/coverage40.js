/* Exact 6 from 40 coverage model. */
function coverageModel(M) {
  'use strict';
  const V=M.range(40), S=M.range(12), k=6, q=5, t=4, total=M.choose(40,6),
        qualifying=M.choose(12,5)*28+M.choose(12,6);
  const pairWeight=Array.from({length:41},()=>new Int32Array(41)), pairings=[];
  for(let r=0;r<7;r++){
    const pairs=[];
    for(let g=0;g<5;g++){
      const base=8*g+1;
      const add=(a,b)=>{a+=base;b+=base;pairs.push([a,b]);pairWeight[a][b]=pairWeight[b][a]=1<<(2*r)};
      add(7,r);
      for(let d=1;d<=3;d++)add((r+d)%7,(r+7-d)%7);
    }
    pairings.push(pairs);
  }
  const universalMap=new Map();
  for(const pairs of pairings)for(let a=0;a<18;a++)for(let b=a+1;b<19;b++)for(let c=b+1;c<20;c++){
    const line=[...pairs[a],...pairs[b],...pairs[c]].sort((a,b)=>a-b);
    universalMap.set(line.join(','),line);
  }
  const universal=[...universalMap.values()];
  const mask=xs=>xs.reduce((acc,x)=>acc|(1<<(x-1)),0);
  const pop=new Uint8Array(1<<12);
  for(let x=1;x<pop.length;x++)pop[x]=pop[x>>1]+(x&1);
  const candidates=M.combinations(S,6).map(line=>({line,mask:mask(line)}));
  let targets=M.combinations(S,5).map(mask), conditional=[], conditionalMasks=[];
  while(targets.length){
    let best=null,n=-1;
    for(const b of candidates){
      let count=0;
      for(const a of targets)if(pop[a&b.mask]>=t)count++;
      if(count>n){n=count;best=b}
    }
    if(!best||n<=0)throw Error('Conditional construction failed');
    conditional.push(best.line);conditionalMasks.push(best.mask);
    targets=targets.filter(a=>pop[a&best.mask]<t);
  }
  const isQualifying=draw=>draw[4]<=12; // sorted, exactly six distinct main numbers
  function universalBest(draw){
    let packed=0;
    for(let i=0;i<5;i++){
      const row=pairWeight[draw[i]];
      for(let j=i+1;j<6;j++)packed+=row[draw[j]];
    }
    return packed&(packed>>1)&0x1555 ? 6 : packed&0x2aaa ? 5 : packed ? 4 : 3;
  }
  function conditionalBest(draw){
    let x=0;
    for(const n of draw)if(n<=12)x|=1<<(n-1);
    let best=0;for(const b of conditionalMasks)best=Math.max(best,pop[x&b]);
    return best;
  }
  const blank=()=>Array(7).fill(0);
  function exactStats(){
    const ua=blank(),uc=blank(),ca=blank(),cc=blank();
    // Universal histogram accounts for every six-element subset exactly once.
    const draw=[0,0,0,0,0,0];
    for(let a=1;a<=35;a++)for(let b=a+1;b<=36;b++)for(let c=b+1;c<=37;c++)for(let d=c+1;d<=38;d++)for(let e=d+1;e<=39;e++)for(let f=e+1;f<=40;f++){
      draw[0]=a;draw[1]=b;draw[2]=c;draw[3]=d;draw[4]=e;draw[5]=f;
      const m=universalBest(draw);ua[m]++;if(e<=12)uc[m]++;
    }
    // For a pool-contained wheel, all outside-pool choices with the same
    // inside intersection give the same best match; count them by multiplicity.
    for(let x=0;x<pop.length;x++){
      const j=pop[x];if(j>6)continue;
      let m=0;for(const b of conditionalMasks)m=Math.max(m,pop[x&b]);
      const multiplicity=M.choose(28,6-j);
      ca[m]+=multiplicity;if(j>=q)cc[m]+=multiplicity;
    }
    function summarize(histogram){
      const n=histogram.reduce((a,b)=>a+b,0),covered=histogram.slice(t).reduce((a,b)=>a+b,0);
      return {histogram,n,covered,probability:covered/n,min:histogram.findIndex(x=>x>0)};
    }
    return {universal:{all:summarize(ua),conditional:summarize(uc)},conditional:{all:summarize(ca),conditional:summarize(cc)}};
  }
  function unrank(index){
    if(!Number.isInteger(index)||index<0||index>=total)throw RangeError('Draw index outside full sample space');
    const out=[];let next=1;
    for(let remaining=6;remaining>0;remaining--){
      for(let x=next;x<=40-remaining+1;x++){
        const count=M.choose(40-x,remaining-1);
        if(index<count){out.push(x);next=x+1;break}index-=count;
      }
    }return out;
  }
  function rank(draw){
    let index=0,next=1;
    for(let i=0;i<6;i++){
      for(let x=next;x<draw[i];x++)index+=M.choose(40-x,5-i);
      next=draw[i]+1;
    }return index;
  }
  const qualifiedDraws=[];
  for(const inside of M.combinations(S,6))qualifiedDraws.push(inside);
  for(const inside of M.combinations(S,5))for(let x=13;x<=40;x++)qualifiedDraws.push([...inside,x]);
  qualifiedDraws.sort((a,b)=>{for(let i=0;i<6;i++)if(a[i]!==b[i])return a[i]-b[i];return 0});
  const qualifiedIndex=new Map(qualifiedDraws.map((d,i)=>[d.join(','),i]));
  return {V,S,k,q,t,total,qualifying,universal,conditional,universalBest,conditionalBest,isQualifying,exactStats,unrank,rank,qualifiedDraws,qualifiedIndex};
}

function startCoverageLab(M, C) {
  'use strict';
  const $=id=>document.getElementById(id), fmt=n=>n.toLocaleString('en-US'), pad=n=>String(n).padStart(2,'0'),
        pct=p=>(100*p).toFixed(4).replace(/\.?0+$/,'')+'%', el=(tag,cls,content)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(content!==undefined)x.textContent=content;return x};
  const stats=C.exactStats(), outcomeSize=24, ticketSize=12;
  let draw=[1,2,3,4,5,29], outcomePage=0, ticketPage=0, inspected=[], metricMode=null, metricScope=null;
  const mode=()=>$('wheel-mode').value, scope=()=>$('lab-scope').value,
        best=d=>mode()==='universal'?C.universalBest(d):C.conditionalBest(d),
        outcomeCount=()=>scope()==='all'?C.total:C.qualifying,
        outcomeAt=i=>scope()==='all'?C.unrank(i):C.qualifiedDraws[i],
        complete=()=>draw.length===6;
  function metrics(items){
    $('lab-metrics').replaceChildren(...items.map(([name,value])=>{const cell=el('div','metric');cell.append(el('span','',name),el('strong','',value));return cell}));
  }
  function renderStats(){
    const s=stats[mode()][scope()], isUniversal=mode()==='universal';
    metrics([['Ticket lines',fmt(C[mode()].length)],['Draws in domain',fmt(s.n)],['Covered draws',fmt(s.covered)],['Coverage',pct(s.probability)],['Worst best match',String(s.min)],['Draws not covered',fmt(s.n-s.covered)]]);
    $('lab-chart').replaceChildren(...s.histogram.map((n,j)=>{const row=el('div','bar-row'),track=el('div','bar-track'),bar=el('div','bar-fill'+(j<4?' alt':''));
      bar.style.width=(100*n/s.n)+'%';track.append(bar);row.append(el('span','',j+' matches'),track,el('span','bar-value',fmt(n)+' ('+pct(n/s.n)+')'));return row}));
    $('lab-proof').textContent=isUniversal?'Constructive universal wheel: seven pairings of five disjoint groups of eight; each line is a union of three pairs. All draws have at least four matches. This is not a minimum-size claim.':'Greedy reduced wheel on 01–12: every five-subset of the pool meets at least one six-number line in at least four elements. The 15-line design is feasible; minimum size has not been established.';
    metricMode=mode();metricScope=scope();
  }
  function locateCurrent(){
    if(!complete())return false;
    const index=scope()==='all'?C.rank(draw):C.qualifiedIndex.get(draw.join(','));
    if(index===undefined)return false;outcomePage=Math.floor(index/outcomeSize);return true;
  }
  function renderPicker(message=''){
    [...$('draw-picker').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(draw.includes(i+1))));
    const label=$('lab-status');
    if(!complete()){label.textContent='Selected '+draw.length+' of 6. Choose '+(6-draw.length)+' more distinct numbers.';return}
    const matches=M.matches(draw,C.S), m=best(draw), qualifier=matches>=5, isInDomain=scope()==='all'||qualifier;
    label.textContent='Draw '+draw.map(pad).join(' · ')+' | '+matches+' in S | best match '+m+' | '+(m>=4?'covered':'not covered')+' | '+(qualifier?'qualifies for CLCP':'does not qualify for CLCP')+(isInDomain?'':' | outside selected domain')+(message?' | '+message:'');
  }
  function prepareTickets(){
    inspected=C[mode()].map((line,i)=>({line,i,m:complete()?M.matches(line,draw):null}));
    if(complete())inspected.sort((a,b)=>b.m-a.m||a.i-b.i);
    ticketPage=0;renderTickets();
  }
  function renderTickets(){
    const filtered=complete()&&$('ticket-filter').value==='hits'?inspected.filter(x=>x.m>=4):inspected;
    const pages=Math.max(1,Math.ceil(filtered.length/ticketSize));ticketPage=Math.max(0,Math.min(ticketPage,pages-1));
    const slice=filtered.slice(ticketPage*ticketSize,(ticketPage+1)*ticketSize);
    const out=$('lab-tickets');
    out.replaceChildren(...slice.map(({line,i,m})=>{
      const row=el('div','ticket-row'),balls=el('div','balls');
      for(const n of line)balls.append(el('span','ball'+(complete()&&draw.includes(n)?' match':''),pad(n)));
      row.append(el('span','ticket-label','Line '+fmt(i+1)),balls);
      if(m!==null)row.append(el('span',m>=4?'hit':'fail',m+' matches'));
      return row;
    }));
    if(!slice.length)out.append(el('p','status','No tickets reach four main matches for this draw.'));
    const hitCount=complete()?inspected.filter(x=>x.m>=4).length:0;
    $('ticket-status').textContent=(complete()?fmt(hitCount)+' of '+fmt(inspected.length)+' lines match at least four. ':'Complete the draw to see matches. ')+(filtered.length?'Showing '+fmt(ticketPage*ticketSize+1)+'–'+fmt(Math.min((ticketPage+1)*ticketSize,filtered.length))+' of '+fmt(filtered.length)+'.':'');
    $('tickets-prev').disabled=ticketPage===0;$('tickets-next').disabled=ticketPage>=pages-1;
  }
  function renderOutcomes(){
    const count=outcomeCount(),pages=Math.ceil(count/outcomeSize);
    outcomePage=Math.max(0,Math.min(outcomePage,pages-1));
    const start=outcomePage*outcomeSize,end=Math.min(start+outcomeSize,count),cells=[];
    for(let i=start;i<end;i++){
      const d=outcomeAt(i),hit=best(d)>=4,b=el('button','coverage-cell '+(hit?'covered':'miss'),d.map(pad).join(' '));
      b.type='button';b.title='Draw '+fmt(i+1)+': '+d.map(pad).join(' ')+', '+best(d)+' best matches';
      b.setAttribute('aria-label',b.title);
      b.setAttribute('aria-pressed',String(complete()&&d.every((x,j)=>x===draw[j])));
      b.onclick=()=>{draw=d.slice();render(false)};
      cells.push(b);
    }
    $('coverage-grid').replaceChildren(...cells);$('outcome-status').textContent='Draws '+fmt(start+1)+'–'+fmt(end)+' of '+fmt(count)+' | Page '+fmt(outcomePage+1)+' of '+fmt(pages);
    $('outcome-prev').disabled=outcomePage===0;$('outcome-next').disabled=outcomePage>=pages-1;
    $('outcome-index').max=String(count);$('outcome-index').value=String(start+1);
  }
  function render(locate=true,message=''){
    if(metricMode!==mode()||metricScope!==scope())renderStats();
    renderPicker(message);prepareTickets();
    if(locate)locateCurrent();renderOutcomes();
  }
  for(const x of C.V){
    const b=el('button','ball'+(x<=12?' pool-member':''),pad(x));b.type='button';
    b.setAttribute('aria-label','Number '+pad(x)+(x<=12?', in selected pool':''));
    b.onclick=()=>{
      if(draw.includes(x))draw=draw.filter(y=>y!==x);
      else if(draw.length<6)draw=[...draw,x].sort((a,b)=>a-b);
      else{renderPicker('Deselect a number before adding another.');return}
      render();
    };
    $('draw-picker').append(b);
  }
  $('wheel-mode').onchange=()=>render(false);
  $('lab-scope').onchange=()=>{outcomePage=0;render()};
  $('random-draw').onclick=()=>{draw=outcomeAt(Math.floor(Math.random()*outcomeCount())).slice();render()};
  $('clear-draw').onclick=()=>{draw=[];render(false)};
  $('counterexample').onclick=()=>{draw=[35,36,37,38,39,40];$('lab-scope').value='all';render()};
  $('ticket-filter').onchange=()=>{ticketPage=0;renderTickets()};
  $('tickets-prev').onclick=()=>{ticketPage--;renderTickets()};
  $('tickets-next').onclick=()=>{ticketPage++;renderTickets()};
  $('outcome-prev').onclick=()=>{outcomePage--;renderOutcomes()};
  $('outcome-next').onclick=()=>{outcomePage++;renderOutcomes()};
  $('outcome-go').onclick=()=>{
    const n=Number($('outcome-index').value);
    if(!Number.isInteger(n)||n<1||n>outcomeCount()){
      $('outcome-status').textContent='Enter a whole draw index from 1 to '+fmt(outcomeCount())+'.';return
    }
    outcomePage=Math.floor((n-1)/outcomeSize);draw=outcomeAt(n-1).slice();render(false);
  };
  $('outcome-index').onkeydown=e=>{if(e.key==='Enter')$('outcome-go').click()};
  $('locate-draw').onclick=()=>{if(locateCurrent())renderOutcomes();else $('outcome-status').textContent='Complete a draw in the selected domain to locate it.'};
  render();
}
if(document.getElementById('lotto-lab')){startCoverageLab(window.LCT,coverageModel(window.LCT));}
