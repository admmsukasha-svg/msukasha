/**
 * MSukasha.com - Main JavaScript
 * B2B Wholesale & C2C Marketplace
 * GitHub Pages Compatible — All Relative Paths
 */

/* ============================================================
   SHARED HEADER & FOOTER INJECTION
   ============================================================ */

function getPageBase() {
  return window.location.pathname.includes('/Pages/') ? './' : 'Pages/';
}

function getRootBase() {
  return window.location.pathname.includes('/Pages/') ? '../' : '';
}

function getHeaderHtml(pageBase, rootBase) {
  return `
<div class="topbar">🌍 Global B2B wholesale + 🇵🇰 Pakistan C2C marketplace — <b>Buy &amp; Sell Easily</b></div>
<header class="site">
  <div class="wrap hd">
    <button class="burger" aria-label="Menu" onclick="document.getElementById('mnav').classList.toggle('open')">☰</button>
    <a class="logo" href="${rootBase}index.html">M<span>SUKASHA</span></a>
    <form class="search" id="sform" autocomplete="off" role="search" onsubmit="handleSearch(event)">
      <input id="search-input" type="search" placeholder="Search products, categories, sellers..." aria-label="Search">
      <button type="submit">Search</button>
    </form>
    <div class="icons">
      <a class="ic" href="${pageBase}seller-dashboard.html"><i>▥</i><span>Seller Dashboard</span></a>
      <a class="ic" href="${pageBase}wishlist.html"><i>♡</i><span>Wishlist</span></a>
      <a class="ic" href="${pageBase}cart.html"><i>🛒</i><span>Cart</span><b class="cnt hide" id="cart-count"></b></a>
      <a class="ic" href="${pageBase}login.html" id="auth-btn"><i>👤</i><span id="auth-label">Sign In</span></a>
    </div>
  </div>
  <nav class="main" id="mnav">
    <div class="wrap">
      <a href="${rootBase}index.html"><i class="fas fa-home"></i> Home</a>
      <a href="${pageBase}shop.html">All Products</a>
      <a href="${pageBase}categories.html">Categories</a>
      <a href="${pageBase}wholesale.html">B2B Wholesale</a>
      <a href="${pageBase}c2c.html">Pakistan C2C</a>
      <a href="${pageBase}advertise.html">Advertise</a>
      <span class="sp"></span>
      <a href="${pageBase}register.html?role=seller">Sell on MSUKASHA</a>
    </div>
  </nav>
</header>
`;
}

function getFooterHtml(pageBase, rootBase) {
  return `
<footer class="site">
  <div class="wrap">
    <div class="cols">
      <div>
        <div class="logo" style="color:#fff">M<span>SUKASHA</span></div>
        <p style="margin-top:10px">Pakistan's leading platform for B2B wholesale sourcing and C2C local marketplace.</p>
        <p style="margin-top:8px">info@msukasha.com<br>WhatsApp: +92 331 3730953</p>
      </div>
      <div>
        <h4>Marketplace</h4>
        <a href="${pageBase}shop.html">All Products</a>
        <a href="${pageBase}wholesale.html">B2B Wholesale</a>
        <a href="${pageBase}c2c.html">Pakistan C2C</a>
        <a href="${pageBase}categories.html">Categories</a>
      </div>
      <div>
        <h4>Sellers</h4>
        <a href="${pageBase}register.html?role=seller">Become a Seller</a>
        <a href="${pageBase}seller-dashboard.html">Seller Dashboard</a>
        <a href="${pageBase}advertise.html">Advertise a Product</a>
      </div>
      <div>
        <h4>Account</h4>
        <a href="${pageBase}login.html">Login</a>
        <a href="${pageBase}register.html">Register</a>
        <a href="${pageBase}my-account.html">My Dashboard</a>
        <a href="${pageBase}cart.html">Cart</a>
      </div>
    </div>
    <div class="copy">
      <span>© 2026 MSUKASHA SMC-PRIVATE LIMITED. All rights reserved.</span>
      <span>Islamabad, Pakistan</span>
    </div>
  </div>
</footer>
`;
}

/* ============================================================
   DOM READY
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  injectHeader();
  injectFooter();
  highlightNav();
  updateCartCount();
  updateAuthButton();
});

function injectHeader() {
  const el = document.getElementById('site-header');
  if (el) {
    const pageBase = getPageBase();
    const rootBase = getRootBase();
    el.innerHTML = getHeaderHtml(pageBase, rootBase);
    // Re-run after injection
    updateCartCount();
    updateAuthButton();
    highlightNav();
  }
}

function injectFooter() {
  const el = document.getElementById('site-footer');
  if (el) {
    const pageBase = getPageBase();
    const rootBase = getRootBase();
    el.outerHTML = getFooterHtml(pageBase, rootBase);
  }
}

function highlightNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-bar a').forEach(link => {
    const href = (link.getAttribute('href') || '').split('/').pop();
    if (href && path && href === path) {
      link.classList.add('active');
    }
  });
}

/* ============================================================
   AUTH SESSION (localStorage based)
   ============================================================ */
function getUser() {
  try { return JSON.parse(localStorage.getItem('msukasha_user') || 'null'); } catch { return null; }
}
function setUser(user) {
  localStorage.setItem('msukasha_user', JSON.stringify(user));
}
function logout() {
  localStorage.removeItem('msukasha_user');
  showToast('Logged out successfully.', 'info');
  setTimeout(() => window.location.href = `${getRootBase()}index.html`, 1000);
}
function updateAuthButton() {
  const user = getUser();
  const btn = document.getElementById('auth-btn');
  const label = document.getElementById('auth-label');
  if (!btn || !label) return;
  const base = getPageBase();
  if (user) {
    btn.href = `${base}my-account.html`;
    label.textContent = user.name ? user.name.split(' ')[0] : 'My Account';
  } else {
    btn.href = `${base}login.html`;
    label.textContent = 'Sign In';
  }
}

/* ============================================================
   CART
   ============================================================ */
function getCart() {
  try { return JSON.parse(localStorage.getItem('msukasha_cart') || '[]'); } catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem('msukasha_cart', JSON.stringify(cart));
}
function updateCartCount() {
  const cart = getCart();
  const el = document.getElementById('cart-count');
  if (el) {
    el.textContent = cart.length > 0 ? cart.length : '';
    el.style.cssText = cart.length > 0
      ? 'background:var(--orange);color:#fff;border-radius:10px;padding:1px 6px;font-size:10px;'
      : '';
  }
}
function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if (existing) { existing.qty = (existing.qty || 1) + 1; }
  else { cart.push({ ...product, qty: 1 }); }
  saveCart(cart);
  updateCartCount();
  showToast('Added to cart!', 'success');
}
function removeFromCart(id) {
  let cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  updateCartCount();
}
function getCartTotal() {
  return getCart().reduce((sum, i) => sum + (parseFloat(i.price) || 0) * (i.qty || 1), 0);
}

/* ============================================================
   WISHLIST
   ============================================================ */
function getWishlist() {
  try { return JSON.parse(localStorage.getItem('msukasha_wishlist') || '[]'); } catch { return []; }
}
function addToWishlist(product) {
  const list = getWishlist();
  if (!list.find(i => i.id === product.id)) {
    list.push(product);
    localStorage.setItem('msukasha_wishlist', JSON.stringify(list));
    showToast('Added to wishlist!', 'success');
  } else {
    showToast('Already in wishlist!', 'info');
  }
}
function removeFromWishlist(id) {
  const list = getWishlist().filter(i => i.id !== id);
  localStorage.setItem('msukasha_wishlist', JSON.stringify(list));
}

/* ============================================================
   SEARCH
   ============================================================ */
function handleSearch(e) {
  e.preventDefault();
  const q = document.getElementById('search-input')?.value?.trim();
  const cat = document.getElementById('search-cat')?.value || '';
  if (q) {
    window.location.href = `${getPageBase()}shop.html?q=${encodeURIComponent(q)}&cat=${encodeURIComponent(cat)}`;
  }
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
function showToast(message, type = 'info') {
  // Remove existing toasts
  document.querySelectorAll('.ms-toast').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = 'ms-toast';
  const colors = { success: '#22c55e', info: '#0066cc', error: '#ef4444', warning: '#f59e0b' };
  toast.style.cssText = `
    position:fixed;bottom:24px;right:24px;
    background:${colors[type] || colors.info};
    color:#fff;padding:13px 22px;border-radius:10px;
    font-size:14px;font-weight:600;z-index:99999;
    box-shadow:0 6px 24px rgba(0,0,0,0.20);
    animation:msToastIn 0.3s ease;
    max-width:320px;line-height:1.4;
  `;
  toast.textContent = message;

  if (!document.getElementById('ms-toast-style')) {
    const s = document.createElement('style');
    s.id = 'ms-toast-style';
    s.textContent = `
      @keyframes msToastIn { from{transform:translateY(16px);opacity:0} to{transform:translateY(0);opacity:1} }
      @keyframes msToastOut { from{opacity:1} to{opacity:0;transform:translateY(8px)} }
    `;
    document.head.appendChild(s);
  }
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'msToastOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ============================================================
   FORM VALIDATION
   ============================================================ */
function validateForm(formEl) {
  let valid = true;
  formEl.querySelectorAll('[required]').forEach(el => {
    const group = el.closest('.form-group');
    el.style.borderColor = '';
    const oldErr = group?.querySelector('.field-error');
    if (oldErr) oldErr.remove();

    if (!el.value.trim()) {
      valid = false;
      el.style.borderColor = '#ef4444';
      if (group) {
        const err = document.createElement('p');
        err.className = 'field-error';
        err.style.cssText = 'color:#ef4444;font-size:12px;margin-top:4px;';
        err.textContent = 'This field is required.';
        group.appendChild(err);
      }
    } else if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)) {
      valid = false;
      el.style.borderColor = '#ef4444';
      if (group) {
        const err = document.createElement('p');
        err.className = 'field-error';
        err.style.cssText = 'color:#ef4444;font-size:12px;margin-top:4px;';
        err.textContent = 'Please enter a valid email address.';
        group.appendChild(err);
      }
    }
  });
  return valid;
}

/* ============================================================
   UTILITY
   ============================================================ */
function formatPrice(num) {
  return 'Rs. ' + Number(num).toLocaleString('en-PK');
}
function getUrlParam(key) {
  return new URLSearchParams(window.location.search).get(key) || '';
}

/* ============================================================
   PRODUCT CATALOG + SHARED PAGE HELPERS (inner pages)
   Catalog below = the listings shown on the homepage.
   Replace / extend it (or load from the API) as listings grow.
   ============================================================ */
const MS_CONTACT = { email: 'info@msukasha.com', whatsapp: '923313730953' };

const MS_CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: 'fa-mobile-alt' },
  { id: 'fashion', name: 'Fashion & Apparel', icon: 'fa-tshirt' },
  { id: 'home', name: 'Home & Living', icon: 'fa-couch' },
  { id: 'vehicles', name: 'Vehicles', icon: 'fa-car' },
  { id: 'industrial', name: 'Industrial', icon: 'fa-industry' },
  { id: 'agriculture', name: 'Agriculture', icon: 'fa-seedling' },
  { id: 'sports', name: 'Sports & Fitness', icon: 'fa-futbol' },
  { id: 'books', name: 'Books & Stationery', icon: 'fa-book' },
  { id: 'tools', name: 'Tools', icon: 'fa-tools' }
];

const MS_PRODUCTS = [
  { id: 'p1', type: 'b2b', cat: 'industrial', icon: 'fa-solar-panel', img: 'solar-panel.jpg',
    fallback: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80',
    name: 'Industrial Grade Solar Panels — 545W Mono PERC', short: 'Industrial Solar Panels 545W', price: 120, unit: 'pc', moq: 10 },
  { id: 'p2', type: 'b2b', cat: 'fashion', icon: 'fa-tshirt', img: 't-shirt (2).jpg',
    fallback: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    name: 'Wholesale Cotton Plain T-Shirts (Pack of 50)', short: 'Wholesale Cotton T-Shirts', price: 2.5, unit: 'pc', moq: 100 },
  { id: 'p3', type: 'b2b', cat: 'electronics', icon: 'fa-headphones', img: 'earbuds.jpg',
    fallback: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80',
    name: 'Professional Wireless Earbuds — Bulk Export Grade', short: 'Wireless Earbuds Bulk', price: 8.9, unit: 'pc', moq: 50 },
  { id: 'p7', type: 'b2b', cat: 'sports', icon: 'fa-baseball-ball', img: 'Baseball-bat-ball.jpg',
    fallback: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=80',
    name: 'Custom Baseball Kit — Wholesale', short: 'Baseball Kit Wholesale', price: 5.2, unit: 'pc', moq: 20 },
  { id: 'p9', type: 'c2c', cat: 'electronics', icon: 'fa-mobile-alt', img: 'iphone.jpg',
    fallback: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=600&q=80',
    name: 'Used iPhone 12 Pro — 128GB (Water Pack)', short: 'Used iPhone 12 Pro', price: 135000, location: 'DHA, Karachi' },
  { id: 'c2c-honda', type: 'c2c', cat: 'vehicles', icon: 'fa-motorcycle', img: 'honda.jpg',
    fallback: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    name: 'Honda CD 70 — 2024 Model (Urgent Sale)', short: 'Honda CD 70', price: 115000, location: 'Johar Town, Lahore' },
  { id: 'p11', type: 'c2c', cat: 'home', icon: 'fa-chair', img: 'office chair.jpg',
    fallback: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80',
    name: 'Office Desk & Ergonomic Chair Set — Good Condition', short: 'Office Desk & Chair Set', price: 12000, location: 'G-11, Islamabad' },
  { id: 'p12', type: 'c2c', cat: 'electronics', icon: 'fa-camera-retro', img: 'nikon.jpg',
    fallback: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
    name: 'Nikon D5600 DSLR Camera with 18-55mm Lens', short: 'Nikon D5600 DSLR Camera', price: 75000, location: 'Peshawar Cantt' }
];

function escHtml(v) {
  return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function getProductById(id) { return MS_PRODUCTS.find(p => p.id === id) || null; }
function getCategoryName(id) { const c = MS_CATEGORIES.find(x => x.id === id); return c ? c.name : id; }
function msImg(p) {
  const image = p.img || (Array.isArray(p.images) && p.images[0]) || p.fallback || '';
  if (/^\/api\//i.test(image)) return (window.MSUKASHA_API_ORIGIN || '') + image;
  return p.remote || /^https?:\/\//i.test(image)
    ? image
    : getRootBase() + 'images/' + image;
}
function msPrice(p) {
  return p.type === 'b2b' ? '$' + Number(p.price).toFixed(2) : 'Rs. ' + Number(p.price).toLocaleString('en-PK');
}
function msImgTag(p) {
  const image = msImg(p);
  const fallback = p.fallback || '';
  return image
    ? `<img src="${escHtml(image)}" data-fallback="${escHtml(fallback)}" alt="${escHtml(p.short || p.name)}" onerror="if(this.dataset.fallback){this.onerror=null;this.src=this.dataset.fallback}else{this.remove()}">`
    : '';
}

function goToDetail(id, type) {
  window.location.href = `${getPageBase()}product-detail.html?id=${encodeURIComponent(id)}&type=${encodeURIComponent(type || '')}`;
}
function msCart(id) {
  const p = getProductById(id);
  if (p) {
    addToCart({ id: p.id, name: p.short, price: p.price, type: p.type, img: msImg(p) });
    return;
  }
  if (typeof apiGetProduct !== 'function') return;
  apiGetProduct(id).then(({ product }) => {
    addToCart({ id: product.id || product._id, name: product.short || product.name, price: product.price, type: product.type, img: product.img });
  }).catch(error => showToast(error.message || 'Could not add this product to your cart.', 'error'));
}
function msWish(id) {
  const p = getProductById(id);
  if (p) {
    addToWishlist({ id: p.id, name: p.short, price: p.price, type: p.type, img: msImg(p) });
    return;
  }
  if (typeof apiGetProduct !== 'function') return;
  apiGetProduct(id).then(({ product }) => {
    addToWishlist({ id: product.id || product._id, name: product.short || product.name, price: product.price, type: product.type, img: product.img });
  }).catch(error => showToast(error.message || 'Could not add this product to your wishlist.', 'error'));
}

function msProductCard(p) {
  const b2b = p.type === 'b2b';
  const meta = b2b
    ? `<p class="card-moq"><i class="fas fa-box"></i>MOQ: ${Number(p.moq) || 1} Pieces</p>`
    : `<p class="card-location"><i class="fas fa-map-marker-alt"></i>${escHtml(p.location || p.seller?.city || '')}</p>`;
  const price = b2b ? `${msPrice(p)}<small>/${p.unit}</small>` : msPrice(p);
  const sellerId = p.seller && (p.seller.id || p.seller._id);
  const query = new URLSearchParams({
    recipientId: sellerId || '',
    recipientName: p.seller && (p.seller.companyName || p.seller.name) || 'Seller',
    productName: p.name
  });
  if (!sellerId) query.delete('recipientId');
  const inquiryUrl = sellerId
    ? `${getPageBase()}messages.html?${query.toString()}`
    : `${getPageBase()}product-detail.html?id=${encodeURIComponent(p.id)}&type=${encodeURIComponent(p.type || '')}`;
  const storeUrl = sellerId
    ? `<a href="${getPageBase()}store.html?id=${encodeURIComponent(sellerId)}" class="card-seller-link" onclick="event.stopPropagation()">${escHtml(p.seller.companyName || p.seller.name || 'View store')}</a>`
    : '';
  const footer = b2b
    ? `<a href="${inquiryUrl}" class="card-btn" onclick="event.stopPropagation()">Inquire Now</a>
       <button class="card-btn solid" onclick="event.stopPropagation();msCart('${p.id}')">Buy Now</button>`
    : `<a href="${inquiryUrl}" class="card-btn" onclick="event.stopPropagation()">Message Seller</a>
       <a href="${inquiryUrl}" class="card-btn solid" onclick="event.stopPropagation()">Contact Seller</a>`;
  return `
  <div class="product-card zone-${p.type}" onclick="goToDetail('${p.id}','${p.type}')">
    <div class="card-img">
      <i class="fas ${p.icon}"></i>
      ${msImgTag(p)}
      <span class="card-badge">${b2b ? 'B2B' : 'USED'}</span>
      <div class="card-actions">
        <button onclick="event.stopPropagation();msWish('${p.id}')" class="card-action-btn" title="Wishlist"><i class="far fa-heart"></i></button>
      </div>
    </div>
    <div class="card-body">
      <p class="card-name">${escHtml(p.name)}</p>
      <p class="card-price">${price}</p>
      ${meta}
      ${storeUrl}
    </div>
    <div class="card-footer">${footer}</div>
  </div>`;
}

/* Catalog page (shop / wholesale / c2c). opts.type = 'b2b' | 'c2c' | '' */
function msRenderCatalog(opts) {
  opts = opts || {};
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;
  const qEl = document.getElementById('f-search');
  const catEl = document.getElementById('f-cat');
  const typeEl = document.getElementById('f-type');
  const sortEl = document.getElementById('f-sort');
  const countEl = document.getElementById('catalog-count');

  catEl.innerHTML = '<option value="">All categories</option>' +
    MS_CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  qEl.value = getUrlParam('q');
  catEl.value = getUrlParam('cat');
  if (typeEl) typeEl.value = getUrlParam('type');

  let remoteProducts = [];
  let requestNumber = 0;
  let debounceTimer;
  function render() {
    const q = qEl.value.trim().toLowerCase();
    const cat = catEl.value;
    const type = opts.type || (typeEl ? typeEl.value : '');
    let list = [...remoteProducts, ...MS_PRODUCTS].filter(p =>
      (!type || p.type === type) &&
      (!cat || p.cat === cat) &&
      (!q || (p.name + ' ' + (p.description || '') + ' ' + getCategoryName(p.cat) + ' ' + (p.location || '')).toLowerCase().includes(q)));
    const sort = sortEl.value;
    if (sort === 'name') list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'low') list = list.slice().sort((a, b) => a.price - b.price);
    if (sort === 'high') list = list.slice().sort((a, b) => b.price - a.price);
    countEl.textContent = list.length + (list.length === 1 ? ' listing' : ' listings');
    grid.innerHTML = list.length ? list.map(msProductCard).join('') : `
      <div class="empty-state" style="grid-column:1/-1;">
        <i class="fas fa-box-open"></i>
        <h3>No listings found</h3>
        <p>Try a different search or category.</p>
        <a href="${getPageBase()}categories.html" class="btn-primary">Browse categories</a>
      </div>`;
  }
  async function loadRemoteProducts() {
    if (typeof apiGetProducts !== 'function') return;
    const requestId = ++requestNumber;
    const filters = { limit: '100' };
    const type = opts.type || (typeEl ? typeEl.value : '');
    if (type) filters.type = type;
    if (catEl.value) filters.cat = catEl.value;
    if (qEl.value.trim()) filters.q = qEl.value.trim();
    countEl.textContent = 'Loading store listings...';
    try {
      const data = await apiGetProducts(filters);
      if (requestId !== requestNumber) return;
      remoteProducts = (data.products || []).map(product => ({
        ...product,
        id: product.id || product._id,
        short: product.short || product.name,
        icon: (MS_CATEGORIES.find(category => category.id === product.cat) || {}).icon || 'fa-box',
        remote: true
      }));
      render();
    } catch (error) {
      if (requestId !== requestNumber) return;
      console.error('Unable to load seller listings:', error);
      countEl.textContent = 'Store listings could not be loaded. Showing featured listings.';
      remoteProducts = [];
      render();
    }
  }
  [qEl, catEl].forEach(el => {
    if (el) el.addEventListener('input', function () {
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(loadRemoteProducts, 250);
    });
  });
  [sortEl, typeEl].forEach(el => { if (el) el.addEventListener('change', function () { render(); loadRemoteProducts(); }); });
  render();
  loadRemoteProducts();
}

async function msLoadHomeProducts() {
  if (typeof apiGetProducts !== 'function') return;
  if (!document.getElementById('b2b-products') && !document.getElementById('c2c-products')) return;
  try {
    const data = await apiGetProducts({ limit: '100' });
    const products = (data.products || []).map(product => ({
      ...product,
      id: product.id || product._id,
      short: product.short || product.name,
      icon: (MS_CATEGORIES.find(category => category.id === product.cat) || {}).icon || 'fa-box',
      remote: true
    }));
    const wholesaleGrid = document.getElementById('b2b-products');
    const localGrid = document.getElementById('c2c-products');
    const wholesale = products.filter(product => product.type === 'b2b').slice(0, 4);
    const local = products.filter(product => product.type === 'c2c').slice(0, 4);
    if (wholesaleGrid && wholesale.length) wholesaleGrid.innerHTML = wholesale.map(msProductCard).join('');
    if (localGrid && local.length) localGrid.innerHTML = local.map(msProductCard).join('');
  } catch (error) {
    console.error('Unable to load seller listings on the homepage:', error);
  }
}

/* Lead forms: collects the fields and lets the visitor send them to the
   msukasha team by WhatsApp or email (no backend needed). */
function msHandleLeadForm(e, subject, resultId) {
  e.preventDefault();
  const form = e.target;
  if (typeof validateForm === 'function' && !validateForm(form)) return;
  const lines = [];
  Array.from(form.elements).forEach(el => {
    if (!el.name || el.type === 'submit' || el.type === 'button') return;
    const v = (el.value || '').trim();
    if (!v) return;
    lines.push((el.dataset.label || el.name) + ': ' + v);
  });
  const text = 'msukasha — ' + subject + '\n\n' + lines.join('\n');
  const wa = 'https://wa.me/' + MS_CONTACT.whatsapp + '?text=' + encodeURIComponent(text);
  const mail = 'mailto:' + MS_CONTACT.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
  const box = document.getElementById(resultId);
  if (box) {
    box.innerHTML = `
      <h3><i class="fas fa-check-circle"></i> Your details are ready</h3>
      <p>Choose how you would like to send them to the msukasha team.</p>
      <div class="form-actions">
        <a class="btn-teal" href="${wa}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> Send on WhatsApp</a>
        <a class="btn-outline" href="${mail}"><i class="fas fa-envelope"></i> Send by Email</a>
      </div>`;
    box.classList.add('show');
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}
