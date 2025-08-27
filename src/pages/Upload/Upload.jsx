import FileDropzone from "../../components/upload/FileDropzone";

export default function Upload() {
  return (
    <div className="upload-container">
      <div className="upload-header">
        <div className="container">
          <h1 className="upload-title">Upload Your App Build</h1>
          <p className="upload-subtitle">
            Share your mobile app builds with your team, clients, or beta
            testers
          </p>
          <div className="supported-formats">
            <span className="format-badge">📱 APK</span>
            <span className="format-badge">📦 AAB</span>
            <span className="format-badge">🍎 IPA</span>
          </div>
        </div>
      </div>

      <div className="upload-content">
        <div className="container">
          <div className="upload-card">
            <FileDropzone />
          </div>

          <div className="upload-info">
            <h3>How it works</h3>
            <div className="steps-grid">
              <div className="step">
                <div className="step-number">1</div>
                <h4>Upload</h4>
                <p>Drag & drop your app build file or click to browse</p>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <h4>Process</h4>
                <p>We'll validate and prepare your file for sharing</p>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <h4>Share</h4>
                <p>Get a secure link to share with anyone</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
