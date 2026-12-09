(() => {
  const L = window.I18N, root = document.documentElement;
  const store = {
    get: (k, s = localStorage) => { try { return s.getItem(k); } catch (e) { return null; } },
    set: (k, v, s = localStorage) => { try { s.setItem(k, v); } catch (e) {} },
  };
  const fmt = n => new Intl.NumberFormat(L.locale).format(n);
  const counter = (path, hit) => fetch(`https://abacus.jasoncameron.dev/${hit ? 'hit' : 'get'}/${path}`)
    .then(r => r.status === 404 ? {value: 0} : r.json()).then(j => j.value);

  // ---- language switch: remember the choice, keep the current anchor ----
  const lang = document.getElementById('lang');
  lang.addEventListener('click', e => {
    store.set('jl-lang', L.other);
    lang.href = lang.getAttribute('href').split('#')[0] + location.hash;
  });

  // ---- theme toggle (dark by default) ----
  const tbtn = document.getElementById('theme');
  const sync = () => tbtn.setAttribute('aria-label', root.dataset.theme === 'light' ? L.th_to_dark : L.th_to_light);
  tbtn.hidden = false; sync();
  tbtn.addEventListener('click', () => {
    if (root.dataset.theme === 'light') delete root.dataset.theme; else root.dataset.theme = 'light';
    store.set('jl-theme', root.dataset.theme || 'dark');
    sync();
  });

  // ---- lay a flower: shared counter, one flower per visitor per day ----
  const box = document.getElementById('flower'), btn = box.querySelector('button');
  const label = box.querySelector('.flower-label'), out = box.querySelector('.flower-count');
  const show = (n, bump) => {
    out.innerHTML = (n === 1 ? L.fl_one : L.fl_many).replace('{n}', fmt(n));
    if (bump) out.querySelector('b').classList.add('bump');
  };
  const d = new Date(), today = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const markLaid = () => { btn.setAttribute('aria-pressed', 'true'); label.textContent = L.fl_laid; };
  const animate = () => {
    btn.classList.remove('bloom'); void btn.offsetWidth; btn.classList.add('bloom');
    const icon = btn.querySelector('svg');
    for (let i = 0; i < 3; i++) {
      const f = icon.cloneNode(true);
      f.classList.add('flower-float');
      f.style.left = [14, 30, 0][i] + 'px'; f.style.animationDelay = (i * 0.12) + 's';
      f.addEventListener('animationend', () => f.remove());
      btn.appendChild(f);
    }
  };
  box.hidden = false;
  if (store.get('jl-flower-day') === today) markLaid();
  counter(L.flower_key).then(n => show(n)).catch(() => out.textContent = L.fl_na);

  btn.addEventListener('click', async () => {
    if (btn.getAttribute('aria-pressed') === 'true' || btn.disabled) return;
    btn.disabled = true;
    animate();
    try {
      const n = await counter(L.flower_key, true);
      store.set('jl-flower-day', today);
      markLaid(); show(n, true);
    } catch (e) {
      out.textContent = L.fl_err;
    } finally { btn.disabled = false; }
  });

  // ---- visit counter: one visit per browser session ----
  const visits = document.getElementById('visits');
  const first = !store.get('jl-visited', sessionStorage);
  counter(L.visit_key, first).then(n => {
    if (first) store.set('jl-visited', '1', sessionStorage);
    visits.textContent = (n === 1 ? L.visits_one : L.visits_many).replace('{n}', fmt(n));
    visits.hidden = false;
  }).catch(() => {});

  // ---- YouTube: load the player only when someone presses play ----
  document.addEventListener('click', e => {
    const a = e.target.closest('.mcard.yt .thumb'); if (!a) return;
    e.preventDefault();
    const card = a.closest('.mcard'), id = card.dataset.yt;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    f.title = card.querySelector('.mtitle').textContent;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    a.replaceWith(Object.assign(document.createElement('div'), {className: 'thumb'}));
    card.querySelector('.thumb').appendChild(f);
    card.classList.add('playing');
  });
})();
