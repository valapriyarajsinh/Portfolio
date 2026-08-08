const { insert } = require('../models/db');
const { success } = require('../utils/response');

exports.submitContact = async (req, res, next) => {
  try {
    const { full_name, email, subject, message } = req.body;
    
    await insert('INSERT INTO contact_messages (full_name, email, subject, message) VALUES (?, ?, ?, ?)', [
      full_name, email, subject, message
    ]);
    
    // In a real scenario, you'd send an email via nodemailer here
    
    return success(res, null, 'Message sent successfully. I will get back to you soon!', 201);
  } catch (err) {
    next(err);
  }
};
