// Kirby Apple Glass Theme — Light/Dark Toggle & Staggered Spring Animations
(function () {
  const STORAGE_KEY = 'kirby_theme_mode';

  function applyTheme(mode) {
    document.documentElement.setAttribute('data-theme', mode);
    localStorage.setItem(STORAGE_KEY, mode);
    const btn = document.getElementById('kirby-theme-toggle');
    if (btn) btn.textContent = mode === 'dark' ? '☀ Light' : '◐ Dark';
  }

  function injectToggle() {
    if (document.getElementById('kirby-theme-toggle')) return;

    // v15: place next to notifications/user menu on the far right of .navbar (never in breadcrumbs)
    const v15UserMenu = document.querySelector('.navbar .dropdown-navbar-user');
    // v16: place in the left sidebar footer (.body-sidebar-bottom)
    const v16SidebarBottom = document.querySelector('.body-sidebar-bottom');
    const target = v15UserMenu ? v15UserMenu.parentElement : v16SidebarBottom;
    if (!target) return;

    const btn = document.createElement('button');
    btn.id = 'kirby-theme-toggle';
    btn.type = 'button';
    btn.className = 'kirby-theme-toggle';
    btn.title = 'Switch Apple Light / Dark Glass';
    btn.onclick = () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    };

    if (v15UserMenu) {
      const li = document.createElement('li');
      li.className = 'nav-item d-flex align-items-center';
      li.appendChild(btn);
      target.insertBefore(li, v15UserMenu);
    } else {
      target.prepend(btn);
    }
    applyTheme(localStorage.getItem(STORAGE_KEY) || 'light');
  }

  function staggerElements(selector, animClass, stepMs, maxItems) {
    const els = document.querySelectorAll(selector);
    let idx = 0;
    els.forEach(el => {
      if (idx >= maxItems) return;
      el.classList.remove(animClass);
      el.style.animationDelay = `${idx * stepMs}ms`;
      void el.offsetWidth;
      el.classList.add(animClass);
      idx += 1;
    });
  }

  function animateActivePage() {
    const page = document.querySelector('.page-container:not([style*="display: none"]) .page-content') || document.querySelector('.page-content');
    if (page) {
      page.classList.remove('kirby-enter');
      void page.offsetWidth;
      page.classList.add('kirby-enter');
    }
    staggerElements('.form-page .tab-pane.active .form-section.card-section, .form-page .form-body > .form-section.card-section, .widget:not(.spacer)', 'kirby-card-anim', 35, 10);
    staggerElements('.list-row-container', 'kirby-row-anim', 18, 15);
  }

  // Apply saved theme immediately
  applyTheme(localStorage.getItem(STORAGE_KEY) || 'light');

  function bindRouter() {
    if (window.frappe && frappe.router && typeof frappe.router.on === 'function' && !window.__kirbyRouterBound) {
      window.__kirbyRouterBound = true;
      frappe.router.on('change', () => {
        setTimeout(() => {
          injectToggle();
          animateActivePage();
        }, 40);
      });
    }
  }

  $(document).on('page-change form-refresh', () => {
    bindRouter();
    injectToggle();
    requestAnimationFrame(animateActivePage);
  });

  // Animate tab switches cleanly
  $(document).on('shown.bs.tab click', '.form-tabs-list .nav-link', () => {
    setTimeout(() => {
      staggerElements('.tab-pane.active .form-section.card-section', 'kirby-card-anim', 35, 10);
    }, 20);
  });

  $(document).ready(() => {
    bindRouter();
    injectToggle();
    setTimeout(animateActivePage, 80);
  });
})();
