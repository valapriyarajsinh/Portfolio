// Global JS (navbar, theme, scroll reveals)
const app = {
  init() {
    this.renderNavbar();
    this.renderFooter();
    this.initScrollReveal();
    
    // Re-check reveals on scroll
    window.addEventListener('scroll', () => this.initScrollReveal());
  },

  async renderNavbar() {
    const nav = document.getElementById('navbar');
    if (!nav) return;

    const navItems = await api.getNavigation();
    const settings = await api.getSettings();
    const siteTitle = settings ? settings.site_title.split('—')[0].trim() : 'Portfolio';

    let linksHtml = '';
    if (navItems) {
      const currentPath = window.location.pathname;
      linksHtml = navItems.map(item => {
        // Simple active check
        const isActive = (item.url === '/' && currentPath === '/') || 
                         (item.url !== '/' && currentPath.startsWith(item.url));
        return `<a href="${item.url}" class="nav-link ${isActive ? 'active' : ''}">${item.label}</a>`;
      }).join('');
    }

    nav.innerHTML = `
      <div class="container">
        <a href="/" class="nav-brand gradient-text">${siteTitle}</a>
        <button class="nav-toggle" id="nav-toggle"><i class="fa-solid fa-bars"></i></button>
        <div class="nav-links" id="nav-links">
          ${linksHtml}
        </div>
      </div>
    `;

    // Mobile menu toggle
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('active');
        toggle.innerHTML = links.classList.contains('active') ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
      });
    }
  },

  async renderFooter() {
    const footer = document.getElementById('footer');
    if (!footer) return;

    const socialLinks = await api.getSocialLinks();
    const settings = await api.getSettings();

    let socialHtml = '';
    if (socialLinks) {
      socialHtml = socialLinks.map(link => 
        `<a href="${link.url}" target="_blank" class="btn-icon" aria-label="${link.platform}"><i class="${link.icon}"></i></a>`
      ).join('');
    }

    footer.innerHTML = `
      <div class="container">
        <div class="footer-social">${socialHtml}</div>
        <p class="footer-text">${settings ? settings.footer_text : '© 2026. All rights reserved.'}</p>
      </div>
    `;
  },

  initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const elementVisible = 100; // threshold

    reveals.forEach(reveal => {
      const elementTop = reveal.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('active');
      }
    });
  },

  showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-circle-exclamation';
    
    toast.innerHTML = `
      <i class="fa-solid ${icon}" style="color: ${type === 'success' ? '#10b981' : '#ef4444'}"></i>
      <div>${message}</div>
    `;
    
    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after 3s
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());
