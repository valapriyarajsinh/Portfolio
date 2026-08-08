document.addEventListener('DOMContentLoaded', async () => {
  // Render Social Cards
  const socialLinks = await api.getSocialLinks();
  const profile = await api.getProfile();
  
  const cardsContainer = document.getElementById('contact-info-cards');
  if (cardsContainer) {
    let cardsHtml = '';
    
    if (profile && profile.location) {
      cardsHtml += `
        <div class="card" style="display: flex; align-items: center; gap: var(--sp-3);">
          <div class="btn-icon" style="background: rgba(99, 102, 241, 0.1); color: var(--accent-light); border-color: rgba(99, 102, 241, 0.2);">
            <i class="fa-solid fa-location-dot"></i>
          </div>
          <div>
            <div style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 4px;">Location</div>
            <div style="font-weight: 500;">${profile.location}</div>
          </div>
        </div>
      `;
    }
    
    if (socialLinks) {
      cardsHtml += socialLinks.map(link => `
        <a href="${link.url}" target="_blank" class="card" style="display: flex; align-items: center; gap: var(--sp-3); cursor: pointer;">
          <div class="btn-icon" style="background: rgba(99, 102, 241, 0.1); color: var(--accent-light); border-color: rgba(99, 102, 241, 0.2);">
            <i class="${link.icon}"></i>
          </div>
          <div>
            <div style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 4px;">${link.platform}</div>
            <div style="font-weight: 500; color: var(--text-primary);">Let's connect</div>
          </div>
        </a>
      `).join('');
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
      
      // Basic validation
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      
      if (!data.full_name || !data.email || !data.message) {
        app.showToast('Please fill in all required fields.', 'error');
        return;
      }
      
      // Loading state
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
      
      try {
        const result = await api.submitContact(data);
        if (result !== null) { // success handled in api helper by not throwing
          app.showToast('Message sent successfully! I will get back to you soon.', 'success');
          form.reset();
        }
      } finally {
        btn.innerHTML = originalBtnHtml;
        btn.disabled = false;
      }
    });
  }
});
