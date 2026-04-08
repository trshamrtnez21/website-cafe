/* =============================================
   CAFE VISTA — LOGIN PAGE SCRIPTS (login.js)
   ============================================= */

// ---- TAB SWITCHING ----
function switchTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.getElementById('form-' + tab).classList.add('active');
  clearMessages();
}

function clearMessages() {
  document.querySelectorAll('.auth-msg').forEach(m => { m.className = 'auth-msg'; m.textContent = ''; });
  document.querySelectorAll('.form-error').forEach(e => e.classList.remove('visible'));
}

function showMsg(id, type, text) {
  const el = document.getElementById(id);
  el.className = 'auth-msg ' + type + ' visible';
  el.textContent = text;
}

function showErr(id, show = true) {
  const el = document.getElementById(id);
  if (show) el.classList.add('visible'); else el.classList.remove('visible');
}

// ---- LOGIN ----
function doLogin() {
  clearMessages();
  const user = document.getElementById('login-user').value.trim();
  const pass = document.getElementById('login-pass').value;
  let valid = true;

  if (!user) { showErr('login-user-err'); valid = false; }
  if (!pass) { showErr('login-pass-err'); valid = false; }
  if (!valid) return;

  // Check credentials from localStorage
  const accounts = JSON.parse(localStorage.getItem('cv_accounts') || '[]');
  const found = accounts.find(a => (a.username === user || a.email === user) && a.password === pass);

  if (found) {
    setCurrentUser({ name: found.name, username: found.username });
    showMsg('login-msg', 'success', `Welcome back, ${found.name}! Redirecting...`);
    setTimeout(() => window.location.href = 'index.html', 1200);
  } else if (accounts.length === 0) {
    // No accounts yet — demo mode: allow any login
    setCurrentUser({ name: user, username: user });
    showMsg('login-msg', 'success', `Logged in as ${user} (demo mode). Redirecting...`);
    setTimeout(() => window.location.href = 'index.html', 1200);
  } else {
    showMsg('login-msg', 'error', 'Invalid username or password. Please try again.');
  }
}

// ---- REGISTER ----
function doRegister() {
  clearMessages();
  const name  = document.getElementById('reg-name').value.trim();
  const user  = document.getElementById('reg-user').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pass  = document.getElementById('reg-pass').value;
  const pass2 = document.getElementById('reg-pass2').value;
  let valid = true;

  if (!name)  { showErr('reg-name-err'); valid = false; }
  if (user.length < 3) { showErr('reg-user-err'); valid = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr('reg-email-err'); valid = false; }
  if (pass.length < 6) { showErr('reg-pass-err'); valid = false; }
  if (pass !== pass2)  { showErr('reg-pass2-err'); valid = false; }
  if (!valid) return;

  const accounts = JSON.parse(localStorage.getItem('cv_accounts') || '[]');
  if (accounts.find(a => a.username === user)) {
    showMsg('reg-msg', 'error', 'Username already taken. Please choose another.');
    return;
  }
  if (accounts.find(a => a.email === email)) {
    showMsg('reg-msg', 'error', 'Email already registered. Please login instead.');
    return;
  }

  accounts.push({ name, username: user, email, password: pass });
  localStorage.setItem('cv_accounts', JSON.stringify(accounts));

  showMsg('reg-msg', 'success', 'Account created! Switching to login...');
  setTimeout(() => {
    switchTab('login');
    document.getElementById('login-user').value = user;
  }, 1200);
}

// ---- ENTER KEY SUPPORT ----
document.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const activeForm = document.querySelector('.auth-form.active').id;
    if (activeForm === 'form-login') doLogin();
    else doRegister();
  }
});

// ---- REDIRECT IF ALREADY LOGGED IN ----
if (getCurrentUser()) window.location.href = 'index.html';