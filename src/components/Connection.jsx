import React from 'react';

export default function Connection() {
  return (
    <section className="section" style={{ 
      background: 'linear-gradient(to bottom, var(--obsidian-black), var(--violet), var(--copper))',
      padding: '10vw 0 2vw 0',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}>
      <div className="container" style={{ textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <h2 style={{ fontSize: '4rem', marginBottom: '2rem', color: 'var(--obsidian-black)', textShadow: '0 2px 10px rgba(255,255,255,0.2)' }}>
          The Connection
        </h2>
        
        <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" style={{
          display: 'inline-block',
          padding: '1.5rem 4rem',
          backgroundColor: 'var(--obsidian-black)',
          color: 'var(--liquid-chrome)',
          borderRadius: '50px',
          fontSize: '1.5rem',
          fontWeight: 'bold',
          textDecoration: 'none',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          transition: 'transform 0.3s ease',
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          Abhi WhatsApp Karein
        </a>
      </div>

      <footer style={{ marginTop: 'auto', paddingTop: '4rem', textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '1rem' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Instagram</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Twitter</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>LinkedIn</a>
          </div>
          <p>&copy; {new Date().getFullYear()} Magicweb Studio. All rights reserved.</p>
        </div>
      </footer>
    </section>
  );
}
