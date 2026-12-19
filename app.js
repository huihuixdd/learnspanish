/* RutaB2 app logic. Content lives in data.js (window.R). */
{
const R = window.R;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY = 864e5, KEY = 'rutab2-v1';
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); };
const shuffle = a => { a = [...a]; for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };

/* ================= State & sync ================= */
const blank = () => ({srs:{}, missed:[], done:{}, drafts:{}, newDay:{d:'',n:0}, settings:{newPerDay:15, voice:'', slow:false}, examDate:'', updated:0});
let S = blank();
try { const l = JSON.parse(localStorage.getItem(KEY) || 'null'); if (l) S = Object.assign(blank(), l); } catch (e) {}
function save() {
  S.updated = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}
/* Download a text file from the browser (Anki deck, progress backup). */
function download(filename, text, type = 'text/plain') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type: type + ';charset=utf-8'}));
  a.download = filename; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function exportProgress() { download('rutab2-progress-' + today() + '.json', JSON.stringify(S, null, 1), 'application/json'); }
function importProgress(file) {
  const r = new FileReader();
  r.onload = () => {
    try { const d = JSON.parse(r.result); if (!d || typeof d !== 'object' || !d.srs) throw 0; S = Object.assign(blank(), d); save(); toast('Progress restored.'); route(); }
    catch (e) { toast('That file is not a RutaB2 backup.'); }
  };
  r.readAsText(file);
}
/* AI help: open Claude in a new tab with the prompt filled in (also copied to the clipboard). */
const CLAUDE_URL = 'https://claude.ai/new?q=';
function askClaude(prompt) {
  try { navigator.clipboard?.writeText(prompt).catch(() => {}); } catch (e) {}
  window.open(CLAUDE_URL + encodeURIComponent(prompt), '_blank', 'noopener');
}

/* ================= Audio (Castilian voice) ================= */
let voices = [];
const loadVoices = () => { try { voices = speechSynthesis.getVoices(); } catch (e) { voices = []; } };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
const esES = () => voices.filter(v => /^es[-_]ES/i.test(v.lang));
const anyEs = () => voices.filter(v => /^es/i.test(v.lang));
let stopFlag = false;
function rateNow(slow) { return (slow || S.settings.slow) ? 0.65 : 0.95; }
async function say(text, opt = {}) {
  const rate = opt.rate || rateNow(opt.slow);
  const pool = esES().length ? esES() : anyEs();
  if ('speechSynthesis' in window && pool.length) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-ES';
    const pref = pool.find(v => v.name === S.settings.voice);
    u.voice = opt.voiceIdx != null ? pool[opt.voiceIdx % pool.length] : (pref || pool[0]);
    if (opt.pitch) u.pitch = opt.pitch;
    u.rate = rate;
    return new Promise(res => { u.onend = res; u.onerror = res; speechSynthesis.speak(u); });
  }
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'es-ES'; u.rate = rate;
    return new Promise(res => { u.onend = res; u.onerror = res; speechSynthesis.speak(u); });
  }
  toast('No Spanish voice available in this browser.');
}
async function sayLines(lines, slow) {
  stopFlag = false;
  const speakers = [...new Set(lines.map(l => l[0]))];
  const multi = (esES().length || anyEs().length) > 1;
  for (const l of lines) {
    if (stopFlag) break;
    const k = speakers.indexOf(l[0]);
    await say(l[1], {slow, voiceIdx: multi ? k : undefined, pitch: multi ? undefined : (k % 2 ? 0.8 : 1.15)});
    await new Promise(r => setTimeout(r, 350));
  }
}
function stopAudio() { stopFlag = true; try { speechSynthesis.cancel(); } catch (e) {} }
const play = (txt, slow) => `<button class="ico" data-say="${esc(txt)}" ${slow ? 'data-slow="1"' : ''} aria-label="${slow ? 'Play slowly' : 'Play'}: ${esc(txt)}">${slow ? '🐢' : '▶'}</button>`;

/* ================= Toast ================= */
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2600); }

/* ================= Verbs ================= */
function conj(v) {
  if (v.forms) return v.forms;
  const s = v.stem, inf = v.inf.replace(/se$/, ''), ar = v.regular === 'ar', ir = v.regular === 'ir';
  const pres = ar ? ['o','as','a','amos','áis','an'] : ir ? ['o','es','e','imos','ís','en'] : ['o','es','e','emos','éis','en'];
  const ind = ar ? ['é','aste','ó','amos','asteis','aron'] : ['í','iste','ió','imos','isteis','ieron'];
  const imp = ar ? ['aba','abas','aba','ábamos','abais','aban'] : ['ía','ías','ía','íamos','íais','ían'];
  const ps = ar ? ['e','es','e','emos','éis','en'] : ['a','as','a','amos','áis','an'];
  const is = ar ? ['ara','aras','ara','áramos','arais','aran'] : ['iera','ieras','iera','iéramos','ierais','ieran'];
  const fut = ['é','ás','á','emos','éis','án'], cond = ['ía','ías','ía','íamos','íais','ían'];
  const hab = ['he','has','ha','hemos','habéis','han'], pp = s + (ar ? 'ado' : 'ido');
  const rows = [pres.map(e => s+e), ind.map(e => s+e), imp.map(e => s+e), fut.map(e => inf+e), cond.map(e => inf+e), ps.map(e => s+e), is.map(e => s+e), hab.map(h => h+' '+pp)];
  if (v.reflexive) { const p = ['me','te','se','nos','os','se']; return rows.map(r => r.map((f,i) => p[i]+' '+f)); }
  return rows;
}

/* ================= Cards (SRS) ================= */
const CARDS = [];
R.vocab.forEach((w, i) => {
  const info = `${w.pos} · ${w.g === '—' ? 'no gender' : w.g === 'm' ? 'masculine' : w.g === 'f' ? 'feminine' : w.g} · sg. ${w.sg} · pl. ${w.pl}`;
  CARDS.push({id:'v'+i+'r', front:w.es, back:w.en, info, ex:w.ex, exEn:w.exEn, ipa:w.ipa, say:w.es, tag:'vocab'});
  CARDS.push({id:'v'+i+'p', front:w.en, back:w.es, info, ex:w.ex, exEn:w.exEn, ipa:w.ipa, say:w.es, tag:'vocab::produce', prod:true});
});
R.phrases.forEach((g, gi) => [...g.items, ...g.answers].forEach((p, j) => {
  CARDS.push({id:'p'+gi+'-'+j, front:p[0], back:p[1], info:g.title, say:p[0], tag:'phrase'});
}));
const cardById = Object.fromEntries(CARDS.map(c => [c.id, c]));
function sched(c, q) {
  c = Object.assign({ivl:0, ease:2.5, reps:0, lapses:0}, c || {});
  const now = Date.now();
  if (q === 1) { if (c.reps) c.lapses++; c.reps = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.ivl = 0; c.due = now + 60e3; }
  else {
    if (q === 2) { c.ivl = c.reps === 0 ? 1 : Math.max(1, c.ivl * 1.2); c.ease = Math.max(1.3, c.ease - 0.15); }
    else if (q === 3) { c.ivl = c.reps === 0 ? 1 : c.reps === 1 ? 3 : c.ivl * c.ease; }
    else { c.ivl = c.reps === 0 ? 4 : Math.max(c.ivl * c.ease * 1.3, 4); c.ease += 0.15; }
    c.ivl = Math.max(1, Math.round(c.ivl)); c.reps++; c.due = now + c.ivl * DAY;
  }
  c.last = now; return c;
}
const ivlLabel = (c, q) => { const n = sched(c, q); return n.ivl ? (n.ivl < 30 ? n.ivl + 'd' : Math.round(n.ivl/30) + 'mo') : '1 min'; };
const recall = c => c && c.ivl ? Math.pow(0.9, (Date.now() - c.last) / DAY / c.ivl) : null;
function newLeft() { if (S.newDay.d !== today()) S.newDay = {d: today(), n: 0}; return Math.max(0, S.settings.newPerDay - S.newDay.n); }
function dueList() {
  const now = Date.now();
  const due = CARDS.filter(c => S.srs[c.id] && S.srs[c.id].due <= now).sort((a,b) => S.srs[a.id].due - S.srs[b.id].due);
  const fresh = CARDS.filter(c => !S.srs[c.id]).slice(0, newLeft());
  return {due, fresh};
}

/* ================= Routing ================= */
const LESSON = [
  ['vocab','Vocabulary'],['phrases','Phrases'],['grammar','Grammar & exam notes'],['listening','Listening'],
  ['speaking','Speaking & shadowing'],['exercises','Exercises'],['review','Spaced review'],['culture','Culture & media']];
const DELE = [['dele','Exam overview'],['dele-reading','Reading & cloze'],['dele-writing','Writing'],['dele-listening','Listening (2 passes)'],['dele-speaking','Speaking prep']];
const TITLES = Object.fromEntries([['home','Today'], ...LESSON, ...DELE]);
let cur = 'home';
function route() {
  stopAudio();
  const h = location.hash.slice(1);
  cur = TITLES[h] ? h : 'home';
  const sec = cur === 'home' ? 'home' : cur === 'review' ? 'review' : cur.startsWith('dele') ? 'dele' : 'lesson';
  $$('#nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.sec === sec));
  const subs = sec === 'lesson' || sec === 'review' ? LESSON : sec === 'dele' ? DELE : null;
  $('#sub').hidden = !subs;
  if (subs) $('#subnav').innerHTML = subs.map(([k,t], i) => `<a href="#${k}" ${k === cur ? 'aria-current="page"' : ''}>${subs === LESSON ? `<span class="n">${S.done[k] ? '✓' : i+1}</span>` : ''}${t}</a>`).join('');
  $('#view').innerHTML = (VIEWS[cur] || VIEWS.home)();
  (AFTER[cur] || (() => {}))();
  $('#ttopic').textContent = '· ' + (cur === 'home' ? 'general' : TITLES[cur]);
  $('#subnav a[aria-current]')?.scrollIntoView({block:'nearest', inline:'center'});
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
const doneBtn = k => `<div class="row" style="margin-top:28px"><button data-done="${k}" class="${S.done[k] ? '' : 'pri'}">${S.done[k] ? '✓ Done · mark as not done' : 'Mark this activity as done'}</button>${nextLink(k)}</div>`;
function nextLink(k) { const i = LESSON.findIndex(x => x[0] === k); const n = LESSON[i+1]; return n ? `<a href="#${n[0]}">Next: ${n[1]} →</a>` : `<a href="#dele">Next: DELE B2 practice →</a>`; }

/* ================= Views ================= */
const VIEWS = {}, AFTER = {};

VIEWS.home = () => {
  const {due, fresh} = dueList();
  const doneN = LESSON.filter(([k]) => S.done[k]).length;
  const learned = Object.keys(S.srs).length;
  const weeks = S.examDate ? Math.max(0, Math.round((new Date(S.examDate + 'T12:00') - new Date()) / (7*DAY))) : null;
  const nextAct = LESSON.find(([k]) => !S.done[k]);
  return `<section class="hero"><div class="in">
    <h1>De cero al DELE B2</h1>
    <p>Spain Spanish, exam-first. About 500–650 hours at 1–1.5 hours a day. You're at the first stop: Lesson 1, greetings and introductions.</p>
    <div class="route" aria-label="Your route from A0 to DELE B2">
      ${[['A0','Start','now'],['A1','~120 h','m1–3'],['A2','~250 h','m4–6'],['B1','~440 h','m7–11'],['B2','~630 h','m12–16'],['DELE','Exam','m16–18']].map((s,i) => `<div class="stop ${i === 0 ? 'here' : ''}"><div class="dot">${s[0]}</div><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}
    </div>
    <p class="sm" style="opacity:.85">Hours are cumulative estimates for a guided course at this pace, not official figures.</p>
  </div></section>
  <h2>Today</h2>
  <div class="grid">
    <a class="card link" href="#review"><div class="big">${due.length}</div><b>reviews due</b><div class="mut sm">+ ${fresh.length} new cards available today</div></a>
    <a class="card link" href="#exercises"><div class="big">${S.missed.length}</div><b>missed exercises queued</b><div class="mut sm">They come back first in your next session</div></a>
    <a class="card link" href="#${nextAct ? nextAct[0] : 'dele'}"><div class="big">${doneN}/8</div><b>Lesson 1 activities done</b><div class="mut sm">${nextAct ? 'Next: ' + nextAct[1] : 'Lesson complete. Try the DELE modules.'}</div></a>
    <div class="card"><div class="big">${weeks ?? '—'}</div><b>${weeks == null ? 'Set your exam date' : 'weeks to your DELE'}</b>
      <div class="row" style="margin-top:8px"><input type="date" id="examDate" value="${esc(S.examDate)}" aria-label="DELE exam date"></div></div>
  </div>
  <h2 style="margin-top:36px">Lesson 1 · Saludos y presentaciones</h2>
  <div class="grid">${LESSON.map(([k,t], i) => `<a class="card link" href="#${k}"><span class="tag ${S.done[k] ? 'yel' : ''}">${S.done[k] ? '✓ done' : 'Activity ' + (i+1)}</span><h3 style="margin-top:10px">${t}</h3><div class="mut sm">${({vocab:'33 words with gender, plural, IPA and audio',phrases:'5 grouped usage patterns',grammar:'Pronouns, ser/estar, 6 verbs in 8 tenses',listening:'3 dialogues with slow playback',speaking:'Castilian sounds + local recording',exercises:'24 items, misses re-queued',review:'Anki-style forgetting curve + export',culture:'Spain customs, podcasts, video'})[k]}</div></a>`).join('')}</div>
  <h2 style="margin-top:36px">DELE B2 practice</h2>
  <div class="grid">${DELE.map(([k,t]) => `<a class="card link" href="#${k}"><h3>${t}</h3></a>`).join('')}</div>
  <section class="card" style="margin-top:36px"><h3>Your progress</h3>
    <p class="mut sm">Progress is saved in this browser on this device. To move it to another phone or computer, download a backup here and load it there.</p>
    <div class="row"><button id="bkOut">Download backup</button><button type="button" id="bkInBtn">Load backup…</button><input type="file" id="bkIn" accept="application/json,.json" hidden></div></section>`;
};
AFTER.home = () => {
  $('#examDate')?.addEventListener('change', e => { S.examDate = e.target.value; save(); route(); });
  $('#bkOut').onclick = exportProgress;
  $('#bkInBtn').onclick = () => $('#bkIn').click();
  $('#bkIn').onchange = e => { if (e.target.files[0]) importProgress(e.target.files[0]); };
};

VIEWS.vocab = () => {
  const groups = [...new Set(R.vocab.map(w => w.grp))];
  return `<h1>Vocabulary</h1>
  <p class="mut">Every word with part of speech, gender, singular and plural, Castilian pronunciation and an example sentence. ▶ plays, 🐢 plays slowly. All of these are already in your <a href="#review">spaced review</a> deck and the Anki export.</p>
  <div class="pill" role="group" aria-label="Filter by group"><button aria-pressed="true" data-grp="">All</button>${groups.map(g => `<button aria-pressed="false" data-grp="${esc(g)}">${esc(g)}</button>`).join('')}</div>
  <div class="scroll" style="margin-top:16px"><table class="stack" id="vt"><thead><tr><th>Audio</th><th>Spanish</th><th>Part of speech</th><th>Gender</th><th>Singular → plural</th><th>English</th><th>In a sentence</th></tr></thead><tbody>
  ${R.vocab.map(w => `<tr data-g="${esc(w.grp)}"><td><span class="row">${play(w.es)}${play(w.es, 1)}</span></td><td><span class="es">${esc(w.es)}</span><br><span class="ipa">[${esc(w.ipa)}]</span></td><td>${esc(w.pos)}</td><td>${esc(w.g)}</td><td>${esc(w.sg)} → ${esc(w.pl)}</td><td>${esc(w.en)}</td><td><span class="row" style="flex-wrap:nowrap;align-items:start">${play(w.ex)}<span>${esc(w.ex)}<br><span class="mut sm">${esc(w.exEn)}</span><br><span class="sm">💡 ${esc(w.tip)}</span></span></span></td></tr>`).join('')}
  </tbody></table></div>${doneBtn('vocab')}`;
};
AFTER.vocab = () => $$('[data-grp]').forEach(b => b.onclick = () => {
  $$('[data-grp]').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('#vt tbody tr').forEach(tr => tr.hidden = b.dataset.grp && tr.dataset.g !== b.dataset.grp);
});

VIEWS.phrases = () => `<h1>Phrases & usage patterns</h1>
  <p class="mut">Learn these as whole chunks. Each group puts the question next to the answers you'll hear back.</p>
  ${R.phrases.map(g => `<section class="card" style="margin-top:18px"><h2>${esc(g.title)}</h2><p>${esc(g.note)}</p>
    <div class="two"><div><h3>Ask / say</h3>${g.items.map(p => `<div class="line">${play(p[0])}<b>${esc(p[0])}</b><span class="mut">${esc(p[1])}</span></div>`).join('')}</div>
    <div><h3>Reply</h3>${g.answers.map(p => `<div class="line">${play(p[0])}<b>${esc(p[0])}</b><span class="mut">${esc(p[1])}</span></div>`).join('')}</div></div></section>`).join('')}
  ${doneBtn('phrases')}`;

let verbIdx = 0;
VIEWS.grammar = () => `<h1>Grammar & exam study notes</h1>
  ${R.grammar.map(g => `<section class="card" style="margin-top:18px"><h2>${esc(g.h)}</h2>${g.body}</section>`).join('')}
  <section class="card" style="margin-top:18px"><h2>Verb tables: all key tenses</h2>
  <p class="mut">Click any form to hear it. At A1 you only need the Presente row; the rest is here so you meet the patterns early. The subjunctive columns are the core of B2.</p>
  <div class="pill" role="group" aria-label="Choose verb">${R.verbs.map((v,i) => `<button data-verb="${i}" aria-pressed="${i === verbIdx}">${esc(v.inf)}</button>`).join('')}</div>
  <div id="conj"></div></section>${doneBtn('grammar')}`;
function drawConj() {
  const v = R.verbs[verbIdx], f = conj(v);
  $('#conj').innerHTML = `<p style="margin-top:14px"><b>${esc(v.inf)}</b>: ${esc(v.en)}</p><div class="scroll"><table class="conj"><thead><tr><th>Person</th>${R.tenses.map(t => `<th>${esc(t)}</th>`).join('')}</tr></thead><tbody>
  ${R.persons.map((p, pi) => `<tr><th>${esc(p)}</th>${f.map(row => `<td><button data-say="${esc(row[pi])}">${esc(row[pi])}</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
AFTER.grammar = () => { drawConj(); $$('[data-verb]').forEach(b => b.onclick = () => { verbIdx = +b.dataset.verb; $$('[data-verb]').forEach(x => x.setAttribute('aria-pressed', x === b)); drawConj(); }); };

VIEWS.listening = () => `<h1>Listening</h1>
  <p class="mut">Play each dialogue at normal speed first, then slow. Try the questions before opening the transcript. The voices are your browser's Spain Spanish (es-ES) voices.</p>
  ${R.dialogs.map((d, di) => `<section class="card" style="margin-top:18px"><div class="row"><h2 style="margin:0">${esc(d.title)}</h2><span class="tag">${esc(d.reg)}</span></div>
    <div class="row" style="margin:14px 0"><button class="pri" data-dlg="${di}">▶ Play</button><button data-dlg="${di}" data-slow="1">🐢 Slow</button><button data-stop>■ Stop</button><span class="mut sm" id="pc${di}">Plays: 0</span></div>
    ${quiz('dq' + di, d.qs)}
    <details style="margin-top:12px"><summary>Transcript and translation</summary>${d.lines.map(l => `<div class="line">${play(l[1], 1)}<b>${esc(l[0])}</b><span>${esc(l[1])}<br><span class="mut sm">${esc(l[2])}</span></span></div>`).join('')}</details>
  </section>`).join('')}${doneBtn('listening')}`;
function quiz(id, qs) {
  return `<div id="${id}">${qs.map((q, qi) => `<fieldset style="border:0;padding:0;margin:10px 0"><legend><b>${qi+1}. ${esc(q[0])}</b></legend><div class="row">${q[1].map((o, oi) => `<label class="row" style="gap:6px;min-height:44px;margin-inline-end:10px"><input type="radio" name="${id}-${qi}" value="${oi}" style="width:20px;height:20px">${esc(o)}</label>`).join('')}</div></fieldset>`).join('')}
  <button data-quiz="${id}">Check answers</button><div class="qres" aria-live="polite"></div></div>`;
}
function checkQuiz(id, qs) {
  let right = 0;
  qs.forEach((q, qi) => {
    const sel = document.querySelector(`input[name="${id}-${qi}"]:checked`);
    const fs = document.querySelector(`input[name="${id}-${qi}"]`).closest('fieldset');
    const ok = sel && +sel.value === q[2]; if (ok) right++;
    fs.querySelector('.ans')?.remove();
    fs.insertAdjacentHTML('beforeend', `<div class="ans sm ${ok ? 'done' : ''}" style="color:${ok ? '' : 'var(--bad)'}">${ok ? '✓ Correct' : '✗ Answer: ' + esc(q[1][q[2]])}</div>`);
  });
  $('#' + id + ' .qres').innerHTML = `<div class="fb ${right === qs.length ? 'ok' : 'no'}"><b>${right}/${qs.length}</b> correct.</div>`;
  return right;
}
const plays = {};
AFTER.listening = () => {
  $$('[data-dlg]').forEach(b => b.onclick = async () => { const i = +b.dataset.dlg; plays[i] = (plays[i] || 0) + 1; $('#pc' + i).textContent = 'Plays: ' + plays[i]; await sayLines(R.dialogs[i].lines, !!b.dataset.slow); });
  $$('[data-quiz]').forEach(b => b.onclick = () => checkQuiz(b.dataset.quiz, R.dialogs[+b.dataset.quiz.slice(2)].qs));
};

/* ---- Speaking: local-only recordings ---- */
const recs = {}; let rec = null;
function recorder(key, text) {
  return `<div class="two" style="margin-top:10px">
    <div><div class="mut sm">Model</div><p class="es" style="margin:4px 0">${esc(text)}</p><div class="row">${play(text)}${play(text, 1)}<button data-ab="${key}" data-text="${esc(text)}">Model, then me</button></div></div>
    <div><div class="mut sm">You (stays on this device)</div>
      <div class="row" style="margin:4px 0"><button data-rec="${key}" class="pri">● Record</button>
      <label class="row" style="gap:6px"><span class="sm">or load a voice memo</span><input type="file" accept="audio/*" data-file="${key}" style="max-width:220px;font-size:14px"></label></div>
      <div id="out-${key}"></div></div></div>`;
}
function setRec(key, blob) {
  if (recs[key]) URL.revokeObjectURL(recs[key]);
  recs[key] = URL.createObjectURL(blob);
  const out = $('#out-' + key); if (!out) return;
  out.innerHTML = `<audio controls src="${recs[key]}" id="au-${key}"></audio><canvas class="wave" id="wv-${key}" aria-label="Waveform of your recording"></canvas>`;
  drawWave(blob, $('#wv-' + key));
}
async function drawWave(blob, cv) {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const buf = await ac.decodeAudioData(await blob.arrayBuffer());
    const d = buf.getChannelData(0), w = cv.clientWidth, h = cv.clientHeight; cv.width = w * devicePixelRatio; cv.height = h * devicePixelRatio;
    const g = cv.getContext('2d'); g.scale(devicePixelRatio, devicePixelRatio); g.fillStyle = getComputedStyle(document.body).getPropertyValue('--red') || '#a8101a';
    const step = Math.ceil(d.length / w);
    for (let x = 0; x < w; x++) { let m = 0; for (let j = 0; j < step; j++) m = Math.max(m, Math.abs(d[x*step + j] || 0)); const y = m * h * 0.95; g.fillRect(x, (h - y) / 2, 1, Math.max(1, y)); }
    ac.close();
  } catch (e) {}
}
async function toggleRec(key, btn) {
  if (rec) { rec.mr.stop(); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({audio: true});
    const mr = new MediaRecorder(stream), chunks = [];
    mr.ondataavailable = e => chunks.push(e.data);
    mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); setRec(rec.key, new Blob(chunks, {type: mr.mimeType})); rec.btn.textContent = '● Record'; rec = null; };
    mr.start(); rec = {mr, key, btn}; btn.textContent = '■ Stop';
  } catch (e) {
    const out = $('#out-' + key);
    if (out) out.innerHTML = `<p class="fb no sm">The microphone isn't available in this view. Record yourself with your phone's or computer's voice recorder, then use "load a voice memo". The file is played straight from your device and never uploaded.</p>`;
  }
}
VIEWS.speaking = () => `<h1>Speaking & shadowing</h1>
  <p class="mut">Your recordings never leave this device: they're held in this tab's memory only and vanish when you close or reload it. Nothing is uploaded or saved.</p>
  <h2>Pronunciation: Castilian sounds</h2>
  <div class="grid">${R.pron.map(p => `<div class="card"><h3>${esc(p.h)}</h3><span class="tag">${esc(p.ipa)}</span><p>${esc(p.how)}</p><div class="row">${play(p.ex)}${play(p.ex, 1)}<i>${esc(p.ex)}</i></div></div>`).join('')}</div>
  <h2 style="margin-top:32px">Shadowing technique</h2>
  <ol><li>Listen once slowly (🐢) while reading.</li><li>Play at normal speed and speak <b>along with</b> it, half a beat behind, copying rhythm and melody rather than single words.</li><li>Record yourself alone, then press <b>Model, then me</b> to hear them back to back.</li><li>Check the focus point, re-record until it matches. Three good takes per sentence beats ten rushed ones.</li></ol>
  ${R.shadow.map((s, i) => `<section class="card" style="margin-top:14px"><div class="row"><b>${i+1}.</b><span class="sm mut">Focus: ${esc(s.focus)}</span></div>${recorder('sh' + i, s.es)}
    <div class="row sm" style="margin-top:8px">Self-check: ${['Needs work','Close','Native-like'].map((t, k) => `<button class="${S.done['sh'+i] === k+1 ? 'pri' : ''}" data-self="sh${i}" data-v="${k+1}" style="min-height:36px">${t}</button>`).join('')}</div></section>`).join('')}
  ${doneBtn('speaking')}`;

/* ---- Exercises with re-queue ---- */
let EX = null;
function startEx() {
  const missed = S.missed.filter(id => R.exercises.some(e => e.id === id));
  const rest = shuffle(R.exercises.filter(e => !missed.includes(e.id)).map(e => e.id));
  EX = {queue: [...missed, ...rest].slice(0, Math.max(12, missed.length)), pos: 0, right: 0, wrong: 0, firstTry: new Set(), answered: false, fromMissed: missed.length};
}
VIEWS.exercises = () => { if (!EX) startEx(); return `<h1>Exercises</h1>
  <p class="mut">Every miss goes back into this session's queue and into your missed list, which opens your next session. A correct answer clears it. Accents count, as they do on the exam.</p>
  <div class="card flash" id="exbox" style="max-width:720px;text-align:start"></div>
  <div class="row" style="margin-top:12px"><button id="exnew">New session</button><span class="mut sm">Missed list: ${S.missed.length}</span></div>${doneBtn('exercises')}`; };
const norm = s => s.toLowerCase().replace(/[¿?¡!.,;:«»"]/g, '').replace(/\s+/g, ' ').trim();
const deacc = s => s.normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g, '');
function drawEx() {
  const box = $('#exbox'); if (!box) return;
  if (EX.pos >= EX.queue.length) {
    box.innerHTML = `<h2>Session complete</h2><p><b>${EX.firstTry.size}</b> right first time, <b>${EX.wrong}</b> misses re-queued and then answered.</p><p class="mut">${S.missed.length ? S.missed.length + ' item(s) still on your missed list. They open your next session.' : 'Your missed list is empty.'}</p><button class="pri" id="exagain">Start another session</button>`;
    $('#exagain').onclick = () => { startEx(); drawEx(); };
    return;
  }
  const e = R.exercises.find(x => x.id === EX.queue[EX.pos]); EX.answered = false;
  const wasMissed = S.missed.includes(e.id);
  box.innerHTML = `<div class="row mut sm"><span>${EX.pos+1} / ${EX.queue.length}</span>${wasMissed ? '<span class="tag red">re-queued</span>' : ''}</div>
    <h2 style="margin-top:10px">${esc(e.q)}</h2>
    ${e.t === 'mc' ? `<div class="opt">${e.o.map((o, i) => `<button data-o="${i}">${esc(o)}</button>`).join('')}</div>`
      : `<form id="exf" class="row"><input type="text" id="exin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" style="flex:1"><button class="pri">Check</button></form><p class="sm mut">Need accents? á é í ó ú ñ: ${['á','é','í','ó','ú','ñ'].map(c => `<button type="button" class="ico" data-ch="${c}" style="min-height:36px">${c}</button>`).join('')}</p>`}
    <div id="exfb" aria-live="polite"></div>`;
  if (e.t === 'mc') $$('[data-o]').forEach(b => b.onclick = () => answer(e, +b.dataset.o === e.a, b));
  else {
    $('#exin').focus();
    $$('[data-ch]').forEach(b => b.onclick = () => { const i = $('#exin'); i.value += b.dataset.ch; i.focus(); });
    $('#exf').onsubmit = ev => { ev.preventDefault(); if (EX.answered) return next(); const v = norm($('#exin').value); if (!v) return;
      const ok = e.a.some(a => norm(a) === v); const near = !ok && e.a.some(a => deacc(norm(a)) === deacc(v));
      answer(e, ok, null, near); };
  }
}
function answer(e, ok, btn, near) {
  if (EX.answered) return; EX.answered = true;
  if (e.t === 'mc') $$('[data-o]').forEach(b => { b.disabled = true; if (+b.dataset.o === e.a) b.classList.add('right'); });
  if (btn && !ok) btn.classList.add('wrong');
  const sol = e.t === 'mc' ? e.o[e.a] : e.a[0];
  if (ok) { if (!EX.seen?.has(e.id)) EX.firstTry.add(e.id); S.missed = S.missed.filter(x => x !== e.id); }
  else { EX.wrong++; EX.queue.push(e.id); if (!S.missed.includes(e.id)) S.missed.push(e.id); }
  (EX.seen ||= new Set()).add(e.id);
  save();
  $('#exfb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✓ Correct.' : near ? '✗ Only the accent is off: ' + esc(sol) + '. On the DELE that counts as a spelling error.' : '✗ Answer: ' + esc(sol)}</b> ${esc(e.x)}${ok ? '' : '<br><span class="sm">Re-queued: you\'ll see it again later this session.</span>'}</div><button class="pri" id="exnext" style="margin-top:12px">Next →</button>`;
  $('#exnext').onclick = next; $('#exnext').focus();
}
function next() { EX.pos++; drawEx(); }
AFTER.exercises = () => { drawEx(); $('#exnew').onclick = () => { startEx(); drawEx(); }; };

/* ---- Spaced review ---- */
let RV = null;
VIEWS.review = () => {
  const {due, fresh} = dueList();
  const studied = CARDS.filter(c => S.srs[c.id]);
  const bins = [0,0,0,0]; studied.forEach(c => { const r = recall(S.srs[c.id]); if (r == null) bins[3]++; else bins[r >= .9 ? 0 : r >= .7 ? 1 : r >= .5 ? 2 : 3]++; });
  const fc = Array.from({length: 14}, (_, d) => studied.filter(c => { const due = S.srs[c.id].due; const s = new Date(); s.setHours(0,0,0,0); return due >= s.getTime() + d*DAY && due < s.getTime() + (d+1)*DAY; }).length);
  const fmax = Math.max(1, ...fc);
  return `<h1>Spaced review</h1>
  <p class="mut">The forgetting curve: memory of a card drops over time, and each successful review flattens the curve so the next gap can be longer. This uses Anki's SM-2 style scheduling (Again / Hard / Good / Easy) and aims to show each card when your recall has fallen to about 90%.</p>
  <div class="two">
    <div class="card" id="rvbox"></div>
    <div class="card"><h3>Your memory right now</h3>
      ${studied.length ? [['90%+ likely recalled',bins[0]],['70–90%',bins[1]],['50–70%',bins[2]],['Under 50% or relearning',bins[3]]].map(([l,n],i) => `<div class="hbar"><span>${l}</span><span class="t"><i class="${i ? 'y' : ''}" style="width:${n/studied.length*100}%"></i></span><b>${n}</b></div>`).join('') : '<p class="mut">Study a few cards to see your curve.</p>'}
      <h3 style="margin-top:18px">Cards due, next 14 days</h3>
      ${fc.map((n, d) => `<div class="hbar"><span>${d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : new Date(Date.now() + d*DAY).toLocaleDateString(undefined, {weekday:'short', day:'numeric'})}</span><span class="t"><i style="width:${n/fmax*100}%"></i></span><b>${n}</b></div>`).join('')}
      <p class="sm mut">${studied.length} of ${CARDS.length} cards started · ${due.length} due · ${fresh.length} new left today</p>
      <label class="row sm">New cards per day <input type="number" id="npd" min="0" max="60" value="${S.settings.newPerDay}" style="width:90px"></label>
    </div>
  </div>
  <section class="card" style="margin-top:20px"><h2>Export to Anki</h2>
  <p>A tab-separated file Anki imports directly (File → Import). It includes all ${CARDS.length} cards: Spanish → English for recognition, English → Spanish for production, and phrase cards, tagged <code>rutab2</code>. Audio isn't included; Anki's built-in TTS or the AwesomeTTS add-on can add an es-ES voice.</p>
  <div class="row"><button class="pri" id="ankiDl">Download .txt for Anki</button><button id="ankiCopy">Copy deck text</button><span class="sm mut" id="ankiMsg"></span></div></section>
  ${doneBtn('review')}`;
};
function startRv() { const {due, fresh} = dueList(); RV = {q: [...due.map(c => c.id), ...fresh.map(c => c.id)], shown: false}; }
function drawRv() {
  const box = $('#rvbox'); if (!box) return;
  if (!RV.q.length) { box.innerHTML = `<h3>All caught up</h3><p>No cards due right now. Come back tomorrow, or raise the new-cards limit.</p><a href="#exercises">Do some exercises →</a>`; return; }
  const c = cardById[RV.q[0]], st = S.srs[c.id];
  box.innerHTML = `<div class="row mut sm"><span>${RV.q.length} in queue</span>${!st ? '<span class="tag yel">new</span>' : ''}${c.prod ? '<span class="tag">say it in Spanish</span>' : ''}</div>
    <div class="flash"><div class="face">${esc(c.front)}</div>${c.prod ? '' : `<div class="row" style="justify-content:center">${play(c.say)}${play(c.say, 1)}</div>`}
    ${RV.shown ? `<hr style="border:0;border-top:1px solid var(--line)"><div class="face" style="min-height:0;padding:12px;font-size:24px;color:var(--redink)">${esc(c.back)}</div>
      ${c.prod ? `<div class="row" style="justify-content:center">${play(c.say)}${play(c.say, 1)}</div>` : ''}
      ${c.ipa ? `<div class="ipa">[${esc(c.ipa)}]</div>` : ''}<div class="sm mut">${esc(c.info)}</div>${c.ex ? `<p class="sm">${esc(c.ex)} · <span class="mut">${esc(c.exEn)}</span></p>` : ''}
      <div class="grid" style="grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:12px">${[['Again',1],['Hard',2],['Good',3],['Easy',4]].map(([t,q]) => `<button data-q="${q}" class="${q === 3 ? 'pri' : ''}">${t}<br><span class="sm" style="font-weight:400">${ivlLabel(st, q)}</span></button>`).join('')}</div>`
    : `<button class="pri" id="rvshow" style="margin-top:14px;width:100%">Show answer (space)</button>`}</div>`;
  if (!RV.shown) $('#rvshow').onclick = () => { RV.shown = true; drawRv(); };
  $$('[data-q]').forEach(b => b.onclick = () => rate(+b.dataset.q));
}
function rate(q) {
  const id = RV.q.shift(); const wasNew = !S.srs[id];
  S.srs[id] = sched(S.srs[id], q);
  if (wasNew) { newLeft(); S.newDay.n++; }
  if (q === 1) RV.q.push(id);
  RV.shown = false; save(); drawRv();
}
function ankiText() {
  const clean = s => String(s).replace(/[\t\n]/g, ' ');
  const lines = ['#separator:tab', '#html:true', '#tags column:3', '#notetype:Basic'];
  CARDS.forEach(c => lines.push([clean(c.front), clean(c.back + (c.ipa ? '<br>[' + c.ipa + ']' : '') + '<br><small>' + c.info + '</small>' + (c.ex ? '<br><i>' + c.ex + '</i> · ' + c.exEn : '')), 'rutab2 leccion1 ' + c.tag].join('\t')));
  return lines.join('\n');
}
AFTER.review = () => {
  startRv(); drawRv();
  $('#npd').onchange = e => { S.settings.newPerDay = Math.max(0, Math.min(60, +e.target.value || 0)); save(); route(); };
  $('#ankiCopy').onclick = async () => { try { await navigator.clipboard.writeText(ankiText()); $('#ankiMsg').textContent = 'Copied. Paste into a .txt file and import into Anki.'; } catch (e) { $('#ankiMsg').textContent = 'Copy was blocked by the browser.'; } };
  $('#ankiDl').onclick = () => { download('rutab2-leccion1-anki.txt', ankiText()); $('#ankiMsg').textContent = 'Downloaded. In Anki: File → Import.'; };
};
addEventListener('keydown', e => { if (cur !== 'review' || !RV || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
  if (e.key === ' ' && !RV.shown && RV.q.length) { e.preventDefault(); RV.shown = true; drawRv(); }
  else if (RV.shown && '1234'.includes(e.key)) rate(+e.key); });

VIEWS.culture = () => `<h1>Culture & real-life media</h1>
  <div class="grid">${R.culture.map(c => `<div class="card"><h3>${esc(c.h)}</h3><p>${esc(c.p)}</p></div>`).join('')}</div>
  <h2 style="margin-top:32px">Listen, watch, read</h2>
  <p class="mut">Each resource comes with a small task tied to this lesson. Links open outside the app.</p>
  ${R.media.map(m => `<div class="line" style="grid-template-columns:minmax(0,1fr) auto"><span><a href="${esc(m.url)}" target="_blank" rel="noopener"><b>${esc(m.name)}</b></a><br><span class="sm">${esc(m.task)}</span></span><span class="tag">${esc(m.lvl)}</span></div>`).join('')}
  ${doneBtn('culture')}`;

/* ================= DELE ================= */
VIEWS.dele = () => {
  const st = R.dele.structure, mx = 80;
  return `<h1>DELE B2: how the exam works</h1>
  <p>Four papers in two groups. You need <b>at least 30 of 50 points in each group</b>, and a strong group can't make up for a weak one. Plan to be solid in all four.</p>
  <div class="card">${st.map(s => `<div class="hbar" style="grid-template-columns:minmax(0,15em) minmax(0,1fr) 4.5em"><span><b>${esc(s.p)}</b><br><span class="sm mut">Group ${s.grp} · ${s.tasks} tasks · ${esc(s.what)}</span></span><span class="t"><i class="${s.grp === 2 ? 'y' : ''}" style="width:${s.min/mx*100}%"></i></span><b>${s.min} min</b></div>`).join('')}
  <p class="sm mut">Red bars: Group 1 (reading + writing). Yellow: Group 2 (listening + speaking). Speaking also has 20 minutes of preparation. Source: <a href="https://agenda.cervantes.es/sites/default/files/guia_examen_dele_b2_0.pdf" target="_blank" rel="noopener">Instituto Cervantes DELE B2 guide</a>.</p></div>
  <h2 style="margin-top:32px">Your 12–18 month route</h2>
  <div class="card">${R.dele.roadmap.map(r => `<div class="hbar" style="grid-template-columns:4em minmax(0,1fr) 5em"><b>${r.lvl}</b><span><span class="t" style="display:block"><i style="width:${r.hrs/200*100}%"></i></span><span class="sm mut">Months ${r.months} · ${esc(r.focus)}</span></span><b>${r.hrs} h</b></div>`).join('')}
  <p class="sm mut">A planning estimate for 1–1.5 h/day, not an official requirement.</p></div>
  <h2 style="margin-top:32px">Practise now</h2>
  <p class="mut">These modules are B2 level, so expect them to be hard at first. Doing them early, with the tutor and model answers, teaches you what the exam rewards.</p>
  <div class="grid">${DELE.slice(1).map(([k,t]) => `<a class="card link" href="#${k}"><h3>${t}</h3></a>`).join('')}</div>`;
};

VIEWS['dele-reading'] = () => {
  const c = R.dele.cloze; let n = 0;
  const html = esc(c.text).replace(/\{(\d)\}/g, (_, d) => { const g = c.gaps[+d - 1]; const opts = shuffle(g[0].map((o, i) => [o, i])); return `<b>(${d})</b> <select class="sel" data-gap="${+d - 1}" aria-label="Gap ${d}"><option value="">…</option>${opts.map(([o, i]) => `<option value="${i}">${esc(o)}</option>`).join('')}</select>`; });
  return `<h1>Reading: cloze (Tarea 4 style)</h1>
  <p class="mut">Choose the option that fits each gap. The real task has more gaps; the skills are the same: connectors, subjunctive triggers, verb + preposition.</p>
  <section class="card cloze"><h2>${esc(c.title)}</h2><p>${html}</p>
  <div class="row"><button class="pri" id="clozeChk">Check</button><button id="clozeReset">Reset</button></div><div id="clozeRes" aria-live="polite"></div></section>`;
};
AFTER['dele-reading'] = () => {
  $('#clozeChk').onclick = () => {
    const c = R.dele.cloze; let ok = 0;
    const rows = c.gaps.map((g, i) => { const s = $(`[data-gap="${i}"]`); const right = s.value !== '' && +s.value === g[1]; if (right) ok++; s.classList.toggle('right', right); s.classList.toggle('wrong', !right); return `<li><b>${esc(g[0][g[1]])}</b>: ${esc(g[2])}</li>`; });
    $('#clozeRes').innerHTML = `<div class="fb ${ok === c.gaps.length ? 'ok' : 'no'}"><b>${ok}/${c.gaps.length}</b> correct. On the exam, about 60% is the safe target per paper.</div><ol class="sm">${rows.join('')}</ol>`;
  };
  $('#clozeReset').onclick = route;
};

let wTask = 0, wTimer = null, wLeft = 0;
VIEWS['dele-writing'] = () => {
  const t = R.dele.writing[wTask];
  return `<h1>Writing: Expresión e interacción escritas</h1>
  <div class="pill" role="group" aria-label="Task">${R.dele.writing.map((w, i) => `<button data-wt="${i}" aria-pressed="${i === wTask}">${esc(w.title)}</button>`).join('')}</div>
  <div class="two" style="margin-top:16px">
    <div>
      <div class="card"><h3>${esc(t.title)}</h3><p>${esc(t.prompt)}</p>
      ${t.data ? `<div>${t.data.map(d => `<div class="hbar" style="grid-template-columns:minmax(0,13em) minmax(0,1fr) 3em"><span class="sm">${esc(d[0])}</span><span class="t"><i style="width:${d[1]}%"></i></span><b>${d[1]}%</b></div>`).join('')}<p class="sm mut">${esc(t.dataNote)}</p></div>` : ''}
      <p class="sm"><b>Length:</b> ${t.words[0]}–${t.words[1]} words · <b>Suggested time:</b> ${t.min} min</p></div>
      <div class="card" style="margin-top:14px"><h3>How it's marked</h3>${R.dele.rubric.map(r => `<label class="row" style="align-items:start;gap:8px;margin:8px 0"><input type="checkbox" style="width:20px;height:20px;margin-top:3px"><span><b>${esc(r[0])}</b><br><span class="sm mut">${esc(r[1])}</span></span></label>`).join('')}
      <p class="sm mut">Use the boxes as a self-check before asking for feedback. Each criterion is scored 0–3 by examiners, alongside a holistic grade.</p></div>
      ${t.model ? `<details class="card" style="margin-top:14px"><summary>Model answer</summary><p style="white-space:pre-wrap">${esc(t.model)}</p></details>` : ''}
    </div>
    <div>
      <div class="row" style="justify-content:space-between"><span class="timer" id="wtime">${t.min}:00</span><button id="wstart">Start timer</button></div>
      <textarea id="wtext-${t.id}" lang="es" spellcheck="false" placeholder="Escribe aquí tu texto…">${esc(S.drafts[t.id] || '')}</textarea>
      <div class="row" style="justify-content:space-between"><span class="counter" id="wcount"></span><span class="sm mut">Draft saves as you type</span></div>
      <div class="row" style="margin-top:10px"><button class="pri" id="wfb">Get feedback in Claude ↗</button></div>
      <div id="wres" aria-live="polite" style="margin-top:12px"></div>
    </div></div>`;
};
function wc() { const t = R.dele.writing[wTask], v = $('#wtext-' + t.id).value.trim(); const n = v ? v.split(/\s+/).length : 0; const el = $('#wcount'); el.textContent = n + ' words'; el.className = 'counter ' + (n >= t.words[0] && n <= t.words[1] + 20 ? 'ok' : n > t.words[1] + 20 ? 'no' : ''); return n; }
AFTER['dele-writing'] = () => {
  const t = R.dele.writing[wTask], ta = $('#wtext-' + t.id);
  wc(); let dt;
  ta.oninput = () => { wc(); clearTimeout(dt); dt = setTimeout(() => { S.drafts[t.id] = ta.value; save(); }, 800); };
  $$('[data-wt]').forEach(b => b.onclick = () => { S.drafts[t.id] = ta.value; save(); wTask = +b.dataset.wt; clearInterval(wTimer); wTimer = null; route(); });
  $('#wstart').onclick = () => {
    if (wTimer) { clearInterval(wTimer); wTimer = null; $('#wstart').textContent = 'Start timer'; return; }
    wLeft = wLeft > 0 ? wLeft : t.min * 60; $('#wstart').textContent = 'Pause';
    wTimer = setInterval(() => { wLeft--; const el = $('#wtime'); if (!el) { clearInterval(wTimer); wTimer = null; return; } el.textContent = Math.floor(wLeft/60) + ':' + String(wLeft%60).padStart(2,'0'); if (wLeft <= 0) { clearInterval(wTimer); wTimer = null; toast('Time! In the exam you would stop writing now.'); } }, 1000);
  };
  $('#wfb').onclick = async () => {
    const text = ta.value.trim(), n = wc(); const out = $('#wres');
    if (n < 30) { out.innerHTML = '<p class="fb no">Write at least a few sentences first.</p>'; return; }
    askClaude(`You are a DELE B2 writing examiner (Instituto Cervantes criteria). The candidate is an English speaker currently at beginner-to-intermediate level learning Castilian Spanish. Assess this response.
TASK: ${t.prompt}${t.data ? '\nSurvey data: ' + t.data.map(d => d[0] + ' ' + d[1] + '%').join('; ') : ''}
Required length: ${t.words[0]}-${t.words[1]} words. Candidate wrote ${n} words.
CANDIDATE TEXT:
"""${text}"""
Give: a score 0-3 for each criterion (Adecuación a la tarea, Coherencia, Corrección, Alcance); an estimated band (below B1, B1, B2 borderline, B2, above B2); a 2-3 sentence summary in English; up to 8 corrections, most important first, each as original → corrected with a short English reason; strengths; and 2-3 concrete next steps.`);
    out.innerHTML = '<p class="fb ok">Claude opened in a new tab with your text and the DELE rubric (also copied, in case you need to paste it). Feedback from AI is a practice estimate, not an official grade.</p>';
  };
};

let lPass = 0;
VIEWS['dele-listening'] = () => { lPass = 0; const L = R.dele.listening; return `<h1>Listening: two-pass practice</h1>
  <p class="mut">Like the exam: read the questions first, hear the recording once, answer, hear it a second time, then check. The transcript unlocks after checking.</p>
  <section class="card"><h2>${esc(L.title)}</h2><p class="sm mut">${esc(L.note)}</p>
  <div class="row" style="margin:12px 0"><button class="pri" id="lp1">▶ Pass 1</button><button id="lp2" disabled>▶ Pass 2</button><button data-stop>■ Stop</button>
  <label class="row sm" style="gap:6px"><input type="checkbox" id="lslow" style="width:20px;height:20px"> Practice at slow speed (not exam conditions)</label></div>
  ${quiz('lq', L.qs)}<details id="ltr" hidden style="margin-top:12px"><summary>Transcript</summary><p>${esc(L.text)}</p></details></section>`; };
AFTER['dele-listening'] = () => {
  const L = R.dele.listening;
  const run = async n => { $('#lp1').disabled = $('#lp2').disabled = true; await say(L.text, {slow: $('#lslow').checked}); lPass = Math.max(lPass, n); $('#lp1').disabled = false; $('#lp2').disabled = lPass < 1; };
  $('#lp1').onclick = () => run(1); $('#lp2').onclick = () => run(2);
  $('[data-quiz="lq"]').onclick = () => { checkQuiz('lq', L.qs); $('#ltr').hidden = false; };
};

let prep = null;
VIEWS['dele-speaking'] = () => `<h1>Speaking prep</h1>
  <p class="mut">The real exam gives you 20 minutes to prepare Tareas 1 and 2 with notes, then about 20 minutes with the examiner. Record your answers locally and compare them with the useful phrases.</p>
  <div class="card row" style="justify-content:space-between"><span><b>Preparation time</b><br><span class="sm mut">Notes only, no full sentences.</span></span><span class="timer" id="ptime">20:00</span><button id="pstart" class="pri">Start 20-minute prep</button></div>
  ${R.dele.speaking.map((t, i) => `<section class="card" style="margin-top:16px"><div class="row"><h2 style="margin:0">${esc(t.h)}</h2><span class="tag">${esc(t.time)}</span></div>
    <p>${esc(t.prompt)}</p><ul>${t.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <div class="row"><button data-exq="${i}">Practise follow-up questions in Claude ↗</button></div><div id="exq${i}" aria-live="polite"></div>
    <div class="mut sm" style="margin-top:12px">Record your answer (local only)</div>
    <div class="row"><button data-rec="ds${i}" class="pri">● Record</button><label class="row" style="gap:6px"><span class="sm">or load a voice memo</span><input type="file" accept="audio/*" data-file="ds${i}" style="max-width:220px;font-size:14px"></label></div><div id="out-ds${i}"></div>
  </section>`).join('')}
  <section class="card" style="margin-top:16px"><h2>Phrases examiners like to hear</h2>${R.dele.phrases.map(p => `<div class="line" style="grid-template-columns:8em minmax(0,1fr)"><b>${esc(p[0])}</b><span>${esc(p[1])}</span></div>`).join('')}</section>`;
AFTER['dele-speaking'] = () => {
  $('#pstart').onclick = () => {
    if (prep) { clearInterval(prep); prep = null; $('#pstart').textContent = 'Start 20-minute prep'; $('#ptime').textContent = '20:00'; return; }
    let left = 1200; $('#pstart').textContent = 'Reset';
    prep = setInterval(() => { left--; const el = $('#ptime'); if (!el) { clearInterval(prep); prep = null; return; } el.textContent = Math.floor(left/60) + ':' + String(left%60).padStart(2,'0'); if (left <= 0) { clearInterval(prep); prep = null; toast('Preparation time is over.'); } }, 1000);
  };
  $$('[data-exq]').forEach(b => b.onclick = async () => {
    const t = R.dele.speaking[+b.dataset.exq], out = $('#exq' + b.dataset.exq);
    askClaude(`You are a DELE B2 oral examiner in Spain. For this task, write 4 follow-up questions an examiner would ask, in Castilian Spanish (usted), each with an English gloss. Then let me answer them one at a time and correct my Spanish. Task: ${t.h}. ${t.prompt}.`);
    out.innerHTML = '<p class="fb ok">Opened in Claude in a new tab.</p>';
  });
};

/* ================= Global click handling ================= */
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.say) say(t.dataset.say, {slow: !!t.dataset.slow});
  else if (t.hasAttribute('data-stop')) stopAudio();
  else if (t.dataset.done) { S.done[t.dataset.done] = !S.done[t.dataset.done]; save(); route(); }
  else if (t.dataset.rec) toggleRec(t.dataset.rec, t);
  else if (t.dataset.ab) { (async () => { await say(t.dataset.text); const a = $('#au-' + t.dataset.ab); if (a) { a.currentTime = 0; a.play().catch(() => {}); } else toast('Record or load your take first.'); })(); }
  else if (t.dataset.self) { S.done[t.dataset.self] = +t.dataset.v; save(); $$(`[data-self="${t.dataset.self}"]`).forEach(b => b.classList.toggle('pri', b === t)); }
});
document.addEventListener('change', e => { const f = e.target.closest('[data-file]'); if (f && f.files[0]) setRec(f.dataset.file, f.files[0]); });
$('#slowAll').checked = !!S.settings.slow;
$('#slowAll').onchange = e => { S.settings.slow = e.target.checked; save(); };

/* ================= Tutor chat ================= */
const chats = {};
const LESSON_SUMMARY = 'Lesson 1 "Saludos y presentaciones": greetings by time of day, ¿qué tal?/¿cómo estás?/¿cómo está usted?, me llamo / soy / ser de / vivir en, encantado/a, farewells, subject pronouns incl. vosotros, ser vs estar intro, gender and plural rules, question words, verbs ser, estar, tener, llamarse, hablar, vivir, B2 chunks "Espero que estés bien" and "¡Que te vaya bien!", Castilian pronunciation (distinción θ, jota, tap/trill r, soft b/d/g).';
function tLog() {
  const log = $('#tlog'), m = chats[cur] || [];
  log.innerHTML = '';
  if (!m.length) { const d = document.createElement('div'); d.className = 'msg a'; d.textContent = `Ask anything about "${TITLES[cur]}": a word, a grammar point, how to say something, or what the DELE expects. Your question opens in Claude (claude.ai) in a new tab, with this lesson's context added so the answer uses Spanish from Spain.`; log.append(d); }
  m.forEach(x => { const d = document.createElement('div'); d.className = 'msg ' + (x.role === 'user' ? 'u' : 'a'); d.textContent = x.content; log.append(d); });
  log.scrollTop = log.scrollHeight;
}
$('#tutorBtn').onclick = () => { const o = $('#tutor').classList.toggle('open'); $('#tutorBtn').setAttribute('aria-expanded', o); if (o) { tLog(); $('#tin').focus(); } };
$('#tclose').onclick = () => { $('#tutor').classList.remove('open'); $('#tutorBtn').setAttribute('aria-expanded', false); $('#tutorBtn').focus(); };
$('#tform').onsubmit = e => {
  e.preventDefault(); const q = $('#tin').value.trim(); if (!q) return;
  const m = (chats[cur] ||= []); m.push({role: 'user', content: q}); $('#tin').value = '';
  askClaude(`You are a warm, precise Spanish tutor for the RutaB2 course. Learner: English speaker, complete beginner (A0-A1) aiming at the DELE B2 exam in 12-18 months. Always use Castilian Spanish from Spain (vosotros, distinción, Spain vocabulary). Current topic: "${TITLES[cur]}". ${LESSON_SUMMARY} Answer in English with short Spanish examples plus translations. Keep it under 170 words unless asked for more. When relevant, mention how it matters for DELE B2.\n\nMy question: ${q}`);
  m.push({role: 'assistant', content: 'Opened your question in Claude in a new tab, with the lesson context filled in.'}); tLog();
};

route();
}
