/* Homepage photo viewer */
(()=>{const box=document.querySelector(".hm-box"),t=[...document.querySelectorAll(".hm-ph")];if(!box||!t.length||!box.showModal)return;const im=box.querySelector("img"),n=box.querySelector(".hm-box-n");let i=0,x=null;
const show=k=>{i=(k+t.length)%t.length;im.src=t[i].dataset.full;im.alt=t[i].querySelector("img").alt;n.textContent=`${i+1} / ${t.length}`};
t.forEach((b,k)=>b.addEventListener("click",()=>{show(k);box.showModal();document.documentElement.style.overflow="hidden"}));
box.addEventListener("close",()=>{document.documentElement.style.overflow="";t[i].focus({preventScroll:true})});
box.querySelector(".hm-box-x").onclick=()=>box.close();box.querySelector(".hm-box-p").onclick=()=>show(i-1);box.querySelector(".hm-box-f").onclick=()=>show(i+1);
box.addEventListener("click",e=>{if(e.target===box)box.close()});box.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();show(i+d)}});
box.addEventListener("touchstart",e=>{x=e.touches[0].clientX},{passive:true});box.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>44)show(i+(d<0?1:-1))},{passive:true})})();
