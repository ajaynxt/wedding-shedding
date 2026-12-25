/* Site motion. Elements stay visible without JavaScript: nothing is hidden in CSS. */
(()=>{"use strict";
if(!("IntersectionObserver" in window)||!Element.prototype.animate||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
const bar=document.createElement("div");bar.className="mp-progress";bar.setAttribute("aria-hidden","true");document.body.append(bar);
const EASE="cubic-bezier(.2,.7,.2,1)",small=innerWidth<720;
const kinds={
 /* headings are uncovered from the baseline */
 title:[{clipPath:"inset(0 0 100% 0)",translate:"0 26px"},{clipPath:"inset(0 0 -20% 0)",translate:"0 0"}],
 /* photographs open like a shutter */
 photo:[{clipPath:"inset(14% 10%)",scale:"1.08"},{clipPath:"inset(0)",scale:"1"}],
 card:[{opacity:0,translate:"0 26px"},{opacity:1,translate:"0 0"}],
 track:[{opacity:.2,translate:"56px 0"},{opacity:1,translate:"0 0"}]};
const time={title:820,photo:1000,card:640,track:900};
const rules=[
["track","main .portfolio-slider-track,main .films-slider-track,main .regional-slider-track,main .services-slider-track,main .nk-reviews-slider-track,main .camera-reel-track"],
["title","main h2"],
["card",".ws-price-card,.package-booking-process article,.ws-crew-item,.ws-seo-faq details,.ws-advance-offer,.ws-price-panel,.custom-packages-banner,main .card,main article"],
["photo",".nkx-feat__main img,.nkx-feat__inset img,.nk-about-section img,.ws-at-partner img[width='1000'],main figure img"]];
const jobs=new Map();
for(const [kind,sel] of rules)for(const el of document.querySelectorAll(sel)){
 if(jobs.has(el)||el.closest("#nkh,#xmas,dialog,[role=dialog]"))continue;
 let p=el.parentElement,inside=false;while(p&&p.tagName!=="MAIN"){const k=jobs.get(p);if(k==="track"||k==="card"){inside=true;break}p=p.parentElement}
 if(!inside)jobs.set(el,kind);
}
const io=new IntersectionObserver(list=>{let i=0;
 for(const e of list){if(!e.isIntersecting)continue;io.unobserve(e.target);
  if(e.boundingClientRect.top<innerHeight*.35)continue;
  const kind=jobs.get(e.target);
  e.target.animate(kinds[kind],{duration:time[kind]*(small?.75:1),delay:kind==="card"?Math.min(i++,4)*70:0,easing:EASE,fill:"backwards"});
 }},{rootMargin:"0px 0px -2% 0px"});
for(const el of jobs.keys())if(el.getBoundingClientRect().top>innerHeight)io.observe(el);
})();
