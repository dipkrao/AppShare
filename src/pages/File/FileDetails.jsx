import { useParams } from "react-router-dom";
import { useState } from "react";

export default function FileDetails() {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    const linkUrl = `https://appshare.com/f/${id}`;

    try {
      await navigator.clipboard.writeText(linkUrl);
      setCopied(true);

      // Reset the copied state after 2 seconds
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = linkUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);

      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  };

  return (
    <div className="file-details-container">
      <div className="file-header">
        <div className="container">
          <h1 className="file-title">File Details</h1>
          <p className="file-subtitle">View and manage your shared app build</p>
        </div>
      </div>

      <div className="file-content">
        <div className="container">
          <div className="file-info-card">
            <div className="file-header-info">
              <div className="file-icon">📱</div>
              <div className="file-details">
                <h2>App Build</h2>
                <p className="file-id">ID: {id}</p>
                <div className="file-status">
                  <span className="status-badge status-success">Ready</span>
                </div>
              </div>
            </div>

            <div className="file-actions">
              <button className="btn btn-primary">
                <svg
                  className="btn-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download
              </button>
              <button className="btn btn-secondary">
                <svg
                  className="btn-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                  />
                </svg>
                Share
              </button>
            </div>
          </div>

          <div className="file-metadata">
            <h3>File Information</h3>
            <div className="metadata-grid">
              <div className="metadata-item">
                <span className="metadata-label">File Type</span>
                <span className="metadata-value">APK</span>
              </div>
              <div className="metadata-item">
                <span className="metadata-label">File Size</span>
                <span className="metadata-value">15.2 MB</span>
              </div>
              <div className="metadata-item">
                <span className="metadata-label">Upload Date</span>
                <span className="metadata-value">Dec 15, 2024</span>
              </div>
              <div className="metadata-item">
                <span className="metadata-label">Downloads</span>
                <span className="metadata-value">0</span>
              </div>
            </div>
          </div>

          <div className="file-links">
            <h3>Share Links</h3>
            <div className="link-item">
              <div className="link-info">
                <span className="link-label">Direct Download</span>
                <span className="link-url">https://appshare.com/f/{id}</span>
              </div>
              <button
                className={`btn ${
                  copied ? "btn-success" : "btn-secondary"
                } btn-small`}
                onClick={handleCopyLink}
              >
                {copied ? (
                  <>
                    <svg
                      className="btn-icon"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg
                      className="btn-icon"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
