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

if (motion.matches) {
  const arrivals = new IntersectionObserver(entries => {
    let index = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      arrivals.unobserve(element);
      if (element.matches('article, dl > div')) {
        element.style.setProperty('--stagger', Math.min(index++, 3) * 85 + 'ms');
      }
      element.classList.add('arrived');
    }
  });
  for (const element of document.querySelectorAll('.chapter .eyebrow, .chapter h2, article, dl > div, .stat')) {
    arrivals.observe(element);
  }
}

for (const button of document.querySelectorAll('[data-chapters]')) {
  button.addEventListener('click', () => {
    resume.open = false;
    chapters.showModal();
  });
}

chapters.querySelector('.close').addEventListener('click', () => chapters.close());
chapters.addEventListener('click', event => {
  if (event.target.closest('a')) chapters.close();
  if (event.target !== chapters) return;
  const box = chapters.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) chapters.close();
});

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
  for (const link of navLinks) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
const observer = new IntersectionObserver(highlightChapter, {
  rootMargin: '0px 0px -60% 0px'
});
for (const section of sections) observer.observe(section);
observer.observe(document.querySelector('footer'));
window.addEventListener('resize', highlightChapter);
window.addEventListener('scrollend', highlightChapter);
highlightChapter();

if (navigator.clipboard?.writeText) {
  copyEmail.hidden = false;
  copyEmail.addEventListener('click', async () => {
    const email = document.querySelector('a[href^="mailto:"]').textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      statusMessage.textContent = 'Email copied.';
    } catch {
      statusMessage.textContent = 'Select the address above to copy it manually.';
    }
  });
}
