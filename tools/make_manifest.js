// Builds narration/manifest.json: one entry per paragraph, the exact text Dia should read.
// Run from the repo root: node tools/make_manifest.js
const fs=require("fs"),path=require("path"),vm=require("vm");
const ctx=vm.createContext({});vm.runInContext("var window=this;",ctx);
for(const f of ["content.js","stories-empires.js","stories-thinkers.js","enrich.js","doc-mongols.js"])
  vm.runInContext(fs.readFileSync(path.join("www",f),"utf8"),ctx);
const W=ctx, words=["One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"];
const clean=s=>s.replace(/[—–]/g,", ").replace(/\s+,/g,",").replace(/"/g,"").replace(/\bc\. /g,"around ").replace(/\s+/g," ").trim();
const out={voice_note:"All paragraphs are read by speaker [S1] with the same cloned reference voice.",items:[]};
function add(id,chapters){chapters.forEach((c,ci)=>c.paras.forEach((p,pi)=>{
  let t=clean(p.en); if(pi===0) t=`Chapter ${words[ci]||ci+1}. ${clean(c.t)}. ${t}`;
  out.items.push({story:id,file:`audio/${id}/en/c${ci}p${pi}.mp3`,text:t});}));}
for(const id of Object.keys(W.DOCS)) add(id,W.DOCS[id].chapters.map(c=>({t:c.t.en,paras:c.paras})));
for(const id of Object.keys(W.STORIES)) if(!W.DOCS[id]) add(id,W.STORIES[id].map(c=>({t:c.t,paras:c.p.map(x=>({en:x}))})));
fs.writeFileSync("narration/manifest.json",JSON.stringify(out,null,1));
const per={};out.items.forEach(i=>{per[i.story]=(per[i.story]||0)+i.text.split(/\s+/).length;});
console.log(out.items.length,"paragraphs");console.log(per);
