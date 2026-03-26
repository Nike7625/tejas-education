import Link from 'next/link';

export default function Class12Page() {
  const parts = [
    {
      title: "Part 1 - Contemporary World Politics",
      hindiTitle: "समकालीन विश्व राजनीति",
      chapters: [
        { id: 1, name: "The Cold War Era", hindiName: "शीत युद्ध का दौर", link: "#" },
        { id: 2, name: "The End of Bipolarity", hindiName: "दो ध्रुवीयता का अंत", link: "#" },
        { id: 3, name: "US Hegemony in World Politics", hindiName: "समकालीन विश्व में अमेरिकी वर्चस्व", link: "#" },
      ]
    },
    {
      title: "Part 2 - Politics in India Since Independence",
      hindiTitle: "स्वतंत्रता के बाद भारत की राजनीति",
      chapters: [
        { id: 1, name: "Challenges of Nation Building", hindiName: "राष्ट्र निर्माण की चुनौतियाँ", link: "#" },
        { id: 2, name: "Era of One-Party Dominance", hindiName: "एक दल के प्रभुत्व का दौर", link: "#" },
        { id: 3, name: "Politics of Planned Development", hindiName: "नियोजित विकास की राजनीति", link: "#" },
      ]
    }
  ];

  return (
    <div className="page-container">
      {/* Header */}
      <section className="section" style={{ background: 'var(--surface2)', padding: '60px 0' }}>
         <div className="container text-center">
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', marginBottom: '16px' }}>
              Class 12 Political Science
            </h1>
            <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '18px' }}>
              Premium board exam focused notes with Assertion-Reason, Passages, and interactive chapter tests.
            </p>
         </div>
      </section>

      {/* Chapters Listing */}
      <section className="section">
        <div className="container">
          {parts.map((part, index) => (
            <div key={index} className="part-section" style={{ marginBottom: '60px' }}>
              <div className="part-header" style={{ marginBottom: '30px' }}>
                <h2 style={{ fontSize: '28px', color: 'var(--secondary-light)' }}>{part.title}</h2>
                <p className="text-muted" style={{ fontSize: '20px' }}>{part.hindiTitle}</p>
                <div className="divider" style={{ width: '40px', height: '3px', background: 'var(--gradient-secondary)' }}></div>
              </div>

              <div className="chapters-grid">
                {part.chapters.map((chapter) => (
                   <Link href={chapter.link} key={chapter.id} className="chapter-card glass-card">
                     <div className="chapter-number" style={{ border: '1px solid rgba(245, 158, 11, 0.3)' }}>Ch {chapter.id}</div>
                     <div className="chapter-info">
                       <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>{chapter.name}</h3>
                       <p className="text-muted" style={{ fontSize: '14px' }}>{chapter.hindiName}</p>
                     </div>
                     <div className="chapter-arrow" style={{ color: 'var(--secondary-light)' }}>➔</div>
                   </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        .chapters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .chapter-card {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
          transition: all 0.3s ease;
        }

        .chapter-card:hover {
          background: rgba(245, 158, 11, 0.1);
          border-color: rgba(245, 158, 11, 0.4);
        }

        .chapter-number {
          background: var(--surface2);
          color: var(--text-light);
          padding: 12px 16px;
          border-radius: var(--radius-md);
          font-weight: 700;
          font-size: 14px;
        }

        .chapter-info {
          flex-grow: 1;
        }

        .chapter-arrow {
          transition: transform 0.3s ease;
        }

        .chapter-card:hover .chapter-arrow {
          transform: translateX(5px);
        }
        
        .chapter-card[href="#"] {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .chapter-card[href="#"]:hover {
          background: var(--bg-card);
          border-color: var(--border);
          transform: none;
        }
      `}} />
    </div>
  );
}
