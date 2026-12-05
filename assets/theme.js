/* Casa Profumo — site-wide behaviour: drawers, cart, quick add, scent finder, product form, gallery. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const CP = window.CasaProfumo || { routes: { cart: '/cart', cartAdd: '/cart/add.js', root: '/' }, strings: {} };

  /* ---------- drawers ---------- */
  let lastFocus = null;
  function openDrawer(d) {
    if (!d) return;
    lastFocus = document.activeElement;
    d.classList.add('is-open'); d.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    const panel = $('.drawer__panel', d); setTimeout(() => panel && panel.focus(), 50);
  }
  function closeDrawer(d) {
    if (!d) return;
    d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-drawer-open]');
    if (opener) { e.preventDefault(); openDrawer(document.getElementById(opener.dataset.drawerOpen)); return; }
    const closer = e.target.closest('[data-drawer-close]');
    if (closer) closeDrawer(closer.closest('.drawer'));
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $$('.drawer.is-open').forEach(closeDrawer); });

  /* ---------- cart ---------- */
  const drawer = $('[data-cart-drawer]');
  async function refreshCart(open) {
    try {
      const res = await fetch(`${CP.routes.root.replace(/\/$/, '')}/?sections=cart-drawer-contents`);
      const data = await res.json();
      const box = $('[data-cart-contents]');
      if (box && data['cart-drawer-contents']) {
        const tmp = document.createElement('div'); tmp.innerHTML = data['cart-drawer-contents'];
        const inner = tmp.querySelector('[data-cart-contents]') || tmp;
        box.innerHTML = inner.innerHTML;
      }
      const count = await (await fetch(`${CP.routes.cart}.js`)).json();
      $$('[data-cart-count]').forEach((el) => (el.textContent = count.item_count));
      if (open) openDrawer(drawer);
    } catch (err) { window.location.href = CP.routes.cart; }
  }
  async function addToCart(form) {
    const btn = $('button[type="submit"]', form);
    btn && btn.classList.add('is-loading');
    try {
      const res = await fetch(CP.routes.cartAdd, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.description || CP.strings.error);
      await refreshCart(true);
    } catch (err) {
      const msg = $('[data-form-error]', form.closest('[data-product]') || form);
      if (msg) { msg.textContent = err.message; msg.hidden = false; } else alert(err.message);
    } finally { btn && btn.classList.remove('is-loading'); }
  }
  document.addEventListener('submit', (e) => {
    const f = e.target;
    if (f.matches('[data-quick-add], [data-product-form]') && drawer) { e.preventDefault(); addToCart(f); }
  });
  async function changeLine(line, quantity) {
    await fetch(`${CP.routes.cart}/change.js`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ line: +line, quantity: Math.max(0, quantity) }) });
    if (document.body.classList.contains('template-cart')) window.location.reload(); else refreshCart(false);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-qty-step]');
    if (!b) return;
    const input = b.parentElement.querySelector('input');
    const next = (+input.value || 0) + (+b.dataset.qtyStep);
    if (b.dataset.line) changeLine(b.dataset.line, next); else input.value = Math.max(1, next);
  });
  document.addEventListener('change', (e) => { const i = e.target; if (i.matches('input[data-line]')) changeLine(i.dataset.line, +i.value); });

  /* ---------- scent finder ---------- */
  $$('[data-finder]').forEach((finder) => {
    const tokens = $$('[data-token]', finder);
    const cards = $$('[data-card]', finder);
    const count = $('[data-finder-count]', finder);
    const any = finder.dataset.anyWord || 'any';
    const read = () => Object.fromEntries(tokens.map((t) => [t.dataset.token, JSON.parse(t.dataset.options)[+t.dataset.index][0]]));
    function apply() {
      const want = read(); let n = 0;
      cards.forEach((c) => {
        const fam = (c.dataset.family || '').split(' ');
        const when = (c.dataset.when || '').split(' ');
        const okF = !want.family || want.family === any || fam.includes(want.family);
        const okW = !want.when || want.when === any || when.includes(want.when) || when.includes(any);
        const ok = okF && okW; if (ok) n++;
        c.classList.toggle('is-dim', !ok);
        c.toggleAttribute('inert', !ok);
      });
      if (count) {
        const tpl = n === 0 ? count.dataset.none : n === 1 ? count.dataset.one : count.dataset.many;
        count.textContent = (tpl || '').replace('[count]', n);
      }
    }
    tokens.forEach((t) => t.addEventListener('click', () => {
      const opts = JSON.parse(t.dataset.options);
      t.dataset.index = (+t.dataset.index + 1) % opts.length;
      const w = $('.token__word', t);
      w.textContent = opts[+t.dataset.index][1];
      w.classList.remove('is-swapping'); void w.offsetWidth; w.classList.add('is-swapping');
      t.setAttribute('aria-label', `${t.dataset.label}: ${opts[+t.dataset.index][1]}`);
      apply();
    }));
    apply();
  });

  /* ---------- product page ---------- */
  $$('[data-product]').forEach((root) => {
    const json = $('[data-product-json]', root);
    if (!json) return;
    const product = JSON.parse(json.textContent);
    const form = $('[data-product-form]', root);
    const idInput = form && $('input[name="id"]', form);
    const priceEl = $('[data-price]', root);
    const capEl = form && $('.cap__cap', form);
    const submit = form && $('button[type="submit"]', form);
    const money = (cents) => (window.Shopify && Shopify.formatMoney) ? Shopify.formatMoney(cents) : `$${(cents / 100).toFixed(2)}`;

    function current() {
      const chosen = $$('[data-option]', root).map((fs) => { const c = $('input:checked', fs); return c ? c.value : null; });
      return product.variants.find((v) => v.options.every((o, i) => o === chosen[i]));
    }
    function update() {
      const v = current();
      if (!v) return;
      if (idInput) idInput.value = v.id;
      if (priceEl) priceEl.innerHTML = v.compare_at_price > v.price ? `${money(v.price)} <s>${money(v.compare_at_price)}</s>` : money(v.price);
      if (capEl) capEl.textContent = money(v.price);
      if (submit) {
        submit.disabled = !v.available;
        const body = $('.cap__body', submit); if (body) body.textContent = v.available ? submit.dataset.addLabel : CP.strings.soldOut;
      }
      const url = new URL(location.href); url.searchParams.set('variant', v.id); history.replaceState({}, '', url);
      if (v.featured_media) showSlide(v.featured_media.id);
    }
    $$('[data-option] input', root).forEach((i) => i.addEventListener('change', update));

    const slides = $$('[data-slide]', root);
    const thumbs = $$('[data-thumb]', root);
    function showSlide(id) {
      slides.forEach((s) => s.classList.toggle('is-active', s.dataset.slide == id));
      thumbs.forEach((t) => t.setAttribute('aria-current', t.dataset.thumb == id ? 'true' : 'false'));
    }
    thumbs.forEach((t) => t.addEventListener('click', () => showSlide(t.dataset.thumb)));
  });

  /* ---------- small helpers ---------- */
  $$('[data-sort]').forEach((sel) => sel.addEventListener('change', () => {
    const url = new URL(location.href); url.searchParams.set('sort_by', sel.value); location.href = url;
  }));
})();
