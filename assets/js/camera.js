/* Camera footer: playback, eye focus, shutter and tilt */
(()=>{const f=document.querySelector(".wsc");if(!f)return;const $=s=>f.querySelector(s),slides=[...f.querySelectorAll(".wsc-slide")],n=slides.length,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
$(".wsc-yr").textContent=new Date().getFullYear();if(!n)return;
const af=$(".wsc-af"),amb=$(".wsc-amb"),play=$(".wsc-play"),info=$(".wsc-info"),screen=$(".wsc-screen"),cam=$(".wsc-cam");let i=0,timer=0,seen=false,paused=still,lockT=0;
const lamps=[0,1].map(()=>amb.appendChild(document.createElement("i")));let lamp=0;
function light(){const im=slides[i].querySelector("img");lamp^=1;lamps[lamp].style.backgroundImage=`url("${im.getAttribute("src")}")`;lamps.forEach((l,k)=>l.classList.toggle("on",k===lamp))}
function focus(){const[x,y,s]=slides[i].dataset.af.split(" ");af.classList.remove("lock");af.classList.add("seek");af.style.cssText=`--x:${x}%;--y:${y}%;--s:${s}%`;clearTimeout(lockT);lockT=setTimeout(()=>{af.classList.remove("seek");af.classList.add("lock")},420)}
function show(k){slides[i].classList.remove("is-on");i=(k+n)%n;const s=slides[i];s.classList.add("is-on");$(".wsc-cat").textContent=s.dataset.cat;$(".wsc-ttl").textContent=s.dataset.t;$(".wsc-ctr").textContent=`${i+1}/${n}`;focus();if(seen)light()}
function run(){clearInterval(timer);if(!paused&&seen&&!document.hidden)timer=setInterval(()=>show(i+1),3000)}
function go(d){show(i+d);run()}
function label(){f.classList.toggle("is-paused",paused);play.setAttribute("aria-label",paused?"Play slideshow":"Pause slideshow")}
const all=(q,fn)=>f.querySelectorAll(q).forEach(b=>b.onclick=fn);all(".wsc-prev",()=>go(-1));all(".wsc-next",()=>go(1));play.onclick=()=>{paused=!paused;label();run()};
info.onclick=()=>info.setAttribute("aria-pressed",String(!f.classList.toggle("no-info")));
all(".wsc-shutter",()=>{f.classList.remove("is-shot");void f.offsetWidth;f.classList.add("is-shot");setTimeout(()=>go(1),still?0:80);setTimeout(()=>f.classList.remove("is-shot"),240)});
screen.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(d)}});
let sx=null;screen.addEventListener("touchstart",e=>{sx=e.touches[0].clientX},{passive:true});screen.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>36)go(d<0?1:-1)},{passive:true});
new IntersectionObserver(([e])=>{const was=seen;seen=e.isIntersecting;if(seen&&!was)light();run()},{threshold:.15}).observe(cam);document.addEventListener("visibilitychange",run);
if(!still&&matchMedia("(hover:hover) and (pointer:fine)").matches){const st=$(".wsc-stage");st.addEventListener("pointermove",e=>{const r=st.getBoundingClientRect();cam.style.setProperty("--cy",((e.clientX-r.left)/r.width-.5)*9+"deg");cam.style.setProperty("--cx",(.5-(e.clientY-r.top)/r.height)*5+"deg")});st.addEventListener("pointerleave",()=>{cam.style.setProperty("--cx","0deg");cam.style.setProperty("--cy","0deg")})}
label();focus()})();
