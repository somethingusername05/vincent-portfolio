// Click-to-enlarge for any image with class "zoom", or any link with data-zoom
const box = document.getElementById('lightbox');
if (box) {
  const big = box.querySelector('img');
  const open = (src, alt) => { big.src = src; big.alt = alt || ''; box.classList.add('open'); };
  document.querySelectorAll('img.zoom').forEach(img => img.addEventListener('click', () => open(img.src, img.alt)));
  document.querySelectorAll('[data-zoom]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); open(a.dataset.zoom, a.dataset.alt); }));
  box.addEventListener('click', () => box.classList.remove('open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') box.classList.remove('open'); });
}

// Project filters on the Work page
const filters = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.card');
const count = document.getElementById('count');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === btn));
  const cat = btn.dataset.filter;
  let shown = 0;
  cards.forEach(c => {
    const show = cat === 'all' || c.dataset.cat === cat;
    c.hidden = !show;
    if (show) shown++;
  });
  if (count) count.textContent = shown;
}));
