import Link from 'next/link';

export const metadata = {
  title: 'About Us | Tejas Education Point',
  description: 'Learn about Tejas Education Point — A Place of Knowledge for Class 11 & 12 students.',
};

export default function AboutPage() {
  return (
    <div className="container" style={{ paddingTop: '80px', paddingBottom: '80px', maxWidth: '900px' }}>
      <div className="animate-fade-in-up">
        <div className="badge badge-primary" style={{ marginBottom: '24px', display: 'inline-block' }}>
          About Us
        </div>
        <h1 style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 800, lineHeight: 1.1, marginBottom: '24px' }}>
          Tejas <span className="gradient-text">Education Point</span>
        </h1>
        <p style={{ fontSize: '20px', color: 'var(--text-muted)', marginBottom: '48px', maxWidth: '700px' }}>
          "A Place of Knowledge" — Helping students achieve excellence in Class 11 & 12 with NCERT-aligned content.
        </p>

        <div className="glass-card" style={{ padding: '40px', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '26px', marginBottom: '16px' }}>Our Mission</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '17px' }}>
            At Tejas Education Point, our mission is to provide high-quality, comprehensive, and affordable study materials to every student preparing for board exams. We believe every student deserves access to premium education, regardless of their background.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '40px', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '26px', marginBottom: '16px' }}>What We Offer</h2>
          <ul style={{ color: 'var(--text-muted)', lineHeight: 2, fontSize: '17px', paddingLeft: '20px' }}>
            <li>Chapter-wise NCERT-aligned Notes</li>
            <li>MCQ Questions & Answers</li>
            <li>Source / Passage-Based Q&A</li>
            <li>Practical-Based Q&A</li>
            <li>Assertion and Reason Q&A</li>
            <li>Chapter Tests & Practice Papers</li>
            <li>Downloadable PDF Notes</li>
          </ul>
        </div>

        <div className="glass-card" style={{ padding: '40px', marginBottom: '48px' }}>
          <h2 style={{ fontSize: '26px', marginBottom: '16px' }}>Subjects Covered</h2>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <span className="badge badge-primary">Political Science</span>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.07)', color: 'var(--text-muted)', border: '1px solid var(--border)', padding: '6px 16px', borderRadius: '40px' }}>History (Coming Soon)</span>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.07)', color: 'var(--text-muted)', border: '1px solid var(--border)', padding: '6px 16px', borderRadius: '40px' }}>Geography (Coming Soon)</span>
          </div>
        </div>

        <Link href="/" className="btn-primary" style={{ padding: '14px 32px', fontSize: '16px' }}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
