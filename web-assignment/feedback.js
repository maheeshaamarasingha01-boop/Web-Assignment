import { $, save, load } from './util.js';

const form = $('#fbForm');
const msg = $('#fbMsg');

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  // Custom validation
  if(name.length < 2){ return show('Please enter your full name.'); }
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ return show('Please enter a valid email address.'); }
  if(message.length < 10){ return show('Message should be at least 10 characters.'); }

  const items = load('feedback', []);
  items.unshift({ name, email, message, createdAt: new Date().toISOString() });
  save('feedback', items.slice(0, 50));
  form.reset();
  show('Thanks! Your feedback has been saved.');
});

function show(text){
  msg.textContent = text;
}

// Accordion
document.querySelectorAll('[data-acc]').forEach(h=> {
  const panel = h.nextElementSibling;
  h.addEventListener('click', ()=>{
    const isHidden = panel.hasAttribute('hidden');
    isHidden ? panel.removeAttribute('hidden') : panel.setAttribute('hidden','');
    h.lastElementChild.textContent = isHidden ? '–' : '+';
  });
});