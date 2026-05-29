import React from 'react';
import { MessageCircle, Phone, Mail, Camera, PlayCircle, Users } from 'lucide-react';

export default function FinalCTA() {
  return (
    <>
      {/* CTA Section */}
      <section id="contact" style={{ padding: '8rem 0', background: 'var(--bg-dark)', position: 'relative', overflow: 'hidden' }}>
        {/* Big glow */}
        <div className="orb" style={{ width: 700, height: 700, background: 'rgba(0,102,255,0.15)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
        <div className="orb" style={{ width: 400, height: 400, background: 'rgba(0,212,255,0.1)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />

        {/* Animated grid */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'linear-gradient(rgba(0,212,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />

        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '50px', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.3)', fontSize: '0.85rem', color: 'var(--green)', marginBottom: '2rem' }}>
            <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', marginRight: '0.5rem', boxShadow: '0 0 8px var(--green)' }} />
            Abhi 3 Slots Available This Month
          </div>

          <h2 style={{ fontSize: '4.5rem', marginBottom: '1.5rem', lineHeight: 1.05 }}>
            Tayaar Hain Aap<br />
            <span className="grad-text">Apni Online Journey</span><br />
            Shuru Karne Ke Liye?
          </h2>

          <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
            Ek free consultation lein — 15 minute mein hum aapko batayenge ki aapki business ko exactly kya chahiye.
          </p>

          <div style={{ display: 'flex', gap: '1.2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer"
              className="btn-glow"
              style={{ fontSize: '1.2rem', padding: '1.2rem 3rem', background: 'linear-gradient(135deg, #25D366, #128C7E)', boxShadow: '0 0 30px rgba(37,211,102,0.4)' }}>
              <MessageCircle size={24} />
              WhatsApp Par Baat Karein
            </a>
            <a href="tel:+911234567890" className="btn-ghost" style={{ fontSize: '1.2rem', padding: '1.2rem 3rem' }}>
              <Phone size={22} />
              Call Karein
            </a>
          </div>

          <p style={{ color: 'var(--text-muted)', marginTop: '2rem', fontSize: '0.9rem' }}>
            ⚡ Average response time: <strong style={{ color: 'var(--white)' }}>Under 30 minutes</strong>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#010610', borderTop: '1px solid rgba(0,212,255,0.08)', padding: '4rem 0 2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '4rem' }}>
            {/* Brand */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.2rem' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(0,212,255,0.4)' }}>
                  <img src="/actual_logo.jpg" alt="MagicWeb Studio" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.3rem' }}>Magic<span style={{ color: 'var(--cyan)' }}>Web</span></span>
              </div>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '0.95rem', maxWidth: '280px', marginBottom: '1.5rem' }}>
                India ka #1 affordable web agency. Har business ke liye premium digital solutions.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {[Camera, PlayCircle, Users].map((Icon, i) => (
                  <a key={i} href="#" style={{ width: 38, height: 38, borderRadius: '10px', background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', transition: 'all 0.2s' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--cyan)'; e.currentTarget.style.borderColor = 'rgba(0,212,255,0.4)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'rgba(0,212,255,0.15)'; }}
                  ><Icon size={18} /></a>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              { head: 'Services', links: ['Website Design', 'Video Shoot', 'SEO & Ads', 'Logo Design', 'Social Media'] },
              { head: 'Company', links: ['About Us', 'Portfolio', 'Blog', 'Careers', 'Contact'] },
              { head: 'Contact', links: ['+91 12345 67890', 'info@magicweb.studio', 'Mon-Sat: 9AM-8PM', 'Delhi | Mumbai | Pan India'] },
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontWeight: 700, marginBottom: '1.2rem', color: 'var(--white)' }}>{col.head}</h4>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', transition: 'color 0.2s' }}
                        onMouseEnter={(e) => e.target.style.color = 'var(--cyan)'}
                        onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                      >{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>© 2026 MagicWeb Studio. All rights reserved. Made with ❤️ in India 🇮🇳</p>
            <div style={{ display: 'flex', gap: '2rem' }}>
              {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((link, i) => (
                <a key={i} href="#" style={{ color: 'var(--text-muted)', fontSize: '0.85rem', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--cyan)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                >{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
