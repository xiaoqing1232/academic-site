(() => {
  'use strict';

  const header = document.querySelector('[data-header]');
  const toggle = header?.querySelector('.menu-toggle');
  const nav = header?.querySelector('.main-nav');
  if (toggle && nav) {
    const compact = window.matchMedia('(max-width: 650px)');
    const sign = toggle.querySelector('span');
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      sign.textContent = open ? '−' : '+';
      nav.hidden = compact.matches && !open;
    };
    const sync = () => {
      const focusWasInMenu = nav.contains(document.activeElement);
      const focusWasOnToggle = document.activeElement === toggle;
      toggle.hidden = !compact.matches;
      setOpen(false);
      if (compact.matches && focusWasInMenu) toggle.focus();
      if (!compact.matches && focusWasOnToggle) nav.querySelector('a')?.focus();
    };
    header.classList.add('enhanced-nav');
    sync();
    compact.addEventListener('change', sync);
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    header.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && compact.matches && !nav.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.addEventListener('click', (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!compact.matches || !anchor || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      setOpen(false);
      document.getElementById(anchor.hash.slice(1))?.focus({ preventScroll: true });
    });
  }

  document.querySelectorAll('[data-print]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => window.print());
  });

  document.querySelectorAll('[data-copy]').forEach((button) => {
    const source = document.querySelector(button.dataset.copy);
    const status = button.parentElement.querySelector('[data-copy-status]');
    if (!source || !status) return;
    let reset;
    const initialLabel = button.textContent;
    button.hidden = false;
    button.addEventListener('click', async () => {
      clearTimeout(reset);
      let copied = false;
      const text = source.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        const selection = window.getSelection();
        if (selection) {
          const range = document.createRange();
          range.selectNodeContents(source);
          selection.removeAllRanges();
          selection.addRange(range);
          try { copied = document.execCommand('copy'); } catch { /* Leave text selected for manual copying. */ }
          if (copied) selection.removeAllRanges();
        }
      }
      button.textContent = copied ? 'Copied' : 'Text selected';
      status.textContent = copied ? 'Citation copied to the clipboard.' : 'Citation selected. Use your device’s copy command.';
      reset = window.setTimeout(() => { button.textContent = initialLabel; }, 2400);
    });
  });

  const gallery = document.querySelector('[data-gallery]');
  if (typeof gallery?.showModal === 'function') {
    const galleryImage = gallery.querySelector('[data-gallery-image]');
    const galleryCaption = gallery.querySelector('[data-gallery-caption]');
    const galleryOriginal = gallery.querySelector('[data-gallery-original]');
    const galleryTitle = gallery.querySelector('#artifact-dialog-title');
    const closeFigure = gallery.querySelector('[data-gallery-close]');
    let currentTrigger;
    document.querySelectorAll('[data-figure]').forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || gallery.open) return;
        const thumb = trigger.querySelector('img');
        const caption = trigger.closest('figure')?.querySelector('figcaption');
        if (!thumb || !caption) return;
        currentTrigger = trigger;
        galleryImage.src = trigger.href;
        galleryImage.alt = thumb.alt;
        galleryOriginal.href = trigger.href;
        galleryCaption.replaceChildren(...Array.from(caption.childNodes, (node) => node.cloneNode(true)));
        galleryTitle.textContent = trigger.getAttribute('aria-label')?.replace(/^View larger:\s*/, '') || 'Portfolio figure';
        gallery.showModal();
        event.preventDefault();
        closeFigure.focus();
      });
    });
    closeFigure.addEventListener('click', () => gallery.close());
    gallery.addEventListener('close', () => {
      galleryImage.removeAttribute('src');
      galleryOriginal.removeAttribute('href');
      currentTrigger?.focus({ preventScroll: true });
      currentTrigger = undefined;
    });
  }

  // Default GitHub Pages addresses identify the site repository without any setup or API calls.
  const pagesHost = /^([a-z0-9][a-z0-9-]{0,38})\.github\.io$/i.exec(window.location.hostname);
  if (pagesHost && /^https?:$/.test(window.location.protocol)) {
    const owner = pagesHost[1];
    const firstSegment = window.location.pathname.split('/')[1];
    const isRootPage = /^(?:index|thesis|portfolio|cv)\.html$/i.test(firstSegment);
    const repo = !isRootPage && /^[a-z0-9_.-]{1,100}$/i.test(firstSegment) && firstSegment !== '.' && firstSegment !== '..'
      ? firstSegment
      : `${owner}.github.io`;
    document.querySelectorAll('[data-github-source]').forEach((anchor) => {
      anchor.href = `https://github.com/${owner}/${repo}`;
      anchor.hidden = false;
    });
  }
})();
