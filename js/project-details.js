document.addEventListener('DOMContentLoaded', async () => {
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const slug = pathParts[pathParts.length - 1];
  
  const container = document.getElementById('project-details-container');
  if (!container) return;

  if (!slug) {
    container.innerHTML = `<div class="container" style="padding: var(--sp-8) 0; text-align: center;"><h2>Project not found</h2></div>`;
    return;
  }

  const project = await api.getProjectBySlug(slug);
  if (!project) {
    container.innerHTML = `
      <div class="container" style="padding: var(--sp-8) 0; text-align: center;">
        <h2 style="margin-bottom: var(--sp-4);">Project not found</h2>
        <a href="/projects" class="btn btn-outline"><i class="fa-solid fa-arrow-left"></i> Back to Projects</a>
      </div>`;
    return;
  }

  const formattedDesc = project.full_description ? project.full_description.replace(/\\n/g, '<br>').replace(/\n/g, '<br>') : project.long_description;
  const techBadges = project.technologies ? project.technologies.map(t => `<span class="badge badge-accent">${t.technology_name}</span>`).join('') : '';

  let html = `
    <div class="page-header" style="padding-bottom: var(--sp-5);">
      <div class="grid-bg"></div>
      <div class="orb orb-purple" style="width: 400px; height: 400px; top: -100px; right: -100px;"></div>
      <div class="container" style="position: relative; z-index: 1;">
        <a href="/projects" style="display: inline-flex; align-items: center; gap: var(--sp-2); color: var(--text-secondary); margin-bottom: var(--sp-4); font-weight: 500; transition: var(--transition-fast);">
          <i class="fa-solid fa-arrow-left"></i> Back to Projects
        </a>
        
        <div class="section-label" style="margin-bottom: var(--sp-3);"><i class="fa-solid fa-folder-open"></i> ${project.category_name}</div>
        
        <h1 style="font-size: clamp(2rem, 5vw, 3rem); margin-bottom: var(--sp-3);">${project.title}</h1>
        
        <p style="font-size: 1.15rem; color: var(--text-secondary); max-width: 700px; margin-bottom: var(--sp-4); line-height: 1.7;">
          ${project.short_description}
        </p>
        
        <div style="display: flex; gap: var(--sp-3); margin-bottom: var(--sp-4); flex-wrap: wrap;">
          ${project.github_url ? `<a href="${project.github_url}" target="_blank" class="btn btn-primary"><i class="fa-brands fa-github"></i> View Source</a>` : ''}
          ${project.live_url ? `<a href="${project.live_url}" target="_blank" class="btn btn-outline"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>` : ''}
        </div>
        
        <div style="display: flex; flex-wrap: wrap; gap: var(--sp-2); align-items: center;">
          <span style="color: var(--text-muted); font-size: 0.85rem; font-weight: 600; margin-right: var(--sp-2);">Tech Stack:</span>
          ${techBadges}
        </div>
      </div>
    </div>
    
    <div class="container" style="padding: var(--sp-6) var(--sp-4);">
  `;

  if (project.problem_statement || project.solution_summary) {
    html += `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--sp-4); margin-bottom: var(--sp-6);" class="reveal fade-up">
        ${project.problem_statement ? `
          <div class="card" style="padding: var(--sp-5);">
            <div style="display: flex; align-items: center; gap: var(--sp-2); margin-bottom: var(--sp-3);">
              <div style="width: 36px; height: 36px; border-radius: var(--br-md); background: rgba(239, 68, 68, 0.1); display: flex; align-items: center; justify-content: center;">
                <i class="fa-solid fa-triangle-exclamation" style="color: #ef4444;"></i>
              </div>
              <h3>The Problem</h3>
            </div>
            <p style="color: var(--text-secondary); line-height: 1.7;">${project.problem_statement}</p>
          </div>
        ` : ''}
        
        ${project.solution_summary ? `
          <div class="card" style="padding: var(--sp-5);">
            <div style="display: flex; align-items: center; gap: var(--sp-2); margin-bottom: var(--sp-3);">
              <div style="width: 36px; height: 36px; border-radius: var(--br-md); background: rgba(16, 185, 129, 0.1); display: flex; align-items: center; justify-content: center;">
                <i class="fa-solid fa-lightbulb" style="color: var(--accent-emerald);"></i>
              </div>
              <h3>The Solution</h3>
            </div>
            <p style="color: var(--text-secondary); line-height: 1.7;">${project.solution_summary}</p>
          </div>
        ` : ''}
      </div>
    `;
  }

  if (formattedDesc) {
    html += `
      <div class="card reveal fade-up delay-200" style="padding: var(--sp-5); margin-bottom: var(--sp-6);">
        <h2 style="margin-bottom: var(--sp-4);">About This Project</h2>
        <div style="color: var(--text-secondary); font-size: 1.05rem; line-height: 1.8;">
          ${formattedDesc}
        </div>
      </div>
    `;
  }

  html += `</div>`;
  container.innerHTML = html;
  
  setTimeout(() => app.initScrollReveal(), 100);
});
