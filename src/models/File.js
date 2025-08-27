const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true,
      trim: true,
    },
    originalName: {
      type: String,
      required: true,
      trim: true,
    },
    fileType: {
      type: String,
      required: true,
      enum: ["apk", "aab", "ipa"],
      lowercase: true,
    },
    size: {
      type: Number,
      required: true,
    },
    path: {
      type: String,
      required: true,
    },
    downloadUrl: {
      type: String,
      required: true,
    },
    shareId: {
      type: String,
      unique: true,
      index: true,
    },
    downloadCount: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    expiresAt: {
      type: Date,
      default: null,
    },
    metadata: {
      appName: String,
      version: String,
      buildNumber: String,
      platform: {
        type: String,
        enum: ["android", "ios"],
        default: "android",
      },
    },
    uploadedBy: {
      type: String,
      default: "anonymous",
    },
    ipAddress: String,
    userAgent: String,
  },
  {
    timestamps: true,
  }
);

// Indexes
fileSchema.index({ createdAt: -1 });
fileSchema.index({ fileType: 1, platform: 1 });
fileSchema.index({ expiresAt: 1 }, { sparse: true });

// Virtuals
fileSchema.virtual("sizeMB").get(function () {
  return (this.size / (1024 * 1024)).toFixed(2);
});

fileSchema.virtual("daysSinceUpload").get(function () {
  const now = new Date();
  const diffTime = Math.abs(now - this.createdAt);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// Methods
fileSchema.methods.incrementDownload = function () {
  this.downloadCount += 1;
  return this.save();
};

fileSchema.methods.isExpired = function () {
  if (!this.expiresAt) return false;
  return new Date() > this.expiresAt;
};

fileSchema.methods.deactivateIfExpired = function () {
  if (this.isExpired()) {
    this.isActive = false;
    return this.save();
  }
  return Promise.resolve(this);
};

// Pre-save middleware
fileSchema.pre("save", function (next) {
  // Generate shareId if not provided
  if (!this.shareId) {
    this.shareId = Math.random().toString(36).substr(2, 9);
  }

  // Ensure metadata object exists
  if (!this.metadata) {
    this.metadata = {};
  }

  // Set platform based on file type
  if (this.fileType === "apk" || this.fileType === "aab") {
    this.metadata.platform = "android";
  } else if (this.fileType === "ipa") {
    this.metadata.platform = "ios";
  }

  next();
});

module.exports = mongoose.model("File", fileSchema);
