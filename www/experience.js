/* Mind Atlas v0.5 — the documentary experience: cover home, living-map reader, discovery ending, FR/EN.
   Loaded inside app.js scope via window.MA_EXPERIENCE(ctx). */
window.MA_EXPERIENCE = function(ctx){
"use strict";
const {$, esc, fmtYear, roman, E, T, byId, STORIES, S, save, today, touchStreak, mins, TTS, Atlas, go, ov, closeOv, refresh, startQuiz, dueCards} = ctx;
const DOCS = window.DOCS || {}, EXTRAS = window.EXTRAS || {}, TIMELINES = window.TIMELINES || {};

/* ---------- language ---------- */
const L = () => S.lang === "fr" ? "fr" : "en";
const TX = {
 en:{stories:"Stories",atlas:"Atlas",minds:"Minds",begin:"Begin the story",continue:"Continue",chapter:"Chapter",chapters:"chapters",
  tonight:"Tonight's story",inProgress:"Where you left off",timeline:"The thread of time",timelineH:"Five thousand years, one story at a time",
  read:"read",meet:"A mind to meet",theirStory:"Their story",memories:"memories to refresh",listen:"Listen",pause:"Pause",
  ev_tradition:"Tradition",ev_legend:"Legend",ev_disputed:"Disputed",notTranslated:"This story has not been translated into French yet.",
  end:"The end",changed:"What changed",carry:"A question to carry",save:"Save to journal",saved:"Saved",thread:"Follow the thread",
  remember:"Remember it",quiz:"Five questions",timelineCh:"Put it in order",onAtlas:"Open on the Atlas",notes:"Notes and sources",
  why:"Why it matters today",world:"Their world",ideas:"Key ideas",works:"Read them",conv:"In conversation with",yourQ:"Their question to you",
  think:"What do you think?",profile:"Profile",colophon:"Stories are written from established history. Passages marked Tradition, Legend or Disputed are flagged as such in the margin.",
  legendH:"Fact or legend?",readMins:"min"},
 fr:{stories:"Histoires",atlas:"Atlas",minds:"Esprits",begin:"Commencer l'histoire",continue:"Reprendre",chapter:"Chapitre",chapters:"chapitres",
  tonight:"L'histoire du soir",inProgress:"Là où vous vous êtes arrêté",timeline:"Le fil du temps",timelineH:"Cinq mille ans, une histoire à la fois",
  read:"lu",meet:"Un esprit à rencontrer",theirStory:"Son histoire",memories:"souvenirs à raviver",listen:"Écouter",pause:"Pause",
  ev_tradition:"Tradition",ev_legend:"Légende",ev_disputed:"Débattu",notTranslated:"Cette histoire n'est pas encore traduite en français.",
  end:"Fin",changed:"Ce qui a changé",carry:"Une question à emporter",save:"Enregistrer dans le journal",saved:"Enregistré",thread:"Suivre le fil",
  remember:"S'en souvenir",quiz:"Cinq questions",timelineCh:"Remettre dans l'ordre",onAtlas:"Ouvrir dans l'Atlas",notes:"Notes et sources",
  why:"Pourquoi c'est important aujourd'hui",world:"Son monde",ideas:"Idées clés",works:"À lire",conv:"En dialogue avec",yourQ:"Sa question pour vous",
  think:"Qu'en pensez-vous ?",profile:"Profil",colophon:"Les histoires s'appuient sur l'histoire établie. Les passages Tradition, Légende ou Débattu sont signalés dans la marge.",
  legendH:"Fait ou légende ?",readMins:"min"}
};
const FRN = {egypt:"L'Égypte ancienne",persia:"L'Empire perse",rome:"Rome",china:"Les dynasties chinoises",caliphates:"Les califats islamiques",mongols:"L'Empire mongol",british:"L'Empire britannique",mali:"L'Empire du Mali",inca:"L'Empire inca",dostoevsky:"Fiodor Dostoïevski",confucius:"Confucius",marcus:"Marc Aurèle",augustine:"Augustin d'Hippone",ibnrushd:"Ibn Rushd (Averroès)",kierkegaard:"Søren Kierkegaard",nietzsche:"Friedrich Nietzsche",camus:"Albert Camus",socrates:"Socrate",plato:"Platon",aristotle:"Aristote"};
const nm = id => (L()==="fr" && FRN[id]) ? FRN[id] : byId[id].name;
const locBeat = b => b && b.pins ? Object.assign({}, b, {pins: b.pins.map(p => [tx(p[0]), p[1], p[2], p[3]])}) : b;
const t = k => (TX[L()][k] ?? TX.en[k] ?? k);
const tx = o => o == null ? "" : (typeof o === "string" ? o : (o[L()] || o.en || ""));

/* ---------- unified story model ---------- */
function getDoc(id){
  if (DOCS[id]) return DOCS[id];
  const o = byId[id], isE = E.includes(o), st = STORIES[id] || [];
  return {
    legacy:true, title:{en:o.name, fr:FRN[id]||o.name}, dek:{en:isE ? o.hook : o.one},
    cover: isE ? [{y:o.year, c:o.center, z:o.zoom}] : [{y:o.year, c:o.ll, z:3, pins:[[o.place, o.ll, "city"]]}],
    chapters: st.map(c => ({ y:c.y, yl:fmtYear(c.y), t:{en:c.t},
      paras: c.p.map((p,k) => ({ en:p, b: k ? null : (isE ? {y:(c.m&&c.m.y!=null)?c.m.y:c.y, c:(c.m&&c.m.c)||o.center, z:(c.m&&c.m.z)||o.zoom}
                                                          : {y:c.y, c:o.ll, z:3.4, pins:[[o.place, o.ll, "city"]]}) })) }))
  };
}
const startYear = id => { const d = getDoc(id); return d.chapters[0] ? d.chapters[0].y : 0; };
const docMins = id => { const d = getDoc(id); let w = 0; d.chapters.forEach(c => c.paras.forEach(p => w += tx(p).split(/\s+/).length)); return Math.max(1, Math.round(w / 210)); };

/* ---------- recorded narration player ---------- */
let NARR = null;
const narr = () => { if (!NARR) { NARR = new Audio(); NARR.preload = "auto"; } return NARR; };

/* ---------- year counter ---------- */
function countTo(el, to){
  const from = +el.dataset.v || to; el.dataset.v = to;
  if (from === to) { el.textContent = fmtYear(to); return; }
  d3.select(el).transition().duration(900).ease(d3.easeCubicOut)
    .tween("y", () => { const i = d3.interpolateRound(from, to); return k => { el.textContent = fmtYear(i(k) || 1); }; });
}

/* ================= HOME (cover) ================= */
let coverTimer = null;
function featured(){
  const pos = S.pos && byId[S.pos.id] && S.pos.ch < S.pos.n && E.includes(byId[S.pos.id]) ? S.pos : null;
  if (pos) return {id:pos.id, pos};
  if (!S.done.mongols) return {id:"mongols"};
  const nx = E.find(e => !S.done[e.id]); return {id: nx ? nx.id : "mongols"};
}
function renderHome(){
  if (coverTimer) { clearInterval(coverTimer); coverTimer = null; }
  const f = featured(), o = byId[f.id], D = getDoc(f.id);
  const th = T[Math.floor(today() / 86400000) % T.length];
  const due = dueCards().length;
  const list = E.slice().sort((a,b) => startYear(a.id) - startYear(b.id));
  $("#v-today").innerHTML = `
  <section class="cover">
    <svg id="cover-map" aria-hidden="true"></svg>
    <div class="cover-shade"></div>
    <div class="cover-top"><div class="mast">Mind<span>Atlas</span></div>
      <div class="cover-tools"><button id="lang" class="tool" aria-label="Language">${L()==="en"?"FR":"EN"}</button><button id="prof" class="tool">${t("profile")}</button></div></div>
    <div class="cover-text">
      <div class="cap"><span class="cap-dot" style="background:${o.color}"></span>${f.pos ? t("inProgress") : t("tonight")} &nbsp;·&nbsp; ${esc(nm(f.id))}</div>
      <h1>${esc(tx(D.title))}</h1>
      <p class="dek">${esc(tx(D.dek))}</p>
      <button class="btn cv-go" id="cv-go">${f.pos ? `${t("continue")} &nbsp;·&nbsp; ${t("chapter")} ${roman(f.pos.ch+1)}` : t("begin")}<span>${docMins(f.id)} ${t("readMins")}</span></button>
    </div>
  </section>
  <section class="ribbon-wrap">
    <div class="sec-cap">${t("timeline")}</div>
    <h2 class="sec-h">${t("timelineH")}</h2>
    <div class="ribbon" id="ribbon"><div class="ribbon-line"></div>
      ${list.map(e => `<button class="rb ${S.done[e.id]?"done":""} ${e.id===f.id?"cur":""}" data-st="${e.id}"><span class="rb-y">${fmtYear(startYear(e.id))}</span><span class="rb-dot" style="--c:${e.color}"></span><span class="rb-t">${esc(nm(e.id).replace(/^The /,"").replace(/^(L'|Les |La |Le )/,""))}</span><span class="rb-s">${S.done[e.id]?"&#10003; "+t("read"):docMins(e.id)+" "+t("readMins")}</span></button>`).join("")}
    </div>
  </section>
  <section class="mind-feature" data-th="${th.id}">
    <div class="sec-cap">${t("meet")}</div>
    <p class="mf-line">${esc(th.one)}</p>
    <div class="mf-name">${esc(nm(th.id))}<span>${esc(th.dates)} · ${esc(th.place)}</span></div>
    <span class="mf-go">${t("theirStory")} &#8594;</span>
  </section>
  ${due ? `<button class="quiet" id="go-review">${due} ${t("memories")} &#8594;</button>` : ""}
  <p class="colophon">${t("colophon")}</p>`;
  $("#cv-go").onclick = () => openStory(f.id, f.pos ? f.pos.ch : 0);
  $("#lang").onclick = () => { S.lang = L()==="en" ? "fr" : "en"; save(); applyNav(); renderHome(); };
  $("#prof").onclick = () => go("me");
  document.querySelectorAll("#ribbon [data-st]").forEach(b => b.onclick = () => { const id = b.dataset.st; openStory(id, S.pos && S.pos.id===id && !S.done[id] ? S.pos.ch : 0); });
  const cur = $("#ribbon .rb.cur"); if (cur) $("#ribbon").scrollLeft = Math.max(0, cur.offsetLeft - 40);
  $(".mind-feature").onclick = () => openStory(th.id);
  const r = $("#go-review"); if (r) r.onclick = () => startQuiz("Review", dueCards().slice(0,15), () => {});
  // living cover map
  requestAnimationFrame(() => {
    const el = $("#cover-map"); if (!el) return;
    const sm = Atlas.storyMap(el, E.includes(o) ? o.id : null, {tilt:true});
    const beats = (D.cover && D.cover.length) ? D.cover : [D.chapters[0].paras[0].b];
    let k = 0; sm.beat(locBeat(beats[0]), true);
    if (beats.length > 1) coverTimer = setInterval(() => {
      if (!document.body.contains(el) || !$("#v-today").classList.contains("active")) { clearInterval(coverTimer); coverTimer = null; return; }
      k = (k + 1) % beats.length; sm.beat(locBeat(beats[k]));
    }, 4200);
  });
}

/* ================= STORY READER ================= */
function openStory(id, start){
  const o = byId[id], isE = E.includes(o), D = getDoc(id), ch = D.chapters;
  if (!ch.length) return;
  const translated = !!DOCS[id];
  ov.classList.add("reading","doc"); ov.classList.remove("hidden");
  ov.innerHTML = `<div class="sr">
    <div class="sr-top"><button id="r-x" aria-label="Close">&#8249;</button>
      <div class="segs">${ch.map(() => "<i></i>").join("")}</div>
      ${TTS.ok ? `<button id="r-listen" class="listen">&#9654; ${t("listen")}</button>` : ""}</div>
    <div class="sr-map"><svg id="smap"></svg><div class="sm-shade"></div>
      <div class="sm-year" id="sm-year"></div><div class="sm-cap" id="sm-cap"></div>
      <div class="sm-legend"><span><i class="lg-b"></i>${L()==="fr"?"bataille":"battle"}</span><span><i class="lg-c"></i>${L()==="fr"?"ville":"city"}</span></div></div>
    <article class="sr-body">
      <header class="sr-open">
        <div class="cap"><span class="cap-dot" style="background:${o.color||"var(--gold)"}"></span>${esc(nm(id))} &nbsp;·&nbsp; ${esc(o.dates)}</div>
        <h1>${esc(tx(D.title))}</h1>
        <p class="dek">${esc(tx(D.dek))}</p>
        ${L()==="fr" && !translated ? `<p class="note">${t("notTranslated")}</p>` : ""}
        <div class="sr-meta">${ch.length} ${t("chapters")} &nbsp;·&nbsp; ${docMins(id)} ${t("readMins")}</div>
      </header>
      ${ch.map((c, ci) => `<section class="sr-ch" data-ci="${ci}">
        <div class="sr-card"><div class="num">${roman(ci+1)}</div><h2>${esc(tx(c.t))}</h2><div class="yl">${esc(c.yl || fmtYear(c.y))}</div></div>
        ${c.paras.map((p, pi) => `<div class="sr-p${p.k ? " k-"+p.k : ""}" data-ci="${ci}" data-pi="${pi}">${p.k ? `<span class="ev">${t("ev_"+p.k)}</span>` : ""}<p class="${pi===0 ? "drop" : ""}">${esc(tx(p))}</p></div>`).join("")}
      </section>`).join("")}
      <section class="sr-end" id="sr-end"></section>
    </article></div>`;

  // effective beat per paragraph (inherits the previous one)
  let last = isE ? {y:o.year, c:o.center, z:o.zoom} : {y:o.year, c:o.ll, z:3.2, pins:[[o.place, o.ll, "city"]]};
  const paras = [...ov.querySelectorAll(".sr-p")];
  const beats = paras.map(el => { const p = ch[+el.dataset.ci].paras[+el.dataset.pi]; if (p.b) last = p.b; return last; });
  const sm = Atlas.storyMap($("#smap"), isE ? id : null);
  let curPara = -1, curCh = -1;
  function applyPara(i){
    if (i === curPara || i < 0) return; curPara = i;
    const el = paras[i], ci = +el.dataset.ci, b = beats[i];
    const lb2 = locBeat(b); sm.beat(lb2);
    countTo($("#sm-year"), ch[ci].y);
    $("#sm-cap").textContent = (lb2.pins || []).map(p => p[0]).join("  ·  ");
    if (ci !== curCh) { curCh = ci; ov.querySelectorAll(".segs i").forEach((x,k) => x.classList.toggle("on", k <= ci));
      S.pos = {id, ch:ci, n:ch.length, t:Date.now()}; save(); }
  }
  applyPara(0);
  // which paragraph sits at the reading line (58% of the screen)? robust to fast scrolls and jumps
  let ticking = false;
  function onScroll(){ if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false;
    const line = ov.clientHeight * 0.58; let idx = 0;
    for (let i = 0; i < paras.length; i++) { if (paras[i].getBoundingClientRect().top < line) idx = i; else break; }
    applyPara(idx); }); }
  ov.addEventListener("scroll", onScroll, {passive:true});
  const io = {disconnect(){ ov.removeEventListener("scroll", onScroll); }};
  const endEl = $("#sr-end");
  const eo = new IntersectionObserver(ents => { ents.forEach(en => { if (en.isIntersecting) { ov.querySelectorAll(".segs i").forEach(x => x.classList.add("on")); S.pos = {id, ch:ch.length, n:ch.length, t:Date.now()}; save(); } }); }, {root: ov, threshold: 0.15});
  eo.observe(endEl);

  // narration synced with scroll (and therefore with the map)
  const lb = $("#r-listen"); let listening = false;
  function setListen(on){ if (!on && NARR) { NARR.pause(); NARR.removeAttribute("src"); } listening = on; if (lb) lb.innerHTML = on ? `&#10074;&#10074; ${t("pause")}` : `&#9654; ${t("listen")}`; if (!on) { TTS.stop(); paras.forEach(p => p.classList.remove("now")); } }
  function speak(i){
    if (!listening) return;
    if (i >= paras.length) { setListen(false); endEl.scrollIntoView({behavior:"smooth"}); return; }
    paras.forEach(p => p.classList.remove("now")); const el = paras[i]; el.classList.add("now");
    const top = el.getBoundingClientRect().top + ov.scrollTop - ov.clientHeight * 0.48;
    ov.scrollTo({top, behavior:"smooth"}); applyPara(i);
    const p = ch[+el.dataset.ci].paras[+el.dataset.pi];
    const pre = +el.dataset.pi === 0 ? tx(ch[+el.dataset.ci].t) + ". " : "";
    const fallback = () => { if (listening) TTS.speak(pre + tx(p), () => speak(i + 1), L()); };
    // recorded narration (Dia, English) if the file exists, otherwise the phone's voice
    if (L() === "en") {
      const a = narr(); let settled = false;
      a.onended = () => { if (listening) speak(i + 1); };
      a.onerror = () => { if (!settled) { settled = true; fallback(); } };
      a.src = `audio/${id}/en/c${el.dataset.ci}p${el.dataset.pi}.mp3`;
      a.play().then(() => { settled = true; }).catch(() => { if (!settled) { settled = true; fallback(); } });
    } else fallback();
  }
  if (lb) lb.onclick = () => { if (listening) setListen(false); else { setListen(true); speak(Math.max(0, curPara)); } };
  $("#r-x").onclick = () => { setListen(false); io.disconnect(); eo.disconnect(); closeOv(); refresh(); };

  renderEnd(id, endEl, () => { setListen(false); io.disconnect(); eo.disconnect(); });
  if (start && start > 0 && start < ch.length) {
    requestAnimationFrame(() => { const s = ov.querySelector(`.sr-ch[data-ci="${start}"]`); if (s) ov.scrollTop = s.offsetTop - ov.clientHeight * 0.42; });
  } else ov.scrollTop = 0;
}

/* ================= ENDING: discovery ================= */
function renderEnd(id, el, stop){
  const o = byId[id], isE = E.includes(o), D = getDoc(id), xt = EXTRAS[id] || {}, en = D.end || null;
  const threads = en ? en.threads.map(x => ({id:x.id, q:tx(x.q), why:tx(x.why)}))
    : isE ? (xt.thread || []).map(x => ({id:x[0], q:byId[x[0]] ? byId[x[0]].name : x[0], why:x[1]}))
    : (o.talks || []).map(x => { const l = (window.IDEA_LINKS || []).find(e => (e[0]===id && e[1]===x) || (e[1]===id && e[0]===x)); return {id:x, q:byId[x].name, why:l ? l[3] : byId[x].one}; });
  const question = en ? tx(en.question) : (isE ? xt.question : o.question);
  const changed = en ? tx(en.changed) : (isE ? xt.today : null);
  const todayTxt = en && en.today ? tx(en.today) : xt.today;
  const legend = xt.legend || [];
  const sources = en ? en.sources : (xt.sources || []);
  el.innerHTML = `
    <div class="end-mark">${t("end")}</div>
    ${!isE ? `<div class="end-block"><div class="sec-cap">${t("ideas")}</div><ul class="end-list">${o.ideas.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
       <div class="sec-cap" style="margin-top:18px">${t("works")}</div><ul class="end-list">${o.works.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
    ${changed ? `<div class="end-block"><div class="sec-cap">${isE && en ? t("changed") : t("why")}</div><p class="end-p">${esc(changed)}</p>${isE && en && todayTxt ? `<div class="sec-cap" style="margin-top:18px">${t("why")}</div><p class="end-p">${esc(todayTxt)}</p>` : ""}</div>` : (!isE && xt.today ? `<div class="end-block"><div class="sec-cap">${t("why")}</div><p class="end-p">${esc(xt.today)}</p></div>` : "")}
    ${question ? `<div class="end-block"><div class="sec-cap">${isE ? t("carry") : t("yourQ")}</div><p class="end-q">${esc(question)}</p>
       <textarea id="end-refl" placeholder="${t("think")}"></textarea><button class="btn ghost block" id="end-save">${t("save")}</button></div>` : ""}
    ${threads.length ? `<div class="end-block"><div class="sec-cap">${isE ? t("thread") : t("conv")}</div>
       ${threads.filter(x => byId[x.id]).map(x => `<button class="thr" data-th="${x.id}"><span class="thr-dot" style="background:${byId[x.id].color || "var(--gold)"}"></span><span class="thr-q">${esc(x.q)}</span><span class="thr-why">${esc(x.why)}</span><span class="thr-to">${esc(nm(x.id))} &#8594;</span></button>`).join("")}</div>` : ""}
    <div class="end-block"><div class="sec-cap">${t("remember")}</div>
      <div class="end-actions"><button class="btn" id="end-quiz">${t("quiz")}</button>${TIMELINES[id] ? `<button class="btn ghost" id="end-tl">${t("timelineCh")}</button>` : ""}<button class="btn ghost" id="end-map">${t("onAtlas")}</button></div></div>
    <details class="end-notes"><summary>${t("notes")}</summary>
      ${en ? `<p>${esc(tx(en.evidence))}</p>` : ""}
      ${legend.length ? `<div class="sec-cap">${t("legendH")}</div><ul class="end-list sm">${legend.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${sources.length ? `<ol class="end-src">${sources.map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : ""}
    </details>`;
  const sv = $("#end-save"); if (sv) sv.onclick = () => { const v = $("#end-refl").value.trim(); if (!v) return; S.journal.unshift({d:today(), q:question, a:v}); S.xp += 5; touchStreak(); save(); sv.textContent = t("saved"); };
  el.querySelectorAll(".thr").forEach(b => b.onclick = () => { stop(); openStory(b.dataset.th); });
  $("#end-quiz").onclick = () => { stop(); startQuiz(o.name, o.quiz.map((_,k) => id+":"+k), () => { if (isE) { if (!S.done[id]) { S.done[id] = Date.now(); S.xp += 20; } } else S.thinkersDone[id] = 1; save(); }); };
  const tl = $("#end-tl"); if (tl) tl.onclick = () => { stop(); ctx.timelineChallenge(id); };
  $("#end-map").onclick = () => { stop(); go("atlas"); isE ? Atlas.show(o.year, id, true) : Atlas.show(o.year, null, false, o); };
}

/* ---------- navigation labels ---------- */
function applyNav(){
  document.querySelectorAll("#tabs button").forEach(b => { const k = {today:"stories", atlas:"atlas", library:"minds"}[b.dataset.v]; if (k) b.textContent = t(k); });
}
applyNav();
return {renderHome, openStory, applyNav, L};
};
