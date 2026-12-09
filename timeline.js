(() => {
  const L = window.I18N;
  const tl = document.querySelector('ol.tl');
  const evs = [...tl.querySelectorAll('.ev')];
  const strip = document.querySelector('.strip');

  // ---- today line, past/upcoming (recomputed from the visitor's clock) ----
  const pad = n => String(n).padStart(2, '0');
  const now = new Date();
  const today = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
  const dayKey = d => d.length === 4 ? d + '-01-01' : d;
  const todayRow = tl.querySelector('li.today');
  let firstPast = null;
  evs.forEach(li => {
    const up = dayKey(li.dataset.day) > today;
    li.classList.toggle('upcoming', up); li.classList.toggle('past', !up);
    const w = li.querySelector('.when');
    const base = w.textContent.endsWith(L.upcoming) ? w.textContent.slice(0, -L.upcoming.length) : w.textContent;
    w.textContent = base + (up ? L.upcoming : '');
    if (!up && !firstPast) firstPast = li;
  });
  tl.insertBefore(todayRow, firstPast);
  todayRow.querySelector('.today-label').textContent = L.date(now.getFullYear(), now.getMonth() + 1, now.getDate());
  todayRow.querySelector('.up-note').hidden = !tl.querySelector('.ev.upcoming');

  const t0 = Date.parse(strip.dataset.start), t1 = Date.parse(strip.dataset.end), tt = Date.parse(today);
  const pos = Math.max(0, Math.min(100, (tt - t0) / (t1 - t0) * 100)).toFixed(2) + '%';
  strip.querySelectorAll('.tick, .lbl.t').forEach(el => el.style.left = pos);
  strip.querySelectorAll('.sdot').forEach(a => {
    const up = dayKey(a.dataset.day) > today;
    a.classList.toggle('upcoming', up); a.classList.toggle('past', !up);
  });

  // ---- "New" since last visit (baseline is kept for the whole browser session) ----
  try {
    let base = sessionStorage.getItem('jl-baseline');
    if (base === null) {
      base = localStorage.getItem('jl-last-visit') || '';
      sessionStorage.setItem('jl-baseline', base);
    }
    localStorage.setItem('jl-last-visit', new Date().toISOString());
    if (base) evs.forEach(li => {
      if (Date.parse(li.dataset.added) > Date.parse(base)) li.querySelector('.new').hidden = false;
    });
  } catch (e) {}

  // ---- open + briefly highlight ----
  const flash = li => { li.classList.remove('flash'); void li.offsetWidth; li.classList.add('flash'); };
  const li_open = (li) => { li.querySelector('details').open = true; flash(li); };
  const showAll = () => { document.getElementById('f-all').checked = true; };
  const visible = li => getComputedStyle(li).display !== 'none';

  strip.addEventListener('click', e => {
    const a = e.target.closest('.sdot'); if (!a) return;
    e.preventDefault();
    let day = evs.filter(li => li.dataset.day === a.dataset.day);
    if (!day.some(visible)) showAll();
    day = day.filter(visible);
    day.forEach(li_open);
    day[0].scrollIntoView({block: 'start'});
    history.replaceState(null, '', a.getAttribute('href'));
  });

  // ---- copy link ----
  tl.querySelectorAll('.copy').forEach(a => {
    a.textContent = L.copy;
    a.addEventListener('click', async e => {
      e.preventDefault();
      const url = location.href.split('#')[0] + a.getAttribute('href');
      try { await navigator.clipboard.writeText(url); a.textContent = L.copied; }
      catch { history.replaceState(null, '', a.getAttribute('href')); a.textContent = L.inbar; }
      setTimeout(() => a.textContent = L.copy, 2000);
    });
  });

  // ---- arriving with a link ----
  const openHash = () => {
    const t = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const li = t && t.closest('.ev'); if (!li) return;
    if (!visible(li)) showAll();
    li_open(li); li.scrollIntoView({block: 'start'});
  };
  openHash(); addEventListener('hashchange', openHash);
})();
