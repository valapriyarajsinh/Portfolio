// Centralized API fetch helper
const api = {
  baseUrl: '/api',

  async fetch(endpoint, options = {}) {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: { 'Content-Type': 'application/json', ...options.headers },
        ...options
      });
      
      let data;
      try {
        data = await response.json();
      } catch (e) {
        throw new Error(`Invalid server response (Status: ${response.status})`);
      }
      
      if (!response.ok) throw new Error(data.message || 'API request failed');
      return data.data; // Return the nested data object
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      app.showToast(error.message, 'error');
      return null;
    }
  },

  getProfile() { return this.fetch('/profile'); },
  getSkills() { return this.fetch('/skills'); },
  getProjects() { return this.fetch('/projects'); },
  getFeaturedProjects() { return this.fetch('/projects/featured'); },
  getProjectBySlug(slug) { return this.fetch(`/projects/${slug}`); },
  getEducation() { return this.fetch('/education'); },
  getExperience() { return this.fetch('/experience'); },
  getSocialLinks() { return this.fetch('/social-links'); },
  getNavigation() { return this.fetch('/navigation'); },
  getSettings() { return this.fetch('/site-settings'); },
  getCertifications() { return this.fetch('/certifications'); },
  
  submitContact(data) {
    return this.fetch('/contact', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
};
