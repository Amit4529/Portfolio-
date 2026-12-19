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

// Upgrade the HTML dialog without restarting its fade or reopening it
// if the visitor already entered via the native form while JS loaded.
if (opening.open) {
  opening.removeAttribute('open');
  if ((!location.hash || location.hash === '#home') && motion.matches &&
      performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
    opening.showModal?.();
  }
}

if (opening.open) {
  // Fragment navigation can move focus out of the dialog after showModal().
  if (location.hash === '#home') {
    window.addEventListener('pageshow', () => {
      if (opening.open && !opening.contains(document.activeElement)) {
        opening.querySelector('button').focus({ preventScroll: true });
      }
    }, { once: true });
  }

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

// The same articles drive the scrollable row, its position and the reader.
const gallery = document.querySelector('.gallery');
const projects = [...gallery.querySelectorAll('.project')];
const projectNumber = n => String(n).padStart(2, '0');

function setupGallery() {
  const track = gallery.querySelector('.project-track');
  const controls = document.querySelector('.gallery-controls');
  const earlier = controls.querySelector('.earlier');
  const later = controls.querySelector('.later');
  const steel = controls.querySelector('.steel');
  const range = controls.querySelector('.range');
  controls.querySelector('.total').textContent = '/ ' + projectNumber(projects.length);

  let step, visible, limit, first, target;
  let slide, progress, drag;
  let scrolling;
  const clamp = x => Math.max(0, Math.min(limit * step, x));
  const translate = x => 'translate3d(' + x + 'px,0,0)';
  const fill = x => 'scaleX(' + (x / step + visible) / projects.length + ')';

  function update() {
    if (slide || drag) return;
    const x = clamp(gallery.scrollLeft);
    steel.style.transform = fill(x);
    const index = Math.round(x / step);
    if (index === first) return;
    first = index;
    const end = projectNumber(first + visible);
    range.textContent = visible === 1 ? end : projectNumber(first + 1) + ' – ' + end;
    earlier.setAttribute('aria-disabled', first === 0);
    later.setAttribute('aria-disabled', first === limit);
  }

  // Measure the rendered position only when changing direction or taking over.
  function position() {
    return clamp(gallery.getBoundingClientRect().left - track.getBoundingClientRect().left);
  }

  function cancelAnimations() {
    slide?.cancel();
    progress?.cancel();
    slide = progress = target = undefined;
  }

  function settle(x) {
    cancelAnimations();
    track.style.transform = '';
    gallery.scrollLeft = x;
    gallery.classList.remove('gliding', 'dragging');
    update();
  }

  function measure() {
    const columns = Number(getComputedStyle(gallery).getPropertyValue('--columns'));
    visible = Math.min(projects.length, columns);
    limit = projects.length - visible;
    step = (gallery.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap)) / columns;
    controls.hidden = !limit;
    first = undefined;
    if (drag) {
      drag = undefined;
      settle(clamp(Math.round(gallery.scrollLeft / step) * step));
    } else if (slide) settle(clamp(target * step));
    else update();
  }

  // Animate one track and its indicator on the compositor. Commit native
  // scroll only once at rest, keeping focus, touch and fragment links native.
  function go(index, release = false) {
    const from = position();
    cancelAnimations();
    target = Math.max(0, Math.min(limit, index));
    // End on a physical pixel so native scroll rounding doesn't nudge the
    // artwork back by a fraction of a pixel when the transform comes off.
    const scale = window.devicePixelRatio || 1;
    const to = Math.round(target * step * scale) / scale;
    const distance = Math.abs(to - from);
    if (!motion.matches || !track.animate || distance < 1) {
      settle(to);
      return;
    }
    const base = gallery.scrollLeft;
    gallery.classList.add('gliding');
    const options = {
      duration: Math.min(610, (release ? 155 : 250) + 205 * Math.sqrt(distance / step)),
      easing: release ? 'cubic-bezier(.21,.56,.27,1)' : 'cubic-bezier(.35,.05,.24,1)',
      fill: 'both'
    };
    slide = track.animate({ transform: [translate(base - from), translate(base - to)] }, options);
    progress = steel.animate({ transform: [fill(from), fill(to)] }, options);
    slide.onfinish = event => {
      if (slide === event.target) settle(to);
    };
  }

  function interrupt() {
    if (slide) settle(position());
  }

  earlier.addEventListener('click', () => go((target ?? first) - 1));
  later.addEventListener('click', () => go((target ?? first) + 1));
  gallery.addEventListener('scroll', () => {
    // Don't fire each card's hover effect as it passes under a still pointer.
    if (!scrolling) gallery.classList.add('scrolling');
    clearTimeout(scrolling);
    scrolling = setTimeout(() => {
      scrolling = undefined;
      gallery.classList.remove('scrolling');
    }, 120);
    update();
  }, { passive: true });
  gallery.addEventListener('wheel', event => {
    if (event.deltaX || event.shiftKey) interrupt();
  }, { passive: true });
  motion.addEventListener('change', () => { if (slide) settle(target * step); });
  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Tab') return interrupt();
    const index = projects.indexOf(event.target.closest('.project'));
    const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: projects.length - 1 }[event.key];
    if (!Number.isInteger(next)) return;
    event.preventDefault();
    projects[next]?.querySelector('button,summary').focus({ preventScroll: true });
    const start = target ?? first;
    if (next < start) go(next);
    if (next >= start + visible) go(next - visible + 1);
  });

  // Let the browser handle touch and trackpad momentum. Mouse dragging
  // follows the pointer directly, without a separate easing loop.
  gallery.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button || event.target.closest('a')) {
      interrupt();
      return;
    }
    const left = position();
    const base = gallery.scrollLeft;
    if (slide) {
      cancelAnimations();
      track.style.transform = translate(base - left);
      steel.style.transform = fill(left);
    }
    drag = { id: event.pointerId, start: event.clientX, left, base, x: left };
  });
  gallery.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId || !event.buttons) return;
    const dx = drag.start - event.clientX;
    if (!gallery.hasPointerCapture(event.pointerId)) {
      if (Math.abs(dx) < 5) return;
      gallery.setPointerCapture(event.pointerId);
      gallery.classList.add('dragging', 'gliding');
    }
    drag.x = clamp(drag.left + dx);
    track.style.transform = translate(drag.base - drag.x);
    steel.style.transform = fill(drag.x);
  });
  function release(event) {
    if (drag?.id !== event.pointerId) return;
    const { left, x } = drag;
    drag = undefined;
    if (!gallery.classList.contains('gliding')) return;
    gallery.classList.remove('dragging');
    const delta = x - left;
    let index = Math.round(x / step);
    if (Math.abs(delta) > 36 && index === Math.round(left / step)) index += Math.sign(delta);
    go(index, true);
  }
  window.addEventListener('pointerup', release);
  gallery.addEventListener('pointercancel', release);
  gallery.addEventListener('lostpointercapture', release);
  measure();
  if (window.ResizeObserver) new ResizeObserver(measure).observe(gallery);
  else window.addEventListener('resize', measure);
}
if (projects.length) setupGallery();

// Each project works as a native disclosure until the dialog is available.
const reader = document.querySelector('.reader');
if (reader.showModal) {
  const pages = reader.querySelector('.pages');
  const notes = projects.map(project => project.querySelector('.notes'));
  let current = 0;

  function showProject(index) {
    current = (index + projects.length) % projects.length;
    const project = projects[current];
    const cover = project.querySelector('.poster').cloneNode(true);
    cover.querySelector('.atmosphere')?.remove();
    cover.querySelector('h3').id = 'reader-title';
    cover.querySelector('.issue').textContent = projectNumber(current + 1);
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
      if (element.matches('.pull, .skill, .honors li')) {
        element.style.setProperty('--stagger', Math.min(index++, 4) * 85 + 'ms');
      }
      element.classList.add('arrived');
    }
  }, { threshold: .12 });
  // Reveal the row once so cards are ready as soon as they slide into view.
  projects.slice(0, 3).forEach((card, index) => card.style.setProperty('--stagger', index * 85 + 'ms'));
  const targets = '.chapter .eyebrow, .chapter h2, .gallery, .pull, .window, .skill, .stone, .profiles, .honors li';
  for (const element of document.querySelectorAll(targets)) {
    arrivals.observe(element);
  }
}

const header = document.querySelector('header');
let currentSection;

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

const navLinks = document.querySelectorAll('nav a[href^="#"]');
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
