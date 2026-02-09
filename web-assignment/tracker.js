import { $, save, load, fmtPct, todayISO } from './util.js';

const form = $('#trackerForm');
const bar = $('#bar'); const pct = $('#pct'); const eta = $('#eta'); const history = $('#history');

function compute(total, read, speed){
  const percent = (read/total)*100;
  const remainingPages = Math.max(0, total - read);
  const days = remainingPages / speed;
  const finishDate = new Date(Date.now() + days * 86400000);
  const dateStr = finishDate.toLocaleDateString(undefined, { year:'numeric', month:'short', day:'numeric' });
  return { percent, remainingPages, days, dateStr };
}

function renderHistory(){
  const items = load('tracker', []);
  history.innerHTML = items.map(x => `
    <div class="card">
      <h4 style="margin:.2rem 0;">${x.title}</h4>
      <p><strong>${fmtPct(x.percent)}</strong> complete (${x.read}/${x.total} pages)</p>
      <p class="badge">ETA: ${x.dateStr}</p>
      <p><small>Saved: ${x.savedAt}</small></p>
    </div>
  `).join('');
}

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const title = form.bookTitle.value.trim();
  const total = +form.total.value; const read = +form.read.value; const speed = +form.speed.value;
  if(!title || total<=0 || read<0 || speed<=0 || read>total){
    alert('Please check your inputs. Pages read cannot exceed total.');
    return;
  }
  const r = compute(total, read, speed);
  bar.style.width = fmtPct(r.percent);
  pct.textContent = fmtPct(r.percent);
  eta.textContent = `You have ${Math.ceil(r.days)} day(s) left — estimated finishing on ${r.dateStr}.`;

  const items = load('tracker', []);
  items.unshift({ title, total, read, speed, percent: r.percent, dateStr: r.dateStr, savedAt: todayISO() });
  save('tracker', items.slice(0, 12)); // keep last 12
  renderHistory();
});

renderHistory();
