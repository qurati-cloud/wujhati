// Wujhati trip planner: one form, one trip page (flights, eSIM, transfers, cars, destination info).
// Uses globals from app.js at call time: $, E, L, S, t, i, lang, page, render, parseAiralo, sharedDestination.
(() => {
  const FN = 'https://dpvzzkhbsicbkjaazjjd.supabase.co/functions/v1/wujhati-flights';
  const MARKER = '811337';
  const CUR={"AT":"EUR","BE":"EUR","HR":"EUR","CY":"EUR","EE":"EUR","FI":"EUR","FR":"EUR","DE":"EUR","GR":"EUR","IE":"EUR","IT":"EUR","LV":"EUR","LT":"EUR","LU":"EUR","MT":"EUR","NL":"EUR","PT":"EUR","SK":"EUR","SI":"EUR","ES":"EUR","AD":"EUR","MC":"EUR","SM":"EUR","VA":"EUR","ME":"EUR","XK":"EUR","GF":"EUR","GP":"EUR","MQ":"EUR","RE":"EUR","YT":"EUR","BL":"EUR","MF":"EUR","PM":"EUR","US":"USD","CA":"CAD","GB":"GBP","LB":"LBP","TR":"TRY","AE":"AED","SA":"SAR","QA":"QAR","KW":"KWD","BH":"BHD","OM":"OMR","JO":"JOD","EG":"EGP","MA":"MAD","DZ":"DZD","TN":"TND","LY":"LYD","SY":"SYP","IQ":"IQD","IR":"IRR","YE":"YER","SD":"SDG","PS":"ILS","IL":"ILS","CH":"CHF","LI":"CHF","NO":"NOK","SE":"SEK","DK":"DKK","IS":"ISK","PL":"PLN","CZ":"CZK","HU":"HUF","RO":"RON","BG":"BGN","RS":"RSD","BA":"BAM","MK":"MKD","AL":"ALL","MD":"MDL","UA":"UAH","BY":"BYN","RU":"RUB","GE":"GEL","AM":"AMD","AZ":"AZN","KZ":"KZT","UZ":"UZS","KG":"KGS","TJ":"TJS","TM":"TMT","AF":"AFN","PK":"PKR","IN":"INR","BD":"BDT","LK":"LKR","NP":"NPR","BT":"BTN","MV":"MVR","CN":"CNY","HK":"HKD","MO":"MOP","TW":"TWD","JP":"JPY","KR":"KRW","MN":"MNT","TH":"THB","VN":"VND","LA":"LAK","KH":"KHR","MM":"MMK","MY":"MYR","SG":"SGD","ID":"IDR","PH":"PHP","BN":"BND","TL":"USD","AU":"AUD","NZ":"NZD","FJ":"FJD","PG":"PGK","MX":"MXN","GT":"GTQ","HN":"HNL","SV":"USD","NI":"NIO","CR":"CRC","PA":"PAB","CU":"CUP","DO":"DOP","HT":"HTG","JM":"JMD","BS":"BSD","BB":"BBD","TT":"TTD","PR":"USD","CO":"COP","VE":"VES","EC":"USD","PE":"PEN","BO":"BOB","CL":"CLP","AR":"ARS","UY":"UYU","PY":"PYG","BR":"BRL","GY":"GYD","SR":"SRD","ZA":"ZAR","NG":"NGN","GH":"GHS","KE":"KES","TZ":"TZS","UG":"UGX","RW":"RWF","ET":"ETB","SN":"XOF","CI":"XOF","ML":"XOF","BF":"XOF","NE":"XOF","TG":"XOF","BJ":"XOF","GW":"XOF","CM":"XAF","GA":"XAF","TD":"XAF","CF":"XAF","CG":"XAF","GQ":"XAF","CD":"CDF","AO":"AOA","ZM":"ZMW","ZW":"ZWL","MW":"MWK","MZ":"MZN","NA":"NAD","BW":"BWP","LS":"LSL","SZ":"SZL","MG":"MGA","MU":"MUR","SC":"SCR","CV":"CVE","GM":"GMD","GN":"GNF","SL":"SLE","LR":"LRD","MR":"MRU","SO":"SOS","DJ":"DJF","ER":"ERN","SS":"SSP","BI":"BIF","KM":"KMF"};

  const ICONS = {
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.3 6-5.3s5.4 1.9 6 5.3"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14.6c2.4.2 4 1.8 4.5 4.4"/>',
    plane: '<path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z"/><path d="M10 13l4-4"/>',
    sim: '<path d="M7 3h7l4 4v12.5A1.5 1.5 0 0 1 16.5 21h-9A1.5 1.5 0 0 1 6 19.5v-15A1.5 1.5 0 0 1 7.5 3z"/><rect x="9" y="11" width="6" height="6" rx="1"/>',
    car: '<path d="M4 16v-4l2-5h12l2 5v4M4 16h16M4 16v2.5M20 16v2.5"/><circle cx="7.5" cy="13.5" r=".8"/><circle cx="16.5" cy="13.5" r=".8"/>',
    van: '<path d="M3 16V8a2 2 0 0 1 2-2h10l5 5v5M3 16h17"/><circle cx="7.5" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/><path d="M15 6v5h5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    swap: '<path d="M8 4v16M8 20l-3-3M8 20l3-3M16 20V4M16 4l-3 3M16 4l3 3"/>',
    home: '<path d="M4 11l8-6.5 8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 19z"/><path d="M10 20.5v-5h4v5"/>',
    ticket: '<path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5V14a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    bookmark: '<path d="M6.5 4h11a1 1 0 0 1 1 1v15l-6.5-4-6.5 4V5a1 1 0 0 1 1-1z"/>',
    share: '<path d="M14 5l6 6-6 6M20 11h-8a7 7 0 0 0-7 7"/>',
    coins: '<ellipse cx="9" cy="7" rx="5" ry="2.5"/><path d="M4 7v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V7"/><path d="M10 15.5c.6 1.2 2.5 2 5 2 2.8 0 5-1.1 5-2.5v-4c0-1.4-2.2-2.5-5-2.5"/>'
  };
  window.wjIcon = (n, cls) => '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[n] || '') + '</svg>';
  const ic = n => window.wjIcon(n);
  const loc = () => ['ar', 'en', 'fr'][i()];
  const tx = (a, e, f) => t(a, e, f);

  // ---- Arabic number–noun grammar helpers ----
  const arCount = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : (n >= 3 && n <= 10 ? n + ' ' + few : n + ' ' + many);
  const travelersText = n => loc() === 'ar' ? arCount(n, 'مسافر واحد', 'مسافران', 'مسافرين', 'مسافرًا') : loc() === 'fr' ? n + (n === 1 ? ' voyageur' : ' voyageurs') : n + (n === 1 ? ' traveler' : ' travelers');
  const stopsText = n => n === 0 ? tx('مباشر', 'Direct', 'Direct') : loc() === 'ar' ? arCount(n, 'توقف واحد', 'توقفان', 'توقفات', 'توقفًا') : loc() === 'fr' ? n + (n === 1 ? ' escale' : ' escales') : n + (n === 1 ? ' stop' : ' stops');
  const daysText = n => loc() === 'ar' ? arCount(n, 'يوم واحد', 'يومان', 'أيام', 'يومًا') : loc() === 'fr' ? n + (n === 1 ? ' jour' : ' jours') : n + (n === 1 ? ' day' : ' days');
  const hoursText = n => loc() === 'ar' ? arCount(n, 'ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة') : n + (loc() === 'fr' ? ' h' : (n === 1 ? ' hour' : ' hours'));
  const fmtDate = (d, opts) => { try { return new Intl.DateTimeFormat(loc() === 'ar' ? 'ar-u-nu-latn' : loc(), opts || { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(d)); } catch { return d; } };
  const fmtTime = d => { try { return new Intl.DateTimeFormat(loc() === 'ar' ? 'ar-u-nu-latn' : loc(), { hour: '2-digit', minute: '2-digit' }).format(new Date(d)); } catch { return ''; } };
  const money = (v, cur) => { try { return new Intl.NumberFormat(loc() === 'ar' ? 'ar-u-nu-latn' : loc(), { style: 'currency', currency: cur.toUpperCase(), maximumFractionDigits: 0 }).format(v); } catch { return Math.round(v) + ' ' + cur.toUpperCase(); } };
  const today = () => new Date().toISOString().slice(0, 10);
  const ddmm = d => d.slice(8, 10) + d.slice(5, 7);

  // ---- shared plan in URL ----
  try {
    const p = new URLSearchParams(location.search).get('plan');
    if (p) { const plan = JSON.parse(decodeURIComponent(escape(atob(p.replace(/-/g, '+').replace(/_/g, '/'))))); if (validPlan(plan)) localStorage.setItem('wj-plan', JSON.stringify(plan)); }
  } catch {}
  function validPlan(p) {
    const okPlace = x => x && /^[A-Z]{3}$/.test(x.code || '') && typeof x.name === 'string' && /^[A-Z]{2}$/.test(x.country_code || '');
    return p && okPlace(p.from) && okPlace(p.to) && /^\d{4}-\d{2}-\d{2}$/.test(p.depart || '') && (!p.ret || /^\d{4}-\d{2}-\d{2}$/.test(p.ret)) && Number.isInteger(p.adults) && p.adults >= 1 && p.adults <= 9;
  }
  const encodePlan = p => btoa(unescape(encodeURIComponent(JSON.stringify(p)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const prevShare = window.wjShareUrl;
  window.wjShareUrl = () => {
    const plan = L('plan', null);
    if (page === 'trip' && validPlan(plan)) { const u = new URL('./', location.href); u.searchParams.set('page', 'trip'); u.searchParams.set('lang', lang); u.searchParams.set('plan', encodePlan(plan)); return u.href; }
    return prevShare ? prevShare() : location.href;
  };

  // ---- form ----
  const field = (name, label, icon, html) => '<label class="pf-field pf-' + name + '"><span class="pf-ic">' + ic(icon) + '</span><span class="pf-body"><span class="pf-lab">' + label + '</span>' + html + '</span></label>';
  function placeField(name, label, placeholder, value) {
    return '<div class="pf-place pf-' + name + '">' + field(name, label, 'pin', '<input name="' + name + '" autocomplete="off" required maxlength="60" placeholder="' + E(placeholder) + '" value="' + E(value ? value.name + ' (' + value.code + ')' : '') + '" data-code="' + E(value?.code || '') + '">') + '<div class="pf-suggest" role="listbox"></div></div>';
  }
  window.plannerForm = (compact) => {
    const p = L('plan', null) || {};
    return '<form id="plannerForm" class="planner-form' + (compact ? ' compact' : '') + '" novalidate>' +
      '<div class="pf-route">' + placeField('from', tx('من', 'From', 'De'), tx('مدينة الانطلاق', 'Departure city', 'Ville de départ'), p.from) +
      '<button type="button" class="pf-swap" aria-label="' + tx('تبديل', 'Swap', 'Inverser') + '">' + ic('swap') + '</button>' +
      placeField('to', tx('إلى', 'To', 'À'), tx('إلى أين تسافر؟', 'Where to?', 'Où allez-vous ?'), p.to) + '</div>' +
      '<div class="pf-dates">' + field('depart', tx('الذهاب', 'Depart', 'Aller'), 'cal', '<input type="date" name="depart" required min="' + today() + '" value="' + E(p.depart || '') + '">') +
      field('ret', tx('العودة (اختياري)', 'Return (optional)', 'Retour (facultatif)'), 'cal', '<input type="date" name="ret" min="' + today() + '" value="' + E(p.ret || '') + '">') + '</div>' +
      field('adults', tx('المسافرون', 'Travelers', 'Voyageurs'), 'users', '<select name="adults">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '<option value="' + n + '"' + ((p.adults || 1) === n ? ' selected' : '') + '>' + E(travelersText(n)) + '</option>').join('') + '</select>') +
      '<button class="primary pf-go" type="submit">' + ic('search') + '<span>' + tx('جهّز رحلتي', 'Plan my trip', 'Préparer mon voyage') + '</span></button>' +
      '<p class="pf-error" role="alert"></p></form>';
  };
  window.plannerHero = () => '<section class="planner-hero">' +
    '<div class="ph-top"><svg class="ph-path" viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 120 C 90 40, 200 150, 330 50" fill="none" stroke="#ffffff59" stroke-width="2" stroke-dasharray="6 8"/></svg>' +
    '<svg class="ph-plane" viewBox="0 0 64 64" aria-hidden="true"><path d="M4 30 L60 8 L40 56 L30 36 Z" fill="#f6ae53"/><path d="M30 36 L60 8 L26 32 Z" fill="#e08f2e"/><path d="M30 36 L34 50 L40 56 Z" fill="#c97a1f"/></svg>' +
    '<svg class="ph-compass" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#f6ae53"/><circle cx="32" cy="32" r="20" fill="#fff7ea"/><path d="M32 14 L37 32 L32 50 L27 32 Z" fill="#e2553b"/><path d="M32 32 L37 32 L32 50 Z" fill="#0b4f5a"/><circle cx="32" cy="32" r="3" fill="#0b2f3a"/></svg>' +
    '<span class="ph-badge">' + ic('plane') + tx('تطبيق واحد لكل الرحلة', 'One app for the whole trip', 'Une appli pour tout le voyage') + '</span>' +
    '<h1>' + tx('رحلتك كاملة بكبسة زر', 'Your whole trip in one tap', 'Tout votre voyage en un clic') + '</h1>' +
    '<p>' + tx('طيران، إنترنت، نقل من المطار وسيارات… قارن الأسعار واختر بنفسك.', 'Flights, internet, airport transfers and cars — compare prices and choose yourself.', 'Vols, internet, transferts et voitures — comparez et choisissez.') + '</p></div>' +
    '<div class="ph-card"><div class="ph-tabs" role="tablist">' +
    [['trip', 'plane', tx('رحلات', 'Trips', 'Voyages')], ['esim', 'sim', 'eSIM'], ['car', 'car', tx('سيارات', 'Cars', 'Voitures')], ['transfer', 'van', tx('نقل المطار', 'Transfers', 'Transferts')]].map(([pg, icn, lab], n) => '<button type="button" role="tab"' + (n === 0 ? ' class="on" aria-selected="true"' : ' data-page="' + pg + '"') + '>' + ic(icn) + '<span>' + E(lab) + '</span></button>').join('') + '</div>' +
    window.plannerForm(false) + '</div>' +
    '<div class="ph-chips"><button type="button" data-page="currency">' + ic('coins') + E(tx('العملات', 'Currency', 'Devises')) + '</button><button type="button" data-page="services" class="more">' + ic('grid') + E(tx('كل خدماتنا', 'All our services', 'Tous nos services')) + '</button></div></section>';

  async function searchPlaces(term) {
    const r = await fetch(FN + '?action=places&locale=' + loc() + '&term=' + encodeURIComponent(term), { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw Error('places');
    return r.json();
  }
  function bindPlace(input, store) {
    const box = input.parentElement.querySelector('.pf-suggest');
    let timer, seq = 0;
    input.addEventListener('input', () => {
      input.dataset.code = ''; store[input.name] = null; clearTimeout(timer);
      const term = input.value.trim(); box.innerHTML = '';
      if (term.length < 2) return;
      timer = setTimeout(async () => {
        const my = ++seq;
        try {
          const list = await searchPlaces(term);
          if (my !== seq) return;
          box.innerHTML = '';
          for (const p of list) {
            if (!p.code) continue;
            const b = document.createElement('button'); b.type = 'button'; b.className = 'pf-opt';
            b.textContent = p.name + (p.country ? '، ' + p.country : '') + ' (' + p.code + ')';
            b.onclick = () => { store[input.name] = p; input.value = p.name + ' (' + p.code + ')'; input.dataset.code = p.code; box.innerHTML = ''; };
            box.appendChild(b);
          }
          if (!box.children.length) box.textContent = tx('لا نتائج', 'No results', 'Aucun résultat');
        } catch { if (my === seq) box.textContent = tx('تعذر البحث الآن', 'Search unavailable', 'Recherche indisponible'); }
      }, 250);
    });
    input.addEventListener('blur', () => setTimeout(() => { box.innerHTML = ''; }, 200));
  }
  function bindForm() {
    const form = $('plannerForm'); if (!form || form.dataset.bound) return; form.dataset.bound = '1';
    const old = L('plan', null) || {};
    const store = { from: old.from || null, to: old.to || null };
    bindPlace(form.elements.from, store); bindPlace(form.elements.to, store);
    const err = form.querySelector('.pf-error');
    const sw = form.querySelector('.pf-swap');
    if (sw) sw.onclick = () => { const f = form.elements.from, t2 = form.elements.to; [f.value, t2.value] = [t2.value, f.value]; [f.dataset.code, t2.dataset.code] = [t2.dataset.code, f.dataset.code]; [store.from, store.to] = [store.to, store.from]; };
    form.elements.depart.addEventListener('change', () => { form.elements.ret.min = form.elements.depart.value || today(); });
    form.onsubmit = async e => {
      e.preventDefault(); err.textContent = '';
      for (const k of ['from', 'to']) {
        if (!store[k] && form.elements[k].value.trim().length >= 2) {
          try { const list = await searchPlaces(form.elements[k].value.trim()); if (list[0]?.code) store[k] = list[0]; } catch {}
        }
      }
      const depart = form.elements.depart.value, ret = form.elements.ret.value, adults = Number(form.elements.adults.value);
      if (!store.from || !store.to) { err.textContent = tx('اختر مدينة الانطلاق والوجهة من القائمة.', 'Choose both cities from the list.', 'Choisissez les deux villes dans la liste.'); return; }
      if (store.from.code === store.to.code) { err.textContent = tx('مدينة الانطلاق والوجهة متطابقتان.', 'Departure and destination are the same.', 'Départ et destination identiques.'); return; }
      if (!depart || depart < today()) { err.textContent = tx('اختر تاريخ ذهاب صحيحًا.', 'Choose a valid departure date.', 'Choisissez une date valide.'); return; }
      if (ret && ret < depart) { err.textContent = tx('تاريخ العودة قبل تاريخ الذهاب.', 'Return is before departure.', 'Retour avant le départ.'); return; }
      const clean = p => ({ code: p.code, name: p.name, country: p.country || '', country_code: p.country_code || '', lat: p.lat, lon: p.lon });
      S('plan', { from: clean(store.from), to: clean(store.to), depart, ret: ret || '', adults });
      S('destination', store.to.name);
      page = 'trip'; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  }

  // ---- trip page ----
  window.plannerTripPage = () => {
    const p = L('plan', null);
    if (!validPlan(p)) return '<h2>' + tx('جهّز رحلتك', 'Plan your trip', 'Préparez votre voyage') + '</h2><section class="panel">' + window.plannerForm(true) + '</section>';
    const nights = p.ret ? Math.round((new Date(p.ret) - new Date(p.depart)) / 864e5) : 0;
    return '<section class="trip-head"><div><small>' + tx('رحلتي', 'My trip', 'Mon voyage') + '</small><h2>' + E(p.from.name) + ' <span aria-hidden="true">←</span> ' + E(p.to.name) + '</h2>' +
      '<p>' + E(fmtDate(p.depart, { day: 'numeric', month: 'long', year: 'numeric' })) + (p.ret ? ' – ' + E(fmtDate(p.ret, { day: 'numeric', month: 'long', year: 'numeric' })) + ' · ' + E(daysText(nights)) : ' · ' + tx('ذهاب فقط', 'One way', 'Aller simple')) + ' · ' + E(travelersText(p.adults)) + '</p></div>' +
      '<div class="row"><button type="button" id="tripEdit">' + tx('تعديل', 'Edit', 'Modifier') + '</button><button type="button" id="tripShare">' + tx('مشاركة الرحلة', 'Share trip', 'Partager') + '</button></div></section>' +
      '<div id="tripEditBox" hidden class="panel">' + window.plannerForm(true) + '</div>' +
      '<section class="trip-sec"><h3>' + tx('الطيران', 'Flights', 'Vols') + '</h3><div id="tripFlights" class="panel">' + tx('جارٍ البحث عن أرخص الأسعار…', 'Finding the cheapest prices…', 'Recherche des meilleurs prix…') + '</div></section>' +
      '<section class="trip-sec"><h3>' + tx('الإنترنت (eSIM)', 'Internet (eSIM)', 'Internet (eSIM)') + '</h3><div id="tripEsim" class="panel">' + tx('جارٍ تحميل الباقات…', 'Loading plans…', 'Chargement…') + '</div></section>' +
      '<section class="trip-sec"><h3>' + tx('التنقّل في الوجهة', 'Getting around', 'Se déplacer') + '</h3><div class="trip-cards">' +
      '<button class="trip-card" data-page="transfer"><strong>' + tx('نقل من المطار وإليه', 'Airport transfers', 'Transferts aéroport') + '</strong><span>Welcome Pickups · GetTransfer</span></button>' +
      '<button class="trip-card" data-page="car"><strong>' + tx('تأجير سيارة', 'Rent a car', 'Louer une voiture') + '</strong><span>Auto Europe · QEEQ</span></button></div></section>' +
      '<section class="trip-sec"><h3>' + tx('عن الوجهة', 'About the destination', 'La destination') + '</h3><div id="tripInfo" class="trip-info"><div class="panel">' + tx('جارٍ التحميل…', 'Loading…', 'Chargement…') + '</div></div></section>' +
      '<p class="notice">' + tx('الأسعار تقريبية وقد تتغير. يكتمل الحجز والدفع على موقع الشريك، وقد نحصل على عمولة دون أي تكلفة إضافية عليك.', 'Prices are indicative and may change. Booking and payment happen on the partner site; we may earn a commission at no extra cost to you.', 'Prix indicatifs. Réservation et paiement chez le partenaire ; nous pouvons percevoir une commission sans frais pour vous.') + '</p>' +
      '<button type="button" id="tripNew" class="browse-all">' + tx('رحلة جديدة', 'New trip', 'Nouveau voyage') + '</button>';
  };

  function aviasalesSearch(p) {
    return 'https://www.aviasales.com/search/' + p.from.code + ddmm(p.depart) + p.to.code + (p.ret ? ddmm(p.ret) : '') + p.adults + '?marker=' + MARKER;
  }
  const KIWI = 'https://tp.media/click?shmarker=811337&promo_id=3673&source_type=link&type=click&campaign_id=111';
  async function loadFlights(p) {
    const box = $('tripFlights'); if (!box) return;
    const cur = 'usd';
    const links = '<div class="row flight-links"><a class="btn" href="' + E(aviasalesSearch(p)) + '" target="_blank" rel="noopener sponsored">' + tx('كل الرحلات على Aviasales', 'All flights on Aviasales', 'Tous les vols sur Aviasales') + '</a><a class="btn" href="' + E(KIWI) + '" target="_blank" rel="noopener sponsored">' + tx('ابحث على Kiwi.com', 'Search on Kiwi.com', 'Chercher sur Kiwi.com') + '</a></div>';
    const get = async (depart, ret) => {
      const q = new URLSearchParams({ action: 'prices', origin: p.from.code, destination: p.to.code, depart, currency: cur });
      if (ret) q.set('return', ret);
      const r = await fetch(FN + '?' + q, { signal: AbortSignal.timeout(12000) });
      if (!r.ok) throw Error(String(r.status));
      return (await r.json()).data || [];
    };
    try {
      let list = await get(p.depart, p.ret), approx = false;
      if (!list.length) { list = await get(p.depart.slice(0, 7), p.ret ? p.ret.slice(0, 7) : ''); approx = true; }
      if (!list.length) { box.innerHTML = '<p>' + tx('لا توجد أسعار محفوظة لهذا المسار الآن. ابحث مباشرة لدى الشركاء:', 'No saved prices for this route yet. Search directly with our partners:', 'Pas de prix enregistrés pour ce trajet. Cherchez chez nos partenaires :') + '</p>' + links; return; }
      list = list.slice(0, 5);
      box.innerHTML = (approx ? '<p class="muted">' + tx('لا أسعار ليومك بالتحديد؛ هذه أرخص الأسعار في الشهر نفسه.', 'No prices for your exact day; these are the cheapest in the same month.', 'Pas de prix pour ce jour ; voici les moins chers du mois.') + '</p>' : '') +
        '<div class="flights">' + list.map((f, n) => {
          const dur = f.duration ? Math.round(f.duration / 60) : 0;
          return '<article class="flight' + (n === 0 ? ' best' : '') + '">' + (n === 0 ? '<em>' + tx('الأرخص', 'Cheapest', 'Le moins cher') + '</em>' : '') +
            '<img src="https://pics.avs.io/60/60/' + E(f.airline) + '.png" alt="' + E(f.airline) + '" width="36" height="36" loading="lazy">' +
            '<div class="f-main"><strong>' + E(fmtDate(f.departure_at)) + ' · ' + E(fmtTime(f.departure_at)) + '</strong><span>' + E(f.origin_airport) + ' → ' + E(f.destination_airport) + ' · ' + E(stopsText(f.transfers || 0)) + (dur ? ' · ' + E(hoursText(dur)) : '') + '</span>' +
            (f.return_at ? '<span>' + tx('العودة', 'Return', 'Retour') + ': ' + E(fmtDate(f.return_at)) + ' · ' + E(stopsText(f.return_transfers || 0)) + '</span>' : '') + '</div>' +
            '<div class="f-price"><b>' + E(money(f.price, cur)) + '</b>' + (f.link ? '<a class="btn primary-link" href="' + E(f.link) + '" target="_blank" rel="noopener sponsored">' + tx('احجز', 'Book', 'Réserver') + '</a>' : '') + '</div></article>';
        }).join('') + '</div><p class="muted">' + tx('السعر للمسافر الواحد، من عمليات بحث حديثة على Aviasales.', 'Price per traveler, from recent Aviasales searches.', 'Prix par voyageur, recherches récentes Aviasales.') + '</p>' + links;
    } catch {
      box.innerHTML = '<p>' + tx('تعذر تحميل الأسعار الآن. ابحث مباشرة لدى الشركاء:', 'Prices unavailable right now. Search directly with our partners:', 'Prix indisponibles. Cherchez chez nos partenaires :') + '</p>' + links;
    }
  }

  const OTHER_ESIM = '<div class="row esim-links"><a class="btn" href="https://saily.tpk.lv/nTJjerBb" target="_blank" rel="noopener sponsored">Saily</a><a class="btn" href="https://yesim.tpk.lv/DnU2Iyjo" target="_blank" rel="noopener sponsored">Yesim</a><a class="btn" href="https://tp.media/click?shmarker=811337&amp;promo_id=9150&amp;source_type=link&amp;type=click&amp;campaign_id=636" target="_blank" rel="noopener sponsored">GigSky</a></div>';
  async function loadEsim(p) {
    const box = $('tripEsim'); if (!box) return;
    try {
      const res = await fetch('data/airalo.xml'); if (!res.ok) throw Error();
      const plans = parseAiralo(await res.text());
      const en = new Intl.DisplayNames(['en'], { type: 'region' });
      const norm = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
      const alias = { 'south korea': 'KR', 'turkey': 'TR', 'united states': 'US', 'united kingdom': 'GB', 'czech republic': 'CZ', 'taiwan': 'TW', 'vietnam': 'VN', 'laos': 'LA', 'bolivia': 'BO', 'tanzania': 'TZ', 'moldova': 'MD', 'brunei': 'BN', 'macao': 'MO', 'cape verde': 'CV', "cote d'ivoire": 'CI', 'palestine, state of': 'PS', 'democratic republic of the congo': 'CD', 'republic of the congo': 'CG', 'kosovo': 'XK', 'reunion': 'RE' };
      const want = p.to.country_code;
      const dest = [...new Set(plans.map(x => x.destination))].find(d => alias[norm(d)] === want || norm(en.of(want) || '') === norm(d));
      const mine = dest ? plans.filter(x => x.destination === dest && x.link).sort((a, b) => a.price - b.price) : [];
      if (!mine.length) { box.innerHTML = '<p>' + tx('لا باقات Airalo لهذه الدولة، جرّب مزوّدين آخرين:', 'No Airalo plans for this country; try other providers:', 'Pas de forfait Airalo ; essayez :') + '</p>' + OTHER_ESIM; return; }
      const label = v => /unlimited/i.test(v) ? tx('إنترنت مفتوح', 'Unlimited', 'Illimité') : (loc() === 'ar' ? v.replace(/\bgb\b/gi, 'غيغابايت').replace(/\bmb\b/gi, 'ميغابايت') : v.toUpperCase());
      const tripDays = p.ret ? Math.max(1, Math.round((new Date(p.ret) - new Date(p.depart)) / 864e5)) : 7;
      const fit = mine.filter(x => x.days >= tripDays);
      const pick = (fit.length ? fit : mine).slice(0, 3);
      box.innerHTML = '<p class="muted">' + (fit.length ? tx('باقات تكفي مدة رحلتك، من الأرخص:', 'Plans covering your trip, cheapest first:', 'Forfaits couvrant votre séjour :') : tx('أرخص الباقات المتاحة:', 'Cheapest plans:', 'Forfaits les moins chers :')) + '</p><div class="esim-grid">' +
        pick.map(x => '<a class="esim-card" href="' + E(x.link) + '" target="_blank" rel="noopener sponsored"><strong>' + E(label(x.data)) + '</strong><span>' + E(daysText(x.days)) + '</span><b>' + E(money(x.price, 'usd')) + '</b><small>Airalo</small></a>').join('') + '</div>' +
        '<button type="button" class="link-btn" id="tripEsimAll" data-dest="' + E(dest) + '">' + tx('كل باقات Airalo لهذه الدولة', 'All Airalo plans for this country', 'Tous les forfaits Airalo') + '</button>' +
        '<p class="muted">' + tx('مزوّدون آخرون:', 'Other providers:', 'Autres fournisseurs :') + '</p>' + OTHER_ESIM;
      $('tripEsimAll').onclick = e => { sharedDestination = e.target.dataset.dest; page = 'esim'; render(); window.scrollTo({ top: 0 }); };
    } catch { box.innerHTML = '<p>' + tx('تعذر تحميل الباقات.', 'Unable to load plans.', 'Chargement impossible.') + '</p>' + OTHER_ESIM; }
  }

  const WMO = c => c === 0 ? tx('صافٍ', 'Clear', 'Dégagé') : c <= 2 ? tx('غائم جزئيًا', 'Partly cloudy', 'Partiellement nuageux') : c === 3 ? tx('غائم', 'Cloudy', 'Nuageux') : c <= 48 ? tx('ضباب', 'Fog', 'Brouillard') : c <= 57 ? tx('رذاذ', 'Drizzle', 'Bruine') : c <= 67 ? tx('مطر', 'Rain', 'Pluie') : c <= 77 ? tx('ثلج', 'Snow', 'Neige') : c <= 82 ? tx('زخات مطر', 'Showers', 'Averses') : c <= 86 ? tx('زخات ثلج', 'Snow showers', 'Averses de neige') : tx('عواصف رعدية', 'Thunderstorms', 'Orages');
  async function loadInfo(p) {
    const box = $('tripInfo'); if (!box) return;
    const cards = { weather: '', time: '', money: '' };
    const draw = () => { box.innerHTML = (cards.weather + cards.time + cards.money) || '<div class="panel">' + tx('لا تتوفر معلومات الآن.', 'No information available.', 'Aucune information.') + '</div>'; };
    const jobs = [];
    if (Number.isFinite(p.to.lat) && Number.isFinite(p.to.lon)) {
      jobs.push(fetch('https://api.open-meteo.com/v1/forecast?latitude=' + p.to.lat + '&longitude=' + p.to.lon + '&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=16', { signal: AbortSignal.timeout(10000) }).then(r => r.json()).then(w => {
        const days = (w.daily?.time || []).map((d, n) => ({ d, max: w.daily.temperature_2m_max[n], min: w.daily.temperature_2m_min[n], c: w.daily.weather_code[n] }));
        const inTrip = days.filter(x => x.d >= p.depart && x.d <= (p.ret || p.depart));
        const show = (inTrip.length ? inTrip : days).slice(0, 7);
        cards.weather = '<div class="panel info-card"><h4>' + (inTrip.length ? tx('الطقس أثناء رحلتك', 'Weather during your trip', 'Météo pendant le voyage') : tx('الطقس هذه الأيام', 'Weather these days', 'Météo actuelle')) + '</h4>' +
          (inTrip.length ? '' : '<p class="muted">' + tx('توقعات أيام رحلتك تظهر قبل السفر بـ 16 يومًا.', 'Forecast for your dates appears 16 days before travel.', 'Prévisions disponibles 16 jours avant.') + '</p>') +
          '<div class="wx">' + show.map(x => '<div><span>' + E(fmtDate(x.d, { weekday: 'short', day: 'numeric' })) + '</span><b>' + Math.round(x.max) + '° / ' + Math.round(x.min) + '°</b><small>' + E(WMO(x.c)) + '</small></div>').join('') + '</div></div>';
        const diffH = Math.round((w.utc_offset_seconds / 3600 + new Date().getTimezoneOffset() / 60) * 2) / 2;
        const abs = Math.abs(diffH);
        cards.time = '<div class="panel info-card"><h4>' + tx('فرق التوقيت', 'Time difference', 'Décalage horaire') + '</h4><p><b>' + (diffH === 0 ? tx('نفس توقيتك', 'Same as your time', 'Même heure') : (loc() === 'ar' ? (Number.isInteger(abs) ? hoursText(abs) : abs + ' ساعة') + ' ' + (diffH > 0 ? 'قبل توقيتك' : 'بعد توقيتك') : abs + (loc() === 'fr' ? ' h ' + (diffH > 0 ? 'd’avance' : 'de retard') : ' h ' + (diffH > 0 ? 'ahead' : 'behind')))) + '</b></p><p class="muted">' + E(w.timezone || '') + '</p></div>';
        draw();
      }).catch(() => {}));
    }
    const code = CUR[p.to.country_code];
    if (code) {
      jobs.push(fetch('https://open.er-api.com/v6/latest/USD', { signal: AbortSignal.timeout(10000) }).then(r => r.json()).then(fx => {
        let dn = code; try { dn = new Intl.DisplayNames([loc()], { type: 'currency' }).of(code) || code; } catch {}
        const rate = fx.rates?.[code];
        cards.money = '<div class="panel info-card"><h4>' + tx('العملة', 'Currency', 'Devise') + '</h4><p><b>' + E(dn) + ' (' + E(code) + ')</b></p>' + (rate && code !== 'USD' ? '<p>' + tx('1 دولار أمريكي = ', '1 US dollar = ', '1 dollar US = ') + E(rate >= 100 ? Math.round(rate).toLocaleString('en') : rate.toFixed(2)) + ' ' + E(code) + '</p>' : '') + '<button type="button" class="link-btn" data-page="currency">' + tx('محوّل العملات', 'Currency converter', 'Convertisseur') + '</button></div>';
        draw();
      }).catch(() => {}));
    }
    await Promise.all(jobs); draw();
  }

  window.plannerInit = () => {
    bindForm();
    if (page !== 'trip') return;
    const p = L('plan', null);
    if (!validPlan(p)) return;
    const edit = $('tripEdit'), box = $('tripEditBox');
    if (edit) edit.onclick = () => { box.hidden = !box.hidden; };
    const share = $('tripShare');
    if (share) share.onclick = () => document.getElementById('shareWujhati')?.click();
    const nw = $('tripNew');
    if (nw) nw.onclick = () => { try { localStorage.removeItem('wj-plan'); } catch {} page = 'home'; render(); window.scrollTo({ top: 0 }); };
    loadFlights(p); loadEsim(p); loadInfo(p);
  };
})();
