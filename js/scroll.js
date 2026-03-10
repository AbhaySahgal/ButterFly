/**
 * scroll.js — Scroll-driven effects for ButterFly:
 *   • Progress bar
 *   • Navbar shadow on scroll
 *   • IntersectionObserver reveal
 *   • Hero blob parallax
 */

// ─── Scroll Progress Bar ───────────────────────
const scrollProg = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  scrollProg.style.width = pct + '%';
});


// ─── Navbar Shadow ─────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});


// ─── Scroll Reveal (IntersectionObserver) ──────
const revealEls = document.querySelectorAll(
  '.reveal, .reveal-left, .reveal-right, .reveal-scale'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));


// ─── Hero Blob Parallax ────────────────────────
window.addEventListener('scroll', () => {
  const blob = document.querySelector('.hero-blob');
  if (blob) {
    blob.style.transform = `translateY(${window.scrollY * 0.15}px)`;
  }
});
