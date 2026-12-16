'use strict';

(function () {
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('devpm_docs_theme', t);
    const btn = document.getElementById('siteThemeBtn');
    if (btn && window.vhmtIcon) {
      btn.innerHTML = window.vhmtIcon(t === 'dark' ? 'sun' : 'moon', 16);
      btn.title = t === 'dark' ? 'Chuyển giao diện Sáng' : 'Chuyển giao diện Tối';
    }
  }

  function renderNav() {
    const host = document.getElementById('siteNav');
    if (!host) return;
    const root = host.dataset.root || '.';
    const page = host.dataset.page || 'hub';
    const ic = window.vhmtIcon || (() => '');

    const links = [
      { id: 'landing', label: 'Giới thiệu', href: `${root}/landing/index.html` },
      { id: 'hub', label: 'Bản đồ hệ thống', href: `${root}/index.html` },
      { id: 'method', label: 'Theo phương pháp', href: `${root}/docs/phuong-phap.html` },
      { id: 'role', label: 'Theo vai trò', href: `${root}/docs/vai-tro.html` },
      { id: 'fast', label: 'Luồng nhanh', href: `${root}/docs/luong-toi-gian.html` }
    ];

    host.innerHTML = `
      <header class="site-nav">
        <div class="site-nav-inner">
          <a href="${root}/index.html" class="site-brand">
            <span class="site-brand-logo">${ic('layers', 16)}</span>
            <span>Dự án PM<span class="site-brand-sub">vn.vhmt.devpm · VHMT Mywork</span></span>
          </a>
          <nav class="site-links" aria-label="Điều hướng chính">
            ${links.map((l) => `<a class="site-link ${l.id === page ? 'active' : ''}" href="${l.href}">${l.label}</a>`).join('')}
          </nav>
          <div class="site-actions">
            <button id="siteThemeBtn" class="btn btn-icon" type="button" aria-label="Đổi giao diện Sáng Tối"></button>
            <a class="btn btn-pri" href="${root}/guide/index.html">${ic('play', 14)} Mô phỏng trực tiếp</a>
          </div>
        </div>
      </header>
    `;

    const saved = localStorage.getItem('devpm_docs_theme') || 'light';
    applyTheme(saved);
    document.getElementById('siteThemeBtn').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      window.dispatchEvent(new CustomEvent('devpm-theme-change', { detail: next }));
    });
  }

  function renderFooter() {
    const host = document.getElementById('siteFooter');
    if (!host) return;
    const root = host.dataset.root || '.';
    host.innerHTML = `
      <footer class="site-footer">
        <div class="site-footer-inner">
          <div><strong>VHMT Technology</strong> · Plugin Quản lý dự án phần mềm (<code>vn.vhmt.devpm</code> v1.0.0)</div>
          <div style="display:flex;gap:16px;flex-wrap:wrap;">
            <a href="${root}/landing/index.html">Giới thiệu</a>
            <a href="${root}/index.html">Bản đồ hệ thống</a>
            <a href="${root}/docs/phuong-phap.html">Theo phương pháp</a>
            <a href="${root}/docs/vai-tro.html">Theo vai trò</a>
            <a href="${root}/docs/luong-toi-gian.html">Luồng nhanh</a>
            <a href="${root}/guide/index.html">Mô phỏng trực tiếp</a>
          </div>
        </div>
      </footer>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderNav();
    renderFooter();
  });
})();
