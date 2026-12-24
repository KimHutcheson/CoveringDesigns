'use strict';
(()=>{
const $=id=>document.getElementById(id), W=Wylds, C=W.CHUNK, S=W.STEP;
const canvas=$('scene'), gl=canvas.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true});
if(!gl){$('error').hidden=false;$('error').textContent='WYLDS requires WebGL 2. Enable hardware acceleration in Chrome, Edge or Firefox.';return;}
const V=`#version 300 es
precision highp float;precision highp int;
layout(location=0) in vec3 aPos;layout(location=1) in vec3 aNormal;layout(location=2) in vec3 aColor;
uniform vec3 eye,right,up,forward,objectOffset;uniform float aspect,farPlane,time;uniform int mode;
out vec3 pos,norm,col,bary;out float depth;
void main(){pos=aPos+objectOffset;if(mode==1)pos.y+=.08*sin(pos.x*.13+time*1.2)*cos(pos.z*.12+time*.75);
vec3 d=pos-eye;depth=dot(d,forward);float f=1.42;float n=.12;
gl_Position=vec4(dot(d,right)*f/aspect,dot(d,up)*f,(farPlane+n)/(farPlane-n)*depth-2.*farPlane*n/(farPlane-n),depth);
norm=aNormal;col=aColor;bary=gl_VertexID%3==0?vec3(1,0,0):gl_VertexID%3==1?vec3(0,1,0):vec3(0,0,1);gl_PointSize=3.;}`;
const F=`#version 300 es
precision highp float;precision highp int;
in vec3 pos,norm,col,bary;in float depth;uniform vec3 eye,sun,skyColor;uniform float time,day,farPlane,fog;uniform int mode,wire;
out vec4 outColor;
void main(){
 if(mode==2){outColor=vec4(col,0.57);return;}
 if(wire==1){vec3 d=fwidth(bary);vec3 edge=smoothstep(vec3(0.),d*1.4,bary);float line=1.-min(min(edge.x,edge.y),edge.z);if(line<.08)discard;outColor=vec4(mix(vec3(.08,.32,.16),vec3(.31,.97,.54),line)*exp(-max(depth,0.)/farPlane),1.);return;}
 float sunlight=max(0.,dot(normalize(norm),sun)),ambient=.29+.28*day;float fogAmount=1.-exp(-pow(max(depth,0.)/max(fog,1.),1.36));
 vec3 color=col*(ambient+sunlight*.68*day)*(day*.64+.36);
 if(mode==1){float waves=sin(pos.x*.26+time*1.3)+sin(pos.z*.32-time*1.7)+sin((pos.x+pos.z)*.55-time*.7);
 float fresnel=pow(1.-abs(normalize(eye-pos).y),3.);color=mix(vec3(.065,.24,.29)*(.5+.5*day),skyColor,.15+fresnel*.65)+waves*.017;float glint=pow(max(dot(reflect(-sun,normalize(vec3(.09*cos(pos.x*.26+time),1.,.1*sin(pos.z*.32-time)))),normalize(eye-pos)),0.),64.);color+=vec3(.88,.75,.47)*glint*day*.7;}
 else {float variation=sin(pos.x*.8+sin(pos.z*.64))*sin(pos.z*.66+pos.y)*.025;color+=variation; }
 outColor=vec4(mix(color,skyColor,clamp(fogAmount,0.,.97)),1.);
}`;
const SV=`#version 300 es
precision highp float;precision highp int;out vec2 uv;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));uv=p*2.-1.;gl_Position=vec4(uv,0.,1.);}`;
const SF=`#version 300 es
precision highp float;precision highp int;in vec2 uv;uniform vec3 eye,forward,right,up,sun,skyColor;uniform float aspect,time,day,cloudiness;uniform int wire;out vec4 outColor;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return .52*n(p)+.26*n(p*2.03)+.13*n(p*4.09)+.065*n(p*8.2);}
void main(){vec3 ray=normalize(forward+(uv.x*aspect*right+uv.y*up)/1.42);
if(wire==1){outColor=vec4(mix(vec3(.007,.023,.016),vec3(.018,.067,.039),max(0.,ray.y)),1.);return;}
float y=max(ray.y,0.);vec3 zen=mix(vec3(.012,.027,.065),vec3(.19,.45,.68),day);
vec3 c=mix(skyColor,zen,pow(y,.6));float d=max(0.,dot(ray,sun));c+=vec3(.55,.39,.17)*pow(d,12.)*day*.38;c+=vec3(1.,.86,.55)*smoothstep(.9985,.9995,d)*day;
if(ray.y>.025){vec2 p=(eye.xz+ray.xz*(200.-eye.y)/max(ray.y,.05))*.007+vec2(time*.013,time*.008);float f=fb(p);float cloud=smoothstep(.56-cloudiness*.25,.79-cloudiness*.27,f)*smoothstep(.025,.15,ray.y);vec3 cl=mix(vec3(.32,.39,.44),vec3(.91,.95,.95),day)*(1.-.3*cloudiness);c=mix(c,cl,cloud*.91);}
if(day<.22&&ray.y>.05){float star=step(.9985,h(floor(ray.xz/(1.+ray.y)*650.)));c+=star*(1.-day*4.)*.7;}
outColor=vec4(c,1.);}`;
function program(v,f){let p=gl.createProgram();function sh(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s);gl.deleteShader(s);}sh(gl.VERTEX_SHADER,v);sh(gl.FRAGMENT_SHADER,f);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p;}
let meshP,skyP;try{meshP=program(V,F);skyP=program(SV,SF);}catch(e){$('error').hidden=false;$('error').textContent='Graphics initialization failed: '+e.message;return;}
const uniforms=new Map();function loc(p,k){let u=uniforms.get(p);if(!u){u=new Map();uniforms.set(p,u);}if(!u.has(k))u.set(k,gl.getUniformLocation(p,k));return u.get(k);}
const u1=(p,k,v)=>gl.uniform1f(loc(p,k),v),ui=(p,k,v)=>gl.uniform1i(loc(p,k),v),u3=(p,k,v)=>gl.uniform3fv(loc(p,k),v);
function normal(a,b,c){let u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],m=Math.hypot(...n)||1;return n.map(x=>x/m);}
function tri(q,a,b,c,col,n){n=n||normal(a,b,c);for(let p of [a,b,c])q.push(...p,...n,...col);}
function quad(q,a,b,c,d,col,n){tri(q,a,b,c,col,n);tri(q,a,c,d,col,n);}
function cone(q,x,y,z,r0,r1,h,col,angle=0,N=7,ox=0,oz=0){for(let i=0;i<N;i++){let a=angle+i*2*Math.PI/N,b=angle+(i+1)*2*Math.PI/N;
 const p=[x+r0*Math.cos(a),y,z+r0*Math.sin(a)],v=[x+r0*Math.cos(b),y,z+r0*Math.sin(b)],t=[x+ox+r1*Math.cos(b),y+h,z+oz+r1*Math.sin(b)],s=[x+ox+r1*Math.cos(a),y+h,z+oz+r1*Math.sin(a)];
 quad(q,p,s,t,v,col);if(r1>0)tri(q,[x+ox,y+h,z+oz],t,s,col,[0,1,0]);}}
function ellipsoid(q,x,y,z,rx,ry,rz,col,angle=0,N=7){let rings=3;function p(j,i){let lat=-Math.PI/2+j*Math.PI/rings,a=i*2*Math.PI/N+angle;return[x+rx*Math.cos(lat)*Math.cos(a),y+ry*Math.sin(lat),z+rz*Math.cos(lat)*Math.sin(a)];}
for(let j=0;j<rings;j++)for(let i=0;i<N;i++){let a=p(j,i),b=p(j,i+1),c=p(j+1,i+1),d=p(j+1,i);quad(q,a,d,c,b,col);}}
function addObject(q,o){let {x,y,z,scale:k,angle:a,type:t}=o;
 if(t==='pine'){cone(q,x,y,z,.22*k,.15*k,2.7*k,[.28,.19,.11],a,6);for(let j=0;j<3;j++)cone(q,x,y+(1.4+j*1.0)*k,z,(1.7-j*.38)*k,0,(2.5-j*.28)*k,[.12+j*.027,.29+j*.038,.18+j*.023],a+j*.4,8,.15*k,0);}
 else if(t==='broadleaf'){cone(q,x,y,z,.32*k,.18*k,3.8*k,[.30,.22,.14],a,7);for(let j=0;j<4;j++){let b=a+j*1.9,dist=j===0?0:1*k;ellipsoid(q,x+Math.cos(b)*dist,y+(3.6+j*.10)*k,z+Math.sin(b)*dist,1.6*k,1.15*k,1.45*k,[.13+j*.016,.36+j*.022,.19],b,6);}}
 else if(t==='cactus'){cone(q,x,y,z,.35*k,.28*k,2.8*k,[.24,.48,.26],a,7);cone(q,x,y+1.05*k,z,.16*k,.14*k,1.2*k,[.25,.46,.26],a,6,.75*k,0);}
 else if(t==='rock'){ellipsoid(q,x,y+.48*k,z,1.5*k,.95*k,1.04*k,[.45,.44,.39],a,5);}
 else if(t==='shrub'){ellipsoid(q,x,y+.42*k,z,.8*k,.55*k,.7*k,[.26,.41,.24],a,5);}
 else if(t==='gyroid'){let n=12,step=.59;for(let j=0;j<n;j++)for(let i=0;i<n;i++)for(let l=0;l<n;l++){
  let X=(i-n/2)*step,Y=(j-n/2)*step,Z=(l-n/2)*step,g=W.gyroid(X,Y,Z);
  if(Math.abs(g)<.23&&X*X+Y*Y+Z*Z<11.5){let xx=x+X*k,zz=z+Z*k,yy=y+(Y+3.3)*k;ellipsoid(q,xx,yy,zz,.37*k,.37*k,.37*k,[.27,.53,.47],a,5);}
 }}
}
// Store sector-local vertices so distant world coordinates do not lose GPU precision.
let viewOrigin={x:0,z:0};
function localVertices(data,ox,oz){const a=new Float32Array(data.length);for(let i=0;i<data.length;i+=9){a[i]=data[i]-ox;a[i+1]=data[i+1];a[i+2]=data[i+2]-oz;for(let j=3;j<9;j++)a[i+j]=data[i+j];}return a;}
function buffer(data,usage=gl.STATIC_DRAW,ox=0,oz=0){let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,localVertices(data,ox,oz),usage);return {b,n:data.length/9,ox,oz};}
function draw(b,mode=0,primitive=gl.TRIANGLES){if(!b||!b.n)return;ui(meshP,'mode',mode);u3(meshP,'objectOffset',[b.ox-viewOrigin.x,0,b.oz-viewOrigin.z]);gl.bindBuffer(gl.ARRAY_BUFFER,b.b);for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12);}gl.drawArrays(primitive,0,b.n);}
let world,cam,chunks=new Map(),queued=[],seed,simTime=0,paused=false,flying=true,weather='clear',lastUI=0,frameCounter=0,fps=0,lastFps=0;
const keys=new Set();let hour=9,wire=false,wheelTravel=0,wheelStrafe=0;
const pitchLimit=Math.PI/2-.015;
function groundHeight(x,z){return Math.max(world.height(x,z),0);}
function resetMovement(){keys.clear();wheelTravel=wheelStrafe=0;}
function movementSpeed(){const speed=Number($('speed').value)||17;return flying?speed:Math.max(1,speed*.35);}
function speedLabel(){$('speedtext').textContent=Math.round(movementSpeed())+' m/s';}
function moveCamera(dx,dy,dz){cam.x+=dx;cam.z+=dz;const ground=groundHeight(cam.x,cam.z);
 if(flying)cam.y=Math.max(cam.y+dy,ground+2.5);else cam.y=ground+1.75;
}
function buildChunk(cx,cz){const terrain=[],props=[],water=[],plants=[];let x0=cx*C,z0=cz*C,N=C/S,grid=[];
 for(let j=0;j<=N;j++){let row=[];for(let i=0;i<=N;i++){let x=x0+i*S,z=z0+j*S;row.push([x,world.height(x,z),z]);}grid.push(row);}
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){let a=grid[j][i],b=grid[j+1][i],c=grid[j+1][i+1],d=grid[j][i+1];
 let s=world.sample((a[0]+c[0])/2,(a[2]+c[2])/2,(a[1]+b[1]+c[1]+d[1])/4);
 quad(terrain,a,b,c,d,s.color);
 }
 // Only issue a liquid plane where some terrain crosses sea level.
 if(grid.some(row=>row.some(p=>p[1]<.1)))quad(water,[x0,0,z0],[x0,0,z0+C],[x0+C,0,z0+C],[x0+C,0,z0],[.1,.3,.3],[0,1,0]);
 for(let o of world.objects(cx,cz)){addObject(props,o);if(['shrub','pine','broadleaf'].includes(o.type))plants.push({...o,food:1});}
 return {cx,cz,land:buffer(terrain,gl.STATIC_DRAW,x0,z0),props:buffer(props,gl.STATIC_DRAW,x0,z0),water:buffer(water,gl.STATIC_DRAW,x0,z0),plants,animals:world.fauna(cx,cz)};
}
function dispose(c){for(let k of ['land','props','water'])gl.deleteBuffer(c[k].b);}
function updateChunks(immediate=false){let cx=Math.floor(cam.x/C),cz=Math.floor(cam.z/C),r=Number($('distance').value),want=new Set(),q=[];
 for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){let a=cx+dx,b=cz+dz,k=a+':'+b;want.add(k);if(!chunks.has(k))q.push({a,b,k,d:dx*dx+dz*dz});}
 for(let [k,c] of chunks)if(!want.has(k)){dispose(c);chunks.delete(k);}
 q.sort((a,b)=>a.d-b.d);queued=q;
 if(immediate){for(let i=0;i<Math.min(9,q.length);i++){let o=queued.shift();chunks.set(o.k,buildChunk(o.a,o.b));}}
}
function generate(){seed=$('seed').value.trim()||'3855859';$('seed').value=seed;world=W.makeWorld(seed,$('preset').value);for(let c of chunks.values())dispose(c);chunks.clear();queued=[];
 let s=world.spawn();resetMovement();cam={x:s.x,z:s.z,y:Math.max(s.y,0)+(flying?18:1.75),yaw:.18,pitch:-.11};simTime=0;
 updateChunks(true);$('notice').textContent='World '+world.seed+' · coordinate seeded terrain';drawMap();updateSurvey(0);}
function basis(){let {yaw:a,pitch:b}=cam,s=Math.sin(a),c=Math.cos(a),p=Math.sin(b),q=Math.cos(b);return {forward:[s*q,p,c*q],right:[c,0,-s],up:[-s*p,q,-c*p]};}
const skyVAO=gl.createVertexArray();const meshVAO=gl.createVertexArray();let dyn=buffer([],gl.DYNAMIC_DRAW),particle=buffer([],gl.DYNAMIC_DRAW);
function dynamic(b,data){b.ox=viewOrigin.x;b.oz=viewOrigin.z;gl.bindBuffer(gl.ARRAY_BUFFER,b.b);gl.bufferData(gl.ARRAY_BUFFER,localVertices(data,b.ox,b.oz),gl.DYNAMIC_DRAW);b.n=data.length/9;}
function stepFauna(dt){for(let c of chunks.values()){for(let p of c.plants)p.food=Math.min(1,p.food+dt*.012);for(let a of c.animals){if(a.energy<=0)continue;let near=null,dd=Infinity;for(let p of c.plants){let d=(p.x-a.x)**2+(p.z-a.z)**2;if(p.food>.06&&d<dd){dd=d;near=p;}}
 if(near&&dd<4){let take=Math.min(near.food,dt*.12);near.food-=take;a.energy=Math.min(1,a.energy+take*1.4);}
 else {let angle=near?Math.atan2(near.x-a.x,near.z-a.z):a.angle+.19*Math.sin(simTime+a.phase),speed=1.1+.8*a.energy;let nx=a.x+Math.sin(angle)*dt*speed,nz=a.z+Math.cos(angle)*dt*speed;
 if(nx>c.cx*C+1&&nx<(c.cx+1)*C-1&&nz>c.cz*C+1&&nz<(c.cz+1)*C-1&&world.height(nx,nz)>2){a.x=nx;a.z=nz;a.angle=angle;}else a.angle+=Math.PI*dt;
 a.energy=Math.max(0,a.energy-dt*.0015);}
 a.y=world.height(a.x,a.z);
 }}}
function wildlife(){let q=[];for(let c of chunks.values())for(let a of c.animals){if(a.energy<=0||Math.hypot(a.x-cam.x,a.z-cam.z)>250)continue;let {x,z,y,angle}=a,co=[.64,.40,.20],s=Math.sin(angle),t=Math.cos(angle),v=[s,t];
 ellipsoid(q,x,y+.75,z,.37,.39,.64,co,-angle,6);
 ellipsoid(q,x+.51*s,y+1.05,z+.51*t,.22,.28,.24,[.73,.49,.27],angle,5);
 for(let i of [-1,1])for(let j of [-1,1])cone(q,x+i*.23+t*j*.08,y,z+j*.34,.058,.065,.72,[.37,.26,.17],0,4,0,0);
 }return q;}
function precipitation(){let q=[],now=simTime;for(let i=0;i<320;i++){let rx=(W.hash(i,9,75)-.5)*65,rz=(W.hash(i,8,45)-.5)*65,ry=W.hash(i,4,91)*42;let y=cam.y+24-((ry+now*(weather==='snow'?3:19))%42);let x=cam.x+rx+Math.sin(now*.85+i)*.6,z=cam.z+rz;let color=weather==='snow'?[.91,.96,1]:[.52,.72,.87];q.push(x,y,z,0,1,0,...color);if(weather==='rain')q.push(x+.22,y-1.3,z+.12,0,1,0,...color);}return q;}
function render(){let w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio,1.5);if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}gl.viewport(0,0,canvas.width,canvas.height);
 viewOrigin={x:Math.floor(cam.x/4096)*4096,z:Math.floor(cam.z/4096)*4096};
 let b=basis(),eye=[cam.x-viewOrigin.x,cam.y,cam.z-viewOrigin.z],solar=(hour-6)/24*2*Math.PI,day=W.clamp(Math.sin(solar)*1.3+.22,.045,1),sun=[Math.cos(solar)*.87,Math.sin(solar)*.87,.49],farPlane=(Number($('distance').value)+.45)*C+Math.max(0,cam.y);
 let sky=[.13+.52*day,.20+.49*day,.29+.43*day],cloudiness=weather==='clear'?.08:weather==='fog'?.65:.91;
 if(weather!=='clear')sky=sky.map((v,i)=>v*(i===2?.8:.82)+.06);if(wire)sky=[.012,.04,.02];
 const fog=Math.max(weather==='fog'?86:weather==='rain'?170:weather==='snow'?140:farPlane*.63,cam.y*.75);
 function common(p){u3(p,'eye',eye);u3(p,'right',b.right);u3(p,'up',b.up);u3(p,'forward',b.forward);u3(p,'sun',sun);u3(p,'skyColor',sky);u1(p,'aspect',w/h);u1(p,'time',simTime);u1(p,'day',day);ui(p,'wire',wire?1:0);}
 gl.clearColor(...sky,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(skyVAO);gl.useProgram(skyP);common(skyP);u3(skyP,'eye',[cam.x,cam.y,cam.z]);u1(skyP,'cloudiness',cloudiness);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.DEPTH_TEST);gl.bindVertexArray(meshVAO);gl.useProgram(meshP);common(meshP);u1(meshP,'farPlane',farPlane*1.3);u1(meshP,'fog',fog);
 const visible=[];for(let c of chunks.values()){let dx=(c.cx+.5)*C-cam.x,dz=(c.cz+.5)*C-cam.z;let ahead=dx*Math.sin(cam.yaw)+dz*Math.cos(cam.yaw),side=Math.abs(dx*b.right[0]+dz*b.right[2]);if(Math.abs(cam.pitch)<.65&&(ahead < -C*.86 || side > (Math.max(ahead,0)+C)*w/h/1.42+C*.86))continue;visible.push(c);draw(c.land);draw(c.props);}if(!wire)for(let c of visible)draw(c.water,1);
 dynamic(dyn,wildlife());draw(dyn);
 if(!wire&&(weather==='rain'||weather==='snow')){dynamic(particle,precipitation());gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);draw(particle,2,weather==='rain'?gl.LINES:gl.POINTS);gl.depthMask(true);gl.disable(gl.BLEND);}
}
function drawMap(){if(!world)return;let can=$('map'),ctx=can.getContext('2d'),n=64,img=ctx.createImageData(n,n),r=150;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){let x=cam.x+(i/n-.5)*r*2,z=cam.z+(j/n-.5)*r*2,a=world.sample(x,z),col=a.color,k=(j*n+i)*4;
 let light=.85+W.clamp(a.h/85,0,1)*.25;img.data[k]=col[0]*255*light;img.data[k+1]=col[1]*255*light;img.data[k+2]=col[2]*255*light;img.data[k+3]=255;}
 let tmp=document.createElement('canvas');tmp.width=n;tmp.height=n;tmp.getContext('2d').putImageData(img,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(tmp,0,0,180,180);ctx.strokeStyle='#e0f3d322';for(let i=30;i<180;i+=30){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,180);ctx.moveTo(0,i);ctx.lineTo(180,i);ctx.stroke();}
 ctx.save();ctx.translate(90,90);ctx.rotate(Math.PI-cam.yaw);ctx.fillStyle='#fff';ctx.strokeStyle='#14231e';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(6,7);ctx.lineTo(0,4);ctx.lineTo(-6,7);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();}
function updateSurvey(now){let v=world.sample(cam.x,cam.z),d=Math.round(((180-cam.yaw*180/Math.PI)%360+360)%360)%360,head=['N','NE','E','SE','S','SW','W','NW'][Math.round(d/45)%8]; // +Z is south
 $('compass').innerHTML='<span>·</span><strong>'+head+' '+String(d).padStart(3,'0')+'°</strong><span>·</span>';
 $('biome').textContent=v.biome;$('coords').textContent='X '+Math.round(cam.x)+' / Z '+Math.round(cam.z);$('elev').textContent=Math.round(v.h)+' m';$('temp').textContent=Math.round(v.temp*42-8)+' °C';$('wet').textContent=Math.round(v.wet*100)+'%';
 $('altitude').textContent=Math.round(cam.y)+' m';$('climate').textContent=weather[0].toUpperCase()+weather.slice(1);let a=0,p=0,f=0;for(let c of chunks.values()){a+=c.animals.filter(a=>a.energy>0&&Math.hypot(a.x-cam.x,a.z-cam.z)<250).length;for(let o of c.plants){p++;f+=o.food;}}
 $('animals').textContent=a;$('forage').textContent=p?Math.round(f/p*100)+'%':'N/A';$('chunks').textContent=chunks.size;$('fps').textContent=fps||'—';drawMap();}
function timeLabel(){let mins=Math.floor(hour*60);$('hourtext').textContent=String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');}
let last=performance.now(),previousCenter='';
function frame(now){let dt=Math.min(.065,(now-last)/1000);last=now;frameCounter++;if(now-lastFps>1000){fps=Math.round(frameCounter*1000/(now-lastFps||1000));frameCounter=0;lastFps=now;}
 if($('helpdialog').open)resetMovement();
 // Movement uses normalized 3D directions in Flight and horizontal directions in Walk.
 if(keys.has('j'))cam.yaw-=dt*1.35;if(keys.has('l'))cam.yaw+=dt*1.35;
 if(keys.has('i'))cam.pitch=W.clamp(cam.pitch+dt,-pitchLimit,pitchLimit);if(keys.has('k'))cam.pitch=W.clamp(cam.pitch-dt,-pitchLimit,pitchLimit);
 cam.yaw=((cam.yaw+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;
 const b=basis(), f=flying?b.forward:[Math.sin(cam.yaw),0,Math.cos(cam.yaw)], r=b.right;
 const forward=Number(keys.has('w')||keys.has('arrowup'))-Number(keys.has('s')||keys.has('arrowdown'));
 const side=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
 const vertical=flying?Number(keys.has('e')||keys.has('pageup'))-Number(keys.has('q')||keys.has('pagedown')):0;
 let x=f[0]*forward+r[0]*side,y=f[1]*forward+vertical,z=f[2]*forward+r[2]*side;
 const len=Math.hypot(x,y,z)||1,speed=movementSpeed()*(keys.has('shift')?4:1),travel=speed*dt;
 // Accumulate every wheel event: no fixed travel distance; consume smoothly each frame.
 function consume(v){return Math.sign(v)*Math.min(Math.abs(v),Math.max(45,speed*4)*dt);}
 const wheel=consume(wheelTravel),strafe=consume(wheelStrafe);wheelTravel-=wheel;wheelStrafe-=strafe;
 moveCamera(x/len*travel+f[0]*wheel+r[0]*strafe,y/len*travel+f[1]*wheel,z/len*travel+f[2]*wheel+r[2]*strafe);
 let center=Math.floor(cam.x/C)+':'+Math.floor(cam.z/C)+':'+$('distance').value;if(center!==previousCenter){previousCenter=center;updateChunks();}
 if(queued.length){let o=queued.shift();if(!chunks.has(o.k))chunks.set(o.k,buildChunk(o.a,o.b));}
 if(!paused){simTime+=dt;if($('cycle').checked){hour=(hour+dt*.025)%24;$('hour').value=hour;timeLabel();}stepFauna(dt);}
 weather=$('weather').value==='auto'?world.weather(cam.x,cam.z,simTime):$('weather').value;wire=$('matrix').checked;render();
 if(now-lastUI>430){lastUI=now;updateSurvey(now);}requestAnimationFrame(frame);}
 $('generate').onclick=generate;$('random').onclick=()=>{let a=new Uint32Array(1);crypto.getRandomValues(a);$('seed').value=a[0];generate();};
 $('preset').onchange=()=>{};$('seed').addEventListener('keydown',e=>{if(e.key==='Enter')generate();});
 $('speed').oninput=speedLabel;$('hour').oninput=()=>{hour=Number($('hour').value);timeLabel();};$('distance').oninput=()=>{$('disttext').textContent=Number($('distance').value)*C+' m';updateChunks();};
 $('fly').onclick=()=>{flying=!flying;resetMovement();moveCamera(0,0,0);speedLabel();$('fly').textContent=flying?'✦ Flight':'◈ Walk';$('fly').classList.toggle('active',flying);$('notice').textContent=flying?'Free flight · look and scroll in any direction':'Walk mode · follow the landscape';};
 $('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'▶ Resume':'Ⅱ Pause';$('pause').classList.toggle('active',paused);$('notice').textContent=paused?'Ecology and time paused · exploration remains active':'Simulation resumed';};
 $('home').onclick=()=>{let s=world.spawn();cam.x=s.x;cam.z=s.z;cam.y=Math.max(s.y,0)+(flying?18:1.75);cam.yaw=.18;cam.pitch=-.11;resetMovement();updateChunks();$('notice').textContent='Returned to survey origin';};
 $('capture').onclick=()=>{let a=document.createElement('a');a.download='WYLDS_'+world.seed+'_'+Math.round(cam.x)+'_'+Math.round(cam.z)+'.png';a.href=canvas.toDataURL('image/png');a.click();};
 $('collapse').onclick=()=>{let s=$('settings');s.hidden=!s.hidden;$('collapse').textContent=s.hidden?'+':'−';};
 window.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA'].includes(document.activeElement?.tagName)||$('helpdialog').open||e.ctrlKey||e.metaKey||e.altKey)return;let k=e.key.toLowerCase();if(['w','a','s','d','q','e','i','j','k','l','shift','arrowup','arrowdown','arrowleft','arrowright','pageup','pagedown'].includes(k)){e.preventDefault();keys.add(k);}});
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
 window.addEventListener('blur',resetMovement);window.addEventListener('wylds-help-open',resetMovement);
 window.addEventListener('focusin',e=>{if(['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName))resetMovement();});
 canvas.addEventListener('wheel',e=>{if(e.ctrlKey||$('helpdialog').open)return;e.preventDefault();canvas.focus({preventScroll:true});
 const units=e.deltaMode===1?16:e.deltaMode===2?canvas.clientHeight:1;
 const factor=movementSpeed()/17*.11*(e.shiftKey?4:1);
 wheelTravel-=(e.deltaY||0)*units*factor;wheelStrafe+=(e.deltaX||0)*units*factor;
 },{passive:false});
 let dragging=false,px=0,py=0;canvas.addEventListener('pointerdown',e=>{dragging=true;px=e.clientX;py=e.clientY;canvas.focus();canvas.setPointerCapture(e.pointerId);});canvas.addEventListener('pointermove',e=>{if(dragging){cam.yaw+=(e.clientX-px)*.006;cam.pitch=W.clamp(cam.pitch+(py-e.clientY)*.005,-pitchLimit,pitchLimit);px=e.clientX;py=e.clientY;}});canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);canvas.addEventListener('lostpointercapture',()=>dragging=false);
 for(let el of document.querySelectorAll('[data-key]')){el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);keys.add(el.dataset.key);});for(let n of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(n,()=>keys.delete(el.dataset.key));}
 window.wyldsDebug={state:()=>({seed:world.seed,preset:world.preset,position:{...cam},chunks:chunks.size,weather,paused,flying,wire,simTime,glError:gl.getError()}),world:()=>world};
 speedLabel();generate();requestAnimationFrame(frame);
})();
