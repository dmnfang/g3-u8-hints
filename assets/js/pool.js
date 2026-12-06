/* pool.js: the word picker on every settings screen. Animals, Fruits and Vegetables each get their own panel
   with their own Select all / Clear all. poolHTML() makes the three panels; bindPool() wires the clicks (in place, so scroll positions stay). */
import { CATS, WORDS } from './words.js';

export const newPool = () => new Set(WORDS.map(w => w.id));
export const poolWords = picked => WORDS.filter(w => picked.has(w.id));

export function poolHTML(picked) {
  return CATS.map(c => {
    const words = WORDS.filter(w => w.cat === c.id);
    const on = words.filter(w => picked.has(w.id)).length;
    const chips = words.map(w => `<button type="button" class="pool-chip${picked.has(w.id) ? ' active' : ''}" data-word="${w.id}">${w.name}</button>`).join('');
    return `<section class="pool-panel" data-panel="${c.id}"><div class="pool-panel-head"><h3 class="pool-title">${c.label}</h3><span class="pool-count">${on}/${words.length}</span></div>` +
      `<div class="pool-panel-actions"><button type="button" class="btn" data-pool="all" data-cat="${c.id}">Select all</button><button type="button" class="btn" data-pool="none" data-cat="${c.id}">Clear all</button></div>` +
      `<div class="pool-chips">${chips}</div></section>`;
  }).join('');
}

function sync(root, picked) {
  root.querySelectorAll('.pool-chip').forEach(b => b.classList.toggle('active', picked.has(b.dataset.word)));
  root.querySelectorAll('.pool-panel').forEach(p => {
    const words = WORDS.filter(w => w.cat === p.dataset.panel);
    p.querySelector('.pool-count').textContent = `${words.filter(w => picked.has(w.id)).length}/${words.length}`;
  });
}

/* One listener on the settings container; it survives the container being re-rendered. onChange() lets the app enable or disable Start. */
export function bindPool(root, picked, onChange = () => {}) {
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-word], [data-pool]');
    if (!b || !root.contains(b)) return;
    if (b.dataset.word) {
      if (picked.has(b.dataset.word)) picked.delete(b.dataset.word); else picked.add(b.dataset.word);
    } else {
      WORDS.filter(w => w.cat === b.dataset.cat).forEach(w => (b.dataset.pool === 'all' ? picked.add(w.id) : picked.delete(w.id)));
    }
    sync(root, picked);
    onChange();
  });
}
