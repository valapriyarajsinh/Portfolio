const { query } = require('../models/db');
const { success } = require('../utils/response');

exports.getEducation = async (req, res, next) => {
  try {
    const education = await query('SELECT * FROM education ORDER BY display_order');
    return success(res, education, 'Education retrieved successfully');
  } catch (err) {
    next(err);
  }
};
