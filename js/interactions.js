/**
 * interactions.js — UI micro-interactions for ButterFly:
 *   • Why Us nav toggle
 *   • 3D tilt on project cards
 *   • Ripple effect on buttons
 *   • Send button success feedback
 */

// ─── Why Us Nav Buttons ────────────────────────
document.querySelectorAll('.why-nav-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.why-nav-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  });
});


// ─── 3D Tilt on Project Cards ─────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x    = (e.clientX - rect.left) / rect.width  - 0.5;
    const y    = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.03)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


// ─── Ripple Effect ────────────────────────────
const rippleSelectors = '.btn-search, button.btn-primary, .nav-cta';

document.querySelectorAll(rippleSelectors).forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect   = this.getBoundingClientRect();
    const ripple = document.createElement('span');

    ripple.style.cssText = [
      'position: absolute',
      'border-radius: 50%',
      'background: rgba(255,255,255,0.4)',
      'width: 20px',
      'height: 20px',
      `left: ${e.clientX - rect.left - 10}px`,
      `top: ${e.clientY - rect.top - 10}px`,
      'transform: scale(0)',
      'animation: rippleAnim 0.6s linear',
      'pointer-events: none',
    ].join(';');

    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});


// ─── Send Button Feedback ─────────────────────
const feedbackSelectors = '.btn-search, button.btn-primary';

document.querySelectorAll(feedbackSelectors).forEach(btn => {
  btn.addEventListener('click', function () {
    const original = this.textContent;
    this.textContent    = '✓ Sent!';
    this.style.background = '#22c55e';

    setTimeout(() => {
      this.textContent    = original;
      this.style.background = '';
    }, 2000);
  });
});
