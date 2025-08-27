const express = require('express');
const path = require('path');
const fs = require('fs');
const File = require('../models/File');
const Download = require('../models/Download');
const { upload, handleUploadErrors } = require('../middleware/upload');

const router = express.Router();

// @desc    Upload a new file
// @route   POST /api/files/upload
// @access  Public
router.post('/upload', upload, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const { originalname, filename, size, path: filePath } = req.file;
    
    // Determine file type from extension
    const fileExtension = path.extname(originalname).toLowerCase();
    let fileType;
    switch (fileExtension) {
      case '.apk':
        fileType = 'apk';
        break;
      case '.aab':
        fileType = 'aab';
        break;
      case '.ipa':
        fileType = 'ipa';
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Invalid file type'
        });
    }

    // Create file record
    const file = new File({
      filename,
      originalName: originalname,
      fileType,
      size,
      path: filePath,
      downloadUrl: `${req.protocol}://${req.get('host')}/api/files/download/${filename}`,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    await file.save();

    res.status(201).json({
      success: true,
      message: 'File uploaded successfully',
      data: {
        id: file._id,
        filename: file.filename,
        originalName: file.originalName,
        size: file.size,
        sizeMB: file.sizeMB,
        fileType: file.fileType,
        platform: file.metadata.platform,
        shareId: file.shareId,
        downloadUrl: file.downloadUrl,
        uploadedAt: file.createdAt,
        expiresAt: file.expiresAt
      }
    });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Upload failed',
      error: error.message
    });
  }
}, handleUploadErrors);

// @desc    Get file metadata by share ID
// @route   GET /api/files/:shareId
// @access  Public
router.get('/:shareId', async (req, res) => {
  try {
    const { shareId } = req.params;

    const file = await File.findOne({ 
      shareId, 
      isActive: true 
    }).select('-path');

    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found or inactive'
      });
    }

    // Check if file is expired
    if (file.isExpired()) {
      file.isActive = false;
      await file.save();
      
      return res.status(410).json({
        success: false,
        message: 'File has expired'
      });
    }

    res.json({
      success: true,
      data: {
        id: file._id,
        filename: file.filename,
        originalName: file.originalName,
        size: file.size,
        sizeMB: file.sizeMB,
        fileType: file.fileType,
        platform: file.metadata.platform,
        shareId: file.shareId,
        downloadUrl: file.downloadUrl,
        downloadCount: file.downloadCount,
        uploadedAt: file.createdAt,
        expiresAt: file.expiresAt,
        daysSinceUpload: file.daysSinceUpload,
        metadata: file.metadata
      }
    });

  } catch (error) {
    console.error('Get file error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get file',
      error: error.message
    });
  }
});

// @desc    Download file by filename
// @route   GET /api/files/download/:filename
// @access  Public
router.get('/download/:filename', async (req, res) => {
  try {
    const { filename } = req.params;

    const file = await File.findOne({ filename, isActive: true });
    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found or inactive'
      });
    }

    // Check if file is expired
    if (file.isExpired()) {
      file.isActive = false;
      await file.save();
      
      return res.status(410).json({
        success: false,
        message: 'File has expired'
      });
    }

    // Check if file exists on disk
    if (!fs.existsSync(file.path)) {
      return res.status(404).json({
        success: false,
        message: 'File not found on server'
      });
    }

    // Increment download count
    await file.incrementDownload();

    // Record download analytics
    const download = new Download({
      fileId: file._id,
      shareId: file.shareId,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent'),
      referer: req.get('Referer')
    });
    await download.save();

    // Set headers for download
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${file.originalName}"`);
    res.setHeader('Content-Length', file.size);

    // Stream the file
    const fileStream = fs.createReadStream(file.path);
    fileStream.pipe(res);

  } catch (error) {
    console.error('Download error:', error);
    res.status(500).json({
      success: false,
      message: 'Download failed',
      error: error.message
    });
  }
});

// @desc    Get all files (for admin purposes)
// @route   GET /api/files
// @access  Public (can be restricted later)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, fileType, platform, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    const query = { isActive: true };
    
    if (fileType) query.fileType = fileType;
    if (platform) query['metadata.platform'] = platform;

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const files = await File.find(query)
      .select('-path')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await File.countDocuments(query);

    res.json({
      success: true,
      data: {
        files,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalFiles: total,
          filesPerPage: parseInt(limit)
        }
      }
    });

  } catch (error) {
    console.error('Get files error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get files',
      error: error.message
    });
  }
});

// @desc    Get file analytics by share ID
// @route   GET /api/files/:shareId/analytics
// @access  Public
router.get('/:shareId/analytics', async (req, res) => {
  try {
    const { shareId } = req.params;

    const file = await File.findOne({ shareId, isActive: true });
    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found or inactive'
      });
    }

    const downloads = await Download.find({ shareId })
      .sort({ downloadTime: -1 })
      .limit(100);

    // Group downloads by date
    const downloadsByDate = downloads.reduce((acc, download) => {
      const date = download.downloadTime.toISOString().split('T')[0];
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {});

    // Get device and browser stats
    const deviceStats = downloads.reduce((acc, download) => {
      acc[download.device] = (acc[download.device] || 0) + 1;
      return acc;
    }, {});

    res.json({
      success: true,
      data: {
        fileId: file._id,
        shareId: file.shareId,
        totalDownloads: file.downloadCount,
        downloadsByDate,
        deviceStats,
        recentDownloads: downloads.slice(0, 10).map(d => ({
          downloadTime: d.downloadTime,
          ipAddress: d.ipAddress,
          userAgent: d.userAgent,
          device: d.device
        }))
      }
    });

  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get analytics',
      error: error.message
    });
  }
});

// @desc    Delete file by share ID
// @route   DELETE /api/files/:shareId
// @access  Public (can be restricted later)
router.delete('/:shareId', async (req, res) => {
  try {
    const { shareId } = req.params;

    const file = await File.findOne({ shareId });
    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found'
      });
    }

    // Delete file from disk
    if (fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }

    // Delete file record and related downloads
    await File.deleteOne({ _id: file._id });
    await Download.deleteMany({ fileId: file._id });

    res.json({
      success: true,
      message: 'File deleted successfully'
    });

  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete file',
      error: error.message
    });
  }
});

module.exports = router;
