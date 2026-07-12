function updateDateTime() {
  const el = document.getElementById('dateTime');
  if (!el) return;
  el.textContent = new Date().toLocaleString();
}

function updateGreeting() {
  const el = document.getElementById('greeting');
  if (!el) return;
  const hour = new Date().getHours();
  let greeting = 'Welcome!';
  if (hour < 12) greeting = 'Good morning!';
  else if (hour < 18) greeting = 'Good afternoon!';
  else greeting = 'Good evening!';
  el.textContent = greeting;
}

function setupMenuToggle() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

function setupContactForm() {
  const form = document.getElementById('contactForm');
  const message = document.getElementById('formMessage');
  if (!form || !message) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const text = document.getElementById('message').value.trim();

    if (!name || !email || !text) {
      message.textContent = 'Please fill out all fields before sending.';
      message.style.color = 'crimson';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      message.textContent = 'Please enter a valid email address.';
      message.style.color = 'crimson';
      return;
    }

    message.textContent = 'Message sent successfully!';
    message.style.color = 'green';
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateDateTime();
  updateGreeting();
  setupMenuToggle();
  setupContactForm();
});

setInterval(updateDateTime, 1000);
