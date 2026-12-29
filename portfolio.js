const menu = document.querySelector('.mobile-toggle');
const nav = document.getElementById('nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('expanded', open);
}
menu.hidden = false;
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('expanded')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('expanded')) {
    toggleMenu(false);
    menu.focus();
  }
});
const language = document.querySelector('.language');
language.addEventListener('click', () => { language.hash = location.hash; });

const catalog = document.getElementById('catalog');
if (catalog) {
  // Before the portfolio, shared links pointed to these sections at the site root.
  const legacyHash = /^#(sphirits|spirits|armies|cards|modes|devlog|access)$/;
  function openSphiritSection() {
    if (legacyHash.test(location.hash)) {
      location.replace('./sphirit/' + location.search + location.hash);
    }
  }
  openSphiritSection();
  window.addEventListener('hashchange', openSphiritSection);

  const filters = document.querySelector('.filters');
  const more = document.querySelector('.more');
  const count = document.querySelector('.count');
  const cards = Array.from(catalog.children);
  const collapsedText = more.firstChild.textContent;
  const expandedText = document.documentElement.lang === 'en' ? 'Show fewer projects ' : 'Mostrar menos ';
  const limit = 9;

  function display(platform, expanded) {
    let total = 0;
    for (const card of cards) {
      const match = !platform || card.dataset.platform === platform;
      if (match) total++;
      card.hidden = !match || (!expanded && !platform && total > limit);
    }
    filters.hidden = false;
    for (const btn of filters.children) btn.setAttribute('aria-pressed', String(btn.dataset.filter === platform));
    count.textContent = total;
    more.hidden = !!platform || total <= limit;
    more.firstChild.textContent = expanded ? expandedText : collapsedText;
    more.setAttribute('aria-expanded', String(expanded));
    history.replaceState({ platform, expanded }, '');
  }

  const {platform = '', expanded = false} = history.state || {};
  display(platform, expanded);
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) display(button.dataset.filter, button.dataset.filter === '');
  });
  more.addEventListener('click', () => {
    const open = more.getAttribute('aria-expanded') !== 'true';
    display('', open);
    if (open) {
      cards[limit].focus({preventScroll: true});
      cards[limit].scrollIntoView({block: 'nearest'});
    } else {
      filters.firstElementChild.focus({preventScroll: true});
      document.getElementById('projetos').scrollIntoView();
    }
  });
}

for (const card of document.querySelectorAll('.project')) {
  const corners = document.createElement('span');
  corners.className = 'fx fx-br';
  card.append(corners);
}

// Load the local teaser only on intentional hover. Keep the poster on touch devices.
const feature = document.querySelector('#catalog [data-slug="sphirit"]');
if (feature && matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches
    && !navigator.connection?.saveData) {
  const preview = document.createElement('video');
  preview.muted = preview.loop = preview.playsInline = true;
  preview.setAttribute('aria-hidden', 'true');
  preview.addEventListener('playing', () => { preview.hidden = false; });
  let delay;
  feature.addEventListener('pointerenter', () => {
    delay = setTimeout(() => {
      if (!preview.src) {
        preview.hidden = true;
        preview.src = './sphirit/assets/video/sphirit-teaser.mp4';
        feature.querySelector('.cover').append(preview);
      }
      preview.play().catch(() => {});
    }, 450);
  });
  feature.addEventListener('pointerleave', () => {
    clearTimeout(delay);
    preview.pause();
    preview.hidden = true;
  });
}

// The poster doubles as an ordinary external link when embedded playback isn't available.
for (const link of document.querySelectorAll('[data-embed]')) {
  link.addEventListener('click', event => {
    if (location.protocol === 'file:' || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = link.getAttribute('aria-label');
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = link.dataset.embed;
    link.replaceWith(frame);
    frame.focus();
  });
}
for (const strip of document.querySelectorAll('.shots')) {
  const figure = strip.closest('figure');
  const picture = figure.querySelector('.cover img');
  const full = figure.querySelector('.full-shot');
  const shots = [...strip.children];
  function show(index) {
    const shot = shots[index];
    picture.src = shot.href;
    picture.alt = shot.getAttribute('aria-label');
    if (full) full.href = shot.href;
    figure.querySelector('figcaption').textContent = (full ? `${index+1} / ${shots.length} · ` : '') + picture.alt;
    for (const item of shots) item.setAttribute('aria-current', String(item === shot));
  }
  shots.forEach((shot,i) => {
    shot.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      show(i);
    });
    shot.addEventListener('keydown',event => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const next = (i + (event.key === 'ArrowRight' ? 1 : -1) + shots.length) % shots.length;
      show(next);
      shots[next].focus({preventScroll:true});
    });
  });
  if (full) {
    for (const link of document.querySelectorAll('[data-photo]')) {
      link.addEventListener('click', () => show(Number(link.dataset.photo)));
    }
  }
}

// Without JS each collection stays readable as a sequence of articles.
for (const section of document.querySelectorAll('.collection')) {
  const list = section.querySelector('.choices');
  const tabs = [...list.children];
  const panels = [...section.querySelectorAll('.entry')];
  function select(index, focus = false) {
    tabs.forEach((tab,i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    if (focus) tabs[index].focus({preventScroll:true});
  }
  tabs.forEach((tab,i) => {
    const panel = panels[i];
    panel.setAttribute('role','tabpanel');
    panel.setAttribute('aria-labelledby',tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', e => {
      const next = {ArrowLeft:i-1, ArrowRight:i+1, Home:0, End:tabs.length-1}[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select((next+tabs.length)%tabs.length, true);
      document.activeElement.scrollIntoView({block:'nearest'});
    });
  });
  select(0);
  list.hidden = false;
  for (const link of document.querySelectorAll(`[data-choice][href="#${section.id}"]`)) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      select(Number(link.dataset.choice),true);
      location.hash = section.id;
      section.scrollIntoView({block:'start'});
    });
  }
}
