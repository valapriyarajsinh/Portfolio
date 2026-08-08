const { query } = require('../models/db');
const { success } = require('../utils/response');

exports.getCertifications = async (req, res, next) => {
  try {
    const certifications = await query('SELECT * FROM certifications ORDER BY display_order');
    return success(res, certifications, 'Certifications retrieved successfully');
  } catch (err) {
    next(err);
  }
};
