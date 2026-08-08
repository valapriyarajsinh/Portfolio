const { queryOne } = require('../models/db');
const { success, error } = require('../utils/response');

exports.getProfile = async (req, res, next) => {
  try {
    const profile = await queryOne('SELECT * FROM site_profile LIMIT 1');
    if (!profile) return error(res, 'Profile not found', 404);
    return success(res, profile, 'Profile retrieved successfully');
  } catch (err) {
    next(err);
  }
};
