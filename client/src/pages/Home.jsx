
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <header className="home-header">
        <Link to="/" className="home-logo">
          Campus<span>Fix</span>
        </Link>

        <nav className="home-nav">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <Link to="/login" className="nav-login">Login</Link>
          <Link to="/register" className="btn btn-primary">
            Get Started
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-tag">SMART CAMPUS. BETTER EXPERIENCE.</span>

            <h1>
              A Better Way to
              <span> Fix Campus Problems.</span>
            </h1>

            <p>
              Report campus issues, track complaint progress, and stay
              informed. CampusFix makes campus maintenance simpler,
              faster, and more transparent.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary">
                Report an Issue →
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Explore Dashboard
              </Link>
            </div>

            <div className="hero-note">
              <span>✓</span> Easy reporting
              <span>✓</span> Real-time tracking
              <span>✓</span> Transparent updates
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-card-header">
                <div>
                  <span className="visual-label">COMPLAINT OVERVIEW</span>
                  <h3>Issue Tracking</h3>
                </div>
                <span className="visual-icon">📋</span>
              </div>

              <div className="issue-item">
                <div className="issue-icon">💡</div>
                <div className="issue-details">
                  <strong>Classroom Lighting</strong>
                  <small>Electrical · Block A</small>
                </div>
                <span className="status-badge status-pending">Pending</span>
              </div>

              <div className="issue-item">
                <div className="issue-icon">🌐</div>
                <div className="issue-details">
                  <strong>Wi-Fi Connectivity</strong>
                  <small>Internet · Library</small>
                </div>
                <span className="status-badge status-progress">In Progress</span>
              </div>

              <div className="issue-item">
                <div className="issue-icon">🚰</div>
                <div className="issue-details">
                  <strong>Water Leakage</strong>
                  <small>Plumbing · Hostel</small>
                </div>
                <span className="status-badge status-resolved">Resolved</span>
              </div>

              <div className="visual-footer">
                <span>CampusFix</span>
                <span>Every issue matters.</span>
              </div>
            </div>
            <div className="hero-decoration"></div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span>WHY CAMPUSFIX?</span>
            <h2>Everything your campus needs</h2>
            <p>A simple platform connecting students and campus administrators.</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📝</div>
              <h3>Easy Complaint Reporting</h3>
              <p>Submit campus issues with descriptions, categories, and locations.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Track Progress</h3>
              <p>Monitor complaints and see status updates as issues are addressed.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚙️</div>
              <h3>Admin Management</h3>
              <p>Give administrators a central place to manage and resolve complaints.</p>
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <h2>Building a better campus, one report at a time.</h2>
          <p>
            CampusFix brings students and administrators together to make
            campus issue management more organized and accountable.
          </p>
          <Link to="/register" className="btn btn-primary">
            Get Started Today →
          </Link>
        </section>
      </main>

      <footer className="home-footer">
        <Link to="/" className="home-logo">
          Campus<span>Fix</span>
        </Link>
        <p>Making campus life better, together.</p>
        <small>© 2026 CampusFix. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default Home;
