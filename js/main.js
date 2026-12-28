// iFLocus Website - Main JavaScript

// ===== NAVBAR =====
// Must run after DOMContentLoaded so components.js has already injected the header
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('navHamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      navMenu.classList.toggle('open');
      hamburger.classList.toggle('active');
    });
  }

  // Dropdown toggle
  document.querySelectorAll('.has-dropdown > a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const dropdownItem = this.parentElement;

      if (window.innerWidth <= 768) {
        e.preventDefault();
        dropdownItem.classList.toggle('open');
        return;
      }

      e.preventDefault();
      document.querySelectorAll('.has-dropdown.open').forEach(function (item) {
        if (item !== dropdownItem) item.classList.remove('open');
      });
      dropdownItem.classList.toggle('open');
    });
  });

  document.querySelectorAll('.dropdown-menu a').forEach(function (link) {
    link.addEventListener('click', function () {
      const navItem = this.closest('.has-dropdown');
      if (navItem) {
        navItem.classList.remove('open');
      }
    });
  });

  // Active page highlight
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(function (a) {
    if (a.getAttribute('href') === currentPath) {
      const currentItem = a.closest('li');
      const dropdownItem = a.closest('.has-dropdown');

      currentItem.classList.add('active');
      if (dropdownItem) {
        dropdownItem.classList.add('active');
      }
    }
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (navMenu && hamburger &&
        !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
      navMenu.classList.remove('open');
      document.querySelectorAll('.has-dropdown.open').forEach(function (item) {
        item.classList.remove('open');
      });
    }
  });
});

// ===== HERO SLIDER =====
(function () {
  const slider = document.querySelector('.hero-slider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.slide');
  const dotsContainer = slider.querySelector('.slider-controls');
  let current = 0;
  let timer;

  function goTo(n) {
    slides[current].classList.remove('active');
    if (dotsContainer) {
      dotsContainer.querySelectorAll('.slider-dot')[current].classList.remove('active');
    }
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dotsContainer) {
      dotsContainer.querySelectorAll('.slider-dot')[current].classList.add('active');
    }
  }

  function autoPlay() {
    timer = setInterval(function () { goTo(current + 1); }, 5000);
  }

  function resetTimer() {
    clearInterval(timer);
    autoPlay();
  }

  // Build dots
  if (dotsContainer && slides.length > 1) {
    slides.forEach(function (_, i) {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', function () { goTo(i); resetTimer(); });
      dotsContainer.appendChild(dot);
    });
  }

  // Arrow buttons
  const prev = slider.querySelector('.slider-arrow.prev');
  const next = slider.querySelector('.slider-arrow.next');
  if (prev) prev.addEventListener('click', function () { goTo(current - 1); resetTimer(); });
  if (next) next.addEventListener('click', function () { goTo(current + 1); resetTimer(); });

  if (slides.length > 0) {
    slides[0].classList.add('active');
    if (slides.length > 1) autoPlay();
  }
})();

// ===== BACK TO TOP =====
(function () {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    btn.classList.toggle('show', window.scrollY > 400);
  });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ===== SCROLL ANIMATIONS =====
(function () {
  if (!window.IntersectionObserver) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.card, .feature-item, .pricing-card, .news-card, .stat-item').forEach(function (el) {
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    observer.observe(el);
  });
})();

// ===== CONTACT FORM =====
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const cb = document.getElementById('privacyAgree');
    if (cb && !cb.checked) return;

    const btn = form.querySelector('button[type="submit"]');
    if (btn.disabled) return; // 送出中或剛送出成功：重複點擊不再送出，也不重複記錄 GA 事件
    const original = btn.textContent;
    const payload = {};
    new FormData(form).forEach(function (value, key) { payload[key] = value; });

    btn.disabled = true;

    fetch('https://formsubmit.co/ajax/sales@iflocus.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        if (!res.ok) throw new Error('submit failed');
        return res.json();
      })
      .then(function (json) {
        if (!json || String(json.success) !== 'true') throw new Error('submit failed');
        // GA4 表單送出事件：只在伺服器確認成功後送，只帶表單名稱與頁面路徑，不帶任何填寫內容
        try {
          if (typeof window.gtag === 'function') {
            window.gtag('event', 'generate_lead', {
              form_name: 'contact_us',
              page_path: window.location.pathname
            });
          }
        } catch (err) { /* GA 失敗不影響送出流程 */ }
        btn.textContent = '已送出，感謝您的來信！';
        btn.style.background = '#28a745';
        setTimeout(function () {
          btn.textContent = original;
          btn.disabled = false;
          btn.style.background = '';
          form.reset();
        }, 4000);
      })
      .catch(function () {
        btn.textContent = '送出失敗，請直接來信 sales@iflocus.com';
        btn.style.background = '#dc3545';
        btn.disabled = false;
        setTimeout(function () {
          btn.textContent = original;
          btn.style.background = '';
        }, 4000);
      });
  });
})();

// ===== CASE MOCKUP TABS (iOS / Android / Diamond) =====
// Click a tab label to swap which platform's mockup is visible.
// AdLocus heritage: each case has 1-3 platform variants of the push
// notification, each paired with an "after-tap" landing page that
// shows through when the notification screenshot fades out.
(function () {
  document.querySelectorAll('.case-mockup-tabbed').forEach(function (group) {
    const tabs = group.querySelectorAll('.mockup-tab');
    const panels = group.querySelectorAll('.mockup-panel');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const target = tab.getAttribute('data-tab');
        tabs.forEach(function (t) { t.classList.toggle('active', t === tab); });
        panels.forEach(function (p) {
          p.classList.toggle('active', p.getAttribute('data-tab') === target);
        });
      });
    });
  });
})();

// ===== STICKY HEADER SHADOW =====
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  window.addEventListener('scroll', function () {
    header.style.boxShadow = window.scrollY > 10
      ? '0 4px 20px rgba(0,0,0,0.12)'
      : '0 2px 12px rgba(0,0,0,0.08)';
  });
})();
