(() => {
  if (document.querySelector('.account-modal')) return;
  const stored = JSON.parse(localStorage.getItem('ewingAccount') || 'null');
  const nav = document.getElementById('navLinks');
  const modal = document.createElement('div');
  modal.className = 'account-modal'; modal.hidden = true;
  modal.innerHTML = `<div class="account-card" role="dialog" aria-modal="true" aria-labelledby="accountDialogTitle">
    <button class="account-close" aria-label="Close account dialog">×</button>
    <span class="eyebrow">Your Ewing profile</span><h2 id="accountDialogTitle">Travel with more context.</h2>
    <p class="muted">Create a demo account to save routes, follow flights and keep preferences in one place.</p>
    <div class="account-switch"><button class="active" data-account-mode="signup">Create account</button><button data-account-mode="signin">Sign in</button></div>
    <form class="account-form">
      <label class="account-name-field">Full name<input id="accountName" autocomplete="name" placeholder="Your name"></label>
      <label>Email address<input id="accountEmail" type="email" autocomplete="email" required placeholder="you@example.com"></label>
      <label>Password<input id="accountPassword" type="password" autocomplete="new-password" minlength="6" required placeholder="At least 6 characters"></label>
      <label class="account-confirm-field">Confirm password<input id="accountPasswordConfirm" type="password" autocomplete="new-password" minlength="6" placeholder="Repeat your password"></label>
      <button class="button" type="submit">Create account</button><div class="account-message" role="status"></div>
    </form>
  </div>`;
  document.body.appendChild(modal);
  const accountLink = document.createElement('a'); accountLink.className = 'account-nav'; accountLink.href = 'account.html';
  accountLink.innerHTML = `<span class="account-avatar">${stored ? stored.name.charAt(0).toUpperCase() : '+'}</span>${stored ? 'My account' : 'Create account'}`;
  if (nav) nav.insertBefore(accountLink, nav.querySelector('.button') || null);
  const form = modal.querySelector('form'); const message = modal.querySelector('.account-message'); let mode = 'signup';
  const open = nextMode => {
    mode = nextMode; modal.hidden = false;
    modal.querySelectorAll('[data-account-mode]').forEach(button => button.classList.toggle('active', button.dataset.accountMode === mode));
    modal.querySelector('#accountDialogTitle').textContent = mode === 'signup' ? 'Travel with more context.' : 'Welcome back.';
    modal.querySelector('.account-name-field').hidden = mode !== 'signup'; modal.querySelector('.account-confirm-field').hidden = mode !== 'signup';
    modal.querySelector('#accountPassword').autocomplete = mode === 'signup' ? 'new-password' : 'current-password';
    form.querySelector('button[type="submit"]').textContent = mode === 'signup' ? 'Create account' : 'Sign in'; message.textContent = '';
    (mode === 'signup' ? modal.querySelector('#accountName') : modal.querySelector('#accountEmail')).focus();
  };
  accountLink.addEventListener('click', event => { if (!stored) { event.preventDefault(); open('signup'); } });
  modal.querySelector('.account-close').onclick = () => { modal.hidden = true; };
  modal.addEventListener('click', event => { if (event.target === modal) modal.hidden = true; });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) modal.hidden = true; });
  modal.querySelectorAll('[data-account-mode]').forEach(button => button.onclick = () => open(button.dataset.accountMode));
  form.onsubmit = event => {
    event.preventDefault(); const email = modal.querySelector('#accountEmail').value.trim().toLowerCase(); const password = modal.querySelector('#accountPassword').value;
    if (mode === 'signin') {
      const account = JSON.parse(localStorage.getItem('ewingAccount') || 'null');
      if (!account || account.email !== email || account.demoPassword !== password) { message.textContent = 'That demo email or password does not match.'; return; }
      message.textContent = 'Signed in. Opening your travel cockpit.';
    } else {
      const name = modal.querySelector('#accountName').value.trim(); const confirmation = modal.querySelector('#accountPasswordConfirm').value;
      if (!name) { message.textContent = 'Add your name to create the account.'; return; }
      if (password.length < 6) { message.textContent = 'Use at least 6 characters for the demo password.'; return; }
      if (password !== confirmation) { message.textContent = 'The passwords do not match.'; return; }
      localStorage.setItem('ewingAccount', JSON.stringify({ name, email, demoPassword: password, createdAt: new Date().toISOString(), savedFlights: ['EW 222', 'EW 111'] }));
      message.textContent = 'Account created in demo mode. Your flight watch is ready.';
    }
    setTimeout(() => { window.location.href = 'account.html'; }, 650);
  };
})();
