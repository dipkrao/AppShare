import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="gradient-text">AppShare</span>
            </h1>
            <h2 className="hero-subtitle">
              Share Your App With <span className="highlight">No Limits!</span>
            </h2>
            <p className="hero-description">
              Upload and share .apk, .aab and .ipa builds with your team,
              clients, or beta testers. Simple, fast, and secure file sharing
              for mobile app development.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/upload">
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
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                Upload Build
              </Link>
              <Link className="btn btn-secondary" to="/files">
                View Files
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="floating-card">
              <div className="card-icon">📱</div>
              <div className="card-content">
                <div className="card-title">App Build</div>
                <div className="card-subtitle">Ready to share</div>
              </div>
            </div>
            <div className="floating-card floating-card-2">
              <div className="card-icon">🔗</div>
              <div className="card-content">
                <div className="card-title">Share Link</div>
                <div className="card-subtitle">Generated</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose AppShare?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Lightning Fast</h3>
              <p>
                Upload and share your app builds in seconds with our optimized
                infrastructure.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure & Private</h3>
              <p>
                Your files are encrypted and protected. Only people with the
                link can access them.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Multi-Platform</h3>
              <p>
                Support for Android (.apk, .aab) and iOS (.ipa) builds in one
                place.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌐</div>
              <h3>Global CDN</h3>
              <p>Fast downloads worldwide with our content delivery network.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Analytics</h3>
              <p>Track downloads and monitor usage with detailed analytics.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>No Registration</h3>
              <p>Start sharing immediately without creating an account.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Share Your App?</h2>
            <p>
              Join thousands of developers who trust AppShare for their app
              distribution needs.
            </p>
            <Link className="btn btn-primary btn-large" to="/upload">
              Get Started Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
