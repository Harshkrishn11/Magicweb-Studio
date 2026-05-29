import React from 'react';

export default function InnovationLab() {
  return (
    <section className="section" style={{ backgroundColor: 'var(--obsidian-black)', position: 'relative', padding: '10vw 0' }}>
      <div className="container">
        <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Innovation <span className="text-gradient-copper">Lab</span></h2>
        <div style={{ 
          border: '1px solid var(--liquid-chrome)', 
          height: '60vh', 
          borderRadius: '20px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', zIndex: 1, textAlign: 'center' }}>
            <p style={{ fontSize: '1.5rem', color: 'var(--luminous-blue)' }}>Hover to reveal technologies</p>
            <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem', justifyContent: 'center' }}>
              <span style={{ padding: '0.5rem 1rem', border: '1px solid var(--violet)', borderRadius: '30px', cursor: 'pointer', transition: 'all 0.3s ease' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--violet)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}>WebGL</span>
              <span style={{ padding: '0.5rem 1rem', border: '1px solid var(--violet)', borderRadius: '30px', cursor: 'pointer', transition: 'all 0.3s ease' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--violet)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}>AI Integration</span>
              <span style={{ padding: '0.5rem 1rem', border: '1px solid var(--violet)', borderRadius: '30px', cursor: 'pointer', transition: 'all 0.3s ease' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--violet)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}>GSAP</span>
            </div>
          </div>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at center, rgba(45,11,90,0.4) 0%, transparent 70%)', zIndex: 0 }} />
        </div>
      </div>
    </section>
  );
}
