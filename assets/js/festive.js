/* Festive greeting: lights and snow, golden sparks, or kites. The calendar is in index.html. */
(()=>{"use strict";
const box=document.getElementById("xmas");if(!box)return;
const still=matchMedia("(prefers-reduced-motion: reduce)");
const wire=box.querySelector(".xmas__wire"),NS="http://www.w3.org/2000/svg";
const make=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};
let lastW=0;
function lights(){
  const w=box.clientWidth;if(!w||w===lastW)return;const first=!lastW;lastW=w;
  const swags=Math.max(2,Math.round(w/250)),span=w/swags,per=w<600?4:5,sag=w<600?9:20;
  wire.setAttribute("viewBox",`0 0 ${w} 60`);wire.replaceChildren();
  let d="M0 0";for(let i=0;i<swags;i++)d+=` Q${(i+.5)*span} ${sag*2} ${(i+1)*span} 0`;
  const rg=make("radialGradient",{id:"xmGlowFill"});rg.append(make("stop",{offset:0,"stop-color":"#ffd98a","stop-opacity":.75}),make("stop",{offset:1,"stop-color":"#ffc65a","stop-opacity":0}));wire.append(rg,make("path",{d,class:"xmas__cord",pathLength:1}));
  let n=0;const total=swags*per;
  for(let i=0;i<swags;i++)for(let j=0;j<per;j++){
    const t=(j+.5)/per,x=(i+t)*span,y=4*sag*t*(1-t);
    const g=make("g",{class:"xmas__bulb",transform:`translate(${x.toFixed(1)} ${y.toFixed(1)})`});
    const b=make("g",{});b.style.setProperty("--on",(first?120+n/total*550:0)+"ms");b.style.setProperty("--tw",(3+(n*7%5)*.6)+"s");
    b.append(make("circle",{r:17,cy:8,class:"xmas__glow"}),make("rect",{x:-1.6,y:-1,width:3.2,height:4,rx:.8,class:"xmas__cap"}),make("path",{d:"M0 3C3.6 5 3.8 10 0 14C-3.8 10-3.6 5 0 3Z",class:"xmas__glass c"+n%3}));
    g.append(b);wire.append(g);n++;
  }
}
if(!(box.dataset.fest||"").startsWith("sankranti"))lights();
const cv=document.createElement("canvas");cv.className="xmas__snow";cv.setAttribute("aria-hidden","true");
const ctx=cv.getContext("2d"),hero=box.nextElementSibling;
const fest=box.dataset.fest||"christmas",snow=fest==="christmas",kite=fest.startsWith("sankranti"),bursts=fest==="newyear";
let W=0,H=0,flakes=[],sparks=[],kites=[],next=0,raf=0,last=0,visible=true;
const rnd=(a,b)=>a+Math.random()*(b-a);
function size(){
  if(!kite)lights();if(still.matches&&!kite||!hero)return;
  const dpr=Math.min(devicePixelRatio||1,1.5);W=box.clientWidth;H=Math.min(box.offsetHeight+hero.offsetHeight,1100);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+"px";ctx.setTransform(dpr,0,0,dpr,0,0);
  const sm=W<600;
  flakes=kite?[]:Array.from({length:sm?26:58},()=>{const z=Math.random();return{x:Math.random()*W,y:Math.random()*H,r:snow?.9+z*2.3:.7+z*1.5,v:snow?14+z*30:-(8+z*18),s:6+z*16,p:Math.random()*6.28,a:.35+z*.5}});
  kites=!kite?[]:(sm?[[.09,96,17,0],[.2,142,11,2]]:[[.055,118,25,0],[.15,166,19,1],[.245,112,21,2],[.755,116,21,3],[.845,164,18,0]]).map(([x,y,r,c],i)=>({x:x*W,y,r,c,p:i*1.7}));
  if(still.matches&&kite)paintKites(0);
}
const KC=[["#f1c04a","#c4342b"],["#e4572e","#ffe19a"],["#2f9e8f","#f7e3b0"],["#d23c77","#ffd166"]];
function paintKites(t){
  for(const k of kites){
    const x=k.x+Math.sin(t*.55+k.p)*9,y=k.y+Math.sin(t*.8+k.p*2)*7,r=k.r,a=Math.sin(t*.7+k.p)*.22+(k.x<W/2?.3:-.3),[c1,c2]=KC[k.c],side=k.x<W/2?-1:1;
    const g=ctx.createLinearGradient(x,y,x,y+190);g.addColorStop(0,"rgba(255,255,255,.55)");g.addColorStop(1,"rgba(255,255,255,0)");
    ctx.strokeStyle=g;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+side*8,y+100,x+side*46,y+190);ctx.stroke();
    ctx.save();ctx.translate(x,y);ctx.rotate(a);
    const tri=(p,c)=>{ctx.fillStyle=c;ctx.beginPath();p.forEach(([u,v],i)=>i?ctx.lineTo(u*r,v*r):ctx.moveTo(u*r,v*r));ctx.fill()};
    tri([[0,-1.1],[0,1.1],[-1,0]],c1);tri([[0,-1.1],[1,0],[0,1.1]],c2);tri([[0,1],[.32,1.5],[-.32,1.5]],c1);
    ctx.strokeStyle="rgba(40,20,5,.55)";ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(0,-1.1*r);ctx.lineTo(0,1.1*r);ctx.moveTo(-r,0);ctx.quadraticCurveTo(0,-1.05*r,r,0);ctx.stroke();
    ctx.restore();
  }
}
function burst(){const left=Math.random()<.5,x=left?rnd(.05,.27)*W:rnd(.73,.95)*W,y=rnd(100,210),c=["255,214,120","255,240,200","240,170,70"][Math.random()*3|0];for(let i=0;i<34;i++){const a=i/34*6.283,v=rnd(48,74);sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,l:rnd(1.1,1.7),c})}}
function draw(now){
  raf=0;if(!visible||document.hidden||still.matches)return;
  const dt=Math.min((now-last)/1000,.05);last=now;ctx.clearRect(0,0,W,H);ctx.fillStyle=snow?"#fff":"#ffe2a0";
  for(const f of flakes){
    f.y+=f.v*dt;f.p+=dt*(snow?.7:1.6);if(f.y>H+4){f.y=-4;f.x=Math.random()*W}else if(f.y<-4){f.y=H;f.x=Math.random()*W}
    ctx.globalAlpha=Math.max(0,f.a*Math.min(1,(H-f.y)/160)*(snow?1:.55+.45*Math.sin(f.p*2)));if(ctx.globalAlpha<=0)continue;
    ctx.beginPath();ctx.arc(f.x+Math.sin(f.p*(snow?1:.4))*f.s,f.y,f.r,0,6.283);ctx.fill();
  }
  ctx.globalAlpha=1;
  if(bursts){if(now>next){burst();next=now+rnd(1500,2600)}sparks=sparks.filter(p=>(p.t+=dt)<p.l);for(const p of sparks){const q=p.t/p.l;p.vx*=1-1.3*dt;p.vy=p.vy*(1-1.3*dt)+26*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;ctx.fillStyle=`rgba(${p.c},${1-q})`;ctx.beginPath();ctx.arc(p.x,p.y,1.7*(1-q*.5),0,6.283);ctx.fill()}}
  if(kite)paintKites(now/1000);
  raf=requestAnimationFrame(draw);
}
const play=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(draw)}};
if((!still.matches||kite)&&hero){box.append(cv);size();new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)play()}).observe(cv);document.addEventListener("visibilitychange",play)}
still.addEventListener("change",()=>{ctx.clearRect(0,0,W,H);if(!still.matches)play();else if(kite)paintKites(0)});
let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{if(box.clientWidth!==W||!W)size()},180)});
box.querySelector("button").addEventListener("click",()=>{box.hidden=true;visible=false;try{sessionStorage.setItem("festive-closed",fest)}catch(_){}});
})();
