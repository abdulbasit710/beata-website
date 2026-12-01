const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.primary-nav');
if (menuButton && menu) {
  const closeMenu = () => { menu.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open menu'); };
  menuButton.addEventListener('click', () => { const open = menu.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); menuButton.focus(); } });
}

for (const tablist of document.querySelectorAll('[role="tablist"]')) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const activate = (index, focus = false) => {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focus) tabs[index].focus();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(index));
    tab.addEventListener('keydown', event => {
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault(); activate(next, true);
    });
  });
}

const contactForm = document.getElementById('contact-form');
if (contactForm) contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const fields = new FormData(contactForm);
  const message = `To: Nieckarz Studio\nSubject: ${fields.get('topic')}\nFrom: ${fields.get('name')} <${fields.get('email')}>\n\n${fields.get('message')}`;
  const status = document.getElementById('contact-status');
  try {
    await navigator.clipboard.writeText(message);
    status.textContent = 'Your message is copied. It has not been sent.';
  } catch {
    const draft = document.getElementById('contact-draft');
    const draftText = document.getElementById('contact-draft-text');
    draft.hidden = false;
    draftText.value = message;
    draftText.focus();
    draftText.select();
    status.textContent = 'Copy is unavailable here. Your complete draft is selected below for manual copying.';
  }
});

const artCards = [...document.querySelectorAll('.art-card')];
const artDialog = document.getElementById('gallery-lightbox');
if (artCards.length && artDialog) {
  const image = document.getElementById('gallery-lightbox-image');
  const caption = document.getElementById('gallery-lightbox-caption');
  let current = 0;
  let origin;
  const show = index => {
    current = (index + artCards.length) % artCards.length;
    const source = artCards[current].querySelector('img');
    image.src = source.src;
    image.alt = source.alt;
    caption.textContent = source.alt;
  };
  artCards.forEach((card, index) => card.addEventListener('click', () => {
    origin = card;
    show(index);
    artDialog.showModal();
    artDialog.querySelector('.lightbox-close').focus();
  }));
  artDialog.querySelector('.lightbox-close').addEventListener('click', () => artDialog.close());
  artDialog.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
  artDialog.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));
  artDialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
  });
  artDialog.addEventListener('click', event => { if (event.target === artDialog) artDialog.close(); });
  artDialog.addEventListener('close', () => origin?.focus());
}

const readerCopy = document.getElementById('reader-copy');
document.querySelectorAll('[data-reflection-prompt]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-reflection-prompt]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  const field = document.getElementById('reader-note');
  field.placeholder = button.dataset.reflectionPrompt;
  field.focus();
}));
if (readerCopy) readerCopy.addEventListener('click', async () => {
  const value = document.getElementById('reader-note').value.trim();
  const status = document.getElementById('reader-status');
  if (!value) { status.textContent = 'Write a reflection first.'; return; }
  try { await navigator.clipboard.writeText(value); status.textContent = 'Reflection copied to clipboard.'; }
  catch { status.textContent = 'Copy is unavailable here. Select your text to copy it.'; }
});
