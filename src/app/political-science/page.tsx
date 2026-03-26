import Link from 'next/link';

export default function PoliticalSciencePage() {
  return (
    <div className="page-container">
      {/* Subject Header */}
      <section className="section" style={{ background: 'var(--surface2)', padding: '60px 0' }}>
         <div className="container text-center">
            <div className="badge badge-primary" style={{ marginBottom: '16px' }}>
              Subject Overview
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', marginBottom: '16px' }}>
              Political Science <span className="text-muted" style={{ fontWeight: 400 }}>/ राजनीति विज्ञान</span>
            </h1>
            <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '18px' }}>
              Master the concepts of Political Science with our expertly crafted NCERT notes designed specifically for Class 11 and Class 12.
            </p>
         </div>
      </section>

      {/* Class Selection */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: '50px' }}>
            <h2 style={{ fontSize: '30px', marginBottom: '16px' }}>Select Your Class</h2>
            <div className="divider" style={{ margin: '0 auto' }}></div>
          </div>

          <div className="class-grid">
            {/* Class 11 Card */}
            <div className="class-card glass-card">
              <div className="class-badge">Class 11</div>
              <h3 style={{ fontSize: '28px', marginBottom: '8px' }}>Political Science</h3>
              <p className="text-muted" style={{ marginBottom: '24px' }}>
                Covers Political Theory (राजनीतिक सिद्धांत) & Indian Constitution at Work (भारतीय संविधान का कार्य).
              </p>
              
              <div className="features-list">
                <div className="feature-row"><span>✓</span> NCERT Aligned</div>
                <div className="feature-row"><span>✓</span> Complete Chapter Notes</div>
                <div className="feature-row"><span>✓</span> MCQ & Assertion Tests</div>
              </div>

              <Link href="/political-science/class-11" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '30px' }}>
                Enter Class 11
              </Link>
            </div>

            {/* Class 12 Card */}
             <div className="class-card glass-card" style={{ border: '1px solid var(--secondary)' }}>
              <div className="class-badge" style={{ background: 'var(--gradient-secondary)' }}>Class 12</div>
              <h3 style={{ fontSize: '28px', marginBottom: '8px' }}>Political Science</h3>
              <p className="text-muted" style={{ marginBottom: '24px' }}>
                Covers Contemporary World Politics & Politics in India Since Independence.
              </p>
              
              <div className="features-list">
                <div className="feature-row"><span>✓</span> Board Exam Focused</div>
                <div className="feature-row"><span>✓</span> Passage-Based Q&A</div>
                <div className="feature-row"><span>✓</span> Practice Tests</div>
              </div>

              <Link href="/political-science/class-12" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '30px', background: 'var(--gradient-secondary)' }}>
                Enter Class 12
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        .class-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 40px;
          max-width: 900px;
          margin: 0 auto;
        }

        .class-card {
          padding: 40px;
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .class-badge {
          position: absolute;
          top: -15px;
          right: 30px;
          background: var(--gradient-primary);
          color: white;
          padding: 6px 16px;
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: 14px;
          box-shadow: var(--shadow-sm);
        }

        .features-list {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .feature-row {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text-light);
        }

        .feature-row span {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          background: rgba(16, 185, 129, 0.2);
          color: var(--accent);
          border-radius: 50%;
          font-size: 12px;
          font-weight: 800;
        }
      `}} />
    </div>
  );
}
