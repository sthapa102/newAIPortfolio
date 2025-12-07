// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
    }
  });
}

// Smooth scrolling & active link highlight
const links = document.querySelectorAll('.nav-links a[href^="#"]');
const sections = [...links].map(link => document.querySelector(link.getAttribute('href')));

links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;
    const offset = 72; // approximate nav height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

function setActiveLink() {
  const scrollPos = window.scrollY;
  let activeId = '#hero';

  sections.forEach(section => {
    if (!section) return;
    const offsetTop = section.offsetTop - 120;
    if (scrollPos >= offsetTop) {
      activeId = '#' + section.id;
    }
  });

  links.forEach(link => {
    if (link.getAttribute('href') === activeId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', () => {
  setActiveLink();
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
