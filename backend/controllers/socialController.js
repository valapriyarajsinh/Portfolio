const { query } = require('../models/db');
const { success } = require('../utils/response');

exports.getSocialLinks = async (req, res, next) => {
  try {
    const links = await query('SELECT * FROM social_links ORDER BY display_order');
    return success(res, links, 'Social links retrieved successfully');
  } catch (err) {
    next(err);
  }
};
