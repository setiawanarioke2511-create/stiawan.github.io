const currentYear = new Date().getFullYear();
const yearEl = document.getElementById('year');
const heroYearEl = document.getElementById('hero-year');

if (yearEl) yearEl.textContent = currentYear;
if (heroYearEl) heroYearEl.textContent = currentYear;

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}
