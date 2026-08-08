document.addEventListener('DOMContentLoaded', async () => {
  const projects = await api.getProjects();
  const projectsGrid = document.getElementById('all-projects-grid');
  const filtersContainer = document.getElementById('project-filters');
  
  if (!projects || !projectsGrid) return;

  // Extract unique categories
  const categories = [...new Set(projects.map(p => p.category_name).filter(Boolean))];
  
  // Render filters
  if (filtersContainer) {
    categories.forEach(cat => {
      filtersContainer.innerHTML += `<button class="btn btn-outline filter-btn" data-filter="${cat}" style="border-radius: var(--br-full);">${cat}</button>`;
    });
    
    // Add click listeners to filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Remove active class from all
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active', 'btn-primary'));
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.add('btn-outline'));
        
        // Add active to clicked
        const target = e.target;
        target.classList.add('active', 'btn-primary');
        target.classList.remove('btn-outline');
        
        renderProjects(target.dataset.filter);
      });
    });
  }

  // Render function
  function renderProjects(filter = 'all') {
    const filtered = filter === 'all' ? projects : projects.filter(p => p.category_name === filter);
    
    projectsGrid.innerHTML = filtered.map((p, index) => {
      const delay = (index % 3) * 100 + 100;
      const techBadges = p.technologies.slice(0, 4).map(t => `<span class="badge">${t.technology_name}</span>`).join('');
      
      return `
        <div class="card reveal fade-up delay-${delay}" style="display: flex; flex-direction: column;">
          <div style="margin-bottom: var(--sp-3); display: flex; justify-content: space-between; align-items: start;">
            <div class="badge badge-accent">${p.category_name || 'Project'}</div>
            <div style="display: flex; gap: var(--sp-2);">
              ${p.github_url ? `<a href="${p.github_url}" target="_blank" style="color: var(--text-secondary);"><i class="fa-brands fa-github fa-lg"></i></a>` : ''}
            </div>
          </div>
          
          <h3 style="margin-bottom: var(--sp-2); font-size: 1.25rem;">${p.title}</h3>
          <p style="color: var(--text-secondary); margin-bottom: var(--sp-4); flex-grow: 1;">${p.short_description}</p>
          
          <div style="display: flex; flex-wrap: wrap; gap: var(--sp-2); margin-bottom: var(--sp-4);">
            ${techBadges}
          </div>
          
          <a href="/projects/${p.slug}" class="btn btn-outline" style="width: 100%; justify-content: center;">View Details</a>
        </div>
      `;
    }).join('');
    
    // Force a small reflow before applying reveal to reset animations
    setTimeout(() => app.initScrollReveal(), 50);
  }

  // Initial render
  renderProjects();
});
