const chapters = document.querySelector('dialog');
const resume = document.querySelector('.resume');
const copyEmail = document.querySelector('.copy');
const statusMessage = document.querySelector('.status');

document.body.classList.add('js');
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
