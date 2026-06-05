// ============================================================
// ATELIER — Static App
// All state in localStorage. No server required.
// ============================================================

// ── Data ─────────────────────────────────────────────────────
const PRODUCTS = [
  { id:'p1', slug:'silk-column-dress', title:'Silk Column Dress', brand:'Maison Veu', category:'dresses', price:1290, desc:'A floor-grazing column cut from sand-washed silk. Bias-draped to move with quiet intention.', details:['100% sand-washed silk','Concealed back zip','Made in Italy','Dry clean only'], image:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80&auto=format&fit=crop', tone:['#3a2f24','#0e0c0a'], colors:['Bone','Black','Sienna'], sizes:['XS','S','M','L'], occasion:'Evening', stock:6, threshold:3, isNew:true, editorial:true },
  { id:'p2', slug:'structured-leather-tote', title:'Structured Leather Tote', brand:'Atelier Côte', category:'bags', price:1850, desc:'An architectural tote in vegetable-tanned calf leather. Holds the day without losing its line.', details:['Vegetable-tanned calf','Suede-lined interior','Gold hardware','Made in France'], image:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80&auto=format&fit=crop', tone:['#4a3b2a','#0e0c0a'], colors:['Camel','Black'], sizes:['One Size'], occasion:'Day', stock:11, threshold:3, editorial:true },
  { id:'p3', slug:'leather-slingback-pump', title:'Leather Slingback Pump', brand:'Vero Lend', category:'shoes', price:720, desc:'A 70mm slingback with a sculpted heel. The pragmatic answer to elegance.', details:['Napa leather upper','70mm heel','Leather sole','Made in Italy'], image:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80&auto=format&fit=crop', tone:['#2c241b','#0e0c0a'], colors:['Black','Bone'], sizes:['36','37','38','39','40'], occasion:'Day', stock:4, threshold:3, isNew:true },
  { id:'p4', slug:'gold-signature-cuff', title:'Gold Signature Cuff', brand:'Ora', category:'accessories', price:480, desc:'A weighty cuff in brushed gold vermeil. One gesture, complete.', details:['18k gold vermeil','Brushed finish','Adjustable','Hand-finished'], image:'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80&auto=format&fit=crop', tone:['#5a4a33','#0e0c0a'], colors:['Gold'], sizes:['One Size'], occasion:'All day', stock:18, threshold:4 },
  { id:'p5', slug:'cashmere-wrap-coat', title:'Cashmere Wrap Coat', brand:'Maison Veu', category:'dresses', price:2400, desc:'A double-faced cashmere wrap coat. Belted, unstructured, endlessly worn.', details:['Double-faced cashmere','Self-tie belt','Made in Italy'], image:'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&auto=format&fit=crop', tone:['#403326','#0e0c0a'], colors:['Camel','Charcoal'], sizes:['XS','S','M','L'], occasion:'Day', stock:7, threshold:3, editorial:true },
  { id:'p6', slug:'mini-crossbody', title:'Mini Crossbody', brand:'Atelier Côte', category:'bags', price:980, desc:'A palm-sized crossbody in smooth calf. The essentials, elevated.', details:['Smooth calf leather','Adjustable strap','Magnetic closure'], image:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80&auto=format&fit=crop', tone:['#473627','#0e0c0a'], colors:['Bone','Black','Sienna'], sizes:['One Size'], occasion:'Evening', stock:2, threshold:3, isNew:true },
  { id:'p7', slug:'pointed-leather-flat', title:'Pointed Leather Flat', brand:'Vero Lend', category:'shoes', price:540, desc:'A pointed flat in supple leather. Quiet, exact, forever.', details:['Supple leather','Padded footbed','Made in Italy'], image:'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80&auto=format&fit=crop', tone:['#332a20','#0e0c0a'], colors:['Black','Bone','Camel'], sizes:['36','37','38','39','40','41'], occasion:'Day', stock:14, threshold:4 },
  { id:'p8', slug:'silk-twill-scarf', title:'Silk Twill Scarf', brand:'Ora', category:'accessories', price:320, desc:'A hand-rolled silk twill square. Tie it, wear it, keep it for decades.', details:['Silk twill','Hand-rolled edges','90×90 cm'], image:'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80&auto=format&fit=crop', tone:['#52412d','#0e0c0a'], colors:['Ivory','Gold','Sienna'], sizes:['One Size'], occasion:'All day', stock:22, threshold:5 },
];

const LOOKS = [
  { id:'l1', title:'The Evening Edit', rationale:'The silk column anchors the look; the mini crossbody keeps it unfussy, and the gold cuff is the single point of light.', productIds:['p1','p6','p4'], source:'editorial' },
  { id:'l2', title:'Quiet Workday', rationale:'A cashmere wrap over the pointed flat reads as effortless authority — the tote does the carrying.', productIds:['p5','p7','p2'], source:'ai' },
  { id:'l3', title:'Weekend, Considered', rationale:'Slingbacks and a silk scarf turn the simplest pieces into something deliberate.', productIds:['p3','p8','p6'], source:'ai' },
];

const CATEGORIES = [
  { slug:'dresses', label:'Dresses', blurb:'Considered silhouettes' },
  { slug:'bags', label:'Bags', blurb:'The carried object' },
  { slug:'shoes', label:'Shoes', blurb:'Ground to standing' },
  { slug:'accessories', label:'Accessories', blurb:'The final gesture' },
  { slug:'outfits', label:'Outfits', blurb:'Complete looks' },
];

const STYLIST_RESPONSES = [
  { trigger:['work','office','meeting'], look:'l2' },
  { trigger:['weekend','casual','city','easy'], look:'l3' },
  { trigger:['evening','gallery','dinner','party','event'], look:'l1' },
];

const RATES = { USD:1, EUR:.92, GBP:.79 };
const SYMBOLS = { USD:'$', EUR:'€', GBP:'£' };
const DISCOUNT_CODES = { ATELIER10:{ type:'pct', val:10 }, VIP20:{ type:'pct', val:20 }, WELCOME:{ type:'fixed', val:50 } };

// ── State ─────────────────────────────────────────────────────
let state = {
  currency: 'USD',
  cart: [],         // [{productId, size, qty}]
  wishProducts: [],
  wishLooks: [],
  currentPage: 'home',
  currentProduct: null,
  shopCategory: null,
  shopColor: null,
  shopOccasion: null,
  shopSort: 'featured',
  filterOpen: false,
  searchQuery: '',
  wishTab: 'products',
  accountTab: 'overview',
  adminTab: 'dashboard',
  applied: null,    // {code, discountUsd}
  cartQty: 1,
  selectedSize: null,
  chatMessages: [
    { role:'ai', text:"I'm your ATELIER stylist. Tell me the occasion, your mood, or describe what you need — I'll compose a complete look." }
  ],
};

// load persisted state
try {
  const saved = localStorage.getItem('atelier');
  if (saved) {
    const parsed = JSON.parse(saved);
    ['currency','cart','wishProducts','wishLooks'].forEach(k => {
      if (parsed[k] !== undefined) state[k] = parsed[k];
    });
  }
} catch(e) {}

function save() {
  try {
    localStorage.setItem('atelier', JSON.stringify({
      currency: state.currency,
      cart: state.cart,
      wishProducts: state.wishProducts,
      wishLooks: state.wishLooks,
    }));
  } catch(e) {}
}

// ── Helpers ───────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const create = tag => document.createElement(tag);

function price(usd, cur = state.currency) {
  return SYMBOLS[cur] + Math.round(usd * RATES[cur]).toLocaleString();
}

function cartTotal() {
  return state.cart.reduce((s, l) => {
    const p = PRODUCTS.find(x => x.id === l.productId);
    return s + (p ? p.price * l.qty : 0);
  }, 0);
}

function cartCount() { return state.cart.reduce((s,l) => s + l.qty, 0); }

function addToCart(productId, size, qty = 1) {
  const i = state.cart.findIndex(l => l.productId === productId && l.size === size);
  if (i >= 0) state.cart[i].qty += qty;
  else state.cart.push({ productId, size, qty });
  save(); updateCartBadge(); renderCartDrawer(); toast('Added to bag');
}

function removeFromCart(productId, size) {
  state.cart = state.cart.filter(l => !(l.productId === productId && l.size === size));
  save(); updateCartBadge(); renderCartDrawer();
}

function setQty(productId, size, qty) {
  if (qty < 1) { removeFromCart(productId, size); return; }
  const i = state.cart.findIndex(l => l.productId === productId && l.size === size);
  if (i >= 0) { state.cart[i].qty = qty; save(); renderCartDrawer(); }
}

function toggleWishProduct(id) {
  const i = state.wishProducts.indexOf(id);
  if (i >= 0) state.wishProducts.splice(i,1); else state.wishProducts.push(id);
  save();
}
function toggleWishLook(id) {
  const i = state.wishLooks.indexOf(id);
  if (i >= 0) state.wishLooks.splice(i,1); else state.wishLooks.push(id);
  save();
}

function updateCartBadge() {
  const n = cartCount();
  document.querySelectorAll('.cart-badge').forEach(b => {
    b.textContent = n; b.classList.toggle('visible', n > 0);
  });
}

function toast(msg) {
  const el = create('div'); el.className = 'toast'; el.textContent = msg;
  $('toast-container').appendChild(el);
  requestAnimationFrame(() => { el.classList.add('show'); });
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 300); }, 2500);
}

function imgEl(src, alt, cls = '') {
  const img = create('img'); img.src = src; img.alt = alt; if (cls) img.className = cls;
  img.onerror = () => img.classList.add('hidden');
  return img;
}

function sparkleIcon() {
  return `<svg viewBox="0 0 24 24" class=""><path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z" stroke="currentColor" fill="none" stroke-width="1.5"/></svg>`;
}

// ── Navigation ────────────────────────────────────────────────
function navigate(page, opts = {}) {
  state.currentPage = page;
  if (opts.product) state.currentProduct = opts.product;
  if (opts.category !== undefined) state.shopCategory = opts.category;

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = $('page-' + page);
  if (target) target.classList.add('active');

  // hide FAB on stylist page
  const fab = $('stylist-fab');
  if (fab) fab.style.display = page === 'stylist' ? 'none' : 'flex';

  window.scrollTo(0, 0);
  render(page);
}

// ── Render router ─────────────────────────────────────────────
function render(page) {
  switch(page) {
    case 'home': renderHome(); break;
    case 'shop': renderShop(); break;
    case 'product': renderProduct(); break;
    case 'cart': renderCart(); break;
    case 'checkout': renderCheckout(); break;
    case 'wishlist': renderWishlist(); break;
    case 'search': renderSearch(); break;
    case 'stylist': renderStylist(); break;
    case 'account': renderAccount(); break;
    case 'admin': renderAdmin(); break;
  }
}

// ── Product Card ──────────────────────────────────────────────
function productCardHTML(p, priority = false) {
  const wished = state.wishProducts.includes(p.id);
  const low = p.stock <= p.threshold && p.stock > 0;
  const out = p.stock === 0;
  return `
  <article class="product-card" onclick="navigate('product',{product:'${p.id}'})">
    <div class="product-card-img">
      <div class="gradient-fallback" style="background:linear-gradient(150deg,${p.tone[0]},${p.tone[1]})">${p.brand[0]}</div>
      <img src="${p.image}" alt="${p.title}" onerror="this.classList.add('hidden')">
      <div class="product-badge">
        ${p.isNew ? '<span class="badge new">New</span>' : ''}
        ${low ? `<span class="badge low">Only ${p.stock} left</span>` : ''}
        ${out ? '<span class="badge out">Sold out</span>' : ''}
      </div>
      <button class="wish-btn${wished?' wished':''}" onclick="event.stopPropagation();wishProduct('${p.id}',this)" aria-label="Wishlist">
        <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
      ${!out ? `<button class="quick-add" onclick="event.stopPropagation();addToCart('${p.id}','${p.sizes[0]}')">Add to bag</button>` : ''}
    </div>
    <div class="product-card-info">
      <p class="product-card-brand">${p.brand}</p>
      <h3 class="product-card-title">${p.title}</h3>
      <p class="product-card-price">${price(p.price)}</p>
    </div>
  </article>`;
}

function wishProduct(id, btn) {
  toggleWishProduct(id);
  btn.classList.toggle('wished', state.wishProducts.includes(id));
  toast(state.wishProducts.includes(id) ? 'Saved to wishlist' : 'Removed from wishlist');
}

// ── Home ──────────────────────────────────────────────────────
function renderHome() {
  const newProducts = PRODUCTS.filter(p => p.isNew).slice(0,4);
  const featured = PRODUCTS.slice(0,4);
  const show = [...new Set([...newProducts,...featured])].slice(0,4);

  $('home-new-grid').innerHTML = show.map((p,i) => productCardHTML(p, i<2)).join('');
  $('home-looks-grid').innerHTML = LOOKS.map(lookCardHTML).join('');
  $('home-cats').innerHTML = CATEGORIES.map(c => `
    <div class="cat-item" onclick="navigate('shop',{category:'${c.slug}'})">
      <h3>${c.label}</h3><p>${c.blurb}</p>
    </div>`).join('');
}

function lookCardHTML(l) {
  const products = l.productIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  const total = products.reduce((s,p) => s + p.price, 0);
  return `
  <article class="look-card">
    <div class="look-card-imgs">
      ${products.map(p => `
        <div class="look-card-img">
          <img src="${p.image}" alt="${p.title}" onerror="this.classList.add('hidden')">
        </div>`).join('')}
    </div>
    <div class="look-card-body">
      <p class="look-card-source">✦ ${l.source === 'ai' ? 'AI Look' : 'Editorial'}</p>
      <h3 class="look-card-title">${l.title}</h3>
      <p class="look-card-rationale">${l.rationale}</p>
    </div>
    <div class="look-card-footer">
      <span style="font-size:.875rem;color:var(--muted)">${price(total)}</span>
      <button class="look-shop-btn" onclick="shopLook('${l.id}')">Shop the look</button>
    </div>
  </article>`;
}

function shopLook(id) {
  const look = LOOKS.find(l => l.id === id);
  if (!look) return;
  look.productIds.forEach(pid => {
    const p = PRODUCTS.find(x => x.id === pid);
    if (p) addToCart(pid, p.sizes[0]);
  });
  toast('Look added to bag');
}

// ── Shop ──────────────────────────────────────────────────────
function renderShop() {
  let products = state.shopCategory && state.shopCategory !== 'outfits'
    ? PRODUCTS.filter(p => p.category === state.shopCategory) : PRODUCTS;

  if (state.shopColor) products = products.filter(p => p.colors.includes(state.shopColor));
  if (state.shopOccasion) products = products.filter(p => p.occasion === state.shopOccasion);

  if (state.shopSort === 'low') products = [...products].sort((a,b) => a.price - b.price);
  else if (state.shopSort === 'high') products = [...products].sort((a,b) => b.price - a.price);
  else if (state.shopSort === 'new') products = [...products].sort((a,b) => Number(!!b.isNew)-Number(!!a.isNew));

  const isOutfits = state.shopCategory === 'outfits';
  const cat = CATEGORIES.find(c => c.slug === state.shopCategory);

  $('shop-title').textContent = cat ? cat.label : 'Shop All';
  $('shop-eyebrow').textContent = cat ? cat.blurb : 'The full edit';
  $('shop-count').textContent = `${isOutfits ? LOOKS.length : products.length} pieces`;

  // category tabs
  $('shop-cats').innerHTML = `
    <span class="shop-cat${!state.shopCategory?' active':''}" onclick="setShopCat(null)">All</span>
    ${CATEGORIES.map(c => `<span class="shop-cat${state.shopCategory===c.slug?' active':''}" onclick="setShopCat('${c.slug}')">${c.label}</span>`).join('')}`;

  // filters
  const base = state.shopCategory ? PRODUCTS.filter(p => p.category === state.shopCategory) : PRODUCTS;
  const colors = [...new Set(base.flatMap(p => p.colors))];
  const occasions = [...new Set(base.map(p => p.occasion))];
  $('filter-colors').innerHTML = [
    `<button class="chip${!state.shopColor?' active':''}" onclick="setShopColor(null)">All</button>`,
    ...colors.map(c => `<button class="chip${state.shopColor===c?' active':''}" onclick="setShopColor('${c}')">${c}</button>`)
  ].join('');
  $('filter-occasions').innerHTML = [
    `<button class="chip${!state.shopOccasion?' active':''}" onclick="setShopOccasion(null)">All</button>`,
    ...occasions.map(o => `<button class="chip${state.shopOccasion===o?' active':''}" onclick="setShopOccasion('${o}')">${o}</button>`)
  ].join('');

  if (isOutfits) {
    $('shop-grid').innerHTML = `<div class="looks-grid" style="grid-column:1/-1">${LOOKS.map(lookCardHTML).join('')}</div>`;
  } else if (products.length === 0) {
    $('shop-grid').innerHTML = '<div class="no-results" style="grid-column:1/-1"><p>Nothing matches that filter.</p></div>';
  } else {
    $('shop-grid').innerHTML = products.map((p,i) => productCardHTML(p, i<4)).join('');
  }
}

function setShopCat(c) { state.shopCategory = c; state.shopColor = null; state.shopOccasion = null; renderShop(); }
function setShopColor(c) { state.shopColor = c; renderShop(); }
function setShopOccasion(o) { state.shopOccasion = o; renderShop(); }
function toggleFilter() {
  state.filterOpen = !state.filterOpen;
  $('filter-panel').classList.toggle('open', state.filterOpen);
}

// ── Product Detail ────────────────────────────────────────────
function renderProduct() {
  const p = PRODUCTS.find(x => x.id === state.currentProduct);
  if (!p) return;
  state.selectedSize = p.sizes[0];
  state.cartQty = 1;

  const wished = state.wishProducts.includes(p.id);
  const low = p.stock <= p.threshold && p.stock > 0;

  $('product-breadcrumb').innerHTML = `
    <span onclick="navigate('shop')">Shop</span>
    <span class="sep">/</span>
    <span onclick="navigate('shop',{category:'${p.category}'})">${p.category.charAt(0).toUpperCase()+p.category.slice(1)}</span>
    <span class="sep">/</span>
    <span>${p.title}</span>`;

  $('product-detail-area').innerHTML = `
    <div class="product-detail-grid">
      <div class="product-detail-gallery">
        <div class="glyph" style="background:linear-gradient(150deg,${p.tone[0]},${p.tone[1]});position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:Raleway,sans-serif;font-size:9rem;color:rgba(158,138,114,.12);font-weight:200">${p.brand[0]}</div>
        <img src="${p.image}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover;position:relative;z-index:1" onerror="this.style.display='none'">
      </div>
      <div class="product-detail-body">
        <p class="detail-brand">${p.brand}</p>
        <h1 class="detail-title">${p.title}</h1>
        <p class="detail-price" id="detail-price">${price(p.price)}</p>
        <p class="detail-desc">${p.desc}</p>

        <div style="margin-top:2.25rem">
          <div class="size-label">
            <span class="eyebrow" style="color:var(--muted)">Size</span>
            <span class="size-guide">Size guide</span>
          </div>
          <div class="size-grid" id="size-grid">
            ${p.sizes.map(s => `<button class="size-btn${s===state.selectedSize?' selected':''}" onclick="selectSize('${s}',this)">${s}</button>`).join('')}
          </div>
        </div>

        <div class="qty-row">
          <div class="qty-ctrl">
            <button class="qty-btn" onclick="changeQty(-1)">−</button>
            <span class="qty-val" id="detail-qty">1</span>
            <button class="qty-btn" onclick="changeQty(1)">+</button>
          </div>
          ${low ? `<span class="low-stock-tag">Only ${p.stock} remaining</span>` : ''}
        </div>

        <div class="add-row">
          <button class="add-btn" onclick="addToCartFromDetail('${p.id}')"${p.stock===0?' disabled':''}>
            ${p.stock===0 ? 'Sold out' : 'Add to bag'}
          </button>
          <button class="wish-btn-lg${wished?' wished':''}" id="detail-wish-btn" onclick="wishFromDetail('${p.id}')">
            <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>

        <div class="assurances">
          <div class="assurance"><svg viewBox="0 0 24 24"><path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/><rect x="9" y="11" width="14" height="10" rx="1"/><circle cx="12" cy="16" r="1"/></svg><span>Free shipping</span></div>
          <div class="assurance"><svg viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg><span>30-day returns</span></div>
          <div class="assurance"><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><span>Authenticity</span></div>
        </div>

        <div class="ai-note">
          <svg viewBox="0 0 24 24"><path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z"/></svg>
          <span><span class="gold">Stylist note — </span>pairs beautifully for ${p.occasion.toLowerCase()}. <a onclick="navigate('stylist')" style="color:var(--gold);cursor:pointer">Ask the AI to complete this look.</a></span>
        </div>

        <div class="accordion">
          <div class="acc-item">
            <button class="acc-trigger" onclick="toggleAcc(this)">
              Details & care <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div class="acc-content">
              <ul>${p.details.map(d => `<li>${d}</li>`).join('')}</ul>
            </div>
          </div>
          <div class="acc-item">
            <button class="acc-trigger" onclick="toggleAcc(this)">
              Shipping & returns <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div class="acc-content">
              Complimentary express shipping worldwide. Returns accepted within 30 days.
            </div>
          </div>
        </div>
      </div>
    </div>`;

  // related
  const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0,4);
  $('product-related').innerHTML = related.length
    ? `<h2 class="section-title" style="font-size:2rem;margin-bottom:2rem">You may also like</h2><div class="product-grid">${related.map(r => productCardHTML(r)).join('')}</div>` : '';
}

function selectSize(s, btn) {
  state.selectedSize = s;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}
function changeQty(d) {
  state.cartQty = Math.max(1, state.cartQty + d);
  $('detail-qty').textContent = state.cartQty;
}
function addToCartFromDetail(id) {
  addToCart(id, state.selectedSize || PRODUCTS.find(p=>p.id===id).sizes[0], state.cartQty);
}
function wishFromDetail(id) {
  toggleWishProduct(id);
  const btn = $('detail-wish-btn');
  const has = state.wishProducts.includes(id);
  btn.classList.toggle('wished', has);
  toast(has ? 'Saved to wishlist' : 'Removed from wishlist');
}
function toggleAcc(trigger) {
  trigger.classList.toggle('open');
  trigger.nextElementSibling.classList.toggle('open');
}

// ── Cart Drawer ───────────────────────────────────────────────
function renderCartDrawer() {
  const body = $('cart-drawer-body');
  const foot = $('cart-drawer-foot');
  if (!body || !foot) return;

  if (state.cart.length === 0) {
    body.innerHTML = `<div class="drawer-empty"><p>Your bag is empty</p><button class="btn-ghost" onclick="closeCartDrawer();navigate('shop')">Continue shopping</button></div>`;
    foot.style.display = 'none'; return;
  }
  foot.style.display = 'block';

  body.innerHTML = state.cart.map(l => {
    const p = PRODUCTS.find(x => x.id === l.productId);
    if (!p) return '';
    return `<div class="cart-line">
      <img src="${p.image}" class="cart-line-img" onerror="this.src=''" alt="${p.title}">
      <div class="cart-line-info">
        <p class="cart-line-brand">${p.brand}</p>
        <p class="cart-line-name">${p.title}</p>
        <p class="cart-line-size">Size ${l.size}</p>
        <div class="cart-line-bot">
          <div class="qty-sm">
            <button onclick="setQty('${l.productId}','${l.size}',${l.qty-1})">−</button>
            <span>${l.qty}</span>
            <button onclick="setQty('${l.productId}','${l.size}',${l.qty+1})">+</button>
          </div>
          <span class="cart-line-price">${price(p.price * l.qty)}</span>
          <button class="remove-btn" onclick="removeFromCart('${l.productId}','${l.size}')">
            <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    </div>`;
  }).join('');

  $('cart-subtotal').textContent = price(cartTotal());
}

function openCartDrawer() {
  renderCartDrawer();
  $('cart-overlay').classList.add('open');
  $('cart-drawer').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCartDrawer() {
  $('cart-overlay').classList.remove('open');
  $('cart-drawer').classList.remove('open');
  document.body.style.overflow = '';
}

// ── Cart Page ─────────────────────────────────────────────────
function renderCart() {
  const lines = state.cart.map(l => ({ line:l, product:PRODUCTS.find(x=>x.id===l.productId) })).filter(x=>x.product);
  const subtotalUsd = lines.reduce((s,{line,product}) => s + product.price * line.qty, 0);
  const shipUsd = subtotalUsd >= 500 ? 0 : 25;
  const total = subtotalUsd + shipUsd;

  if (lines.length === 0) {
    $('cart-page-content').innerHTML = `<div style="padding:8rem 0;text-align:center"><p class="display" style="font-size:3rem;color:var(--muted)">Your bag is empty</p><button class="btn-gold" style="margin-top:2rem" onclick="navigate('shop')">Shop the edit</button></div>`;
    return;
  }

  $('cart-page-content').innerHTML = `
  <div class="cart-page-grid">
    <div>
      <div style="border-top:1px solid var(--border)">
        ${lines.map(({line,product:p}) => `
        <div class="cart-line" style="padding:1.5rem 0">
          <img src="${p.image}" class="cart-line-img" style="width:7rem" onerror="this.src=''" alt="${p.title}">
          <div class="cart-line-info">
            <p class="cart-line-brand">${p.brand}</p>
            <p class="cart-line-name" style="font-size:1.2rem;cursor:pointer" onclick="navigate('product',{product:'${p.id}'})">${p.title}</p>
            <p class="cart-line-size">Size ${line.size} · ${p.occasion}</p>
            <div class="cart-line-bot">
              <div class="qty-sm">
                <button onclick="setQty('${line.productId}','${line.size}',${line.qty-1});renderCart()">−</button>
                <span>${line.qty}</span>
                <button onclick="setQty('${line.productId}','${line.size}',${line.qty+1});renderCart()">+</button>
              </div>
              <span class="cart-line-price">${price(p.price * line.qty)}</span>
              <button class="remove-btn" onclick="removeFromCart('${line.productId}','${line.size}');renderCart()">
                <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>
        </div>`).join('')}
      </div>
    </div>
    <div>
      <div class="order-summary">
        <p class="sum-title">Order summary</p>
        <div class="sum-rows">
          <div class="sum-row"><span class="lbl">Subtotal</span><span>${price(subtotalUsd)}</span></div>
          <div class="sum-row"><span class="lbl">Shipping</span><span>${shipUsd===0?'Complimentary':price(shipUsd)}</span></div>
        </div>
        <hr class="sum-divider">
        <div class="sum-total"><span class="lbl">Total</span><span class="val">${price(total)}</span></div>
        <button class="checkout-link" onclick="navigate('checkout')">Checkout</button>
        <button class="btn-ghost" style="width:100%;margin-top:.75rem;font-size:.6875rem;letter-spacing:.22em;text-transform:uppercase" onclick="navigate('shop')">Continue shopping</button>
      </div>
    </div>
  </div>`;
}

// ── Checkout ──────────────────────────────────────────────────
function renderCheckout() {
  state.applied = null;
  const lines = state.cart.map(l => ({ line:l, product:PRODUCTS.find(x=>x.id===l.productId) })).filter(x=>x.product);

  if (lines.length === 0) {
    $('checkout-content').innerHTML = `<div style="text-align:center;padding:4rem 0"><p class="display" style="font-size:2.5rem;color:var(--muted)">Your bag is empty</p><button class="btn-gold" style="margin-top:1.5rem" onclick="navigate('shop')">Shop the edit</button></div>`;
    return;
  }
  updateCheckoutSummary(lines);
}

function updateCheckoutSummary(lines) {
  if (!lines) {
    lines = state.cart.map(l => ({ line:l, product:PRODUCTS.find(x=>x.id===l.productId) })).filter(x=>x.product);
  }
  const subtotalUsd = lines.reduce((s,{line,p:product}) => {
    const prod = product || PRODUCTS.find(x=>x.id===line.productId);
    return prod ? s + prod.price * line.qty : s;
  }, state.cart.reduce((s,l) => { const p=PRODUCTS.find(x=>x.id===l.productId); return p?s+p.price*l.qty:s; }, 0));

  const discountUsd = state.applied ? state.applied.discountUsd : 0;
  const afterDiscount = subtotalUsd - discountUsd;
  const shipUsd = afterDiscount >= 500 ? 0 : 25;
  const vat = state.currency === 'EUR' ? afterDiscount * RATES['EUR'] * 0.21 : 0;
  const total = (afterDiscount + shipUsd) * RATES[state.currency] + vat;

  const el = $('checkout-summary-body');
  if (!el) return;
  el.innerHTML = `
    <div class="sum-rows">
      <div class="sum-row"><span class="lbl">Subtotal</span><span>${price(subtotalUsd)}</span></div>
      ${discountUsd>0?`<div class="sum-row" style="color:var(--gold)"><span class="lbl">Discount</span><span>− ${price(discountUsd)}</span></div>`:''}
      <div class="sum-row"><span class="lbl">Shipping</span><span>${shipUsd===0?'Complimentary':price(shipUsd)}</span></div>
      ${vat>0?`<div class="sum-row"><span class="lbl">VAT (21%)</span><span>${SYMBOLS[state.currency]}${Math.round(vat).toLocaleString()}</span></div>`:''}
    </div>
    <hr class="sum-divider">
    <div class="sum-total">
      <span class="lbl">Total</span>
      <span class="val">${SYMBOLS[state.currency]}${Math.round(total).toLocaleString()}</span>
    </div>
    <button class="checkout-link" onclick="placeOrder('${SYMBOLS[state.currency]}${Math.round(total).toLocaleString()}')">
      Pay ${SYMBOLS[state.currency]}${Math.round(total).toLocaleString()}
    </button>`;
}

function applyDiscount() {
  const code = $('discount-code-input').value.trim().toUpperCase();
  const dc = DISCOUNT_CODES[code];
  const ok = $('discount-ok');
  if (!dc) { ok.style.display='none'; toast('Invalid discount code'); return; }
  const subtotal = state.cart.reduce((s,l) => { const p=PRODUCTS.find(x=>x.id===l.productId); return p?s+p.price*l.qty:s; }, 0);
  const discountUsd = dc.type==='pct' ? subtotal*dc.val/100 : Math.min(dc.val, subtotal);
  state.applied = { code, discountUsd };
  ok.style.display='flex'; ok.textContent = `✓ ${code} applied`;
  updateCheckoutSummary();
  toast(`${code} applied`);
}

function regionChanged(val) {
  if (val==='EU') state.currency='EUR';
  else if (val==='UK') state.currency='GBP';
  else state.currency='USD';
  $('checkout-currency-display').textContent = state.currency;
  updateCheckoutSummary();
}

function placeOrder(totalStr) {
  state.cart = []; save(); updateCartBadge();
  navigate('success');
}

// ── Stylist ───────────────────────────────────────────────────
function renderStylist() {
  renderChatMessages();
}

function renderChatMessages() {
  const el = $('chat-messages');
  if (!el) return;
  el.innerHTML = state.chatMessages.map((m,i) => {
    if (m.role==='user') return `<div class="msg-user">${m.text}</div>`;
    let html = `<div class="msg-ai">${m.text}</div>`;
    if (m.look) {
      const l = m.look;
      const products = l.productIds.map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);
      const total = products.reduce((s,p)=>s+p.price,0);
      html += `<div class="msg-look">
        <div class="msg-look-imgs">
          ${products.map(p=>`<div class="msg-look-img"><img src="${p.image}" alt="${p.title}" onerror="this.style.display='none'"></div>`).join('')}
        </div>
        <div class="msg-look-foot">
          <span style="font-size:.875rem;color:var(--muted)">${price(total)}</span>
          <div style="display:flex;gap:.5rem">
            <button class="btn-outline" style="padding:.5rem 1rem;font-size:.6rem" onclick="wishLookMsg('${l.id}')">Save</button>
            <button class="btn-gold" style="padding:.5rem 1rem;font-size:.6rem" onclick="shopLook('${l.id}')">Add look</button>
          </div>
        </div>
      </div>`;
    }
    return html;
  }).join('');
  el.scrollTop = el.scrollHeight;
}

function wishLookMsg(id) { toggleWishLook(id); toast('Look saved to wishlist'); }

function sendChat(input) {
  const text = (input || $('chat-input').value || '').trim();
  if (!text) return;
  if ($('chat-input')) $('chat-input').value = '';
  $('chat-suggestions').style.display = 'none';

  state.chatMessages.push({ role:'user', text });
  renderChatMessages();

  // show thinking
  const thinking = $('chat-thinking');
  if (thinking) thinking.style.display='flex';

  setTimeout(() => {
    if (thinking) thinking.style.display='none';
    const match = STYLIST_RESPONSES.find(r => r.trigger.some(t => text.toLowerCase().includes(t)));
    const look = LOOKS.find(l => l.id === (match?.look || 'l1'));
    const products = look.productIds.map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);
    state.chatMessages.push({
      role:'ai',
      text: `${look.title} — ${look.rationale}`,
      look
    });
    renderChatMessages();
  }, 1000);
}

// ── Search ────────────────────────────────────────────────────
function renderSearch() {
  $('search-results').innerHTML = '';
  $('search-input').value = state.searchQuery;
  $('search-popular').style.display = state.searchQuery ? 'none' : 'flex';
  if (state.searchQuery) doSearch(state.searchQuery);
}

function doSearch(q) {
  state.searchQuery = q;
  const t = q.toLowerCase();
  const results = PRODUCTS.filter(p =>
    [p.title, p.brand, p.category, p.occasion, ...p.colors].join(' ').toLowerCase().includes(t)
  );
  const el = $('search-results');
  if (!q) { el.innerHTML=''; $('search-popular').style.display='flex'; return; }
  $('search-popular').style.display='none';
  if (results.length===0) { el.innerHTML=`<p style="color:var(--muted);margin-top:2rem">No pieces found. Try the AI Stylist instead.</p>`; return; }
  el.innerHTML = `<p class="eyebrow" style="margin:2rem 0 1rem">${results.length} result${results.length!==1?'s':''} for "${q}"</p><div class="product-grid">${results.map(p=>productCardHTML(p)).join('')}</div>`;
}

// ── Wishlist ──────────────────────────────────────────────────
function renderWishlist() {
  const products = PRODUCTS.filter(p=>state.wishProducts.includes(p.id));
  const looks = LOOKS.filter(l=>state.wishLooks.includes(l.id));

  $('wish-tab-products').textContent = `Products (${products.length})`;
  $('wish-tab-looks').textContent = `Outfits (${looks.length})`;

  $('wish-products').innerHTML = products.length===0
    ? `<div class="no-results"><p>No saved products.</p><button class="btn-ghost" style="margin-top:1rem;font-size:.75rem;letter-spacing:.22em;text-transform:uppercase;color:var(--gold)" onclick="navigate('shop')">Discover the edit</button></div>`
    : `<div class="product-grid">${products.map(p=>productCardHTML(p)).join('')}</div>`;

  $('wish-looks').innerHTML = looks.length===0
    ? `<div class="no-results"><p>No saved outfits.</p></div>`
    : `<div class="looks-grid">${looks.map(lookCardHTML).join('')}</div>`;
}

function switchWishTab(tab) {
  state.wishTab = tab;
  document.querySelectorAll('[data-wish-tab]').forEach(el => el.classList.toggle('active', el.dataset.wishTab===tab));
  document.querySelectorAll('[data-wish-panel]').forEach(el => el.classList.toggle('active', el.dataset.wishPanel===tab));
}

// ── Account ───────────────────────────────────────────────────
function renderAccount() {}

// ── Admin ─────────────────────────────────────────────────────
function renderAdmin() {}

// ── Currency ──────────────────────────────────────────────────
function openCurrencyMenu() {
  const menu = $('currency-menu');
  menu.style.display = menu.style.display==='none'?'block':'none';
}
function setCurrency(c) {
  state.currency=c; save();
  document.querySelectorAll('.currency-display').forEach(el=>el.textContent=c);
  $('currency-menu').style.display='none';
  toast(`Currency set to ${c}`);
}

// ── Init ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  navigate('home');

  // enter key on chat
  const chatInput = $('chat-input');
  if (chatInput) chatInput.addEventListener('keydown', e => { if(e.key==='Enter') sendChat(); });

  // enter key on search
  const searchInput = $('search-input');
  if (searchInput) searchInput.addEventListener('input', e => doSearch(e.target.value));

  // discount on enter
  const discountInput = $('discount-code-input');
  if (discountInput) discountInput.addEventListener('keydown', e => { if(e.key==='Enter') applyDiscount(); });
});
