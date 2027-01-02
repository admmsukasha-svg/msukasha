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
<div class="header-top">
  <div class="container">
    <div>🇵🇰 Pakistan's #1 B2B Wholesale &amp; C2C Trading Platform</div>
    <div class="header-top-links">
      <a href="${pageBase}help-center.html"><i class="fas fa-question-circle"></i> Help Center</a>
      <a href="${pageBase}book-call.html"><i class="fas fa-phone"></i> Book a Free Call</a>
      <a href="${pageBase}become-partner.html"><i class="fas fa-handshake"></i> Become a Partner</a>
      <a href="${pageBase}careers.html"><i class="fas fa-briefcase"></i> Careers</a>
    </div>
  </div>
</div>
<div class="header-main">
  <div class="container">
    <a href="${rootBase}index.html" class="site-logo">
      <img src="${rootBase}Logo/logo-white.png" alt="msukasha" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-block'">
      <span style="display:none;font-size:24px;font-weight:700;color:#FFFFFF;">msukasha</span>
    </a>
    <form class="search-form" onsubmit="handleSearch(event)">
      <select id="search-cat" aria-label="Category">
        <option value="">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="fashion">Fashion &amp; Apparel</option>
        <option value="home">Home &amp; Living</option>
        <option value="vehicles">Vehicles</option>
        <option value="industrial">Industrial</option>
        <option value="agriculture">Agriculture</option>
      </select>
      <input type="text" placeholder="Search products, brands, suppliers..." id="search-input">
      <button type="submit"><i class="fas fa-search"></i> Search</button>
    </form>
    <div class="header-actions">
      <a href="${pageBase}seller-dashboard.html" class="hdr-btn">
        <i class="fas fa-chart-line"></i>
        <span>Seller Dashboard</span>
      </a>
      <a href="${pageBase}wishlist.html" class="hdr-btn">
        <i class="far fa-heart"></i>
        <span>Wishlist</span>
      </a>
      <a href="${pageBase}cart.html" class="hdr-btn">
        <i class="fas fa-shopping-cart"></i>
        <span>Cart <span id="cart-count"></span></span>
      </a>
      <a href="${pageBase}login.html" class="hdr-btn primary-btn" id="auth-btn">
        <i class="fas fa-user"></i>
        <span id="auth-label">Sign In</span>
      </a>
    </div>
  </div>
</div>
<nav class="nav-bar">
  <div class="container">
    <a href="${pageBase}categories.html" class="all-cats"><i class="fas fa-bars"></i> All Categories</a>
    <a href="${pageBase}wholesale.html">Wholesale B2B</a>
    <a href="${pageBase}c2c.html">Used Items (C2C)</a>
    <a href="${pageBase}trade-assurance.html">Trade Assurance</a>
    <a href="${pageBase}verified-suppliers.html">Verified Suppliers</a>
    <a href="${pageBase}logistics-service.html">Logistics</a>
    <a href="${pageBase}blog.html">Blog</a>
    <a href="${pageBase}advertise.html">Advertise</a>
    <a href="${pageBase}contact.html">Contact</a>
  </div>
</nav>
`;
}

function getFooterHtml(pageBase, rootBase) {
  return `
<div class="container">
  <div class="footer-grid">
    <div class="footer-brand">
      <img src="${rootBase}Logo/logo-white.png" alt="msukasha" class="footer-logo" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
      <span style="display:none;font-size:22px;font-weight:700;color:#fff;font-family:'Space Grotesk',sans-serif;">msukasha</span>
      <p>Pakistan's leading platform for B2B wholesale sourcing and C2C local marketplace. Connecting buyers and sellers nationwide.</p>
      <div class="footer-socials">
        <a href="https://www.facebook.com/profile.php?id=61554607264842" class="social-link" target="_blank" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
        <a href="https://www.instagram.com/msukasha.co/" class="social-link" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
        <a href="https://www.linkedin.com/in/msukasha-com-63a18a3a3" class="social-link" target="_blank" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
        <a href="https://wa.me/15559305251" class="social-link" target="_blank" rel="noopener" aria-label="WhatsApp Customer Service"><i class="fab fa-whatsapp"></i></a>
      </div>
    </div>
    <div class="footer-col">
      <h5>Company</h5>
      <div class="footer-links">
        <a href="${pageBase}about-us.html">About Us</a>
        <a href="${pageBase}careers.html">Careers</a>
        <a href="${pageBase}blog.html">Blog</a>
        <a href="${pageBase}advertise.html">Advertise With Us</a>
        <a href="${pageBase}contact.html">Contact Us</a>
        <a href="${pageBase}terms and conditions.html">Terms &amp; Conditions</a>
      </div>
    </div>
    <div class="footer-col">
      <h5>B2B Services</h5>
      <div class="footer-links">
        <a href="${pageBase}trade-assurance.html">Trade Assurance</a>
        <a href="${pageBase}verified-suppliers.html">Verified Suppliers</a>
        <a href="${pageBase}logistics-service.html">Logistics Service</a>
        <a href="${pageBase}bulk-import-strategies.html">Bulk Import Guide</a>
        <a href="${pageBase}b2b-expert.html">B2B Expert</a>
      </div>
    </div>
    <div class="footer-col">
      <h5>C2C Marketplace</h5>
      <div class="footer-links">
        <a href="${pageBase}post-free-ad.html">Post Free Ad</a>
        <a href="${pageBase}safety-tips.html">Safety Tips</a>
        <a href="${pageBase}buying-guides.html">Buying Guides</a>
        <a href="${pageBase}inspecting-used-goods.html">Inspecting Used Goods</a>
        <a href="${pageBase}safe-bargaining.html">Safe Bargaining</a>
      </div>
    </div>
    <div class="footer-col">
      <h5>Support</h5>
      <div class="footer-links">
        <a href="${pageBase}help-center.html">Help Center</a>
        <a href="${pageBase}track-order.html">Track Order</a>
        <a href="${pageBase}book-call.html">Book a Free Call</a>
        <a href="${pageBase}become-partner.html">Become a Partner</a>
        <a href="${pageBase}start-verification.html">Vendor Verification</a>
        <a href="${pageBase}contact.html">Report an Issue</a>
      </div>
    </div>
  </div>
</div>
<div class="footer-bottom">
  <div class="container">
    &copy; 2026 msukasha.com &mdash; Empowering Trade Across Pakistan. All rights reserved.
    <a href="${pageBase}ad-analytics.html">Ad Analytics</a>
    ${getUser() && getUser().role === 'admin' && String(getUser().email || '').toLowerCase() === 'majid@msukasha.com' ? `<a href="${pageBase}admin_ads.html">Ad Management</a>` : ''}
         ${getUser() && getUser().role === 'admin' && String(getUser().email || '').toLowerCase() === 'majid@msukasha.com' ? `<a href="${pageBase}admin-partnerships.html">Partnership Management</a>` : ''}
  </div>
</div>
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
  initMarketplaceSlider();
});

function initMarketplaceSlider() {
  const slider = document.getElementById('marketplace-slider');
  if (!slider) return;
  const slides = Array.from(slider.querySelectorAll('.market-slide'));
  const dots = Array.from(slider.querySelectorAll('.market-slider-dots button'));
  let current = 0;
  let timer;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    slides.forEach((slide, i) => {
      const video = slide.querySelector('video');
      if (!video) return;
      if (i === current) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }

  function restartTimer() {
    window.clearInterval(timer);
    timer = window.setInterval(() => showSlide(current + 1), 5000);
  }

  dots.forEach((dot, index) => dot.addEventListener('click', () => {
    showSlide(index);
    restartTimer();
  }));

  restartTimer();
}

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
    el.innerHTML = getFooterHtml(pageBase, rootBase);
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
  localStorage.removeItem('ms_token');
  localStorage.removeItem('msukasha_cart');
  localStorage.removeItem('msukasha_wishlist');
  window.location.href = `${getRootBase()}Pages/logout.html`;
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
  const actions = btn.closest('.header-actions');
  let adminLink = document.getElementById('admin-products-link');
  const isOwnerAdmin = !!(user && user.role === 'admin' && String(user.email || '').toLowerCase() === 'majid@msukasha.com');
  if (isOwnerAdmin && actions && !adminLink) {
    adminLink = document.createElement('a');
    adminLink.id = 'admin-products-link';
    adminLink.className = 'hdr-btn';
    adminLink.href = `${base}admin-products.html`;
    adminLink.innerHTML = '<i class="fas fa-shield-alt"></i><span>Admin Products</span>';
    const partnershipLink = document.createElement('a');
    partnershipLink.id = 'admin-partnerships-link';
    partnershipLink.className = 'hdr-btn';
    partnershipLink.href = `${base}admin-partnerships.html`;
    partnershipLink.innerHTML = '<i class="fas fa-handshake"></i><span>Partnerships</span>';
    actions.insertBefore(partnershipLink, btn);
    actions.insertBefore(adminLink, btn);
  } else if (!isOwnerAdmin) {
    if (adminLink) adminLink.remove();
    const partnershipLink = document.getElementById('admin-partnerships-link');
    if (partnershipLink) partnershipLink.remove();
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
  window.dispatchEvent(new CustomEvent('msukasha:cart-updated'));
}
function updateCartCount() {
  const cart = getCart();
  const el = document.getElementById('cart-count');
  if (el) {
    const count = cart.reduce((total, item) => total + (Number(item.qty) || 1), 0);
    el.textContent = count > 0 ? count : '';
    el.style.cssText = count > 0
      ? 'background:var(--orange);color:#fff;border-radius:10px;padding:1px 6px;font-size:10px;'
      : '';
  }
}
function addToCart(product, quantity) {
  const id = String(product && (product.id || product._id) || '');
  const moq = product && product.type === 'b2b' ? Math.max(1, Number(product.moq) || 1) : 1;
  const stock = Number(product && product.stock);
  if (!product || !product.remote || !/^[a-f\d]{24}$/i.test(id)) {
    showToast('This featured listing is not connected to active seller inventory.', 'error');
    return false;
  }
  if (!Number.isSafeInteger(stock) || stock < moq) {
    showToast('This product is currently out of stock.', 'error');
    return false;
  }
  const requested = quantity === undefined ? moq : Number(quantity);
  if (!Number.isSafeInteger(requested) || requested < moq) {
    showToast(`Minimum order quantity is ${moq}.`, 'error');
    return false;
  }
  const cart = getCart();
  const existing = cart.find(i => String(i.id) === id);
  const nextQty = (existing ? Number(existing.qty) || moq : 0) + requested;
  if (nextQty > stock) {
    showToast(`Only ${stock} units are available.`, 'error');
    return false;
  }
  if (existing) Object.assign(existing, product, { id, qty: nextQty });
  else cart.push({ ...product, id, qty: requested, moq });
  saveCart(cart);
  updateCartCount();
  showToast('Added to cart!', 'success');
  if (typeof syncCartToDB === 'function') syncCartToDB();
  return true;
}
function removeFromCart(id) {
  let cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  updateCartCount();
  if (typeof syncCartToDB === 'function') syncCartToDB();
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
const MS_CONTACT = { email: 'info@msukasha.com', whatsapp: '15559305251' };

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
function msIsPurchasable(product) {
  return !!(product && product.remote && /^[a-f\d]{24}$/i.test(String(product.id || product._id || '')));
}
async function msResolvePurchaseProduct(id) {
  if (!msIsPurchasable({ id, remote: true }) || typeof apiGetProduct !== 'function') {
    throw new Error('This featured listing is not connected to active seller inventory.');
  }
  const result = await apiGetProduct(id);
  const product = result.product;
  const resolvedId = product && (product.id || product._id);
  if (!product || String(resolvedId) !== String(id)) throw new Error('This listing is no longer available.');
  return {
    ...product,
    id: String(resolvedId),
    short: product.short || product.name,
    remote: true
  };
}
function msSetActionLoading(button, label) {
  if (!button) return () => {};
  const original = button.innerHTML;
  button.disabled = true;
  button.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${label}`;
  return () => {
    if (!button.isConnected) return;
    button.disabled = false;
    button.innerHTML = original;
  };
}
async function msCart(id, button) {
  const restore = msSetActionLoading(button, 'Adding…');
  try {
    const product = await msResolvePurchaseProduct(id);
    const minimum = product.type === 'b2b' ? Math.max(1, Number(product.moq) || 1) : 1;
    addToCart({
      id: product.id, name: product.short, price: product.price, type: product.type,
      img: msImg(product), moq: product.moq, stock: product.stock, remote: true
    }, minimum);
  } catch (error) {
    showToast(error.message || 'Could not add this product to your cart.', 'error');
  } finally {
    restore();
  }
}
async function msBuyNow(id, button) {
  const restore = msSetActionLoading(button, 'Loading…');
  try {
    const product = await msResolvePurchaseProduct(id);
    const minimum = product.type === 'b2b' ? Math.max(1, Number(product.moq) || 1) : 1;
    if (!Number.isSafeInteger(Number(product.stock)) || Number(product.stock) < minimum) {
      throw new Error('This product is currently out of stock.');
    }
    sessionStorage.setItem('msukasha_pending_checkout', JSON.stringify({
      source: 'direct',
      items: [{ productId: product.id, qty: minimum }]
    }));
    window.location.href = `${getPageBase()}checkout.html`;
  } catch (error) {
    showToast(error.message || 'Could not start checkout.', 'error');
    restore();
  }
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
  const purchaseable = msIsPurchasable(p);
  const minimum = b2b ? Math.max(1, Number(p.moq) || 1) : 1;
  const available = purchaseable && Number(p.stock) >= minimum;
  const unavailableTitle = purchaseable ? 'This product is out of stock.' : 'Only active seller listings can be purchased online.';
  const addButton = `<button class="card-btn" ${available ? `onclick="event.stopPropagation();msCart('${p.id}',this)"` : `disabled title="${unavailableTitle}"`}>Add to Cart</button>`;
  const buyButton = `<button class="card-btn solid card-btn-wide" ${available ? `onclick="event.stopPropagation();msBuyNow('${p.id}',this)"` : `disabled title="${unavailableTitle}"`}>Buy Now</button>`;
  const footer = b2b
    ? `<a href="${inquiryUrl}" class="card-btn" onclick="event.stopPropagation()">Inquire Now</a>
       ${addButton}${buyButton}`
    : `<a href="${inquiryUrl}" class="card-btn" onclick="event.stopPropagation()">Message Seller</a>
       <a href="${inquiryUrl}" class="card-btn" onclick="event.stopPropagation()">Contact Seller</a>
       ${buyButton}`;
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
