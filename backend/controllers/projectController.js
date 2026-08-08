const { query, queryOne } = require('../models/db');
const { success, notFound } = require('../utils/response');

exports.getProjects = async (req, res, next) => {
  try {
    const projects = await query('SELECT p.*, c.category_name FROM projects p LEFT JOIN project_categories c ON p.category_id = c.id WHERE p.is_active = 1 ORDER BY p.display_order');
    
    // Get technologies for all projects
    const techQuery = 'SELECT pt.project_id, t.* FROM project_technologies pt JOIN technologies t ON pt.technology_id = t.id';
    const allTechs = await query(techQuery);
    
    const projectsWithTechs = projects.map(p => ({
      ...p,
      technologies: allTechs.filter(t => t.project_id === p.id)
    }));
    
    return success(res, projectsWithTechs, 'Projects retrieved successfully');
  } catch (err) {
    next(err);
  }
};

exports.getFeaturedProjects = async (req, res, next) => {
  try {
    const projects = await query('SELECT p.*, c.category_name FROM projects p LEFT JOIN project_categories c ON p.category_id = c.id WHERE p.is_active = 1 AND p.featured = 1 ORDER BY p.display_order');
    
    const techQuery = 'SELECT pt.project_id, t.* FROM project_technologies pt JOIN technologies t ON pt.technology_id = t.id';
    const allTechs = await query(techQuery);
    
    const projectsWithTechs = projects.map(p => ({
      ...p,
      technologies: allTechs.filter(t => t.project_id === p.id)
    }));
    
    return success(res, projectsWithTechs, 'Featured projects retrieved successfully');
  } catch (err) {
    next(err);
  }
};

exports.getProjectBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const project = await queryOne('SELECT p.*, c.category_name FROM projects p LEFT JOIN project_categories c ON p.category_id = c.id WHERE p.slug = ? AND p.is_active = 1', [slug]);
    
    if (!project) return notFound(res, 'Project');
    
    // Get related images, links, technologies
    const images = await query('SELECT * FROM project_images WHERE project_id = ? ORDER BY sort_order', [project.id]);
    const links = await query('SELECT * FROM project_links WHERE project_id = ? AND is_active = 1 ORDER BY sort_order', [project.id]);
    const technologies = await query('SELECT t.* FROM project_technologies pt JOIN technologies t ON pt.technology_id = t.id WHERE pt.project_id = ?', [project.id]);
    
    return success(res, { ...project, images, links, technologies }, 'Project retrieved successfully');
  } catch (err) {
    next(err);
  }
};
