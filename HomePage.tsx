import React, { useEffect, useState } from 'react';

interface HomePageProps {
  navigateToPage: (page: string) => void;
}

/* Two-tone ElevatEd Nexus product name */
const ElevatEdNexus = () => (
  <><span style={{ color: 'var(--text-primary)' }}>Elevat</span><span style={{ color: 'var(--primary-blue)' }}>Ed</span><span style={{ color: 'var(--text-primary)' }}> Nexus</span></>
);

const triviaImages = [
  { src: '/Trivia Gameplay 1.png', alt: 'AI Trivia Professor - Topic Selection' },
  { src: '/Trivia Gameplay 2.png', alt: 'AI Trivia Professor - Question Screen' },
  { src: '/Trivia Gameplay 3.png', alt: 'AI Trivia Professor - AI Evaluation' },
  { src: '/Trivia Gameplay 4.png', alt: 'AI Trivia Professor - Multiplayer Mode' },
  { src: '/Trivia Gameplay 5.png', alt: 'AI Trivia Professor - Game Modes' },
  { src: '/Trivia Gameplay 6.png', alt: 'AI Trivia Professor - Results Screen' },
  { src: '/Trivia Gameplay 7.png', alt: 'AI Trivia Professor - Leaderboard' }
];

const HomePage: React.FC<HomePageProps> = ({ navigateToPage }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const prevImage = () => setLightboxIndex((prev) => (prev === 0 ? triviaImages.length - 1 : prev - 1));
  const nextImage = () => setLightboxIndex((prev) => (prev === triviaImages.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).style.animation = 'slide-in-up 0.6s ease-out forwards';
        }
      });
    }, observerOptions);

    const elementsToObserve = document.querySelectorAll('.feature, .card, .product-highlight-grid, .partner-card, .founder-card, .feature-card');
    elementsToObserve.forEach(el => {
      observer.observe(el);
    });

    return () => {
      elementsToObserve.forEach(el => {
        observer.unobserve(el);
      });
    };
  }, []);

  const CheckmarkIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2zm-1.44 14.35l-3.71-3.71.71-.71 3 3 7.29-7.29.71.71-8 8z" fill="currentColor"/>
    </svg>
  );

  return (
    <main>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="organic-shape shape-1"></div>
        <div className="container hero-inner">
          <div>
            <span className="badge">Elevating Education &bull; Service Excellence</span>
            <h2>Transform Your <span>Automotive Future</span> With Cutting-Edge Training</h2>
            <p style={{ fontSize: '22px', fontWeight: 600, color: 'var(--accent-cyan)', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '8px' }}>
              Educate. Elevate. Excel.
            </p>
            <p>AI-powered training tools built by educators and technicians — for educators, technicians, and the shops that employ them.</p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="#products" className="btn primary">Our Products</a>
              <a href="#about" className="btn secondary">Learn More</a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS ===== */}
      <section id="products" style={{ padding: '120px 0', background: 'linear-gradient(0deg, var(--navy-dark), var(--navy-base))' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-title">Our Products</div>
              <h3>Built for the Modern Shop &amp; Classroom</h3>
            </div>
          </div>

          {/* --- ElevatEd Nexus connected learning platform --- */}
          <div style={{ marginBottom: '120px' }}>
            <div className="product-highlight-grid" style={{ marginBottom: '0' }}>
              <div className="product-text">
                <div className="badge" style={{ animation: 'none' }}>One Connected Learning Ecosystem</div>
                <h3 style={{ fontSize: '44px', margin: '16px 0 16px', fontWeight: 900, letterSpacing: '-1.5px', color: 'var(--text-primary)' }}>
                  <ElevatEdNexus />
                </h3>
                <p style={{ fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  A connected learning platform built to bring automotive educators, students, and industry teams together. Deliver practical training, build real-world skills, and keep learning moving from the classroom to the shop floor.
                </p>
                <a href="https://elevatedlp.com" target="_blank" rel="noopener noreferrer" className="btn primary" style={{ marginTop: '24px' }}>
                  Explore ElevatEd Nexus
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ffffff', borderRadius: '24px', boxShadow: 'var(--shadow-soft)', border: '2px solid var(--border-subtle)', overflow: 'hidden', padding: '0' }}>
                <img src="/ElevatEd Nexus Connected Learning Platform.png" alt="ElevatEd Nexus connected learning platform" style={{ maxWidth: '100%', width: '100%', display: 'block' }} />
              </div>
            </div>
          </div>

          {/* --- ElevatEd Nexus Educator --- */}
          <div style={{ marginBottom: '120px' }}>
            <div className="product-highlight-grid" style={{ marginBottom: '0' }}>
              <div className="product-text">
                <div className="badge" style={{ animation: 'none' }}>For Educators &amp; Schools</div>
                <h3 style={{ fontSize: '44px', margin: '16px 0 16px', fontWeight: 900, letterSpacing: '-1.5px', color: 'var(--text-primary)' }}>
                  <ElevatEdNexus /> Educator
                </h3>
                <p style={{ fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  The AI-powered command center for automotive instructors. 12 integrated tools support every part of the teaching workflow — from lesson creation and assessment to program management. Start your learning journey at ElevatedLP.com.
                </p>
                <a href="https://elevatedlp.com" target="_blank" rel="noopener noreferrer" className="btn primary" style={{ marginTop: '24px' }}>
                  Explore Educator Portal
                </a>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--navy-deepest)',
                borderRadius: '24px',
                boxShadow: 'var(--shadow-soft)',
                border: '2px solid var(--border-subtle)',
                overflow: 'hidden',
                padding: '0'
              }}>
                <img src="/ElevatEd Nexus Educator Portal.png" alt="ElevatEd Nexus Educator Portal" style={{ maxWidth: '100%', width: '100%', display: 'block' }} />
              </div>
            </div>

            {/* Educator Feature Card Grid */}
            <div className="feature-card-grid grid-4col">
              {[
                { icon: '📋', title: 'Lesson Studio', desc: 'Turn any topic into a complete, print-ready lesson plan — Classroom Mode and Shop Mentorship formats.' },
                { icon: '⚡', title: 'Lesson Prep', desc: 'Bell ringers, vocabulary builders, and R.O. templates to kick off every class with purpose.' },
                { icon: '🔧', title: 'Lab Bench', desc: 'Step-by-step lab procedures aligned to MLR, AST, and MAST program standards.' },
                { icon: '📊', title: 'Assessment Suite', desc: 'Rubrics, skills checklists, quick quizzes, and practical exams with customizable scoring.' },
                { icon: '🎯', title: 'Instructor Tools', desc: 'Learning objectives, student feedback, and scenario coaching — built for new instructors.' },
                { icon: '🤖', title: 'BayAssist AI', desc: 'AI diagnostic assistant with calculators, analyzers, and 100+ shop tools by ASE category.' },
                { icon: '📚', title: 'Curriculum Tools', desc: 'Course maps, analogies, and differentiation strategies to structure your entire program.' },
                { icon: '🎓', title: 'Learning Academy', desc: '66+ self-paced coaching lessons on classroom management, delivery, and assessment.' },
                { icon: '🗣️', title: 'Huddle Builder', desc: 'Create shop huddle briefs and floor tools to keep your team aligned daily.' },
                { icon: '📦', title: 'Inventory Tracker', desc: 'Track equipment, flag items out of service, and manage service alerts.' },
                { icon: '🚗', title: 'Vehicle Fleet', desc: 'Manage your program vehicles and keep fleet records organized.' },
                { icon: '💰', title: 'Program Budget', desc: 'Track spending, monitor your budget, and manage purchase commitments.' }
              ].map((feat, i) => (
                <div key={i} className="feature-card">
                  <div className="fc-icon">{feat.icon}</div>
                  <h4>{feat.title}</h4>
                  <p>{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* --- ElevatEd Nexus Classroom --- */}
          <div style={{ marginBottom: '120px' }}>
            <div className="product-highlight-grid" style={{ marginBottom: '0' }}>
              <div className="product-text">
                <div className="badge" style={{ animation: 'none' }}>For Students &amp; Classrooms</div>
                <h3 style={{ fontSize: '44px', margin: '16px 0 16px', fontWeight: 900, letterSpacing: '-1.5px', color: 'var(--text-primary)' }}>
                  <ElevatEdNexus /> Classroom
                </h3>
                <p style={{ fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  Give students a clear path from foundational knowledge to confident, job-ready capability. Interactive lessons, assessments, and AI-supported learning keep every learner engaged and progressing.
                </p>
                <a href="https://elevatedlp.com" target="_blank" rel="noopener noreferrer" className="btn primary" style={{ marginTop: '24px' }}>
                  Explore Classroom Portal
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--navy-deepest)', borderRadius: '24px', boxShadow: 'var(--shadow-soft)', border: '2px solid var(--border-subtle)', overflow: 'hidden', padding: '0' }}>
                <img src="/ElevatEd Nexus Classroom Portal.png" alt="ElevatEd Nexus Classroom Portal" style={{ maxWidth: '100%', width: '100%', display: 'block' }} />
              </div>
            </div>
          </div>

          {/* --- ElevatEd Nexus Industry --- */}
          <div style={{ marginBottom: '120px' }}>
            <div className="product-highlight-grid" style={{ marginBottom: '0' }}>
              <div className="product-text">
                <div className="badge" style={{ animation: 'none' }}>For Shops &amp; Dealer Groups</div>
                <h3 style={{ fontSize: '44px', margin: '16px 0 16px', fontWeight: 900, letterSpacing: '-1.5px', color: 'var(--text-primary)' }}>
                  <ElevatEdNexus /> Industry
                </h3>
                <p style={{ fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  AI-powered training and onboarding for repair shops, dealer groups, and industry organizations. Get entry-level techs up to speed faster and keep your team sharp with continuous learning.
                </p>
                <a href="https://elevatedlp.com" target="_blank" rel="noopener noreferrer" className="btn primary" style={{ marginTop: '24px' }}>
                  Explore Industry Portal
                </a>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--navy-deepest)',
                borderRadius: '24px',
                boxShadow: 'var(--shadow-soft)',
                border: '2px solid var(--border-subtle)',
                overflow: 'hidden',
                padding: '0'
              }}>
                <img src="/ElevatEd Nexus Industry Portal.png" alt="ElevatEd Nexus Industry Portal" style={{ maxWidth: '100%', width: '100%', display: 'block' }} />
              </div>
            </div>

            {/* Industry Feature Card Grid */}
            <div className="feature-card-grid grid-3col">
              {[
                { icon: '📈', title: 'Technician Onboarding', desc: 'Structured learning paths that take new hires from day one to productive — faster.' },
                { icon: '🤖', title: 'BayAssist AI Mentor', desc: 'Three modes — Learning, Working, and Expert — adapting to each technician\'s skill level.' },
                { icon: '🧰', title: 'Digital Toolbox', desc: 'Compression calculators, fuel trim analyzers, brake diagnostics, and 100+ more tools.' },
                { icon: '📊', title: 'Team Progress', desc: 'Track certifications, training completion, and skill development across your team.' },
                { icon: '📖', title: 'ASE-Aligned Content', desc: '1,000+ lessons covering technical and soft skills, aligned with industry standards.' },
                { icon: '🏢', title: 'Scalable', desc: 'Works for a single-location independent shop or a multi-location dealer group.' }
              ].map((feat, i) => (
                <div key={i} className="feature-card">
                  <div className="fc-icon">{feat.icon}</div>
                  <h4>{feat.title}</h4>
                  <p>{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* --- AI Trivia Professor --- */}
          <div>
            <div className="product-highlight-grid" style={{ marginBottom: '0' }}>
              <div className="product-text">
                <div className="badge" style={{ animation: 'none' }}>For Everyone</div>
                <h3 style={{ fontSize: '44px', margin: '16px 0 16px', fontWeight: 900, letterSpacing: '-1.5px', color: 'var(--text-primary)' }}>
                  Elevat<span style={{ color: 'var(--primary-blue)' }}>Ed</span> AI Trivia Professor
                </h3>
                <p style={{ fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  Our AI-powered trivia platform transforms any content into an engaging educational game. Built for educators, trainers, and anyone who wants to make learning interactive and fun.
                </p>
                <div className="btn primary" onClick={() => navigateToPage('trivia')} style={{ marginTop: '24px' }}>
                  Try It Free Now
                </div>
              </div>
              {/* Screenshot Carousel */}
              <div style={{
                background: 'var(--navy-card)',
                border: '2px solid var(--border-subtle)',
                borderRadius: '20px',
                padding: '20px',
                boxShadow: 'var(--shadow-soft)',
                position: 'relative'
              }}>
                {/* Main image */}
                <img
                  src={triviaImages[lightboxIndex].src}
                  alt={triviaImages[lightboxIndex].alt}
                  onClick={() => openLightbox(lightboxIndex)}
                  style={{
                    width: '100%',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    display: 'block',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.25)'
                  }}
                />

                {/* Prev arrow */}
                <button
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  style={{
                    position: 'absolute',
                    left: '32px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(0,0,0,0.5)',
                    border: '2px solid rgba(255,255,255,0.15)',
                    borderRadius: '50%',
                    width: '44px',
                    height: '44px',
                    color: 'white',
                    fontSize: '20px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.2s',
                    backdropFilter: 'blur(4px)'
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(59,130,246,0.6)')}
                  onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.5)')}
                >&#8249;</button>

                {/* Next arrow */}
                <button
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  style={{
                    position: 'absolute',
                    right: '32px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(0,0,0,0.5)',
                    border: '2px solid rgba(255,255,255,0.15)',
                    borderRadius: '50%',
                    width: '44px',
                    height: '44px',
                    color: 'white',
                    fontSize: '20px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.2s',
                    backdropFilter: 'blur(4px)'
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(59,130,246,0.6)')}
                  onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(0,0,0,0.5)')}
                >&#8250;</button>

                {/* Dot indicators + counter */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '14px' }}>
                  {triviaImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setLightboxIndex(i)}
                      style={{
                        width: lightboxIndex === i ? '24px' : '8px',
                        height: '8px',
                        borderRadius: '4px',
                        border: 'none',
                        background: lightboxIndex === i ? 'var(--primary-blue)' : 'var(--border-subtle)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        padding: 0
                      }}
                    />
                  ))}
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: '8px' }}>
                    {lightboxIndex + 1} / {triviaImages.length}
                  </span>
                </div>
              </div>

              {/* Lightbox Overlay */}
              {lightboxOpen && (
                <div
                  onClick={closeLightbox}
                  style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    background: 'rgba(6, 13, 26, 0.95)',
                    zIndex: 9999,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  {/* Close button */}
                  <button
                    onClick={closeLightbox}
                    style={{
                      position: 'absolute',
                      top: '24px',
                      right: '32px',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-primary)',
                      fontSize: '36px',
                      cursor: 'pointer',
                      zIndex: 10001,
                      lineHeight: 1
                    }}
                  >&times;</button>

                  {/* Prev arrow */}
                  <button
                    onClick={(e) => { e.stopPropagation(); prevImage(); }}
                    style={{
                      position: 'absolute',
                      left: '24px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(255,255,255,0.1)',
                      border: '2px solid rgba(255,255,255,0.2)',
                      borderRadius: '50%',
                      width: '52px',
                      height: '52px',
                      color: 'white',
                      fontSize: '24px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 10001,
                      transition: 'background 0.2s'
                    }}
                  >&#8249;</button>

                  {/* Image */}
                  <img
                    src={triviaImages[lightboxIndex].src}
                    alt={triviaImages[lightboxIndex].alt}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      maxWidth: '85vw',
                      maxHeight: '85vh',
                      borderRadius: '16px',
                      boxShadow: '0 16px 64px rgba(0,0,0,0.6)',
                      cursor: 'default'
                    }}
                  />

                  {/* Next arrow */}
                  <button
                    onClick={(e) => { e.stopPropagation(); nextImage(); }}
                    style={{
                      position: 'absolute',
                      right: '24px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(255,255,255,0.1)',
                      border: '2px solid rgba(255,255,255,0.2)',
                      borderRadius: '50%',
                      width: '52px',
                      height: '52px',
                      color: 'white',
                      fontSize: '24px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 10001,
                      transition: 'background 0.2s'
                    }}
                  >&#8250;</button>

                  {/* Counter */}
                  <div style={{
                    position: 'absolute',
                    bottom: '32px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    color: 'var(--text-muted)',
                    fontSize: '14px',
                    fontWeight: 600,
                    letterSpacing: '2px'
                  }}>
                    {lightboxIndex + 1} / {triviaImages.length}
                  </div>
                </div>
              )}
            </div>

            {/* Trivia Feature Card Grid */}
            <div className="feature-card-grid grid-4col">
              {[
                { icon: '✨', title: 'AI-Generated Content', desc: 'Powered by Google Gemini — create custom trivia on any topic in seconds.' },
                { icon: '📄', title: 'Document Upload', desc: 'Instantly create games from your own PDFs, study guides, or company docs.' },
                { icon: '🧠', title: 'Smart Assessment', desc: 'AI evaluates free-form answers with intelligent, nuanced feedback.' },
                { icon: '🎮', title: 'Multiple Game Modes', desc: 'Solo, vs. AI, or real-time classroom showdown — pick your format.' }
              ].map((feat, i) => (
                <div key={i} className="feature-card">
                  <div className="fc-icon">{feat.icon}</div>
                  <h4>{feat.title}</h4>
                  <p>{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES TEASER ===== */}
      <section style={{ padding: '100px 0', background: 'var(--navy-dark)' }}>
        <div className="container" style={{ maxWidth: '760px', textAlign: 'center' }}>
          <div className="section-title" style={{ marginBottom: '16px' }}>BEYOND THE PRODUCTS</div>
          <h3 style={{ fontSize: '36px', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 20px', letterSpacing: '-0.5px' }}>
            We also work with organizations directly.
          </h3>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.85, margin: '0 0 36px' }}>
            Whether you lead an education program looking to integrate AI across your faculty, or you run an automotive business that wants to develop your technicians — we offer consulting and hands-on training to help you move forward.
          </p>
          <button
            className="btn primary"
            onClick={() => navigateToPage('services')}
          >
            Explore Our Services &rarr;
          </button>
        </div>
      </section>

      {/* ===== FOUNDING PARTNERS ===== */}
      <section id="founders" style={{ padding: '100px 0', background: 'linear-gradient(180deg, var(--navy-base), var(--navy-dark))' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-title">Founding Partners</div>
              <h3>Built With the Industry, Not Just for It</h3>
            </div>
          </div>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.8, maxWidth: '800px', marginBottom: '48px' }}>
            <ElevatEdNexus /> is shaped by the shops that use it every day. Our founding partners committed early — investing their time, feedback, and trust to help us build something that actually works on the shop floor.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {[
              { name: 'Wayne Watson', shop: 'Auto Works', location: 'Woodbury, MN' },
              { name: 'Tony Hoffman', shop: 'Superior Automotive', location: 'Eagan, MN' },
              { name: 'Tom Archambault', shop: 'BLVD Autoworks', location: 'St. Anthony, MN' },
              { name: 'Dan Sjolseth', shop: 'Founding Sponsor', location: 'Minnesota' }
            ].map((founder, i) => (
              <div key={i} className="founder-card" style={{
                background: 'var(--navy-card)',
                border: '2px solid var(--border-subtle)',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: 'var(--shadow-soft)',
                textAlign: 'center',
                transition: 'all 0.4s ease'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--primary-blue), var(--accent-cyan))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                  fontSize: '24px'
                }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white"/>
                  </svg>
                </div>
                <h4 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px' }}>{founder.name}</h4>
                <p style={{ fontSize: '15px', color: 'var(--primary-blue)', fontWeight: 700, margin: '0 0 8px' }}>{founder.shop}</p>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>{founder.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="testimonials" style={{ padding: '100px 0', background: 'var(--navy-dark)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-title">Testimonials</div>
              <h3>What People Are Saying</h3>
            </div>
          </div>

          {/* ── Personal Testimonials ── */}
          <p style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', margin: '0 0 20px' }}>About Our Team</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px', marginBottom: '56px' }}>

            {/* — Mark Gill — */}
            <div style={{
              background: 'var(--navy-card)',
              border: '2px solid var(--border-subtle)',
              borderRadius: '20px',
              padding: '40px',
              boxShadow: 'var(--shadow-soft)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>
              <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.85, margin: 0, fontStyle: 'italic' }}>
                <span style={{ color: 'var(--primary-blue)', fontFamily: 'Georgia, serif', fontSize: '1.4em', lineHeight: 0, verticalAlign: '-0.3em', marginRight: '2px' }}>&ldquo;</span>I'm happy to provide a testimonial for Matthew Boudinot, particularly when it comes to the practice and presentation on Artificial Intelligence and technology in general. It's been my pleasure to present with Matthew on numerous occasions and he always provides clear, practical insights into advanced technologies. His audiences come away with practical, actionable information they can use immediately. I think it's safe to say he's an AI power user. His audiences get the benefit of his walking the walk as well as talking the talk. And just so you know this wasn't written by an AI — he has an epic beard.<span style={{ color: 'var(--primary-blue)', fontFamily: 'Georgia, serif', fontSize: '1.4em', lineHeight: 0, verticalAlign: '-0.3em', marginLeft: '2px' }}>&rdquo;</span>
              </p>
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', marginTop: 'auto' }}>
                <p style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px' }}>Mark Gill</p>
                <p style={{ fontSize: '14px', color: 'var(--accent-cyan)', fontWeight: 600, margin: 0 }}>VizLab Engineer &mdash; St. Cloud State University</p>
              </div>
            </div>

            {/* — David Anderson — */}
            <div style={{
              background: 'var(--navy-card)',
              border: '2px solid var(--border-subtle)',
              borderRadius: '20px',
              padding: '40px',
              boxShadow: 'var(--shadow-soft)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>
              <div style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.9, fontStyle: 'italic', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <p style={{ margin: 0 }}>
                  <span style={{ color: 'var(--primary-blue)', fontFamily: 'Georgia, serif', fontSize: '1.4em', lineHeight: 0, verticalAlign: '-0.3em', marginRight: '2px' }}>&ldquo;</span>Working with Matt Boudinot has been one of the most practical, forward-looking experiences I've had around AI in technical education. Matt doesn't treat AI as a buzzword; he understands the realities of the classroom and the shop, and then designs tools that actually solve problems faculty and students feel every day.
                </p>
                <p style={{ margin: 0 }}>
                  In our AI sessions, I've seen him consistently move from abstract "AI possibilities" to concrete workflows for diagnostics, practice, and just-in-time support that make sense for automotive technicians and other hands-on fields. He has a rare combination of deep disciplinary expertise and a clear grasp of how people really learn in high-stakes, skills-based environments.
                </p>
                <p style={{ margin: 0 }}>
                  The AI-powered tutoring tool he has developed for automotive technicians is a perfect example of this mindset. It reflects his commitment to student success and his ability to translate emerging technology into something reliable, safe, and genuinely useful at the point of need. I'm thrilled to collaborate with him and would readily recommend him to anyone looking for a partner who can bridge the gap between advanced AI tools and real-world teaching and training.<span style={{ color: 'var(--primary-blue)', fontFamily: 'Georgia, serif', fontSize: '1.4em', lineHeight: 0, verticalAlign: '-0.3em', marginLeft: '2px' }}>&rdquo;</span>
                </p>
              </div>
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', marginTop: 'auto' }}>
                <p style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px' }}>David Anderson</p>
                <p style={{ fontSize: '14px', color: 'var(--accent-cyan)', fontWeight: 600, margin: 0 }}>Educational Entrepreneur &amp; Biology Faculty &mdash; St. Cloud Technical and Community College</p>
              </div>
            </div>

            {/* Add additional personal testimonial cards here */}

          </div>

          {/* ── Product Testimonials ── */}
          <p style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', margin: '0 0 20px' }}>About Our Products</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

            {/* — Nicole Reynolds — */}
            <div style={{
              background: 'var(--navy-card)',
              border: '2px solid var(--border-subtle)',
              borderRadius: '20px',
              padding: '40px',
              boxShadow: 'var(--shadow-soft)',
            }}>
              {/* Product badge */}
              <div style={{ marginBottom: '24px' }}>
                <span style={{
                  display: 'inline-block',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: 'var(--primary-blue)',
                  background: 'rgba(59,130,246,0.1)',
                  border: '1px solid rgba(59,130,246,0.3)',
                  borderRadius: '20px',
                  padding: '4px 14px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase'
                }}>ElevatEd Nexus Industry</span>
              </div>
              {/* Quote body — 4 paragraphs */}
              <div style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.9, fontStyle: 'italic', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
                <p style={{ margin: 0 }}>
                  <span style={{ color: 'var(--primary-blue)', fontFamily: 'Georgia, serif', fontSize: '1.4em', lineHeight: 0, verticalAlign: '-0.3em', marginRight: '2px' }}>&ldquo;</span>ElevatEd Nexus exceeded my expectations and showed me that AI can be used as a tool rather than a crutch.
                </p>
                <p style={{ margin: 0 }}>
                  The learning platform is highly adaptive and gave me a tailored experience based off of my current knowledge in each topic. It is refreshing to go through training without feeling like it is too advanced or not advanced enough. On this platform, it can tell when you need more help or when you already understand a concept so you don't end up wasting your own valuable time. It is also programmed to be very supportive and encouraging which, especially on hard days, is very nice to get that praise that advisors very rarely get.
                </p>
                <p style={{ margin: 0 }}>
                  The coach, their AI assistant, has been crucial in my day-to-day operations. Whether you need it to roleplay a customer interaction you are worried about, need labor time advice on something your shop software doesn't have data on, or even help writing policies and procedures for your shop, it is a wonderful tool! This tool has not only given me peace of mind and confidence in some of my customer and co-worker interactions, but it also takes the stress away of scrolling through Google and Reddit for obscure information on repairs or spending hours on menial tasks.
                </p>
                <p style={{ margin: 0 }}>
                  Finally, I'd like to mention their technician note platform. It has changed the way I present repairs to my customers. By inputting their "tech speak" it is able to make clear, concise notes in a simple to follow "cause, concern, correction" format. As a shop that does DVIs, this has cut down on my time of both note editing and answering customer questions. In turn, by making clear notes to the customer, we have seen a rise in repair approvals and approval turnaround time.<span style={{ color: 'var(--primary-blue)', fontFamily: 'Georgia, serif', fontSize: '1.4em', lineHeight: 0, verticalAlign: '-0.3em', marginLeft: '2px' }}>&rdquo;</span>
                </p>
              </div>
              {/* Attribution */}
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px' }}>
                <p style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px' }}>Nicole Reynolds</p>
                <p style={{ fontSize: '14px', color: 'var(--accent-cyan)', fontWeight: 600, margin: 0 }}>Service Writer &mdash; Lenfer Auto Care</p>
              </div>
            </div>

            {/* — Devin Mitchell — */}
            <div style={{
              background: 'var(--navy-card)',
              border: '2px solid var(--border-subtle)',
              borderRadius: '20px',
              padding: '40px',
              boxShadow: 'var(--shadow-soft)',
            }}>
              <div style={{ marginBottom: '24px' }}>
                <span style={{
                  display: 'inline-block',
                  fontSize: '12px',
                  fontWeight: 700,
                  color: 'var(--primary-blue)',
                  background: 'rgba(59,130,246,0.1)',
                  border: '1px solid rgba(59,130,246,0.3)',
                  borderRadius: '20px',
                  padding: '4px 14px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase'
                }}>ElevatEd Nexus Industry</span>
              </div>
              <div style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.9, fontStyle: 'italic', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
                <p style={{ margin: 0 }}>
                  <span style={{ color: 'var(--primary-blue)', fontFamily: 'Georgia, serif', fontSize: '1.4em', lineHeight: 0, verticalAlign: '-0.3em', marginRight: '2px' }}>&ldquo;</span>BayAssist has quickly become my go-to while I’m building my diagnostic skills. It helps point me in the right direction during diagnosis, and Story Assist makes my inspections more professional and easier for customers to understand. It’s a true win-win.<span style={{ color: 'var(--primary-blue)', fontFamily: 'Georgia, serif', fontSize: '1.4em', lineHeight: 0, verticalAlign: '-0.3em', marginLeft: '2px' }}>&rdquo;</span>
                </p>
              </div>
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px' }}>
                <p style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 4px' }}>Devin Mitchell</p>
                <p style={{ fontSize: '14px', color: 'var(--accent-cyan)', fontWeight: 600, margin: 0 }}>ElevatEd Nexus Industry User</p>
              </div>
            </div>

            {/* Add additional product testimonial cards here */}

          </div>
        </div>
      </section>

      {/* ===== PARTNERS & AFFILIATIONS ===== */}
      <section id="partners" style={{ padding: '80px 0', background: 'var(--navy-deepest)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-title">Partners &amp; Affiliations</div>
              <h3>Trusted by Industry Leaders</h3>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            {[
              {
                name: 'NACAT',
                role: 'Allied Member',
                desc: 'ElevatEd is an Allied Member of the North American Council of Automotive Teachers. Matt and Jeff will be presenting "AI in the Garage" at the NACAT AEC 2026 conference in June.',
                logo: '/nacat-allied-member-logo.png'
              },
              {
                name: 'AASP-MN',
                role: 'Industry Partner',
                desc: 'Partnering with the Alliance of Automotive Service Providers of Minnesota to bring AI-powered training tools to member shops and support the next generation of technicians through MNCARS.',
                logo: '/aaspmn-logo.png',
                logoBg: '#ffffff'
              },
              {
                name: 'MTTIA',
                role: 'Conference Presenters & Sponsors',
                desc: 'Presenting hands-on AI workshops at the 2026 MTTIA Annual Conference in Brainerd, MN — reaching 100+ transportation instructors across a five-state region.',
                logo: '/mttia-logo.webp',
                logoBg: '#ffffff'
              }
            ].map((partner, i) => (
              <div key={i} className="partner-card" style={{
                background: 'var(--navy-card)',
                border: '2px solid var(--border-subtle)',
                borderRadius: '20px',
                padding: '40px',
                boxShadow: 'var(--shadow-soft)',
                transition: 'all 0.4s ease'
              }}>
                <h4 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 12px' }}>{partner.name}</h4>
                <p style={{ fontSize: '14px', color: 'var(--accent-cyan)', fontWeight: 700, margin: '0 0 16px', textTransform: 'uppercase', letterSpacing: '1px' }}>{partner.role}</p>
                <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.8, margin: partner.logo ? '0 0 24px' : '0' }}>
                  {partner.desc}
                </p>
                {partner.logo && (
                  <div style={{
                    marginTop: '8px',
                    display: 'flex',
                    justifyContent: 'center'
                  }}>
                    <div style={{
                      background: '#ffffff',
                      borderRadius: '14px',
                      padding: '20px 28px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 2px 12px rgba(0,0,0,0.15)'
                    }}>
                      <img
                        src={partner.logo}
                        alt={`${partner.name} Allied Member Logo`}
                        style={{
                          maxWidth: '220px',
                          height: 'auto',
                          display: 'block'
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" style={{ padding: '100px 0', background: 'linear-gradient(180deg, var(--navy-dark), var(--navy-base))' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-title">About Us</div>
              <h3>Built By Educators &amp; Technicians</h3>
            </div>
          </div>

          {/* --- Our Story --- */}
          <div className="about-story-grid" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'center',
            marginBottom: '80px'
          }}>
            <div>
              <h4 style={{ fontSize: '28px', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 20px', letterSpacing: '-0.5px' }}>Our Story</h4>
              <p style={{ fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.9, margin: '0 0 24px' }}>
                We saw a critical gap: automotive education lagged behind the technology transforming the industry. Technicians and educators needed cutting-edge tools to bridge real-world diagnostics with classroom learning, but solutions were fragmented and outdated.
              </p>
              <p style={{ fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.9, margin: 0 }}>
                Elevat<span style={{ color: 'var(--primary-blue)' }}>Ed</span> was born to modernize technical training through AI-powered tools that empower instructors and engage students — making training <strong style={{ color: 'var(--blue-light)' }}>faster, clearer, and more effective.</strong>
              </p>
            </div>
            <div style={{
              borderRadius: '20px',
              overflow: 'hidden',
              border: '2px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-soft)'
            }}>
              <img src="/Our Story.webp" alt="ElevatED Automotive Solutions - Our Story" style={{ width: '100%', display: 'block' }} />
            </div>
          </div>

          {/* --- What We Do --- */}
          <div className="card" style={{ marginBottom: '80px' }}>
            <p style={{ fontSize: '20px', lineHeight: 1.9, marginBottom: '32px', color: 'var(--text-secondary)' }}>
              Elevat<span style={{ color: 'var(--primary-blue)' }}>Ed</span> Automotive Solutions helps transportation programs and industry teams apply AI where it actually moves the needle. We pair real-world shop experience with modern tooling to make training <strong style={{ color: 'var(--blue-light)' }}>faster, clearer, and more engaging.</strong>
            </p>

            <div className="highlight-box">
              <p style={{ margin: 0, fontSize: '17px', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--accent-cyan)' }}>&#10003;</strong> ASE-aligned content and assessments<br />
                <strong style={{ color: 'var(--accent-cyan)' }}>&#10003;</strong> Interactive, AI-mentored lessons and diagnostic tools<br />
                <strong style={{ color: 'var(--accent-cyan)' }}>&#10003;</strong> Real-world shop experience meets cutting-edge technology<br />
                <strong style={{ color: 'var(--accent-cyan)' }}>&#10003;</strong> Presenting at NACAT AEC 2026 and MTTIA 2026
              </p>
            </div>

            <div style={{ marginTop: '40px', paddingTop: '32px', borderTop: '2px solid var(--border-subtle)' }}>
              <p style={{ margin: '8px 0', fontSize: '17px', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--blue-light)' }}>Location:</strong> Minnesota, USA
              </p>
              <p style={{ margin: '8px 0', fontSize: '17px', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--blue-light)' }}>Email:</strong>{' '}
                <a href="mailto:info@elevatedautosolutions.com" style={{ color: 'var(--primary-blue)', fontWeight: 600, textDecoration: 'underline' }}>
                  info@elevatedautosolutions.com
                </a>
              </p>
            </div>
          </div>

          {/* --- Meet the Founders --- */}
          <div>
            <h4 style={{ fontSize: '28px', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 40px', letterSpacing: '-0.5px', textAlign: 'center' }}>Meet the Founders</h4>
            <div className="founders-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
              {/* Matt */}
              <div style={{
                background: 'var(--navy-card)',
                border: '2px solid var(--border-subtle)',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-soft)',
                transition: 'all 0.4s ease'
              }}>
                <div style={{ padding: '32px 32px 0', textAlign: 'center' }}>
                  <img src="/Matt Boudinot.webp" alt="Matt Boudinot" style={{
                    width: '160px',
                    height: '160px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '4px solid var(--border-subtle)',
                    marginBottom: '20px'
                  }} />
                  <h4 style={{ fontSize: '22px', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 4px' }}>Matt Boudinot</h4>
                  <p style={{ fontSize: '14px', color: 'var(--accent-cyan)', fontWeight: 700, margin: '0 0 16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Co-Founder &amp; Chief Technical Architect</p>
                </div>
                <div style={{ padding: '0 32px 32px' }}>
                  <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8, margin: '0 0 16px' }}>
                    20+ years in the automotive industry and 11 years in higher education. Matt specializes in AI curriculum development, ADAS/hybrid/electrical diagnostics, and building immersive learning experiences that bridge the gap between the classroom and the shop floor.
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--primary-blue)', fontWeight: 600, margin: '0 0 12px' }}>
                    Outstanding Educator Award (2024/2025)
                  </p>
                  <a href="https://www.linkedin.com/in/matthewboudinot/" target="_blank" rel="noopener noreferrer" style={{ fontSize: '14px', color: 'var(--blue-light)', fontWeight: 600, textDecoration: 'underline' }}>
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* Jeff */}
              <div style={{
                background: 'var(--navy-card)',
                border: '2px solid var(--border-subtle)',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-soft)',
                transition: 'all 0.4s ease'
              }}>
                <div style={{ padding: '32px 32px 0', textAlign: 'center' }}>
                  <img src="/Jeff Copeland.webp" alt="Jeff Copeland" style={{
                    width: '160px',
                    height: '160px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '4px solid var(--border-subtle)',
                    marginBottom: '20px'
                  }} />
                  <h4 style={{ fontSize: '22px', fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 4px' }}>Jeff Copeland</h4>
                  <p style={{ fontSize: '14px', color: 'var(--accent-cyan)', fontWeight: 700, margin: '0 0 16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Co-Founder &amp; Chief Strategy Officer</p>
                </div>
                <div style={{ padding: '0 32px 32px' }}>
                  <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8, margin: '0 0 16px' }}>
                    23+ years in the automotive education field with expertise in instructional design, AI integration, and interactive simulations for real-world technical training. Jeff brings deep classroom knowledge and a passion for building tools that actually work for instructors.
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--primary-blue)', fontWeight: 600, margin: '0 0 12px' }}>
                    Minnesota Transportation Center of Excellence 2026 Hall of Fame Award
                  </p>
                  <a href="https://www.linkedin.com/in/jeff-copeland-b340391a/" target="_blank" rel="noopener noreferrer" style={{ fontSize: '14px', color: 'var(--blue-light)', fontWeight: 600, textDecoration: 'underline' }}>
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
