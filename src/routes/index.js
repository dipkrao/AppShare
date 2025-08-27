const express = require('express');
const router = express.Router();

// Import route modules
const fileRoutes = require('./files');

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'AppShare API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API info endpoint
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'AppShare API',
    version: '1.0.0',
    description: 'Mobile app build sharing platform API',
    endpoints: {
      health: '/api/health',
      upload: '/api/files/upload',
      fileInfo: '/api/files/:shareId',
      download: '/api/files/download/:filename',
      analytics: '/api/files/:shareId/analytics',
      allFiles: '/api/files'
    },
    documentation: 'API documentation coming soon'
  });
});

// Mount route modules
router.use('/files', fileRoutes);

module.exports = router;
