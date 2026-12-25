/* Liquid glass: edge refraction, adaptive tone, pointer light, 3D depth. Everything degrades to plain CSS. */
(()=>{"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia("(prefers-reduced-motion: reduce)").matches,solid=matchMedia("(prefers-reduced-transparency: reduce)").matches;
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
const nkHero=$("#nkh");
const header=$(".site-header,.at-site-header"),shell=$(".site-header .header-container,.at-site-header .at-nav");

/* 1. Header tone follows whatever is underneath it */
const dark=$$("[data-tone=dark],#nkh,.nkx-stats,.nk-services-section,.nk-projects-section,.nk-about-section,.nk-cta-section,main>.hero,.blog-hero,#home>.services,.bridal-carousel,#home>.gallery,.process,.contact,.delhi-coverage,main .cta,.footer");
if(header){let q=0;const tone=()=>{q=0;const y=header.getBoundingClientRect().top+36;header.classList.toggle("on-dark",dark.some(d=>{const r=d.getBoundingClientRect();return r.height>90&&r.top<=y&&r.bottom>=y}));header.classList.toggle("is-floating",scrollY>24);if(nkHero)document.body.classList.toggle("at-hero",nkHero.getBoundingClientRect().bottom>innerHeight*.45)};
 tone();addEventListener("scroll",()=>{q||(q=requestAnimationFrame(tone))},{passive:true});addEventListener("resize",tone)}

/* 2. Refraction at the rim (Chromium). Safari and Firefox keep the frosted version. */
const chromium=!!(navigator.userAgentData&&navigator.userAgentData.brands.some(b=>b.brand==="Chromium"));
const NS="http://www.w3.org/2000/svg";let defs;
function lens(el,strength){
 const w=Math.round(el.offsetWidth),h=Math.round(el.offsetHeight);if(w<40||h<30)return;
 const key=w+"x"+h;if(el.dataset.lens===key)return;el.dataset.lens=key;
 const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d"),im=x.createImageData(w,h),D=im.data;
 const R=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||h/2,h/2),band=Math.min(22,h*.42),hw=w/2,hh=h/2;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const px=i+.5-hw,py=j+.5-hh,qx=Math.abs(px)-hw+R,qy=Math.abs(py)-hh+R,mx=Math.max(qx,0),my=Math.max(qy,0),l=Math.hypot(mx,my);
  const d=-(l+Math.min(Math.max(qx,qy),0)-R);let nx=0,ny=0;
  if(d<band){const m=Math.pow(1-Math.max(d,0)/band,2);if(l>0){nx=mx/l*Math.sign(px)*m;ny=my/l*Math.sign(py)*m}else if(qx>qy)nx=Math.sign(px)*m;else ny=Math.sign(py)*m}
  const k=(j*w+i)*4;D[k]=128-nx*127;D[k+1]=128-ny*127;D[k+2]=128;D[k+3]=255}
 x.putImageData(im,0,0);
 if(!defs){const s=document.createElementNS(NS,"svg");s.setAttribute("width",0);s.setAttribute("height",0);s.setAttribute("aria-hidden","true");s.style.cssText="position:absolute;pointer-events:none";defs=document.createElementNS(NS,"defs");s.append(defs);document.body.append(s)}
 const id=el.dataset.lensId||(el.dataset.lensId="lg"+Math.random().toString(36).slice(2,8));document.getElementById(id)?.remove();
 defs.insertAdjacentHTML("beforeend",`<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b"/><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="b" in2="m" scale="${strength}" xChannelSelector="R" yChannelSelector="G"/></filter>`);
 el.style.setProperty("backdrop-filter",`url(#${id}) saturate(1.65)`,"important");
}
if(chromium&&!solid){const set=[[shell,58],[$(".mob-actions-wrap,.mobile-contact-bar"),46],[$(".nk-float-inquiry-btn"),40]].filter(a=>a[0]);
 const run=()=>set.forEach(a=>lens(a[0],a[1]));requestAnimationFrame(run);let r;addEventListener("resize",()=>{clearTimeout(r);r=setTimeout(run,200)});if(document.fonts)document.fonts.ready.then(run)}

/* 3. Light and tilt follow the pointer */
if(fine&&!still){
 const lit=".lx-btn,.ws-price-card,.camera-reel-card,.film-slide,.nk-review-card,.service-card,.card,.look-choice,.review-card,.package-booking-process article,.hero-portrait-frame,.project-card";
 const tilt=".ws-price-card,.camera-reel-card,.service-card,.card,.look-choice,.hero-portrait-frame,.project-card";
 let cur=null,ev=null,raf=0;
 const paint=()=>{raf=0;if(!cur||!ev)return;const r=cur.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
  cur.style.setProperty("--mx",(x*100).toFixed(1)+"%");cur.style.setProperty("--my",(y*100).toFixed(1)+"%");
  if(cur.matches(tilt)){cur.style.setProperty("--ry",((x-.5)*9).toFixed(2)+"deg");cur.style.setProperty("--rx",((.5-y)*7).toFixed(2)+"deg");cur.classList.add("is-tilting")}};
 const drop=el=>{el.classList.remove("is-tilting");el.style.removeProperty("--rx");el.style.removeProperty("--ry")};
 document.addEventListener("pointermove",e=>{const el=e.target.closest?.(lit)||null;if(cur&&cur!==el)drop(cur);cur=el;ev=e;if(el&&!raf)raf=requestAnimationFrame(paint)},{passive:true});
 document.addEventListener("pointerleave",()=>{if(cur)drop(cur);cur=null});
}

/* 4. Wedding Shedding hero: ambient light from the current photograph, side cards bring themselves forward */
const nk=$("#nkh"),list=nk&&$(".nkh__list",nk);
if(list){const a=document.createElement("div"),b=document.createElement("div");for(const e of[a,b]){e.className="lx-amb";e.setAttribute("aria-hidden","true");nk.prepend(e)}
 let top=a,last="";const amb=()=>{const im=$("img",list.children[4]);const src=im&&(im.currentSrc||im.src);if(!src||src===last)return;last=src;const n=top===a?b:a;n.style.backgroundImage=`url("${src}")`;n.classList.add("is-on");top.classList.remove("is-on");top=n};
 amb();new MutationObserver(amb).observe(list,{childList:true});
 list.addEventListener("click",e=>{const li=e.target.closest(".nkh__item");const i=[...list.children].indexOf(li);if(li&&i>4&&i<8&&innerWidth>767){e.preventDefault();e.stopPropagation();const nx=$(".nkh__btn--next",nk);for(let k=0;k<i-4;k++)setTimeout(()=>nx.click(),k*360)}},true)}

/* 5. Links into a closed fold open it first */
const reveal=h=>{if(!h||h.length<2)return;let el;try{el=document.getElementById(decodeURIComponent(h.slice(1)))}catch(_){return}if(!el)return;const f=el.closest("details.lx-fold");if(f&&!f.open){f.open=true;setTimeout(()=>el.scrollIntoView({behavior:still?"auto":"smooth",block:"start"}),260)}};
document.addEventListener("click",e=>{const l=e.target.closest('a[href*="#"]');if(l&&l.pathname===location.pathname)reveal(l.hash)});addEventListener("hashchange",()=>reveal(location.hash));reveal(location.hash);
})();
