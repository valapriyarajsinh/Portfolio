const { query } = require('../models/db');
const { success } = require('../utils/response');

exports.getNavigation = async (req, res, next) => {
  try {
    const navItems = await query('SELECT * FROM navigation_items ORDER BY display_order');
    return success(res, navItems, 'Navigation items retrieved successfully');
  } catch (err) {
    next(err);
  }
};
