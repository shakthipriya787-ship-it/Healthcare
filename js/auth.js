(function() {
  const AUTH_KEY = 'robohealth_users';
  const SESSION_KEY = 'robohealth_session';

  // ===== PASSWORD TOGGLE =====
  document.querySelectorAll('.toggle-password').forEach(function(icon) {
    icon.addEventListener('click', function() {
      const targetId = this.getAttribute('data-target');
      const input = document.getElementById(targetId);
      if (!input) return;
      const isPassword = input.getAttribute('type') === 'password';
      input.setAttribute('type', isPassword ? 'text' : 'password');
      this.classList.toggle('fa-eye', !isPassword);
      this.classList.toggle('fa-eye-slash', isPassword);
    });
  });

  function getUsers() {
    return JSON.parse(localStorage.getItem(AUTH_KEY) || '[]');
  }

  function saveUsers(users) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(users));
  }

  function getSession() {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  }

  function saveSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  function redirectToDashboard(user) {
    if (user.role === 'admin') {
      window.location.href = 'admin-dashboard.html';
    } else {
      window.location.href = 'user-dashboard.html';
    }
  }

  function showError(elementId, message) {
    const el = document.getElementById(elementId);
    if (el) {
      el.textContent = message;
      el.classList.add('show');
    }
  }

  function clearError(elementId) {
    const el = document.getElementById(elementId);
    if (el) {
      el.textContent = '';
      el.classList.remove('show');
    }
  }

  // ===== SIGNUP =====
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      clearError('signupError');

      const fullname = document.getElementById('fullname').value.trim();
      const email = document.getElementById('signupEmail').value.trim();
      const password = document.getElementById('signupPassword').value;
      const confirm = document.getElementById('confirmPassword').value;
      const role = document.getElementById('role').value;

      if (!fullname || !email || !password || !confirm || !role) {
        showError('signupError', 'Please fill in all fields.');
        return;
      }

      if (!/^[A-Za-z\s]+$/.test(fullname)) {
        document.getElementById('fullnameError').textContent = 'Full name must contain only alphabets.';
        document.getElementById('fullnameError').style.display = 'block';
        return;
      }

      if (!email.endsWith('@gmail.com')) {
        document.getElementById('emailError').textContent = 'Email must end with @gmail.com.';
        document.getElementById('emailError').style.display = 'block';
        return;
      }

      if (password.length < 6) {
        document.getElementById('passwordError').textContent = 'Password must be at least 6 characters.';
        document.getElementById('passwordError').style.display = 'block';
        return;
      }

      if (password !== confirm) {
        document.getElementById('confirmError').textContent = 'Passwords do not match.';
        document.getElementById('confirmError').style.display = 'block';
        return;
      }

      const users = getUsers();
      const newUser = {
        id: Date.now(),
        fullname,
        email,
        password,
        role,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      saveUsers(users);
      saveSession({ id: newUser.id, fullname: newUser.fullname, email: newUser.email, role: newUser.role });
      window.location.href = '404.html';
    });
  }

  // ===== LOGIN =====
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      clearError('loginError');

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const loginRole = document.getElementById('loginRole').value;

      if (!email || !password || !loginRole) {
        showError('loginError', 'Please fill in all fields.');
        return;
      }

      if (!email.endsWith('@gmail.com')) {
        document.getElementById('loginEmailError').textContent = 'Email must end with @gmail.com.';
        document.getElementById('loginEmailError').style.display = 'block';
        return;
      }

      saveSession({ id: Date.now(), fullname: 'User', email: email, role: loginRole });
      redirectToDashboard({ role: loginRole });
    });
  }

  // ===== DASHBOARD AUTH CHECK =====
  const isDashboard = window.location.pathname.includes('dashboard');
  if (isDashboard) {
    const session = getSession();
    if (!session) {
      window.location.href = 'login.html';
      return;
    }

    const userNameEl = document.getElementById('dashUserName');
    const userRoleEl = document.getElementById('dashUserRole');
    if (userNameEl) userNameEl.textContent = session.fullname;
    if (userRoleEl) userRoleEl.textContent = session.role === 'admin' ? 'Administrator' : 'Healthcare Professional';

    const currentPage = window.location.pathname.split('/').pop();
    if (session.role === 'admin' && currentPage === 'user-dashboard.html') {
      window.location.href = 'admin-dashboard.html';
    } else if (session.role === 'user' && currentPage === 'admin-dashboard.html') {
      window.location.href = 'user-dashboard.html';
    }
  }

  // ===== LOGOUT =====
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      clearSession();
      window.location.href = 'login.html';
    });
  }
})();
