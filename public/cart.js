/* =============================================
   CAFE VISTA — SHARED CART ENGINE (cart.js)
   Load this FIRST on every page, before any
   page-specific script (menu.js, login.js, etc.)
   ============================================= */

const CART_KEY = 'cv_cart_v2';
const USER_KEY = 'cv_session';

// ---- CART STATE ----
let _cart = [];

function loadCart() {
  try { _cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { _cart = []; }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(_cart));
  updateCartBadge();
  renderCartSidebar();
}

function getCart() {
  loadCart();
  return _cart;
}

// ---- CART OPERATIONS ----
function addToCart(item) {
  loadCart();
  const key = item.name + '|' + (item.details || '');
  const existing = _cart.find(i => (i.name + '|' + (i.details || '')) === key);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    _cart.push({ ...item, qty: 1, id: Date.now() + Math.random() });
  }
  saveCart();
  showToast('🛒 ' + item.name + ' added to cart!');
}

function removeFromCart(id) {
  loadCart();
  _cart = _cart.filter(i => i.id !== id);
  saveCart();
}

function updateQty(id, delta) {
  loadCart();
  const item = _cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, (item.qty || 1) + delta);
  saveCart();
}

function clearCart() {
  _cart = [];
  saveCart();
}

function getCartTotal() {
  loadCart();
  return _cart.reduce((s, i) => s + i.price * (i.qty || 1), 0);
}

function getCartCount() {
  loadCart();
  return _cart.reduce((s, i) => s + (i.qty || 1), 0);
}

// ---- CART BADGE ----
function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  const count = getCartCount();
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

// ---- CART SIDEBAR RENDER ----
function renderCartSidebar() {
  const body   = document.getElementById('cart-body');
  const totalEl = document.getElementById('cart-total');
  if (!body) return;

  loadCart();

  if (_cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">☕</div>
        <p>Your cart is empty.<br>Add something delicious!</p>
      </div>`;
  } else {
    body.innerHTML = _cart.map(item => `
      <div class="cart-item-row">
        <img class="cart-item-img"
             src="${item.img || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80'}"
             alt="${item.name}"
             onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80'">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          ${item.details ? `<div class="cart-item-details">${item.details}</div>` : ''}
          <div class="cart-item-price">₱${(item.price * (item.qty || 1)).toFixed(2)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
            <span class="qty-val">${item.qty || 1}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
      </div>
    `).join('');
  }

  if (totalEl) totalEl.textContent = '₱' + getCartTotal().toFixed(2);
}

// ---- CART SIDEBAR TOGGLE ----
function toggleCartSidebar() {
  const sidebar = document.getElementById('cart-sidebar');
  if (sidebar) sidebar.classList.toggle('open');
  renderCartSidebar();
}

// ---- TOAST NOTIFICATION ----
function showToast(msg, duration = 3000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove());
  }, duration);
}

// ---- AUTH HELPERS ----
function getCurrentUser() {
  try { return JSON.parse(sessionStorage.getItem(USER_KEY)); }
  catch { return null; }
}

function setCurrentUser(user) {
  sessionStorage.setItem(USER_KEY, JSON.stringify(user));
}

function logoutUser() {
  sessionStorage.removeItem(USER_KEY);
  window.location.href = 'login.html';
}

// ---- GLOBAL INIT (runs on every page load) ----
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  updateCartBadge();
  renderCartSidebar();

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  // Active nav link highlight
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });

  // Navbar auth state
  const user      = getCurrentUser();
  const navUser   = document.getElementById('nav-user');
  const navLogout = document.getElementById('nav-logout');
  const navLogin  = document.getElementById('nav-login');
  if (navUser)   navUser.textContent     = user ? 'Hi, ' + user.name : '';
  if (navLogout) navLogout.style.display = user ? 'inline-flex' : 'none';
  if (navLogin)  navLogin.style.display  = user ? 'none' : 'inline-flex';
});