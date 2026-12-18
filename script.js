const chapters = document.querySelector('dialog');
const resume = document.querySelector('.resume');
const copyEmail = document.querySelector('.copy');
const statusMessage = document.querySelector('.status');

document.body.classList.add('js');

const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const opening = document.querySelector('.opening');
if (document.documentElement.classList.contains('opening-active')) {
  const listeners = new AbortController();
  function finishOpening() {
    listeners.abort();
    document.documentElement.classList.remove('opening-active');
  }

  for (const type of ['pointerdown', 'keydown', 'scroll', 'pagehide']) {
    window.addEventListener(type, finishOpening, { passive: true, signal: listeners.signal });
  }
  motion.addEventListener('change', finishOpening, { signal: listeners.signal });
  opening.addEventListener('animationend', event => {
    if (event.animationName === 'finish') finishOpening();
  }, { signal: listeners.signal });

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

const motes = document.querySelector('.motes');
function scatterLight() {
  motes.replaceChildren();
  if (!motion.matches) return;
  for (let i = 0; i < 18; i++) {
    const mote = document.createElement('i');
    const edge = 4 + Math.random() * 29;
    mote.style.left = (i % 2 ? edge : 100 - edge) + '%';
    mote.style.top = (60 + Math.random() * 40) + '%';
    mote.style.setProperty('--start', Math.random() * 1.35 + 's');
    mote.style.setProperty('--time', 2 + Math.random() * 1.5 + 's');
    mote.style.setProperty('--dx', Math.random() * 100 - 50 + 'px');
    motes.append(mote);
  }
}
scatterLight();

// Decode the selected illustration off-screen. Keep the current one on failure.
const modes = document.querySelectorAll('[data-mode]');
const label = document.querySelector('.modes span');
const scenes = { sun: document.querySelector('.scene') };
let requested = 'sun';
async function setStyle(button) {
  const mode = requested = button.dataset.mode;
  if (!scenes[mode]) {
    const picture = scenes.sun.cloneNode(true);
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
  scatterLight();
}
for (const button of modes) button.addEventListener('click', () => setStyle(button));

// One project stays expanded. Without scripting, all three remain readable.
const projects = [...document.querySelectorAll('.project')];
function selectProject(selected) {
  for (const project of projects) {
    const active = selected === project;
    const button = project.querySelector('button');
    button.setAttribute('aria-expanded', active);
    button.setAttribute('aria-disabled', active);
    project.classList.toggle('active', active);
    project.querySelector('.notes').hidden = !active;
    if (!active) project.querySelector('details').open = false;
  }
}
function projectFromHash() {
  return projects.find(project => '#' + project.id === location.hash);
}
selectProject(projectFromHash() || projects[0]);
window.addEventListener('hashchange', () => {
  const target = projectFromHash();
  if (target) selectProject(target);
});
for (const project of projects) {
  project.querySelector('button').addEventListener('click', () => {
    if (project.classList.contains('active')) return;
    selectProject(project);
    if (matchMedia('(max-width:840px)').matches || project.getBoundingClientRect().top < 60) {
      project.scrollIntoView({ block: 'start' });
    }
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
      if (element.matches('.skill, .honors li')) {
        element.style.setProperty('--stagger', Math.min(index++, 4) * 85 + 'ms');
      }
      element.classList.add('arrived');
    }
  }, { threshold: .12 });
  const targets = '.chapter .eyebrow, .chapter h2, .gallery, .window, .skill, .stone, .profiles, .honors li';
  for (const element of document.querySelectorAll(targets)) {
    arrivals.observe(element);
  }
}

document.querySelector('.menu').addEventListener('click', () => {
  resume.open = false;
  chapters.showModal();
});

chapters.querySelector('.close').addEventListener('click', () => chapters.close());
chapters.addEventListener('click', event => {
  if (event.target.closest('a')) chapters.close();
});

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
