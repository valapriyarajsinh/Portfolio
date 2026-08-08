const { query } = require('../models/db');
const { success } = require('../utils/response');

exports.getSkills = async (req, res, next) => {
  try {
    const categories = await query('SELECT * FROM skill_categories ORDER BY display_order');
    const technologies = await query('SELECT * FROM technologies ORDER BY sort_order');
    
    // Group technologies by category
    const skills = categories.map(cat => ({
      ...cat,
      technologies: technologies.filter(tech => tech.category_id === cat.id)
    }));
    
    return success(res, skills, 'Skills retrieved successfully');
  } catch (err) {
    next(err);
  }
};
