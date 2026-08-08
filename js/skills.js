document.addEventListener('DOMContentLoaded', async () => {
  const skills = await api.getSkills();
  const container = document.getElementById('skills-container');
  
  if (!skills || !container) return;

  container.innerHTML = skills.map((cat, index) => {
    const delay = (index % 4) * 100 + 100;
    
    const techBars = cat.technologies.map(t => `
      <div style="margin-bottom: var(--sp-3);">
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span style="font-weight: 500; font-family: var(--font-mono); font-size: 0.875rem;">${t.technology_name}</span>
          <span style="color: var(--text-secondary); font-size: 0.875rem;">${t.proficiency}%</span>
        </div>
        <div style="width: 100%; height: 8px; background: var(--bg-primary); border-radius: var(--br-full); overflow: hidden; border: 1px solid var(--border-base);">
          <div style="width: ${t.proficiency}%; height: 100%; background: var(--gradient-accent); border-radius: var(--br-full); transform-origin: left; animation: scaleX 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;"></div>
        </div>
      </div>
    `).join('');
    
    return `
      <div class="card reveal fade-up delay-${delay}">
        <div style="display: flex; align-items: center; gap: var(--sp-3); margin-bottom: var(--sp-4); padding-bottom: var(--sp-3); border-bottom: 1px solid var(--border-base);">
          <div class="btn-icon" style="color: var(--accent-base); border-color: transparent;"><i class="fa-solid ${cat.icon} fa-xl"></i></div>
          <h2 style="font-size: 1.5rem;">${cat.category_name}</h2>
        </div>
        <div>
          ${techBars}
        </div>
      </div>
    `;
  }).join('');
  
  // Add keyframe dynamically for the progress bar fill
  if (!document.getElementById('skill-keyframes')) {
    const style = document.createElement('style');
    style.id = 'skill-keyframes';
    style.innerHTML = `
      @keyframes scaleX {
        from { transform: scaleX(0); }
        to { transform: scaleX(1); }
      }
    `;
    document.head.appendChild(style);
  }
  
  setTimeout(() => app.initScrollReveal(), 100);
});
