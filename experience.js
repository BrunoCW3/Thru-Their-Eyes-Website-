/* "THROUGH THEIR EYES" MOMENTS */
(function(){
const css=document.createElement("style");
css.textContent=`
#sim:has(#xp){background:linear-gradient(#0007,#0007),url("images/First page .JPEG") center/cover}
#sim:has(#xp) :is(.top,.prog){background:transparent;border:0}
#sim:has(#xp) :is(.top,.prog) *,#xp,#xp *{color:#fff}
#xp{text-align:center}
#xp .stage{position:relative;height:320px;display:flex;align-items:center;justify-content:center;overflow:hidden}
#xp .read{font-size:21px;max-width:420px;margin:0}
#xp .w{position:absolute;max-width:45%;font-style:italic;opacity:0;animation:whisper 3.2s ease-in-out forwards}
@keyframes whisper{30%,65%{opacity:.75}}`;
document.head.append(css);
const X={
schizophrenia:{intro:"other thoughts interrupt",gap:()=>1600,
 lines:["Did you hear that?","You already read that line.","Someone said your name.","Are they looking at you?","Wait. What was that?","Something feels different."],
 end:"For some people with schizophrenia, focusing can feel like this. Most people with schizophrenia are not violent."},
bipolar:{intro:"your thoughts speed up and then slow down",gap:n=>n<9?900-n*60:2200,
 lines:["A new idea!","Start it now!","Who needs sleep?","Call everyone!","Buy it today!","I can do everything.","Another plan!","Faster!","No time to stop!","So tired.","Everything feels heavy.","Maybe tomorrow."],
 end:"Bipolar disorder can involve periods of very high energy and periods of low mood, usually lasting days or longer."},
ptsd:{intro:"a feeling of being on alert interrupts. There are no images of trauma and no sounds",gap:()=>1800,
 lines:["Was that a noise?","Check the exit.","Stay alert.","Your heart is racing.","Am I safe here?","Look behind you."],
 end:"For some people with PTSD, the body can stay on alert even in a safe place."},
ocd:{intro:"a doubt keeps coming back",gap:()=>1400,
 lines:["Did you lock the door?","Check again.","Are you sure?","What if you forgot?","Just one more time.","Check again."],
 end:"For some people with OCD, doubts return again and again and can lead to repeated actions. OCD is more than liking things tidy."}
};
function moment(k,next,label){
  const m=X[k];
  prog("Experience",0);
  show(`<div class="card2 wide" id="xp"><h2>See it through their eyes</h2><p>Try to read a short sentence while ${m.intro}. It takes about 20 seconds. This is optional, and you can stop at any time.</p><button class="btn" id="go">Start</button> <button class="btn ghost" id="pass">Skip</button></div>`);
  const end=()=>{
    $("#xp").innerHTML=`<h2>Take a breath</h2><p>${m.end}</p><p>This was a short, simplified illustration. Experiences differ, and treatment and support can help.</p><button class="btn" id="res">${label}</button>`;
    $("#res").onclick=next;
  };
  $("#pass").onclick=next;
  $("#go").onclick=()=>{
    $("#xp").innerHTML=`<div class="stage"><p class="read">The library closes at six. Please return your books to the front desk before you leave.</p></div><button class="btn ghost" id="stop">Stop</button>`;
    const stage=$("#xp .stage");let n=0,t;
    const tick=()=>{
      if(!stage.isConnected||!sim.classList.contains("on"))return;
      if(n==12)return end();
      const w=document.createElement("span");
      w.className="w";w.textContent=m.lines[n%m.lines.length];
      w.style.left=[4,52,28][n%3]+"%";
      w.style.top=[6,78,20,68,32,88][n%6]+"%";
      stage.append(w);t=setTimeout(tick,m.gap(n++));
    };
    tick();
    $("#stop").onclick=()=>{clearTimeout(t);end()};
  };
}
/* schizophrenia + bipolar: after the questions */
const realResults=window.results;
window.results=function(){
  if(!X[key]||ans.seen)return realResults();
  ans.seen=true;
  moment(key,realResults,"See my results");
};
/* PTSD: before the educational content */
const realStart=window.start;
window.start=function(k){
  realStart(k);
  if(k==="ptsd")moment(k,insights,"Learn about PTSD");
};
/* OCD: opens from its card */
const ocd=document.querySelector("#explore .soon");
if(ocd)ocd.onclick=()=>{
  $("#simtitle").textContent="Obsessive-Compulsive Disorder (OCD)";
  sim.classList.add("on");document.body.style.overflow="hidden";
  moment("ocd",()=>{close_();location.hash="explore"},"Back to conditions");
};
})();
