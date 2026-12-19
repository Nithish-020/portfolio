import content from './content.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = (u) => (/^(https?:|mailto:|\/|\.\/|assets\/)/i.test(u || '') ? u : '');

/* ── render content ───────────────────────────────────────── */

const c = content;
document.title = `${c.name} — ${c.role}`;
document.querySelectorAll('[data-c]').forEach((el) => (el.textContent = c[el.dataset.c]));
$('year').textContent = new Date().getFullYear();

$('avail').hidden = !c.available;
$('hero-eyebrow').textContent = [c.available ? 'Open to work' : '', c.role, c.location].filter(Boolean).join(' · ');
$('hero-title').innerHTML =
  `<span>${esc(c.hero.line1)}</span><span>${esc(c.hero.line2)}</span><span class="accent">${esc(c.hero.line3)}</span>`;
$('hero-sub').textContent = c.hero.sub;

$('photo').innerHTML = safeUrl(c.about.photo)
  ? `<img src="${esc(c.about.photo)}" alt="Portrait of ${esc(c.name)}">`
  : `<div class="badge" aria-hidden="true">${esc(c.initials)}</div><p class="fine">Your photo goes here</p>`;
$('about-text').innerHTML = c.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
$('stats').innerHTML = c.about.stats
  .map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join('');

$('strength-grid').innerHTML = c.strengths.map((s) => `
  <article class="card tilt reveal">
    <div class="meter" role="img" aria-label="Level ${s.level} of 5">
      ${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= s.level ? 'on' : ''}"></i>`).join('')}
    </div>
    <h3>${esc(s.title)}</h3>
    <p>${esc(s.blurb)}</p>
  </article>`).join('');

const toolItems = c.tools.map((t) => `<span>${esc(t)}</span>`).join('');
$('tools').innerHTML = toolItems + `<span class="dup" aria-hidden="true">${toolItems}</span>`;

$('timeline').innerHTML = c.experience.map((e) => `
  <li class="reveal">
    <p class="period">${esc(e.period)}</p>
    <div class="card">
      <h3>${esc(e.role)} <span class="at">@ ${esc(e.company)}</span></h3>
      <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    </div>
  </li>`).join('');

$('project-grid').innerHTML = c.projects.map((p, i) => {
  const links = [['Live', p.live], ['Code', p.code]]
    .filter(([, u]) => safeUrl(u))
    .map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${l} ↗</a>`).join('');
  return `
  <article class="card tilt project reveal" style="--c:${esc(p.color)}">
    <div class="cover" aria-hidden="true"><b>${String(i + 1).padStart(2, '0')}</b><i></i><i></i><i></i></div>
    <div class="body">
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <p class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</p>
      <p class="links">${links}</p>
    </div>
  </article>`;
}).join('');

$('contact-headline').textContent = c.contact.headline;
$('contact-sub').textContent = c.contact.sub;
$('email-text').textContent = c.contact.email;
$('socials').innerHTML = c.contact.socials
  .filter((s) => safeUrl(s.url))
  .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a></li>`).join('');

/* ── contact ──────────────────────────────────────────────── */

$('email').addEventListener('click', async () => {
  const state = $('email-state');
  try {
    await navigator.clipboard.writeText(c.contact.email);
    state.textContent = 'copied ✓';
  } catch {
    location.href = `mailto:${c.contact.email}`;
    return;
  }
  setTimeout(() => (state.textContent = 'copy'), 1800);
});

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = `Hello from ${data.get('name')}`;
  location.href = `mailto:${c.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(data.get('message'))}`;
});

/* ── reveal on scroll ─────────────────────────────────────── */

const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

/* ── 3D tilt on cards ─────────────────────────────────────── */

if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll('.tilt').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', `${(x - 0.5) * 12}deg`);
      el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
      el.style.setProperty('--gx', `${x * 100}%`);
      el.style.setProperty('--gy', `${y * 100}%`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    });
  });
}

/* ── scene, pop game, gravity ─────────────────────────────── */

const canvas = $('scene');
const fadeCanvas = () => {
  const p = Math.min(1, scrollY / (innerHeight * 0.8));
  canvas.style.opacity = String(1 - p * 0.55);
};
addEventListener('scroll', fadeCanvas, { passive: true });
fadeCanvas();

function confetti() {
  const colors = ['#c6ff4d', '#ff6b4a', '#8b7bff', '#4dd8ff', '#ffc94d', '#ff7ad9'];
  const wrap = document.createElement('div');
  wrap.className = 'confetti';
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('i');
    p.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % colors.length]};` +
      `animation-delay:${Math.random() * 0.5}s;animation-duration:${1.8 + Math.random() * 1.6}s;` +
      `--drift:${(Math.random() - 0.5) * 240}px;--spin:${Math.random() * 900 - 450}deg`;
    wrap.appendChild(p);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 4200);
}

const modal = $('modal');
const closeModal = () => (modal.hidden = true);
$('modal-close').addEventListener('click', closeModal);
$('modal-go').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

import('./scene.js')
  .then(({ initScene }) => {
    const scene = initScene(canvas, {
      onPop(count, total) {
        $('pop-count').textContent = count;
        $('hud').classList.remove('bump');
        void $('hud').offsetWidth;
        $('hud').classList.add('bump');
        if (count === total) {
          confetti();
          setTimeout(() => { modal.hidden = false; $('modal-go').focus(); }, 700);
        }
      },
    });
    if (!scene.interactive) { $('hint').hidden = true; return; }
    $('pop-total').textContent = scene.total;
    $('hud').hidden = false;
    const g = $('gravity');
    g.addEventListener('click', () => {
      const on = g.getAttribute('aria-pressed') !== 'true';
      g.setAttribute('aria-pressed', String(on));
      g.textContent = `Gravity: ${on ? 'on' : 'off'}`;
      scene.setGravity(on);
    });
  })
  .catch((err) => {
    // No WebGL: the site still works, just without the toys.
    console.warn('3D scene unavailable:', err);
    canvas.remove();
    $('hint').hidden = true;
  });
