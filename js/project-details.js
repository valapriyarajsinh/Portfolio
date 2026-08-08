document.addEventListener('DOMContentLoaded', async () => {
  // Extract slug from URL
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const slug = pathParts[pathParts.length - 1]; // e.g. /projects/hogwarts-library -> hogwarts-library
  
  const container = document.getElementById('project-details-container');
  if (!container) return;

  if (!slug) {
    container.innerHTML = `<div class="container"><h2 class="text-error">Project not found</h2></div>`;
    return;
  }

  const project = await api.getProjectBySlug(slug);
  if (!project) {
    container.innerHTML = `
      <div class="container text-center" style="padding: var(--sp-6) 0;">
        <h2 style="margin-bottom: var(--sp-3);">Project not found</h2>
        <a href="/projects" class="btn btn-outline">Back to Projects</a>
      </div>`;
    return;
  }

  // Format description
  const formattedDesc = project.full_description ? project.full_description.replace(/\n/g, '<br>') : project.long_description;
  const techBadges = project.technologies ? project.technologies.map(t => `<span class="badge badge-accent">${t.technology_name}</span>`).join('') : '';

  let html = `
    <div class="project-header reveal fade-up">
      <div class="container">
        <a href="/projects" class="back-link"><i class="fa-solid fa-arrow-left"></i> Back to Projects</a>
        
        <div style="margin-bottom: var(--sp-3);">
          <span class="badge" style="margin-bottom: var(--sp-2);">${project.category_name}</span>
          <h1 style="font-size: clamp(2rem, 5vw, 3.5rem); margin-bottom: var(--sp-2);">${project.title}</h1>
        </div>
        
        <p style="font-size: 1.25rem; color: var(--text-secondary); max-width: 800px; margin-bottom: var(--sp-4);">
          ${project.short_description}
        </p>
        
        <div style="display: flex; gap: var(--sp-3); margin-bottom: var(--sp-4);">
          ${project.github_url ? `<a href="${project.github_url}" target="_blank" class="btn btn-primary"><i class="fa-brands fa-github"></i> View Source</a>` : ''}
          ${project.live_url ? `<a href="${project.live_url}" target="_blank" class="btn btn-outline"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>` : ''}
        </div>
        
        <div class="tech-row">
          <strong style="color: var(--text-primary); margin-right: var(--sp-2);">Tech Stack:</strong>
          ${techBadges}
        </div>
      </div>
    </div>
    
    <div class="container" style="padding: var(--sp-6) var(--sp-4);">
      <div style="display: grid; grid-template-columns: 1fr; gap: var(--sp-6);">
  `;

  // Problem & Solution
  if (project.problem_statement || project.solution_summary) {
    html += `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--sp-4);" class="reveal fade-up delay-100">
        ${project.problem_statement ? `
          <div class="card">
            <h3 style="margin-bottom: var(--sp-3); display: flex; align-items: center; gap: var(--sp-2);">
              <i class="fa-solid fa-triangle-exclamation" style="color: #ef4444;"></i> The Problem
            </h3>
            <p style="color: var(--text-secondary);">${project.problem_statement}</p>
          </div>
        ` : ''}
        
        ${project.solution_summary ? `
          <div class="card">
            <h3 style="margin-bottom: var(--sp-3); display: flex; align-items: center; gap: var(--sp-2);">
              <i class="fa-solid fa-lightbulb" style="color: #10b981;"></i> The Solution
            </h3>
            <p style="color: var(--text-secondary);">${project.solution_summary}</p>
          </div>
        ` : ''}
      </div>
    `;
  }

  // Full Description
  if (formattedDesc) {
    html += `
      <div class="card reveal fade-up delay-200">
        <h2 style="margin-bottom: var(--sp-4);">About This Project</h2>
        <div class="rich-text" style="color: var(--text-primary); font-size: 1.125rem;">
          ${formattedDesc}
        </div>
      </div>
    `;
  }

  html += `
      </div>
    </div>
  `;

  container.innerHTML = html;
  
  // Re-init scroll reveal for dynamic content
  setTimeout(() => app.initScrollReveal(), 100);
});
