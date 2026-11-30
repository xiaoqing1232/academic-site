(() => {
  'use strict';

  const mobile = window.matchMedia('(max-width: 760px)');
  const menu = document.querySelector('[data-menu]');
  const nav = document.getElementById('site-nav');
  if (menu && nav) {
    document.documentElement.classList.add('nav-enhanced');
    const icon = menu.querySelector('span');
    const setMenu = (open) => {
      menu.hidden = !mobile.matches;
      nav.hidden = mobile.matches && !open;
      menu.setAttribute('aria-expanded', String(mobile.matches && open));
      icon.textContent = open ? '−' : '+';
    };
    setMenu(false);
    menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
    mobile.addEventListener?.('change', () => {
      const active = document.activeElement;
      setMenu(false);
      if (mobile.matches && nav.contains(active)) menu.focus();
      else if (!mobile.matches && active === menu) nav.querySelector('a')?.focus();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || menu.getAttribute('aria-expanded') !== 'true') return;
      setMenu(false);
      menu.focus();
    });
  }

  const plainClick = (event) => !event.defaultPrevented && event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
  const hashId = () => {
    try { return decodeURIComponent(window.location.hash.slice(1)); }
    catch { return ''; }
  };

  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const list = group.querySelector('[data-tab-list]');
    const tabs = Array.from(list.querySelectorAll('[data-lens]'));
    const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));
    if (tabs.length < 2 || panels.some((panel) => !panel || !group.contains(panel))) return;
    list.setAttribute('role', 'tablist');
    tabs.forEach((tab, index) => {
      tab.id = `research-tab-${index + 1}`;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panels[index].id);
      panels[index].setAttribute('role', 'tabpanel');
      panels[index].setAttribute('aria-labelledby', tab.id);
      panels[index].tabIndex = 0;
    });
    const display = (index, focus = false) => {
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      if (focus) tabs[index].focus();
    };
    const showFromLocation = () => {
      const i = panels.findIndex((panel) => panel.id === hashId());
      if (i >= 0) display(i);
      return i >= 0;
    };
    if (!showFromLocation()) display(0);
    window.addEventListener('hashchange', showFromLocation);
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', (event) => {
        if (!plainClick(event)) return;
        event.preventDefault();
        display(i);
      });
      tab.addEventListener('keydown', (event) => {
        let selected;
        if (event.key === 'ArrowRight') selected = (i + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') selected = (i - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') selected = 0;
        else if (event.key === 'End') selected = tabs.length - 1;
        else if (event.key === ' ') selected = i;
        else return;
        event.preventDefault();
        display(selected, true);
      });
    });
  });

  const collection = document.querySelector('[data-collection]');
  if (collection) {
    const bar = collection.querySelector('[data-filter-bar]');
    const options = Array.from(bar.querySelectorAll('[data-filter]'));
    const projects = Array.from(collection.querySelectorAll('[data-project]'));
    const status = bar.querySelector('[data-filter-status]');
    const display = (type) => {
      let visible = 0;
      projects.forEach((project) => {
        project.hidden = type !== 'all' && project.dataset.project !== type;
        if (!project.hidden) visible++;
      });
      options.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === type)));
      status.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
    };
    const reveal = (id) => {
      const project = projects.find((candidate) => candidate.id === id);
      if (!project) return;
      if (project.hidden) display('all');
      project.querySelector('details').open = true;
      return project;
    };
    options.forEach((button) => button.addEventListener('click', () => display(button.dataset.filter)));
    document.querySelectorAll('.project-map a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (plainClick(event)) reveal(link.hash.slice(1));
      });
    });
    window.addEventListener('hashchange', () => {
      const target = reveal(hashId());
      if (target) target.scrollIntoView({ block: 'start' });
    });
    bar.hidden = false;
    display('all');
    reveal(hashId());
  }

  // A link to a single blueprint stage should show its contents on arrival.
  const revealStage = () => {
    const stage = document.getElementById(hashId());
    if (stage?.matches('details.stage')) stage.open = true;
  };
  revealStage();
  window.addEventListener('hashchange', revealStage);

  const anchors = Array.from(document.querySelectorAll('.section-nav a[href^="#"]'));
  if (anchors.length) {
    const updateCurrent = () => anchors.forEach((anchor) => {
      if (anchor.hash.slice(1) === hashId()) anchor.setAttribute('aria-current', 'location');
      else anchor.removeAttribute('aria-current');
    });
    updateCurrent();
    window.addEventListener('hashchange', updateCurrent);
  }

  const gallery = document.querySelector('[data-gallery]');
  if (typeof gallery?.showModal === 'function') {
    const image = gallery.querySelector('[data-gallery-image]');
    const caption = gallery.querySelector('[data-gallery-caption]');
    const source = gallery.querySelector('[data-gallery-source]');
    const title = gallery.querySelector('h2');
    const close = gallery.querySelector('[data-close]');
    let trigger;
    document.querySelectorAll('a[data-figure]').forEach((link) => link.addEventListener('click', (event) => {
      if (!plainClick(event) || gallery.open) return;
      const thumbnail = link.querySelector('img');
      if (!thumbnail) return;
      trigger = link;
      image.src = link.href;
      image.alt = thumbnail.alt;
      source.href = link.href;
      const figure = link.closest('figure')?.querySelector('figcaption');
      caption.textContent = figure ? Array.from(figure.childNodes).map((node) => node.textContent.trim()).filter(Boolean).join(' · ') : '';
      title.textContent = (link.getAttribute('aria-label') ?? 'Source figure').replace(/^Enlarge (the )?/, '').replace(/^./, (char) => char.toUpperCase());
      gallery.showModal();
      event.preventDefault();
      close.focus();
    }));
    close.addEventListener('click', () => gallery.close());
    gallery.addEventListener('close', () => {
      if (gallery.open) return;
      trigger?.focus({ preventScroll: true });
      trigger = undefined;
      image.removeAttribute('src');
      source.removeAttribute('href');
    });
  }

  const print = document.querySelector('[data-print]');
  if (print) {
    print.hidden = false;
    print.addEventListener('click', () => window.print());
  }

  const copy = document.querySelector('[data-copy]');
  const citation = document.querySelector('[data-citation]');
  if (copy && citation) {
    const status = document.querySelector('[data-copy-status]');
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(citation.textContent.trim());
        status.textContent = 'Citation copied.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(citation);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Citation selected. Use your browser’s copy command.';
      }
    });
  }
})();
