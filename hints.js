/* hints.js: What’s this? 3 Hints (Grade 3 Unit 8).
   The left panel is a ? until it is tapped. On the right, three hints are tapped open one at a time (category first),
   and the red box "It’s a ___" also reveals the answer. Space or the right arrow steps through hint, hint, hint, answer, next. */
import { initViewport, initFullscreen, hydrateIcons } from './assets/js/shared.js';
import { initCore, sfx } from './assets/core/core.js';
import { icon } from './assets/js/icons.js';
import { article, drawHints, allHints, hintCardHTML, picHTML, preloadImages } from './assets/js/words.js';
import { newPool, poolHTML, bindPool, poolWords } from './assets/js/pool.js';
import { makeDeck } from './assets/js/deck.js';

const picked = newPool();       // which words can come up
const S = { deck: null, word: null, hints: [], shown: new Set(), revealed: false, step: 0, ja: false };

const $ = id => document.getElementById(id);
const show = name => ['settings', 'play'].forEach(s => { $(`${s}Screen`).hidden = s !== name; });

/* ---- Settings: just the words (Animals, Fruits, Vegetables); the order is always shuffled ---- */
const syncStart = () => { $('startBtn').disabled = picked.size === 0; };
function renderSettings() {
  $('settingsBody').innerHTML = poolHTML(picked);
  const opt = $('optionsRow');
  if (opt) opt.innerHTML = `<div class="settings-label">Japanese hints</div><div class="toggle-group">` +
    [[true, 'On'], [false, 'Off']].map(([v, t]) => `<button type="button" class="toggle-pill${S.ja === v ? ' active' : ''}" data-ja="${v}">${t}</button>`).join('') + `</div>`;
  syncStart();
}
if ($('optionsRow')) $('optionsRow').addEventListener('click', e => {
  const b = e.target.closest('[data-ja]');
  if (b) { S.ja = b.dataset.ja === 'true'; renderSettings(); }
});
bindPool($('settingsBody'), picked, syncStart);

/* ---- The answer line: It’s a ___.  (the box is the button that reveals the answer) ---- */
function answerHTML(w) {
  return `<div class="answer" id="answer"><span id="art">It’s a/an</span><span class="end"><button class="slot q" id="slot" type="button" aria-label="Show the answer"><span class="sq">?</span><span class="sw">${w.name}</span></button><span class="dot">.</span></span></div>`;
}
/* "a" or "an" would give away a vowel word, so the line reads "It’s a/an" until the answer is revealed. */
function showArticle() { $('art').textContent = `It’s ${article(S.word)}`.trim(); fitAnswer(); }   // plural words (grapes) have no article
/* If a long word would push "It’s a ___." onto two lines, shrink BOTH the question and the answer line by the same amount, so they always match. */
function fitAnswer() {
  const sp = $('speech'), a = $('answer'), slot = $('slot');
  if (!sp || !a || !slot) return;
  let f = 1;
  sp.style.setProperty('--fit', f);
  while (f > 0.5 && a.offsetHeight > slot.offsetHeight + 4) { f = Math.round((f - 0.05) * 100) / 100; sp.style.setProperty('--fit', f); }
}
window.addEventListener('resize', () => { if (!$('playScreen').hidden) fitAnswer(); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!$('playScreen').hidden) fitAnswer(); });

/* ---- Round flow ------------------------------------------------------- */
function startGame() {
  S.deck = makeDeck(poolWords(picked), true);
  sfx.play('launch');
  show('play');
  renderCard();
}
function next() { sfx.play('nextCard'); S.deck.next(); renderCard(); }
function prev() { if (S.deck.prev()) { sfx.play('nextCard'); renderCard(); } }
function backToSettings() { show('settings'); renderSettings(); }

function renderCard() {
  const w = S.deck.word;
  Object.assign(S, { word: w, hints: drawHints(w), shown: new Set(), revealed: false });
  $('stage').classList.add('tappable');
  $('stage').innerHTML = '<div class="qmark">?</div>';
  $('speech').innerHTML = `<h2 class="ask">What’s this?</h2>` +
    `<div class="hints">${S.hints.map((_, k) => `<button class="hint" type="button" data-k="${k}"><span class="hint-t">Hint</span><span class="hint-n">${k + 1}</span></button>`).join('')}</div>` + answerHTML(w);
  fitAnswer();
}
function showHint(k) {
  const row = document.querySelector(`.hint[data-k="${k}"]`);
  if (!row || S.shown.has(k)) return;
  S.shown.add(k);
  row.classList.add('on');
  row.innerHTML = hintCardHTML(S.hints[k], { ja: S.ja });
  sfx.play('tilePop');
}
function reveal() {
  if (S.revealed) return;
  S.revealed = true;
  const slot = $('slot');
  slot.classList.add('on');
  slot.disabled = true;
  $('stage').classList.remove('tappable');
  $('stage').innerHTML = `<div class="pic">${picHTML(S.word)}</div>`;
  showArticle();
  sfx.play('correct');
}
function advance() {
  if (S.revealed) { next(); return; }
  const k = [0, 1, 2].find(i => !S.shown.has(i));
  if (k !== undefined) showHint(k); else reveal();
}
function zoomBy() {}
function resetZoom() {}
$('stage').addEventListener('click', () => { if ($('stage').classList.contains('tappable')) reveal(); });

/* ---- Wiring ----------------------------------------------------------- */
$('startBtn').addEventListener('click', startGame);
$('nextBtn').addEventListener('click', next);
$('gearBtn').addEventListener('click', backToSettings);
$('speech').addEventListener('click', e => {
  const t = e.target.closest('[data-k], #slot, [data-zoom]');
  if (!t) return;
  if (t.id === 'slot') reveal();
  else if (t.dataset.zoom === 'reset') resetZoom();
  else if (t.dataset.zoom) zoomBy(Number(t.dataset.zoom));
  else if (t.dataset.k !== undefined) showHint(Number(t.dataset.k));
});
// Keyboard for the projector: Space / right arrow = next step, left arrow = back
document.addEventListener('keydown', e => {
  if ($('playScreen').hidden) return;
  if (e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); advance(); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
  else if (e.key === '+' || e.key === '=') zoomBy(-1);
  else if (e.key === '-') zoomBy(1);
  else if (e.key === 'r' || e.key === 'R') resetZoom();
});

initCore({ tool: 'g3-u8-hints', version: '1.0.0' });
initViewport();
preloadImages();
['fs1', 'fs2'].forEach(id => initFullscreen($(id)));
hydrateIcons();
renderSettings();
