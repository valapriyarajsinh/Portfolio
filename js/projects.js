document.addEventListener('DOMContentLoaded', async () => {
  const projects = await api.getProjects();
  const projectsGrid = document.getElementById('all-projects-grid');
  const filtersContainer = document.getElementById('project-filters');
  
  if (!projects || !projectsGrid) return;

  const categories = [...new Set(projects.map(p => p.category_name).filter(Boolean))];
  
  if (filtersContainer) {
    categories.forEach(cat => {
      filtersContainer.innerHTML += `<button class="btn btn-outline filter-btn" data-filter="${cat}" style="padding: 8px 20px; font-size: 0.85rem;">${cat}</button>`;
    });
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => {
          b.classList.remove('active');
          b.style.background = 'transparent';
          b.style.borderColor = '';
          b.style.color = '';
        });
        
        const target = e.target;
        target.classList.add('active');
        target.style.background = 'rgba(124, 58, 237, 0.15)';
        target.style.borderColor = 'rgba(124, 58, 237, 0.3)';
        target.style.color = 'var(--accent-light)';
        
        renderProjects(target.dataset.filter);
      });
    });
    
    // Style initial active button
    const activeBtn = filtersContainer.querySelector('.active');
    if (activeBtn) {
      activeBtn.style.background = 'rgba(124, 58, 237, 0.15)';
      activeBtn.style.borderColor = 'rgba(124, 58, 237, 0.3)';
      activeBtn.style.color = 'var(--accent-light)';
    }
  }

  function renderProjects(filter = 'all') {
    const filtered = filter === 'all' ? projects : projects.filter(p => p.category_name === filter);
    
    projectsGrid.innerHTML = filtered.map((p, index) => {
      const delay = (index % 3 + 1) * 100;
      const techBadges = p.technologies.slice(0, 4).map(t => `<span class="badge">${t.technology_name}</span>`).join('');
      
      return `
        <div class="project-card reveal fade-up delay-${delay}">
          <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--sp-3);">
            <div class="badge badge-accent">${p.category_name || 'Project'}</div>
            <div style="display: flex; gap: var(--sp-2);">
              ${p.github_url ? `<a href="${p.github_url}" target="_blank" style="color: var(--text-muted);"><i class="fa-brands fa-github fa-lg"></i></a>` : ''}
            </div>
          </div>
          
          <div class="project-card-icon">
            <i class="fa-regular fa-folder-open"></i>
          </div>
          
          <h3 style="margin-bottom: var(--sp-2); font-size: 1.2rem;">${p.title}</h3>
          <p style="color: var(--text-secondary); margin-bottom: var(--sp-4); flex-grow: 1; font-size: 0.9rem; line-height: 1.7;">${p.short_description}</p>
          
          <div style="display: flex; flex-wrap: wrap; gap: var(--sp-2); margin-bottom: var(--sp-4);">
            ${techBadges}
          </div>
          
          <a href="/projects/${p.slug}" class="btn btn-outline" style="width: 100%; justify-content: center; padding: 10px;">
            View Details <i class="fa-solid fa-arrow-right" style="font-size: 0.8rem;"></i>
          </a>
        </div>
      `;
    }).join('');
    
    setTimeout(() => app.initScrollReveal(), 50);
  }

  renderProjects();
});
