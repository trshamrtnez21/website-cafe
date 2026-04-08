/* =============================================
   CAFE VISTA — ADMIN DASHBOARD SCRIPTS (dashboard.js)
   Now reads data from PHP backend API
   ============================================= */

const CART_KEY        = 'cv_cart_v2';
const USER_KEY        = 'cv_session';
const ACCOUNTS_KEY    = 'cv_accounts';
const ORDERS_KEY      = 'cv_order_history';
const CUSTOM_MENU_KEY = 'cv_custom_menu';

// ---- BUILT-IN MENU (mirrors menu.html) ----
const builtInMenu = {
  coffee: [
    { name:'Espresso',        price:120, img:'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400', badge:'CLASSIC' },
    { name:'Americano',       price:140, img:'https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=400' },
    { name:'Cappuccino',      price:160, img:'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400', badge:'BESTSELLER' },
    { name:'Café Latte',      price:165, img:'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400' },
    { name:'Dark Mocha',      price:185, img:'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400', badge:'BESTSELLER' },
    { name:'Caramel Macchiato',price:190,img:'https://images.unsplash.com/photo-1485808191679-5f86510bd9d4?w=400' },
    { name:'Matcha Latte',    price:170, img:'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400' },
    { name:'Iced Coffee',     price:150, img:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },
  ],
  pastries: [
    { name:'Croissant',       price:120, img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' },
    { name:'Lava Cake',       price:220, img:'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400', badge:'BESTSELLER' },
    { name:'Blueberry Muffin',price:130, img:'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400' },
    { name:'Cinnamon Roll',   price:155, img:'https://images.unsplash.com/photo-1609183779806-59c8c5ca2c0d?w=400' },
    { name:'Tiramisu',        price:240, img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400' },
    { name:'Cream Bagel',     price:180, img:'https://images.unsplash.com/photo-1579372786545-d24232daf58c?w=400' },
    { name:'Fruit Tart',      price:190, img:'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400' },
  ]
};

// ---- GLOBAL STATE ----
let backendOrders = [];
let backendStats = {};

// ---- HELPERS ----
function getOrders()    { return backendOrders; }
function getCurrentUser(){ try { return JSON.parse(sessionStorage.getItem(USER_KEY)); } catch { return null; } }

function fmt(n){ return '₱' + Number(n).toFixed(2); }
function fmtDate(iso){
  try { return new Date(iso).toLocaleString('en-PH',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}); }
  catch { return iso || '—'; }
}

function toast(msg, color='var(--gold)'){
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = 'toast';
  t.style.borderLeftColor = color;
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(()=>t.remove(), 3200);
}

// ---- NAV ----
function goTo(page, btn){
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+page).classList.add('active');
  document.getElementById('topbar-title').textContent = page.toUpperCase();
  renderPage(page);
}

function renderPage(page){
  if(page==='dashboard') renderDashboard();
  else if(page==='analytics') renderAnalytics();
  else if(page==='orders') renderOrders();
  else if(page==='menu') renderMenuMgmt();
  else if(page==='users') renderUsers();
}

// ---- FETCH DATA FROM BACKEND ----
async function loadOrdersFromBackend() {
  try {
    const res = await fetch('../api/orders/get-all.php');
    const data = await res.json();
    if (data.success) {
      backendOrders = data.data;
    }
  } catch (err) {
    console.error('Error loading orders:', err);
  }
}

async function loadStatsFromBackend() {
  try {
    const res = await fetch('../api/admin/stats.php');
    const data = await res.json();
    if (data.success) {
      backendStats = data.data;
    }
  } catch (err) {
    console.error('Error loading stats:', err);
  }
}

// ---- DASHBOARD ----
async function renderDashboard(){
  await loadOrdersFromBackend();
  await loadStatsFromBackend();
  
  const orders = backendOrders;
  const stats = backendStats;

  document.getElementById('stat-orders').textContent  = stats.total_orders || 0;
  document.getElementById('stat-revenue').textContent = fmt(stats.total_revenue || 0);
  document.getElementById('stat-users').textContent   = stats.total_users || 0;
  document.getElementById('stat-avg').textContent     = fmt(stats.avg_order_value || 0);

  document.getElementById('stat-orders-meta').textContent  = (stats.total_orders || 0) + ' total transactions';
  document.getElementById('stat-revenue-meta').textContent = 'From ' + (stats.total_orders || 0) + ' orders';
  document.getElementById('stat-users-meta').textContent   = (stats.total_users || 0) + ' registered accounts';
  document.getElementById('stat-avg-meta').textContent     = 'Per order average';

  renderBarChart(orders);
  renderDonut(orders);
  renderRecentOrders(orders);
  renderTopSellers(orders, stats.top_sellers || []);

  const now = new Date();
  document.getElementById('dash-date').textContent = now.toLocaleDateString('en-PH',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
}

function renderBarChart(orders){
  const days = [];
  for(let i=6;i>=0;i--){
    const d = new Date(); d.setDate(d.getDate()-i);
    const key = d.toDateString();
    const label = d.toLocaleDateString('en-PH',{weekday:'short'}).toUpperCase();
    const dayOrders = orders.filter(o=>new Date(o.created_at).toDateString()===key);
    const rev = dayOrders.reduce((s,o)=>s+(o.total_amount||0),0);
    days.push({label,rev});
  }
  const max = Math.max(...days.map(d=>d.rev),1);
  const totalRev = days.reduce((s,d)=>s+d.rev,0);
  document.getElementById('chart-total-label').textContent = fmt(totalRev) + ' this week';

  document.getElementById('bar-chart').innerHTML = days.map(d=>`
    <div class="bar-wrap">
      <div class="bar-val">${d.rev>0?fmt(d.rev):''}</div>
      <div class="bar" style="height:${(d.rev/max)*90}%" title="${d.label}: ${fmt(d.rev)}"></div>
      <div class="bar-label">${d.label}</div>
    </div>
  `).join('');
}

function renderDonut(orders){
  const counts = {cash:0,gcash:0,card:0};
  orders.forEach(o=>{
    const p = (o.payment_method||'cash').toLowerCase();
    if(counts[p]!==undefined) counts[p]++;
    else counts.cash++;
  });
  const total = orders.length || 1;
  const circ = 251.2;

  const cashPct  = counts.cash/total;
  const gcashPct = counts.gcash/total;
  const cardPct  = counts.card/total;

  const cashLen  = circ * cashPct;
  const gcashLen = circ * gcashPct;
  const cardLen  = circ * cardPct;

  const dCash  = document.getElementById('donut-cash');
  const dGcash = document.getElementById('donut-gcash');
  const dCard  = document.getElementById('donut-card');

  dCash.style.strokeDasharray  = `${cashLen} ${circ}`;
  dCash.style.strokeDashoffset = 0;
  dCash.setAttribute('transform','rotate(-90 55 55)');

  dGcash.style.strokeDasharray  = `${gcashLen} ${circ}`;
  dGcash.style.strokeDashoffset = -cashLen;
  dGcash.setAttribute('transform','rotate(-90 55 55)');

  dCard.style.strokeDasharray  = `${cardLen} ${circ}`;
  dCard.style.strokeDashoffset = -(cashLen + gcashLen);
  dCard.setAttribute('transform','rotate(-90 55 55)');

  document.getElementById('donut-total').textContent = orders.length;
  document.getElementById('leg-cash').textContent  = Math.round(cashPct*100)+'%';
  document.getElementById('leg-gcash').textContent = Math.round(gcashPct*100)+'%';
  document.getElementById('leg-card').textContent  = Math.round(cardPct*100)+'%';
}

function renderRecentOrders(orders){
  const tbody = document.getElementById('recent-orders-body');
  const recent = [...orders].reverse().slice(0,6);
  if(!recent.length){
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:30px;color:var(--muted);">No orders yet</td></tr>`;
    return;
  }
  tbody.innerHTML = recent.map((o,i)=>{
    const payBadge = o.payment_method==='gcash'?'badge-blue':o.payment_method==='card'?'badge-green':'badge-gold';
    return `<tr>
      <td style="color:var(--muted);font-size:0.72rem;">#${orders.length-i}</td>
      <td>${o.customer_name||'Guest'}</td>
      <td style="color:var(--muted);">${(o.items||[]).length} item(s)</td>
      <td style="color:var(--gold);font-family:'Oswald',sans-serif;">${fmt(o.total_amount||0)}</td>
      <td><span class="badge ${payBadge}">${(o.payment_method||'CASH').toUpperCase()}</span></td>
    </tr>`;
  }).join('');
}

function renderTopSellers(orders, topSellersData){
  const el = document.getElementById('top-sellers');
  
  if(!topSellersData || topSellersData.length === 0){ 
    el.innerHTML = `<p style="text-align:center;padding:30px;color:var(--muted);">No data yet</p>`; 
    return; 
  }

  const allItems = [...builtInMenu.coffee,...builtInMenu.pastries];
  el.innerHTML = topSellersData.map(({item_name, total}, i)=>{
    const item = allItems.find(x=>x.name===item_name);
    const img = item?.img || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80';
    return `<div class="top-item">
      <span class="top-item-rank">${i+1}</span>
      <img class="top-item-img" src="${img}" alt="${item_name}" onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80'">
      <div><div class="top-item-name">${item_name}</div><div class="top-item-meta">${total} sold</div></div>
      <div class="top-item-price">${total}×</div>
    </div>`;
  }).join('');
}

// ---- ANALYTICS ----
async function renderAnalytics(){
  await loadOrdersFromBackend();
  const orders = backendOrders;
  
  let totalItems=0, highest=0, dayCounts={}, itemCounts={};
  orders.forEach(o=>{
    (o.items||[]).forEach(item=>{ totalItems+=(item.quantity||1); itemCounts[item.item_name]=(itemCounts[item.item_name]||0)+(item.quantity||1); });
    if(o.total_amount>highest) highest=o.total_amount;
    const day = new Date(o.created_at).toLocaleDateString('en-PH',{weekday:'long'});
    dayCounts[day]=(dayCounts[day]||0)+1;
  });
  const busiestDay = Object.entries(dayCounts).sort((a,b)=>b[1]-a[1])[0]?.[0]||'—';
  const topItem    = Object.entries(itemCounts).sort((a,b)=>b[1]-a[1])[0]?.[0]||'—';

  document.getElementById('an-items').textContent   = totalItems;
  document.getElementById('an-highest').textContent = fmt(highest);
  document.getElementById('an-busiest').textContent = busiestDay;
  document.getElementById('an-popular').textContent = topItem.length>12?topItem.slice(0,12)+'…':topItem;

  // Analytics bar — last 14 days
  const days14 = [];
  for(let i=13;i>=0;i--){
    const d = new Date(); d.setDate(d.getDate()-i);
    const key = d.toDateString();
    const label = d.toLocaleDateString('en-PH',{month:'short',day:'numeric'});
    const rev = orders.filter(o=>new Date(o.created_at).toDateString()===key).reduce((s,o)=>s+(o.total_amount||0),0);
    days14.push({label,rev});
  }
  const maxR = Math.max(...days14.map(d=>d.rev),1);
  document.getElementById('analytics-bar').innerHTML = days14.map(d=>`
    <div class="bar-wrap">
      <div class="bar" style="height:${(d.rev/maxR)*90}%" title="${d.label}: ${fmt(d.rev)}"></div>
      <div class="bar-label" style="font-size:0.55rem;">${d.label}</div>
    </div>`).join('');

  // Top 5 analytics
  const top5 = Object.entries(itemCounts).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const allItems = [...builtInMenu.coffee,...builtInMenu.pastries];
  document.getElementById('analytics-top').innerHTML = top5.map(([name,qty],i)=>{
    const item = allItems.find(x=>x.name===name);
    const img = item?.img||'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80';
    return `<div class="top-item">
      <span class="top-item-rank">${i+1}</span>
      <img class="top-item-img" src="${img}" alt="${name}" onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80'">
      <div><div class="top-item-name">${name}</div><div class="top-item-meta">${qty} sold</div></div>
    </div>`;
  }).join('') || '<p style="color:var(--muted);padding:20px 0;">No data yet</p>';

  // Full order history table
  const tbody = document.getElementById('analytics-orders-body');
  if(!orders.length){ tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--muted);">No orders yet</td></tr>`; return; }
  tbody.innerHTML = [...orders].reverse().map((o,i)=>{
    const payBadge = o.payment_method==='gcash'?'badge-blue':o.payment_method==='card'?'badge-green':'badge-gold';
    return `<tr>
      <td style="color:var(--muted);font-size:0.72rem;">#${orders.length-i}</td>
      <td style="font-size:0.75rem;color:var(--muted);">${fmtDate(o.created_at)}</td>
      <td>${o.customer_name||'Guest'}</td>
      <td style="color:var(--muted);">${(o.items||[]).map(x=>`${x.item_name}×${x.quantity||1}`).join(', ')}</td>
      <td style="color:var(--gold);font-family:'Oswald',sans-serif;">${fmt(o.total_amount||0)}</td>
      <td><span class="badge ${payBadge}">${(o.payment_method||'CASH').toUpperCase()}</span></td>
    </tr>`;
  }).join('');
}

// ---- ORDERS PAGE ----
let ordersFilter = 'all';
function filterOrders(f, btn){
  ordersFilter = f;
  document.querySelectorAll('#page-orders .filter-chip').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderOrdersTable();
}

async function renderOrders(){ 
  await loadOrdersFromBackend();
  renderOrdersTable();
}

function renderOrdersTable(){
  const orders = backendOrders;
  const filtered = ordersFilter==='all' ? orders : orders.filter(o=>(o.payment_method||'cash').toLowerCase()===ordersFilter);
  const tbody = document.getElementById('orders-table-body');
  const empty = document.getElementById('orders-empty');

  document.getElementById('orders-badge').textContent = orders.length || '';

  if(!filtered.length){
    tbody.innerHTML='';
    empty.style.display='block';
    return;
  }
  empty.style.display='none';

  tbody.innerHTML = [...filtered].reverse().map((o,i)=>{
    const idx = orders.length - orders.indexOf(o);
    const payBadge = o.payment_method==='gcash'?'badge-blue':o.payment_method==='card'?'badge-green':'badge-gold';
    const itemSummary = (o.items||[]).map(x=>`${x.item_name}(×${x.quantity})`).join(', ');
    return `<tr>
      <td style="color:var(--muted);font-size:0.72rem;">#${idx}</td>
      <td style="font-size:0.75rem;color:var(--muted);">${fmtDate(o.created_at)}</td>
      <td>${o.customer_name||'Guest'}</td>
      <td style="font-size:0.75rem;color:var(--muted);max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${itemSummary}">${itemSummary}</td>
      <td><span class="badge ${payBadge}">${(o.payment_method||'CASH').toUpperCase()}</span></td>
      <td style="color:var(--gold);font-family:'Oswald',sans-serif;">${fmt(o.total_amount||0)}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="viewOrderDetail(${orders.indexOf(o)})">VIEW</button>
      </td>
    </tr>`;
  }).join('');
}

function viewOrderDetail(idx){
  const orders = backendOrders;
  const o = orders[idx];
  if(!o) return;
  const payBadge = o.payment_method==='gcash'?'badge-blue':o.payment_method==='card'?'badge-green':'badge-gold';
  document.getElementById('order-detail-content').innerHTML = `
    <div style="display:flex;gap:20px;margin-bottom:16px;flex-wrap:wrap;">
      <div><div style="font-size:0.65rem;letter-spacing:2px;color:var(--muted);">CUSTOMER</div><div style="color:var(--cream);font-weight:600;">${o.customer_name||'Guest'}</div></div>
      <div><div style="font-size:0.65rem;letter-spacing:2px;color:var(--muted);">DATE</div><div style="color:var(--cream);">${fmtDate(o.created_at)}</div></div>
      <div><div style="font-size:0.65rem;letter-spacing:2px;color:var(--muted);">PAYMENT</div><span class="badge ${payBadge}">${(o.payment_method||'CASH').toUpperCase()}</span></div>
    </div>
    <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;">
      <div style="padding:10px 16px;background:var(--bg-card2);font-size:0.65rem;letter-spacing:2px;color:var(--muted);display:flex;justify-content:space-between;"><span>ITEM</span><span>QTY × PRICE</span></div>
      ${(o.items||[]).map(item=>`
        <div style="padding:10px 16px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:0.85rem;color:var(--cream);">${item.item_name}</div>
            ${item.details?`<div style="font-size:0.72rem;color:var(--muted);">${item.details}</div>`:''}
          </div>
          <div style="text-align:right;">
            <div style="font-family:'Oswald',sans-serif;color:var(--gold);">${fmt(item.item_price*(item.quantity||1))}</div>
            <div style="font-size:0.72rem;color:var(--muted);">×${item.quantity||1} @ ${fmt(item.item_price)}</div>
          </div>
        </div>`).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;padding:14px 16px 0;font-family:'Oswald',sans-serif;font-size:1.1rem;color:var(--cream);">
      <span>TOTAL</span><span style="color:var(--gold);">${fmt(o.total_amount||0)}</span>
    </div>
  `;
  openModal('order-detail-modal');
}

// ---- MENU MANAGEMENT ----
let menuMgmtFilter = 'all';
function filterMenuMgmt(f, btn){
  menuMgmtFilter = f;
  document.querySelectorAll('#page-menu .filter-chip').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderMenuMgmt();
}

function renderMenuMgmt(){
  const allItems = [
    ...builtInMenu.coffee.map(i=>({...i,cat:'coffee',builtin:true})),
    ...builtInMenu.pastries.map(i=>({...i,cat:'pastries',builtin:true}))
  ];
  const filtered = menuMgmtFilter==='all' ? allItems : allItems.filter(i=>i.cat===menuMgmtFilter);

  document.getElementById('menu-mgmt-grid').innerHTML = filtered.map((item,i)=>`
    <div class="menu-mgmt-card" id="mcard-${i}">
      <img class="menu-mgmt-img" src="${item.img||'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'}" alt="${item.name}"
           onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'">
      <div class="menu-mgmt-body">
        <div style="display:flex;gap:6px;margin-bottom:6px;">
          <span class="badge ${item.cat==='coffee'?'badge-gold':'badge-green'}">${item.cat==='coffee'?'☕ COFFEE':'🍰 PASTRY'}</span>
          <span class="badge badge-blue">BUILT-IN</span>
        </div>
        <div class="menu-mgmt-name">${item.name}</div>
        <div class="menu-mgmt-price">₱${item.price}</div>
        <div class="menu-mgmt-actions">
          <span style="font-size:0.65rem;color:var(--muted);">Default menu</span>
        </div>
      </div>
    </div>`).join('');
}

function openAddItemModal(){ openModal('add-item-modal'); }

function saveNewItem(){
  const name  = document.getElementById('new-name').value.trim();
  const desc  = document.getElementById('new-desc').value.trim();
  const price = parseFloat(document.getElementById('new-price').value)||0;
  const cat   = document.getElementById('new-cat').value;
  const img   = document.getElementById('new-img').value.trim();

  if(!name||!price){ toast('⚠️ Name and price are required.', 'var(--red)'); return; }

  const itemData = {
    name,
    description: desc,
    price,
    category: cat,
    image_url: img
  };

  fetch('../api/menu/add.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(itemData)
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      closeModal('add-item-modal');
      renderMenuMgmt();
      toast(`✓ "${name}" added to menu!`);
      
      document.getElementById('new-name').value='';
      document.getElementById('new-desc').value='';
      document.getElementById('new-price').value='';
      document.getElementById('new-img').value='';
    } else {
      toast('❌ ' + (data.error || 'Failed to add item'), 'var(--red)');
    }
  })
  .catch(err => {
    console.error('Error:', err);
    toast('❌ Network error', 'var(--red)');
  });
}

// ---- USERS ----
async function renderUsers(){
  // For now, users are still in localStorage
  const accounts = [];
  try {
    const stored = localStorage.getItem('cv_accounts');
    if (stored) {
      accounts = JSON.parse(stored);
    }
  } catch (err) {
    console.error('Error loading accounts:', err);
  }

  await loadOrdersFromBackend();
  const orders = backendOrders;
  const tbody = document.getElementById('users-table-body');
  const empty = document.getElementById('users-empty');

  if(!accounts.length){ tbody.innerHTML=''; empty.style.display='block'; return; }
  empty.style.display='none';

  tbody.innerHTML = accounts.map(a=>{
    const userOrders = orders.filter(o=>o.customer_name===a.name||o.customer_name===a.username);
    const spent = userOrders.reduce((s,o)=>s+(o.total_amount||0),0);
    const initials = (a.name||'U').split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
    return `<tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="user-avatar">${initials}</div>
          <div>
            <div style="font-weight:600;font-size:0.85rem;">${a.name}</div>
          </div>
        </div>
      </td>
      <td style="color:var(--muted);">${a.username}</td>
      <td style="color:var(--muted);font-size:0.78rem;">${a.email}</td>
      <td>${userOrders.length}</td>
      <td style="color:var(--gold);font-family:'Oswald',sans-serif;">${fmt(spent)}</td>
      <td>
        <button class="btn btn-danger btn-sm" onclick="deleteUser('${a.username}')">DELETE</button>
      </td>
    </tr>`;
  }).join('');
}

function deleteUser(username){
  if(!confirm(`Delete user "${username}"? This cannot be undone.`)) return;
  const accounts = JSON.parse(localStorage.getItem('cv_accounts') || '[]').filter(a=>a.username!==username);
  localStorage.setItem('cv_accounts', JSON.stringify(accounts));
  renderUsers();
  toast(`User "${username}" deleted.`, 'var(--red)');
}

// ---- MODAL ----
function openModal(id){ document.getElementById(id).classList.add('open'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); }
document.querySelectorAll('.modal-overlay').forEach(el=>{
  el.addEventListener('click', e=>{ if(e.target===el) el.classList.remove('open'); });
});

// ---- SEARCH ----
function globalSearch(q){
  if(!q) return;
  const orders = backendOrders;
  const found = orders.filter(o=>(o.customer_name||'').toLowerCase().includes(q.toLowerCase()));
  if(found.length){
    goTo('orders', document.querySelector('[onclick*="orders"]'));
    toast(`Found ${found.length} order(s) for "${q}"`);
  }
}

// ---- REFRESH ----
function refreshData(){
  renderPage(document.querySelector('.page.active')?.id?.replace('page-',''));
  toast('↺ Data refreshed!');
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded',async ()=>{
  const user = getCurrentUser();
  if(user){
    document.getElementById('admin-name').textContent = user.name || user.username;
    document.getElementById('admin-av').textContent = (user.name||'A')[0].toUpperCase();
  }

  await loadOrdersFromBackend();
  document.getElementById('orders-badge').textContent = backendOrders.length || '';

  if(window.innerWidth <= 900){
    document.getElementById('mob-toggle').style.display = 'block';
  }

  renderDashboard();

  // Live refresh every 30s
  setInterval(()=>{
    const currentPage = document.querySelector('.page.active')?.id?.replace('page-','');
    if(currentPage) renderPage(currentPage);
  }, 30000);
});