/* words.js: Grade 3 Unit 8 "What's this?" word list, hint pools, and picture loading. Shared by all four apps.

   To add a word: add a line to WORDS, then drop images/<id>.webp or images/<id>.png into the images folder.
   No picture yet? The emoji is shown instead. plural: true means no "a"/"an" ("It's grapes.").

   Every word has EXACTLY 6 hints: the category (animal / fruit / vegetable, always first) plus the 5 in pool.
   3 Hints shows the category and then 2 drawn from the pool; Hot Seat shows all 6.
   A word known for two colors gets ONE hint with both: 'brown and yellow', 'black and white'.
   A draw is only used if no OTHER word in the same category fits both hints, so every round has exactly one answer.
   also = things that are true of the word but not shown as hints; they are only used for that check (so list anything
   honestly true that another word might share). A hint like 'brown and yellow' counts as being true of both colors.
   Japanese meanings for Hot Seat are in HINT_JA below. */
export const CATS = [
  { id: 'animal', label: 'Animals', hint: 'animal' },
  { id: 'fruit', label: 'Fruits', hint: 'fruit' },
  { id: 'vegetable', label: 'Vegetables', hint: 'vegetable' },
];

export const WORDS = [
  { id: 'monkey', name: 'monkey', cat: 'animal', emoji: '🐒', pool: ['brown', 'banana', 'zoo', 'jump', 'small'], also: ['Africa'] },
  { id: 'rabbit', name: 'rabbit', cat: 'animal', emoji: '🐰', pool: ['white', 'small', 'jump', 'carrot', 'soft'], also: ['pet'] },
  { id: 'dog', name: 'dog', cat: 'animal', emoji: '🐶', pool: ['pet', 'brown', 'woof', 'walk', 'run'] },
  { id: 'cat', name: 'cat', cat: 'animal', emoji: '🐱', pool: ['pet', 'small', 'soft', 'milk', 'meow'] },
  { id: 'elephant', name: 'elephant', cat: 'animal', emoji: '🐘', pool: ['big', 'gray', 'zoo', 'nose', 'Africa'], also: ['water'] },
  { id: 'giraffe', name: 'giraffe', cat: 'animal', emoji: '🦒', pool: ['tall', 'neck', 'brown and yellow', 'zoo', 'Africa'], also: ['big'] },
  { id: 'lion', name: 'lion', cat: 'animal', emoji: '🦁', pool: ['yellow', 'big', 'king', 'roar', 'zoo'], also: ['Africa', 'brown'] },
  { id: 'penguin', name: 'penguin', cat: 'animal', emoji: '🐧', pool: ['black and white', 'ice', 'cold', 'swim', 'bird'], also: ['zoo', 'small'] },
  { id: 'pig', name: 'pig', cat: 'animal', emoji: '🐷', pool: ['pink', 'farm', 'nose', 'oink', 'ham'] },
  { id: 'frog', name: 'frog', cat: 'animal', emoji: '🐸', pool: ['green', 'jump', 'water', 'small', 'swim'] },
  { id: 'banana', name: 'banana', cat: 'fruit', emoji: '🍌', pool: ['yellow', 'long', 'monkey', 'sweet', 'soft'] },
  { id: 'apple', name: 'apple', cat: 'fruit', emoji: '🍎', pool: ['red', 'circle', 'sweet', 'juice', 'pie'], also: ['hard'] },
  { id: 'strawberry', name: 'strawberry', cat: 'fruit', emoji: '🍓', pool: ['red', 'small', 'sweet', 'triangle', 'cake'], also: ['soft'] },
  { id: 'orange', name: 'orange', cat: 'fruit', emoji: '🍊', pool: ['circle', 'juice', 'sweet', 'sour', 'winter'] },
  { id: 'lemon', name: 'lemon', cat: 'fruit', emoji: '🍋', pool: ['yellow', 'sour', 'juice', 'small', 'tea'] },
  { id: 'grapes', name: 'grapes', plural: true, cat: 'fruit', emoji: '🍇', pool: ['purple', 'small', 'sweet', 'circle', 'juice'], also: ['green'] },
  { id: 'watermelon', name: 'watermelon', cat: 'fruit', emoji: '🍉', pool: ['big', 'green and red', 'circle', 'summer', 'sweet'], also: ['juice', 'hard'] },
  { id: 'pineapple', name: 'pineapple', cat: 'fruit', emoji: '🍍', pool: ['yellow', 'sweet', 'sour', 'Hawaii', 'big'], also: ['hard'] },
  { id: 'carrot', name: 'carrot', cat: 'vegetable', emoji: '🥕', pool: ['orange', 'long', 'rabbit', 'hard', 'salad'], also: ['curry'] },
  { id: 'tomato', name: 'tomato', cat: 'vegetable', emoji: '🍅', pool: ['red', 'circle', 'soft', 'salad', 'ketchup'], also: ['summer'] },
  { id: 'potato', name: 'potato', cat: 'vegetable', emoji: '🥔', pool: ['brown', 'circle', 'fries', 'hard', 'curry'] },
  { id: 'onion', name: 'onion', cat: 'vegetable', emoji: '🧅', pool: ['circle', 'cry', 'curry', 'salad', 'ring'], also: ['brown', 'hard'] },
  { id: 'cucumber', name: 'cucumber', cat: 'vegetable', emoji: '🥒', pool: ['green', 'long', 'salad', 'summer', 'pickle'], also: ['hard'] },
  { id: 'cabbage', name: 'cabbage', cat: 'vegetable', emoji: '🥬', pool: ['green', 'circle', 'big', 'salad', 'okonomiyaki'] },
  { id: 'eggplant', name: 'eggplant', cat: 'vegetable', emoji: '🍆', pool: ['purple', 'long', 'summer', 'soft', 'curry'] },
];

export const LONGEST = WORDS.reduce((m, w) => (w.name.length > m.length ? w.name : m), '');   // sizes the answer box, so its width never hints at the word
export const article = w => (w.plural ? '' : /^[aeiou]/i.test(w.name) ? 'an' : 'a');   // It's an apple / It's a cat / It's grapes (no article)
export const catOf = w => CATS.find(c => c.id === w.cat);
export const shuffled = list => { const r = list.slice(); for (let i = r.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const pick = list => list[Math.floor(Math.random() * list.length)];

/* A hint is true of a word if it is in the word's pool or its "also" list. 'brown and yellow' needs both colors to be true. */
const truths = w => [...w.pool, ...(w.also || [])].flatMap(h => [h, ...h.split(' and ')]);
export const fits = (w, hint) => hint.split(' and ').every(t => truths(w).includes(t));

/* Three hints for a round: [category, hint, hint]. Hint 2 and 3 come from a pair that no other word in the category fits. */
export function drawHints(word) {
  const mates = WORDS.filter(w => w.cat === word.cat && w.id !== word.id);
  const pairs = [];
  for (let i = 0; i < word.pool.length; i += 1) {
    for (let j = i + 1; j < word.pool.length; j += 1) {
      const a = word.pool[i], b = word.pool[j];
      if (!mates.some(m => fits(m, a) && fits(m, b))) pairs.push([a, b]);
    }
  }
  const [a, b] = pairs.length ? pick(pairs) : shuffled(word.pool).slice(0, 2);
  return [catOf(word).hint, ...shuffled([a, b])];
}

/* ---- Pictures: images/<id>.webp, then images/<id>.png, then the emoji ----------------------------------------- */
const EXT = {};                                   // id -> 'webp' | 'png' | 'none', filled in by preload()
const EXTS = ['webp', 'png'];
const emojiHTML = w => `<span class="emoji">${w.emoji}</span>`;
window.__wtImgFallback = img => {
  const w = WORDS.find(x => x.id === img.dataset.id);
  const tried = (img.dataset.tried || '').split(',');
  const next = EXTS.find(e => !tried.includes(e));
  if (next) { img.dataset.tried = [...tried, next].join(','); img.src = `./images/${w.id}.${next}`; }
  else img.replaceWith(Object.assign(document.createElement('span'), { className: 'emoji', textContent: w.emoji }));
};
export function picHTML(w) {
  if (EXT[w.id] === 'none') return emojiHTML(w);
  const ext = EXT[w.id] || 'webp';
  return `<img src="./images/${w.id}.${ext}" alt="${w.name}" draggable="false" data-id="${w.id}" data-tried="${ext}" onerror="window.__wtImgFallback(this)">`;
}
/* Find out which file type each picture is, once, so nothing flickers during play. */
export function preloadImages() {
  preloadHintImages();
  WORDS.forEach(w => {
    const tryExt = i => {
      if (i >= EXTS.length) { EXT[w.id] = 'none'; return; }
      const im = new Image();
      im.onload = () => { EXT[w.id] = EXTS[i]; };
      im.onerror = () => tryExt(i + 1);
      im.src = `./images/${w.id}.${EXTS[i]}`;
    };
    tryExt(0);
  });
}

/* ---- Hints are shown as words only.
   To show a picture with each hint, set HINT_PICTURES to true and put the pictures in images/hints/<hint>.webp or .png (lowercase:
   red.png, circle.webp, zoo.png, animal.png ...). If a hint is also a word in the list (monkey, banana, carrot, rabbit) its word
   picture is used when there is no hint picture, and a hint with no picture is just the word. */
const HINT_PICTURES = false;
export const allHints = w => [catOf(w).hint, ...w.pool];            // category first, then everything in the pool (Hot Seat shows all of them)
const hintKey = h => h.toLowerCase();
const isWordId = key => WORDS.some(w => w.id === key);
const hintCandidates = key => [`./images/hints/${key}.webp`, `./images/hints/${key}.png`, ...(isWordId(key) ? [`./images/${key}.webp`, `./images/${key}.png`] : [])];
const HINT_SRC = {};                                                  // key -> url | null (none found), filled in by preloadImages()
export const hintKeys = () => [...new Set([...CATS.map(c => c.hint), ...WORDS.flatMap(w => w.pool)].map(hintKey))];
window.__wtHintFallback = img => {
  const list = hintCandidates(img.dataset.key);
  const n = Number(img.dataset.n || 0) + 1;
  if (n < list.length) { img.dataset.n = n; img.src = list[n]; return; }
  const card = img.closest('.hint-card');
  if (card) card.classList.add('no-pic');
  img.remove();
};
export function hintCardHTML(h, { ja = false } = {}) {
  const key = hintKey(h), src = HINT_PICTURES ? HINT_SRC[key] : null;
  const none = src === null;
  const first = src || hintCandidates(key)[0];
  const img = none ? '' : `<img src="${first}" alt="" draggable="false" data-key="${key}" data-n="${Math.max(0, hintCandidates(key).indexOf(first))}" onerror="window.__wtHintFallback(this)">`;
  const k = Math.min(30, 78 / (0.64 * h.length)).toFixed(1);   // word-only cards: the longer the word, the smaller it is set, so it always fits on one line
  return `<span class="hint-card${none ? ' no-pic' : ''}"><span class="hint-pic">${img}</span><span class="hint-text"><span class="hint-word" style="--k:${k}; --hl:${(h.length * 0.64).toFixed(2)}">${h}</span>${ja ? `<span class="hint-ja">${hintJa(h)}</span>` : ''}</span></span>`;
}
export function preloadHintImages() {
  if (!HINT_PICTURES) return;
  hintKeys().forEach(key => {
    const list = hintCandidates(key);
    const tryAt = i => {
      if (i >= list.length) { HINT_SRC[key] = null; return; }
      const im = new Image();
      im.onload = () => { HINT_SRC[key] = list[i]; };
      im.onerror = () => tryAt(i + 1);
      im.src = list[i];
    };
    tryAt(0);
  });
}

/* ---- Japanese meanings (shown in Hot Seat) ---- */
const HINT_JA = {
  'animal': '動物',
  'fruit': '果物',
  'vegetable': '野菜',
  'brown': '茶色',
  'banana': 'バナナ',
  'zoo': '動物園',
  'jump': 'ジャンプ',
  'small': '小さい',
  'white': '白',
  'carrot': 'にんじん',
  'soft': 'やわらかい',
  'pet': 'ペット',
  'woof': 'ワン',
  'walk': '歩く',
  'run': '走る',
  'meow': 'ニャー',
  'milk': 'ミルク',
  'big': '大きい',
  'gray': '灰色',
  'nose': '鼻',
  'africa': 'アフリカ',
  'tall': '背が高い',
  'neck': '首',
  'brown and yellow': '茶色と黄色',
  'yellow': '黄色',
  'king': '王様',
  'roar': 'ほえる',
  'black and white': '黒と白',
  'ice': '氷',
  'cold': '冷たい',
  'swim': '泳ぐ',
  'bird': '鳥',
  'pink': 'ピンク',
  'farm': '農場',
  'oink': 'ブーブー',
  'ham': 'ハム',
  'green': '緑',
  'water': '水',
  'long': '長い',
  'monkey': 'さる',
  'sweet': '甘い',
  'red': '赤',
  'circle': '丸',
  'juice': 'ジュース',
  'pie': 'パイ',
  'triangle': '三角',
  'cake': 'ケーキ',
  'sour': 'すっぱい',
  'winter': '冬',
  'tea': 'お茶',
  'purple': '紫',
  'green and red': '緑と赤',
  'summer': '夏',
  'hawaii': 'ハワイ',
  'orange': 'オレンジ色',
  'rabbit': 'うさぎ',
  'hard': 'かたい',
  'salad': 'サラダ',
  'ketchup': 'ケチャップ',
  'fries': 'フライドポテト',
  'curry': 'カレー',
  'cry': '泣く',
  'ring': '輪',
  'pickle': 'ピクルス',
  'okonomiyaki': 'お好み焼き'
};
export const hintJa = h => HINT_JA[h.toLowerCase()] || '';
