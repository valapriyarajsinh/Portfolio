document.addEventListener('DOMContentLoaded', async () => {
  // Fetch Profile for Hero
  const profile = await api.getProfile();
  if (profile) {
    const nameEl = document.getElementById('hero-name');
    if (nameEl) nameEl.innerHTML = `<span class="gradient-text-hero">${profile.full_name}</span>`;
    
    const headEl = document.getElementById('hero-headline');
    if (headEl) headEl.textContent = profile.headline;
    
    const bioEl = document.getElementById('hero-bio');
    if (bioEl) bioEl.textContent = profile.short_bio;
  }

  // Hero Social Links
  const socialLinks = await api.getSocialLinks();
  const heroSocial = document.getElementById('hero-social');
  if (heroSocial && socialLinks) {
    heroSocial.innerHTML = socialLinks.map(link => {
      let href = link.url;
      if (href.startsWith('mailto:')) {
        href = `https://mail.google.com/mail/?view=cm&fs=1&to=${href.replace('mailto:', '')}`;
      }
      return `<a href="${href}" target="_blank" class="btn-icon" aria-label="${link.platform}"><i class="${link.icon}"></i></a>`;
    }).join('');
  }

  // Fetch Featured Projects
  const projects = await api.getFeaturedProjects();
  const projectsGrid = document.getElementById('featured-projects-grid');
  if (projectsGrid && projects) {
    projectsGrid.innerHTML = projects.map((p, index) => {
      const delay = (index % 3 + 1) * 100;
      const techBadges = p.technologies.slice(0, 3).map(t => `<span class="badge">${t.technology_name}</span>`).join('');
      
      return `
        <div class="project-card reveal fade-up delay-${delay}">
          <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--sp-3);">
            <div class="project-card-icon">
              <i class="fa-regular fa-folder-open"></i>
            </div>
            <div style="display: flex; gap: var(--sp-2);">
              ${p.github_url ? `<a href="${p.github_url}" target="_blank" style="color: var(--text-muted); transition: var(--transition-fast);"><i class="fa-brands fa-github fa-lg"></i></a>` : ''}
              ${p.live_url ? `<a href="${p.live_url}" target="_blank" style="color: var(--text-muted); transition: var(--transition-fast);"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
            </div>
          </div>
          
          <h3 style="margin-bottom: var(--sp-2); font-size: 1.2rem;">
            <a href="/projects/${p.slug}" style="transition: var(--transition-fast);">${p.title}</a>
          </h3>
          <p style="color: var(--text-secondary); margin-bottom: var(--sp-4); flex-grow: 1; font-size: 0.9rem; line-height: 1.7;">${p.short_description}</p>
          
          <div style="display: flex; flex-wrap: wrap; gap: var(--sp-2); margin-top: auto;">
            ${techBadges}
          </div>
        </div>
      `;
    }).join('');
    app.initScrollReveal();
  }

  // Fetch Skills Preview (Top 3 categories)
  const skills = await api.getSkills();
  const skillsGrid = document.getElementById('skills-preview-grid');
  if (skillsGrid && skills) {
    skillsGrid.innerHTML = skills.slice(0, 3).map((cat, index) => {
      const delay = (index + 1) * 100;
      const techList = cat.technologies.slice(0, 5).map(t => `
        <li style="display: flex; align-items: center; gap: var(--sp-2); color: var(--text-secondary); margin-bottom: 10px; font-size: 0.9rem;">
          <div style="width: 6px; height: 6px; border-radius: 50%; background: var(--gradient-accent); flex-shrink: 0;"></div>
          ${t.technology_name}
        </li>
      `).join('');
      
      return `
        <div class="skill-category-card reveal fade-up delay-${delay}">
          <div style="display: flex; align-items: center; gap: var(--sp-3); margin-bottom: var(--sp-4); padding-bottom: var(--sp-3); border-bottom: 1px solid var(--border-base);">
            <div style="width: 48px; height: 48px; border-radius: var(--br-md); background: rgba(124, 58, 237, 0.1); display: flex; align-items: center; justify-content: center; color: var(--accent-light); font-size: 1.2rem;">
              <i class="fa-solid ${cat.icon}"></i>
            </div>
            <h3 style="font-size: 1.15rem;">${cat.category_name}</h3>
          </div>
          <ul>${techList}</ul>
        </div>
      `;
    }).join('');
    app.initScrollReveal();
  }
});
