import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Smartphone, ShieldCheck, Headphones, Crown, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const factors = [
  { icon: Zap, label: 'Fast Delivery', sub: '2-5 din guaranteed', color: '#FFB800' },
  { icon: Smartphone, label: '100% Mobile', sub: 'Google Core Web Vitals pass', color: '#00D4FF' },
  { icon: ShieldCheck, label: 'Secure & Reliable', sub: 'SSL + 99.9% uptime', color: '#00E676' },
  { icon: Headphones, label: 'Free Support', sub: '30 din post-delivery', color: '#A855F7' },
  { icon: Crown, label: 'Premium Quality', sub: 'Affordable prices pe', color: '#FF6B35' },
  { icon: Clock, label: '24/7 Available', sub: 'WhatsApp par hamesha', color: '#FF6EC7' },
];

const marqueeItems = ['Delhi', 'Mumbai', 'Jaipur', 'Pune', 'Surat', 'Lucknow', 'Kolkata', 'Chennai', 'Hyderabad', 'Ahmedabad', 'Chandigarh', 'Bhopal', 'Indore', 'Nagpur'];

export default function TrustFactors() {
  const headRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(headRef.current, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: headRef.current, start: 'top 85%' }
    });
    gsap.fromTo(gridRef.current.children, { opacity: 0, scale: 0.85 }, {
      opacity: 1, scale: 1, stagger: 0.1, duration: 0.7, ease: 'back.out(1.5)',
      scrollTrigger: { trigger: gridRef.current, start: 'top 80%' }
    });
  }, []);

  return (
    <section style={{ padding: '8rem 0 0', background: 'var(--bg-dark)', position: 'relative' }}>
      <div className="orb" style={{ width: 400, height: 400, background: 'rgba(0,230,118,0.06)', top: '20%', right: '10%' }} />

      <div className="container">
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: '5rem', opacity: 0 }}>
          <div style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '50px', background: 'rgba(0,102,255,0.1)', border: '1px solid rgba(0,102,255,0.25)', fontSize: '0.85rem', color: 'var(--electric-blue)', marginBottom: '1.5rem' }}>
            Why MagicWeb?
          </div>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
            Hum Hi Kyun? <span className="grad-text">Ye Raha Jawab</span>
          </h2>
        </div>

        <div ref={gridRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '6rem' }}>
          {factors.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="glass-card" style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start', opacity: 0 }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = `0 20px 50px ${f.color}18`}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = ''}
              >
                <div style={{ width: 54, height: 54, borderRadius: '14px', background: `${f.color}15`, border: `1px solid ${f.color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={26} color={f.color} strokeWidth={1.8} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.3rem' }}>{f.label}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{f.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Marquee cities */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '1.5rem 0', overflow: 'hidden', position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: 80, height: '100%', background: 'linear-gradient(to right, var(--bg-dark), transparent)', zIndex: 2 }} />
          <div style={{ position: 'absolute', right: 0, top: 0, width: 80, height: '100%', background: 'linear-gradient(to left, var(--bg-dark), transparent)', zIndex: 2 }} />
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((city, i) => (
              <span key={i} style={{ whiteSpace: 'nowrap', color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: 'var(--cyan)' }}>●</span> {city}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
