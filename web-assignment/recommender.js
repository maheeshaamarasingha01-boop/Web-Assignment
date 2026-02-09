import { $, save, load } from './util.js';
import { books } from './data.js';

const result  = $('#result');
const listEl  = $('#list');
const g       = $('#genre');
const len     = $('#length');
const btnPick = $('#pick');
const btnAgain= $('#again');

function filtered(){
  return books.filter(b => (!g.value || b.genre === g.value) && (!len.value || b.length === len.value));
}
function randomItem(arr){ return arr[Math.floor(Math.random() * arr.length)]; }

function renderPick(b){
  if(!b){
    result.innerHTML = `<p class="badge">No matches — try different filters.</p>`;
    return;
  }
  result.innerHTML = `
    <article class="card" id="pickCard" style="display:grid; grid-template-columns: 140px 1fr; gap:1rem;">
      <img src="${b.cover}" alt="Cover of ${b.title}" style="width:140px; height:200px; border-radius:8px; object-fit:cover;">
      <div>
        <h3 style="margin-top:0;">${b.title}</h3>
        <p>${b.author} · <span class="badge">${b.genre}</span> · <span class="badge">${b.length}</span></p>
        <p>${b.synopsis}</p>
        <button class="btn" id="savePick">Save to Reading List</button>
      </div>
    </article>
  `;
  const card = $('#pickCard');
  if (card) {
    card.animate([{ transform:'scale(.98)' }, { transform:'scale(1)' }], { duration: 250, easing: 'ease-out' });
  }
  $('#savePick').addEventListener('click', () => saveToList(b.id));
}

function saveToList(id){
  const list = new Set(load('readingList', []));
  list.add(id);
  save('readingList', [...list]);
  renderList();
}

function renderList(){
  const ids   = load('readingList', []);
  const items = books.filter(b => ids.includes(b.id));

  listEl.innerHTML = items.map(b => `
    <div class="card">
      <h4 style="margin:.2rem 0;">${b.title}</h4>
      <p><small>${b.author}</small></p>
      <div style="display:flex; gap:.4rem; margin-top:.4rem; align-items:center;">
        <button class="btn ghost" data-id="${b.id}" data-act="remove">Remove</button>
        <a class="btn secondary" href="./explorer.html" aria-label="See details in Explorer">See details</a>
      </div>
    </div>
  `).join('');

  listEl.querySelectorAll('button[data-act="remove"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idSet = new Set(load('readingList', []));
      idSet.delete(btn.dataset.id);
      save('readingList', [...idSet]);
      renderList();
    });
  });
}

// Wire up buttons (guarded in case this file is included elsewhere)
if (btnPick)  btnPick.addEventListener('click', () => renderPick(randomItem(filtered())));
if (btnAgain) btnAgain.addEventListener('click', () => {
  const el = $('#pickCard');
  if (el) el.animate([{ transform:'rotate(-2deg)' }, { transform:'rotate(0deg)' }], { duration: 200 });
  renderPick(randomItem(filtered()));
});

// Initial render of saved list
renderList();
