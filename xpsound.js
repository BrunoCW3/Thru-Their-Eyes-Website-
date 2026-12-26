/* A DIFFERENT SOUND AND LOOK FOR EACH MOMENT */
(function(){
let ac,on=true,n=0;
const main=document.querySelector("#main"),talk=window.speechSynthesis;
function tone(f,len,vol,when=0){
  if(!ac)return;
  const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when;
  o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);
  o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len);
}
function say(text,pitch,rate,volume){
  if(!talk)return;
  const u=new SpeechSynthesisUtterance(text);
  u.lang="en-US";u.pitch=pitch;u.rate=rate;u.volume=volume;talk.speak(u);
}
document.addEventListener("click",e=>{
  if(e.target.id==="go"&&on){ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();say(" ",1,1,0);}
  if(e.target.id==="stop"&&talk)talk.cancel();
  if(e.target.closest(".x")&&talk)talk.cancel();
},true);
function fx(w){
  const title=document.querySelector("#simtitle").textContent,i=n++,s=w.style;
  if(/schizo/i.test(title)){ /* several different voices */
    if(on)say(w.textContent,[.5,1.5,.9][i%3],[.9,1.1,.8][i%3],.7);
  }else if(/bipolar/i.test(title)){ /* fast and bright, then slow and dim */
    const high=i<9;
    s.fontSize=high?18+i*2+"px":"16px";s.color=high?"#ffd98a":"#9fb4cc";
    s.animationDuration=high?"1.6s":"4s";
    if(on)tone(high?330+i*60:140,high?.2:1.8,.12);
  }else if(/ptsd|trauma/i.test(title)){ /* heartbeat */
    w.parentNode.animate([{boxShadow:"inset 0 0 20px #0000"},{boxShadow:"inset 0 0 90px #000d"},{boxShadow:"inset 0 0 20px #0000"}],900);
    if(on){tone(110,.18,.35);tone(90,.2,.25,.25);}
  }else{ /* OCD: one voice, thoughts pile up */
    s.left="30%";s.top=[4,86,14,76,24,66][i%6]+"%";s.animationDuration="9s";
    if(on){tone(700,.06,.1);say(w.textContent,1,1.1,.6);}
  }
}
new MutationObserver(list=>{
  list.forEach(m=>m.addedNodes.forEach(x=>{if(x.classList&&x.classList.contains("w"))fx(x)}));
  const go=main.querySelector("#go");
  if(go&&!main.querySelector("#snd")){
    n=0;
    const b=document.createElement("button");
    b.id="snd";b.className="btn ghost";
    const label=()=>b.textContent=on?"Sound: On":"Sound: Off";
    label();b.onclick=()=>{on=!on;label()};
    go.parentNode.append(" ",b);
  }
}).observe(main,{childList:true,subtree:true});
})();
