const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Create subdirectories by date for better organization
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    
    const datePath = path.join(uploadsDir, year.toString(), month, day);
    
    if (!fs.existsSync(datePath)) {
      fs.mkdirSync(datePath, { recursive: true });
    }
    
    cb(null, datePath);
  },
  filename: function (req, file, cb) {
    // Generate unique filename with timestamp
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 15);
    const extension = path.extname(file.originalname);
    const filename = `${timestamp}_${randomString}${extension}`;
    
    cb(null, filename);
  }
});

// File filter function
const fileFilter = (req, file, cb) => {
  // Check file extension
  const allowedExtensions = ['.apk', '.aab', '.ipa'];
  const fileExtension = path.extname(file.originalname).toLowerCase();
  
  if (!allowedExtensions.includes(fileExtension)) {
    return cb(new Error('Only .apk, .aab, and .ipa files are allowed'), false);
  }
  
  // Check file size (default 100MB, can be overridden by env)
  const maxSize = process.env.MAX_FILE_SIZE || '100MB';
  const maxSizeBytes = parseFileSize(maxSize);
  
  if (file.size > maxSizeBytes) {
    return cb(new Error(`File size exceeds ${maxSize}`), false);
  }
  
  cb(null, true);
};

// Helper function to parse file size strings like "100MB", "1GB"
function parseFileSize(sizeString) {
  const units = {
    'B': 1,
    'KB': 1024,
    'MB': 1024 * 1024,
    'GB': 1024 * 1024 * 1024
  };
  
  const match = sizeString.match(/^(\d+(?:\.\d+)?)\s*([KMGT]?B)$/i);
  if (!match) return 100 * 1024 * 1024; // Default 100MB
  
  const value = parseFloat(match[1]);
  const unit = match[2].toUpperCase();
  
  return value * units[unit];
}

// Configure multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: parseFileSize(process.env.MAX_FILE_SIZE || '100MB'),
    files: 1 // Only allow one file per upload
  }
});

// Middleware to handle upload errors
const handleUploadErrors = (error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File too large',
        error: `File size exceeds ${process.env.MAX_FILE_SIZE || '100MB'}`
      });
    }
    if (error.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        success: false,
        message: 'Too many files',
        error: 'Only one file allowed per upload'
      });
    }
    if (error.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        success: false,
        message: 'Unexpected file field',
        error: 'Invalid file upload'
      });
    }
  }
  
  if (error.message.includes('Only .apk, .aab, and .ipa files are allowed')) {
    return res.status(400).json({
      success: false,
      message: 'Invalid file type',
      error: error.message
    });
  }
  
  if (error.message.includes('File size exceeds')) {
    return res.status(400).json({
      success: false,
      message: 'File too large',
      error: error.message
    });
  }
  
  // Generic error
  return res.status(500).json({
    success: false,
    message: 'Upload failed',
    error: 'Internal server error'
  });
};

module.exports = {
  upload: upload.single('file'),
  handleUploadErrors
};
