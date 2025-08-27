const mongoose = require('mongoose');

const downloadSchema = new mongoose.Schema({
  fileId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'File',
    required: true
  },
  shareId: {
    type: String,
    required: true,
    index: true
  },
  ipAddress: {
    type: String,
    required: true
  },
  userAgent: String,
  referer: String,
  country: String,
  city: String,
  region: String,
  timezone: String,
  device: {
    type: String,
    enum: ['mobile', 'desktop', 'tablet', 'unknown'],
    default: 'unknown'
  },
  browser: String,
  os: String,
  downloadTime: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes
downloadSchema.index({ fileId: 1, downloadTime: -1 });
downloadSchema.index({ shareId: 1, downloadTime: -1 });
downloadSchema.index({ downloadTime: -1 });

// Virtuals
downloadSchema.virtual('formattedDownloadTime').get(function() {
  return this.downloadTime.toLocaleString();
});

module.exports = mongoose.model('Download', downloadSchema);
