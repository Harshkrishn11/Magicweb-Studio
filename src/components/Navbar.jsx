import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1000,
      transition: 'all 0.3s ease',
      background: scrolled ? 'rgba(2,7,20,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(0,212,255,0.1)' : 'none',
      padding: '1.2rem 0',
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '44px', height: '44px', borderRadius: '50%', overflow: 'hidden',
            border: '2px solid rgba(0,212,255,0.5)',
            boxShadow: '0 0 15px rgba(0,212,255,0.3)',
          }}>
            <img src="/actual_logo.jpg" alt="MagicWeb Studio" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <span style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.3rem', letterSpacing: '-0.5px' }}>
            Magic<span style={{ color: 'var(--cyan)' }}>Web</span>
          </span>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '2.5rem', fontSize: '0.95rem', fontWeight: 500, color: 'rgba(255,255,255,0.8)' }}>
          {['Services', 'Portfolio', 'Pricing', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} style={{ transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--cyan)'}
              onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.8)'}
            >{link}</a>
          ))}
        </div>

        {/* CTA */}
        <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="btn-glow" style={{ padding: '0.7rem 1.8rem', fontSize: '0.9rem' }}>
          📞 Free Consultation
        </a>
      </div>
    </nav>
  );
}
