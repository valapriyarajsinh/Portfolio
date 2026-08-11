const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Security and Middleware
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*'
}));

app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Limit each IP to 1000 requests per `window`
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next, options) => {
    res.status(options.statusCode).json({
      success: false,
      message: options.message || 'Too many requests, please try again later.'
    });
  }
});
app.use('/api', limiter);

// Serve static files from root (assets, css, js, html)
app.use(express.static(path.join(__dirname, '..')));

// Import Routes
const profileRoutes = require('./api/profileRoutes');
const skillRoutes = require('./api/skillRoutes');
const projectRoutes = require('./api/projectRoutes');
const educationRoutes = require('./api/educationRoutes');
const experienceRoutes = require('./api/experienceRoutes');
const contactRoutes = require('./api/contactRoutes');
const socialRoutes = require('./api/socialRoutes');
const navigationRoutes = require('./api/navigationRoutes');
const settingsRoutes = require('./api/settingsRoutes');
const certificationRoutes = require('./api/certificationRoutes');

// API Routes
app.use('/api/profile', profileRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/education', educationRoutes);
app.use('/api/experience', experienceRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/social-links', socialRoutes);
app.use('/api/navigation', navigationRoutes);
app.use('/api/site-settings', settingsRoutes);
app.use('/api/certifications', certificationRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// HTML Page Routes (Frontend Routing)
app.get('/', (req, res) => res.sendFile(path.join(__dirname, '../html/index.html')));
app.get('/about', (req, res) => res.sendFile(path.join(__dirname, '../html/about.html')));
app.get('/skills', (req, res) => res.sendFile(path.join(__dirname, '../html/skills.html')));
app.get('/projects', (req, res) => res.sendFile(path.join(__dirname, '../html/projects.html')));
app.get('/projects/:slug', (req, res) => res.sendFile(path.join(__dirname, '../html/project-details.html')));
app.get('/contact', (req, res) => res.sendFile(path.join(__dirname, '../html/contact.html')));

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;
