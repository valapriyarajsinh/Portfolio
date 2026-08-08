const { query } = require('../models/db');
const { success } = require('../utils/response');

exports.getExperience = async (req, res, next) => {
  try {
    const experience = await query('SELECT * FROM work_experience ORDER BY display_order');
    return success(res, experience, 'Experience retrieved successfully');
  } catch (err) {
    next(err);
  }
};
