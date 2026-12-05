import React from 'react';

const shopUrl = 'https://elevated-automotive-solutions-llc-shop.fourthwall.com';
const featuredProducts = [
  { name: "Tools Don't Fix Cars. Technicians Do.", type: 'Technician shirt · V4', slug: 'tools-dont-fix-cars-technicians-do-v4', image: 'https://imgproxy.fourthwall.dev/B8XvMkzAS0Dw5T7ARmftijXOyikkBN7wAPmGifjVbU0/w:720/sm:1/enc/nqEmFvzCXVd4jaZP/uGrkrdD8DSFkBqBp/bEXrX8O85zOIidqr/6ZD4hw5SZynvsvIB/aIAGKj1OSDImNyuO/Xfxi6seT9RZxcXbY/atR-lgyDu6Uan-P4/CY5DzAVg94bWctfe/rqF73NflD9c8RVLO/yWHITIZmgpUo7_Q9/jkYbV-tu9ZLhF158/zUv-79Mht6NZFIQ0/NNMI9W1wn07gU3hk/5UebRwCPmnny2h_U/LES1D88PlWM.jpg' },
  { name: "Tools Don't Build Technicians. Educators Do.", type: 'Educator hoodie · V3', slug: 'tools-dont-build-technicians-educators-do-v3-hoodie', image: 'https://imgproxy.fourthwall.dev/Z8QrekJgk8NCNx4zy0t59qdp8U6mzQge-iBgJxc-7u0/w:720/sm:1/enc/ZnejJdfxQAxyutzD/6DPLOFrwL6-lFVA9/3zfFd6Liu8tPLyqh/2DvzcBiizXj6NOEe/uma_lEuCOeX7C12t/EnNX9YcBLsjdIltJ/vgC2_ljnQqqTL_sJ/OixJ8W2AprriA6Hz/0vCjpUSrGS-ZKBXM/MdBwxecxP6NqMv05/ahve1O3QG2DXHqyw/uKvOV5mn313GrwGN/PX-Y7RWzvQ63B2Nv/aqgpKAiy5wPWDe8d/8l4ElVxbDR0.jpg' },
  { name: 'Learn It. Verify It. Own It.', type: 'Mug', slug: 'learn-it-verify-it-own-it-mug', image: 'https://imgproxy.fourthwall.dev/qMHJVGM92dNtU0Cq7BP_8tBGFStoESvf986TQLIw4Uw/w:720/sm:1/enc/MtmgerA4TxbZO9Wq/CFsqwVWzjZiknsaJ/0eX4m6-RxmHJXaUl/rWL_KdvZXvf7SWW5/bJ4AUyr4D_1FK0RN/pA6pcUPGX9XPfyaO/HS6qs0LATX6wI9xb/A54cy3AjS9MF9rLt/smoD-GrEE9eUfHzp/FW69JcgqksBkIaVF/o0LJ4B4kjVSD9oP5/6FJgHRcxwHa3LqMe/6VJePmPUUl6OqG9v/H-imsqWu8lalljG1/RnpeVwmjR0M.jpg' },
  { name: 'ElevatEd Logo', type: 'Logo shirt', slug: 'elevated-logo', image: 'https://imgproxy.fourthwall.dev/cQxtcvyDVQkoC7V1WE4YuxGCNRS49Sx_B-z3WaFfqIo/w:720/sm:1/enc/M4WcCnSrto1LOAB6/69i8lwhgaRfUabCj/E_BcMwTA01_Eij-I/bKiWoFUA7suM_Hrv/gjRO9zUmfe-TZuMr/PFAKVxies9EtbDz2/MZPaR1qhOnfVPVU_/20f2_kV2qgaEPcBU/WCg0DXaFkJEgITK1/VFiWLCNIRqQ6sm7W/FOl9EDMjzsCUrEg3/QNLVJoE4xJ_LnO0U/mRXB5zOqJhmeDDd8/Lswr41zrlzwlAHQd/wr9RErVtMuw.jpg' },
];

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
      </div>
    </section>
    <section style={{ padding: '90px 0', background: 'var(--navy-dark)' }}>
      <div className="container">
        <div className="section-head"><div><div className="section-title">From the shop</div><h3>Featured Gear</h3></div></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '24px' }}>
          {featuredProducts.map(product => (
            <a key={product.slug} href={`${shopUrl}/products/${product.slug}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: '18px', background: 'var(--navy-card)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', textDecoration: 'none' }}>
              <img src={product.image} alt={`${product.name} ${product.type}`} loading="lazy" style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', background: '#fff', display: 'block' }} />
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, gap: '10px' }}>
                <span style={{ color: 'var(--accent-cyan)', fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 700 }}>{product.type}</span>
                <h4 style={{ fontSize: '19px', lineHeight: 1.4, margin: 0, flex: 1 }}>{product.name}</h4>
                <span style={{ color: 'var(--blue-light)', fontWeight: 700, marginTop: '10px' }}>View product ↗</span>
              </div>
            </a>
          ))}
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '24px' }}>Product details, availability, and current prices are on Fourthwall.</p>
        <div style={{ textAlign: 'center', marginTop: '36px' }}>
          <a href={shopUrl} target="_blank" rel="noopener noreferrer" className="btn primary">Shop Official Merch ↗</a>
          <p style={{ marginTop: '20px', fontSize: '14px', color: 'var(--text-muted)' }}>You'll browse and check out on our Fourthwall shop.</p>
        </div>
      </div>
    </section>
    <section style={{ padding: '80px 0', background: 'var(--navy-base)' }}>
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
