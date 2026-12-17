/* ============================================================
   FANTA TAG — Script (Multi-Page)
   ============================================================ */

// ---------- Mobile nav ----------
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');

if (menu && nav) {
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
}

// ---------- Active nav link by current page ----------
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(a => {
  const href = a.getAttribute('href');
  a.classList.toggle('active', href === currentPage);
});

// ---------- Footer year ----------
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------- Scroll reveal ----------
const revealTargets = document.querySelectorAll(
  '.section, .statement, .marquee, .page-hero, footer'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
);
revealTargets.forEach(el => revealObserver.observe(el));

// ---------- Hero parallax ----------
const hero = document.querySelector('.hero');
const rings = document.querySelectorAll('.hero-ring');
const core = document.querySelector('.hero-core');

if (hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    rings.forEach((ring, i) => {
      const depth = (i + 1) * 6;
      ring.style.transform = `translate(${x * -depth}px, ${y * -depth}px)`;
    });
    if (core) core.style.transform = `translate(${x * -14}px, ${y * -14}px)`;
  });

  hero.addEventListener('mouseleave', () => {
    rings.forEach(ring => (ring.style.transform = ''));
    if (core) core.style.transform = '';
  });
}

// ---------- Mouse-follow glow ----------
document.querySelectorAll('.card, .world, .shot, .page-card, .staff-card').forEach(el => {
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', x + '%');
    el.style.setProperty('--my', y + '%');
  });
});

// ---------- FAQ auto-close ----------
document.querySelectorAll('.questions details').forEach(d => {
  d.addEventListener('toggle', () => {
    if (d.open) {
      document.querySelectorAll('.questions details').forEach(other => {
        if (other !== d) other.open = false;
      });
    }
  });
});

// ---------- Typing effect for hero badge ----------
const badge = document.querySelector('.hero-badge');
if (badge) {
  const text = badge.textContent.trim();
  badge.textContent = '';
  let i = 0;
  function type() {
    if (i < text.length) {
      badge.textContent += text.charAt(i++);
      setTimeout(type, 55);
    }
  }
  const bo = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { type(); bo.disconnect(); }
    });
  }, { threshold: 0.5 });
  bo.observe(badge);
}

// ---------- Statement parallax ----------
const statementMark = document.querySelector('.statement-mark');
if (statementMark && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', () => {
    const rect = statementMark.getBoundingClientRect();
    const progress = 1 - rect.top / window.innerHeight;
    statementMark.style.transform = `translateY(${progress * -30}px)`;
  }, { passive: true });
}