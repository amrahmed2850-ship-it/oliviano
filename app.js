/* القالب نفسه. كل اللي بيخص البراند في brands/<id>/brand.js — مفيش هنا أي اسم أو لون أو منتج. */
(async () => {
  const root = document.documentElement, app = document.getElementById('app');
  const q = new URLSearchParams(location.search);
  const brandId = /^[\w-]+$/.test(q.get('brand') || '') ? q.get('brand') : root.dataset.brand;
  await new Promise(done => {
    const s = document.createElement('script');
    s.src = `brands/${brandId}/brand.js`; s.onload = done;
    s.onerror = () => { app.textContent = `البراند "${brandId}" مش موجود في فولدر brands`; };
    document.head.append(s);
  });

  const b = window.BRAND, B = b.builder;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
  const wait = ms => new Promise(r => setTimeout(r, calm ? Math.min(ms, 150) : ms));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let L = b.langs.includes(q.get('lang')) ? q.get('lang') : b.langs[0];
  const t = v => v == null ? '' : typeof v === 'object' ? v[L] ?? v[b.langs[0]] : v;

  const UI = {
    ar: { order: 'الطلب', date: 'التاريخ', size: 'المقاس', total: 'الإجمالي', reset: 'ابدأ من جديد', base: 'الأساس', free: 'مجاني', go: 'اطلب دلوقتي', cut: 'اقطع', cutHint: 'اسحب بعرض المنتج عشان تقطّعه', skip: 'تخطي', name: 'سمّي طلبك (اختياري)', slices: 'عدد القطع', down: 'انزل للعروض', sections: 'الأقسام', call: 'كلمنا', follow: 'تابعنا', rights: 'جميع الحقوق محفوظة.', menu: 'القايمة', pick: 'اختار منطقتك', delivered: 'وصل!', again: 'اطلب تاني', phone: 'اتصل واطلب', hello: 'السلام عليكم، عايز أطلب:', items: 'المكونات', pickIt: 'اختارها', light: 'الإضاءة', auto: 'تلقائي', day: 'نهار', evening: 'مغرب', night: 'ليل', isNew: 'جديد', close: 'إغلاق', next: 'اللي بعده', prev: 'اللي قبله', only: 'فقط', details: 'تفاصيل الفاتورة', ride: 'انزل ووصّلها', site: 'إتمام الطلب', without: 'بدون', choose: 'الاختيار', slicing: 'التقطيع', packing: 'التغليف', riding: 'التوصيل', finish: 'إتمام الطلب', steps: 'خطوات الطلب', readyWa: 'طلبك جاهز، باقي بياناتك بس', deliver: 'توصيل', pickup: 'استلام من الفرع', fullname: 'الاسم', mobile: 'رقم الجوال', district: 'الحي', street: 'الشارع ورقم المبنى', mark: 'علامة مميزة (اختياري)', note: 'ملاحظات (اختياري)', confirm: 'أكّد الطلب', badMobile: 'اكتب رقم جوال صحيح', way: 'طريقة الاستلام', address: 'العنوان', sentTitle: 'باقي ضغطة واحدة', sentText: 'طلبك مكتوب كامل في واتساب. اضغط إرسال وبيوصل للفرع.', openWa: 'افتح واتساب', feeNote: 'رسوم التوصيل وطريقة الدفع يأكدها لك الفرع.', readySite: 'طلبك جاهز، كمّله وادفع من الموقع' },
    en: { order: 'Order', date: 'Date', size: 'Size', total: 'Total', reset: 'Start over', base: 'Base', free: 'Free', go: 'Order now', cut: 'Slice', cutHint: 'Drag across it to slice', skip: 'Skip', name: 'Name it (optional)', slices: 'Slices', down: 'Scroll to offers', sections: 'Sections', call: 'Call us', follow: 'Follow us', rights: 'All rights reserved.', menu: 'Menu', pick: 'Pick your area', delivered: 'Delivered!', again: 'Order again', phone: 'Call to order', hello: 'Hello, I would like to order:', items: 'Items', pickIt: 'Choose', light: 'Lighting', auto: 'Auto', day: 'Day', evening: 'Evening', night: 'Night', isNew: 'New', close: 'Close', next: 'Next', prev: 'Previous', only: 'Only', details: 'Receipt details', ride: 'Scroll to deliver', site: 'Complete order', without: 'No', choose: 'Choose', slicing: 'Slice', packing: 'Pack', riding: 'Deliver', finish: 'Complete order', steps: 'Order steps', readyWa: 'Your order is ready. We just need your details', deliver: 'Delivery', pickup: 'Pickup', fullname: 'Name', mobile: 'Mobile number', district: 'District', street: 'Street and building', mark: 'Landmark (optional)', note: 'Notes (optional)', confirm: 'Confirm order', badMobile: 'Enter a valid mobile number', way: 'Method', address: 'Address', sentTitle: 'One tap left', sentText: 'Your full order is written in WhatsApp. Press send and the branch gets it.', openWa: 'Open WhatsApp', feeNote: 'The branch will confirm the delivery fee and payment method.', readySite: 'Your order is ready. Complete and pay online' },
  };
  const u = k => b.ui?.[L]?.[k] ?? UI[L][k];

  /* ---------- الهوية ---------- */
  for (const [k, v] of Object.entries(b.colors)) root.style.setProperty(`--${k}`, v);
  root.style.setProperty('--display', `"${b.fonts.display}"`);
  root.style.setProperty('--hand', `"${b.fonts.hand}"`);
  const url = p => `url("${new URL(p, document.baseURI)}")`;
  root.style.setProperty('--surface', url(b.surface.image));
  if (B.box) root.style.setProperty('--box', url(B.box));
  document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${b.fonts.google}&display=swap"><meta name="theme-color" content="${b.colors.primary}">`);

  /* ---------- الحالة ---------- */
  const fresh = () => ({ phase: 'idle', group: B.groups[0].id, items: new Set(), preset: null, size: B.size, option: B.options?.[0].id, name: '', cuts: [] });
  const recipe = () => B.presets.find(p => p.id === S.preset);
  const removed = () => B.recipeOnly ? recipe().items.filter(i => !S.items.has(i)) : [];
  let S = fresh(), cat = 0, area = null, light = 'auto', run = 0, who = { way: 'deliver' };
  const byId = id => B.items.find(i => i.id === id);
  const price = () => priceOrder(B, S);
  const ready = () => S.items.size && (!B.required || [...S.items].some(i => byId(i).group === B.required));

  /* ---------- رسم المنتج ---------- */
  const zOf = it => 2 + B.groups.findIndex(g => g.id === it.group);
  // توزيع ثابت (زهرة عبّاد الشمس) ملفوف بزاوية لكل مكوّن عشان مايقعوش فوق بعض
  function itemHTML(it) {
    if (it.layer) return `<img class="obj__layer" data-item="${it.id}" style="z-index:${zOf(it)}" src="${it.layer}" alt="">`;
    const seed = B.items.indexOf(it), n = it.count || 8;
    return `<span class="obj__pieces" data-item="${it.id}" style="z-index:${zOf(it)}">${Array.from({ length: n }, (_, i) => {
      const a = i * 2.39996 + seed * 1.7, r = Math.sqrt((i + .55) / n) / 2;
      return `<img src="${it.piece}" alt="" style="--i:${i};--r:${(i * 97 + seed * 41) % 360}deg;width:${it.size || 14}%;left:${50 + Math.cos(a) * r * B.area.w}%;top:${50 + Math.sin(a) * r * B.area.h}%">`;
    }).join('')}</span>`;
  }
  // لو للوصفة صورة حقيقية (done) ومحدش شال منها حاجة، تطلع من الفرن بصورتها
  const objHTML = (ids, done, p = recipe()) => done && p?.done && p.items.length === ids.size && p.items.every(i => ids.has(i)) ? `<img class="obj__base" src="${p.done}" alt="">` : `<img class="obj__base" src="${done ? B.base.done || B.base.img : B.base.img}" alt="">${[...ids].map(i => itemHTML(byId(i))).join('')}`;
  const presetArt = id => { const p = B.presets.find(x => x.id === id); return `<span class="obj obj--mini" aria-hidden="true">${objHTML(new Set(p.items), true, p)}</span>`; };

  /* ---------- الصفحة ---------- */
  const NAV = [['builder', B.nav], ['offers', b.offers.title], ['menu', b.menu.title], ['story', b.story.title], ['branches', b.branches.title]];
  const logo = () => b.logo ? `<img src="${b.logo}" alt="${esc(t(b.name))}">` : `<b>${esc(t(b.name))}</b>`;
  const tel = `tel:${b.contact.phone}`, wa = b.contact.whatsapp && `https://wa.me/${b.contact.whatsapp}`;
  // من غير واتساب: صفحة المنتج نفسه على موقع الطلب
  const orderBtn = () => wa ? `<button class="btn" type="button" data-act="checkout">${u('site')}</button>` : `<a class="btn" href="${esc(recipe()?.url || b.contact.orderUrl)}" target="_blank" rel="noreferrer">${u('site')}</a>`;
  const finishBtns = () => `${orderBtn()}<a class="btn btn--ghost" href="${tel}">${u('phone')}</a><button class="btn btn--ghost" type="button" data-act="reset">${u('again')}</button>`;
  const icon = {
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z"/><path d="M8.8 8.2c-.6 2.6 3 6.6 6 6.6.9 0 1.4-.7 1.3-1.4l-1.9-.9-.9.9c-1.200-.4-2.300-1.500-2.700-2.700l.8-.9-.8-1.900c-.7-.200-1.500 0-1.800.3Z"/></svg>',
    tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h3l2 5-2.5 1.500a12 12 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z"/></svg>',
    tt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3v12.500a3.500 3.500 0 1 1-3.500-3.500M13 3c.3 3 2.500 5 5.500 5.200"/></svg>',
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h3l.5-3.500H14V7.500c0-1 .4-1.700 1.800-1.700h1.700V3h-2.600C12 3 10.500 4.600 10.500 7.200v2.300H7.500V13h3v8"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.600"/><circle cx="16.500" cy="7.500" r=".6"/></svg>',
  };
  const heading = (id, s) => `<div class="head"><h2 class="tag" id="${id}-h">${esc(t(s.title))}</h2>${s.sub ? `<p class="hand">${esc(t(s.sub))}</p>` : ''}</div>`;
  const arrows = `<button class="arr arr--p" type="button" data-arr="-1" aria-label="${UI.ar.prev}">›</button><button class="arr arr--n" type="button" data-arr="1" aria-label="${UI.ar.next}">‹</button>`;
  const scroller = (cls, html, tag = 'div') => `<div class="scr">${`<${tag} class="scr__t ${cls}">${html}</${tag}>`}${arrows}</div>`;

  const offers = b.offers.list.length, perRow = offers > 4 ? Math.ceil(offers / 2) : offers;
  function poster(o, i) {
    const inner = o.img ? `<img class="poster__img" src="${o.img}" alt="">` : `<span class="poster__art"><strong>${esc(t(o.title))}</strong><small>${esc(t(o.sub))}</small>${o.price ? `<em><i>${u('only')}</i>${o.price}<i>${esc(t(b.currency))}</i>${o.old ? `<s>${o.old}</s>` : ''}</em>` : ''}<span class="poster__pic">${o.art ? `<img src="${o.art}" alt="">` : presetArt(o.preset)}</span><span class="poster__logo">${logo()}</span></span>`;
    return `<li class="${i >= perRow ? 'r2' : ''}" style="--t:${[3, -1, 1.5, -4, 2.5, -2][i % 6]}deg"><i class="magnet ${i % 2 ? 'magnet--w' : ''}"></i><button class="poster" type="button" data-offer="${i}">${inner}<span class="hand">${esc(t(o.name))}</span></button></li>`;
  }

  function mapSVG() {
    const m = MAPS[b.branches.map]; if (!m) return '';
    const xs = m.outline.map(p => p[0]), ys = m.outline.map(p => p[1]);
    const k = Math.cos((Math.min(...ys) + Math.max(...ys)) / 2 * Math.PI / 180);
    const w = (Math.max(...xs) - Math.min(...xs)) * k, h = Math.max(...ys) - Math.min(...ys), z = Math.min(380 / w, 270 / h);
    const pt = ([x, y]) => [(250 - w * z / 2 + (x - Math.min(...xs)) * k * z).toFixed(1), (180 - h * z / 2 + (Math.max(...ys) - y) * z).toFixed(1)];
    return `<svg class="cloth__map" viewBox="0 0 500 360" role="group" aria-label="${esc(t(b.branches.title))}"><path class="land" d="M${m.outline.map(pt).join('L')}Z"/>${m.river ? `<path class="river" d="M${m.river.map(pt).join('L')}"/>` : ''}${b.branches.groups.map((g, i) => { const [x, y] = pt(g.at); return `<g class="pin ${i === (area?.g ?? 0) ? 'on' : ''}" data-pin="${i}" role="button" tabindex="0" aria-label="${esc(t(g.name))}"><circle cx="${x}" cy="${y}" r="15" fill="transparent"/><circle cx="${x}" cy="${y}" r="10"/><circle class="dot" cx="${x}" cy="${y}" r="6"/></g>`; }).join('')}</svg>`;
  }

  function page() {
    root.lang = L; root.dir = L === 'ar' ? 'rtl' : 'ltr';
    document.title = `${t(b.name)} — ${t(B.title)}`;
    $('meta[name=description]').content = `${t(b.tagline)} ${t(B.title)}`;
    app.innerHTML = `
<div class="surface" aria-hidden="true">${b.surface.props.map(p => `<img src="${p.img}" alt="" style="${p.side}:${p.x};top:${p.y};width:${p.w}">`).join('')}</div><div class="light" aria-hidden="true"></div>
<header class="bar"><i class="rail"></i><div class="bar__in">
  <a class="tick tick--logo ${b.logo ? 'tick--hang' : ''}" href="#builder"><i class="clip"></i>${logo()}</a>
  <nav id="nav" aria-label="${u('sections')}">${NAV.map(([id, n]) => `<a class="tick" href="#${id}" data-nav="${id}"><i class="clip"></i>${esc(t(n))}<i class="stamp">✓</i></a>`).join('')}</nav>
  <span class="tick tick--call"><i class="clip"></i>${wa ? `<a href="${wa}" target="_blank" rel="noreferrer" aria-label="WhatsApp">${icon.wa}</a>` : icon.tel}<a href="${tel}" dir="ltr">${esc(b.contact.phoneLabel)}</a></span>
  ${b.langs.length > 1 ? `<button class="tick tick--lang" type="button" id="lang"><i class="clip"></i>${L === 'ar' ? 'EN' : 'ع'}</button>` : ''}
  <button class="tick tick--menu" type="button" id="burger" aria-expanded="false" aria-controls="nav"><i class="clip"></i>${u('menu')} ☰</button>
</div></header>
<main>
<section id="builder" class="scene" data-phase="${S.phase}" aria-label="${esc(t(B.nav))}">
  <ol class="steps" id="steps" aria-label="${u('steps')}"></ol>
  <div class="panel" id="panel"></div>
  <div class="stage">
    <div class="spot"><div class="carrier" id="carrier"><i class="peel" aria-hidden="true"></i><i class="box" aria-hidden="true"></i><div class="obj" id="obj" role="img" aria-label="${esc(t(B.product))}"></div>
      <div class="lid" aria-hidden="true"><i></i><span>${logo()}<small class="hand" id="boxname"></small></span></div></div>
      <div class="timer" id="timer" role="status" hidden><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle id="ring" cx="50" cy="50" r="44" pathLength="1"/></svg><b></b><span>${esc(t(B.process?.label))}</span></div>
    </div>
    <div class="slot" id="slot"></div>
  </div>
  <div class="order" id="order"></div>
</section>
<section class="journey" id="journey" hidden aria-label="${esc(t(B.journey.to))}"></section>
<section id="offers" class="sec" aria-labelledby="offers-h"><div class="fridge" style="--n:${perRow}">${heading('offers', b.offers)}<i class="knob k1"></i><i class="knob k2"></i><i class="knob k3"></i>${scroller('posters', b.offers.list.map(poster).join(''), 'ul')}</div></section>
<section id="menu" class="sec" aria-labelledby="menu-h">${heading('menu', b.menu)}<div class="tabs" role="tablist">${b.menu.cats.map((c, i) => `<button class="${c.isNew ? 'new' : ''}" type="button" role="tab" data-cat="${i}"><i class="clip"></i>${c.isNew ? `${u('isNew')} · ` : ''}${esc(t(c.name))}</button>`).join('')}</div><div id="dishes" role="tabpanel"></div></section>
<section id="story" class="sec" aria-labelledby="story-h">${heading('story', { title: b.story.title })}<div class="flour">${b.story.year ? `<div class="year hand">${esc(b.story.year)}<svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M52 4C18 2 3 16 4 32S28 57 54 56 98 44 96 27 74 3 38 7"/></svg></div>` : ''}<div>${b.story.lines.map(l => `<p class="hand">${esc(t(l))}</p>`).join('')}</div></div></section>
<section id="branches" class="sec" aria-labelledby="branches-h">${heading('branches', b.branches)}<div class="cloth" id="cloth"></div><div class="runner" id="areas"></div></section>
</main>
<footer class="board"><div class="board__in hand">
  <div><span class="board__logo">${logo()}</span><p>${esc(t(b.tagline))}</p></div>
  <div><h3>${u('sections')}</h3>${NAV.map(([id, n]) => `<a href="#${id}">${esc(t(n))}</a>`).join('')}</div>
  <div><h3>${u('call')}</h3><a class="board__tel" href="${tel}" dir="ltr">${esc(b.contact.phoneLabel)}</a><h3>${u('follow')}</h3><p class="social">${[['facebook', icon.fb], ['instagram', icon.ig], ['tiktok', icon.tt]].filter(([k]) => b.contact[k]).map(([k, i]) => `<a href="${b.contact[k]}" target="_blank" rel="noreferrer" aria-label="${k}">${i}</a>`).join('')}</p></div>
  <p class="board__end"><span>© ${new Date().getFullYear()} ${esc(t(b.name))}. ${u('rights')}</span><button type="button" id="light"></button></p>
</div><i class="ledge" aria-hidden="true"></i></footer>
<dialog id="zoom"><button type="button" class="x" aria-label="${u('close')}">✕</button><div></div></dialog><dialog id="checkout" aria-label="${u('finish')}"><button type="button" class="x" aria-label="${u('close')}">✕</button><div></div></dialog>`;
    $$('[data-arr]').forEach(a => a.ariaLabel = u(a.dataset.arr > 0 ? 'next' : 'prev'));
    $('#obj').innerHTML = B.recipeOnly && S.phase === 'idle' ? objHTML(new Set(B.presets[0].items), true, B.presets[0]) : objHTML(S.items, S.phase === 'done' || S.phase === 'packed');
    panel(); slot(); order(); dishes(); branches(); setLight(); wedges(); spy(); arrowsFor();
    if (S.phase === 'packed') journey();
  }

  function panel() {
    $('#panel').innerHTML = `<h2>${esc(t(B.itemsTitle))}</h2><p>${esc(t(B.hint))}</p>${B.recipeOnly ? '' : `<div class="ptabs" role="tablist">${B.groups.map(g => `<button type="button" role="tab" aria-selected="${g.id === S.group}" data-group="${g.id}">${esc(t(g.name))}</button>`).join('')}</div>`}<div class="chips">${B.items.filter(i => B.recipeOnly ? recipe()?.items.includes(i.id) : i.group === S.group).map(i => `<button type="button" class="chip" data-chip="${i.id}" aria-pressed="${S.items.has(i.id)}"><img src="${i.chip || i.piece || i.layer}" alt="" draggable="false"><span>${esc(t(i.name))}</span></button>`).join('')}</div>`;
  }
  const syncChips = () => $$('[data-chip]').forEach(c => c.ariaPressed = S.items.has(c.dataset.chip));

  function slot() {
    const el = $('#slot');
    if (S.phase === 'idle') el.innerHTML = `<div class="intro"><h1>${esc(t(B.title))}</h1><p>${esc(t(b.tagline))}</p><button class="btn" type="button" id="start">${esc(t(B.cta))}</button></div><a class="down" href="#offers" aria-label="${u('down')}">↓</a>`;
    else if (S.phase === 'building') el.innerHTML = `<h2 class="slot__h">${esc(t(B.presetsTitle))}</h2>${scroller('presets', B.presets.map(p => `<li><button type="button" data-preset="${p.id}" aria-pressed="${S.preset === p.id}">${presetArt(p.id)}<span>${esc(t(p.name))}</span>${B.recipeOnly ? `<small>${p.price[S.size]} ${esc(t(b.currency))}</small>` : ''}</button></li>`).join(''), 'ul')}`;
    else if (S.phase === 'done') el.innerHTML = `${B.cut && S.cuts.length < 4 ? `<p class="hand">${u('cutHint')}</p>` : ''}`;
    else if (S.phase === 'packed') el.innerHTML = `<p class="hand">${u('ride')} ↓</p>`;
    else el.innerHTML = '';
    arrowsFor();
  }

  function order() {
    steps();
    const p = price(), cur = esc(t(b.currency)), edit = S.phase === 'building', open = $('.rec')?.classList.contains('open');
    const row = (k, v) => `<div class="row"><dt>${k}</dt><dd>${v}</dd></div>`;
    const size = B.sizes.find(s => s.id === S.size);
    const line = (n, v) => `<div class="row"><span>${n}</span>${v ? `<b>${v}</b>` : `<em>${B.recipeOnly ? '✓' : u('free')}</em>`}</div>`;
    const btn = edit ? ready() ? `<button class="btn" type="button" data-act="order">${u('go')}</button>` : `<button class="btn btn--wait" type="button" data-act="nudge">${esc(t(B.startFirst))}</button>`
      : S.phase === 'done' ? `${B.cut && S.cuts.length < 4 ? `<button class="btn ${S.cuts.length ? 'btn--ghost' : ''}" type="button" data-act="cut">${u('cut')}</button>` : ''}<button class="btn ${B.cut && !S.cuts.length ? 'btn--ghost' : ''}" type="button" data-act="pack">${esc(t(B.pack))}</button>`
      : S.phase === 'process' ? `<button class="btn btn--ghost" type="button" data-act="skip">${u('skip')}</button>`
      : S.phase === 'packed' ? `<p class="rec__ready">${u(wa ? 'readyWa' : 'readySite')}</p>${finishBtns()}` : '';
    $('#order').innerHTML = `<div class="rec ${open ? 'open' : ''}"><button class="rec__grip" type="button" data-act="grip" aria-expanded="${!!open}" aria-label="${u('details')}"></button><div class="rec__more">
      <div class="rec__logo">${logo()}</div>${b.logo ? `<p class="rec__name">${esc(t(b.name))}</p>` : ''}${S.phase === 'done' && B.process ? `<p class="rec__stamp">${esc(t(B.process.stamp))}</p>` : ''}
      <dl>${row(u('order'), esc(S.name || t(p.preset?.name) || t(B.product)))}${row(u('date'), new Date().toLocaleString(L === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { dateStyle: 'short', timeStyle: 'short' }))}
      ${B.sizes.length < 2 ? '' : row(u('size'), edit ? `<span class="sizes">${B.sizes.map(s => `<button type="button" data-size="${s.id}" aria-pressed="${s.id === S.size}">${esc(t(s.name))}</button>`).join('')}</span>` : esc(t(size.name)))}
      ${B.options ? row(`<label for="opt">${esc(t(B.optionLabel))}</label>`, edit ? `<select id="opt">${B.options.map(o => `<option value="${o.id}" ${o.id === S.option ? 'selected' : ''}>${esc(t(o.name))}${o.add ? ` +${o.add}` : ''}</option>`).join('')}</select>` : esc(t(p.option.name))) : ''}</dl>
      <div class="rec__lines">${p.base ? `${edit ? `<button type="button" class="reset" data-act="reset">${u('reset')}</button>` : ''}${line(`${u('base')} ${esc(t(p.preset?.name))}`, p.base)}${p.extra ? line(esc(t(p.option.name)), p.extra) : ''}${p.lines.map(l => line(esc(t(l.item.name)), l.price)).join('')}${removed().map(i => `<div class="row"><s>${esc(t(byId(i).name))}</s><em>${u('without')}</em></div>`).join('')}` : ''}</div></div>
      <div class="rec__foot"><p class="rec__total" aria-live="polite"><span>${u('total')}</span><b>${p.total} <small>${cur}</small></b></p><i class="code" aria-hidden="true"></i>
      ${S.phase === 'done' ? `<label class="rec__field"><span>${u('name')}</span><input id="oname" class="hand" maxlength="24" value="${esc(S.name)}" placeholder="${esc(t(B.nameHint))}"></label>` : ''}<div class="rec__btns">${btn}</div></div></div>`;
    $('#carrier').style.setProperty('--scale', size.scale || 1);
  }

  function waLink() {
    const p = price(), sep = L === 'ar' ? '، ' : ', ';
    return `${wa}?text=${encodeURIComponent([u('hello'), `${t(B.product)}: ${t(p.preset?.name) || t(B.product)}${S.name ? ` (${S.name})` : ''}`, `${u('size')}: ${t(B.sizes.find(s => s.id === S.size).name)}`.repeat(B.sizes.length > 1), p.option && `${t(B.optionLabel)}: ${t(p.option.name)}`, removed().length && `${u('without')}: ${removed().map(i => t(byId(i).name)).join(sep)}`, `${u('items')}: ${p.lines.map(l => t(l.item.name)).join(sep)}`, area?.name && `${t(b.branches.title)}: ${t(area.name)}`, `${u('total')}: ${p.total} ${t(b.currency)}`, `\n${u('fullname')}: ${who.name}`, `${u('mobile')}: ${who.mobile}`, `${u('way')}: ${u(who.way)}`, who.way === 'deliver' && `${u('address')}: ${[who.district, who.street, who.mark].filter(Boolean).join(sep)}`, who.note && `${u('note').replace(/ \(.*/, '')}: ${who.note}`].filter(Boolean).join('\n'))}`;
  }

  /* ---------- إتمام الطلب: البيانات والعنوان هنا، والطلب يتبعت كامل ---------- */
  function checkout() {
    const p = price(), f = (k, type = 'text', need = true, ac = 'off') => `<label><span>${u(k === 'name' ? 'fullname' : k)}</span><input name="${k}" type="${type}" maxlength="80" autocomplete="${ac}" ${need ? 'required' : ''} value="${esc(who[k] || '')}"></label>`;
    $('#checkout div').innerHTML = `<form id="details"><h2>${u('finish')}</h2>
      <p class="co__sum"><b>${esc(S.name || t(p.preset?.name) || t(B.product))}</b><strong>${p.total} ${esc(t(b.currency))}</strong></p>${removed().length ? `<p class="co__no">${u('without')}: ${removed().map(i => esc(t(byId(i).name))).join(L === 'ar' ? '، ' : ', ')}</p>` : ''}
      <div class="co__way" role="radiogroup" aria-label="${u('way')}">${['deliver', 'pickup'].map(k => `<label><input type="radio" name="way" value="${k}" ${who.way === k ? 'checked' : ''}><span>${u(k)}</span></label>`).join('')}</div>
      <div class="co__two">${f('name', 'text', true, 'name')}${f('mobile', 'tel', true, 'tel')}</div><fieldset class="co__two" ${who.way === 'pickup' ? 'disabled' : ''}>${f('street', 'text', true, 'street-address')}${f('district', 'text', true, 'address-level3')}${f('mark', 'text', false)}</fieldset>${f('note', 'text', false)}
      <p class="co__fee">${u('feeNote')}</p><div class="co__go"><button class="btn">${u('confirm')}</button></div></form>`;
    if (!$('#checkout').open) $('#checkout').showModal();
  }
  function send(form) {
    who = { ...who, ...Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()])) };
    who.mobile = who.mobile.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    const link = waLink();
    window.open(link, '_blank', 'noopener');
    S.sent = true; steps();
    $('#checkout div').innerHTML = `<h2>${u('sentTitle')}</h2><p>${u('sentText')}</p><a class="btn btn--wa" href="${esc(link)}" target="_blank" rel="noreferrer">${u('openWa')}</a>`;
  }
  const checkMobile = i => i.setCustomValidity(/^\+?[\d٠-٩]{9,14}$/.test(i.value.replace(/[\s-]/g, '')) ? '' : u('badMobile'));

  function dishes() {
    $$('[data-cat]').forEach((c, i) => c.ariaSelected = i === cat);
    const it = b.menu.cats[cat].items;
    $('#dishes').innerHTML = scroller(`dishes ${it.length > 5 ? 'two' : ''}`, it.map((d, i) => `<li style="--j:${[0, -5, 4, -2, 3][i % 5]}px;--t:${[-1, .8, -.6, 1.1, -.4][i % 5]}deg">${d.preset ? `<button type="button" data-start="${d.preset}">` : ''}<span class="plate"><img src="${d.img}" alt="" loading="lazy"></span><span class="ptag"><b>${esc(t(d.name))}</b>${t(d.size) ? `<i class="hand">${esc(t(d.size))}</i>` : ''}<strong>${d.price} <small>${esc(t(b.currency))}</small></strong></span>${d.preset ? `<span class="pick">${u('pickIt')}</span></button>` : ''}</li>`).join(''), 'ul');
    arrowsFor();
  }

  function branches() {
    const g = b.branches.groups[area?.g ?? 0];
    $('#cloth').hidden = !b.branches.map;
    $('#cloth').innerHTML = `${mapSVG()}<div class="cloth__tags"><b>${esc(t(g.name))}</b>${g.areas.map(a => `<span>${esc(t(a))}</span>`).join('')}</div>`;
    if (b.branches.groups.flatMap(x => x.areas).length < 2) $('#areas').outerHTML = `<a class="btn branch__call" href="${tel}">${u('phone')}</a>`;
    else $('#areas').innerHTML = `<p class="hand">${u('pick')}</p>${b.branches.groups.map((g, i) => g.areas.map((a, j) => `<button type="button" data-area="${i}.${j}" aria-pressed="${area?.g === i && area.j === j}">${esc(t(a))}</button>`).join('')).join('')}`;
  }

  /* ---------- البناء ---------- */
  const setPhase = p => { S.phase = p; $('#builder').dataset.phase = p; slot(); order(); };
  function steps() {
    const at = { building: 'choose', process: 'oven', done: B.cut && S.cuts.length < 4 ? 'slicing' : 'packing', packing: 'packing', packed: S.sent ? 'finish' : 'riding' }[S.phase];
    const all = ['choose', B.process && 'oven', B.cut && 'slicing', 'packing', 'riding', 'finish'].filter(Boolean), now = all.indexOf(at);
    $('#steps').innerHTML = all.map((k, i) => `<li class="${i < now ? 'ok' : ''}" ${i === now ? 'aria-current="step"' : ''}><i>${i < now ? '✓' : i + 1}</i><span>${k === 'oven' ? esc(t(B.process.label)) : u(k)}</span></li>`).join('');
  }
  function add(id) {
    const it = byId(id), g = B.groups.find(x => x.id === it.group);
    if (g.exclusive) [...S.items].filter(i => byId(i).group === g.id).forEach(remove);
    S.items.add(id);
    $('#obj').insertAdjacentHTML('beforeend', itemHTML(it));
    $('#obj').lastElementChild.classList.add('enter');
  }
  function remove(id) {
    S.items.delete(id);
    $$(`#obj [data-item="${id}"]`).forEach(n => { n.classList.add('leave'); setTimeout(() => n.remove(), calm ? 0 : 250); });
  }
  function toggle(id) { if (S.phase !== 'building') return; S.items.has(id) ? remove(id) : add(id); if (!S.items.size && !B.recipeOnly) S.preset = null; markPreset(); syncChips(); order(); }
  const markPreset = () => $$('[data-preset]').forEach(x => {
    if (!(x.ariaPressed = x.dataset.preset === S.preset) || x.dataset.preset !== S.preset) return;
    const s = x.closest('.scr__t'), a = x.getBoundingClientRect(), c = s.getBoundingClientRect();
    s.scrollBy({ left: a.x + a.width / 2 - c.x - c.width / 2, behavior: calm ? 'auto' : 'smooth' });
  });
  async function usePreset(id) {
    const me = ++run;
    [...S.items].forEach(remove);
    S.preset = id; markPreset();
    const items = B.presets.find(p => p.id === id).items;
    items.forEach(i => S.items.add(i)); B.recipeOnly ? panel() : syncChips(); order(); // السعر يظهر على طول، والمكونات تنزل بالدور
    for (const i of items) { await wait(260); if (me !== run || S.phase !== 'building' || !S.items.has(i)) { if (me !== run || S.phase !== 'building') break; continue; } if (!$(`#obj [data-item="${i}"]:not(.leave)`)) add(i); }
  }
  function reset() { run++; const l = S.phase === 'idle' ? 'idle' : 'building'; S = fresh(); S.phase = l; $('#journey').hidden = true; $('#carrier').className = 'carrier'; $('#carrier').style.transform = ''; $('#obj').innerHTML = objHTML([], false); setPhase(l); if (B.recipeOnly && l === 'building') usePreset(B.presets[0].id); else panel(); }

  function start(id) {
    if (S.phase !== 'idle' && S.phase !== 'building') reset();
    if (S.phase === 'idle') { setPhase('building'); $('#obj').innerHTML = objHTML(S.items, false); }
    id ||= B.recipeOnly && !S.preset && B.presets[0].id; // اختيار الزائر مايتمسحش
    if (id) usePreset(id);
  }

  async function process() {
    run++; const me = run;
    $('#builder').scrollIntoView();
    $('#obj').innerHTML = objHTML(S.items, false);
    $('.rec').classList.remove('open');
    if (B.process) {
      setPhase('process');
      const c = $('#carrier'), tm = $('#timer');
      c.classList.add('peeled'); await wait(700); c.classList.add('away'); await wait(700);
      if (me !== run) return;
      $('#obj').innerHTML = objHTML(S.items, true);
      tm.hidden = false; $('#ring').style.animationDuration = `${B.process.seconds}s`;
      for (let s = B.process.seconds; s > 0 && me === run && !S.skip; s--) { $('#timer b').textContent = `0:${String(s).padStart(2, '0')}`; await wait(1000); }
      $('#timer').hidden = true; if (me !== run) return;
      $('#carrier').classList.remove('away'); await wait(800); $('#carrier').classList.remove('peeled');
    } else $('#obj').innerHTML = objHTML(S.items, true);
    if (me === run) setPhase('done');
  }

  /* التقطيع: كل قطعة نسخة من المنتج مقصوصة بـclip-path بين خطين متجاورين */
  function wedges() {
    if (!S.cuts.length || !$('#obj')) return;
    const a = S.cuts.flatMap(c => [c, c + 180]).sort((x, y) => x - y), html = objHTML(S.items, true);
    $('#obj').innerHTML = a.map((from, i) => {
      const to = i + 1 < a.length ? a[i + 1] : a[0] + 360, mid = (from + to) / 2 * Math.PI / 180, pts = ['50% 50%'];
      for (let k = 0; k <= 6; k++) { const r = (from + (to - from) * k / 6) * Math.PI / 180; pts.push(`${50 + Math.cos(r) * 80}% ${50 + Math.sin(r) * 80}%`); }
      return `<span class="wedge" style="clip-path:polygon(${pts});transform:translate(${Math.cos(mid) * 2.2}%,${Math.sin(mid) * 2.2}%)">${html}</span>`;
    }).join('');
  }
  function cut(deg) {
    deg = ((deg % 180) + 180) % 180;
    if (S.cuts.length >= 4 || S.cuts.some(c => Math.min(Math.abs(c - deg), 180 - Math.abs(c - deg)) < 12)) return;
    S.cuts.push(deg); wedges();
    const k = document.createElement('i'); k.className = 'knife'; k.style.setProperty('--a', `${deg}deg`); $('#carrier').append(k); setTimeout(() => k.remove(), 550);
    slot(); order();
  }
  async function pack() {
    $('#builder').scrollIntoView();
    setPhase('packing'); $('#boxname').textContent = S.name; $('#carrier').classList.add('boxed'); await wait(900);
    if (S.phase !== 'packing') return;
    $('#carrier').classList.add('closed'); await wait(900);
    if (S.phase === 'packing') { setPhase('packed'); journey(); }
  }

  /* ---------- التوصيل: العلبة بتمشي على خط طباشير مع السكرول ---------- */
  function journey() {
    const j = $('#journey'); j.hidden = false; $('#carrier').classList.add('boxed', 'closed');
    const w = j.clientWidth, h = j.clientHeight, sx = L === 'ar' ? -1 : 1, m = Math.min(300, w * .3), foot = w < 600 ? 290 : 230, end = h - foot;
    const d = `M${w / 2} 0C${w / 2} ${h * .12} ${w / 2 + m * sx} ${h * .1} ${w / 2 + m * sx} ${h * .28}S${w / 2 - m * sx} ${h * .42} ${w / 2 - m * sx} ${h * .58}S${w / 2} ${end - 160} ${w / 2} ${end - 44}`;
    j.innerHTML = `<svg width="${w}" height="${h}" aria-hidden="true"><defs><mask id="mk"><path id="reveal" d="${d}" pathLength="1"/></mask></defs><path class="chalk dash" d="${d}" mask="url(#mk)"/>
      <g class="chalk" transform="translate(${w / 2 - m * sx * .9} 90)"><path d="M-46 30V0Q-46-40 0-42Q46-40 46 0V30ZM-22 30V8Q-22-10 0-10Q22-10 22 8V30M-56 30H56"/><text y="58">${esc(t(B.journey.from))}</text></g>
      <g class="chalk" transform="translate(${w / 2} ${end + 95})"><path d="M-62 0V-78H62V0M-78-72L0-134L78-72M-15 0V-42H15V0M-48-62H-26V-42H-48ZM26-62H48V-42H26ZM-92 0H92"/><text y="30">${esc(t(area?.name) || t(B.journey.to))}</text></g></svg>
      <div class="rider" id="rider"><svg viewBox="0 0 130 72" aria-hidden="true"><path d="M26 56H46Q52 38 70 38H92L104 56M36 38H70M92 38L98 12L110 10"/><circle cx="26" cy="58" r="11"/><circle cx="104" cy="58" r="11"/></svg><span>${logo()}</span></div>
      <div class="arrived" id="arrived"><p class="hand" role="status" style="bottom:${foot + 126}px"></p><div>${finishBtns()}</div></div>`;
    ride();
  }
  function ride() {
    const j = $('#journey'); if (!j || j.hidden) return;
    const p = $('#reveal'), box = j.getBoundingClientRect(), len = p.getTotalLength();
    const k = Math.min(1, Math.max(0, (innerHeight * .55 - box.top) / (box.height - innerHeight * .45)));
    const a = p.getPointAtLength(k * len), c = p.getPointAtLength(Math.min(len, k * len + 4));
    $('#rider').style.transform = `translate(${a.x}px,${a.y}px) scaleX(${c.x < a.x - .1 ? -1 : 1})`;
    $('#rider span').style.transform = `scaleX(${c.x < a.x - .1 ? -1 : 1})`;
    p.style.strokeDashoffset = 1 - k;
    const there = k > .97; $('#arrived').classList.toggle('on', there);
    const st = $('#arrived p'); if (there !== !!st.textContent) st.textContent = there ? u('delivered') : '';
    $('#carrier').classList.toggle('left', k > .02);
  }

  /* ---------- الإضاءة ---------- */
  function setLight() {
    const h = new Date().getHours();
    root.dataset.light = light !== 'auto' ? light : h >= 19 || h < 5 ? 'night' : h >= 16 ? 'evening' : 'day';
    $('#light').textContent = `☾ ${u('light')}: ${u(light)}`;
  }

  /* ---------- أدوات الصفحة ---------- */
  let io;
  function spy() {
    io?.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && $$('[data-nav]').forEach(n => n.dataset.nav === e.target.id ? n.setAttribute('aria-current', 'true') : n.removeAttribute('aria-current'))), { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach(([id]) => io.observe($('#' + id)));
  }
  const arrowsFor = () => requestAnimationFrame(() => $$('.scr').forEach(s => {
    const e = $('.scr__t', s), up = () => { const x = Math.abs(e.scrollLeft), max = e.scrollWidth - e.clientWidth; $('.arr--p', s).hidden = x < 24; $('.arr--n', s).hidden = x > max - 8; };
    e.onscroll = up; up();
  }));

  const ACT = { order: process, cut: () => cut([0, 90, 45, 135].find(a => !S.cuts.some(c => Math.min(Math.abs(c - a), 180 - Math.abs(c - a)) < 12)) ?? 0), pack, skip() { S.skip = true; $('#timer').hidden = true; }, checkout() { checkout(); checkMobile($('[name=mobile]')); }, reset() { reset(); $('#builder').scrollIntoView(); }, nudge() { S.group = B.required; panel(); $('#panel').animate([{ translate: '0' }, { translate: '-6px' }, { translate: '6px' }, { translate: '0' }], 300); }, grip() { const o = $('.rec').classList.toggle('open'); $('.rec__grip').ariaExpanded = o; } };

  let dragged = false;
  app.addEventListener('submit', e => { e.preventDefault(); send(e.target); });
  app.addEventListener('input', e => { if (e.target.form?.id === 'details') who[e.target.name] = e.target.value; if (e.target.name === 'mobile') checkMobile(e.target); if (e.target.name === 'way') { who.way = e.target.value; $('#details fieldset').disabled = who.way === 'pickup'; } });
  app.addEventListener('click', e => {
    const el = e.target.closest('button,a,[data-pin]'); if (!el) return;
    const d = el.dataset;
    if (el.id === 'start') start();
    else if ('start' in d) { el.closest('dialog')?.close(); start(d.start); $('#builder').scrollIntoView(); }
    else if (el.id === 'lang') { L = L === 'ar' ? 'en' : 'ar'; const y = scrollY; page(); scrollTo({ top: y, behavior: 'instant' }); }
    else if (el.id === 'burger') { const o = $('.bar').classList.toggle('open'); el.ariaExpanded = o; }
    else if (el.id === 'light') { const m = ['auto', 'day', 'evening', 'night']; light = m[(m.indexOf(light) + 1) % 4]; setLight(); }
    else if (d.act) ACT[d.act]();
    else if (d.group) { S.group = d.group; panel(); $(`[data-group="${d.group}"]`).focus({ preventScroll: true }); }
    else if (d.chip) { if (!dragged) toggle(d.chip); }
    else if (d.preset) usePreset(d.preset);
    else if (d.size) { S.size = d.size; order(); $(`[data-size="${d.size}"]`).focus({ preventScroll: true }); }
    else if (d.cat) { cat = +d.cat; dishes(); }
    else if (d.pin) { area = { g: +d.pin }; branches(); }
    else if (d.area) { const [g, j] = d.area.split('.').map(Number); area = { g, j, name: b.branches.groups[g].areas[j] }; branches(); $(`[data-area="${d.area}"]`).focus({ preventScroll: true }); if (S.phase === 'packed') { order(); journey(); } }
    else if (d.offer) { const o = b.offers.list[d.offer]; $('#zoom div').innerHTML = `${el.innerHTML}${o.order ? `<button class="btn" type="button" data-start>${esc(t(B.cta))}</button>` : `<a class="btn" target="_blank" rel="noreferrer" href="${wa ? `${wa}?text=${encodeURIComponent(`${u('hello')} ${t(o.name)}`)}` : tel}">${u('call')}</a>`}`; $('#zoom').showModal(); }
    else if (d.arr) { const s = $('.scr__t', el.parentElement); s.scrollBy({ left: d.arr * s.clientWidth * .7 * (root.dir === 'rtl' ? -1 : 1), behavior: calm ? 'auto' : 'smooth' }); }
    else if (el.closest('#zoom') || el.matches('.x')) el.closest('dialog').close();
    if (el.closest('#nav')) { $('.bar').classList.remove('open'); $('#burger').ariaExpanded = false; }
  });
  app.addEventListener('click', e => { if (e.target.id === 'zoom') e.target.close(); });
  app.addEventListener('keydown', e => { if (e.target.dataset?.pin && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const p = e.target.dataset.pin; area = { g: +p }; branches(); $(`[data-pin="${p}"]`).focus(); } });
  app.addEventListener('change', e => { if (e.target.id === 'opt') { S.option = e.target.value; order(); $('#opt').focus({ preventScroll: true }); } });
  app.addEventListener('input', e => { if (e.target.id === 'oname') S.name = e.target.value; });

  // سحب المكوّن بالماوس، وسحب خط التقطيع بالماوس أو الصباع
  app.addEventListener('pointerdown', e => {
    dragged = false;
    const chip = e.target.closest('[data-chip]'), c = $('#carrier'), sx = e.clientX, sy = e.clientY;
    const slicing = B.cut && S.phase === 'done' && e.target.closest('.spot');
    if (!(chip && e.pointerType === 'mouse') && !slicing) return;
    let ghost;
    const move = m => {
      if (!chip || (!ghost && Math.hypot(m.clientX - sx, m.clientY - sy) < 8)) return;
      if (!ghost) { ghost = $('img', chip).cloneNode(); ghost.className = 'ghost'; document.body.append(ghost); dragged = true; }
      ghost.style.transform = `translate(${m.clientX}px,${m.clientY}px)`;
    };
    const end = m => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end);
      setTimeout(() => dragged = false); ghost?.remove(); const r = c.getBoundingClientRect();
      if (m.type === 'pointercancel') return;
      if (ghost && !S.items.has(chip.dataset.chip) && Math.hypot(m.clientX - r.x - r.width / 2, m.clientY - r.y - r.height / 2) < r.width * .6) toggle(chip.dataset.chip);
      if (slicing && Math.hypot(m.clientX - sx, m.clientY - sy) > r.width * .4) cut(Math.atan2(m.clientY - sy, m.clientX - sx) * 180 / Math.PI);
    };
    addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end);
  });
  let raf = 0;
  addEventListener('scroll', () => { raf ||= requestAnimationFrame(() => { raf = 0; ride(); $('.bar').classList.toggle('solid', scrollY > 30); }); }, { passive: true });
  let width = innerWidth;
  addEventListener('resize', () => { arrowsFor(); if (width !== innerWidth) { width = innerWidth; if (S.phase === 'packed') journey(); } });

  page();
})();
