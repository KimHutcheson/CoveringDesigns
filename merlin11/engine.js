(function(root){
const DEFAULT=`[game]
profile=NZ Lotto (13 Sep 2026)
n=6
k=40
bonus=1
powerball=14
strike=4
[rules]
lotto=6,*;5,1;5,0;4,1;4,0;3,1;3,0
powerball=6,*;5,1;5,0;4,1;4,0;3,1;3,0;2,1
strike=4;3;2;1
[costs]
lotto=0.70
powerball=0.80
strike=1.00
[payouts]
lotto=1000000,25000,500,100,50,30,20
powerball=10000000,100000,5000,1000,500,150,50,25
strike=500000,500,30,5
[probabilities]
mode=exact
precision=10
[simulation]
draws=100000
start_draw=1
update_ms=200
seed=20261227
compare=1
play_powerball=1
play_strike=1`;
const C=(a,b)=>{if(b<0||b>a||a<0)return 0n;let x=1n; b=Math.min(b,a-b);for(let j=1;j<=b;j++)x=x*BigInt(a-j+1)/BigInt(j);return x};
const P=(a,b)=>{if(b<0||b>a)return 0n;let x=1n;for(let i=0;i<b;i++)x*=BigInt(a-i);return x};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const frac=(a,b)=>{let g=gcd(a,b);return [String(a/g),String(b/g)]};
const pad=x=>String(x).padStart(2,'0');
function parseINI(text){let out={},sect='';for(let raw of text.split(/\r?\n/)){let s=raw.trim();if(!s||s.startsWith(';')||s.startsWith('#'))continue;if(/^\[.+\]$/.test(s)){sect=s.slice(1,-1).toLowerCase();out[sect]??={};continue}let j=s.indexOf('=');if(j<1||!sect)throw Error('Invalid INI line: '+s);out[sect][s.slice(0,j).trim().toLowerCase()]=s.slice(j+1).trim()}return out}
function config(text){let d=parseINI(DEFAULT),o=parseINI(text);for(let sec of Object.keys(o))d[sec]={...d[sec],...o[sec]};
const g=d.game,s=d.simulation;const int=(v,min,max,name)=>{let x=Number(v);if(!Number.isSafeInteger(x)||x<min||x>max)throw Error(name+' must be '+min+' to '+max);return x};
let c={profile:g.profile,n:int(g.n,1,12,'n'),k:int(g.k,2,99,'K'),bonus:int(g.bonus,0,1,'Bonus'),pb:int(g.powerball,0,99,'Powerball'),sl:int(g.strike,0,12,'Strike'),precision:int(d.probabilities.precision,2,16,'Precision'),draws:int(s.draws,1,10000000,'Draws'),start:int(s.start_draw,1,Number.MAX_SAFE_INTEGER-10000000,'Starting draw'),ms:int(s.update_ms,20,5000,'Update interval'),seed:int(s.seed,0,4294967295,'Seed'),compare:int(s.compare,0,1,'Compare'),playPB:int(s.play_powerball,0,1,'Powerball enabled'),playStrike:int(s.play_strike,0,1,'Strike enabled')};
if(c.n+c.bonus>c.k||c.sl>c.n)throw Error('Require n + bonus ≤ K and Strike length ≤ n.');
c.rules={};c.costs={};c.payouts={};
for(let t of ['lotto','powerball','strike']){
let raw=(t==='strike'&&!c.sl||t==='powerball'&&!c.pb)?'':d.rules[t].trim();c.rules[t]=raw?raw.split(';').map(r=>{if(t==='strike')return [int(r,1,c.sl,'Strike match')];let [m,b]=r.split(',').map(x=>x.trim());if(!['0','1','*'].includes(b))throw Error('Rule requires matches, bonus: '+r);return [int(m,0,c.n,'Main matches'),b]}):[];
if(t==='strike'&&!c.sl)c.rules[t]=[];
if(t==='powerball'&&!c.pb)c.rules[t]=[];
for(let i=0;i<c.rules[t].length;i++)for(let j=0;j<i;j++){let a=c.rules[t][i],b=c.rules[t][j];if(a[0]===b[0]&&(t==='strike'||a[1]===b[1]||a[1]==='*'||b[1]==='*'))throw Error('Overlapping '+t+' rules')}
c.costs[t]=Number(d.costs[t]);if(!Number.isFinite(c.costs[t])||c.costs[t]<0)throw Error('Invalid '+t+' cost');
const pays=d.payouts[t].trim()?d.payouts[t].split(',').map(Number):[];if(pays.length<c.rules[t].length||pays.some(v=>!Number.isFinite(v)||v<0))throw Error('Missing or invalid '+t+' payout');c.payouts[t]=pays.slice(0,c.rules[t].length)
}
return c}
function toINI(c){return `; MERLIN 11. Payouts are user-configured fixed assumptions, not live official prizes.
[game]
profile=${c.profile}
n=${c.n}
k=${c.k}
bonus=${c.bonus}
powerball=${c.pb}
strike=${c.sl}
[rules]
lotto=${c.rules.lotto.map(r=>r.join(',')).join(';')}
powerball=${c.rules.powerball.map(r=>r.join(',')).join(';')}
strike=${c.rules.strike.map(r=>r[0]).join(';')}
[costs]
lotto=${c.costs.lotto}
powerball=${c.costs.powerball}
strike=${c.costs.strike}
[payouts]
lotto=${c.payouts.lotto.join(',')}
powerball=${c.payouts.powerball.join(',')}
strike=${c.payouts.strike.join(',')}
[probabilities]
mode=exact
precision=${c.precision}
[simulation]
draws=${c.draws}
start_draw=${c.start}
update_ms=${c.ms}
seed=${c.seed}
compare=${+c.compare}
play_powerball=${+c.playPB}
play_strike=${+c.playStrike}
`}
function odds(c,t,i){let [m,b]=c.rules[t][i],a,den;if(t==='strike'){let s=c.sl;den=P(c.k,s);a=0n;for(let j=0;j<=s-m;j++)a+=(j%2?-1n:1n)*C(s-m,j)*P(c.k-m-j,s-m-j);a*=C(s,m)}else{a=C(c.n,m)*C(c.k-c.n,c.n-m);den=C(c.k,c.n);if(c.bonus){den*=BigInt(c.k-c.n);a*=BigInt(b==='*'?c.k-c.n:b==='1'?c.n-m:c.k-2*c.n+m);if(a<0n)a=0n}else if(b==='1')a=0n;if(t==='powerball')den*=BigInt(c.pb)}return frac(a,den)}
function ruleName(c,t,i){let [m,b]=c.rules[t][i];if(t==='strike')return m+' exact position'+(m===1?'':'s');return m+' main'+(b==='1'?' + bonus':b==='0'&&c.bonus?' (no bonus)':'')+(t==='powerball'?' + PB':'')}
function rng(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)|0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function sample(k,n,r){let a=Array.from({length:k},(_,i)=>i+1);for(let i=0;i<n;i++){let j=i+Math.floor(r()*(k-i));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
function qp(c,r=Math.random){let a=sample(c.k,c.n,r);return {main:[...a].sort((x,y)=>x-y),pb:c.pb?1+Math.floor(r()*c.pb):0,strike:a.slice(0,c.sl)}}
function combinations(a,n){let out=[];function f(start,p){if(p.length===n){out.push([...p]);return}for(let i=start;i<=a.length-n+p.length;i++){p.push(a[i]);f(i+1,p);p.pop()}}f(0,[]);return out}
function lineText(l){return l.main.map(pad).join(' ')+(l.pb?' | '+pad(l.pb):'')+(l.strike.length?' | '+l.strike.map(pad).join(' '):'')}
function parseLine(line,c){line=line.trim().replace(/^\d+\s*[.:)]\s*/,'');let p=line.split('|').map(s=>s.trim());let nums=s=>{if(!s)return [];if(!/^\d+(?:[\s,;]+\d+)*$/.test(s))throw Error('Use integers separated by spaces');return s.split(/[\s,;]+/).map(Number)};
let main=nums(p[0]),pb=0,st=[];if(main.length===c.n+1&&p.length===1&&c.pb){pb=main.pop()}if(main.length!==c.n||new Set(main).size!==c.n||main.some(v=>v<1||v>c.k))throw Error('Main: '+c.n+' unique numbers 1–'+c.k);
if(c.pb){let q=nums(p[1]||'');if(q.length>1)throw Error('Powerball: one number');pb=q[0]||pb;if(pb&&(pb<1||pb>c.pb))throw Error('Powerball: 1–'+c.pb)}
let si=c.pb?2:1;if(p[si])st=nums(p[si]);else if(c.sl)st=main.slice(0,c.sl);if(st.length!==c.sl||new Set(st).size!==c.sl||st.some(v=>v<1||v>c.k))throw Error('Strike: '+c.sl+' unique numbers 1–'+c.k);
if(p.length>si+1)throw Error('Too many fields');return {main:[...main].sort((a,b)=>a-b),pb,strike:st}}
function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
function mask(a){let x=[0,0,0,0];for(let v of a){let i=v-1;x[i>>>5]|=1<<(i&31)}return x}
function compile(lines){return lines.map(l=>({...l,mask:mask(l.main)}))}
function makeStats(c){return {lotto:c.rules.lotto.map(()=>0),powerball:c.rules.powerball.map(()=>0),strike:c.rules.strike.map(()=>0),wins:0,winningDraws:0,spend:0,won:0,maxWins:0}}
function evaluation(c,lines,draw,pb,stats,playPB,playStrike){let d=mask(draw.slice(0,c.n)),bn=c.bonus?draw[c.n]-1:-1,w=0;for(let t of lines){let m=pop(d[0]&t.mask[0])+pop(d[1]&t.mask[1])+pop(d[2]&t.mask[2])+pop(d[3]&t.mask[3]),b=bn>=0?+!!(t.mask[bn>>>5]&(1<<(bn&31))):0;
for(let cat of ['lotto','powerball','strike']){if(cat==='powerball'&&(!playPB||t.pb!==pb||!t.pb)||cat==='strike'&&!playStrike)continue;let q=m;if(cat==='strike'){q=0;for(let j=0;j<c.sl;j++)q+=+(draw[j]===t.strike[j])}let idx=c.rules[cat].findIndex(r=>r[0]===q&&(cat==='strike'||r[1]==='*'||r[1]===String(b)));if(idx!==-1){stats[cat][idx]++;stats.won+=c.payouts[cat][idx];w++}}
}stats.wins+=w;stats.winningDraws+=+(w>0);stats.maxWins=Math.max(stats.maxWins,w);return w}
function cost(c,pb,st){return c.costs.lotto+(pb?c.costs.powerball:0)+(st?c.costs.strike:0)}
function expected(c,pb,st){let total=0;for(let t of ['lotto','powerball','strike']){if(t==='powerball'&&!pb||t==='strike'&&!st)continue;c.rules[t].forEach((_,i)=>{let [a,b]=odds(c,t,i);total+=Number(a)/Number(b)*c.payouts[t][i]})}return total}
const api={DEFAULT,C,P,frac,pad,parseINI,config,toINI,odds,ruleName,rng,sample,qp,combinations,lineText,parseLine,compile,makeStats,evaluation,cost,expected};if(typeof module!=='undefined')module.exports=api;else root.M=api;
})(typeof self!=='undefined'?self:globalThis);
