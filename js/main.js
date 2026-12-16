/* ════════════════════════════════════════════════
   Yasmin Kahtan — portfolio interactions
   ════════════════════════════════════════════════ */
(() => {
'use strict';

const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOUCH = window.matchMedia('(hover:none)').matches;

/* ── split text into chars / lines ───────────── */
function splitChars(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        [...n.textContent].forEach((ch, i) => {
          const s = document.createElement('span');
          s.className = 'char';
          s.textContent = ch === ' ' ? ' ' : ch;
          s.style.transitionDelay = (i * 0.028) + 's';
          frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
}

function splitLines(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = '';
  const spans = words.map((w, i) => {
    const s = document.createElement('span');
    s.textContent = w;
    s.style.display = 'inline-block';
    el.appendChild(s);
    if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    return s;
  });
  const lines = [];
  let top = null, cur = null;
  spans.forEach(s => {
    const t = Math.round(s.offsetTop);
    if (t !== top) { top = t; cur = []; lines.push(cur); }
    cur.push(s.textContent);
  });
  el.textContent = '';
  lines.forEach(ws => {
    const outer = document.createElement('span');
    outer.className = 'l';
    const inner = document.createElement('span');
    inner.textContent = ws.join(' ');
    outer.appendChild(inner);
    el.appendChild(outer);
  });
}

/* ── smooth scroll (native position kept, so sticky works) ── */
const SmoothScroll = (() => {
  if (REDUCED || TOUCH) {
    return {
      get velocity() { return 0; },
      to(y) { window.scrollTo({ top: y, behavior: 'smooth' }); },
      sync() {}
    };
  }
  let target = window.scrollY, current = window.scrollY, active = false, vel = 0;
  const EASE = 0.095;
  const max = () => document.documentElement.scrollHeight - window.innerHeight;

  function tick() {
    const prev = current;
    current = lerp(current, target, EASE);
    vel = current - prev;
    if (Math.abs(target - current) < 0.4) { current = target; vel = 0; active = false; }
    window.scrollTo(0, current);
    if (active) requestAnimationFrame(tick);
  }
  function start() { if (!active) { active = true; requestAnimationFrame(tick); } }

  window.addEventListener('wheel', e => {
    if (document.body.classList.contains('is-locked')) return;
    e.preventDefault();
    target = clamp(target + e.deltaY * (e.deltaMode === 1 ? 20 : 1), 0, max());
    start();
  }, { passive: false });

  window.addEventListener('keydown', e => {
    if (document.body.classList.contains('is-locked')) return;
    if (/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) return;
    const k = e.key, step = window.innerHeight * 0.85;
    let d = 0;
    if (k === 'PageDown' || (k === ' ' && !e.shiftKey)) d = step;
    else if (k === 'PageUp' || (k === ' ' && e.shiftKey)) d = -step;
    else if (k === 'ArrowDown') d = 90;
    else if (k === 'ArrowUp') d = -90;
    else if (k === 'Home') { e.preventDefault(); target = 0; start(); return; }
    else if (k === 'End') { e.preventDefault(); target = max(); start(); return; }
    if (d) { e.preventDefault(); target = clamp(target + d, 0, max()); start(); }
  });

  window.addEventListener('resize', () => { target = current = window.scrollY; });

  return {
    get velocity() { return vel; },
    to(y) { target = clamp(y, 0, max()); start(); },
    sync() { target = current = window.scrollY; }
  };
})();

/* ── ladybug cursor ──────────────────────────── */
(() => {
  const bug = $('#bug');
  if (!bug || TOUCH || !window.matchMedia('(hover:hover)').matches) return;
  document.documentElement.classList.add('has-bug');

  let x = innerWidth / 2, y = innerHeight / 2;   // pointer, tracked exactly
  let angle = 0, shown = false, stopTimer = null;

  /* The bug is drawn head-up, so 0deg = walking away from the viewer.
     We turn it to face whichever way the pointer is travelling. */
  const HEAD = 6; // px from the pointer to the bug's head

  function place() {
    const a = angle * Math.PI / 180;
    // keep the head on the pointer as the body swings round
    const ox = -15 + Math.sin(a) * HEAD;
    const oy = -4 - Math.cos(a) * HEAD + HEAD;
    bug.style.transform =
      'translate3d(' + (x + ox) + 'px,' + (y + oy) + 'px,0) rotate(' + angle + 'deg)';
  }

  window.addEventListener('mousemove', e => {
    const dx = e.clientX - x, dy = e.clientY - y;
    x = e.clientX; y = e.clientY;

    const speed = Math.hypot(dx, dy);
    if (speed > 2.2) {
      // atan2 gives the travel direction; +90 because the art points up
      let target = Math.atan2(dy, dx) * 180 / Math.PI + 90;
      let diff = ((target - angle + 540) % 360) - 180;   // shortest way round
      angle += diff * Math.min(0.35, speed / 90);
      bug.classList.add('is-walking');
      clearTimeout(stopTimer);
      stopTimer = setTimeout(() => bug.classList.remove('is-walking'), 140);
    }
    place();

    if (!shown) { shown = true; bug.classList.add('is-on'); }
  }, { passive: true });

  document.addEventListener('mouseleave', () => bug.classList.remove('is-on'));
  document.addEventListener('mouseenter', () => { if (shown) bug.classList.add('is-on'); });

  document.addEventListener('mouseover', e => {
    const hot = e.target.closest('a,button,.card,.index__row,.dnext,input,textarea');
    bug.classList.toggle('is-active', !!hot);
  });
})();

/* ── preloader ───────────────────────────────── */
(() => {
  const loader = $('#loader'), bar = $('#loaderBar'), count = $('#loaderCount');
  let p = 0, done = false;
  const imgs = [...document.images];
  const total = Math.max(imgs.length, 1);
  let loaded = 0;
  imgs.forEach(img => {
    if (img.complete) loaded++;
    else {
      img.addEventListener('load', () => loaded++);
      img.addEventListener('error', () => loaded++);
    }
  });

  function finish() {
    if (done) return;
    done = true;
    setTimeout(() => {
      loader.classList.add('is-done');
      document.body.classList.add('is-ready');
      heroIn();
    }, 240);
    setTimeout(() => loader.remove(), 1500);
  }

  const t0 = performance.now();
  (function tick() {
    const byImg = loaded / total;
    const byTime = clamp((performance.now() - t0) / 1500, 0, 1);
    const goal = Math.min(byImg, byTime) * 100;
    p = lerp(p, goal, 0.09);
    count.textContent = Math.round(p);
    bar.style.width = p + '%';
    if (p > 99.2) { count.textContent = '100'; bar.style.width = '100%'; finish(); }
    else requestAnimationFrame(tick);
  })();

  setTimeout(finish, 6000);
})();

function heroIn() {
  $$('.hero__title [data-split]').forEach(splitChars);
  requestAnimationFrame(() => {
    $$('.hero__title .char').forEach((c, i) => {
      c.style.transition = 'transform .95s cubic-bezier(.22,1,.36,1), opacity .7s ease';
      c.style.transitionDelay = (0.2 + i * 0.035) + 's';
      c.style.transform = 'none';
      c.style.opacity = '1';
    });
  });
}

/* ── reveal on scroll ────────────────────────── */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    if (el.hasAttribute('data-lines')) {
      splitLines(el);
      requestAnimationFrame(() => el.classList.add('is-in'));
    } else if (el.hasAttribute('data-split')) {
      splitChars(el);
      requestAnimationFrame(() => el.classList.add('is-in'));
    } else {
      el.classList.add('is-in');
    }
    io.unobserve(el);
  });
}, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });

/* ── counters ────────────────────────────────── */
const ioCount = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, goal = +el.dataset.count;
    let v = 0;
    (function step() {
      v += Math.max(1, goal / 26);
      if (v >= goal) { el.textContent = goal; return; }
      el.textContent = Math.floor(v);
      requestAnimationFrame(step);
    })();
    ioCount.unobserve(el);
  });
}, { threshold: 0.8 });

/* ── build index list ────────────────────────── */
const indexList = $('#indexList');
PROJECTS.forEach((p, i) => {
  const li = document.createElement('li');
  li.className = 'index__row';
  li.dataset.id = p.id;
  li.innerHTML =
    '<div class="index__inner">' +
      '<span class="index__num">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<span class="index__name">' + p.title + '<em>' + p.subtitle + '</em></span>' +
      '<span class="index__tag">' + p.course + '</span>' +
      '<span class="index__year">' + p.year + ' <span class="index__arrow">&#8594;</span></span>' +
    '</div>';
  indexList.appendChild(li);
});

/* ── build gallery grid ──────────────────────── */
const grid = $('#grid');
PROJECTS.forEach(p => {
  const a = document.createElement('article');
  a.className = 'card ' + (p.span || 's6') + ' ' + (p.ratio || 'r32');
  a.dataset.id = p.id;
  a.innerHTML =
    '<div class="card__media"><img src="' + p.cover + '" alt="' + p.title + '" loading="lazy"></div>' +
    '<div class="card__cap">' +
      '<span class="card__name">' + p.title + '</span>' +
      '<span class="card__sub">' + p.year + '</span>' +
    '</div>';
  grid.appendChild(a);
  io.observe(a);
});

/* ── detail overlay ──────────────────────────── */
const detail = $('#detail'), dScroll = $('#detailScroll');
const dIo = new IntersectionObserver(en => en.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add('is-in'); dIo.unobserve(x.target); }
}), { threshold: 0.1, root: dScroll });

const SPANS = ['g-12', 'g-6', 'g-6', 'g-8', 'g-4', 'g-6', 'g-6', 'g-12', 'g-4', 'g-4', 'g-4', 'g-6'];

function openDetail(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  const idx = PROJECTS.indexOf(p);

  $('#dId').textContent = String(idx + 1).padStart(2, '0') + ' — ' + p.course;
  $('#dTitle').textContent = p.title;

  const meta = [['Project', p.subtitle], ['Year', p.year], ['Role', p.role], ['Context', p.place]];
  if (p.tutors) meta.push(['Tutors', p.tutors]);
  $('#dMeta').innerHTML = meta
    .map(m => '<div><span class="k">' + m[0] + '</span><span class="v">' + m[1] + '</span></div>')
    .join('');
  $('#dDesc').textContent = p.desc;

  const spans = p.gallerySpans || SPANS;
  $('#dGallery').innerHTML = p.images
    .map((src, i) => '<figure class="' + spans[i % spans.length] + '"><img src="' + src +
                     '" alt="' + p.title + ' ' + (i + 1) + '" loading="lazy"></figure>')
    .join('');

  const nxt = PROJECTS[(idx + 1) % PROJECTS.length];
  $('#dNext').innerHTML =
    '<div class="dnext" data-next="' + nxt.id + '">' +
      '<span class="dnext__k">Next project</span>' +
      '<span class="dnext__t">' + nxt.title + ' &#8594;</span>' +
    '</div>';

  detail.classList.add('is-open');
  detail.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  dScroll.scrollTop = 0;
  requestAnimationFrame(() => $$('#dGallery figure').forEach(f => dIo.observe(f)));
}

function closeDetail() {
  detail.classList.remove('is-open');
  detail.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  SmoothScroll.sync();
}

document.addEventListener('click', e => {
  if (detail.contains(e.target)) return;
  const t = e.target.closest('.card,.index__row');
  if (t) openDetail(t.dataset.id);
});

$('#detailClose').addEventListener('click', closeDetail);
detail.addEventListener('click', e => {
  const n = e.target.closest('[data-next]');
  if (n) { dScroll.scrollTop = 0; openDetail(n.dataset.next); }
});
window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && detail.classList.contains('is-open')) closeDetail();
});

/* ── marquee ─────────────────────────────────── */
(() => {
  const track = $('#marquee1');
  if (!track) return;
  track.innerHTML += track.innerHTML + track.innerHTML;
  let x = 0;
  const w = () => track.scrollWidth / 3;
  (function loop() {
    x -= 0.6 + Math.abs(SmoothScroll.velocity) * 0.06;
    if (-x >= w()) x += w();
    track.style.transform = 'translateX(' + x + 'px)';
    requestAnimationFrame(loop);
  })();
})();

/* ── horizontal scroll section ───────────────── */
(() => {
  const sec = $('#expo'), track = $('#hTrack');
  if (!sec || !track) return;
  /* Vertical scroll needed per pixel of horizontal travel. Below 1 the strip
     moves faster than the page, so it takes less scrolling to get through. */
  const RATIO = 0.7;
  let dist = 0;

  function size() {
    sec.style.height = 'auto';
    dist = Math.max(0, track.scrollWidth - window.innerWidth + 32);
    sec.style.height = Math.round(window.innerHeight + dist * RATIO) + 'px';
  }
  size();
  window.addEventListener('resize', size);
  window.addEventListener('load', size);
  $$('#hTrack img').forEach(i => { if (!i.complete) i.addEventListener('load', size); });

  /* Mapped straight from scroll position — the page scroll is already eased,
     so a second smoothing pass here is what made this feel heavy. */
  let lastX = null;
  (function loop() {
    const span = sec.offsetHeight - window.innerHeight;
    if (span > 0) {
      const prog = clamp(-sec.getBoundingClientRect().top / span, 0, 1);
      const x = Math.round(prog * dist * 10) / 10;
      if (x !== lastX) {
        track.style.transform = 'translate3d(' + (-x) + 'px,0,0)';
        lastX = x;
      }
    }
    requestAnimationFrame(loop);
  })();
})();

/* ── parallax ────────────────────────────────── */
(() => {
  /* Scroll-driven only — nothing here follows the mouse. */
  const pars = $$('[data-par] img');
  if (!pars.length) return;
  (function loop() {
    pars.forEach(img => {
      const p = img.parentElement.getBoundingClientRect();
      if (p.bottom < -200 || p.top > innerHeight + 200) return;
      const t = (p.top + p.height / 2 - innerHeight / 2) / innerHeight;
      img.style.transform = 'translate3d(0,' + (t * -46) + 'px,0) scale(1.25)';
    });
    requestAnimationFrame(loop);
  })();
})();

/* ── progress bar + nav auto-hide ────────────── */
(() => {
  const bar = $('#progress'), nav = $('#nav');
  let last = 0;
  (function loop() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (y > 160 && y > last + 2) nav.classList.add('is-hidden');
    else if (y < last - 2 || y < 160) nav.classList.remove('is-hidden');
    last = y;
    requestAnimationFrame(loop);
  })();
})();

/* ── magnetic buttons ────────────────────────── */
if (!TOUCH) $$('.magnetic').forEach(el => {
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
  const run = () => {
    cx = lerp(cx, tx, 0.18);
    cy = lerp(cy, ty, 0.18);
    el.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
    if (Math.abs(cx - tx) > 0.1 || Math.abs(cy - ty) > 0.1) raf = requestAnimationFrame(run);
    else raf = null;
  };
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    tx = (e.clientX - r.left - r.width / 2) * 0.32;
    ty = (e.clientY - r.top - r.height / 2) * 0.42;
    if (!raf) raf = requestAnimationFrame(run);
  });
  el.addEventListener('mouseleave', () => {
    tx = 0; ty = 0;
    if (!raf) raf = requestAnimationFrame(run);
  });
});

/* ── menu, anchors, clock ────────────────────── */
$('#burger').addEventListener('click', () => document.body.classList.toggle('menu-open'));

document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const t = $(a.getAttribute('href'));
  if (!t) return;
  e.preventDefault();
  document.body.classList.remove('menu-open');
  const y = t.getBoundingClientRect().top + window.scrollY;
  SmoothScroll.to(y);
});

(function clock() {
  const el = $('#clock');
  if (el) el.textContent = new Date().toLocaleTimeString('en-GB', {
    timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit'
  });
  setTimeout(clock, 20000);
})();
$('#year').textContent = new Date().getFullYear();

/* ── portraits: show each photo as soon as the file exists ── */
(() => {
  $$('.portrait, .hero__portrait').forEach(fig => {
    const img = fig.querySelector('img');
    if (!img) return;
    const reveal = () => { if (img.naturalWidth > 0) fig.classList.remove('is-empty'); };
    if (img.complete) reveal();
    img.addEventListener('load', reveal);
  });
})();

/* ── observe reveal targets ──────────────────── */
$$('[data-lines]').forEach(el => io.observe(el));
$$('.sec-head__title[data-split], .contact__big[data-split]').forEach(el => io.observe(el));
$$('[data-count]').forEach(el => ioCount.observe(el));

})();
