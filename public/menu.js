/* =============================================
   CAFE VISTA — MENU PAGE SCRIPTS (menu.js)
   ============================================= */

// =============================================
// MENU DATA
// =============================================
const menuData = {
  coffee: [
    { name: 'Artisan Brew',      img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500', desc: 'Our signature house blend with notes of dark chocolate and caramel.', sizes: [{label:'Medium', price:150},{label:'Large', price:170}], sugar: true, badge: 'SIGNATURE' },
    { name: 'Caramel Macchiato', img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500', desc: 'Layers of vanilla syrup, milk, and espresso drizzled with caramel.', sizes: [{label:'Medium', price:180},{label:'Large', price:200}], sugar: true },
    { name: 'Vanilla Chai Latte',img: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=500', desc: 'Spiced chai concentrate blended with steamed milk and vanilla.', sizes: [{label:'Medium', price:175},{label:'Large', price:195}], sugar: true },
    { name: 'Cappuccino',        img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500', desc: 'Velvety steamed milk foam over a rich double espresso shot.', sizes: [{label:'Medium', price:160},{label:'Large', price:180}], sugar: true, badge: 'BESTSELLER' },
    { name: 'Iced Americano',    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500', desc: 'Bold espresso pulled over ice with a splash of cold water.', sizes: [{label:'Medium', price:130},{label:'Large', price:150}], sugar: false },
    { name: 'Dark Mocha',        img: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500', desc: 'Intense cocoa meets bold espresso — a classic indulgence.', sizes: [{label:'Medium', price:185},{label:'Large', price:200}], sugar: true, badge: 'BESTSELLER' },
    { name: 'Matcha Latte',      img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=500', desc: 'Ceremonial-grade matcha whisked into creamy steamed milk.', sizes: [{label:'Medium', price:170},{label:'Large', price:190}], sugar: true },
    { name: 'Espresso Shot',     img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500', desc: 'Pure and bold — a classic concentrated coffee experience.', sizes: [{label:'Single', price:120},{label:'Double', price:140}], sugar: false },
    { name: 'Cold Brew',         img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500', desc: 'Slow-steeped for 18 hours, resulting in a smooth, low-acid brew.', sizes: [{label:'Medium', price:145},{label:'Large', price:165}], sugar: true },
    { name: 'Affogato',          img: 'https://images.unsplash.com/photo-1599398054066-846f28917f38?w=500', desc: 'Rich gelato submerged in a hot shot of espresso — pure heaven.', sizes: [{label:'Standard', price:160},{label:'Large Scoop', price:180}], sugar: true },
    { name: 'Hazelnut Latte',    img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500', desc: 'Espresso with hazelnut syrup and velvety steamed milk.', sizes: [{label:'Medium', price:175},{label:'Large', price:195}], sugar: true },
    { name: 'Flat White',        img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500', desc: 'Ristretto shots with a fine layer of microfoam milk.', sizes: [{label:'Medium', price:155},{label:'Large', price:175}], sugar: true },
  ],
  pastries: [
    { name: 'Lava Cake',            img: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500', desc: 'Warm chocolate centre with a perfectly crisp outer shell.', price: 220 },
    { name: 'Butter Croissant',     img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500', desc: 'Flaky, buttery layers baked fresh every morning.', price: 150 },
    { name: 'Blueberry Muffin',     img: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=500', desc: 'Bursting with fresh blueberries and topped with streusel.', price: 160 },
    { name: 'Club Sandwich',        img: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=500', desc: 'Triple-layered with ham, turkey, crispy bacon and veggies.', price: 250 },
    { name: 'Chocolate Brownie',    img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500', desc: 'Fudgy, rich, and decadent — the ultimate chocolate fix.', price: 150 },
    { name: 'Cinnamon Roll',        img: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=500', desc: 'Soft dough rolled with cinnamon sugar and cream cheese glaze.', price: 160 },
    { name: 'Macarons (3pcs)',      img: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500', desc: 'Three delicate French macarons in assorted seasonal flavors.', price: 200 },
    { name: 'Strawberry Cheesecake',img: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=500', desc: 'Creamy New York-style topped with fresh strawberry compote.', price: 230 },
    { name: 'Tiramisu',             img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500', desc: 'Classic Italian dessert with mascarpone and espresso-soaked ladyfingers.', price: 240 },
    { name: 'Cream Bagel',          img: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?w=500', desc: 'Toasted bagel generously spread with whipped cream cheese.', price: 180 },
    { name: 'Fruit Tart',           img: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=500', desc: 'Buttery pastry shell with custard and fresh seasonal fruits.', price: 190 },
  ]
};

// =============================================
// RENDER CARDS
// =============================================
let currentModal = null;

function getPriceDisplay(item) {
  if (item.sizes) return 'from ₱' + item.sizes[0].price;
  return '₱' + item.price;
}

function buildCoffeeCard(item) {
  const sizeId = 'size-' + item.name.replace(/\s+/g,'').toLowerCase();
  const sugarId = 'sugar-' + item.name.replace(/\s+/g,'').toLowerCase();
  const sugarOptions = item.sugar
    ? `<select class="card-select" id="${sugarId}" onclick="event.stopPropagation()">
        <option value="100%">Sugar 100%</option>
        <option value="75%">Sugar 75%</option>
        <option value="50%">Sugar 50%</option>
        <option value="0%">No Sugar</option>
       </select>`
    : `<select class="card-select" id="${sugarId}" onclick="event.stopPropagation()"><option value="0%">No Sugar</option></select>`;

  return `
    <div class="menu-card" data-name="${item.name.toLowerCase()}" onclick="openProductModal('coffee','${item.name}')">
      <div class="menu-card-img-wrap">
        <img class="menu-card-img" src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'">
        ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
      </div>
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="card-selects" onclick="event.stopPropagation()">
          <select class="card-select" id="${sizeId}" onchange="updateCardPrice(this,'${item.name}')">
            ${item.sizes.map(s => `<option value="${s.label}" data-price="${s.price}">${s.label} (₱${s.price})</option>`).join('')}
          </select>
          ${sugarOptions}
        </div>
        <div class="menu-card-footer">
          <span class="menu-card-price" id="price-${item.name.replace(/\s+/g,'-')}">${getPriceDisplay(item)}</span>
          <button class="btn-add" onclick="event.stopPropagation(); addCoffeeToCart('${item.name}','${sizeId}','${sugarId}')">+ ADD</button>
        </div>
      </div>
    </div>`;
}

function buildPastryCard(item) {
  return `
    <div class="menu-card" data-name="${item.name.toLowerCase()}" onclick="openProductModal('pastries','${item.name}')">
      <div class="menu-card-img-wrap">
        <img class="menu-card-img" src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400'">
        ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
      </div>
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-card-price">₱${item.price.toFixed(2)}</span>
          <button class="btn-add" onclick="event.stopPropagation(); addPastryToCart('${item.name}',${item.price},'${item.img}')">+ ADD</button>
        </div>
      </div>
    </div>`;
}

function renderMenus() {
  document.getElementById('grid-coffee').innerHTML = menuData.coffee.map(buildCoffeeCard).join('');
  document.getElementById('grid-pastries').innerHTML = menuData.pastries.map(buildPastryCard).join('');
}

// =============================================
// PRICE UPDATE ON SIZE CHANGE
// =============================================
function updateCardPrice(selectEl, name) {
  const selected = selectEl.options[selectEl.selectedIndex];
  const price = selected.dataset.price;
  const priceEl = document.getElementById('price-' + name.replace(/\s+/g,'-'));
  if (priceEl && price) priceEl.textContent = '₱' + parseFloat(price).toFixed(2);
}

// =============================================
// ADD TO CART
// =============================================
function addCoffeeToCart(name, sizeId, sugarId) {
  const sizeEl = document.getElementById(sizeId);
  const sugarEl = document.getElementById(sugarId);
  const sizeOpt = sizeEl.options[sizeEl.selectedIndex];
  const price = parseInt(sizeOpt.dataset.price);
  const sizeLabel = sizeOpt.value;
  const sugar = sugarEl ? sugarEl.value : '100%';
  const item = menuData.coffee.find(i => i.name === name);
  addToCart({
    name,
    price,
    details: `${sizeLabel} · Sugar ${sugar}`,
    img: item ? item.img : ''
  });
}

function addPastryToCart(name, price, img) {
  addToCart({ name, price, details: '', img });
}

// =============================================
// FILTER & SEARCH
// =============================================
let activeCategory = 'all';

function filterCategory(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyFilter();
}

function handleSearch() { applyFilter(); }

function applyFilter() {
  const q = (document.getElementById('search-input').value || '').toLowerCase();
  const coffeeSection = document.getElementById('section-coffee');
  const pastriesSection = document.getElementById('section-pastries');
  const noResults = document.getElementById('no-results');

  let coffeVisible = 0, pastryVisible = 0;

  document.querySelectorAll('#grid-coffee .menu-card').forEach(card => {
    const name = card.dataset.name;
    const show = (activeCategory === 'all' || activeCategory === 'coffee') && (!q || name.includes(q));
    card.style.display = show ? '' : 'none';
    if (show) coffeVisible++;
  });

  document.querySelectorAll('#grid-pastries .menu-card').forEach(card => {
    const name = card.dataset.name;
    const show = (activeCategory === 'all' || activeCategory === 'pastries') && (!q || name.includes(q));
    card.style.display = show ? '' : 'none';
    if (show) pastryVisible++;
  });

  coffeeSection.style.display = (activeCategory === 'pastries') ? 'none' : '';
  pastriesSection.style.display = (activeCategory === 'coffee') ? 'none' : '';
  noResults.style.display = (coffeVisible + pastryVisible === 0) ? 'block' : 'none';
}

// =============================================
// PRODUCT DETAIL MODAL
// =============================================
function openProductModal(category, name) {
  const items = menuData[category];
  const item = items.find(i => i.name === name);
  if (!item) return;
  currentModal = { category, item };

  document.getElementById('pm-img').src = item.img;
  document.getElementById('pm-img').alt = item.name;
  document.getElementById('pm-tag').textContent = category === 'coffee' ? '☕ COFFEE SERIES' : '🍰 PASTRIES & TREATS';
  document.getElementById('pm-name').textContent = item.name;
  document.getElementById('pm-desc').textContent = item.desc;

  const optDiv = document.getElementById('pm-options');
  if (item.sizes) {
    const sizeOpts = item.sizes.map(s => `<option value="${s.label}" data-price="${s.price}">${s.label} — ₱${s.price}</option>`).join('');
    const sugarOpts = item.sugar
      ? `<option value="100%">Sugar 100%</option><option value="75%">Sugar 75%</option><option value="50%">Sugar 50%</option><option value="0%">No Sugar</option>`
      : `<option value="0%">No Sugar</option>`;
    optDiv.innerHTML = `
      <div class="form-group" style="margin:0">
        <label>SIZE</label>
        <select class="card-select" id="pm-size" style="width:100%" onchange="updateModalPrice()">
          ${sizeOpts}
        </select>
      </div>
      <div class="form-group" style="margin:0">
        <label>SUGAR LEVEL</label>
        <select class="card-select" id="pm-sugar" style="width:100%">${sugarOpts}</select>
      </div>`;
    document.getElementById('pm-price').textContent = 'from ₱' + item.sizes[0].price;
  } else {
    optDiv.innerHTML = '';
    document.getElementById('pm-price').textContent = '₱' + item.price.toFixed(2);
  }

  document.getElementById('product-modal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function updateModalPrice() {
  if (!currentModal || !currentModal.item.sizes) return;
  const sel = document.getElementById('pm-size');
  const opt = sel.options[sel.selectedIndex];
  document.getElementById('pm-price').textContent = '₱' + parseFloat(opt.dataset.price).toFixed(2);
}

function addFromModal() {
  if (!currentModal) return;
  const { category, item } = currentModal;
  if (category === 'coffee') {
    const sizeEl = document.getElementById('pm-size');
    const sugarEl = document.getElementById('pm-sugar');
    const opt = sizeEl.options[sizeEl.selectedIndex];
    addToCart({
      name: item.name,
      price: parseInt(opt.dataset.price),
      details: `${opt.value} · Sugar ${sugarEl ? sugarEl.value : '100%'}`,
      img: item.img
    });
  } else {
    addToCart({ name: item.name, price: item.price, details: '', img: item.img });
  }
  closeProductModal();
}

function closeProductModal() {
  document.getElementById('product-modal').style.display = 'none';
  document.body.style.overflow = '';
  currentModal = null;
}

function closeModal(e) {
  if (e.target.id === 'product-modal') closeProductModal();
}

// =============================================
// INIT
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  renderMenus();
});