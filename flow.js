// "Why I made them" graph on the Work page: reason -> project -> lesson
(() => {
  const svg = document.getElementById('flow'), panel = document.getElementById('flow-detail'), list = document.getElementById('flow-list');
  if (!svg) return;

  const REASONS = [['To see who', 'pays the price'], ['To test what', 'people assume'], ['To help a', 'manager decide'], ['To make sense', 'of the news']];
  const LESSONS = ['Follow the money', 'Choose the measure', 'Test a claim', 'Build a model', 'Build a dashboard', 'Read a market'];
  // name, reason, main lesson, why I did it, what I learned, how it helped me
  const P = [
    ['Retail Food Group', 0, [0], 'To find who paid for the high margins.', 'Profit can come at a partner’s expense.', 'I read company filings with more care.'],
    ['Card surcharge ban', 0, [0], 'To follow the card fee after the ban.', 'The cost did not go away. It moved.', 'I can trace a fee through to a margin.'],
    ['Waste in Australia', 0, [1], 'To see where our waste goes and who pays.', 'Less reported landfill is not always less waste.', 'I question a number that looks good.'],
    ['Disability costs', 0, [1], 'To ask what disability costs a household.', 'What nobody measures is easy to ignore.', 'I can bring 75 studies into one picture.'],
    ['Who broke the planet', 0, [1], 'To ask who is responsible for the carbon.', 'The answer changes with how you count.', 'I ask what a number is counting.'],
    ['Co-operative sector', 1, [1], 'To ask who a Top 100 list leaves out.', 'A ranking only shows what it counts.', 'I can turn an index into a dashboard.'],
    ['Multiple-choice tricks', 1, [2], 'To check if the tricks students share work.', 'Picking C is no better than guessing.', 'I can test a belief on real data.'],
    ['The water is rising', 1, [2], 'To test if AI is behind the cyber attacks.', 'Most breaches still used old weaknesses.', 'I check the easy answer before I repeat it.'],
    ['Best cinema seat', 1, [3], 'After a film, to find the best seat.', 'The biggest view is not the comfiest.', 'I can explain a model with visuals.'],
    ['Hillview Heritage Hub', 2, [3], 'To test if a heritage site can pay its way.', 'A plan can pass and still be thin.', 'I can build a model and stress it.'],
    ['Sydney transport', 2, [4], 'To see how Sydney travels, mode by mode.', 'Trips, fares and satisfaction belong together.', 'I can build KPIs a manager can use.'],
    ['Ecommerce sales', 2, [4], 'To see where sales and profit come from.', 'Sales and profit need reading together.', 'I can turn raw orders into a report.'],
    ['Strait of Hormuz', 3, [5], 'To see what closing one strait does.', 'The price gap said more than the price.', 'I look for the signal behind a headline.'],
    ['Housing downturn', 3, [5], 'To see why homes stay unaffordable.', 'Falling prices do not fix a shortage.', 'I can turn a market into a clear brief.'],
    ['Built Ahead of Belief', 3, [5], 'To see if AI spending matches revenue.', 'Spending can run far ahead of income.', 'I can read cash flow and debt together.'],
  ];
  const HEADS = ['Why I did it', 'What I learned', 'How it helped me'];
  const answers = p => HEADS.map((t, i) => `<div><dt>${t}</dt><dd>${p[3 + i]}</dd></div>`).join('');

  // Phones: the same content as a list that opens on tap
  list.innerHTML = REASONS.map((r, g) => `<div style="--c:var(--f${g})"><h3>${r.join(' ')}</h3>${P.filter(p => p[1] === g).map(p => `<details><summary>${p[0]}</summary><dl>${answers(p)}</dl></details>`).join('')}</div>`).join('');

  // Drawn in real pixels, so it fills whatever width and height it is given
  let kept = '', shown = 12, light;
  const draw = () => {
  const W = svg.clientWidth;
  if (!W) return;
  const H = Math.max(580, Math.min(W > 1500 ? 860 : 700, innerHeight - 200)), fs = W > 1500 ? 20 : W > 1150 ? 17 : W > 900 ? 16 : 14;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.style.height = H + 'px';
  svg.style.setProperty('--fs', fs + 'px');
  const HEAD = 44, SPLIT = 16, step = (H - HEAD - SPLIT * 3 - 2) / 14.8;
  const BOX = step * .8, LEFT = step * .47, RIGHT = LEFT, boxW = fs * 12.9;
  const x0 = fs * 8.2 + 16, x3 = W - fs * 10.2 - 18, free = x3 - x0 - boxW;
  const X = [x0, x0 + free * .43, x0 + free * .43 + boxW, x3];
  const mid = i => HEAD + BOX / 2 + i * step + P[i][1] * SPLIT;
  const line = (x0, a, x1, b) => { const m = (x0 + x1) / 2; return `M${x0} ${a}C${m} ${a} ${m} ${b} ${x1} ${b}`; };
  const ribbon = (x0, a, x1, b, h0, h1) => { const m = (x0 + x1) / 2; return `${line(x0, a, x1, b)}V${b + h1}C${m} ${b + h1} ${m} ${a + h0} ${x0} ${a + h0}Z`; };
  const groups = REASONS.map((_, g) => { const a = P.map((_, i) => i).filter(i => P[i][1] === g); return { a, y: (mid(a[0]) + mid(a[a.length - 1]) - a.length * LEFT) / 2 }; });
  const size = LESSONS.map((_, l) => P.filter(p => p[2].includes(l)).length * RIGHT);
  // Each lesson sits level with its own projects, so no lines cross
  const lessonY = LESSONS.map((_, l) => { const m = P.map((p, i) => [p, mid(i)]).filter(([p]) => p[2].includes(l)).map(([, y]) => y); return (m[0] + m[m.length - 1] - size[l]) / 2; }), used = LESSONS.map(() => 0);

  let h = '<defs>' + REASONS.map((_, g) => [[0, X[0], X[1], .8, .25], [1, X[2], X[3], .25, .75]].map(q =>
    `<linearGradient id="fl${q[0]}${g}" gradientUnits="userSpaceOnUse" x1="${q[1]}" x2="${q[2]}" y1="0" y2="0"><stop offset="0" style="stop-color:var(--f${g});stop-opacity:${q[3]}"/><stop offset="1" style="stop-color:var(--f${g});stop-opacity:${q[4]}"/></linearGradient>`).join('')).join('') + '</defs>';
  h += `<text class="head" x="${X[0] - 16}" y="18" text-anchor="end">Why I did it</text><text class="head" x="${(X[1] + X[2]) / 2}" y="18" text-anchor="middle">Project</text><text class="head" x="${X[3] + 18}" y="18">What I learned</text>`;
  P.forEach((p, i) => {
    const g = p[1], a = groups[g].y + groups[g].a.indexOf(i) * LEFT, k = BOX / p[2].length;
    h += `<g class="path"><path d="${ribbon(X[0], a, X[1], mid(i) - BOX / 2, LEFT, BOX)}" fill="url(#fl0${g})"/>`;
    p[2].forEach((l, j) => {
      const b = lessonY[l] + used[l]++ * RIGHT, t = mid(i) - BOX / 2 + j * k;
      h += `<path d="${ribbon(X[2], t, X[3], b, k, RIGHT)}" fill="url(#fl1${g})"/>`;
    });
    h += '</g>';
  });
  const node = (k, inner, label = '') => `<g class="node" data-k="${k}"${label && ` aria-label="${label}"`} role="button" tabindex="0">${inner}</g>`;
  REASONS.forEach((t, g) => {
    const GH = groups[g].a.length * LEFT, gy = groups[g].y, x = X[0] - 16;
    h += node('g' + g, `<rect x="0" y="${gy}" width="${X[0]}" height="${GH}" fill="transparent"/><rect x="${X[0] - 7}" y="${gy}" width="7" height="${GH}" rx="2" style="fill:var(--f${g})"/><text class="strong" x="${x}" y="${gy + GH / 2 - fs * .3}" text-anchor="end">${t[0]}<tspan x="${x}" dy="${fs * 1.35}">${t[1]}</tspan></text>`, t.join(' '));
  });
  P.forEach((p, i) => {
    h += node('p' + i, `<rect class="box" x="${X[1]}" y="${mid(i) - BOX / 2}" width="${X[2] - X[1]}" height="${BOX}" rx="6" style="--c:var(--f${p[1]})"/><text x="${(X[1] + X[2]) / 2}" y="${mid(i) + fs * .35}" text-anchor="middle">${p[0]}</text>`);
  });
  LESSONS.forEach((t, l) => {
    h += node('l' + l, `<rect x="${X[3]}" y="${lessonY[l]}" width="${W - X[3]}" height="${size[l]}" fill="transparent"/><rect class="bar" x="${X[3]}" y="${lessonY[l]}" width="7" height="${size[l]}" rx="2"/><text class="strong" x="${X[3] + 18}" y="${lessonY[l] + size[l] / 2 + fs * .35}">${t}</text>`);
  });
  svg.innerHTML = h;

  // Hover previews a path, click keeps it lit
  const paths = svg.querySelectorAll('.path'), nodes = svg.querySelectorAll('.node');
  light = k => {
    const t = k[0], v = +k.slice(1);
    const on = P.map((p, i) => !k || (t === 'g' ? p[1] === v : t === 'p' ? i === v : p[2].includes(v)));
    paths.forEach((e, i) => e.classList.toggle('dim', !on[i]));
    nodes.forEach(e => {
      const q = e.dataset.k, w = +q.slice(1);
      e.classList.toggle('dim', !P.some((p, i) => on[i] && (q[0] === 'g' ? p[1] === w : q[0] === 'p' ? i === w : t === 'l' ? w === v : p[2].includes(w))));
      e.classList.toggle('on', q === 'p' + shown);
      e.setAttribute('aria-pressed', q === kept);
    });
  };
  const show = k => { if (k[0] === 'p') { shown = +k.slice(1); tell(); } light(k); };
  nodes.forEach(e => {
    const k = e.dataset.k, keep = () => { kept = kept === k ? '' : k; show(kept || k); if (!kept) light(''); };
    e.addEventListener('click', keep);
    e.addEventListener('keydown', v => { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); keep(); } });
    e.addEventListener('mouseenter', () => { if (!kept) show(k); });
    e.addEventListener('mouseleave', () => { if (!kept) light(''); });
  });
  light(kept);
  };

  // The card beside the graph always shows one project
  const tell = () => {
    const p = P[shown];
    panel.style.setProperty('--c', `var(--f${p[1]})`);
    panel.innerHTML = `<h3>${p[0]}</h3><dl>${answers(p)}</dl>`;
  };
  tell();
  draw();
  let last = '';
  const redraw = () => { const s = svg.clientWidth + 'x' + innerHeight; if (s !== last) { last = s; draw(); } };
  addEventListener('resize', redraw);
})();
