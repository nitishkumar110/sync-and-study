// ===== Study Buddy App - Navigation & Interactions =====

document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');
  const pages = document.querySelectorAll('.page');

  // Navigation
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetPage = item.dataset.page;
      
      // Update nav active state
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      // Switch page
      pages.forEach(p => p.classList.remove('active'));
      const page = document.getElementById(`page-${targetPage}`);
      if (page) {
        page.classList.add('active');
        page.scrollTop = 0;
      }
    });
  });

  // Match card actions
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

  // Join button ripple effect
  document.querySelectorAll('.join-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      btn.textContent = '✓ Joined';
      btn.style.color = '#22C55E';
      btn.style.pointerEvents = 'none';
    });
  });

  // Notification bell animation on click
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

  // Settings gear animation
  const settingsBtn = document.getElementById('settings-btn');
  if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
      settingsBtn.style.transition = 'transform 0.6s ease';
      settingsBtn.style.transform = 'rotate(180deg)';
      setTimeout(() => { settingsBtn.style.transform = 'rotate(0)'; }, 600);
    });
  }

  // Stat cards counter animation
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
