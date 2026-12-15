/* ============================================================
   KURON TAG — Script v2
   ============================================================ */

// --- Mobile nav ---
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '✕' : '☰';
});

nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.textContent = '☰';
  })
);

// --- Footer year ---
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// --- Reveal on scroll ---
const revealTargets = document.querySelectorAll(
  '.section, .statement, .release-bar, footer'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
revealTargets.forEach(el => io.observe(el));

// --- Parallax on hero symbol (subtle) ---
const symbol = document.querySelector('.symbol');
const hero = document.querySelector('.hero');
if (symbol && hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    symbol.style.transform =
      `translateY(-50%) rotate(-15deg) translate(${x * -18}px, ${y * -18}px)`;
  });
  hero.addEventListener('mouseleave', () => {
    symbol.style.transform = '';
  });
}

// --- Close details when another opens (cleaner FAQ) ---
document.querySelectorAll('.questions details').forEach(d => {
  d.addEventListener('toggle', () => {
    if (d.open) {
      document.querySelectorAll('.questions details').forEach(other => {
        if (other !== d) other.open = false;
      });
    }
  });
});
