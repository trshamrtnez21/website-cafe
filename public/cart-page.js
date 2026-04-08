/* =============================================
   CAFE VISTA — CART PAGE SCRIPTS (cart-page.js)
   ============================================= */

let selectedPayment = 'cash';

function selectPayment(method) {
  selectedPayment = method;
  document.querySelectorAll('.pay-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('pay-' + method).classList.add('active');
  document.getElementById('gcash-info').style.display = method === 'gcash' ? 'block' : 'none';
}

// ---- RENDER FULL CART ----
function renderCartPage() {
  loadCart();
  const cart = getCart();
  const list = document.getElementById('cart-items-list');
  const count = getCartCount();
  const total = getCartTotal();

  document.getElementById('item-count').textContent = count + ' item' + (count !== 1 ? 's' : '');
  document.getElementById('sum-count').textContent = count;
  document.getElementById('sum-subtotal').textContent = '₱' + total.toFixed(2);
  document.getElementById('sum-total').textContent = '₱' + total.toFixed(2);

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="cart-empty-state">
        <div class="icon">☕</div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <a href="menu.html" class="btn btn-primary">BROWSE MENU →</a>
      </div>`;
    return;
  }

  list.innerHTML = cart.map(item => `
    <div class="cart-row">
      <img class="cr-img" src="${item.img || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80'}" alt="${item.name}"
           onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80'">
      <div class="cr-info">
        <div class="cr-name">${item.name}</div>
        ${item.details ? `<div class="cr-details">${item.details}</div>` : ''}
        <div class="cr-unit-price">₱${item.price.toFixed(2)} each</div>
      </div>
      <div class="cr-qty">
        <button class="cr-qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span class="cr-qty-num">${item.qty || 1}</span>
        <button class="cr-qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
      <div class="cr-subtotal">₱${(item.price * (item.qty || 1)).toFixed(2)}</div>
      <button class="cr-remove" onclick="removeItem(${item.id})" title="Remove">✕</button>
    </div>
  `).join('');
}

function changeQty(id, delta) {
  updateQty(id, delta);
  renderCartPage();
}

function removeItem(id) {
  removeFromCart(id);
  renderCartPage();
}

function confirmClear() {
  if (getCart().length === 0) return;
  if (confirm('Remove all items from cart?')) {
    clearCart();
    renderCartPage();
  }
}

// ---- PLACE ORDER ----
function placeOrder() {
  loadCart();
  const cart = getCart();
  if (cart.length === 0) { showToast('⚠️ Your cart is empty!'); return; }

  const nameInput = document.getElementById('cust-name');
  const name = nameInput.value.trim() || (getCurrentUser()?.name) || 'Guest';

  const now = new Date();
  document.getElementById('r-date').textContent = now.toLocaleDateString('en-PH', { year:'numeric', month:'long', day:'numeric' });
  document.getElementById('r-time').textContent = now.toLocaleTimeString('en-PH');
  document.getElementById('r-name').textContent = name;
  document.getElementById('r-payment').textContent = selectedPayment.charAt(0).toUpperCase() + selectedPayment.slice(1);

  const itemsDiv = document.getElementById('r-items');
  let total = 0;
  itemsDiv.innerHTML = cart.map(item => {
    const sub = item.price * (item.qty || 1);
    total += sub;
    return `<div class="receipt-item">
      <span>${item.name}${item.details ? ' <small style="color:#999">('+item.details+')</small>' : ''}</span>
      <span>x${item.qty || 1}</span>
      <span>₱${sub.toFixed(2)}</span>
    </div>`;
  }).join('');

  document.getElementById('r-count').textContent = getCartCount();
  document.getElementById('r-total').textContent = '₱' + total.toFixed(2);

  // Save to order history
  const history = JSON.parse(localStorage.getItem('cv_order_history') || '[]');
  history.push({ date: now.toISOString(), name, total, items: cart, payment: selectedPayment });
  localStorage.setItem('cv_order_history', JSON.stringify(history));

  document.getElementById('receipt-modal').style.display = 'flex';
}

function closeReceipt() {
  document.getElementById('receipt-modal').style.display = 'none';
  clearCart();
  renderCartPage();
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  const user = getCurrentUser();
  if (user) document.getElementById('cust-name').value = user.name;
  renderCartPage();
});