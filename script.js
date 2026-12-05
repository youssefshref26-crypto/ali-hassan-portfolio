/* =========================================================
   Ali Hassan · Portfolio script
   ========================================================= */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer  = window.matchMedia('(pointer: fine)').matches;

/* ---------- entrance ---------- */
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

/* ---------- scroll progress + top bar ---------- */
const progress = document.getElementById('progress');
const topBar   = document.getElementById('topBar');

function onScroll(){
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
  topBar.classList.toggle('scrolled', y > 20);
}
window.addEventListener('scroll', onScroll, { passive:true });
onScroll();

/* ---------- mobile menu ---------- */
const menuBtn = document.getElementById('menuBtn');
const nav     = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Cairo clock ---------- */
const clock = document.getElementById('clock');
const cairoTime = new Intl.DateTimeFormat('en-GB', {
  timeZone:'Africa/Cairo', hour:'2-digit', minute:'2-digit', hour12:false
});
function tick(){
  clock.textContent = 'Cairo · ' + cairoTime.format(new Date());
}
tick();
setInterval(tick, 15000);

/* ---------- reveal on scroll ---------- */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    revealObserver.unobserve(entry.target);
  });
}, { threshold:.18, rootMargin:'0px 0px -30px 0px' });

document.querySelectorAll('.reveal-fade, .reveal-line').forEach(el => revealObserver.observe(el));

/* ---------- counters ---------- */
function animateCount(el){
  const target = parseInt(el.dataset.target, 10) || 0;
  if (reduceMotion){ el.textContent = target; return; }

  const duration = 1500;
  const start = performance.now();

  function frame(now){
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased);
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateCount(entry.target);
    counterObserver.unobserve(entry.target);
  });
}, { threshold:.6 });

document.querySelectorAll('.count').forEach(el => counterObserver.observe(el));

/* ---------- experience accordion ---------- */
document.querySelectorAll('.xp-head').forEach(head => {
  head.addEventListener('click', () => {
    const item = head.closest('.xp-item');
    const open = item.classList.toggle('open');
    head.setAttribute('aria-expanded', String(open));
  });
});

/* ---------- custom cursor ---------- */
if (finePointer && !reduceMotion){
  document.body.classList.add('has-cursor');

  const cursor = document.getElementById('cursor');
  const dot    = cursor.querySelector('.cursor-dot');
  const ring   = cursor.querySelector('.cursor-ring');

  let mx = innerWidth / 2, my = innerHeight / 2;
  let rx = mx, ry = my;

  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  }, { passive:true });

  (function follow(){
    rx += (mx - rx) * .16;
    ry += (my - ry) * .16;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(follow);
  })();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
  });
}

/* ---------- magnetic buttons ---------- */
if (finePointer && !reduceMotion){
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * .25}px, ${y * .25}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}
