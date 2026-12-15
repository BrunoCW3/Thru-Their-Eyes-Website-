const S=[
{id:"s",n:"Schizophrenia",t:"A world where reality feels less certain.",
m:"Cold lights flicker down a night corridor and the screen edges tremble as speech bubbles appear and vanish.",
q:"Passing a group in the hallway, you catch scraps of words and feel they are talking about you. What do you do?",
o:["Breathe deeply, focus on a fixed point ahead and keep walking.","Stop, stare at them and loudly ask what they are saying about you.","Press against the wall, close your eyes and try to decode every word and gesture as a hidden sign."],
b:[{m:"The trembling eases and your steps find a steady rhythm.",q:"You arrive, but the doubt still echoes faintly as you try to organize your tasks. What next?",o:["Write your tasks as simple steps and tell someone you trust if the tension rises.","Replay the whole corridor in your head to be sure you missed nothing.","Drop what you were doing and stare into space."],out:"You reduced the immediate escalation of tension, staying functional and seeking clarity."},
{m:"The speech bubble pulses red-purple and the camera lurches closer, raising the friction.",q:"The confrontation draws strange looks and your heart races. How do you react?",o:["Step back, breathe slowly and find a calm space.","Keep pressing, trying to prove you heard right.","Leave in a hurry, exhausted and misunderstood."],out:"Reacting to a perceived stimulus often increases emotional exhaustion and distrust without bringing calm."},
{m:"The background darkens and your field of view narrows, spotlighting tiny sights and sounds.",q:"With attention locked on details, time slows and starting any task feels hard. What do you do?",o:["Find a quiet place and ask someone close to help plan the next step.","Keep analyzing every sound and movement until it makes sense.","Isolate for hours and postpone important commitments."],out:"Perceptual tension combined with low initiative and isolation can make daily life harder without support."}],
basis:"NIMH: psychotic symptoms can include hearing voices and fixed beliefs of being watched; negative symptoms reduce motivation and cause withdrawal; cognitive symptoms affect attention and decisions. Stigma-free support matters."},
{id:"o",n:"OCD",t:"A mind that never stops checking.",
m:"A counter ticks in the corner as your hand nears the door handle, but the image pulls you back to the faucet and stove with a looping intrusive thought.",
q:"You already checked, but an insistent intrusive thought says something dangerous may happen if you do not check again. What do you do?",
o:["Acknowledge the thought without forcing an answer, accept the discomfort and head out.","Go back and repeat the check several times until it feels certain.","Ask someone to confirm everything is fine before you leave."],
b:[{m:"The delay timer slows and the arrow points to the exit, despite a slight tremor of anxiety.",q:"On the way, doubt tries to return, asking for one more mental confirmation. What do you do?",o:["Keep going and focus on your day, letting the doubt pass without feeding the cycle.","Repeat a phrase or count in your head just to be safe.","Turn back midway to check everything once more."],out:"Breaking the compulsion cycle is uncomfortable at first, but stops rituals from consuming hours of your day."},
{m:"The scene rewinds and replays in a loop (1/3, 2/3, 3/3) as the clock runs faster.",q:"You finished the checking sequence, but relief is already fading and you are late. What do you do?",o:["Pause the urge, accept the discomfort and carry on with what you can.","Start another full round because the last check did not feel good enough.","Cancel your plans to stay home controlling the environment."],out:"Compulsions give brief relief from anxiety but do not remove the obsession, and they drain time and energy."},
{m:"Another person appears and confirms it; the anxiety meter drops for a few seconds, then wobbles again.",q:"Minutes later the doubt returns, even with their confirmation. What do you do?",o:["Say thanks, avoid asking again and move on with your day.","Ask them to confirm once more in different words.","Get frustrated at not feeling fully safe and start avoiding leaving home."],out:"Seeking reassurance only relieves anxiety briefly and reinforces the OCD cycle."}],
basis:"NIMH & IOCDF: obsessions are unwanted intrusive thoughts, images or urges that cause anxiety; compulsions are repeated behaviors or mental rituals, like checking or seeking reassurance, that bring only temporary relief."},
{id:"p",n:"PTSD",t:"When the past won't let go.",
m:"A sharp, loud sound triggers a flash that briefly overlays a past scene onto the present street, with an alert vibration.",
q:"A loud bang goes off nearby and your body reacts as if the danger is happening now. How do you respond?",
o:["Stop somewhere safe, look around, name where you are in the present and slow your breathing.","React sharply and defensively toward people nearby, as if everyone were a threat.","Run from the spot and decide to avoid any similar street for days."],
b:[{m:"The memory overlay recedes and the present street sharpens and steadies.",q:"Your body is still tense, but you realize the noise came from a car. What now?",o:["Keep breathing slowly and decide whether to continue or take a short pause.","Stay pressed against the wall, watching every movement around you for a long time.","Rush to brush it all off and ignore the physical exhaustion."],out:"Recognizing triggers and grounding in the present helps manage alertness and re-experiencing."},
{m:"The tension gauge stays at the top and small visual sparks flare with each nearby movement.",q:"Someone accidentally bumps your shoulder while you are still on guard. How do you react?",o:["Inhale, realize it was an accident and avoid escalating.","Snap back aggressively, driven by irritation and alertness.","Shut down completely and withdraw from all contact for the day."],out:"Hypervigilance and heightened reactivity keep the body under constant tension and can cause conflict and burnout."},
{m:"The route map shrinks and several paths turn grey and blocked.",q:"In the following days an invitation takes you near that area. What do you do?",o:["Calmly assess what you can face now and talk to a professional or support person.","Refuse everything, cutting out places, talks and activities that recall the event.","Force yourself to go unprepared and panic halfway."],out:"Avoidance relieves in the short term but tends to shrink daily life and sustain the cycle of distress."}],
basis:"NIMH & Mayo Clinic: PTSD involves re-experiencing (flashbacks, physical reactions), avoidance, hypervigilance and reactivity, and changes in mood and thinking."},
{id:"b",n:"Bipolar Disorder",t:"A mind on a rollercoaster.",
m:"The clock reads 3:15; windows, ideas and notifications pop open in rapid sequence as the background shifts between vivid tones and accumulated fatigue.",
q:"It is 3 a.m., you slept little and feel a surge of energy, racing ideas and the urge to do many things at once. What do you do?",
o:["Close the screens, jot down one idea for the morning and lie down to protect your sleep.","Open several projects, send long messages and make impulsive purchases right now.","Ignore sleep and push through the whole day, believing you are at peak productivity."],
b:[{m:"The windows close one by one and the animations slow to a calm pulse.",q:"The next morning your mood still wavers, but you got some rest. What do you do?",o:["Keep regular sleep, meals and simple tasks, watching for mood shifts.","Sleep all day to compensate and drop every commitment this week.","Pile on excessive tasks again as soon as an energy spike hits."],out:"Structuring routines and protecting sleep helps stabilize swings in energy and mood in bipolar disorder."},
{m:"Notifications, purchases and messages stack up fast until the screen is overloaded.",q:"At dawn you notice impulsive spending, hasty messages and half-finished tasks. What do you do?",o:["Stop new impulsive decisions, ask someone you trust to help organize next steps and seek follow-up care.","Ignore the damage and start even more projects to make up for it.","Crash into sudden discouragement and blame yourself without seeking support."],out:"Episodes of elevated energy and impulsivity can affect work, finances and relationships."},
{m:"The racing glow fades and the scene slowly sinks into a heavy, low-energy tone.",q:"After pushing without rest, your body collects the debt: heavy fatigue and disinterest. What do you do?",o:["Seek medical or psychological support and set small daily goals without over-demanding yourself.","Try forcing more energy with stimulants or all-nighters to avoid crashing.","Isolate completely and abandon your daily self-care."],out:"Bipolar disorder alternates peaks of activation and irritability with depressive phases of low energy and interest, requiring ongoing care."}],
basis:"NIMH: manic or hypomanic episodes bring high energy, racing thoughts, less need for sleep, fast speech and impulsivity; depressive episodes bring low mood, low energy and loss of interest; mixed episodes also occur."}];
const $=q=>document.querySelector(q),done=new Set();let cur,step,br;
$("#cards").innerHTML=S.map((c,i)=>`<button class="card c-${c.id}" data-i="${i}"><div><h3>${c.n}</h3><small>${c.t}</small></div><span class="go">~ 8 min &nbsp;→</span></button>`).join("");
document.querySelectorAll(".card").forEach(b=>b.onclick=()=>{cur=S[+b.dataset.i];step=0;br=null;$("#sim").classList.add("on");document.body.style.overflow="hidden";draw()});
$("#x").onclick=()=>{$("#sim").classList.remove("on");document.body.style.overflow=""};
function draw(){
 $("#stage").className="stage c-"+cur.id+(br!==null?" b-"+"ABC"[br]:"");
 $("#simtitle").textContent=cur.n+" Simulation";
 $("#dots").innerHTML=[0,1,2].map(i=>`<i class="${i<=step?"on":""}"></i>`).join("");
 const B=$("#body");
 if(step<2){
  const d=step?cur.b[br]:cur;
  B.innerHTML=`<p class="move">${d.m}</p><h3>${d.q}</h3>`+d.o.map((t,i)=>`<button data-i="${i}">${t}</button>`).join("");
  B.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(!step)br=+b.dataset.i;step++;draw()});
 }else{
  done.add(cur.id);
  B.innerHTML=`<p class="move">Reflection</p><h3>${cur.b[br].out}</h3><h4>Clinical background</h4><p>${cur.basis}</p>
  <h4>Your journey</h4><div class="chips">${S.map(c=>`<span class="${done.has(c.id)?"ok":""}">${done.has(c.id)?"✓ ":""}${c.n}</span>`).join("")}</div>
  <p class="note">Remember: mental health is complex. This simulation is a tool for understanding — not a diagnosis.</p>
  <a class="btn" id="again">Try another path</a> <a class="btn ghost" id="back">Choose another condition</a>`;
  $("#again").onclick=()=>{step=0;br=null;draw()};$("#back").onclick=()=>{$("#x").click();location.hash="explore"};
 }
 $("#stage").scrollTop=0;
}
