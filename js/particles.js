/**
 * particles.js — Floating ambient particles for ButterFly
 */

const PARTICLE_COUNT = 18;
const COLORS = [
  '#f5c4a1',  // peach
  '#d97b4f',  // terracotta
  '#2b5ce6',  // blue
  '#e8eeff',  // blue-light
  '#fdf6ef',  // cream
];

// Create container
const container = document.createElement('div');
container.className = 'particles';
document.body.appendChild(container);

// Spawn particles
for (let i = 0; i < PARTICLE_COUNT; i++) {
  const p    = document.createElement('div');
  const size = Math.random() * 8 + 4;
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];

  p.className = 'particle';
  p.style.cssText = [
    `width: ${size}px`,
    `height: ${size}px`,
    `background: ${color}`,
    `left: ${Math.random() * 100}%`,
    `bottom: ${Math.random() * 20}%`,
    `animation-duration: ${Math.random() * 8 + 6}s`,
    `animation-delay: ${Math.random() * 6}s`,
  ].join(';');

  container.appendChild(p);
}
