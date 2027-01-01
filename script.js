// Click-to-enlarge for any image with class "zoom"
const box = document.getElementById('lightbox');
if (box) {
  const big = box.querySelector('img');
  document.querySelectorAll('img.zoom').forEach(img => img.addEventListener('click', () => { big.src = img.src; big.alt = img.alt; box.classList.add('open'); }));
  box.addEventListener('click', () => box.classList.remove('open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') box.classList.remove('open'); });
}

// Anything below the first screen rises in once, as it is reached or scrolled past
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rise = [...document.querySelectorAll('.card, .choices a, .choose h2, .panel, .photo, .flow-side, #flow')];
if (!still) {
  let wait = rise.filter(el => el.getBoundingClientRect().top > innerHeight);
  wait.forEach(el => el.classList.add('pre'));
  const show = () => {
    const end = innerHeight + scrollY > document.documentElement.scrollHeight - 4;
    const now = wait.filter(el => end || el.getBoundingClientRect().top < innerHeight * .92);
    now.forEach((el, i) => { el.style.setProperty('--wait', Math.min(i, 3) * 80 + 'ms'); el.classList.add('in'); });
    wait = wait.filter(el => !now.includes(el));
  };
  addEventListener('scroll', show, { passive: true });
  addEventListener('resize', show);
}

// Search, filters and views on the Work page
const search = document.querySelector('.search');
if (search) {
  const grid = document.querySelector('.grid');
  const cards = [...grid.querySelectorAll('.card')];
  const input = search.querySelector('input'), topic = search.querySelector('select');
  const types = [...document.querySelectorAll('[data-type]')], views = [...document.querySelectorAll('[data-view]')];
  const found = document.querySelector('.found');
  const words = cards.map(c => (c.textContent + ' ' + (c.dataset.k || '')).toLowerCase());
  const state = { type: 'all', view: 'gallery' };

  const draw = () => {
    const ask = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    cards.forEach((c, i) => {
      const show = (state.type === 'all' || c.dataset.cat.split(' ').includes(state.type)) && (!topic.value || c.querySelector('.topic').textContent === topic.value) && ask.every(w => words[i].includes(w));
      c.hidden = !show;
      if (show) n++;
    });
    types.forEach(b => b.setAttribute('aria-pressed', b.dataset.type === state.type));
    views.forEach(b => b.setAttribute('aria-pressed', b.dataset.view === state.view));
    grid.classList.toggle('table', state.view === 'table');
    grid.hidden = !n;
    const on = !!(ask.length || topic.value);
    search.classList.toggle('on', on);
    search.querySelector('button').setAttribute('aria-label', on ? 'Clear search' : 'Search');
    found.hidden = !on && state.type === 'all';
    found.textContent = n ? n + (n === 1 ? ' project' : ' projects') : 'No projects match. Try another word or topic.';
    const q = new URLSearchParams();
    if (state.type !== 'all') q.set('type', state.type);
    if (state.view !== 'gallery') q.set('view', state.view);
    history.replaceState(null, '', location.pathname + (q.size ? '?' + q : ''));
  };
  // Filtering glides cards to their new places; changing view is a plain fade
  const glide = (move = true) => {
    document.querySelectorAll('.card.pre').forEach(c => c.classList.remove('pre', 'in'));
    if (still || !document.startViewTransition) return draw();
    if (move) cards.forEach((c, i) => c.style.viewTransitionName = 'card-' + i);
    const t = document.startViewTransition(draw);
    t.ready.catch(() => {});
    t.finished.catch(() => {}).finally(() => cards.forEach(c => c.style.viewTransitionName = ''));
  };

  const start = new URLSearchParams(location.search);
  if (types.some(b => b.dataset.type === start.get('type'))) state.type = start.get('type');
  if (start.get('view') === 'table') state.view = 'table';
  draw();

  types.forEach(b => b.addEventListener('click', () => { state.type = b.dataset.type; glide(); }));
  views.forEach(b => b.addEventListener('click', () => { state.view = b.dataset.view; glide(false); }));
  topic.addEventListener('change', () => glide());
  input.addEventListener('input', () => { document.querySelectorAll('.card.pre').forEach(c => c.classList.remove('pre', 'in')); draw(); });
  search.addEventListener('submit', e => {
    e.preventDefault();
    if (e.submitter && search.classList.contains('on')) { input.value = topic.value = ''; glide(); }
    input.focus();
  });
}
