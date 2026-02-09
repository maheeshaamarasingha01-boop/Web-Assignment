import { $, $$, debounce } from './util.js';
import { books } from './data.js';

const grid = $('#bookGrid');
const q = $('#q'), genre = $('#genre'), lengthSel = $('#length');

function render(items){
  grid.innerHTML = items.map(b => `
    <article class="card book-card reveal" tabindex="0" data-id="${b.id}" role="button" aria-label="Open details for ${b.title}">
      <img src="${b.cover}" alt="Cover of ${b.title}" style="width:84px; height:120px; border-radius:8px; object-fit:cover;">
      <div class="book-meta">
        <h3 style="margin:.2rem 0;">${b.title}</h3>
        <small>${b.author}</small><br/>
        <span class="badge">${b.genre}</span> <span class="badge">${b.length}</span>
      </div>
    </article>
  `).join('');
  attachCardEvents();
}

function attachCardEvents(){
  $$('.book-card').forEach(card=>{
    card.addEventListener('click', ()=> openModal(card.dataset.id));
    card.addEventListener('keydown', (e)=> { if(e.key === 'Enter') openModal(card.dataset.id); });
  });
}

function filter(){
  const text = q.value.trim().toLowerCase();
  const g = genre.value;
  const len = lengthSel.value;

  const out = books.filter(b => {
    const matchesText  = [b.title, b.author].join(' ').toLowerCase().includes(text);
    const matchesGenre = g   ? b.genre  === g   : true;
    const matchesLen   = len ? b.length === len : true;
    return matchesText && matchesGenre && matchesLen;
  });

  render(out);
}

$('#clearFilters').addEventListener('click', ()=>{
  q.value = "";
  genre.value = "";
  lengthSel.value = "";
  filter();
});

q.addEventListener('input', debounce(filter, 200));
genre.addEventListener('change', filter);
lengthSel.addEventListener('change', filter);

// Modal
const backdrop  = $('#modalBackdrop');
const closeBtn  = $('#modalClose');
const content   = $('#modalContent');

function openModal(id){
  const b = books.find(x => x.id === id);
  if(!b) return;

  content.innerHTML = `
    <div class="grid cols-3">
      <img src="${b.cover}" alt="Cover of ${b.title}" style="width:140px; height:200px; border-radius:8px; object-fit:cover;">
      <div class="card" style="grid-column: span 2;">
        <h3 style="margin-top:0;">${b.title}</h3>
        <p><strong>Author:</strong> ${b.author}</p>
        <p><strong>Genre:</strong> ${b.genre} &nbsp; <strong>Pages:</strong> ${b.pages}</p>
        <p>${b.synopsis}</p>
        ${b.prequels.length ? `<p><strong>Prequels:</strong> ${b.prequels.join(', ')}</p>` : ''}
        ${b.sequels.length  ? `<p><strong>Sequels:</strong> ${b.sequels.join(', ')}</p>`  : ''}
      </div>
    </div>
    <div class="card" style="margin-top:1rem;">
      <h3>Ratings & Reviews</h3>
      <table style="width:100%; border-collapse:collapse;">
        <thead>
          <tr>
            <th style="text-align:left; padding:.4rem;">User</th>
            <th style="text-align:left; padding:.4rem;">Rating</th>
            <th style="text-align:left; padding:.4rem;">Comment</th>
          </tr>
        </thead>
        <tbody>
          ${b.reviews.map(r => `
            <tr>
              <td style="padding:.4rem; border-top:1px solid #2a2d44;">${r.user}</td>
              <td style="padding:.4rem; border-top:1px solid #2a2d44;">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</td>
              <td style="padding:.4rem; border-top:1px solid #2a2d44;">${r.comment}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  backdrop.style.display = 'grid';
  // Basic focus handling
  if (closeBtn) closeBtn.focus();
}

closeBtn.addEventListener('click', () => (backdrop.style.display = 'none'));
backdrop.addEventListener('click', (e) => { if (e.target === backdrop) backdrop.style.display = 'none'; });

// Initial render
render(books);