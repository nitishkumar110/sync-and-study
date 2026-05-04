// ===== Study Buddy App - Navigation & Interactions =====

document.addEventListener('DOMContentLoaded', () => {
  // ===== LOGIN =====
  const loginScreen = document.getElementById('login-screen');
  const loginForm = document.getElementById('login-form');
  const appContainer = document.getElementById('app-container');

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('login-name').value.trim();
    if (name) {
      const greeting = document.querySelector('.greeting');
      if (greeting) greeting.textContent = `Welcome back, ${name}! 👋`;
      const profileName = document.querySelector('.profile-name');
      if (profileName) profileName.textContent = name;
    }
    loginScreen.classList.add('hiding');
    setTimeout(() => {
      loginScreen.style.display = 'none';
      appContainer.style.display = '';
    }, 500);
  });

  // ===== NAVIGATION =====
  const navItems = document.querySelectorAll('.nav-item');
  const pages = document.querySelectorAll('.page');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetPage = item.dataset.page;
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      pages.forEach(p => p.classList.remove('active'));
      const page = document.getElementById(`page-${targetPage}`);
      if (page) {
        page.classList.add('active');
        page.scrollTop = 0;
      }
    });
  });

  // ===== MATCH CARD ACTIONS =====
  const skipBtn = document.getElementById('skip-match-1');
  const connectBtn = document.getElementById('connect-match-1');
  const matchCard = document.getElementById('match-card-1');

  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      matchCard.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
      matchCard.style.transform = 'translateX(-120%) rotate(-10deg)';
      matchCard.style.opacity = '0';
      setTimeout(() => {
        matchCard.style.transition = 'none';
        matchCard.style.transform = 'translateX(120%) rotate(10deg)';
        matchCard.style.opacity = '0';
        setTimeout(() => {
          matchCard.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
          matchCard.style.transform = 'translateX(0) rotate(0)';
          matchCard.style.opacity = '1';
        }, 50);
      }, 400);
    });
  }

  if (connectBtn) {
    connectBtn.addEventListener('click', () => {
      matchCard.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
      matchCard.style.transform = 'translateX(120%) rotate(10deg)';
      matchCard.style.opacity = '0';
      setTimeout(() => {
        matchCard.style.transition = 'none';
        matchCard.style.transform = 'translateX(-120%) rotate(-10deg)';
        matchCard.style.opacity = '0';
        setTimeout(() => {
          matchCard.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
          matchCard.style.transform = 'translateX(0) rotate(0)';
          matchCard.style.opacity = '1';
        }, 50);
      }, 400);
    });
  }

  // ===== JOIN BUTTON =====
  document.querySelectorAll('.join-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = '✓ Joined';
      btn.style.color = '#34d399';
      btn.style.pointerEvents = 'none';
    });
  });

  // ===== NOTIFICATION BELL =====
  const notifBtn = document.getElementById('notif-btn');
  if (notifBtn) {
    notifBtn.addEventListener('click', () => {
      notifBtn.style.animation = 'shake 0.5s ease';
      const badge = notifBtn.querySelector('.notif-badge');
      if (badge) badge.style.display = 'none';
      setTimeout(() => { notifBtn.style.animation = ''; }, 500);
    });
  }

  // Add shake animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: rotate(0); }
      20% { transform: rotate(15deg); }
      40% { transform: rotate(-15deg); }
      60% { transform: rotate(10deg); }
      80% { transform: rotate(-10deg); }
    }
  `;
  document.head.appendChild(style);

  // ===== SETTINGS GEAR =====
  const settingsBtn = document.getElementById('settings-btn');
  if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
      settingsBtn.style.transition = 'transform 0.6s ease';
      settingsBtn.style.transform = 'rotate(180deg)';
      setTimeout(() => { settingsBtn.style.transform = 'rotate(0)'; }, 600);
    });
  }

  // ===== FRIEND REQUESTS =====
  document.querySelectorAll('.req-accept').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.friend-card');
      card.style.transition = 'all 0.4s ease';
      card.style.transform = 'translateX(100%)';
      card.style.opacity = '0';
      setTimeout(() => { card.style.display = 'none'; }, 400);
    });
  });

  document.querySelectorAll('.req-decline').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.friend-card');
      card.style.transition = 'all 0.4s ease';
      card.style.transform = 'translateX(-100%)';
      card.style.opacity = '0';
      setTimeout(() => { card.style.display = 'none'; }, 400);
    });
  });

  // ===== MESSAGE BUTTONS =====
  document.querySelectorAll('.msg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.style.color = '#34d399';
      btn.innerHTML = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
      setTimeout(() => {
        btn.style.color = '';
        btn.innerHTML = '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
      }, 1500);
    });
  });

  // ===== FRIENDS SEARCH =====
  const friendsSearch = document.getElementById('friends-search-input');
  if (friendsSearch) {
    friendsSearch.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      document.querySelectorAll('.friends-list .friend-card').forEach(card => {
        const name = card.querySelector('.friend-name').textContent.toLowerCase();
        card.style.display = name.includes(query) ? '' : 'none';
      });
    });
  }

  // ===== STAT COUNTER ANIMATION =====
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const numbers = entry.target.querySelectorAll('.stat-number, .profile-stat-number');
        numbers.forEach(el => {
          const target = parseInt(el.textContent);
          let current = 0;
          const step = Math.ceil(target / 20);
          const interval = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(interval); }
            el.textContent = current;
          }, 30);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.stats-grid, .profile-stats-grid').forEach(el => observer.observe(el));
});
