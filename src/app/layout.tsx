import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Tejas Education Point | World Class Education',
  description: 'A leading educational institute offering high-quality notes, tests, and study materials for Class 11 and 12 students. NCERT aligned.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>

        <header className="header">
          <div className="container header-content">
            <Link href="/" className="logo">
              <span className="logo-icon">T</span>
              <span className="logo-text">Tejas <span className="gradient-text">Education</span> Point</span>
            </Link>
            <nav className="nav-links">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/political-science" className="nav-link nav-link-active">Political Science</Link>
              <Link href="/about" className="nav-link">About Us</Link>
              <Link href="/contact" className="nav-link">Contact</Link>
            </nav>
            <a href="https://wa.me/919312818687" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '8px 20px', fontSize: '14px' }}>
              Message Us
            </a>
          </div>
        </header>

        <main className="main-content">
          {children}
        </main>

        <footer className="footer section">
          <div className="container footer-content">
            <div className="footer-brand">
              <Link href="/" className="logo">
                <span className="logo-icon">T</span>
                <span className="logo-text">Tejas <span className="gradient-text">Education</span> Point</span>
              </Link>
              <p className="footer-desc text-muted">A Place of Knowledge. We provide the highest quality study material for students perfectly aligned with the latest NCERT syllabus.</p>
            </div>
            
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/political-science">Class 11 &amp; 12</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
            
            <div className="footer-contact">
              <h4>Contact Info</h4>
              <p className="text-muted">West Delhi, India</p>
              <p className="text-muted">📞 +91 93128 18687</p>
              <a href="https://wa.me/919312818687" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ marginTop: '16px' }}>
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="text-muted">© {new Date().getFullYear()} Tejas Education Point. All rights reserved.</p>
          </div>
        </footer>

        {/* Floating WhatsApp Widget */}
        <a 
          href="https://wa.me/919312818687" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="whatsapp-float"
          aria-label="Chat with us on WhatsApp"
        >
          <svg viewBox="0 0 32 32" width="32" height="32" fill="white">
            <path d="M16.035 2.146c-7.662 0-13.89 6.223-13.89 13.886 0 2.454.636 4.85 1.847 6.969L2 30l7.155-1.884c2.054 1.127 4.372 1.718 6.75 1.718h.005c7.66 0 13.886-6.223 13.886-13.883 0-3.71-1.444-7.2-4.067-9.825-2.624-2.626-6.116-4.072-9.834-4.072zM16.035 27.27h-.003c-2.072 0-4.103-.556-5.88-1.612l-.422-.25-4.363 1.144 1.166-4.25-.274-.436A11.458 11.458 0 0 1 4.5 16.032c0-6.31 5.14-11.453 11.454-11.453 3.058 0 5.934 1.194 8.096 3.356 2.162 2.164 3.352 5.042 3.352 8.102.002 6.313-5.138 11.455-11.452 11.455zm6.28-8.586c-.344-.173-2.037-1.008-2.352-1.123-.314-.114-.543-.173-.77.173-.23.344-.888 1.123-1.088 1.352-.2.23-.404.258-.748.085-1.614-.8-3.14-1.896-4.374-3.146-.902-.916-1.574-2.043-1.954-3.25-.116-.316-.075-.494.097-.665.156-.156.344-.403.516-.605.172-.204.23-.346.344-.576.115-.23.057-.432-.028-.605-.086-.173-.77-1.86-1.056-2.544-.28-.667-.56-.576-.77-.587-.197-.01-.426-.01-.656-.01-.23 0-.602.086-.917.432-.315.346-1.203 1.176-1.203 2.87 0 1.693 1.233 3.33 1.405 3.56.172.23 2.427 3.705 5.884 5.2.825.356 1.468.57 1.97.73 827.26 2.628.232 3.197-.282 3.197-.8s.66-1.728.46-1.896c-.206-.168-.78-.282-1.464-.627z"/>
          </svg>
        </a>

        <style dangerouslySetInnerHTML={{__html: `
          .header {
            position: sticky;
            top: 0;
            z-index: 100;
            background: rgba(10, 10, 26, 0.8);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border-bottom: 1px solid var(--border);
            padding: 16px 0;
          }
          
          .header-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          
          .logo {
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 24px;
            font-weight: 800;
            letter-spacing: -0.03em;
          }
          
          .logo-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            background: var(--gradient-primary);
            border-radius: var(--radius-md);
            color: white;
            font-size: 20px;
            box-shadow: var(--shadow-glow);
          }
          
          .nav-links {
            display: flex;
            gap: 32px;
          }
          
          .nav-link {
            font-weight: 500;
            color: var(--text-light);
            transition: color 0.3s ease;
            position: relative;
          }
          
          .nav-link:hover {
            color: white;
          }
          
          .nav-link-active {
            color: white;
            font-weight: 600;
          }
          
          .nav-link-active::after {
            content: '';
            position: absolute;
            bottom: -6px;
            left: 0;
            width: 100%;
            height: 2px;
            background: var(--gradient-primary);
            border-radius: 2px;
          }
          
          .main-content {
            min-height: calc(100vh - 80px);
          }
          
          .footer {
            background: var(--surface);
            border-top: 1px solid var(--border);
            margin-top: 80px;
            padding: 60px 0 20px 0;
          }
          
          .footer-content {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr;
            gap: 40px;
            margin-bottom: 40px;
          }
          
          .footer-desc {
            margin-top: 16px;
            max-width: 400px;
          }
          
          .footer-links h4, .footer-contact h4 {
            margin-bottom: 20px;
            font-size: 18px;
            color: white;
          }
          
          .footer-links ul {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
          
          .footer-links a {
            color: var(--text-muted);
            transition: color 0.3s ease;
          }
          
          .footer-links a:hover {
            color: var(--primary-light);
            text-decoration: underline;
          }
          
          .footer-bottom {
            text-align: center;
            padding-top: 20px;
            border-top: 1px solid var(--border);
          }
          
          .whatsapp-float {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            background-color: #25d366;
            color: #FFF;
            border-radius: 50px;
            text-align: center;
            font-size: 30px;
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
          }
          
          .whatsapp-float:hover {
            transform: scale(1.1);
            box-shadow: 0 8px 30px rgba(37, 211, 102, 0.6);
          }
          
          @media (max-width: 768px) {
            .nav-links { display: none; }
            .footer-content { grid-template-columns: 1fr; }
          }
        `}} />
      </body>
    </html>
  );
}
