/* Pure, dependency-free combinatorics used by the educational widgets. */
(function(root){
'use strict';
const choose=(n,k)=>{if(!Number.isInteger(n)||!Number.isInteger(k)||n<0||k<0||k>n)return 0;k=Math.min(k,n-k);let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
function combinations(values,k){const out=[];function visit(start,a){if(a.length===k){out.push(a.slice());return}for(let i=start;i<=values.length-(k-a.length);i++){a.push(values[i]);visit(i+1,a);a.pop()}}if(k>=0&&k<=values.length)visit(0,[]);return out}
const range=n=>Array.from({length:n},(_,i)=>i+1);
const matches=(a,b)=>a.reduce((n,x)=>n+Number(b.includes(x)),0);
const best=(wheel,d)=>wheel.reduce((m,b)=>Math.max(m,matches(b,d)),0);
const qualifying=(draw,s,q)=>matches(draw,s)>=q;
function exact(wheel,domain,t){const histogram=Array(wheel[0]?.length+1||1).fill(0);let hits=0,covered=0,sum=0,squares=0,min=Infinity;for(const d of domain){const m=best(wheel,d),w=wheel.reduce((x,b)=>x+Number(matches(b,d)>=t),0);histogram[m]=(histogram[m]||0)+1;min=Math.min(min,m);hits+=w;sum+=w;squares+=w*w;covered+=Number(m>=t)}const n=domain.length;return{n,covered,min:n?min:null,probability:n?covered/n:null,mean:n?sum/n:null,variance:n?Math.max(0,squares/n-(sum/n)**2):null,histogram,hits}}
function distribution(v,k,s){if(!Number.isInteger(v)||!Number.isInteger(k)||!Number.isInteger(s)||k<0||k>v||s<0||s>v)throw Error('Invalid population parameters.');const den=choose(v,k);return range(k+1).map(i=>{const j=i-1,n=choose(s,j)*choose(v-s,k-j);return{j,n,p:n/den}})}
function volume(v,k,t){let n=0;for(let j=t;j<=k;j++)n+=choose(k,j)*choose(v-k,k-j);return n}
function conditionalVolume(s,k,q,t){let n=0;for(let j=t;j<=Math.min(k,q);j++)n+=choose(k,j)*choose(s-k,q-j);return n}
function sampleDistinct(items,n){const copy=items.slice();for(let i=0;i<n;i++){const j=i+Math.floor(Math.random()*(copy.length-i));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy.slice(0,n)}
const toy={V:range(8),S:range(5),k:3,q:2,t:2,universal:[[1,2,3],[1,2,4],[1,3,4],[5,6,7],[5,6,8],[5,7,8]],conditional:[[1,2,3],[1,4,5],[2,4,5],[3,4,5]]};
const API={choose,combinations,range,matches,best,qualifying,exact,distribution,volume,conditionalVolume,sampleDistinct,toy};if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.LCT=API;
})(typeof globalThis!=='undefined'?globalThis:this);
