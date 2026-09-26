// ── CLEAN URLS WITH LOCAL PREVIEW SUPPORT ──
// Live site uses clean links ("./", "blog/", "../"). When opened as a local file (file://),
// browsers show a folder listing for those, so add index.html back for local preview only.
if (location.protocol === 'file:') {
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (/^(https?:|mailto:|tel:|#)/.test(href)) return;
    const [path, hash] = href.split('#');
    if (path === '' ) return;
    if (path === '.' || path.endsWith('/')) {
      a.setAttribute('href', (path === '.' ? './' : path) + 'index.html' + (hash !== undefined ? '#' + hash : ''));
    }
  });
}

// ── MEGA MENU (desktop click-toggle, closes on outside click) ──
document.querySelectorAll('.nav-item.has-mega').forEach(item => {
  const trigger = item.querySelector('.nav-mega-trigger');
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = item.classList.contains('mega-open');
    document.querySelectorAll('.nav-item.has-mega').forEach(i => i.classList.remove('mega-open'));
    if (!isOpen) item.classList.add('mega-open');
  });
});
document.addEventListener('click', () => document.querySelectorAll('.nav-item.has-mega').forEach(i => i.classList.remove('mega-open')));

// ── MOBILE SERVICES ACCORDION ──
const mobileMegaToggle = document.querySelector('.mobile-mega-toggle');
if (mobileMegaToggle) {
  mobileMegaToggle.addEventListener('click', () => {
    mobileMegaToggle.classList.toggle('open');
    document.querySelector('.mobile-mega').classList.toggle('open');
  });
}

// ── NAV ──
const nav = document.getElementById('mainNav');
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40));
hamburger.addEventListener('click', () => { hamburger.classList.toggle('open'); navMobile.classList.toggle('open'); });
navMobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { hamburger.classList.remove('open'); navMobile.classList.remove('open'); }));

// ── ACTIVE NAV LINK ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
sections.forEach(s => new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id)); });
}, { rootMargin: '-40% 0px -55% 0px' }).observe(s));

// ── SCROLL REVEAL ──
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ── COUNT-UP STATS ──
// Real values ship in the HTML (for crawlers and no-JS users). The count-up only runs on scroll.
const statObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) { statObs.unobserve(el); return; }
    let cur = 0;
    el.textContent = 0;
    const step = Math.max(1, Math.round(target / 40));
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = cur;
    }, 30);
    statObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => statObs.observe(el));

// ── HERO RANK COUNTER LOOP ──
const rankNum = document.getElementById('rankNum');
const sparkLine = document.getElementById('sparkLine');
if (rankNum) {
  const sequence = [47, 38, 29, 21, 14, 8, 4, 1];
  let i = 0;
  function tick() {
    rankNum.textContent = sequence[i];
    i = (i + 1) % sequence.length;
    if (i === 0 && sparkLine) {
      sparkLine.style.animation = 'none';
      void sparkLine.offsetWidth;
      sparkLine.style.animation = 'drawLine 2.4s ease forwards';
    }
  }
  setInterval(tick, 1400);
}

// ── KEYWORD FIELD PARALLAX (desktop only, respects reduced motion) ──
const kwField = document.getElementById('keywordField');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (kwField && !prefersReducedMotion && window.matchMedia('(min-width: 900px)').matches) {
  kwField.classList.add('parallax');
  const heroEl = document.getElementById('hero');
  heroEl.addEventListener('mousemove', (e) => {
    const rect = heroEl.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    kwField.querySelectorAll('.kw-node').forEach((node, idx) => {
      const depth = 8 + (idx % 4) * 6;
      node.style.setProperty('--parallax-x', `${px * depth}px`);
      node.style.setProperty('--parallax-y', `${py * depth}px`);
      node.style.marginLeft = `${px * depth}px`;
      node.style.marginTop = `${py * depth}px`;
    });
  });
  heroEl.addEventListener('mouseleave', () => {
    kwField.querySelectorAll('.kw-node').forEach(node => { node.style.marginLeft = '0'; node.style.marginTop = '0'; });
  });
}

// ── TYPEWRITER EYEBROW CYCLER ──
const eyebrowEl = document.getElementById('eyebrowCycle');
if (eyebrowEl && !prefersReducedMotion) {
  const roles = ['SEO EXPERT', 'SEO EXPERT IN BUTWAL', 'LOCAL SEO SPECIALIST', 'SEO CONSULTANT IN KATHMANDU', 'DIGITAL MARKETING CONSULTANT'];
  let roleIdx = 0, charIdx = roles[0].length, deleting = false;
  eyebrowEl.textContent = roles[0];
  function typeLoop() {
    const current = roles[roleIdx];
    if (!deleting) {
      charIdx++;
      if (charIdx > current.length) { deleting = true; setTimeout(typeLoop, 1800); return; }
    } else {
      charIdx--;
      if (charIdx < 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; charIdx = 0; setTimeout(typeLoop, 400); return; }
    }
    eyebrowEl.textContent = current.slice(0, charIdx);
    setTimeout(typeLoop, deleting ? 35 : 55);
  }
  setTimeout(typeLoop, 2200);
}

// ── PRICING CARDS: reveal + price count-up ──
const pkgCards = document.querySelectorAll('.pkg-card-v2');
if (pkgCards.length) {
  const pkgObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      card.classList.add('visible');
      const counter = card.querySelector('.pkg-count');
      if (counter && !counter.dataset.done) {
        counter.dataset.done = '1';
        const target = parseInt(counter.dataset.target, 10);
        const step = Math.max(250, Math.round(target / 40));
        let cur = 0;
        const t = setInterval(() => {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(t); }
          counter.textContent = cur.toLocaleString('en-IN');
        }, 25);
      }
      pkgObs.unobserve(card);
    });
  }, { threshold: 0.2 });
  pkgCards.forEach(c => pkgObs.observe(c));
}

// ── FORMSPREE SHARED SUBMIT ──
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mlgyzzrq";
function submitToFormspree(form) {
  return fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    body: new FormData(form),
    headers: { "Accept": "application/json" }
  }).then(response => {
    if (!response.ok) throw new Error("Form submission failed");
    return true;
  });
}

// ── AUDIT REQUEST FORM ──
// FormData sends every named field, including the optional "keyword" field.
function handleAuditSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('.audit-submit');
  const original = btn.textContent;
  const success = form.nextElementSibling;
  btn.disabled = true; btn.textContent = 'Sending…';
  submitToFormspree(form)
    .then(() => {
      btn.disabled = false; btn.textContent = original;
      if (success) success.classList.add('show');
      form.reset();
      const t = document.getElementById('toast');
      if (t) {
        t.textContent = "Thanks for sending it over. Your free SEO audit will reach your inbox within 24 hours.";
        t.classList.add('show');
        setTimeout(() => { t.classList.remove('show'); if (success) success.classList.remove('show'); }, 4500);
      }
    })
    .catch(() => {
      btn.disabled = false; btn.textContent = original;
      const t = document.getElementById('toast');
      if (t) {
        t.textContent = "Something went wrong. Please try again or message me on WhatsApp.";
        t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 4500);
      }
    });
  return false;
}

// ── LIGHTBOX ──
function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox(e) {
  if (e) e.stopPropagation();
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = 'auto';
}
const lightboxImg = document.getElementById('lightbox-img');
if (lightboxImg) {
  lightboxImg.addEventListener('click', e => e.stopPropagation());
  document.querySelector('.lightbox .close').addEventListener('click', closeLightbox);
}

// ── CONTACT FORM ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type=submit]');
    const originalHTML = btn.innerHTML;
    const success = document.getElementById('formSuccess');
    btn.disabled = true; btn.innerHTML = 'Sending…';
    submitToFormspree(this)
      .then(() => {
        btn.disabled = false; btn.innerHTML = originalHTML;
        success.classList.add('show');
        this.reset();
        const t = document.getElementById('toast');
        t.textContent = "Message sent. I'll reply within 24 hours.";
        t.classList.add('show');
        setTimeout(() => { t.classList.remove('show'); success.classList.remove('show'); }, 4500);
      })
      .catch(() => {
        btn.disabled = false; btn.innerHTML = originalHTML;
        const t = document.getElementById('toast');
        t.textContent = "Something went wrong. Please try again or message me on WhatsApp.";
        t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 4500);
      });
  });
}
