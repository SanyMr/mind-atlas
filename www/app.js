/* Mind Atlas v0.1 — app logic */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmtYear=y=>y<0?`${-y} BC`:(y<1000?`AD ${y}`:`${y}`);
const DAY=86400000;
const today=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime();};
const E=window.EMPIRES, T=window.THINKERS, EV=window.EVENTS, YEARS=window.MAP_YEARS;
const byId=Object.fromEntries([...E,...T].map(x=>[x.id,x]));

/* ---------- storage ---------- */
const KEY="mindatlas.v1";
let S;
function load(){let s=null;try{s=JSON.parse(localStorage.getItem(KEY));}catch(e){}
  S=Object.assign({done:{},cards:{},xp:0,streak:0,last:0,journal:[],thinkersDone:{}},s||{});}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function touchStreak(){const t=today();if(S.last===t)return;S.streak=(S.last===t-DAY)?S.streak+1:1;S.last=t;}
load();
if(S.last && S.last<today()-DAY){S.streak=0;}

/* ---------- spaced repetition (simple SM-2 style, day granularity) ---------- */
function grade(id,ok){const c=S.cards[id]||{iv:0,ease:2.5,due:0,n:0};
  if(ok){c.iv=c.iv<1?1:(c.iv<3?3:Math.round(c.iv*c.ease));c.ease=Math.min(3,c.ease+0.05);c.n++;}
  else{c.iv=0;c.ease=Math.max(1.3,c.ease-0.2);}
  c.due=today()+(c.iv||1)*DAY; if(!ok)c.due=today()+DAY; S.cards[id]=c;}
function cardQ(id){const [src,i]=id.split(":");const o=byId[src];return o&&o.quiz[+i]?Object.assign({src:o},o.quiz[+i]):null;}
function dueCards(){const t=today();return Object.keys(S.cards).filter(k=>S.cards[k].due<=t&&cardQ(k));}
function mastery(o){const ids=o.quiz.map((_,i)=>o.id+":"+i);let m=0;ids.forEach(k=>{const c=S.cards[k];if(c)m+=Math.min(1,c.iv/21);});return m/ids.length;}

/* ---------- navigation ---------- */
let cur="today";
function go(v){cur=v;document.querySelectorAll(".view").forEach(el=>el.classList.toggle("active",el.id==="v-"+v));
  document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));
  closeOv(); if(v==="today")renderToday(); if(v==="library")renderLibrary(); if(v==="me")renderMe(); if(v==="atlas")Atlas.resize();}
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>go(b.dataset.v));
const ov=$("#overlay");
function openOv(title,html,onBack){ov.classList.remove("reading");ov.innerHTML=`<div class="ov-head"><button id="ov-back" aria-label="Back">&#8249;</button><h2 style="margin:0">${esc(title)}</h2></div>${html}`;
  ov.classList.remove("hidden");ov.scrollTop=0;$("#ov-back").onclick=onBack||closeOv;}
function closeOv(){try{TTS.stop();}catch(e){}ov.classList.add("hidden");ov.classList.remove("reading");ov.innerHTML="";}

/* ---------- TODAY ---------- */
function nextEmpire(){return E.find(e=>!S.done[e.id]);}
function dailyThinker(){return T[Math.floor(today()/DAY)%T.length];}
function renderToday(){
  const ne=nextEmpire(), due=dueCards().length, th=dailyThinker(), doneN=E.filter(e=>S.done[e.id]).length;
  const dots=E.map(e=>`<div class="dot ${S.done[e.id]?"done":(ne&&ne.id===e.id?"now":"")}"></div>`).join("");
  const reflectedToday=S.journal.some(j=>j.d===today());
  $("#v-today").innerHTML=`
   <h1>Mind Atlas</h1><p class="muted">Ten minutes a day to understand the world.</p>
   <div class="stats"><div class="stat"><b>${S.streak}</b><span>day streak</span></div>
     <div class="stat"><b>${S.xp}</b><span>XP</span></div>
     <div class="stat"><b>${due}</b><span>reviews due</span></div></div>
   ${ne?`<div class="card hero"><div class="kicker">Today's story · Day ${ne.day} of 7</div>
      <h2>${esc(ne.name)}</h2><p class="muted small">${esc(ne.dates)}</p><p>${esc(ne.hook)}</p>
      <div class="path">${dots}</div>
      <button class="btn block" id="go-lesson">Read the story · ${mins(ne.id)} min</button></div>`
    :`<div class="card hero"><div class="kicker">Start here · complete</div><h2>You know the backbone of world history</h2>
      <p>All seven empires done. Explore the full Atlas, or pick a thinker in the Library.</p><div class="path">${dots}</div>
      <button class="btn block" id="go-atlas">Open the Atlas</button></div>`}
   ${due?`<div class="card"><div class="kicker">Review</div><p>${due} card${due>1?"s":""} ready. Recalling now is what makes it stick.</p>
      <button class="btn ghost block" id="go-review">Start review</button></div>`:""}
   <div class="card"><div class="kicker">Thinker of the day</div><h3>${esc(th.name)}</h3><p class="muted small">${esc(th.dates)} · ${esc(th.place)}</p>
      <p>${esc(th.one)}</p><button class="btn ghost block" data-th="${th.id}">Read their story · ${mins(th.id)} min</button></div>
   <div class="card"><div class="kicker">Question of the day</div><p class="pull" style="font-size:18px">${esc(th.question)}</p>
      ${reflectedToday?`<p class="muted small">Saved to your journal. Come back tomorrow for a new question.</p>`:
      `<textarea id="refl" placeholder="Write your answer in a few lines…"></textarea><button class="btn ghost block" id="save-refl">Save to journal</button>`}</div>
   ${doneN?`<div class="card"><div class="kicker">Stories you've read</div>${E.filter(e=>S.done[e.id]).map(e=>`<div class="list-item" data-lesson="${e.id}"><div class="sw" style="background:${e.color}"></div><div class="t"><b>${esc(e.name)}</b><span class="muted small">Day ${e.day} · ${esc(e.dates)}</span></div><span class="badge ok">Done</span></div>`).join("")}</div>`:""}`;
  const b=$("#go-lesson"); if(b)b.onclick=()=>openLesson(ne.id);
  const a=$("#go-atlas"); if(a)a.onclick=()=>go("atlas");
  const r=$("#go-review"); if(r)r.onclick=()=>startQuiz("Review",dueCards().slice(0,15),()=>{});
  document.querySelectorAll("[data-th]").forEach(el=>el.onclick=()=>openThinker(el.dataset.th));
  document.querySelectorAll("[data-lesson]").forEach(el=>el.onclick=()=>openLesson(el.dataset.lesson));
  const sv=$("#save-refl"); if(sv)sv.onclick=()=>{const v=$("#refl").value.trim();if(!v)return;S.journal.unshift({d:today(),q:th.question,a:v});S.xp+=5;touchStreak();save();renderToday();};
}

/* ---------- STORY READER ---------- */
const STORIES=window.STORIES||{};
const words=id=>(STORIES[id]||[]).reduce((n,c)=>n+c.p.join(" ").split(/\s+/).length,0);
const mins=id=>Math.max(1,Math.round(words(id)/200));
/* narration: native plugin in the APK, Web Speech in browsers */
const TTS=(function(){const P=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.TextToSpeech;
  const web=("speechSynthesis" in window)?window.speechSynthesis:null;let token=0;
  function pickVoice(){if(!web)return null;const v=web.getVoices();return v.find(x=>/en-GB/i.test(x.lang)&&/male|daniel|google uk/i.test(x.name))||v.find(x=>/en-GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null;}
  return {ok:!!(P||web),
    speak(text,onend){const my=++token;
      if(P){P.speak({text,lang:"en-GB",rate:0.92,pitch:0.95,category:"playback"}).then(()=>{if(my===token)onend&&onend();}).catch(()=>{});return;}
      if(web){const u=new SpeechSynthesisUtterance(text);const v=pickVoice();if(v)u.voice=v;u.lang=v?v.lang:"en-GB";u.rate=0.95;u.pitch=0.95;
        u.onend=()=>{if(my===token)onend&&onend();};web.speak(u);}},
    stop(){token++;try{if(P)P.stop();if(web)web.cancel();}catch(e){}}};})();
function openLesson(id){openStory(id);}
function openThinker(id){openStory(id);}
function openStory(id){
  const o=byId[id], isE=E.includes(o), ch=STORIES[id]||[];let i=0, listening=false, mm=null, pIdx=0;
  const pages=ch.length+1;
  ov.classList.add("reading");ov.classList.remove("hidden");
  ov.innerHTML=`<div class="reader">
    <div class="r-top"><button id="r-x" aria-label="Close">&#8249;</button><div class="segs">${Array.from({length:pages},()=>"<i></i>").join("")}</div>
      ${TTS.ok?`<button id="r-listen" class="listen">&#9654; Listen</button>`:""}</div>
    <div class="mini"><svg id="mini"></svg><div class="mini-year" id="mini-year"></div><div class="mini-name">${esc(o.name)}</div></div>
    <article id="r-body"></article>
    <div class="r-nav"><button id="r-prev" class="btn ghost">&#8249; Back</button><button id="r-next" class="btn">Next &#8250;</button></div></div>`;
  mm=Atlas.mini($("#mini"));
  const lb=$("#r-listen");
  function setListen(on){listening=on;if(lb)lb.innerHTML=on?"&#10074;&#10074; Pause":"&#9654; Listen";if(!on)TTS.stop();}
  function speakFrom(k){if(!listening)return;const c=ch[i];if(!c){setListen(false);return;}
    const parts=k===0?[c.t+".",...c.p]:c.p.slice(k-1);const ps=ov.querySelectorAll("#r-body p.st");
    let n=k;const next=()=>{if(!listening)return;ps.forEach(x=>x.classList.remove("reading-now"));
      if(n>=c.p.length+1){if(i<ch.length-1){i++;render();speakFrom(0);}else{i++;render();setListen(false);}return;}
      const txt=n===0?c.t+".":c.p[n-1];if(n>0&&ps[n-1]){ps[n-1].classList.add("reading-now");}
      n++;TTS.speak(txt,next);};next();}
  if(lb)lb.onclick=()=>{if(listening){setListen(false);}else{setListen(true);if(i>=ch.length)i=0,render();speakFrom(0);}};
  function render(){
    ov.querySelectorAll(".segs i").forEach((x,k)=>x.classList.toggle("on",k<=i));
    const body=$("#r-body");
    if(i<ch.length){const c=ch[i], m=c.m||{};
      body.innerHTML=`<div class="r-kicker">Chapter ${i+1} of ${ch.length}</div><h2>${esc(c.t)}</h2>${c.p.map((t,k)=>`<p class="st${k===0?" drop":""}">${esc(t)}</p>`).join("")}`;
      $("#mini-year").textContent=fmtYear(c.y);
      if(isE)mm.set(m.y!=null?m.y:c.y,o.id,m.c||o.center,m.z||o.zoom);
      else mm.set(c.y,null,o.ll,3.2,o.ll);
      $("#r-prev").style.visibility=i?"visible":"hidden";$("#r-next").innerHTML=i<ch.length-1?"Next &#8250;":"Finish &#8250;";$("#r-next").style.display="";}
    else{$("#mini-year").textContent=isE?o.dates:o.dates;
      if(isE){mm.set(o.year,o.id,o.center,o.zoom);
        body.innerHTML=`<div class="r-kicker">The end</div><h2>${esc(o.name)}</h2><p class="st drop">${esc(o.hook)}</p>
        <p class="muted">Five questions now will fix this story in your memory. The ones you miss come back tomorrow.</p>
        <button class="btn block" id="e-quiz">Test your memory</button><button class="btn ghost block" id="e-map">Explore it on the Atlas</button>`;
        $("#e-quiz").onclick=()=>{TTS.stop();startQuiz(o.name,o.quiz.map((_,k)=>o.id+":"+k),()=>{if(!S.done[o.id]){S.done[o.id]=Date.now();S.xp+=20;}save();});};
        $("#e-map").onclick=()=>{go("atlas");Atlas.show(o.year,o.id,true);};}
      else{mm.set(o.year,null,o.ll,3.2,o.ll);
        body.innerHTML=`<div class="r-kicker">Their world</div><h2>${esc(o.name)}</h2><p class="st drop">${esc(o.one)}</p>
        <div class="sec"><h3>Key ideas</h3><ul class="ideas">${o.ideas.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="sec"><h3>Read them</h3><ul class="ideas">${o.works.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="sec"><h3>In conversation with</h3><div class="chips" style="flex-wrap:wrap">${o.talks.map(x=>`<button class="chip" data-th="${x}">${esc(byId[x].name)}</button>`).join("")}</div></div>
        <div class="sec"><h3>Their question to you</h3><p class="pull" style="font-size:19px">${esc(o.question)}</p>
        <textarea id="t-refl" placeholder="What do you think?"></textarea><button class="btn ghost block" id="t-save">Save to journal</button></div>
        <button class="btn block" id="t-quiz">Test your memory</button><button class="btn ghost block" id="t-map">See them on the Atlas</button>`;
        ov.querySelectorAll("[data-th]").forEach(el=>el.onclick=()=>{TTS.stop();openStory(el.dataset.th);});
        $("#t-save").onclick=()=>{const v=$("#t-refl").value.trim();if(!v)return;S.journal.unshift({d:today(),q:o.question,a:v});S.xp+=5;touchStreak();save();$("#t-save").textContent="Saved";};
        $("#t-quiz").onclick=()=>{TTS.stop();startQuiz(o.name,o.quiz.map((_,k)=>o.id+":"+k),()=>{S.thinkersDone[o.id]=1;save();});};
        $("#t-map").onclick=()=>{go("atlas");Atlas.show(o.year,null,false,o);};}
      $("#r-prev").style.visibility="visible";$("#r-next").style.display="none";}
    ov.scrollTop=0;}
  function move(d){const ni=i+d;if(ni<0||ni>=pages)return;const was=listening;TTS.stop();i=ni;render();if(was&&i<ch.length){speakFrom(0);}else if(was)setListen(false);}
  $("#r-prev").onclick=()=>move(-1);$("#r-next").onclick=()=>move(1);
  $("#r-x").onclick=()=>{setListen(false);closeOv();refresh();};
  let sx=0,sy=0;const art=$("#r-body");
  art.addEventListener("touchstart",e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY;},{passive:true});
  art.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1);},{passive:true});
  render();
}

/* ---------- QUIZ ---------- */
function startQuiz(title,ids,onEnd){let i=0,score=0;
  const qs=ids.map(cardQ).filter(Boolean).map((q,k)=>Object.assign({id:ids[k]},q));
  if(!qs.length)return;
  function step(){const q=qs[i];
    openOv(title,`<div class="qnum">Question ${i+1} of ${qs.length}${title==="Review"?` · ${esc(q.src.name)}`:""}</div>
     <div class="q">${esc(q.q)}</div><div id="opts">${q.o.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div><div id="fb"></div>`,()=>{closeOv();refresh();});
    document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
      if(b.parentNode.dataset.answered)return;b.parentNode.dataset.answered=1;
      const k=+b.dataset.k, ok=k===q.a; if(ok)score++; grade(q.id,ok); S.xp+=ok?3:1; touchStreak(); save();
      document.querySelectorAll(".opt").forEach(x=>{const kk=+x.dataset.k;if(kk===q.a)x.classList.add("right");else if(kk===k)x.classList.add("wrong");});
      $("#fb").innerHTML=`<div class="why"><b>${ok?"Correct.":"Not quite."}</b> ${esc(q.why)}</div><button class="btn block" id="nx">${i+1<qs.length?"Next":"See result"}</button>`;
      $("#nx").onclick=()=>{i++; i<qs.length?step():end();};
      $("#nx").scrollIntoView({behavior:"smooth",block:"nearest"});
    });}
  function end(){onEnd&&onEnd(score);save();
    openOv(title,`<div class="score">${score} / ${qs.length}</div><p class="muted" style="text-align:center">${score===qs.length?"Perfect. These cards come back in a few days.":score>=qs.length/2?"Good. Missed cards come back tomorrow.":"Missed cards come back tomorrow — that's how memory is built."}</p>
      <button class="btn block" id="q-done">Done</button>`,()=>{closeOv();refresh();});
    $("#q-done").onclick=()=>{closeOv();refresh();};}
  step();}
function refresh(){if(cur==="today")renderToday();if(cur==="library")renderLibrary();if(cur==="me")renderMe();}

/* ---------- LIBRARY ---------- */
function renderLibrary(){
  $("#v-library").innerHTML=`<h1>Library of Minds</h1><p class="muted">Thinkers in conversation across 2,500 years.</p>
  ${T.map(t=>`<div class="list-item" data-th="${t.id}"><div class="t"><b>${esc(t.name)}</b><span class="muted small">${esc(t.dates)} · ${esc(t.place)} · ${mins(t.id)} min story</span><div class="small" style="margin-top:4px">${esc(t.one)}</div></div>${S.thinkersDone[t.id]?'<span class="badge ok">Quizzed</span>':""}</div>`).join("")}`;
  document.querySelectorAll("#v-library [data-th]").forEach(el=>el.onclick=()=>openThinker(el.dataset.th));
}
/* ---------- ME ---------- */
function renderMe(){
  const cards=Object.keys(S.cards).length;
  $("#v-me").innerHTML=`<h1>Your progress</h1>
   <div class="stats"><div class="stat"><b>${S.streak}</b><span>day streak</span></div><div class="stat"><b>${S.xp}</b><span>XP</span></div><div class="stat"><b>${cards}</b><span>cards learned</span></div></div>
   <div class="card"><div class="kicker">Empires · mastery</div>
   ${E.map(e=>{const m=Math.round(mastery(e)*100);return `<div style="margin:10px 0"><div class="row small"><span><span class="legend-sw" style="background:${e.color}"></span>${esc(e.name)}</span><span class="spacer"></span><span class="muted">${S.done[e.id]?m+"%":"not started"}</span></div><div class="bar"><i style="width:${m}%;background:${e.color}"></i></div></div>`}).join("")}
   <p class="muted small">Mastery grows each time you recall a card correctly at longer intervals (full at 3 weeks).</p></div>
   <div class="card"><div class="kicker">Thinkers · mastery</div>
   ${T.map(t=>{const m=Math.round(mastery(t)*100);return `<div style="margin:10px 0"><div class="row small"><span>${esc(t.name)}</span><span class="spacer"></span><span class="muted">${S.thinkersDone[t.id]?m+"%":"—"}</span></div><div class="bar"><i style="width:${m}%"></i></div></div>`}).join("")}</div>
   <div class="card"><div class="kicker">Journal</div>${S.journal.length?S.journal.map(j=>`<div style="margin-bottom:14px"><div class="muted small">${new Date(j.d).toLocaleDateString()}</div><div style="font-family:var(--serif);font-style:italic;margin:2px 0">${esc(j.q)}</div><div>${esc(j.a)}</div></div>`).join(""):`<p class="muted">Your answers to the question of the day will appear here.</p>`}</div>
   <div class="card"><div class="kicker">About</div><p class="credit">Mind Atlas v0.1. Historical borders: <i>historical-basemaps</i> by André Ourednik (GPL-3.0) — borders are approximate. Coastlines: Natural Earth via world-atlas. Lesson texts are summaries; verify before academic use.</p>
   <button class="btn ghost block" id="reset">Reset all progress</button></div>`;
  $("#reset").onclick=function(){if(this.dataset.c){S=null;try{localStorage.removeItem(KEY);}catch(e){}load();renderMe();}else{this.dataset.c=1;this.textContent="Tap again to confirm reset";}};
}

/* ---------- ATLAS ---------- */
const Atlas=(function(){
  const svg=d3.select("#map"), g=svg.append("g");
  const proj=d3.geoNaturalEarth1(), path=d3.geoPath(proj);
  const gGrat=g.append("path").attr("class","grat"), gLand=g.append("path").attr("class","land"),
        gPol=g.append("g"), gLbl=g.append("g"), gPin=g.append("g");
  const land=topojson.feature(LAND,LAND.objects.land);
  const cache={}; let idx=YEARS.indexOf(100), hl=null, sel=null, pin=null, k=1, playing=null;
  function feats(y){if(!cache[y]){const t=MAPS[y];const o=t.objects[Object.keys(t.objects)[0]];cache[y]=topojson.feature(t,o).features.filter(f=>f.geometry);}return cache[y];}
  function hash(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h);}
  function baseColor(f){const s=(f.properties.SUBJECTO||f.properties.NAME||"?");const h=hash(s)%360;return d3.hsl(h,.28,.36).formatHex();}
  function matches(e,f){const p=f.properties;return (e.match.name&&e.match.name.test(p.NAME||""))||(e.match.subj&&e.match.subj.test(p.SUBJECTO||""));}
  function colorFor(f,h){if(h){const e=byId[h];return matches(e,f)?e.color:d3.hsl(baseColor(f)).darker(1.2).formatHex();}
    for(const e of E){if(matches(e,f))return e.color;}return baseColor(f);}
  function color(f){return colorFor(f,hl);}
  function mini(el){const svg=d3.select(el);svg.selectAll("*").remove();const mg=svg.append("g");const pr=d3.geoNaturalEarth1(),pa=d3.geoPath(pr);
    const gl=mg.append("path").attr("class","land"),gp=mg.append("g"),gpin=mg.append("g");let first=true;
    return {set(y,h,center,z,pin){const w=el.clientWidth||360,hh=el.clientHeight||190;pr.fitExtent([[0,0],[w,hh]],{type:"Sphere"});gl.attr("d",pa(land));
      const fs=feats(YEARS[nearestIdx(y)]);
      gp.selectAll("path").data(fs).join("path").attr("class","pol").attr("d",pa).attr("fill",f=>colorFor(f,h));
      const c=pr(center||[20,30]);const t=`translate(${w/2},${hh/2}) scale(${z||1}) translate(${-c[0]},${-c[1]})`;
      gpin.selectAll("circle").data(pin?[pin]:[]).join("circle").attr("class","mpin").attr("r",6/(z||1)).attr("cx",d=>pr(d)[0]).attr("cy",d=>pr(d)[1]);
      (first?mg:mg.transition().duration(1200).ease(d3.easeCubicInOut)).attr("transform",t);first=false;}};}
  const zoom=d3.zoom().scaleExtent([1,14]).on("zoom",ev=>{g.attr("transform",ev.transform);k=ev.transform.k;labels();pins();});
  svg.call(zoom).on("dblclick.zoom",null);
  svg.on("click",ev=>{if(ev.target.tagName!=="path"||!ev.target.classList.contains("pol")){sel=null;info();gPol.selectAll(".pol").classed("sel",false);}});
  function resize(){const n=svg.node(), w=n.clientWidth||360, h=n.clientHeight||600;
    proj.fitExtent([[4,60],[w-4,h-60]],{type:"Sphere"}); gGrat.attr("d",path(d3.geoGraticule10())); gLand.attr("d",path(land)); draw();}
  function draw(){const y=YEARS[idx];const fs=feats(y);
    $("#year-label").textContent=fmtYear(y); $("#slider").value=idx;
    const sel_=gPol.selectAll("path").data(fs,d=>d.properties.NAME+"|"+y);
    sel_.join("path").attr("class","pol").attr("d",path).attr("fill",color)
      .on("click",(ev,d)=>{ev.stopPropagation();sel=d;gPol.selectAll(".pol").classed("sel",x=>x===d);info();});
    labels(); events(y); pins(); if(sel){sel=null;info();}}
  function labels(){const y=YEARS[idx];const fs=feats(y);const minA=2200/(k*k);
    const L=fs.map(f=>({f,a:path.area(f)})).filter(o=>o.a>minA&&(o.f.properties.NAME||"").length<28).sort((a,b)=>b.a-a.a).slice(0,Math.round(14*k));
    gLbl.selectAll("text").data(L,d=>d.f.properties.NAME).join("text").attr("class","lbl")
      .attr("transform",d=>{const c=path.centroid(d.f);return `translate(${c})`;}).style("font-size",(11/k)+"px").style("stroke-width",(3/k)+"px").text(d=>d.f.properties.NAME);}
  function pins(){const d=pin?[pin]:[];const sz=1/k;
    const s=gPin.selectAll("g.pin").data(d).join(en=>{const gg=en.append("g").attr("class","pin");gg.append("circle").attr("r",6);gg.append("text").attr("x",9).attr("y",4);return gg;});
    s.attr("transform",p=>{const c=proj(p.ll);return `translate(${c}) scale(${sz})`;}); s.select("text").text(p=>p.name);}
  function events(y){const i=YEARS.indexOf(y), y1=y, y2=i+1<YEARS.length?YEARS[i+1]:2026;
    const lo=i>0?(YEARS[i-1]+y)/2:-3200, hi=(y+y2)/2;
    const list=EV.filter(([yy])=>yy>=lo&&yy<hi);
    $("#events").innerHTML=list.length?`<span class="muted">Around ${fmtYear(y1)}:</span> `+list.map(([yy,t])=>`<b>${fmtYear(yy)}</b> ${esc(t)}`).join(" · "):`<span class="muted">Tap a territory to see who ruled it.</span>`;}
  function info(){const el=$("#info");if(!sel){el.classList.add("hidden");return;}
    const p=sel.properties, e=E.find(e=>matches(e,sel));
    el.innerHTML=`<b>${esc(p.NAME||"Unknown")}</b>${p.SUBJECTO&&p.SUBJECTO!==p.NAME?`<div class="muted small">Part of / ruled by: ${esc(p.SUBJECTO)}</div>`:""}
      ${e?`<button class="btn ghost block" id="info-l" style="margin-top:8px"><span class="legend-sw" style="background:${e.color}"></span>${S.done[e.id]?"Re-read":"Read"} the story: ${esc(e.name)}</button>`:""}`;
    el.classList.remove("hidden"); const b=$("#info-l"); if(b)b.onclick=()=>openStory(e.id);}
  function chips(){$("#hl-chips").innerHTML=`<button class="chip ${hl?"":"on"}" data-h="">All</button>`+E.map(e=>`<button class="chip ${hl===e.id?"on":""}" data-h="${e.id}"><span class="legend-sw" style="background:${e.color}"></span>${esc(e.name.replace(/^The /,""))}</button>`).join("");
    document.querySelectorAll("#hl-chips .chip").forEach(c=>c.onclick=()=>{const h=c.dataset.h||null;if(h&&h!==hl){show(byId[h].year,h,true);}else{hl=h;chips();draw();}});}
  function nearestIdx(y){let best=0;YEARS.forEach((yy,i)=>{if(Math.abs(yy-y)<Math.abs(YEARS[best]-y))best=i;});return best;}
  function fly(center,z){const n=svg.node(),w=n.clientWidth,h=n.clientHeight;const c=proj(center);
    svg.transition().duration(900).call(zoom.transform,d3.zoomIdentity.translate(w/2,h/2.1).scale(z).translate(-c[0],-c[1]));}
  function show(y,hid,doFly,p){stop();idx=nearestIdx(y);hl=hid||null;pin=p||null;chips();resize();
    if(hid&&doFly){const e=byId[hid];fly(e.center,Math.max(1,e.zoom));}
    else if(p){fly(p.ll,3);} }
  function stop(){if(playing){clearInterval(playing);playing=null;$("#play").innerHTML="&#9654;";}}
  $("#slider").max=YEARS.length-1;
  $("#slider").oninput=ev=>{stop();idx=+ev.target.value;draw();};
  $("#prev").onclick=()=>{stop();if(idx>0){idx--;draw();}};
  $("#next").onclick=()=>{stop();if(idx<YEARS.length-1){idx++;draw();}};
  $("#play").onclick=()=>{if(playing){stop();return;} if(idx>=YEARS.length-1)idx=0;$("#play").innerHTML="&#10074;&#10074;";
    playing=setInterval(()=>{if(idx>=YEARS.length-1){stop();return;}idx++;draw();},900);};
  window.addEventListener("resize",()=>{if(cur==="atlas")resize();});
  chips();
  return {resize,show,mini};
})();

renderToday();
})();
