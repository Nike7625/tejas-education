"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function ChapterPage() {
  const [activeTab, setActiveTab] = useState('summary');

  const tabs = [
    { id: 'summary', name: 'Chapter Summary' },
    { id: 'mcq', name: 'MCQ Q&A' },
    { id: 'passage', name: 'Passage Based' },
    { id: 'practical', name: 'Practical Based' },
    { id: 'assertion', name: 'Assertion & Reason' },
    { id: 'test', name: 'Chapter Test' },
  ];

  return (
    <div className="page-container">
      {/* Chapter Overview Header */}
      <section className="section" style={{ background: 'var(--surface2)', padding: '40px 0' }}>
         <div className="container">
           <Link href="/political-science/class-11" className="back-link">
             ← Back to Class 11
           </Link>
           <div className="badge badge-primary" style={{ margin: '16px 0' }}>
             Part 1 - Political Theory
           </div>
           
           <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: '8px' }}>
             Chapter 1 - Political Theory: An Introduction
           </h1>
           <p className="text-muted" style={{ fontSize: '20px', marginBottom: '24px' }}>
             राजनीतिक सिद्धांत: एक परिचय
           </p>

           {/* Custom Tab Navigation */}
           <div className="tabs-container">
             <div className="tabs-scroll">
               {tabs.map((tab) => (
                 <button
                   key={tab.id}
                   className={`tab-btn ${activeTab === tab.id ? 'tab-btn-active' : ''}`}
                   onClick={() => setActiveTab(tab.id)}
                 >
                   {tab.name}
                 </button>
               ))}
             </div>
           </div>
         </div>
      </section>

      {/* Tab Content Area */}
      <section className="section" style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="glass-card" style={{ padding: '40px' }}>
            
            {activeTab === 'summary' && (
              <div className="tab-content animate-fade-in-up">
                <h2 style={{ marginBottom: '20px', color: 'var(--primary-light)' }}>Chapter Summary</h2>
                <div className="content-text">
                  <p>Political theory examines the basic principles that shape governments and laws. It provides the foundation for evaluating concepts like freedom, equality, and justice.</p>
                  <p>In this chapter, we explore:</p>
                  <ul>
                    <li>What is politics? (राजनीति क्या है?)</li>
                    <li>What do we study in political theory? (राजनीतिक सिद्धांत में हम क्या पढ़ते हैं?)</li>
                    <li>Putting political theory to practice.</li>
                    <li>Why should we study political theory? (हमें राजनीतिक सिद्धांत क्यों पढ़ना चाहिए?)</li>
                  </ul>
                  <div className="placeholder-box">
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                      [Full high-quality content provided by Admin will be pasted here]
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'mcq' && (
              <div className="tab-content animate-fade-in-up">
                <h2 style={{ marginBottom: '20px', color: 'var(--secondary-light)' }}>MCQ Questions & Answers</h2>
                <div className="mcq-grid">
                  <div className="q-card">
                    <p className="q-text"><strong>Q1.</strong> Which of the following is NOT a core concept of political theory?</p>
                    <div className="options">
                      <div className="option">A) Equality</div>
                      <div className="option option-correct">B) Chemistry</div>
                      <div className="option">C) Justice</div>
                      <div className="option">D) Freedom</div>
                    </div>
                    <div className="ans-box">Answer: B</div>
                  </div>
                  
                  <div className="q-card">
                    <p className="q-text"><strong>Q2.</strong> Who said "Man is by nature a political animal"?</p>
                    <div className="options">
                      <div className="option">A) Plato</div>
                      <div className="option option-correct">B) Aristotle</div>
                      <div className="option">C) Socrates</div>
                      <div className="option">D) Karl Marx</div>
                    </div>
                    <div className="ans-box">Answer: B</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'passage' && (
              <div className="tab-content animate-fade-in-up">
                <h2 style={{ marginBottom: '20px', color: 'var(--accent-light)' }}>Source / Passage-Based Q&A</h2>
                <div className="passage-box">
                  <p className="passage-text">
                    "Political theory deals with the ideas and principles that shape Constitutions, 
                    governments and social life in a systematic manner. It clarifies the meaning of 
                    concepts such as freedom, equality, justice, democracy, secularism and so on."
                  </p>
                  
                  <div className="q-card" style={{ marginTop: '20px', background: 'transparent', border: 'none', padding: 0 }}>
                    <p className="q-text"><strong>Q1.</strong> What does political theory deal with?</p>
                    <p className="text-light"><strong>Ans:</strong> It deals with the ideas and principles that shape Constitutions, governments, and social life systematically.</p>
                  </div>
                  
                  <div className="q-card" style={{ marginTop: '20px', background: 'transparent', border: 'none', padding: 0 }}>
                    <p className="q-text"><strong>Q2.</strong> Name two concepts whose meaning is clarified by political theory.</p>
                    <p className="text-light"><strong>Ans:</strong> Freedom and Equality (or Justice, Democracy, Secularism).</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'practical' && (
               <div className="tab-content animate-fade-in-up">
                <h2 style={{ marginBottom: '20px', color: '#f472b6' }}>Practical-Based Q&A</h2>
                 <p className="text-muted" style={{ marginBottom: '20px' }}>Application level questions based on real-world scenarios.</p>
                 <div className="q-card">
                    <p className="q-text"><strong>Scenario:</strong> A school ensures that boys and girls both get equal opportunities to participate in sports.</p>
                    <p className="q-text" style={{ marginTop: '10px' }}><strong>Q:</strong> Which political theory concept is being applied here?</p>
                    <div className="ans-box" style={{ marginTop: '10px' }}>Answer: Equality (समानता)</div>
                 </div>
               </div>
            )}

            {activeTab === 'assertion' && (
              <div className="tab-content animate-fade-in-up">
                <h2 style={{ marginBottom: '20px', color: '#c084fc' }}>Assertion and Reason Questions</h2>
                <div className="q-card">
                  <p className="q-text"><strong>Assertion (A):</strong> Political science is only about studying the government.</p>
                  <p className="q-text"><strong>Reason (R):</strong> Political theory helps us understand the principles like justice and liberty.</p>
                  <div className="options" style={{ marginTop: '16px' }}>
                    <div className="option">A) Both A and R are true, R is correct explanation of A</div>
                    <div className="option">B) Both A and R are true, R is NOT the correct explanation of A</div>
                    <div className="option option-correct">C) A is false but R is true</div>
                    <div className="option">D) A is true but R is false</div>
                  </div>
                  <div className="ans-box">Answer: C (Political science studies more than just government, it includes society, power, and citizens).</div>
                </div>
              </div>
            )}

            {activeTab === 'test' && (
              <div className="tab-content animate-fade-in-up">
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ fontSize: '60px', marginBottom: '16px' }}>🏆</div>
                  <h2 style={{ marginBottom: '16px' }}>Chapter 1 Final Test</h2>
                  <p className="text-muted" style={{ marginBottom: '30px', maxWidth: '500px', margin: '0 auto 30px auto' }}>
                    Ready to test your knowledge on Political Theory? This test includes mixed questions from across the chapter.
                  </p>
                  <button className="btn-primary" style={{ padding: '16px 40px', fontSize: '18px' }}>
                    Start Test Now
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        .back-link {
          color: var(--text-muted);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: color 0.3s ease;
          font-weight: 500;
        }

        .back-link:hover {
          color: white;
        }

        .tabs-container {
          margin-top: 30px;
          border-bottom: 1px solid var(--border);
        }

        .tabs-scroll {
          display: flex;
          overflow-x: auto;
          gap: 10px;
          padding-bottom: 2px;
          /* Hide scrollbar */
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .tabs-scroll::-webkit-scrollbar {
          display: none;
        }

        .tab-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          padding: 12px 24px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          border-bottom: 3px solid transparent;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: inherit;
        }

        .tab-btn:hover {
          color: var(--text);
          background: rgba(255, 255, 255, 0.03);
          border-radius: 8px 8px 0 0;
        }

        .tab-btn-active {
          color: var(--primary-light);
          border-bottom: 3px solid var(--primary-light);
          background: rgba(79, 70, 229, 0.1);
          border-radius: 8px 8px 0 0;
        }

        .tab-icon {
          font-size: 20px;
        }

        /* Content Styling */
        .content-text p {
          margin-bottom: 16px;
          font-size: 16px;
          color: var(--text-light);
        }

        .content-text ul {
          margin-left: 24px;
          margin-bottom: 24px;
          color: var(--text-light);
        }

        .content-text li {
          margin-bottom: 8px;
        }

        .placeholder-box {
          border: 1px dashed var(--border);
          padding: 30px;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.02);
          margin-top: 30px;
        }

        /* Question Cards */
        .mcq-grid {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .q-card {
          background: rgba(10, 10, 26, 0.5);
          border: 1px solid var(--border);
          padding: 24px;
          border-radius: var(--radius-md);
        }

        .q-text {
          font-size: 18px;
          margin-bottom: 16px;
          color: white;
        }

        .options {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 16px;
        }

        .option {
          padding: 12px 16px;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.02);
          transition: all 0.2s;
        }

        .option-correct {
          border-color: rgba(16, 185, 129, 0.5);
          background: rgba(16, 185, 129, 0.1);
          color: var(--accent-light);
        }

        .ans-box {
          padding: 12px 16px;
          background: rgba(255, 255, 255, 0.05);
          border-left: 4px solid var(--primary);
          border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
          color: var(--text-light);
        }

        .passage-box {
          background: rgba(10, 10, 26, 0.5);
          border-left: 4px solid var(--accent);
          padding: 24px;
          border-radius: 0 var(--radius-md) var(--radius-md) 0;
        }
        
        .passage-text {
          font-style: italic;
          color: white;
          font-size: 18px;
          line-height: 1.8;
          margin-bottom: 0;
        }
      `}} />
    </div>
  );
}
