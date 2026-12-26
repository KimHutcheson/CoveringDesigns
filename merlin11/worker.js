importScripts('engine.js');
let job=null, timer=null;
onmessage=e=>{let x=e.data;if(x.type==='start'){let c=x.c;let r=M.rng(c.seed);job={c,r,a:M.compile(x.a),b:M.compile(x.b),s:M.makeStats(c),t:M.makeStats(c),done:0,paused:false,last:0,lastDraw:null};step()}else if(x.type==='pause'&&job){job.paused=true;clearTimeout(timer);report('paused')}else if(x.type==='resume'&&job&&job.paused){job.paused=false;step()}else if(x.type==='stop'&&job){clearTimeout(timer);report('stopped');job=null}};
function report(status){let j=job;if(!j)return;postMessage({status,done:j.done,s:j.s,t:j.t,draw:j.lastDraw})}
function step(){let j=job;if(!j||j.paused)return;let c=j.c,time=performance.now(),price=M.cost(c,c.playPB,c.playStrike);do{let d=M.sample(c.k,c.n+c.bonus,j.r),pb=c.pb?1+Math.floor(j.r()*c.pb):0;M.evaluation(c,j.a,d,pb,j.s,c.playPB,c.playStrike);if(j.b.length)M.evaluation(c,j.b,d,pb,j.t,c.playPB,c.playStrike);j.done++;j.lastDraw={raw:d.slice(0,c.n),bonus:c.bonus?d[c.n]:null,pb};}while(j.done<c.draws&&performance.now()-time<30);
j.s.spend=j.done*j.a.length*price;j.t.spend=j.done*j.b.length*price;
if(j.done===c.draws){report('completed');job=null;return}if(performance.now()-j.last>=c.ms){j.last=performance.now();report('running')}timer=setTimeout(step,0)}
