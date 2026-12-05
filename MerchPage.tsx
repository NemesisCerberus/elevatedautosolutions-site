import React from 'react';

const MerchPage: React.FC = () => (
  <main>
    <section className="hero" style={{ minHeight: 'auto', padding: '110px 0' }}>
      <div className="organic-shape shape-1" />
      <div className="container hero-inner" style={{ maxWidth: '900px', textAlign: 'center' }}>
        <span className="badge">The ElevatEd Shop</span>
        <h2>Wear What <span>Moves Us Forward</span></h2>
        <p style={{ fontSize: '20px', lineHeight: 1.8, maxWidth: '700px', margin: '24px auto 32px' }}>
          Tools don't fix cars. Technicians do. Celebrate the people moving the trade forward with shirts, hoodies, and mugs made for the shop and classroom.
        </p>
        <a href="https://elevated-automotive-solutions-llc-shop.fourthwall.com" target="_blank" rel="noopener noreferrer" className="btn primary">
          Shop Official Merch ↗
        </a>
        <p style={{ marginTop: '20px', fontSize: '14px', color: 'var(--text-muted)' }}>You'll browse and check out on our Fourthwall shop.</p>
      </div>
    </section>
    <section style={{ padding: '80px 0', background: 'var(--navy-dark)' }}>
      <div className="container" style={{ maxWidth: '760px', textAlign: 'center' }}>
        <div className="section-title">Educate. Elevate. Excel.</div>
        <h3 style={{ fontSize: '32px', margin: '20px 0', color: 'var(--text-primary)' }}>Built for a community that keeps learning.</h3>
        <p style={{ fontSize: '18px', lineHeight: 1.8, color: 'var(--text-secondary)' }}>Explore designs like “Tools Don't Build Technicians. Educators Do.” and “Learn It. Verify It. Own It.” alongside official ElevatEd logo gear.</p>
        <a href="https://elevated-automotive-solutions-llc-shop.fourthwall.com" target="_blank" rel="noopener noreferrer" className="btn secondary" style={{ marginTop: '20px' }}>Visit the Shop</a>
      </div>
    </section>
  </main>
);

export default MerchPage;
