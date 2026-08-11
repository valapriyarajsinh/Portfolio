document.addEventListener('DOMContentLoaded', async () => {
  const skills = await api.getSkills();
  const container = document.getElementById('skills-container');
  
  if (!skills || !container) return;

  container.innerHTML = skills.map((cat, index) => {
    const delay = (index % 4 + 1) * 100;
    
    const techBars = cat.technologies.map(t => `
      <div class="skill-chip">
        <span class="skill-chip-text">${t.technology_name}</span>
      </div>
    `).join('');
    
    return `
      <div class="skill-category-card reveal fade-up delay-${delay}">
        <div style="display: flex; align-items: center; gap: var(--sp-3); margin-bottom: var(--sp-5); padding-bottom: var(--sp-3); border-bottom: 1px solid var(--border-base);">
          <div style="width: 52px; height: 52px; border-radius: var(--br-lg); background: rgba(124, 58, 237, 0.1); display: flex; align-items: center; justify-content: center; color: var(--accent-light); font-size: 1.4rem;">
            <i class="fa-solid ${cat.icon}"></i>
          </div>
          <div>
            <h2 style="font-size: 1.3rem; margin-bottom: 2px;">${cat.category_name}</h2>
            <span style="font-size: 0.8rem; color: var(--text-muted);">${cat.technologies.length} technologies</span>
          </div>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">${techBars}</div>
      </div>
    `;
  }).join('');
  
  // Trigger reveals
  setTimeout(() => app.initScrollReveal(), 100);
  
  setTimeout(() => app.initScrollReveal(), 100);
});
