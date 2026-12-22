'use strict';
/* The pure model functions are shared by the browser and Node regression tests. */
(function(root){
  function seeded(seed){
    let state=seed>>>0;
    return ()=>{ state=(Math.imul(1664525,state)+1013904223)>>>0; return state/4294967296; };
  }
  function sequence(n,p,seed,mode='iid'){
    const rng=seeded(seed);
    return Array.from({length:n},(_,i)=>{
      if(mode==='alternate') return i%2;
      if(mode==='cluster') return Number(i>=Math.floor(n/2));
      return Number(rng()>=1-p);
    });
  }
  function describe(bits){
    const runs=[]; let start=0, ones=0;
    for(let i=0;i<bits.length;i++){
      ones+=bits[i];
      if(i===bits.length-1 || bits[i+1]!==bits[i]){
        runs.push({value:bits[i],start,end:i,length:i-start+1});
        start=i+1;
      }
    }
    const longest=runs.reduce((a,r)=>Math.max(a,r.length),0);
    return {ones,zeroes:bits.length-ones,runs,longest};
  }
  function tail(n,p,k){
    if(n===0 || k>n) return 0;
    if(k<=1) return 1;
    let zero=new Float64Array(k),one=new Float64Array(k),absorbed=0;
    zero[1]=1-p; one[1]=p;
    for(let t=2;t<=n;t++){
      const next0=new Float64Array(k),next1=new Float64Array(k);
      for(let j=1;j<k;j++){
        const a=zero[j],b=one[j];
        next1[1]+=a*p; next0[1]+=b*(1-p);
        if(j+1===k) absorbed+=a*(1-p)+b*p;
        else {next0[j+1]+=a*(1-p);next1[j+1]+=b*p;}
      }
      zero=next0;one=next1;
    }
    return Math.min(1,Math.max(0,absorbed));
  }
  function lottoDraws(n,seed){
    const rng=seeded(seed);
    return Array.from({length:n},()=>{
      const pool=Array.from({length:40},(_,i)=>i);
      for(let i=0;i<6;i++){const j=i+Math.floor(rng()*(40-i));[pool[i],pool[j]]=[pool[j],pool[i]];}
      const row=Array(40).fill(0); for(let i=0;i<6;i++)row[pool[i]]=1; return row;
    });
  }
  const model={seeded,sequence,describe,tail,lottoDraws};
  if(typeof module==='object'&&module.exports)module.exports=model;
  if(typeof document==='undefined')return;
  const el=id=>document.getElementById(id);
  const pad=(x,w=2)=>String(x).padStart(w,'0');
  const pct=x=>x===0?'0%':x===1?'100%':x*100<0.0001?(x*100).toExponential(3)+'%':(x*100).toFixed(4)+'%';
  const number=x=>x.toLocaleString('en-US',{maximumFractionDigits:2});
  const read=id=>el(id).valueAsNumber;
  function renderCanvas(canvas,bits,cols,{lottery=false,tracked=-1,runs=[]}={}){
    const rowCount=Math.ceil(bits.length/cols),step=14,cellW=13,cellH=17,rowStep=22,left=lottery?55:91,top=33;
    const W=left+cols*step+12,H=top+rowCount*rowStep+12,scale=Math.min(2,window.devicePixelRatio||1);
    canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);
    canvas.style.minWidth=Math.min(1000,W)+'px';canvas.style.maxWidth=W+'px';
    const ctx=canvas.getContext('2d');if(!ctx)return;
    ctx.scale(scale,scale);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
    ctx.font='11px Arial, sans-serif';ctx.fillStyle='#4b5563';ctx.textAlign='center';ctx.textBaseline='middle';
    for(let c=0;c<cols;c++)if(lottery||c===0||(c+1)%10===0||c===cols-1)ctx.fillText(pad(c+1),left+c*step+cellW/2,15);
    ctx.textAlign='right';
    for(let r=0;r<rowCount;r++){
      ctx.fillStyle='#4b5563';
      const title=lottery?'Draw '+pad(r+1):pad(r*cols+1,3)+'–'+pad(Math.min(bits.length,(r+1)*cols),3);
      ctx.fillText(title,left-8,top+r*rowStep+cellH/2);
      for(let c=0;c<cols;c++){
        const i=r*cols+c,x=left+c*step,y=top+r*rowStep;
        if(i>=bits.length){
          ctx.fillStyle='#fff';ctx.fillRect(x,y,cellW,cellH);
          ctx.strokeStyle='#9ca3af';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x+1,y+cellH-1);ctx.lineTo(x+cellW-1,y+1);ctx.stroke();
        }else{
          ctx.fillStyle=bits[i]===1?'#151515':'#f1f1f1';ctx.fillRect(x,y,cellW,cellH);
          ctx.strokeStyle='#bbb';ctx.lineWidth=.45;ctx.strokeRect(x+.25,y+.25,cellW-.5,cellH-.5);
        }
      }
    }
    ctx.strokeStyle='#d78b12';ctx.lineWidth=2;
    for(const run of runs){
      for(let start=run.start;start<=run.end;){
        const r=Math.floor(start/cols),c=start%cols,end=Math.min(run.end,(r+1)*cols-1);
        ctx.strokeRect(left+c*step-1,top+r*rowStep-1,(end-start)*step+cellW+2,cellH+2);start=end+1;
      }
    }
    if(tracked>=0)ctx.strokeRect(left+tracked*step-1,top-5,cellW+2,rowCount*rowStep-1);
  }
  let current=null;
  function generate(){
    const n=read('raster-n'),p=read('raster-p'),seed=read('raster-seed'),k=read('raster-k'),cols=Number(el('raster-width').value),mode=el('raster-mode').value;
    if(!Number.isInteger(n)||n<20||n>2000||!Number.isFinite(p)||p<0||p>1||!Number.isInteger(seed)||seed<0||seed>4294967295||!Number.isInteger(k)||k<1||k>100){
      el('raster-status').textContent='Enter valid parameters: 20–2,000 observations, probability 0–1, a 32-bit unsigned integer seed, and a threshold 1–100. The previous result is unchanged.';return;
    }
    const data=sequence(n,p,seed,mode),info=describe(data);
    current={n,p,seed,k,cols,mode,data,info};
    renderCanvas(el('raster-canvas'),data,cols,{runs:info.runs.filter(r=>r.length===info.longest)});
    el('raster-canvas').setAttribute('aria-label',n+' binary observations, '+info.ones+' ones, '+info.zeroes+' zeros, longest run '+info.longest+'. Read from left to right, with '+cols+' columns.');
    el('stat-ones').textContent=number(info.ones);el('stat-zeroes').textContent=number(info.zeroes);
    el('stat-runs').textContent=number(info.runs.length);el('stat-longest').textContent=number(info.longest);
    el('stat-expected-runs').textContent=number(1+2*(n-1)*p*(1-p));el('stat-tail').textContent=pct(tail(n,p,k));
    el('raster-status').textContent=(mode==='iid'?'Independent Bernoulli pseudorandom model. Seed '+seed+'.':mode==='alternate'?'Deterministic alternating pattern.':'Deterministic grouped pattern.')+' '+number(n)+' observations; run threshold '+k+'.';
    const ks=[...new Set([3,6,8,10,12,16,k])].sort((a,b)=>a-b);
    const table=document.createElement('table'),thead=document.createElement('thead'),tr=document.createElement('tr'),tbody=document.createElement('tbody');
    for(const text of ['Minimum run length','P(L ≥ k)']){const th=document.createElement('th');th.scope='col';th.textContent=text;tr.append(th);}
    thead.append(tr);table.append(thead,tbody);
    for(const x of ks){const row=document.createElement('tr'),a=document.createElement('td'),b=document.createElement('td');a.textContent=x;b.textContent=pct(tail(n,p,x));row.append(a,b);tbody.append(row);}
    el('raster-tail-table').replaceChildren(table);
  }
  el('raster-generate').addEventListener('click',generate);
  el('raster-new').addEventListener('click',()=>{const a=new Uint32Array(1);if(window.crypto?.getRandomValues)window.crypto.getRandomValues(a);else a[0]=Math.floor(Math.random()*4294967296);el('raster-seed').value=a[0];generate();});
  for(const id of ['raster-n','raster-p','raster-seed','raster-k','raster-width','raster-mode'])el(id).addEventListener('change',generate);
  el('raster-export').addEventListener('click',()=>{
    if(!current)return;
    const csv='observation,bit,seed,model,probability,columns\r\n'+current.data.map((b,i)=>[i+1,b,current.seed,current.mode,current.p,current.cols].join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');
    a.href=url;a.download='binary-sequence-seed-'+current.seed+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  let lottoSeed=82301,lottery=lottoDraws(24,lottoSeed);
  for(let i=1;i<=40;i++){const option=document.createElement('option');option.value=i;option.textContent=pad(i);el('lottery-number').append(option);}
  el('lottery-number').value='6';
  function showLotto(){
    const x=Number(el('lottery-number').value)-1,series=lottery.map(row=>row[x]),s=describe(series);
    renderCanvas(el('lottery-canvas'),lottery.flat(),40,{lottery:true,tracked:x});
    el('lottery-canvas').setAttribute('aria-label','Lottery incidence matrix of 24 simulated draws. Number '+pad(x+1)+' appears '+s.ones+' times.');
    el('lottery-summary').textContent='Number '+pad(x+1)+' appears in '+s.ones+' of 24 simulated draws. Longest constant run in its column: '+s.longest+'. The expected occurrence count is 3.6.';
  }
  el('lottery-number').addEventListener('change',showLotto);
  el('lottery-regenerate').addEventListener('click',()=>{lottoSeed=(lottoSeed+1)>>>0;lottery=lottoDraws(24,lottoSeed);showLotto();});
  generate();showLotto();
})(typeof window!=='undefined'?window:globalThis);
