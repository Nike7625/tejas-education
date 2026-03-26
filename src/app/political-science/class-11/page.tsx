import Link from 'next/link';

export default function Class11Page() {
  const parts = [
    {
      title: "Part 1 - Political Theory",
      hindiTitle: "राजनीतिक सिद्धांत",
      chapters: [
        { id: 1, name: "Political Theory: An Introduction", hindiName: "राजनीतिक सिद्धांत: एक परिचय", link: "/political-science/class-11/part-1/chapter-1" },
        { id: 2, name: "Freedom", hindiName: "स्वतंत्रता", link: "#" },
        { id: 3, name: "Equality", hindiName: "समानता", link: "#" },
      ]
    },
    {
      title: "Part 2 - Indian Constitution at Work",
      hindiTitle: "भारतीय संविधान का कार्य",
      chapters: [
        { id: 1, name: "Constitution: Why and How?", hindiName: "संविधान: क्यों और कैसे?", link: "/political-science/class-11/part-2/chapter-1" },
        { id: 2, name: "Rights in the Indian Constitution", hindiName: "भारतीय संविधान में अधिकार", link: "#" },
        { id: 3, name: "Election and Representation", hindiName: "चुनाव और प्रतिनिधित्व", link: "#" },
      ]
    }
  ];

  return (
    <div className="page-container">
      {/* Header */}
      <section className="section" style={{ background: 'var(--surface2)', padding: '60px 0' }}>
         <div className="container text-center">
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', marginBottom: '16px' }}>
              Class 11 Political Science
            </h1>
            <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '18px' }}>
              Access comprehensive chapter notes, MCQs, and NCERT solutions structured exactly as per the textbook.
            </p>
         </div>
      </section>

      {/* Chapters Listing */}
      <section className="section">
        <div className="container">
          {parts.map((part, index) => (
            <div key={index} className="part-section" style={{ marginBottom: '60px' }}>
              <div className="part-header" style={{ marginBottom: '30px' }}>
                <h2 style={{ fontSize: '28px', color: 'var(--primary-light)' }}>{part.title}</h2>
                <p className="text-muted" style={{ fontSize: '20px' }}>{part.hindiTitle}</p>
                <div className="divider" style={{ width: '40px', height: '3px' }}></div>
              </div>

              <div className="chapters-grid">
                {part.chapters.map((chapter) => (
                   <Link href={chapter.link} key={chapter.id} className="chapter-card glass-card">
                     <div className="chapter-number">Ch {chapter.id}</div>
                     <div className="chapter-info">
                       <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>{chapter.name}</h3>
                       <p className="text-muted" style={{ fontSize: '14px' }}>{chapter.hindiName}</p>
                     </div>
                     <div className="chapter-arrow">➔</div>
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
          background: rgba(79, 70, 229, 0.1);
          border-color: rgba(79, 70, 229, 0.4);
        }

        .chapter-number {
          background: var(--surface2);
          color: var(--text-light);
          padding: 12px 16px;
          border-radius: var(--radius-md);
          font-weight: 700;
          font-size: 14px;
          border: 1px solid var(--border);
        }

        .chapter-info {
          flex-grow: 1;
        }

        .chapter-arrow {
          color: var(--text-muted);
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .chapter-card:hover .chapter-arrow {
          color: var(--primary-light);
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
