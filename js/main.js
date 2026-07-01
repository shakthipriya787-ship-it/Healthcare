// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
const backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  if (scrollY > 50) {
    if (!navbar.classList.contains('dashboard-navbar')) navbar.classList.add('scrolled');
  } else {
    if (!navbar.classList.contains('dashboard-navbar')) navbar.classList.remove('scrolled');
  }

  if (backToTop) {
    if (scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }
});

// ===== MOBILE HAMBURGER =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });
}

// Close menu on link click & ensure external navigation
if (navLinks) {
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
  observer.observe(el);
});

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll('.stat-item h3');
  const speed = 200;

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    if (isNaN(target)) return;

    const increment = target / speed;
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.ceil(current) + '+';
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + '+';
      }
    };

    updateCounter();
  });
}

// Trigger counters when stats section is visible
const statsSection = document.querySelector('.stats-grid');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statsObserver.observe(statsSection);
}

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach(faq => {
      faq.classList.remove('active');
    });

    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    if (this.hasAttribute('data-page')) return;

    const href = this.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    document.getElementById('contactNameError').textContent = '';
    document.getElementById('contactNameError').style.display = 'none';
    document.getElementById('contactEmailError').textContent = '';
    document.getElementById('contactEmailError').style.display = 'none';

    if (!/^[A-Za-z\s]+$/.test(name)) {
      document.getElementById('contactNameError').textContent = 'Name must contain only alphabets.';
      document.getElementById('contactNameError').style.display = 'block';
      return;
    }

    if (!email.endsWith('@gmail.com')) {
      document.getElementById('contactEmailError').textContent = 'Email must end with @gmail.com.';
      document.getElementById('contactEmailError').style.display = 'block';
      return;
    }

    window.location.href = '404.html';
  });
}

// ===== SIDEBAR TOGGLE =====
const sidebar = document.getElementById('dashSidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebarClose = document.getElementById('sidebarClose');
const dashOverlay = document.getElementById('dashOverlay');

function openSidebar() {
  if (sidebar) sidebar.classList.add('open');
  if (dashOverlay) dashOverlay.classList.add('show');
  document.body.classList.add('dash-menu-open');
}

function closeSidebar() {
  if (sidebar) sidebar.classList.remove('open');
  if (dashOverlay) dashOverlay.classList.remove('show');
  document.body.classList.remove('dash-menu-open');
}

if (sidebarToggle) {
  sidebarToggle.addEventListener('click', openSidebar);
}

if (sidebarClose) {
  sidebarClose.addEventListener('click', closeSidebar);
}

if (dashOverlay) {
  dashOverlay.addEventListener('click', closeSidebar);
}

// Close sidebar on link click (mobile)
if (sidebar) {
  sidebar.querySelectorAll('.dash-sidebar-nav a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) closeSidebar();
    });
  });
}

// ===== ACTIVE NAV LINK =====
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const linkPage = link.getAttribute('href');
  if (linkPage === currentPage) {
    link.classList.add('active');
  }
});

// ===== TECH PROGRESS BARS =====
const techCards = document.querySelectorAll('.tech-card');
if (techCards.length) {
  const techObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.tech-progress-fill');
        if (fill) {
          fill.style.width = fill.getAttribute('data-width') || '0%';
        }
        techObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  techCards.forEach(card => {
    techObserver.observe(card);
  });
}

// ===== DASHBOARD PAGE SWITCHING =====
function switchDashboardPage(pageId) {
  document.querySelectorAll('.dash-page').forEach(page => {
    page.classList.remove('active');
  });
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.dash-sidebar-nav a[data-page]').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-page') === pageId);
  });

  const showWelcome = pageId === 'dashboard';
  ['dashWelcomeSection', 'dashStatsSection'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = showWelcome ? '' : 'none';
  });

  const section = document.querySelector('.dash-section');
  if (section) {
    const top = section.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

document.querySelectorAll('.dash-sidebar-nav a[data-page]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    switchDashboardPage(this.getAttribute('data-page'));
    if (window.innerWidth <= 768) closeSidebar();
  });
});

document.querySelectorAll('.dash-link[data-page]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    switchDashboardPage(this.getAttribute('data-page'));
  });
});

(function initDashboardPage() {
  const hash = window.location.hash.replace('#page-', '');
  if (hash && document.getElementById('page-' + hash)) {
    switchDashboardPage(hash);
  }
})();

console.log('Robotics in Healthcare - Website Loaded');


// ===== FINAL DEFENSIVE DASHBOARD LOGOUT =====
// Works for both user/admin dashboard pages and also keeps login.html as a fallback link.
document.querySelectorAll('#logoutBtn').forEach(function(logoutLink) {
  logoutLink.addEventListener('click', function(e) {
    e.preventDefault();
    try {
      localStorage.removeItem('robohealth_session');
      localStorage.removeItem('loginName');
    } catch (err) {}
    window.location.href = 'login.html';
  });
});
