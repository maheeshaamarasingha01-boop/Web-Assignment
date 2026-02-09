import { $, save, load } from './util.js';
import { books } from './data.js';

const audio = $('#audio');
$('#play').addEventListener('click', ()=> audio.play());
$('#pause').addEventListener('click', ()=> audio.pause());

const container = $('#completed');
function render(){
  const ids = load('readingList', []);
  const completed = new Set(load('completed', []));
  const items = books.filter(b => ids.includes(b.id));

  container.innerHTML = items.map(b => `
    <label class="card" style="display:flex; align-items:center; gap:.6rem;">
      <input type="checkbox" ${completed.has(b.id) ? 'checked':''} data-id="${b.id}">
      <span>${b.title}</span>
    </label>
  `).join('');

  container.querySelectorAll('input[type="checkbox"]').forEach(cb=>{
    cb.addEventListener('change', ()=>{
      const set = new Set(load('completed', []));
      cb.checked ? set.add(cb.dataset.id) : set.delete(cb.dataset.id);
      save('completed', [...set]);
    });
  });
}

render();
