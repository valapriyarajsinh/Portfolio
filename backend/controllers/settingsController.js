const { query } = require('../models/db');
const { success } = require('../utils/response');

exports.getSettings = async (req, res, next) => {
  try {
    const settingsRows = await query('SELECT * FROM site_settings');
    const settings = {};
    settingsRows.forEach(row => {
      settings[row.setting_key] = row.setting_value;
    });
    
    return success(res, settings, 'Settings retrieved successfully');
  } catch (err) {
    next(err);
  }
};
