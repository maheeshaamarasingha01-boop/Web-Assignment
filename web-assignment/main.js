// main.js
import { $, $$, save, load } from './util.js';
import { authors, quotes, books } from './data.js';

console.log('Authors:', authors);
console.log('Quotes:', quotes);
console.log('Books:', books);

// Render initial book list
const app = document.getElementById('app');
if (app) {
  app.innerHTML = `
    <h2>Books</h2>
    <ul>
      ${books
        .slice(0, 5)
        .map(b => `<li>${b.title} — ${b.author} (${b.length})</li>`)
        .join('')}
    </ul>
  `;
}

// Wait for DOM then set up UI features
document.addEventListener('DOMContentLoaded', () => {
  setupNav();
  setupHero();
  setupAuthorOfDay();
  setupNewsletter();
  setupReveal();
  registerServiceWorker();
});

/* ===== Nav & Hamburger ===== */
function setupNav() {
  const burger = $('.hamburger');
  const mobile = $('.mobile-nav');
  if (!burger || !mobile) return;

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobile.style.display = (mobile.style.display === 'flex' ? 'none' : 'flex');
  });
}

/* ===== Hero: Auto-rotating quotes ===== */
function setupHero() {
  const el = $('.quote-text');
  const meta = $('.quote-meta');
  if (!el || !meta) return;

  let i = 0;
  const render = () => {
    const q = quotes[i % quotes.length];
    el.textContent = `“${q.text}”`;
    meta.textContent = `— ${q.author}`;
    i++;
  };
  render();
  setInterval(render, 5000);
}

/* ===== Author of the Day (date-based) ===== */
function setupAuthorOfDay() {
  const slot = $('#authorOfDay');
  if (!slot) return;

  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % authors.length;
  const author = authors[dayIndex];

  slot.innerHTML = `
    <div class="card" style="display:flex; align-items:center; gap:1rem;">
      <img src="./image/author-placeholder.jpg" width="64" height="64"
           alt="${author.name} portrait" style="border-radius:8px;">
      <div>
        <h3 style="margin:.2rem 0;">${author.name}</h3>
        <p class="badge">Author of the Day</p>
      </div>
    </div>
  `;
}

/* ===== Newsletter: store in localStorage ===== */
function setupNewsletter() {
  const form = $('#newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.email.value.trim();

    // Basic email pattern check
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      alert('Please enter a valid email.');
      return;
    }

    const list = load('newsletter', []);
    if (!list.includes(email)) list.push(email);
    save('newsletter', list);

    form.reset();
    const msg = $('#newsletterMsg');
    if (msg) msg.textContent = 'Thanks! You are subscribed.';
  });
}

/* ===== Reveal on scroll ===== */
function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(ent => {
      if (ent.isIntersecting) ent.target.classList.add('show');
    });
  }, { threshold: 0.12 });

  $$('.reveal').forEach(el => observer.observe(el));
}

/* ===== PWA Registration ===== */
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
}
