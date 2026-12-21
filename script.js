const $=q=>document.querySelector(q),E=CONTENT,sim=$("#sim");
let i=0,tab=0,pick=0;
const P=a=>a.map(t=>`<p>${t}</p>`).join("");
function prog(t,n){$("#prog").innerHTML=`<span>${t}</span>`+(n?`<div>${[1,2,3,4,5].map(k=>`<i class="${k<=n?"on":""}"></i>`).join("")}</div>`:"")}
function show(h){$("#main").innerHTML=h;$("#main").scrollTop=0}
function showQ(){
 const q=E.questions[i];prog(`Question ${i+1} of ${E.questions.length}`,i+1);
 show(`<div class="card2"><h3>${q.text}</h3>${q.options.map((o,k)=>`<button class="opt" data-k="${k}">${o}</button>`).join("")}</div><aside class="card2" id="fb"><h4>Feedback</h4><p class="muted">${E.ui.waiting}</p></aside>`);
 document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>choose(+b.dataset.k));
}
function choose(k){
 pick=k;document.querySelectorAll(".opt").forEach((b,n)=>{b.disabled=true;if(n==k)b.classList.add("sel")});
 if(i==E.questions.length-1)return results();
 $("#fb").innerHTML=`<h4>Feedback</h4>${P(E.questions[i].feedback)}<button class="btn" id="next">${E.ui.next}</button>`;
 $("#next").onclick=()=>{i++;showQ()};
}
function results(){
 const q=E.questions[i];prog("Results",E.questions.length);
 show(`<div class="card2 wide"><h2>${E.ui.resultsTitle}</h2><p class="muted">${E.ui.resultsSub}</p><blockquote>${q.options[pick]}</blockquote><h4>Feedback</h4>${P(q.feedback["ABC"[pick]])}<p class="note">${E.ui.disclaimer}</p><button class="btn" id="more">${E.ui.more} →</button> <button class="btn ghost" id="again">${E.ui.restart}</button></div>`);
 $("#more").onclick=()=>{tab=0;insights()};$("#again").onclick=start;
}
function insights(){
 prog("Insights",0);const t=E.insights[tab];
 show(`<div class="card2 wide"><div class="tabs">${E.insights.map((x,n)=>`<button class="tab ${n==tab?"on":""}" data-n="${n}">${x.tab}</button>`).join("")}</div>${t.blocks.map(b=>`<section class="blk"><h3>${b.h}</h3>${P(b.p||[])}${b.ul?`<ul>${b.ul.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}</section>`).join("")}<p class="note">${E.ui.disclaimer}</p><button class="btn ghost" id="back">← Back to Results</button> <button class="btn" id="end">Close</button></div>`);
 document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{tab=+b.dataset.n;insights()});
 $("#back").onclick=results;$("#end").onclick=close_;
}
function start(){i=0;$("#simtitle").textContent=E.title;sim.classList.add("on");document.body.style.overflow="hidden";showQ()}
function close_(){sim.classList.remove("on");document.body.style.overflow=""}
$("#start-schizophrenia").onclick=start;$("#x").onclick=close_;
document.querySelectorAll(".soon").forEach(b=>b.onclick=()=>{$("#pt").textContent=b.dataset.name;$("#pop").classList.add("on")});
$("#pc").onclick=()=>$("#pop").classList.remove("on");
