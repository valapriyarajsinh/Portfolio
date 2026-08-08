document.addEventListener('DOMContentLoaded', async () => {
  // Fetch Profile for Hero
  const profile = await api.getProfile();
  if (profile) {
    // We update name only if it exists in DOM
    const nameEl = document.getElementById('hero-name');
    if (nameEl) nameEl.innerHTML = `<span class="gradient-text hero-gradient-text">${profile.full_name}</span>`;
    
    const headEl = document.getElementById('hero-headline');
    if (headEl) headEl.textContent = profile.headline;
    
    const bioEl = document.getElementById('hero-bio');
    if (bioEl) bioEl.textContent = profile.short_bio;
  }

  // Fetch Featured Projects
  const projects = await api.getFeaturedProjects();
  const projectsGrid = document.getElementById('featured-projects-grid');
  if (projectsGrid && projects) {
    projectsGrid.innerHTML = projects.map((p, index) => {
      const delay = (index % 3) * 100 + 100;
      const techBadges = p.technologies.slice(0, 3).map(t => `<span class="badge">${t.technology_name}</span>`).join('');
      
      return `
        <div class="card reveal fade-up delay-${delay}" style="display: flex; flex-direction: column;">
          <div style="margin-bottom: var(--sp-3); display: flex; justify-content: space-between; align-items: start;">
            <i class="fa-regular fa-folder-open" style="font-size: 2rem; color: var(--accent-light);"></i>
            <div style="display: flex; gap: var(--sp-2);">
              ${p.github_url ? `<a href="${p.github_url}" target="_blank" class="text-secondary hover:text-primary"><i class="fa-brands fa-github fa-lg"></i></a>` : ''}
              ${p.live_url ? `<a href="${p.live_url}" target="_blank" class="text-secondary hover:text-primary"><i class="fa-solid fa-arrow-up-right-from-square fa-lg"></i></a>` : ''}
            </div>
          </div>
          
          <h3 style="margin-bottom: var(--sp-2); font-size: 1.25rem;">
            <a href="/projects/${p.slug}">${p.title}</a>
          </h3>
          <p style="color: var(--text-secondary); margin-bottom: var(--sp-4); flex-grow: 1;">${p.short_description}</p>
          
          <div style="display: flex; flex-wrap: wrap; gap: var(--sp-2); margin-top: auto;">
            ${techBadges}
          </div>
        </div>
      `;
    }).join('');
    // Trigger scroll reveal for newly added elements
    app.initScrollReveal();
  }

  // Fetch Skills Preview (Top 3 categories)
  const skills = await api.getSkills();
  const skillsGrid = document.getElementById('skills-preview-grid');
  if (skillsGrid && skills) {
    skillsGrid.innerHTML = skills.slice(0, 3).map((cat, index) => {
      const delay = (index % 3) * 100 + 100;
      const techList = cat.technologies.slice(0, 4).map(t => `<li style="display: flex; align-items: center; gap: var(--sp-2); color: var(--text-secondary); margin-bottom: var(--sp-1);"><i class="fa-solid fa-check" style="color: var(--accent-base); font-size: 0.75rem;"></i> ${t.technology_name}</li>`).join('');
      
      return `
        <div class="card reveal fade-up delay-${delay}">
          <h3 style="margin-bottom: var(--sp-3); display: flex; align-items: center; gap: var(--sp-2);">
            <i class="fa-solid ${cat.icon} gradient-text-warm"></i> ${cat.category_name}
          </h3>
          <ul>${techList}</ul>
        </div>
      `;
    }).join('');
    app.initScrollReveal();
  }
});
