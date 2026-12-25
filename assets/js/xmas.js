/* Christmas greeting: lights and snow. Loaded only 18-31 December (IST). */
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
    const b=make("g",{});b.style.setProperty("--on",(first?250+n/total*1100:0)+"ms");b.style.setProperty("--tw",(3+(n*7%5)*.6)+"s");
    b.append(make("circle",{r:17,cy:8,class:"xmas__glow"}),make("rect",{x:-1.6,y:-1,width:3.2,height:4,rx:.8,class:"xmas__cap"}),make("path",{d:"M0 3C3.6 5 3.8 10 0 14C-3.8 10-3.6 5 0 3Z",class:"xmas__glass c"+n%3}));
    g.append(b);wire.append(g);n++;
  }
}
lights();
const cv=document.createElement("canvas");cv.className="xmas__snow";cv.setAttribute("aria-hidden","true");
const ctx=cv.getContext("2d"),hero=box.nextElementSibling;
let W=0,H=0,flakes=[],raf=0,last=0,visible=true;
function size(){
  lights();if(still.matches||!hero)return;
  const dpr=Math.min(devicePixelRatio||1,1.5);W=box.clientWidth;H=Math.min(box.offsetHeight+hero.offsetHeight,1100);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+"px";ctx.setTransform(dpr,0,0,dpr,0,0);
  const n=W<600?26:58;
  flakes=Array.from({length:n},()=>{const z=Math.random();return{x:Math.random()*W,y:Math.random()*H,r:.9+z*2.3,v:14+z*30,s:6+z*16,p:Math.random()*6.28,a:.35+z*.5}});
}
function draw(now){
  raf=0;if(!visible||document.hidden||still.matches)return;
  const dt=Math.min((now-last)/1000,.05);last=now;ctx.clearRect(0,0,W,H);ctx.fillStyle="#fff";
  for(const f of flakes){
    f.y+=f.v*dt;f.p+=dt*.7;if(f.y>H+4){f.y=-4;f.x=Math.random()*W}
    ctx.globalAlpha=f.a*Math.min(1,(H-f.y)/160);if(ctx.globalAlpha<=0)continue;
    ctx.beginPath();ctx.arc(f.x+Math.sin(f.p)*f.s,f.y,f.r,0,6.283);ctx.fill();
  }
  raf=requestAnimationFrame(draw);
}
const play=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(draw)}};
if(!still.matches&&hero){box.append(cv);size();new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)play()}).observe(cv);document.addEventListener("visibilitychange",play)}
still.addEventListener("change",()=>{ctx.clearRect(0,0,W,H);if(!still.matches)play()});
let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{if(box.clientWidth!==W||!W)size()},180)});
box.querySelector("button").addEventListener("click",()=>{box.hidden=true;visible=false;try{sessionStorage.setItem("xmas-closed","1")}catch(_){}});
})();
