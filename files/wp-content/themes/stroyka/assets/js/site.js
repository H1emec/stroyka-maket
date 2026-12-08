(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = (n) => Math.round(n).toLocaleString('ru-RU');
  const money = (n) => (n ? fmt(n) + ' ֏' : 'Цена по запросу');
  const num = (v) => { const n = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return Number.isFinite(n) ? n : 0; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plural = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c);
  const flats = (n) => `${n} ${plural(n, 'квартиру', 'квартиры', 'квартир')}`;

  /* Верхняя панель */
  const top = $('.top');
  const onScroll = () => top.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const burger = $('.burger');
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', top.classList.toggle('is-open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { top.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  /* Окна */
  const zoom = $('#dlg-zoom');
  const openZoom = (src, alt) => { const i = $('img', zoom); i.src = src; i.alt = alt || ''; zoom.showModal(); };
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open="callback"]');
    if (opener) {
      const d = $('#dlg-callback'), f = $('form', d);
      const kind = opener.dataset.kind || 'callback';
      f.elements.kind.value = kind;
      f.elements.unit.value = opener.dataset.unit || 0;
      f.elements.context.value = kind === 'catalog' ? decodeURIComponent(location.search).slice(0, 200) : '';
      $('h2', d).textContent = { viewing: 'Записаться на просмотр', catalog: 'Запрос на подбор' }[kind] || 'Оставить заявку';
      $('.lead-msg', f).textContent = '';
      d.showModal();
    }
    if (e.target.closest('[data-close]') || e.target.matches('dialog.box')) e.target.closest('dialog').close();
    const z = e.target.closest('.zoom-btn, img.zoomable');
    if (z) openZoom(z.dataset.src || z.src, z.alt);
  });
  $$('.viewer [role="tab"]').forEach((b) => b.addEventListener('click', () => {
    $$('.viewer [role="tab"]').forEach((x) => x.setAttribute('aria-selected', x === b));
    $('.viewer img').src = b.dataset.src;
  }));

  /* Заявки */
  $$('form.lead').forEach((form) => form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = $('.lead-msg', form), btn = $('[type="submit"]', form);
    const data = Object.fromEntries(new FormData(form));
    data.page = location.href;
    const fail = (t) => { msg.textContent = t; msg.classList.add('is-error'); };
    if (!data.name.trim()) return fail('Укажите имя.');
    if (data.phone.replace(/\D/g, '').length < 8) return fail('Проверьте номер телефона: нужно не меньше 8 цифр.');
    if (!data.consent) return fail('Отметьте согласие на обработку данных.');
    fail('Это HTML-версия сайта: заявки из неё не отправляются. Позвоните нам: ' + $('.top-phone').textContent.trim());
  }));

  /* Быстрый подбор на главной */
  const quick = $('.quick');
  if (quick) {
    const units = JSON.parse(quick.dataset.units), btn = $('[type="submit"]', quick);
    const chosen = () => $$('[data-rooms]:checked', quick).map((i) => +i.value);

    // Ползунки «от – до»: поле и ручка меняют друг друга.
    const ranges = $$('[data-range]', quick).map((el) => {
      const key = el.dataset.range;
      const text = { min: quick.elements[`${key}_min`], max: quick.elements[`${key}_max`] };
      const bar = { min: $('[data-end="min"]', el), max: $('[data-end="max"]', el) };
      const lo = +bar.min.min, hi = +bar.min.max;
      const value = (end) => (text[end].value.trim() ? num(text[end].value) : end === 'min' ? lo : hi);
      const paint = () => {
        const pos = (end) => (hi > lo ? (Math.min(hi, Math.max(lo, +bar[end].value)) - lo) / (hi - lo) : 0);
        el.style.setProperty('--from', pos('min'));
        el.style.setProperty('--to', pos('max'));
        // Когда обе ручки у правого края, сверху должна быть левая.
        bar.min.style.zIndex = pos('min') > 0.5 ? 2 : '';
      };
      const sync = () => { bar.min.value = value('min'); bar.max.value = value('max'); paint(); };
      ['min', 'max'].forEach((end) => {
        const other = end === 'min' ? 'max' : 'min';
        const crossed = (a) => (end === 'min' ? a > value(other) : a < value(other));
        bar[end].addEventListener('input', () => {
          if (crossed(+bar[end].value)) bar[end].value = value(other);
          text[end].value = fmt(+bar[end].value);
          paint();
        });
        text[end].addEventListener('input', sync);
        // После ввода: держим число в границах, «от» не больше «до».
        text[end].addEventListener('change', () => {
          const v = Math.min(hi, Math.max(lo, value(end)));
          text[end].value = fmt(v);
          if (crossed(v)) text[other].value = fmt(v);
          sync();
          count();
        });
      });
      sync();
      // Условие действует, только если ползунок сдвинут от края.
      const limits = () => ({ min: value('min') > lo ? value('min') : 0, max: value('max') < hi ? value('max') : 0 });
      return { key, limits, sync };
    });

    const column = { price: 2, area: 3, floor: 4 };
    const status = () => $('[name="status"]:checked').value;
    const ofStatus = (u) => status() === 'all' || u[5] === status();
    const matches = () => {
      const c = +quick.elements.complex.value, rooms = chosen();
      const set = ranges.map((r) => [column[r.key], r.limits()]);
      return units.map((u) => ofStatus(u) && (!c || u[0] === c) && (!rooms.length || rooms.includes(Math.min(u[1], 4))) &&
        set.every(([i, { min, max }]) => (!min || u[i] >= min) && (!max || (u[i] && u[i] <= max))));
    };
    const count = () => {
      const n = matches().filter(Boolean).length;
      btn.textContent = n ? `Показать ${flats(n)}` : 'Нет подходящих квартир';
    };

    /* Квартиры под подбором. Карточки идут в том же порядке, что и units.
       При открытии: первый проект, один ряд. После кнопки: все подходящие проекты, по два ряда. */
    const picks = $('#picks'), cards = $$('.pick', picks), groups = $$('.pick-group', picks);
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const extra = new Map();
    let hit = matches(), searched = false;
    // Сколько карточек в «ряду»: по числу колонок, но не меньше двух (на телефоне колонка одна).
    const row = () => Math.max(2, parseInt(getComputedStyle(picks).getPropertyValue('--cols'), 10) || 4);
    const render = () => {
      const all = $$('.pick', picks);
      let first = true;
      groups.forEach((g) => {
        const own = $$('.pick', g), found = own.filter((card) => hit[all.indexOf(card)]);
        const limit = row() * ((searched ? 2 : 1) + (extra.get(g) || 0));
        own.forEach((card) => (card.hidden = true));
        found.slice(0, limit).forEach((card) => (card.hidden = false));
        g.hidden = !found.length || (!searched && !first);
        if (found.length) first = false;
        const more = $('.pick-more', g), rest = found.length - limit;
        more.hidden = rest <= 0;
        more.textContent = `Показать ещё ${rest}`;
      });
      const n = hit.filter(Boolean).length;
      const title = { free: 'Свободных квартир', booked: 'Забронированных квартир', sold: 'Проданных квартир', all: 'Всего квартир' }[status()];
      $('.picks-found', picks).textContent = `${n === units.filter(ofStatus).length ? title : 'Найдено квартир'}: ${n}`;
      $('.picks-empty', picks).hidden = n > 0;
    };
    const show = () => {
      hit = matches();
      searched = true;
      extra.clear();
      render();
    };
    groups.forEach((g) => $('.pick-more', g).addEventListener('click', () => {
      extra.set(g, (extra.get(g) || 0) + 2);
      render();
    }));
    // Статус применяется сразу, без кнопки.
    $$('[name="status"]', picks).forEach((i) => i.addEventListener('change', () => { count(); show(); }));
    $('.picks-reset', picks).addEventListener('click', () => {
      $('[name="status"][value="free"]', picks).checked = true;
      quick.reset();
      ranges.forEach((r) => r.sync());
      count();
      show();
    });
    $('.quick-reset', quick)?.addEventListener('click', () => $('.picks-reset', picks).click());
    let cols = row();
    window.addEventListener('resize', () => { if (cols !== row()) { cols = row(); render(); } });
    render();

    quick.addEventListener('input', count);
    quick.addEventListener('submit', (e) => {
      e.preventDefault();
      show();
      picks.scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth', block: 'start' });
    });
    // Кнопка «Назад» возвращает введённые значения: пересчитываем.
    window.addEventListener('pageshow', () => { ranges.forEach((r) => r.sync()); count(); });
    count();
  }

  /* Подбор */
  const dataEl = $('#catalog-data');
  if (dataEl) {
    const { units, complexes } = JSON.parse(dataEl.textContent);
    const root = $('.catalog'), form = $('.filters', root), results = $('.results', root), found = $('.found', root);
    const tags = $('.tags', root), empty = $('.empty', root), more = $('.more', root), sort = $('[name="sort"]', root);
    const ranges = ['price_min', 'price_max', 'area_min', 'area_max', 'floor_min', 'floor_max'];
    const PAGE = 12;
    let shown = PAGE, list = false;

    // Подсказки диапазонов берутся из базы.
    ['price', 'area', 'floor'].forEach((k) => {
      const v = units.map((u) => u[k]).filter(Boolean);
      if (!v.length) return;
      form.elements[`${k}_min`].placeholder = 'от ' + fmt(Math.min(...v));
      form.elements[`${k}_max`].placeholder = 'до ' + fmt(Math.max(...v));
    });

    const read = () => {
      const s = {
        complex: $$('[name="complex"]:checked', form).map((i) => +i.value),
        rooms: $$('[name="rooms"]:checked', form).map((i) => +i.value),
        building: form.elements.building.value,
        balcony: form.elements.balcony.checked,
        status: $('[name="status"]:checked', root).value,
        sort: sort.value,
      };
      ranges.forEach((k) => (s[k] = num(form.elements[k].value)));
      return s;
    };
    const match = (u, s) =>
      (!s.complex.length || s.complex.includes(u.complex)) &&
      (!s.rooms.length || s.rooms.includes(Math.min(u.rooms, 5))) &&
      (!s.building || u.building === s.building) &&
      (!s.balcony || u.balcony) &&
      (s.status === 'all' || u.status === s.status) &&
      (!s.price_min || u.price >= s.price_min) && (!s.price_max || (u.price && u.price <= s.price_max)) &&
      (!s.area_min || u.area >= s.area_min) && (!s.area_max || u.area <= s.area_max) &&
      (!s.floor_min || (u.floorMax || u.floor) >= s.floor_min) && (!s.floor_max || u.floor <= s.floor_max);

    const buildings = () => {
      const sel = form.elements.building, c = read().complex, cur = sel.value;
      const opts = c.length === 1 ? [...new Set(units.filter((u) => u.complex === c[0]).map((u) => u.building).filter(Boolean))].sort() : [];
      sel.innerHTML = '<option value="">Все корпуса</option>' + opts.map((b) => `<option value="${esc(b)}">Корпус ${esc(b)}</option>`).join('');
      sel.disabled = !opts.length;
      sel.value = opts.includes(cur) ? cur : '';
    };

    const status = (u) => `<span class="status status--${esc(u.status)}">${u.status === 'booked' ? 'Бронь' : esc(STK.statuses[u.status])}</span>`;
    const area = (u) => String(u.area).replace('.', ',');
    // У HAY VIEW карточка описывает планировку: номера и корпуса нет, этажи диапазоном, цена «от».
    const cost = (u) => (u.from ? 'от ' : '') + money(u.price);
    const level = (u) => u.floorText || u.floor;
    const name = (u) => (u.number ? `${u.complexName}, квартира ${u.number}` : `${u.complexName}, ${u.rooms}-комнатная`);
    // Сеткой карточка та же, что на главной; списком остаётся строкой.
    const card = (u) => (list
      ? `<a class="card" href="${esc(u.url)}">
      <div><div class="card-price">${cost(u)}</div>${u.ppm ? `<div class="card-ppm">${fmt(u.ppm)} ֏ за м²</div>` : ''}</div>
      <img class="card-plan" src="${esc(u.plan)}" alt="Планировка" loading="lazy">
      <div class="card-line">${u.rooms} комн. · ${area(u)} м² · этаж ${level(u)}</div>
      <p class="card-meta">${esc(u.building ? `${u.complexName}, корпус ${u.building}, № ${u.number}` : name(u))}</p>
      <div class="card-foot">${status(u)}</div></a>`
      : `<a class="pick" href="${esc(u.url)}">
      <span class="pick-top">${u.rooms} комн. · ${area(u)} м²</span>
      <strong class="pick-price">${cost(u)}</strong>
      ${u.ppm ? `<span class="pick-ppm">${fmt(u.ppm)} ֏ за м²</span>` : ''}
      <img class="pick-plan" src="${esc(u.plan)}" alt="Планировка" loading="lazy">
      <span class="pick-status">${status(u)}</span>
      <span class="pick-name">${esc(name(u))}</span>
      <span class="pick-tags">${u.building ? `<span>Корпус ${esc(u.building)}</span>` : ''}<span>Этаж ${level(u)}</span></span></a>`);

    const labels = (s) => {
      const out = [];
      s.complex.forEach((c) => out.push([complexes[c]?.name, () => ($(`[name="complex"][value="${c}"]`, form).checked = false)]));
      s.rooms.forEach((r) => out.push([`${r === 5 ? '5+' : r} комн.`, () => ($(`[name="rooms"][value="${r}"]`, form).checked = false)]));
      if (s.building) out.push([`Корпус ${s.building}`, () => (form.elements.building.value = '')]);
      if (s.balcony) out.push(['Балкон или терраса', () => (form.elements.balcony.checked = false)]);
      const names = { price_min: 'Цена от', price_max: 'Цена до', area_min: 'Площадь от', area_max: 'Площадь до', floor_min: 'Этаж от', floor_max: 'Этаж до' };
      ranges.forEach((k) => s[k] && out.push([`${names[k]} ${fmt(s[k])}`, () => (form.elements[k].value = ''), k]));
      return out;
    };

    const toURL = (s) => {
      const q = new URLSearchParams();
      if (s.complex.length) q.set('complex', s.complex.join(','));
      if (s.rooms.length) q.set('rooms', s.rooms.join(','));
      ranges.forEach((k) => s[k] && q.set(k, s[k]));
      if (s.building) q.set('building', s.building);
      if (s.balcony) q.set('balcony', '1');
      if (s.status !== 'free') q.set('status', s.status);
      if (s.sort !== 'cheap') q.set('sort', s.sort);
      if (shown > PAGE) q.set('shown', shown);
      if (list) q.set('view', 'list');
      history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
    };

    const render = () => {
      const s = read();
      const order = {
        cheap: (a, b) => (a.price || 1e15) - (b.price || 1e15), expensive: (a, b) => b.price - a.price,
        big: (a, b) => b.area - a.area, small: (a, b) => a.area - b.area,
      }[s.sort];
      const hits = units.filter((u) => match(u, s)).sort(order);
      found.textContent = `Найдено: ${hits.length} ${plural(hits.length, 'квартира', 'квартиры', 'квартир')}`;
      $('.filters-count', form).textContent = `Показать ${flats(hits.length)}`;

      // Порядок групп повторяет порядок первой подходящей квартиры при сортировке.
      const groups = new Map();
      hits.forEach((u) => { if (!groups.has(u.complex)) groups.set(u.complex, []); groups.get(u.complex).push(u); });
      let left = shown;
      results.innerHTML = [...groups].map(([cid, items]) => {
        const slice = items.slice(0, Math.max(0, left));
        left -= slice.length;
        if (!slice.length) return '';
        const c = complexes[cid];
        return `<section class="group"><div class="group-head"><h2><a href="${esc(c.url)}">${esc(c.name)}</a></h2>
          <span class="muted">${esc([c.district, c.deadline].filter(Boolean).join(' · '))} · найдено: ${items.length}</span></div>
          <div class="cards${list ? ' is-list' : ''}">${slice.map(card).join('')}</div></section>`;
      }).join('');
      more.hidden = hits.length <= shown;
      more.textContent = `Показать ещё ${hits.length - shown}`;

      const active = labels(s);
      tags.innerHTML = '';
      active.forEach(([text, clear]) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'tag'; b.textContent = text + ' ×';
        b.setAttribute('aria-label', 'Убрать условие: ' + text);
        b.onclick = () => { clear(); buildings(); changed(); };
        tags.append(b);
      });
      if (active.length) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'link-btn'; b.textContent = 'Сбросить всё'; b.onclick = reset;
        tags.append(b);
      }

      empty.hidden = hits.length > 0;
      if (!hits.length) {
        // Подсказываем условие, без которого появится больше всего вариантов.
        const relax = [
          ['комплекс', { complex: [] }, s.complex.length], ['число комнат', { rooms: [] }, s.rooms.length],
          ['цену', { price_min: 0, price_max: 0 }, s.price_min || s.price_max], ['площадь', { area_min: 0, area_max: 0 }, s.area_min || s.area_max],
          ['этаж', { floor_min: 0, floor_max: 0 }, s.floor_min || s.floor_max], ['корпус', { building: '' }, s.building], ['балкон', { balcony: false }, s.balcony],
        ].filter((r) => r[2]).map(([name, patch]) => [name, units.filter((u) => match(u, { ...s, ...patch })).length]).sort((a, b) => b[1] - a[1])[0];
        $('.empty-hint', empty).textContent = relax && relax[1]
          ? `Уберите условие на ${relax[0]}: тогда подойдут ${flats(relax[1])}.`
          : 'Измените условия или оставьте запрос, и менеджер подберёт вариант.';
      }
      toURL(s);
    };

    const changed = () => { shown = PAGE; render(); };
    const reset = () => { form.reset(); buildings(); changed(); };

    // Восстановление из адреса.
    const q = new URLSearchParams(location.search);
    ['complex', 'rooms'].forEach((k) => (q.get(k) || '').split(',').filter((v) => /^\d+$/.test(v)).forEach((v) => {
      const i = $(`[name="${k}"][value="${v}"]`, form);
      if (i) i.checked = true;
    }));
    ranges.forEach((k) => q.get(k) && (form.elements[k].value = num(q.get(k)) || ''));
    buildings();
    if (q.get('building')) form.elements.building.value = q.get('building');
    form.elements.balcony.checked = q.get('balcony') === '1';
    const st = $$('[name="status"]', root).find((i) => i.value === q.get('status'));
    if (st) st.checked = true;
    if ([...sort.options].some((o) => o.value === q.get('sort'))) sort.value = q.get('sort');
    shown = Math.max(PAGE, num(q.get('shown')));
    list = q.get('view') === 'list';
    if (q.get('building') || q.get('balcony') || q.get('floor_min') || q.get('floor_max')) $('.filters-more', form).open = true;

    const view = $('.view-toggle', root);
    const viewLabel = () => { view.textContent = list ? 'Сеткой' : 'Списком'; view.setAttribute('aria-pressed', list); };
    view.addEventListener('click', () => { list = !list; viewLabel(); render(); });
    viewLabel();
    form.addEventListener('input', (e) => { if (e.target.name === 'complex') buildings(); changed(); });
    form.addEventListener('submit', (e) => e.preventDefault());
    $$('[name="status"]', root).forEach((i) => i.addEventListener('change', changed));
    sort.addEventListener('change', changed);
    more.addEventListener('click', () => { shown += PAGE; render(); });
    $('.reset-all', root).addEventListener('click', reset);
    const panel = (open) => { form.classList.toggle('is-open', open); document.body.style.overflow = open ? 'hidden' : ''; };
    $('.filters-open', root).addEventListener('click', () => panel(true));
    $$('.filters-apply', root).forEach((b) => b.addEventListener('click', () => panel(false)));
    document.addEventListener('keydown', (e) => e.key === 'Escape' && panel(false));
    render();
  }

  /* Калькулятор */
  $$('.calc').forEach((calc) => {
    const f = $('form', calc), label = $('.calc-label', calc), sum = $('.calc-sum', calc), extra = $('.calc-extra', calc), box = $('.table-scroll', calc);
    let mode = 'inst';
    const table = (head, rows) => `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const say = (l, s, x = '', t = '') => { label.textContent = l; sum.textContent = s; extra.textContent = x; box.innerHTML = t; box.hidden = !t; };
    const run = () => {
      $$('[data-show]', f).forEach((el) => (el.hidden = !el.dataset.show.includes(mode)));
      const price = num(f.elements.price.value);
      if (!price) return say('Введите цену квартиры', '—');
      if (mode === 'full') return say('Сумма к оплате', money(price), 'О скидке при полной оплате спросите в отделе продаж.');
      const downPct = num(f.elements.down.value);
      if (downPct < 0 || downPct >= 100) return say('Первый взнос должен быть от 0 до 99 %', '—');
      const down = price * downPct / 100, loan = price - down;
      if (mode === 'inst') {
        const n = num(f.elements.inst_term.value), pay = loan / n;
        const rows = Array.from({ length: n }, (_, i) => [i + 1, fmt(pay), fmt(Math.max(0, loan - pay * (i + 1)))]);
        return say(`Платёж в месяц, ${n} мес.`, money(pay), `Первый взнос: ${money(down)}. Остаток: ${money(loan)}.`, table(['Месяц', 'Платёж, ֏', 'Остаток, ֏'], rows));
      }
      const years = Math.round(num(f.elements.years.value)), rate = num(f.elements.rate.value) / 100 / 12;
      if (years < 1 || years > 40) return say('Укажите срок от 1 до 40 лет', '—');
      if (rate <= 0) return say('Укажите ставку банка', '—', `Первый взнос: ${money(down)}. Сумма кредита: ${money(loan)}.`);
      const n = years * 12, ann = loan * rate / (1 - Math.pow(1 + rate, -n)), diff = f.elements.scheme.value === 'diff';
      let rest = loan, interest = 0, first = 0;
      const rows = [];
      for (let i = 1; i <= n; i++) {
        const pct = rest * rate, body = diff ? loan / n : ann - pct, pay = body + pct;
        rest = Math.max(0, rest - body);
        interest += pct;
        if (i === 1) first = pay;
        rows.push([i, fmt(pay), fmt(body), fmt(pct), fmt(rest)]);
      }
      say(diff ? 'Первый платёж (дальше меньше)' : 'Платёж в месяц', money(first), `Кредит: ${money(loan)}. Проценты за весь срок: ${money(interest)}.`,
        table(['Месяц', 'Платёж', 'Долг', 'Проценты', 'Остаток'], rows));
    };
    $$('[data-mode]', f).forEach((b) => b.addEventListener('click', () => {
      mode = b.dataset.mode;
      $$('[data-mode]', f).forEach((x) => x.setAttribute('aria-selected', x === b));
      run();
    }));
    f.addEventListener('input', run);
    f.addEventListener('submit', (e) => e.preventDefault());
    run();
  });

  /* Карта с фото комплексов */
  if (window.L) {
    $$('.map').forEach((el) => {
      const pts = JSON.parse(el.dataset.points);
      el.innerHTML = '';
      const map = L.map(el, { scrollWheelZoom: false });
      pts.forEach((p) => {
        const icon = L.divIcon({ className: '', html: p.img ? `<img class="pin" src="${esc(p.img)}" alt="">` : '<span class="pin"></span>', iconSize: [62, 62], iconAnchor: [31, 31] });
        L.marker([p.lat, p.lng], { icon, title: p.name, alt: p.name }).addTo(map)
          .bindPopup(`<strong>${esc(p.name)}</strong><br>${esc(p.address)}<br><a href="${esc(p.url)}">Открыть комплекс</a>`);
      });
      if (pts.length > 1) map.fitBounds(pts.map((p) => [p.lat, p.lng]), { padding: [60, 60] });
      else map.setView([pts[0].lat, pts[0].lng], 14);
      // OpenFreeMap вместо openstreetmap.org: тот блокирует страницы, открытые с диска (без Referer).
      const fail = () => { if (el.querySelector('.map-fail')) return; const p = document.createElement('p'); p.className = 'map-fail'; p.textContent = 'Карта не загрузилась. Проверьте интернет и обновите страницу.'; el.append(p); };
      map.setMaxZoom(19);
      map.attributionControl.addAttribution('© OpenStreetMap, OpenFreeMap');
      try {
        const gl = L.maplibreGL({ style: 'https://tiles.openfreemap.org/styles/liberty' }).addTo(map);
        let ready = false;
        const watch = () => { const m = gl.getMaplibreMap(); if (!m) return; m.on('load', () => { ready = true; el.querySelector('.map-fail')?.remove(); }); m.on('error', () => { if (!ready) fail(); }); };
        map.whenReady(watch);
      } catch (e) { fail(); }
    });
  }
})();

/* Свои выпадающие списки вместо системных окон телефона. Настоящий <select> остаётся и хранит значение. */
(() => {
  'use strict';
  const boxes = [];
  const close = (except) => boxes.forEach((b) => { if (b !== except && !b.list.hidden) { b.list.hidden = true; b.btn.setAttribute('aria-expanded', 'false'); } });
  document.querySelectorAll('select').forEach((select) => {
    const root = document.createElement('div');
    const btn = document.createElement('button');
    const text = document.createElement('span');
    const list = document.createElement('ul');
    root.className = 'sel';
    btn.type = 'button';
    btn.className = ('sel-btn ' + select.className).trim();
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.append(text);
    list.className = 'sel-list';
    list.setAttribute('role', 'listbox');
    list.hidden = true;
    select.before(root);
    root.append(select, btn, list);
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    const sync = () => {
      const label = select.selectedOptions[0]?.textContent || '';
      if (text.textContent !== label) text.textContent = label;
      if (btn.disabled !== select.disabled) btn.disabled = select.disabled;
    };
    const box = { btn, list, sync };
    boxes.push(box);
    const open = () => {
      close(box);
      list.replaceChildren(...[...select.options].map((o, i) => {
        const li = document.createElement('li');
        const item = document.createElement('button');
        item.type = 'button';
        item.textContent = o.textContent;
        item.disabled = o.disabled;
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', i === select.selectedIndex);
        item.addEventListener('click', (e) => {
          e.preventDefault();
          const changed = select.selectedIndex !== i;
          select.selectedIndex = i;
          close();
          sync();
          btn.focus();
          if (changed) ['input', 'change'].forEach((t) => select.dispatchEvent(new Event(t, { bubbles: true })));
        });
        li.append(item);
        return li;
      }));
      list.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      list.scrollIntoView({ block: 'nearest' });
    };
    btn.addEventListener('click', (e) => { e.preventDefault(); if (list.hidden) open(); else close(); });
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !list.hidden) { e.stopPropagation(); close(); btn.focus(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (list.hidden) open();
        const items = [...list.querySelectorAll('button:not(:disabled)')];
        const at = items.indexOf(document.activeElement);
        items[(at + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
      }
    });
    new MutationObserver(sync).observe(select, { childList: true, subtree: true, characterData: true, attributes: true });
    sync();
  });
  // Сайт меняет значения и из кода (очистить фильтр, убрать условие): после любого действия сверяем подписи.
  const later = () => setTimeout(() => boxes.forEach((b) => b.sync()));
  ['click', 'change', 'reset'].forEach((t) => document.addEventListener(t, later, true));
  document.addEventListener('click', (e) => { if (!e.target.closest('.sel')) close(); });
})();

/* «Назад» (жест или кнопка телефона) закрывает открытую панель, а не уводит со страницы. */
(() => {
  'use strict';
  const layers = [
    ...[...document.querySelectorAll('dialog')].map((d) => ({ el: d, isOpen: () => d.open, close: () => d.close() })),
    ...[...document.querySelectorAll('.filters')].map((f) => ({ el: f, isOpen: () => f.classList.contains('is-open'), close: () => f.querySelector('.filters-apply')?.click() })),
    ...[...document.querySelectorAll('.top')].map((t) => ({ el: t, isOpen: () => t.classList.contains('is-open'), close: () => t.querySelector('.burger')?.click() })),
  ];
  const replace = history.replaceState.bind(history);
  let pushed = false;
  let url = location.href;
  // Фильтры переписывают адрес: запоминаем свежий, чтобы возврат его не откатил.
  history.replaceState = (...args) => { replace(...args); url = location.href; };
  const check = () => {
    const open = layers.some((l) => l.isOpen());
    if (open && !pushed) {
      pushed = true;
      url = location.href;
      history.pushState({ layer: true }, '');
    } else if (!open && pushed) {
      // закрыли крестиком: убираем лишний шаг из истории
      pushed = false;
      history.back();
    }
  };
  layers.forEach((l) => new MutationObserver(check).observe(l.el, { attributes: true, attributeFilter: ['open', 'class'] }));
  window.addEventListener('popstate', () => {
    if (location.href !== url) replace(null, '', url);
    if (!pushed) return;
    pushed = false;
    layers.filter((l) => l.isOpen()).forEach((l) => l.close());
  });
})();
