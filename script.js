const $=q=>document.querySelector(q),sim=$("#sim");
let C,i=0,tab=0,ans=[];
const P=a=>a.map(t=>`<p>${t}</p>`).join("");
function prog(t,n){$("#prog").innerHTML=`<span>${t}</span>`+(n?`<div>${C.questions.map((_,k)=>`<i class="${k<n?"on":""}"></i>`).join("")}</div>`:"")}
function show(h){$("#main").innerHTML=h;$("#main").scrollTop=0}
function showQ(){
 const q=C.questions[i],sc=C.mode=="scored";prog(`Question ${i+1} of ${C.questions.length}`,i+1);
 show((C.image?`<figure class="ban"><img src="${C.image}" alt="${C.imageAlt||""}"></figure>`:"")+`<div class="card2"><h3>${q.text}</h3>${q.options.map((o,k)=>`<button class="opt" data-k="${k}">${o}</button>`).join("")}${sc?`<button class="btn" id="chk" disabled>${C.ui.check}</button> <button class="btn ghost" id="skip">${C.ui.skip}</button>`:""}</div><aside class="card2" id="fb"><h4>Feedback</h4><p class="muted">${C.ui.waiting}</p></aside>`);
 document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>sc?select(+b.dataset.k,b):choose(+b.dataset.k));
 if(sc){$("#chk").onclick=check;$("#skip").onclick=()=>{ans[i]=-1;next()}}
}
function lock(k){document.querySelectorAll(".opt").forEach((b,n)=>{b.disabled=true;if(n==k)b.classList.add("sel")})}
function next(){if(i==C.questions.length-1)return results();i++;showQ()}
function choose(k){ /* feedback mode */
 ans[i]=k;lock(k);if(i==C.questions.length-1)return results();
 $("#fb").innerHTML=`<h4>Feedback</h4>${P(C.questions[i].feedback)}<button class="btn" id="next">${C.ui.next}</button>`;
 $("#next").onclick=next;
}
function select(k,b){ /* scored mode */
 ans[i]=k;document.querySelectorAll(".opt").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");$("#chk").disabled=false;
}
function check(){
 const ok=ans[i]===C.questions[i].correct;lock(ans[i]);$("#chk").disabled=true;$("#skip").disabled=true;
 $("#fb").innerHTML=`<h4 class="${ok?"ok":"no"}">${ok?"Correct!":"Incorrect!"}</h4><button class="btn" id="next">${C.ui.next}</button>`;
 $("#next").onclick=next;
}
function moreBtns(){$("#more").onclick=()=>{tab=0;insights()};$("#again").onclick=()=>start(key)}
let key;
function results(){
 const n=C.questions.length;prog("Results",n);
 if(C.mode=="scored"){
  const sc=C.questions.filter((q,x)=>ans[x]===q.correct).length;
  show(`<div class="card2 wide"><h2>${C.ui.resultsTitle}</h2><h3>${sc}/${n} correct</h3>`+C.questions.map((q,x)=>`<section class="blk"><h4>Question ${x+1}</h4><p><strong>${q.text}</strong></p><p>Your answer: ${ans[x]>=0?q.options[ans[x]]:"Skipped"}</p><p>Correct answer: ${q.options[q.correct]}</p>${P(q.feedback)}</section>`).join("")+`<p class="note">${C.ui.disclaimer}</p><button class="btn" id="more">${C.ui.more} →</button> <button class="btn ghost" id="again">${C.ui.restart}</button></div>`);
 }else{
  const q=C.questions[n-1],k=ans[n-1];
  show(`<div class="card2 wide"><h2>${C.ui.resultsTitle}</h2><p class="muted">${C.ui.resultsSub}</p><blockquote>${q.options[k]}</blockquote><h4>Feedback</h4>${P(q.feedback["ABC"[k]])}<p class="note">${C.ui.disclaimer}</p><button class="btn" id="more">${C.ui.more} →</button> <button class="btn ghost" id="again">${C.ui.restart}</button></div>`);
 }
 moreBtns();
}
function insights(){
 prog("Insights",0);const t=C.insights[tab],edu=C.mode=="edu";
 show(`<div class="card2 wide"><div class="tabs">${C.insights.map((x,n)=>`<button class="tab ${n==tab?"on":""}" data-n="${n}">${x.tab}</button>`).join("")}</div>${t.blocks.map(b=>`<section class="blk"><h3>${b.h}</h3>${P(b.p||[])}${b.ul?`<ul>${b.ul.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}</section>`).join("")}<p class="note">${C.ui.disclaimer}</p>${edu?"":`<button class="btn ghost" id="back">← Back to Results</button> `}<button class="btn" id="end">Close</button></div>`);
 document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{tab=+b.dataset.n;insights()});
 if(!edu)$("#back").onclick=results;$("#end").onclick=close_;
}
function start(k){key=k;C=CONTENT[k];i=0;tab=0;ans=[];$("#simtitle").textContent=C.title;sim.classList.add("on");document.body.style.overflow="hidden";C.mode=="edu"?insights():showQ()}
function close_(){sim.classList.remove("on");document.body.style.overflow=""}
document.querySelectorAll("[data-start]").forEach(b=>b.onclick=()=>start(b.dataset.start));
$("#x").onclick=close_;
document.querySelectorAll(".soon").forEach(b=>b.onclick=()=>{$("#pt").textContent=b.dataset.name;$("#pop").classList.add("on")});
$("#pc").onclick=()=>$("#pop").classList.remove("on");
/* PAGES */
function showPage(){
  const ids=["home","explore","about","resources"];
  const h=location.hash.slice(1);
  const p=ids.includes(h)?h:"home";
  document.querySelectorAll("[data-p]").forEach(s=>s.classList.toggle("on",s.dataset.p===p));
  close_();
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",showPage);
showPage();

/* SHOW CORRECT ANSWER + WHY */
function check(){
  const q=C.questions[i],ok=ans[i]===q.correct;
  lock(ans[i]);$("#chk").disabled=true;$("#skip").disabled=true;
  document.querySelectorAll(".opt")[q.correct].style.cssText="border:2px solid #8fe3b0";
  $("#fb").innerHTML=`<h4 class="${ok?"ok":"no"}">${ok?"Correct!":"Incorrect"}</h4>${ok?"":`<p><strong>Correct answer:</strong> ${q.options[q.correct]}</p>`}${P(q.feedback)}<button class="btn" id="next">Next</button>`;
  $("#next").onclick=next;
}
