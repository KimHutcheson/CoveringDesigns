/* WYLDS Universe: deterministic, coordinate indexed world model.
 * Global coordinates are metres; Y is up, Z is horizontal.
 * No external assets, services or random state are required. */
(function(root){
'use strict';
const CHUNK=96, STEP=4, SEA=0, TAU=Math.PI*2;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);
function hash(x,z,s){
 let h=(Math.imul(x|0,374761393)+Math.imul(z|0,668265263)+Math.imul(s|0,1442695041))|0;
 h=Math.imul(h^(h>>>13),1274126177); return ((h^(h>>>16))>>>0)/4294967296;
}
function seedOf(v){if(/^\s*\d+\s*$/.test(String(v)))return Number(BigInt(String(v).trim())&0xffffffffn);
 let h=2166136261;for(const c of String(v)){h=Math.imul(h^c.charCodeAt(0),16777619);}return h>>>0;}
function noise(x,z,s){let i=Math.floor(x),j=Math.floor(z),u=smooth(x-i),v=smooth(z-j);
return mix(mix(hash(i,j,s),hash(i+1,j,s),u),mix(hash(i,j+1,s),hash(i+1,j+1,s),u),v);}
function fbm(x,z,s,oct=5){let a=1,f=1,sum=0,n=0;for(let k=0;k<oct;k++){sum+=a*noise(x*f,z*f,s+k*97);n+=a;a*=.51;f*=2.03;}return sum/n;}
const PALETTE={
 Ocean:[.12,.31,.35], Shore:[.66,.57,.38], Grassland:[.37,.49,.22],
 Woodland:[.22,.40,.24], Rainforest:[.13,.34,.21], Desert:[.68,.44,.24],
 Tundra:[.47,.50,.47], Alpine:[.49,.48,.44], Snow:[.85,.89,.88],
 Wetland:[.24,.43,.31]
};
const SETTINGS={temperate:{relief:1,wet:0,heat:0},alpine:{relief:1.42,wet:.08,heat:-.13},arid:{relief:1.14,wet:-.29,heat:.16},verdant:{relief:.84,wet:.25,heat:.09},archipelago:{relief:.85,wet:.10,heat:.04},surreal:{relief:1.18,wet:.10,heat:-.01}};
function makeWorld(seed,preset='temperate'){
 const s=seedOf(seed), p=SETTINGS[preset]||SETTINGS.temperate;
 function height(x,z){
   const land=fbm(x/1050,z/1050,s+9,4), detail=fbm(x/120,z/120,s+83,5);
   const ridged=1-Math.abs(2*noise(x/320,z/320,s+123)-1);
   const mountain=clamp((fbm(x/700,z/700,s+31,4)-.39)*3.3,0,1);
   const river=Math.abs(Math.sin(z/205+2.4*noise(x/480,z/480,s+42)+x/320));
   const channel=Math.exp(-Math.pow(river/.075,2))*14;
   return (land-(preset==='archipelago'?.53:.40))*122 + ((detail-.43)*66+Math.pow(ridged,3)*mountain*70)*p.relief-channel;
 }
 function sample(x,z,h=height(x,z)){
   const wet=clamp(fbm(x/400,z/400,s+97,4)+p.wet,0,1);
   const temp=clamp(.75+(noise(x/950,z/950,s+83)-.5)*.55-h*.004+p.heat,0,1);
   let biome=h<SEA?'Ocean':h<3?'Shore':h>82||temp<.19?'Snow':h>60?'Alpine':temp<.35?'Tundra':wet<.27?'Desert':wet>.73?'Rainforest':wet>.57?'Woodland':wet>.50&&h<12?'Wetland':'Grassland';
   const b=PALETTE[biome], shade=.82+noise(x/15,z/15,s+333)*.28;
   return {h,wet,temp,biome,color:b.map(c=>c*shade)};
 }
 function objects(cx,cz){
   const out=[];
   for(let j=0;j<9;j++)for(let i=0;i<9;i++){
     const gx=cx*9+i,gz=cz*9+j,k=hash(gx,gz,s+511);
     const x=cx*CHUNK+(i+.12+.76*hash(gx,gz,s+712))*CHUNK/9,z=cz*CHUNK+(j+.12+.76*hash(gx,gz,s+813))*CHUNK/9;
     const a=sample(x,z), slope=Math.hypot(height(x+2,z)-a.h,height(x,z+2)-a.h)/2;
     if(a.h<2||slope>1.25)continue;
     let type=null;const dense={Rainforest:.93,Woodland:.77,Grassland:.23,Wetland:.38,Desert:.10,Tundra:.12,Alpine:.035,Snow:0,Shore:.03}[a.biome]||0;
     if(k<dense)type=a.biome==='Desert'?'cactus':a.biome==='Rainforest'?'broadleaf':'pine';
     else if(k>.91)type='rock';else if(k>.48 && !['Snow','Alpine','Shore'].includes(a.biome))type='shrub';
     if(type)out.push({x,z,y:a.h,type,scale:.65+hash(gx,gz,s+101)*.95,angle:hash(gx,gz,s+121)*TAU,id:gx+':'+gz});
   }
   // Rare equation shaped geological relics, derived from the Manifold Sea gyroid.
   if(hash(cx,cz,s+2987)>.88){let x=(cx+.5)*CHUNK,z=(cz+.5)*CHUNK,h=height(x,z);
   if(h>5)out.push({x,z,y:h,type:'gyroid',scale:1.2+hash(cx,cz,s+29),angle:hash(cx,cz,s+30)*TAU,id:'g'+cx+':'+cz});}
   return out;
 }
 function fauna(cx,cz){
   const a=[];for(let i=0;i<4;i++){const gx=cx*7+i,gz=cz*7-i;
   const x=(cx+.1+.8*hash(gx,gz,s+44))*CHUNK,z=(cz+.1+.8*hash(gx,gz,s+46))*CHUNK,v=sample(x,z);
   if(v.h>3&&v.temp>.24&&v.wet>.3&&hash(gx,gz,s+49)>.30)a.push({x,z,y:v.h,energy:.7+hash(gx,gz,s+50)*.3,angle:hash(gx,gz,s+51)*TAU,phase:hash(gx,gz,s+52)*TAU,id:gx+':'+gz});
   }return a;
 }
 function spawn(){let best={x:0,z:0,y:height(0,0)},score=-Infinity;
 for(let z=-288;z<=288;z+=24)for(let x=-288;x<=288;x+=24){let a=sample(x,z);if(a.h<4||a.h>63)continue;
 let v=height(x,z+100), w=height(x,z+48),q=height(x+95,z+185);
 let f= (a.h-w)*.32+(q-v)*.17-Math.abs(a.h-24)*.3-(Math.abs(x)+Math.abs(z))*.007 + (a.biome==='Woodland'?5:0);
 if(f>score){score=f;best={x,z,y:a.h};}}
 return best;}
 function weather(x,z,t){const a=sample(x,z),v=fbm(x/1100+t*.0015,z/1100-t*.0009,s+901,3);
 if(v+a.wet*.35>.72)return a.temp<.36?'snow':'rain';
 if(v>.52&&a.wet>.58)return 'fog';return 'clear';}
 return {seed:s,preset, height,sample,objects,fauna,spawn,weather};
}
// Same unwarped gyroid trigonometric expression as the original Manifold Sea.
// The 3D relic is a sampled band of its level set, not a volumetric cave.
function gyroid(x,y,z){return Math.sin(x)*Math.cos(y)+Math.sin(y)*Math.cos(z)+Math.sin(z)*Math.cos(x);}
const api={CHUNK,STEP,SEA,PALETTE,SETTINGS,hash,noise,fbm,seedOf,makeWorld,gyroid,clamp,mix};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Wylds=api;
})(typeof globalThis==='undefined'?this:globalThis);
