document.addEventListener('DOMContentLoaded', async () => {
  const socialLinks = await api.getSocialLinks();
  const profile = await api.getProfile();
  
  const cardsContainer = document.getElementById('contact-info-cards');
  if (cardsContainer) {
    let cardsHtml = '';
    
    // Email card
    if (profile && profile.email) {
      cardsHtml += `
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}" target="_blank" class="card" style="display: flex; align-items: center; gap: var(--sp-3); cursor: pointer; padding: var(--sp-4);">
          <div style="width: 48px; height: 48px; border-radius: var(--br-md); background: rgba(124, 58, 237, 0.1); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <i class="fa-solid fa-envelope" style="color: var(--accent-light); font-size: 1.1rem;"></i>
          </div>
          <div>
            <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 2px; text-transform: uppercase; letter-spacing: 0.05em;">Email</div>
            <div style="font-weight: 500; color: var(--text-primary); font-size: 0.9rem;">${profile.email}</div>
          </div>
        </a>
      `;
    }
    
    // Location card
    if (profile && profile.location) {
      cardsHtml += `
        <div class="card" style="display: flex; align-items: center; gap: var(--sp-3); padding: var(--sp-4);">
          <div style="width: 48px; height: 48px; border-radius: var(--br-md); background: rgba(6, 182, 212, 0.1); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <i class="fa-solid fa-location-dot" style="color: var(--accent-secondary); font-size: 1.1rem;"></i>
          </div>
          <div>
            <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 2px; text-transform: uppercase; letter-spacing: 0.05em;">Location</div>
            <div style="font-weight: 500; color: var(--text-primary); font-size: 0.9rem;">${profile.location}</div>
          </div>
        </div>
      `;
    }
    
    // Social links
    if (socialLinks) {
      cardsHtml += socialLinks.map(link => {
        let href = link.url;
        if (href.startsWith('mailto:')) {
          href = `https://mail.google.com/mail/?view=cm&fs=1&to=${href.replace('mailto:', '')}`;
        }
        return `
        <a href="${href}" target="_blank" class="card" style="display: flex; align-items: center; gap: var(--sp-3); cursor: pointer; padding: var(--sp-4);">
          <div style="width: 48px; height: 48px; border-radius: var(--br-md); background: rgba(236, 72, 153, 0.1); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <i class="${link.icon}" style="color: var(--accent-pink); font-size: 1.1rem;"></i>
          </div>
          <div>
            <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 2px; text-transform: uppercase; letter-spacing: 0.05em;">${link.platform}</div>
            <div style="font-weight: 500; color: var(--text-primary); font-size: 0.9rem;">Let's connect</div>
          </div>
        </a>
      `}).join('');
    }
    
    cardsContainer.innerHTML = cardsHtml;
  }

  // Handle Form Submit
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const btn = document.getElementById('submit-btn');
      const originalBtnHtml = btn.innerHTML;
      
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      
      if (!data.full_name || !data.email || !data.message) {
        app.showToast('Please fill in all required fields.', 'error');
        return;
      }
      
      btn.innerHTML = '<div class="spinner"></div> Sending...';
      btn.disabled = true;
      btn.style.opacity = '0.7';
      
      try {
        const result = await api.submitContact(data);
        if (result !== null) {
          app.showToast('Redirecting to Gmail...', 'success');
          
          const subject = encodeURIComponent(`Portfolio Contact: ${data.subject || 'Inquiry'}`);
          const body = encodeURIComponent(`Hello Priyarajsinh,\n\n${data.message}\n\nBest regards,\n${data.full_name}\nEmail: ${data.email}`);
          const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=valapriyarajsinh@gmail.com&su=${subject}&body=${body}`;
          
          window.open(gmailUrl, '_blank');
          form.reset();
        }
      } finally {
        btn.innerHTML = originalBtnHtml;
        btn.disabled = false;
        btn.style.opacity = '1';
      }
    });
  }
});
