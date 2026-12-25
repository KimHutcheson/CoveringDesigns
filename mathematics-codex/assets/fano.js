(() => {
'use strict';
const host=document.getElementById('fanoLab');if(!host)return;
const triples=[[1,4,2],[2,5,3],[3,6,1],[1,7,5],[2,7,6],[3,7,4],[4,5,6]];
const points=Array.from(host.querySelectorAll('[data-point]'));
const paths=Array.from(host.querySelectorAll('[data-line]'));
const buttons=Array.from(host.querySelectorAll('[data-select-line]'));
const status=document.getElementById('fanoStatus');
let selected=[],line=-1;
function render(){
 points.forEach(el=>{let p=Number(el.dataset.point);el.classList.toggle('selected',selected.includes(p));el.classList.toggle('active',line>=0&&triples[line].includes(p));el.setAttribute('aria-pressed',String(selected.includes(p)))});
 paths.forEach(el=>el.classList.toggle('active',Number(el.dataset.line)===line));
 buttons.forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.selectLine)===line)));
 if(line>=0)status.textContent='Line '+(line+1)+' contains points '+triples[line].join(', ')+'. '+(selected.length===2?'The two selected points determine exactly this line.':'');
 else status.textContent=selected.length?'Point '+selected[0]+' selected. Choose a second point.':'Select any two points, or choose one of the seven lines.';
}
function point(p){if(selected.length===2||line>=0)selected=[];line=-1;if(selected.includes(p)){selected=[]}else{selected.push(p)}if(selected.length===2)line=triples.findIndex(t=>selected.every(x=>t.includes(x)));render()}
points.forEach(el=>{el.addEventListener('click',()=>point(Number(el.dataset.point)));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();point(Number(el.dataset.point))}})});
buttons.forEach(btn=>btn.addEventListener('click',()=>{line=Number(btn.dataset.selectLine);selected=[];render()}));
document.getElementById('fanoReset').addEventListener('click',()=>{line=-1;selected=[];render()});render();
})();
