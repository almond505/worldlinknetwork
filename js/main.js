/* =========================================================
   WORLDLINK NETWORK — main.js
   ========================================================= */

/* --- Sticky Nav --- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* --- Mobile Menu --- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* --- Hero Canvas Network Animation --- */
(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  function resize() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', resize);
  const NODES = 60, MAX_DIST = 160;
  const nodes = Array.from({ length: NODES }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    r: Math.random() * 2.5 + 1,
  }));
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
    });
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < MAX_DIST) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(91,179,245,${(1 - dist / MAX_DIST) * 0.4})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(91,179,245,0.7)';
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* --- Scroll Fade-up --- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

/* --- Stat Counter --- */
function animateCount(el, target, suffix) {
  let current = 0;
  const step = target / (1800 / 16);
  const iv = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current) + suffix;
    if (current >= target) clearInterval(iv);
  }, 16);
}
const statsObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num[data-target]').forEach(el => {
        animateCount(el, parseInt(el.dataset.target), el.dataset.suffix || '');
      });
      statsObs.disconnect();
    }
  });
}, { threshold: 0.5 });
const trust = document.getElementById('trust');
if (trust) statsObs.observe(trust);

/* --- Contact Form --- */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#22c55e';
    setTimeout(() => { btn.textContent = 'Send Message'; btn.style.background = ''; form.reset(); }, 3000);
  });
}

/* --- Smooth Scroll --- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* --- Language Toggle --- */
(function() {
  let currentLang = localStorage.getItem('wln-lang') || 'en';
  const html = document.documentElement;
  const toggleBtns = document.querySelectorAll('.lang-toggle');

  function updateToggleLabels() {
    toggleBtns.forEach(btn => {
      const label = btn.querySelector('.lang-label');
      label.textContent = currentLang === 'en' ? 'TH' : 'EN';
    });
  }

  function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('wln-lang', lang);
    html.setAttribute('lang', lang === 'th' ? 'th' : 'en');

    document.querySelectorAll('[data-en][data-th]').forEach(el => {
      const text = el.getAttribute('data-' + lang);
      if (text) {
        if (text.includes('<')) {
          el.innerHTML = text;
        } else {
          el.textContent = text;
        }
      }
    });

    document.querySelectorAll('[data-placeholder-en][data-placeholder-th]').forEach(el => {
      el.setAttribute('placeholder', el.getAttribute('data-placeholder-' + lang));
    });

    updateToggleLabels();
  }

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setLang(currentLang === 'en' ? 'th' : 'en');
    });
  });

  setLang(currentLang);
})();
