const resume = document.querySelector('.resume');
const copyEmail = document.querySelector('.copy');
const statusMessage = document.querySelector('.status');

document.body.classList.add('js');

const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const opening = document.querySelector('.opening');
const cue = document.querySelector('.cue');
const root = document.documentElement;

function playOpening(withSound) {
  opening.close();
  if (!motion.matches || document.hidden) return;
  opening.inert = true;
  root.classList.add('opening-active');
  const timer = opening.getAnimations?.().find(a => a.animationName === 'finish');
  const listeners = new AbortController();
  const options = { passive: true, signal: listeners.signal };

  const fallback = setTimeout(finishOpening, 1750);
  function finishOpening() {
    clearTimeout(fallback);
    listeners.abort();
    root.classList.remove('opening-active');
    cue.pause();
    if (cue.currentTime) cue.currentTime = 0;
  }
  for (const type of ['pointerdown', 'keydown', 'scroll', 'pagehide', 'hashchange']) {
    window.addEventListener(type, finishOpening, options);
  }
  document.addEventListener('visibilitychange', finishOpening, options);
  motion.addEventListener('change', finishOpening, options);
  opening.addEventListener('animationend', event => {
    if (event.animationName === 'finish') finishOpening();
  }, options);

  // Start inside the click gesture and never let a slow audio load outlive the cut.
  if (!withSound) return;
  cue.addEventListener('playing', () => {
    const elapsed = (timer?.currentTime || 0) / 1000;
    if (elapsed > .45) cue.pause();
    else if (elapsed > .09) cue.currentTime = elapsed;
  }, { once: true, signal: listeners.signal });
  cue.play().catch(() => { /* The visual opening works without audio. */ });
}

if (opening.open) {
  cue.preload = 'auto';
  cue.volume = 0.64;
  opening.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    playOpening(opening.querySelector('input').checked);
  });
  const dismiss = () => opening.close();
  window.addEventListener('hashchange', dismiss, { once: true });
  window.addEventListener('pagehide', dismiss, { once: true });
  motion.addEventListener('change', dismiss, { once: true });

  // A few petals drift from the wisteria, then settle while the visitor decides.
  const petals = document.createElement('div');
  petals.className = 'atmosphere';
  petals.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 6; i++) {
    const petal = document.createElement('i');
    petal.className = 'petal';
    petal.style.left = (3 + i * 2.7) + '%';
    petal.style.animationDelay = (-Math.random() * 2.6) + 's';
    petals.append(petal);
  }
  opening.prepend(petals);

  // Scatter embers above and below the cut, following its left-to-right timing.
  const sparks = opening.querySelector('.sparks');
  const count = window.innerWidth < 680 ? 16 : 30;
  for (let i = 0; i < count; i++) {
    const spark = document.createElement('i');
    const x = 10 + Math.random() * 80;
    const dx = 12 + Math.random() * 110;
    const dy = (i % 2 ? 1 : -1) * (15 + Math.random() * 100);
    spark.style.left = x + '%';
    spark.style.top = (70 - x * .4) + '%';
    spark.style.setProperty('--angle', Math.atan2(dy, dx) + 'rad');
    spark.style.setProperty('--dx', dx + 'px');
    spark.style.setProperty('--dy', dy + 'px');
    spark.style.setProperty('--delay', (850 + x * 1.5) + 'ms');
    sparks.append(spark);
  }
}

// Decode the selected illustration off-screen. Keep the current one on failure.
const modes = document.querySelectorAll('[data-mode]');
const label = document.querySelector('.modes span');
const scenes = { sun: document.querySelector('.scene') };
let requested = 'sun';
async function setStyle(button) {
  const mode = requested = button.dataset.mode;
  if (!scenes[mode]) {
    const picture = scenes.sun.cloneNode(true);
    picture.querySelector('.atmosphere')?.remove();
    picture.hidden = true;
    picture.querySelector('source').srcset = 'assets/' + mode + '-mobile.webp';
    picture.querySelector('img').src = 'assets/' + mode + '.webp';
    scenes.sun.after(picture);
    scenes[mode] = picture;
  }
  try {
    await scenes[mode].querySelector('img').decode();
  } catch {
    if (requested === mode) label.textContent = 'Scene unavailable';
    return;
  }
  if (mode !== requested) return;
  for (const item of modes) {
    item.setAttribute('aria-pressed', item === button);
    if (scenes[item.dataset.mode]) scenes[item.dataset.mode].hidden = item !== button;
  }
  document.documentElement.dataset.style = mode;
  label.textContent = button.title;
}
for (const button of modes) button.addEventListener('click', () => setStyle(button));

// Each project works as a native disclosure until the dialog is available.
const reader = document.querySelector('.reader');
if (reader.showModal) {
  const projects = [...document.querySelectorAll('.project')];
  const pages = reader.querySelector('.pages');
  const notes = projects.map(project => project.querySelector('.notes'));
  let current = 0;

  function showProject(index) {
    current = (index + projects.length) % projects.length;
    const project = projects[current];
    const cover = project.querySelector('.poster').cloneNode(true);
    cover.querySelector('.atmosphere')?.remove();
    cover.querySelector('h3').id = 'reader-title';
    cover.querySelector('img').loading = 'eager';
    pages.replaceChildren(cover, notes[current], project.querySelector('.sources').cloneNode(true));
    reader.querySelector('.pager span').textContent = (current + 1) + ' / ' + projects.length;
    if (!reader.open) reader.showModal();
    reader.scrollTop = 0;
  }

  projects.forEach((project, index) => {
    const summary = project.querySelector('summary');
    const button = document.createElement('button');
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-label', summary.getAttribute('aria-label'));
    button.append(...summary.childNodes);
    project.querySelector('details').replaceWith(button);
    button.addEventListener('click', () => showProject(index));
  });

  reader.querySelector('.dismiss').addEventListener('click', () => reader.close());
  reader.querySelector('.prev').addEventListener('click', () => showProject(current - 1));
  reader.querySelector('.next').addEventListener('click', () => showProject(current + 1));
  reader.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight') showProject(current + 1);
    if (event.key === 'ArrowLeft') showProject(current - 1);
  });
  reader.addEventListener('click', event => {
    if (event.target !== reader) return;
    const rect = reader.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) reader.close();
  });
}

// Use the card's own coordinates so the highlight stays under the pointer.
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  for (const card of document.querySelectorAll('.skill')) {
    card.addEventListener('pointermove', event => {
      if (!motion.matches) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--x', event.clientX - box.left + 'px');
      card.style.setProperty('--y', event.clientY - box.top + 'px');
    });
  }
}

if (motion.matches && 'IntersectionObserver' in window) {
  const arrivals = new IntersectionObserver(entries => {
    let index = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      arrivals.unobserve(element);
      if (element.matches('.project, .pull, .skill, .honors li')) {
        element.style.setProperty('--stagger', Math.min(index++, 4) * 85 + 'ms');
      }
      element.classList.add('arrived');
    }
  }, { threshold: .12 });
  const targets = '.chapter .eyebrow, .chapter h2, .project, .pull, .window, .skill, .stone, .profiles, .honors li';
  for (const element of document.querySelectorAll(targets)) {
    arrivals.observe(element);
  }
}

const header = document.querySelector('header');
let currentSection;
document.addEventListener('click', event => {
  if (!resume.contains(event.target) || event.target.closest('a')) resume.open = false;
});
document.addEventListener('focusin', event => {
  if (!resume.contains(event.target)) resume.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && resume.open) {
    resume.open = false;
    resume.querySelector('summary').focus();
  }
});

// Ease section links only. Wheel, touch and keyboard scrolling stay native.
let scrollFrame;
function cancelScroll() {
  cancelAnimationFrame(scrollFrame);
}
for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate', 'hashchange', 'pagehide']) {
  window.addEventListener(type, cancelScroll, { passive: true });
}
motion.addEventListener('change', cancelScroll);

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !motion.matches || event.defaultPrevented || event.button ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;

  event.preventDefault();
  cancelScroll();
  const from = window.scrollY;
  const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  const top = from + target.getBoundingClientRect().top - padding;
  const distance = Math.max(0, Math.min(top, root.scrollHeight - innerHeight)) - from;
  const duration = Math.min(980, 280 + 12 * Math.sqrt(Math.abs(distance)));
  const start = performance.now();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);

  function move(now) {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    // Quintic smoothstep starts and ends with zero speed and acceleration.
    const progress = t * t * t * (10 + t * (6 * t - 15));
    window.scrollTo({ top: from + distance * progress, behavior: 'instant' });
    if (t < 1 && Math.abs(distance) > 1) {
      scrollFrame = requestAnimationFrame(move);
    } else {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  }
  scrollFrame = requestAnimationFrame(move);
});

const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('main section');
function highlightChapter() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let active = sections[0];
  for (const section of sections) {
    if (!atEnd && section.getBoundingClientRect().top > window.innerHeight * 0.4) break;
    active = section;
  }
  header.classList.toggle('pinned', scrollY > 50);
  if (active === currentSection) return;
  currentSection = active;
  for (const link of navLinks) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlightChapter, { passive: true });
window.addEventListener('resize', highlightChapter);

highlightChapter();

if (navigator.clipboard?.writeText) {
  copyEmail.hidden = false;
  copyEmail.addEventListener('click', async () => {
    const email = document.querySelector('.mail a').textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      statusMessage.textContent = 'Email copied.';
    } catch {
      statusMessage.textContent = 'Select the address above to copy it manually.';
    }
  });
}
