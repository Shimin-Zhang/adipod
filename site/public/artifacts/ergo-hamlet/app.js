'use strict';
/* Hamlet — Act III, Scene I. Full soliloquy, public domain. */
const LINES = [
  ['To be, or not to be, that is the question:', 'brood'],
  ["Whether 'tis nobler in the mind to suffer", 'sorrow'],
  ['The slings and arrows of outrageous fortune,', 'sorrow'],
  ['Or to take arms against a sea of troubles', 'defiance'],
  ['And by opposing end them. To die—to sleep,', 'defiance', .92],
  ['No more; and by a sleep to say we end', 'weary'],
  ['The heart-ache and the thousand natural shocks', 'pain'],
  ["That flesh is heir to: 'tis a consummation", 'pain'],
  ["Devoutly to be wish'd. To die, to sleep;", 'longing'],
  ["To sleep, perchance to dream—ay, there's the rub:", 'alarm'],
  ['For in that sleep of death what dreams may come,', 'dread'],
  ['When we have shuffled off this mortal coil,', 'dread'],
  ["Must give us pause—there's the respect", 'bitter'],
  ['That makes calamity of so long life.', 'bitter'],
  ['For who would bear the whips and scorns of time,', 'anger'],
  ["Th' oppressor's wrong, the proud man's contumely,", 'anger'],
  ['The pangs of despised love, the law’s delay,', 'pain'],
  ['The insolence of office, and the spurns', 'anger'],
  ["That patient merit of th' unworthy takes,", 'anger'],
  ['When he himself might his quietus make', 'grim'],
  ['With a bare bodkin? Who would fardels bear,', 'grim'],
  ['To grunt and sweat under a weary life,', 'weary'],
  ['But that the dread of something after death,', 'dread'],
  ["The undiscover'd country, from whose bourn", 'dread'],
  ['No traveller returns, puzzles the will,', 'doubt'],
  ['And makes us rather bear those ills we have', 'doubt'],
  ['Than fly to others that we know not of?', 'doubt'],
  ['Thus conscience does make cowards of us all,', 'self'],
  ['And thus the native hue of resolution', 'pale'],
  ["Is sicklied o'er with the pale cast of thought,", 'pale'],
  ['And enterprises of great pith and moment', 'pale'],
  ['With this regard their currents turn awry', 'fading'],
  ['And lose the name of action. Soft you now,', 'fading'],
  ['The fair Ophelia! Nymph, in thy orisons', 'tender'],
  ["Be all my sins remember'd.", 'tender', .82]
].map(([text, emotion, rate]) => ({ text, emotion, rate: rate || 1 }));

const BASE = { raise:.35, anger:0, open:.85, gx:0, gy:-.15, tilt:-3, hx:0, hy:0, rest:'frown', hand:0, tear:0, tremor:0, zoom:1, mood:'#33507a', light:'#d7e4ff', energy:.7, pitch:.82, dir:'Alone with the question.' };
const EMOTIONS = {
  brood:  {dir:'The court is gone. He is alone with the question.', mood:'#33507a'},
  sorrow: {raise:.85, anger:-.5, open:.68, gy:.35, tilt:6, hand:.25, tear:.55, zoom:1.02, mood:'#2c4570', dir:'The weight of it settles on him.'},
  defiance:{raise:.15, anger:.85, open:.82, gy:-.2, tilt:-2, hy:-8, zoom:1.04, mood:'#7a3b2e', light:'#ffd9c4', energy:1.15, pitch:.9, dir:'A flash of the prince he was.'},
  weary:  {raise:.5, anger:-.2, open:.42, gy:.45, tilt:8, hy:10, hand:.35, zoom:1.01, mood:'#26344c', dir:'The body remembers its grief.', pitch:.74},
  pain:   {raise:.95, anger:-.35, open:.6, gy:.25, tilt:5, hand:.65, tear:.8, zoom:1.05, mood:'#4a3550', dir:'Old wounds, newly opened.', pitch:.76},
  longing:{raise:.7, open:.8, gy:-.55, tilt:-4, hy:-4, rest:'soft', zoom:1.03, mood:'#4a5a8a', light:'#e6e2ff', dir:'Almost a prayer.', pitch:.8},
  alarm:  {raise:1, open:1.08, gy:-.35, tilt:-5, hy:-12, zoom:1.07, mood:'#5b4a7a', light:'#e8dcff', energy:1.25, pitch:.95, dir:'A thought turns — and shows its teeth.'},
  dread:  {raise:.85, open:1.12, gx:.45, gy:-.25, tilt:-2, hand:.85, tremor:1, zoom:1.08, mood:'#1d3a35', light:'#bfe0d4', energy:.85, pitch:.72, dir:'He looks where no living eye can follow.'},
  bitter: {raise:.3, anger:.35, open:.55, gx:-.25, gy:.1, tilt:4, rest:'grim', zoom:1.04, mood:'#5a3a4a', dir:'A laugh without any mirth.'},
  anger:  {raise:.1, anger:1, open:.78, gy:-.1, tilt:0, hy:-6, hand:.2, zoom:1.07, mood:'#8a3226', light:'#ffd2b8', energy:1.35, pitch:.92, dir:'The court, the world — arraigned.'},
  grim:   {raise:.25, anger:.3, open:.62, gy:.3, tilt:3, hand:.75, rest:'grim', zoom:1.05, mood:'#3c3340', dir:'The easy exit, coolly examined.', pitch:.72},
  doubt:  {raise:.7, anger:.15, open:.8, gx:-.35, gy:.2, tilt:5, hand:.55, zoom:1.04, mood:'#33465a', dir:'The will, divided against itself.'},
  self:   {raise:.9, anger:-.55, open:.16, gy:.6, tilt:10, hy:20, hand:.4, tear:.4, zoom:1.03, mood:'#202839', dir:'The accusation turns inward.', pitch:.7},
  pale:   {raise:.45, anger:.1, open:.52, gy:.35, tilt:4, hand:.15, zoom:1.02, mood:'#67707e', light:'#e8ecf4', energy:.55, pitch:.74, dir:'Resolution drains away into thought.'},
  fading: {raise:.3, open:.6, gx:-.4, gy:.3, tilt:6, zoom:1.0, mood:'#2c3547', energy:.5, pitch:.72, dir:'The moment passes, unacted.'},
  tender: {raise:.55, anger:-.3, open:.9, gx:.55, gy:-.1, tilt:-5, hy:-4, rest:'soft', hand:0, zoom:.98, mood:'#a56a3e', light:'#ffd9a8', energy:.8, pitch:.86, dir:'Ophelia. The voice softens.'}
};
const targetFor = n => Object.assign({}, BASE, EMOTIONS[n]);

/* ---------- dom ---------- */
const $ = id => document.getElementById(id);
const svg = $('scene'), captionEl = $('caption'), dirEl = $('direction'), transcriptEl = $('transcript');
const playBtn = $('playBtn'), bigPlay = $('bigPlay'), counterEl = $('counter'), barEl = $('progressBar');
const S = Object.assign(targetFor('brood'), { moodRGB:[51,80,122], lightRGB:[215,228,255] });
const T = Object.assign(targetFor('brood'));
let visemeNow = '', lastVisemeAt = 0, nextVisemeAt = 0;
let blinkStart = -1, nextBlink = 1600, saccT = 0, saccX = 0, saccY = 0, nextSacc = 2000;
let tearY = 0, startedAt = performance.now();

transcriptEl.innerHTML = LINES.map((l, i) => `<p class="tline" data-i="${i}"><b>${i + 1}.</b> ${l.text}</p>`).join('');
const tEls = [...transcriptEl.children];
tEls.forEach(el => el.addEventListener('click', () => seek(+el.dataset.i)));

function hexRGB(h){ const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
const lerp = (a, b, k) => a + (b - a) * k;
const lerpRGB = (a, b, k) => a.map((v, i) => Math.round(lerp(v, b[i], k)));
const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;

function setEmotion(name, instant){
  Object.assign(T, targetFor(name));
  $('moodChip').textContent = name === 'self' ? 'self-reproach' : name;
  if (instant) { Object.assign(S, T); S.moodRGB = hexRGB(T.mood); S.lightRGB = hexRGB(T.light); }
}
function setViseme(v){
  if (v === visemeNow) return;
  visemeNow = v;
  document.querySelectorAll('.viseme').forEach(g => g.setAttribute('opacity', g.id === 'v-' + v ? 1 : 0));
}
const VISEMES = ['mbp','ee','aa','oh','oo','fv','ee','mbp'];
function pickViseme(){
  let pool = T.energy > 1.1 ? ['aa','aa','ee','oh','fv','mbp','oo'] : ['ee','aa','mbp','oo','oh','fv','ee'];
  return pool[(Math.random() * pool.length) | 0];
}

/* ---------- transport & speech ---------- */
const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
let idx = 0, playing = false, paused = false, speaking = false, finished = false;
let session = 0, timer = 0, wordTimer = 0, baseRate = .88, voiceOn = true, voice = null, wordStarts = [];

if (!synth) $('note').textContent = 'Speech synthesis is unavailable in this browser — the performance will run silently, timed to the verse.';

function loadVoices(){
  if (!synth) return;
  const vs = synth.getVoices().filter(v => /^en/i.test(v.lang));
  const all = vs.length ? vs : synth.getVoices();
  const sel = $('voiceSelect');
  sel.innerHTML = '<option value="">Auto (deepest available)</option>' +
    all.map(v => `<option value="${v.name}">${v.name} · ${v.lang}</option>`).join('');
  pickAuto(all);
  sel.onchange = () => { voice = all.find(v => v.name === sel.value) || null; };
}
function pickAuto(vs){
  const prefs = [/uk english male/i, /daniel/i, /arthur/i, /george/i, /ryan/i, /male/i, /en-GB/i];
  for (const p of prefs) { const f = vs.find(v => p.test(v.name) || p.test(v.lang)); if (f) { voice = f; return; } }
  voice = vs[0] || null;
}
if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', loadVoices); }

function words(text){ return text.split(/\s+/); }
function setLineUI(i){
  const l = LINES[i], ws = words(l.text);
  wordStarts = []; let pos = 0;
  ws.forEach(w => { wordStarts.push(pos); pos += w.length + 1; });
  captionEl.innerHTML = ws.map((w, k) => `<span class="w" data-w="${k}">${w}</span>`).join(' ');
  dirEl.textContent = T.dir;
  tEls.forEach((el, k) => el.className = 'tline' + (k === i ? ' active' : k < i ? ' past' : ''));
  if (tEls[i]) tEls[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  counterEl.textContent = `${i + 1} / ${LINES.length}`;
  barEl.style.width = (i / (LINES.length - 1) * 100) + '%';
  captionEl.style.opacity = 0; requestAnimationFrame(() => captionEl.style.opacity = 1);
}
function markWord(k){
  captionEl.querySelectorAll('.w').forEach((el, j) => {
    el.classList.toggle('on', j === k); el.classList.toggle('said', j < k);
  });
}
function clearTimers(){ clearTimeout(timer); clearInterval(wordTimer); }

function runLine(){
  clearTimers(); speaking = false;
  const token = ++session;
  const l = LINES[idx];
  setEmotion(l.emotion); setLineUI(idx);
  const rate = Math.min(1.4, baseRate * l.rate);
  if (voiceOn && synth) {
    const u = new SpeechSynthesisUtterance(l.text);
    if (voice) u.voice = voice;
    u.rate = rate; u.pitch = T.pitch; u.volume = 1;
    u.onstart = () => { if (token === session) speaking = true; };
    u.onboundary = e => {
      if (token !== session || e.charIndex == null) return;
      let k = wordStarts.findIndex((s, j) => e.charIndex >= s && e.charIndex < s + words(l.text)[j].length + 1);
      if (k < 0) k = 0;
      markWord(k); setViseme(pickViseme()); nextVisemeAt = performance.now() + 60;
    };
    u.onend = () => { if (token === session) { speaking = false; timer = setTimeout(next, 300 + (l.rate < 1 ? 260 : 0)); } };
    u.onerror = () => { if (token === session) { speaking = false; timedLine(token, l, rate); } };
    synth.cancel(); synth.speak(u);
  } else timedLine(token, l, rate);
}
function timedLine(token, l, rate){
  const ws = words(l.text), dur = (ws.length * 400 + 700) / rate;
  speaking = true; let k = 0; markWord(0);
  wordTimer = setInterval(() => { if (token !== session) return; k = Math.min(k + 1, ws.length - 1); markWord(k); }, dur / ws.length);
  timer = setTimeout(() => { if (token === session) { speaking = false; next(); } }, dur + 350);
}
function next(){
  if (idx >= LINES.length - 1) return finish();
  idx++; if (playing && !paused) runLine(); else setEmotion(LINES[idx].emotion), setLineUI(idx);
}
function finish(){
  playing = false; speaking = false; finished = true; session++;
  if (synth) synth.cancel();
  bigPlay.querySelector('.icon').textContent = '↺';
  bigPlay.querySelector('.label').textContent = 'Again';
  bigPlay.classList.remove('hidden'); playBtn.textContent = '▶ Play';
}
function start(){
  if (finished) { idx = 0; finished = false; }
  ensureAudio(); playing = true; paused = false;
  bigPlay.classList.add('hidden'); playBtn.textContent = '❚❚ Pause';
  runLine();
}
function togglePlay(){
  if (!playing || finished) return start();
  if (paused) { paused = false; playBtn.textContent = '❚❚ Pause'; runLine(); }
  else {
    paused = true; session++; clearTimers(); speaking = false;
    if (synth) synth.cancel();
    playBtn.textContent = '▶ Resume';
  }
}
function restart(){
  session++; clearTimers(); if (synth) synth.cancel();
  idx = 0; finished = false; paused = false; setViseme('frown'); start();
}
function seek(i){
  idx = Math.max(0, Math.min(LINES.length - 1, i));
  session++; clearTimers(); if (synth) synth.cancel(); speaking = false; finished = false;
  if (playing && !paused) runLine();
  else { setEmotion(LINES[idx].emotion); setLineUI(idx); }
}
playBtn.addEventListener('click', togglePlay);
bigPlay.addEventListener('click', togglePlay);
$('restartBtn').addEventListener('click', restart);
$('rate').addEventListener('input', e => baseRate = +e.target.value);
$('progress').addEventListener('click', e => {
  const r = e.currentTarget.getBoundingClientRect();
  seek(Math.round((e.clientX - r.left) / r.width * (LINES.length - 1)));
});
$('voiceToggle').addEventListener('click', e => {
  voiceOn = !voiceOn;
  e.currentTarget.classList.toggle('on', voiceOn);
  e.currentTarget.setAttribute('aria-pressed', voiceOn);
  if (playing && !paused) { session++; clearTimers(); if (synth) synth.cancel(); runLine(); }
});
document.addEventListener('keydown', e => {
  if (e.code === 'Space' && !/INPUT|SELECT|BUTTON/.test(e.target.tagName)) { e.preventDefault(); togglePlay(); }
  if (e.key === 'r' || e.key === 'R') restart();
});
window.addEventListener('beforeunload', () => synth && synth.cancel());

/* ---------- ambient wind (WebAudio, no assets) ---------- */
let ac = null, ambGain = null, ambOn = true;
function ensureAudio(){
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const len = 2 * ac.sampleRate, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { last = (last + (Math.random() * 2 - 1) * .06) / 1.02; d[i] = last * 2.4; }
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
    ambGain = ac.createGain(); ambGain.gain.value = ambOn ? .075 : 0;
    const lfo = ac.createOscillator(), lfoG = ac.createGain();
    lfo.frequency.value = .09; lfoG.gain.value = .03;
    lfo.connect(lfoG); lfoG.connect(ambGain.gain);
    src.connect(lp); lp.connect(ambGain); ambGain.connect(ac.destination);
    src.start(); lfo.start();
  } catch (e) { ac = null; }
}
$('ambToggle').addEventListener('click', e => {
  ambOn = !ambOn; ensureAudio();
  if (ambGain && ac) ambGain.gain.setTargetAtTime(ambOn ? .075 : 0, ac.currentTime, .4);
  e.currentTarget.classList.toggle('on', ambOn);
  e.currentTarget.setAttribute('aria-pressed', ambOn);
});

/* ---------- facial animation rig ---------- */
const el = {};
['head','body','hand','strand','tear','wetL','worry1','worry2','eyeLInner','eyeRInner','lidLTop','lidRTop','lidLLow','lidRLow','irisL','irisR','browL','browR','camera','grade','flStop1','ophelia'].forEach(id => el[id] = $(id));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function frame(now){
  const dt = Math.min(60, now - startedAt); startedAt = now;
  const k = 1 - Math.exp(-dt / 260), t = now / 1000;
  for (const key of ['raise','anger','open','gx','gy','tilt','hx','hy','hand','tear','tremor','zoom','energy']) S[key] = lerp(S[key], T[key], k);
  S.moodRGB = lerpRGB(S.moodRGB, hexRGB(T.mood), k);
  S.lightRGB = lerpRGB(S.lightRGB, hexRGB(T.light), k);
  el.grade.setAttribute('fill', rgb(S.moodRGB));
  el.flStop1.setAttribute('stop-color', rgb(S.lightRGB));

  // blink
  let blink = 1;
  if (now > nextBlink && T.open > .3) { blinkStart = now; nextBlink = now + 2200 + Math.random() * 3800; if (Math.random() < .25) nextBlink = now + 380; }
  if (blinkStart > 0) {
    const p = (now - blinkStart) / 180;
    if (p >= 1) blinkStart = -1; else blink = p < .45 ? 1 - p / .45 : (p - .45) / .55;
  }
  // saccades
  if (now > nextSacc) { saccX = (Math.random() - .5) * .5; saccY = (Math.random() - .5) * .35; nextSacc = now + 900 + Math.random() * 2200; saccT = now; }
  if (now - saccT > 240) { saccX *= .82; saccY *= .82; }

  const tremor = reduced ? 0 : S.tremor;
  const breathe = reduced ? 0 : Math.sin(t * 1.35);
  const sway = reduced ? 0 : Math.sin(t * .43) * .5 + Math.sin(t * .21) * .4;
  const open = Math.max(0, Math.min(1.12, S.open * blink));
  const squash = `translate(0 ${402 * (1 - open)}) scale(1 ${open})`;
  const squashR = `translate(0 ${402 * (1 - open)}) scale(1 ${open})`;
  el.eyeLInner.setAttribute('transform', squash); el.eyeRInner.setAttribute('transform', squashR);
  ['lidLTop','lidRTop','lidLLow','lidRLow'].forEach(id => el[id].setAttribute('transform', `translate(0 ${402 * (1 - open)}) scale(1 ${open})`));
  const gx = (S.gx + saccX) * 8, gy = (S.gy + saccY) * 6;
  el.irisL.setAttribute('transform', `translate(${gx} ${gy})`);
  el.irisR.setAttribute('transform', `translate(${gx} ${gy})`);
  el.browL.setAttribute('transform', `translate(0 ${-12 * S.raise}) rotate(${S.anger * 11 - (S.anger < 0 ? S.anger * 9 : 0)} 376 350)`);
  el.browR.setAttribute('transform', `translate(0 ${-12 * S.raise}) rotate(${-S.anger * 11 + (S.anger < 0 ? S.anger * 9 : 0)} 524 350)`);
  el.worry1.setAttribute('opacity', Math.max(0, S.raise - .45) * 1.2);
  el.worry2.setAttribute('opacity', Math.max(0, S.raise - .6) * .9);

  const hx = S.hx + (Math.random() - .5) * 2.2 * tremor, hy = S.hy + breathe * 2;
  el.head.setAttribute('transform', `translate(${hx} ${hy}) rotate(${S.tilt + sway} 450 700)`);
  el.body.setAttribute('transform', `translate(0 ${breathe * 3})`);
  el.hand.setAttribute('opacity', Math.min(1, S.hand * 1.4));
  el.hand.setAttribute('transform', `translate(${(Math.random() - .5) * 3 * tremor} ${(1 - S.hand) * 90}) rotate(${(1 - S.hand) * 9} 600 880)`);
  el.strand.setAttribute('transform', `rotate(${reduced ? 0 : Math.sin(t * .8) * 2} 532 268)`);

  el.tear.setAttribute('opacity', S.tear * .85);
  el.wetL.setAttribute('opacity', S.tear * .7);
  tearY = S.tear > .6 ? (tearY + dt * .02) % 70 : 0;
  el.tear.setAttribute('transform', `translate(0 ${tearY})`);
  el.ophelia.setAttribute('opacity', T === undefined ? 0 : lerp(+el.ophelia.getAttribute('opacity') || 0, T.dir.startsWith('Ophelia') ? .95 : 0, k));

  // mouth
  if (speaking && !paused) {
    if (now > nextVisemeAt) { setViseme(pickViseme()); nextVisemeAt = now + (70 + Math.random() * 110) / (T.energy || 1); }
  } else setViseme(T.rest);

  const z = reduced ? 1 : S.zoom * (1 + Math.sin(t * .1) * .002);
  el.camera.setAttribute('transform', `translate(450 500) scale(${z}) translate(-450 -500)`);
  requestAnimationFrame(frame);
}
setEmotion('brood', true); setViseme('frown'); setLineUI(0);
requestAnimationFrame(frame);
