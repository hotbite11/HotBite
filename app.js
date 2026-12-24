(function () {
const S = window.SITE;
const page = document.body.dataset.page || 'menu';

const I18N = {
 ka:{main:'მთავარი',about:'ჩვენ შესახებ',contact:'დაგვიკავშირდით',categories:'კატეგორიები',add:'დამატება',cart:'კალათა',order:'თქვენი შეკვეთა',total:'სულ',empty:'კალათა ცარიელია',hint:'აჩვენეთ ეს სია პერსონალს შეკვეთისთვის',added:'დაემატა კალათას',loadFail:'მენიუს ჩატვირთვა ვერ მოხერხდა.',hours:'სამუშაო საათები',find:'გვიპოვეთ',touch:'დაგვიკავშირდით'},
 en:{main:'Main',about:'About Us',contact:'Contact Us',categories:'Categories',add:'Add',cart:'Cart',order:'Your Order',total:'Total',empty:'Your cart is empty',hint:'Show this list to our staff to place your order',added:'added to cart',loadFail:'Failed to load the menu.',hours:'Opening Hours',find:'Find Us',touch:'Get in Touch'},
 ru:{main:'Главная',about:'О нас',contact:'Связаться',categories:'Категории',add:'Добавить',cart:'Корзина',order:'Ваш заказ',total:'Итого',empty:'Корзина пуста',hint:'Покажите этот список персоналу, чтобы сделать заказ',added:'добавлено в корзину',loadFail:'Не удалось загрузить меню.',hours:'Часы работы',find:'Как нас найти',touch:'Связаться с нами'}
};
const FLAG = { ka:['ge','GE'], en:['gb','EN'], ru:['ru','RU'] };

const P = new URLSearchParams(location.search);
let lang = P.get('lang') || (()=>{try{return localStorage.getItem('lang')}catch(e){}})() || S.defaultLang;
if (!S.langs.includes(lang)) lang = S.defaultLang;
try { localStorage.setItem('lang', lang); } catch (e) {}
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const table = P.get('table') || '';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const qs = (l = lang) => `?lang=${l}` + (table ? `&table=${encodeURIComponent(table)}` : '');
const $ = id => document.getElementById(id);
/* ფოტოს მისამართი: photos/panini.webp (ფარდობითი) ან სრული ლინკი — ორივე მუშაობს */
const imgSrc = p => {
 p = String(p == null ? '' : p).trim().replace(/^["']+|["']+$/g, '');
 if (!p) return '';
 if (/^(https?:)?\/\//i.test(p) || /^data:/i.test(p)) return p;
 return p.replace(/\\/g, '/').replace(/^(\.?\/)+/, '').split('/').map(encodeURIComponent).join('/');
};
document.addEventListener('error', e => {
 const i = e.target;
 if (i && i.tagName === 'IMG' && i.closest('.item-image, .category-image, .slide')) {
  console.warn('ფოტო ვერ მოიძებნა:', i.getAttribute('src'), '— შეამოწმე სახელი/დიდი-პატარა ასოები');
  i.style.visibility = 'hidden';
 }
}, true);

document.documentElement.lang = lang;
const NAME = (S.name && typeof S.name === 'object') ? (S.name[lang] || S.name[S.defaultLang] || '') : S.name;
document.title = NAME;
Object.entries(S.theme || {}).forEach(([k, v]) => document.documentElement.style.setProperty('--' + k, v));
if (page === 'about') document.body.classList.add('about-body');
const ic = document.createElement('link'); ic.rel = 'icon'; ic.href = imgSrc(S.logo); document.head.appendChild(ic);

/* ---------- Layout ---------- */
const here = page === 'about' ? 'about.html' : 'index.html';
const links = [['index.html', t('main')], ['about.html', t('about')]];
const langHtml = S.langs.map(l => `<a href="${here}${qs(l)}" class="lang-item"><img src="https://flagcdn.com/w40/${FLAG[l][0]}.png" alt="${l}" class="flag-icon"><span>${FLAG[l][1]}</span></a>`).join('');
const linkLi = (cls) => links.map(([h, l]) => `<li${cls}><a href="${h}${qs()}">${l}</a></li>`).join('') + `<li${cls}><a href="tel:${esc(S.phone)}">${t('contact')}</a></li>`;

let html = `
<header><nav>
 <div class="left-side"><img id="navlogo" src="${esc(imgSrc(S.logo))}" alt=""><span id="nametext">${esc(NAME)}</span></div>
 <ul class="desktop-nav">${linkLi(' class="buttons"')}<li class="buttons dropdown"><div class="lang-dropdown">${langHtml}</div></li></ul>
 <button class="menu-toggle-btn" data-toggle-menu aria-label="Menu"><span></span><span></span><span></span></button>
</nav></header>
<div class="mobile-menu-overlay" id="mobile-menu-overlay" data-toggle-menu></div>
<div class="mobile-menu-drawer" id="mobile-menu-drawer">
 <div class="mobile-menu-header"><span>${esc(NAME)}</span><span class="close-mobile-menu" data-toggle-menu>&times;</span></div>
 <ul class="mobile-menu-list">${linkLi('')}</ul>
 <div class="mobile-lang-switch">${langHtml}</div>
</div>
<div id="toast-container" aria-live="polite"></div>`;

if (page === 'menu') {
 html += `
<div class="slider" id="slider" hidden><div class="slide-track" id="slide-track"></div></div>
<section class="category-section"><h2 class="section-title">${t('categories')}</h2><div class="category-grid" id="category-grid-container"></div></section>
<div id="sub-menus-container"></div>
<div class="bottom-action-bar">
 <button class="cart-btn" data-toggle-cart>🛒 ${t('cart')} (<span id="cart-count">0</span>) - <span id="cart-total">0</span> ${esc(S.currency)}</button>
</div>
<div id="cart-modal" class="cart-modal"><div class="cart-content">
 <div class="cart-header"><h3>${t('order')}</h3><span class="close-cart" data-toggle-cart>&times;</span></div>
 <div id="cart-items-list"></div>
 <div class="cart-footer"><h4>${t('total')}: <span id="modal-cart-total">0</span> ${esc(S.currency)}</h4><p class="cart-hint">${t('hint')}</p></div>
</div></div>`;
} else {
 const a = S.about[lang] || S.about[S.defaultLang];
 const r = s => esc(s).replace(/\{name\}/g, esc(NAME));
 html += `
<section class="about-hero"><div class="about-hero-inner"><span class="about-eyebrow">${r(a.eyebrow)}</span><h1 class="about-title">${r(a.title)}</h1>${a.lede ? `<p class="about-lede">${r(a.lede)}</p>` : ''}</div></section>
${a.story ? `<section class="about-section"><div class="about-container"><p class="about-p">${r(a.story)}</p></div></section>` : ''}
<section class="about-section about-section-alt"><div class="about-container"><div class="info-grid">
 <div class="info-card"><h3 class="info-title">${t('hours')}</h3><ul class="hours-list">${a.hours.map(h => `<li><span>${esc(h[0])}</span><span>${esc(h[1])}</span></li>`).join('')}</ul></div>
 <div class="info-card"><h3 class="info-title">${t('find')}</h3><p class="info-text">${r(a.address)}</p></div>
 <div class="info-card"><h3 class="info-title">${t('touch')}</h3><p class="info-text"><a class="info-link" href="tel:${esc(S.phone)}">${esc(S.phone)}</a></p></div>
</div></div></section>`;
}
$('app').innerHTML = html;

/* ---------- Toast ---------- */
function toast(msg, type = 'success', ms = 3200) {
 const c = $('toast-container'), el = document.createElement('div');
 el.className = 'toast toast-' + type;
 el.innerHTML = `<span class="toast-icon">${{success:'✓',error:'✕',warning:'!'}[type]}</span><span class="toast-message"></span>`;
 el.querySelector('.toast-message').textContent = msg;
 c.appendChild(el);
 requestAnimationFrame(() => el.classList.add('toast-show'));
 setTimeout(() => { el.classList.remove('toast-show'); el.classList.add('toast-hide'); setTimeout(() => el.remove(), 300); }, ms);
}

function toggleMobile() {
 const d = $('mobile-menu-drawer').classList.toggle('active');
 $('mobile-menu-overlay').classList.toggle('active', d);
 document.body.style.overflow = d ? 'hidden' : '';
}

if (page === 'menu') {
 /* ---------- Cart ---------- */
 let cart = [];
 const sum = () => cart.reduce((s, i) => s + i.price * i.qty, 0);
 function renderCart() {
  $('cart-count').textContent = cart.reduce((s, i) => s + i.qty, 0);
  $('cart-total').textContent = $('modal-cart-total').textContent = sum();
  $('cart-items-list').innerHTML = !cart.length ? `<p class="cart-empty">${t('empty')}</p>` : cart.map((i, n) => `<div class="cart-item"><span>${esc(i.name)} x${i.qty}</span><span>${i.price * i.qty} ${esc(S.currency)}</span><button data-remove="${n}">❌</button></div>`).join('');
 }
 const toggleCart = () => $('cart-modal').classList.toggle('active');

 /* ---------- Menu ---------- */
 function itemHtml(it) {
  const name = it['name_' + lang] || it.name || '';
  const desc = it['description_' + lang] || it.description || '';
  const price = Number(it.price_glass != null ? it.price_glass : it.price) || 0;
  const img = it.item_image ? `<div class="item-image"><img loading="lazy" src="${esc(imgSrc(it.item_image))}" alt="${esc(name)}"></div>` : '';
  return `<div class="menu-item" data-id="${esc(it.id != null ? it.id : name)}" data-name="${esc(name)}" data-price="${price}">${img}
   <div class="item-info"><span class="item-name">${esc(name)}</span><span class="item-desc">${esc(desc)}</span></div>
   <div class="item-price-action"><span class="price">${price} ${esc(S.currency)}</span>
    <button class="add-to-cart-btn">+ ${t('add')}</button></div></div>`;
 }

 function renderSlider(urls) {
  if (!urls.length) return;
  let s = []; while (s.length < 8) s = s.concat(urls);
  $('slide-track').innerHTML = s.concat(s).map(u => `<div class="slide"><img src="${esc(imgSrc(u))}" alt=""></div>`).join('');
  $('slider').hidden = false;
 }

 async function loadMenu() {
  try {
   const data = await (await fetch(S.sheetUrl)).json();
   const cats = new Map();
   data.forEach(it => { if (!cats.has(it.category)) cats.set(it.category, []); cats.get(it.category).push(it); });
   let grid = '', subs = '', n = 0;
   cats.forEach((items, cat) => {
    const id = 'cat-' + n++, f = items[0], label = f['category_' + lang] || cat;
    grid += `<div class="category-card" data-menu="${id}"><div class="category-image"><img src="${esc(imgSrc(f.image))}" alt="${esc(label)}"></div><span class="category-name">${esc(label.toUpperCase())}</span></div>`;
    subs += `<div id="${id}" class="sub-menu-container"><h3>${esc(label)}</h3><div class="menu-items-list">${items.map(itemHtml).join('')}</div></div>`;
   });
   $('category-grid-container').innerHTML = grid;
   $('sub-menus-container').innerHTML = subs;
   renderSlider(S.slides && S.slides.length ? S.slides : data.map(i => i.item_image || i.image).filter(Boolean).slice(0, 8));
  } catch (e) { console.error(e); toast(t('loadFail'), 'error'); }
 }

 /* ---------- Events (delegation) ---------- */
 document.addEventListener('click', e => {
  const T = e.target;
  if (T.id === 'cart-modal') return toggleCart();
  if (T.closest('[data-toggle-cart]')) return toggleCart();
  const rm = T.closest('[data-remove]'); if (rm) { cart.splice(+rm.dataset.remove, 1); return renderCart(); }
  const card = T.closest('.category-card');
  if (card) {
   document.querySelectorAll('.sub-menu-container').forEach(m => { if (m.id !== card.dataset.menu) m.classList.remove('active'); });
   const m = $(card.dataset.menu); m.classList.toggle('active');
   if (m.classList.contains('active')) setTimeout(() => m.scrollIntoView({ behavior: 'smooth' }), 200);
   return;
  }
  const row = T.closest('.menu-item'); if (!row) return;
  if (T.closest('.add-to-cart-btn')) {
   const name = row.dataset.name, key = row.dataset.id, price = +row.dataset.price;
   const ex = cart.find(i => i.key === key);
   if (ex) ex.qty++; else cart.push({ key, name, price, qty: 1 });
   renderCart(); toast(`${name} — ${t('added')}`, 'success', 1800);
  }
 });
 renderCart();
 loadMenu();
}

document.addEventListener('click', e => { if (e.target.closest('[data-toggle-menu]')) toggleMobile(); });
})();
