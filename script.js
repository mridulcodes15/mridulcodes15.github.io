document.documentElement.classList.add('js-ready');
document.getElementById('year').textContent = new Date().getFullYear();

window.addEventListener('load', () => {
  window.setTimeout(() => document.querySelector('.page-loader')?.classList.add('is-gone'), 650);
});

document.addEventListener('mousemove', (e) => {
  document.body.style.setProperty('--mx', e.clientX + 'px');
  document.body.style.setProperty('--my', e.clientY + 'px');
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Safe scroll reveals ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.04,
  rootMargin: '0px 0px -4% 0px'
});

document.querySelectorAll(
  '.section-heading h2, .self-transition h2'
).forEach(el => {
  el.classList.add('chapter-reveal');
  revealObserver.observe(el);
});

const storyPieces = document.querySelectorAll(
  '.story-reveal, .self-kicker, .self-statement .micro-label, .self-facts, ' +
  '.section-heading > span, .section-heading > p, ' +
  '.project-copy, .visual, .timeline-row, .about-number, .about-grid > *, ' +
  '.contact > *, footer > *'
);

storyPieces.forEach((el, index) => {
  el.classList.add('story-reveal');
  el.style.setProperty('--story-delay', `${(index % 3) * 70}ms`);
  revealObserver.observe(el);
});

/* Make sure anything already in view on page load appears immediately. */
requestAnimationFrame(() => {
  document.querySelectorAll('.story-reveal, .chapter-reveal').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.96 && r.bottom > 0) el.classList.add('is-visible');
  });
});

/* Failsafe: never leave portfolio content hidden. */
window.setTimeout(() => {
  document.querySelectorAll('.story-reveal, .chapter-reveal').forEach(el => {
    if (!el.classList.contains('is-visible')) {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight * 1.15 && r.bottom > -100) el.classList.add('is-visible');
    }
  });
}, 1200);


function revealAnythingInView() {
  /* At the very bottom nothing can scroll further up, so items sitting in the
     last few pixels (the footer) would otherwise never cross the threshold. */
  const atPageBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  document.querySelectorAll('.story-reveal:not(.is-visible), .chapter-reveal:not(.is-visible)').forEach(el => {
    const r = el.getBoundingClientRect();
    if ((atPageBottom || r.top < innerHeight * 0.94) && r.bottom > 0) {
      el.classList.add('is-visible');
    }
  });
}
revealAnythingInView();
window.addEventListener('scroll', revealAnythingInView, { passive:true });
window.addEventListener('resize', revealAnythingInView);

/* ---------- Active chapter indicator ---------- */
const chapterLabel = document.querySelector('.chapter-label');
const sections = [...document.querySelectorAll('.story-section[data-chapter]')];

function updateChapter(){
  if (!chapterLabel || !sections.length) return;
  const marker = innerHeight * 0.46;
  let active = sections[0];
  let best = Infinity;

  sections.forEach(section => {
    const r = section.getBoundingClientRect();
    const distance = Math.abs(r.top - marker);
    if (r.top <= marker && r.bottom >= marker) {
      active = section;
      best = -1;
    } else if (best !== -1 && distance < best) {
      best = distance;
      active = section;
    }
  });

  const next = active.dataset.chapter || 'PORTFOLIO';
  if (chapterLabel.textContent !== next) {
    chapterLabel.style.opacity = '0';
    setTimeout(() => {
      chapterLabel.textContent = next;
      chapterLabel.style.opacity = '1';
    }, 100);
  }
}
updateChapter();
window.addEventListener('scroll', updateChapter, { passive:true });
window.addEventListener('resize', updateChapter);

/* ---------- Hero handoff ---------- */
if (!reduceMotion) {
  const hero = document.querySelector('.hero');
  const profile = document.querySelector('.hero-profile');
  const heroCopy = document.querySelector('.hero-copy');

  const updateHero = () => {
    if (!hero || !profile || !heroCopy) return;
    const rect = hero.getBoundingClientRect();
    const height = Math.max(hero.offsetHeight, 1);
    const progress = Math.min(Math.max(-rect.top / (height * .78), 0), 1);

    profile.style.transform =
      `translate3d(0, ${progress * -26}px, 0) scale(${1 - progress * .045}) rotate(${progress * -.65}deg)`;
    heroCopy.style.transform = `translate3d(0, ${progress * -16}px, 0)`;
    heroCopy.style.opacity = String(1 - progress * .24);
  };

  updateHero();
  window.addEventListener('scroll', updateHero, { passive:true });

  const visuals = [...document.querySelectorAll('.project .visual')];
  const updateVisuals = () => {
    visuals.forEach(visual => {
      const r = visual.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const center = r.top + r.height / 2;
      const delta = (center - innerHeight / 2) / innerHeight;
      visual.style.setProperty('--panel-shift', `${delta * -5}px`);
    });
  };
  updateVisuals();
  window.addEventListener('scroll', updateVisuals, { passive:true });
}
