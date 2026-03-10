/**
 * cursor.js — Custom animated cursor for ButterFly
 */

const cursor    = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

// Follow mouse
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth ring lag
(function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

// Grow on interactive elements
const interactiveSelectors = 'a, button, .why-card, .news-card, .project-card, .testi-card';
document.querySelectorAll(interactiveSelectors).forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '28px';
    cursor.style.height = '28px';
    cursorRing.style.width  = '60px';
    cursorRing.style.height = '60px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '16px';
    cursor.style.height = '16px';
    cursorRing.style.width  = '44px';
    cursorRing.style.height = '44px';
  });
});
