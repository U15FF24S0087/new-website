const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
const form = document.getElementById('contact-form');
const message = document.querySelector('.form-message');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

if (form && message) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    message.textContent = `Thanks, ${name || 'friend'}! We’ll save your table soon.`;
    form.reset();
  });
}

const year = new Date().getFullYear();
const footer = document.querySelector('.site-footer');
if (footer) {
  const note = document.createElement('p');
  note.textContent = `© ${year} Harbor Cafe. All rights reserved.`;
  footer.appendChild(note);
}
