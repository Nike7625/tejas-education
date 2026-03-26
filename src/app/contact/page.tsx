export const metadata = {
  title: 'Contact Us | Tejas Education Point',
  description: 'Get in touch with Tejas Education Point for queries, support, or enrollment.',
};

export default function ContactPage() {
  return (
    <div className="container" style={{ paddingTop: '80px', paddingBottom: '80px', maxWidth: '900px' }}>
      <div className="animate-fade-in-up">
        <div className="badge badge-primary" style={{ marginBottom: '24px', display: 'inline-block' }}>
          Contact Us
        </div>
        <h1 style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 800, lineHeight: 1.1, marginBottom: '24px' }}>
          Get in <span className="gradient-text">Touch</span>
        </h1>
        <p style={{ fontSize: '20px', color: 'var(--text-muted)', marginBottom: '48px', maxWidth: '700px' }}>
          Have a question or need help? We are always here to assist you. Reach out to us via WhatsApp or call us directly.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', marginBottom: '48px' }}>
          {/* Phone */}
          <div className="glass-card" style={{ padding: '36px', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', marginBottom: '16px' }}>📞</div>
            <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>Call Us</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Available Mon-Sat, 9 AM – 7 PM</p>
            <a
              href="tel:+919312818687"
              className="btn-primary"
              style={{ display: 'inline-block', padding: '12px 28px', fontSize: '16px' }}
            >
              +91 93128 18687
            </a>
          </div>

          {/* WhatsApp */}
          <div className="glass-card" style={{ padding: '36px', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', marginBottom: '16px' }}>💬</div>
            <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>WhatsApp</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Chat with us for quick responses</p>
            <a
              href="https://wa.me/919312818687"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'inline-block', padding: '12px 28px', fontSize: '16px', background: 'linear-gradient(135deg, #25d366, #128c7e)' }}
            >
              Chat on WhatsApp
            </a>
          </div>

          {/* Location */}
          <div className="glass-card" style={{ padding: '36px', textAlign: 'center' }}>
            <div style={{ fontSize: '40px', marginBottom: '16px' }}>📍</div>
            <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>Location</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>West Delhi, India</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Online classes & materials available nationwide</p>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>
            Ready to Start Learning? <span className="gradient-text">Join Us Today!</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '28px', fontSize: '17px' }}>
            Message us on WhatsApp and get access to premium notes, tests, and more.
          </p>
          <a
            href="https://wa.me/919312818687"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: '16px 40px', fontSize: '18px' }}
          >
            Message Us Now
          </a>
        </div>
      </div>
    </div>
  );
}
