const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');

router.get('/', projectController.getProjects);
router.get('/featured', projectController.getFeaturedProjects);
router.get('/:slug', projectController.getProjectBySlug);

module.exports = router;
