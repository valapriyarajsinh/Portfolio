// Global JS — Navbar, Footer, Scroll Reveals, Particles, Cursor Glow
const app = {
  init() {
    this.renderNavbar();
    this.renderFooter();
    this.initScrollReveal();
    this.initParticles();
    this.initCursorGlow();
    this.initNavbarScroll();
    this.initCountUp();
    
    window.addEventListener('scroll', () => {
      this.initScrollReveal();
      this.initCountUp();
    });
  },

  // ===== NAVBAR =====
  async renderNavbar() {
    const nav = document.getElementById('navbar');
    if (!nav) return;

    const navItems = await api.getNavigation();
    const profile = await api.getProfile();
    const firstName = profile ? profile.full_name.split(' ')[0] : 'Portfolio';

    let linksHtml = '';
    if (navItems) {
      const currentPath = window.location.pathname;
      linksHtml = navItems.map(item => {
        const isActive = (item.url === '/' && currentPath === '/') || 
                         (item.url !== '/' && currentPath.startsWith(item.url));
        return `<a href="${item.url}" class="nav-link ${isActive ? 'active' : ''}">${item.label}</a>`;
      }).join('');
    }

    const resumeUrl = profile ? profile.resume_url : '#';

    nav.innerHTML = `
      <div class="container">
        <a href="/" class="nav-brand gradient-text">${firstName}</a>
        
        <div class="nav-center" id="nav-links">
          ${linksHtml}
        </div>
        
        <div class="nav-right">
          <a href="${resumeUrl}" download class="btn btn-resume" title="Download Resume">
            <i class="fa-solid fa-download"></i> <span>Resume</span>
          </a>
          <button class="nav-toggle" id="nav-toggle"><i class="fa-solid fa-bars"></i></button>
        </div>
      </div>
    `;

    // Mobile menu toggle
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('active');
        toggle.innerHTML = links.classList.contains('active') 
          ? '<i class="fa-solid fa-xmark"></i>' 
          : '<i class="fa-solid fa-bars"></i>';
      });
    }
  },

  // ===== NAVBAR SCROLL EFFECT =====
  initNavbarScroll() {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
  },

  // ===== FOOTER =====
  async renderFooter() {
    const footer = document.getElementById('footer');
    if (!footer) return;

    const socialLinks = await api.getSocialLinks();
    const settings = await api.getSettings();
    const profile = await api.getProfile();
    const firstName = profile ? profile.full_name.split(' ')[0] : 'Portfolio';

    let socialHtml = '';
    if (socialLinks) {
      socialHtml = socialLinks.map(link => {
        let href = link.url;
        if (href.startsWith('mailto:')) {
          href = `https://mail.google.com/mail/?view=cm&fs=1&to=${href.replace('mailto:', '')}`;
        }
        return `<a href="${href}" target="_blank" class="btn-icon" aria-label="${link.platform}"><i class="${link.icon}"></i></a>`;
      }).join('');
    }

    footer.innerHTML = `
      <div class="container">
        <div class="footer-content">
          <a href="/" class="footer-brand gradient-text">${firstName}</a>
          <div class="footer-divider"></div>
          <div class="footer-social">${socialHtml}</div>
          <p class="footer-text">${settings ? settings.footer_text : '© 2026. All rights reserved.'}</p>
        </div>
      </div>
    `;
  },

  // ===== SCROLL REVEAL =====
  initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;

    reveals.forEach(reveal => {
      const elementTop = reveal.getBoundingClientRect().top;
      const elementVisible = 80;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('active');
      }
    });
  },

  // ===== COUNT UP ANIMATION =====
  initCountUp() {
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
      if (counter.dataset.counted) return;
      
      const rect = counter.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.bottom < 0) return;
      
      counter.dataset.counted = 'true';
      const target = parseInt(counter.dataset.count);
      const duration = 2000;
      const startTime = performance.now();
      
      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = Math.round(eased * target);
        counter.textContent = current + (target === 7 ? '.70' : '+');
        
        if (progress < 1) {
          requestAnimationFrame(update);
        }
      }
      
      requestAnimationFrame(update);
    });
  },

  // ===== PARTICLES =====
  initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: 0, y: 0 };
    
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.4 + 0.1;
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }
      
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124, 58, 237, ${this.opacity})`;
        ctx.fill();
      }
    }
    
    // Create particles
    for (let i = 0; i < 60; i++) {
      particles.push(new Particle());
    }
    
    function connectParticles() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 120) {
            const opacity = (120 - distance) / 120 * 0.08;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(124, 58, 237, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }
    
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      
      connectParticles();
      requestAnimationFrame(animate);
    }
    
    animate();
  },

  // ===== CURSOR GLOW =====
  initCursorGlow() {
    const glow = document.getElementById('cursor-glow');
    if (!glow) return;
    
    // Only on desktop
    if (window.innerWidth < 768) {
      glow.style.display = 'none';
      return;
    }
    
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    
    function animateGlow() {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      glow.style.left = glowX + 'px';
      glow.style.top = glowY + 'px';
      requestAnimationFrame(animateGlow);
    }
    
    animateGlow();
  },

  // ===== TOAST =====
  showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-circle-exclamation';
    
    toast.innerHTML = `
      <i class="fa-solid ${icon}" style="color: ${type === 'success' ? 'var(--accent-emerald)' : '#ef4444'}"></i>
      <div>${message}</div>
    `;
    
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());
