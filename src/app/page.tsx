import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="hero-text-card glass-card animate-fade-in-up">
            <div className="badge badge-primary" style={{ marginBottom: '24px', display: 'inline-block' }}>
              🏆 World Class Education
            </div>
            <h1 className="hero-title">
              Empowering Your Future with <br />
              <span className="gradient-text">Premium Knowledge</span>
            </h1>
            <p className="hero-desc text-muted">
              Tejas Education Point brings you expertly crafted notes, tests, and study materials exactly aligned with the NCERT syllabus for Class 11 &amp; 12.
            </p>
            <div className="hero-actions">
              <Link href="/political-science" className="btn-primary" style={{ padding: '16px 32px', fontSize: '18px' }}>
                Start Learning Now
              </Link>
              <Link href="#subjects" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '18px' }}>
                Explore Subjects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Download Notes CTA Section */}
      <section className="section download-section" style={{ position: 'relative', zIndex: 10 }}>
        <div className="container">
          <div className="download-card glass-card">
            <div className="download-icon">📥</div>
            <div className="download-text">
              <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>Download Free <span className="gradient-text">Study Notes</span></h2>
              <p className="text-muted" style={{ fontSize: '16px', maxWidth: '500px' }}>
                Premium NCERT-aligned notes for Class 11 &amp; 12 Political Science. Download chapter-wise PDFs for free — anytime, anywhere.
              </p>
            </div>
            <div className="download-actions">
              <Link href="/political-science/class-11" className="btn-primary">
                Class 11 Notes ↓
              </Link>
              <Link href="/political-science/class-12" className="btn-secondary">
                Class 12 Notes ↓
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section id="subjects" className="section">
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: '60px' }}>
            <h2 style={{ fontSize: '36px', marginBottom: '16px' }}>Our Core <span className="gradient-text-amber">Subjects</span></h2>
            <div className="divider" style={{ margin: '0 auto 24px auto' }}></div>
            <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>Select your subject to access world-class notes, MCQs, and tests.</p>
          </div>

          <div className="subjects-grid">
            {/* Political Science Card */}
            <Link href="/political-science" className="subject-card glass-card">
              <div className="subject-icon" style={{ background: 'var(--gradient-primary)' }}>
                🏛️
              </div>
              <h3>Political Science</h3>
              <p className="text-muted">राजनीति विज्ञान</p>
              <div style={{ marginTop: '20px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span className="badge badge-primary">Class 11</span>
                <span className="badge badge-amber">Class 12</span>
                <span className="badge badge-green">NCERT</span>
              </div>
              <div className="card-arrow text-light">➔</div>
            </Link>

            {/* Coming Soon */}
            <div className="subject-card glass-card" style={{ opacity: 0.6, cursor: 'not-allowed' }}>
              <div className="subject-icon" style={{ background: 'var(--gradient-secondary)' }}>📜</div>
              <h3>History</h3>
              <p className="text-muted">Coming Soon</p>
            </div>

            <div className="subject-card glass-card" style={{ opacity: 0.6, cursor: 'not-allowed' }}>
              <div className="subject-icon" style={{ background: 'var(--gradient-accent)' }}>🌍</div>
              <h3>Geography</h3>
              <p className="text-muted">Coming Soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ background: 'var(--surface2)' }}>
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: '60px' }}>
            <h2 style={{ fontSize: '36px', marginBottom: '16px' }}>Why Choose <span className="gradient-text">Tejas?</span></h2>
            <div className="divider" style={{ margin: '0 auto 24px auto' }}></div>
          </div>
          <div className="features-grid">
            <div className="feature-item glass-card">
              <div className="feature-icon">📚</div>
              <h4>NCERT Aligned</h4>
              <p className="text-muted">Content strictly structured according to the latest CBSE/NCERT curriculum.</p>
            </div>
            <div className="feature-item glass-card">
              <div className="feature-icon">📝</div>
              <h4>Complete Notes</h4>
              <p className="text-muted">Detailed summaries, passage questions, and assertion-reason exercises.</p>
            </div>
            <div className="feature-item glass-card">
              <div className="feature-icon">✅</div>
              <h4>Chapter Tests</h4>
              <p className="text-muted">Evaluate your learning with premium chapter-level assessments.</p>
            </div>
            <div className="feature-item glass-card">
              <div className="feature-icon">📥</div>
              <h4>Free Downloads</h4>
              <p className="text-muted">Download chapter-wise PDF notes for offline study — completely free.</p>
            </div>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        .hero-section {
          padding: 120px 0 120px 0;
          text-align: center;
          position: relative;
          background-image: url('/hero-banner.jpg');
          background-size: contain;
          background-position: center top;
          background-repeat: no-repeat;
          min-height: 90vh;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }
        .hero-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(to bottom, rgba(10, 10, 26, 0.2) 0%, rgba(10, 10, 26, 0.6) 40%, rgba(10, 10, 26, 1) 100%);
          z-index: 1;
        }
        .hero-content {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: center;
        }
        .hero-text-card {
           max-width: 1200px;
           width: 100%;
           padding: 50px 40px;
           background: rgba(10, 10, 26, 0.4);
           border: 1px solid rgba(255, 255, 255, 0.1);
           border-radius: var(--radius-xl);
           box-shadow: 0 20px 40px rgba(0,0,0,0.5);
           backdrop-filter: blur(4px);
           -webkit-backdrop-filter: blur(4px);
           margin-top: 15vw;
        }
        .hero-title {
          font-size: clamp(40px, 8vw, 72px);
          margin-bottom: 24px;
          line-height: 1.1;
        }
        .hero-desc {
          font-size: clamp(16px, 2vw, 20px);
          max-width: 700px;
          margin: 0 auto 40px auto;
        }
        .hero-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }
        .hero-image-wrapper {
          border-radius: var(--radius-xl);
          overflow: hidden;
          border: 1px solid var(--border);
          box-shadow: var(--shadow-lg), var(--shadow-glow);
          max-height: 450px;
        }
        .hero-banner-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Download Section */
        .download-section {
          padding: 40px 0;
        }
        .download-card {
          padding: 40px 50px;
          display: flex;
          align-items: center;
          gap: 40px;
          background: linear-gradient(135deg, rgba(79,70,229,0.12), rgba(124,58,237,0.08));
          border: 1px solid rgba(79,70,229,0.25);
          flex-wrap: wrap;
        }
        .download-icon {
          font-size: 60px;
          flex-shrink: 0;
        }
        .download-text {
          flex-grow: 1;
        }
        .download-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          flex-shrink: 0;
        }

        /* Subjects Grid */
        .subjects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }
        .subject-card {
          padding: 30px;
          position: relative;
          overflow: hidden;
          text-align: left;
        }
        .subject-icon {
          width: 60px;
          height: 60px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          margin-bottom: 20px;
        }
        .subject-card h3 { font-size: 24px; margin-bottom: 8px; }
        .card-arrow {
          position: absolute;
          bottom: 30px;
          right: 30px;
          font-size: 24px;
          transition: transform 0.3s ease, color 0.3s ease;
        }
        .subject-card:hover .card-arrow {
          transform: translateX(10px);
          color: var(--primary-light);
        }

        /* Features Grid */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 30px;
        }
        .feature-item {
          padding: 30px;
          text-align: center;
        }
        .feature-icon { font-size: 40px; margin-bottom: 16px; }
        .feature-item h4 { font-size: 20px; margin-bottom: 12px; }

        @media (max-width: 768px) {
          .download-card {
            flex-direction: column;
            align-items: flex-start;
            padding: 30px;
          }
        }
      `}} />
    </div>
  );
}
