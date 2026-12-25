const row=document.querySelector("#explore .cards");
row.querySelectorAll(".card").forEach(c=>{
  const v=document.createElement("video");
  v.src=`images/${c.dataset.start||"ocd"}.mp4`;
  v.muted=v.loop=v.autoplay=v.playsInline=true;
  v.onerror=()=>v.remove();
  c.prepend(v);
});
const nav=document.createElement("div");
nav.className="slide-nav";
[["‹",-1,"Previous"],["›",1,"Next"]].forEach(([t,d,label])=>{
  const b=document.createElement("button");
  b.textContent=t;
  b.setAttribute("aria-label",label);
  b.onclick=()=>row.scrollBy({left:d*(row.firstElementChild.offsetWidth+16),behavior:"smooth"});
  nav.append(b);
});
row.after(nav);
