import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Video, PenTool, Image, CreditCard, Search } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { icon: Globe, title: 'Website Development', price: '₹9,999', time: '2-5 din', desc: 'Mobile-first, super fast, aur ek professional look jo customers ka trust jeet le. React, Next.js ya WordPress — aap choose karo.', color: '#0066FF', size: 'large' },
  { icon: Video, title: 'Video & Reels', price: '₹4,999', time: '3 din', desc: 'Studio quality product videos, brand films aur Instagram reels jo viral hone ke liye bane hain.', color: '#FF6B35', size: 'normal' },
  { icon: PenTool, title: 'Logo & Branding', price: '₹2,999', time: '2 din', desc: 'Ek memorable logo jo aapki brand ki pehchaan bane aur hamesha yaad rahe.', color: '#A855F7', size: 'normal' },
  { icon: Image, title: 'Social Media Design', price: '₹1,999/mo', time: 'Ongoing', desc: 'Har post, story aur banner jo feed mein stand out kare aur followers badhaye.', color: '#FF6EC7', size: 'normal' },
  { icon: Search, title: 'SEO & Google Ads', price: '₹7,999/mo', time: 'Results in 30 din', desc: 'Google pe #1 rank karo. Local SEO, Google My Business aur paid ads — sab ek package mein.', color: '#00E676', size: 'normal' },
  { icon: CreditCard, title: 'Business Cards & Print', price: '₹999', time: '1 din', desc: 'Premium business cards, brochures aur visiting cards jo impression chhod jaate hain.', color: '#FFB800', size: 'normal' },
];

export default function Services() {
  const headRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(headRef.current, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: headRef.current, start: 'top 85%' }
    });
    gsap.fromTo(gridRef.current.children, { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 80%' }
    });
  }, []);

  return (
    <section id="services" style={{ padding: '8rem 0', background: 'linear-gradient(180deg, var(--bg-dark) 0%, var(--bg-card) 50%, var(--bg-dark) 100%)', position: 'relative' }}>
      <div className="orb" style={{ width: 500, height: 500, background: 'rgba(0,212,255,0.06)', bottom: '10%', left: '-10%' }} />

      <div className="container">
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: '5rem', opacity: 0 }}>
          <div style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '50px', background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.25)', fontSize: '0.85rem', color: '#A855F7', marginBottom: '1.5rem' }}>
            Hamari Services
          </div>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
            Jo Chahiye, <span className="grad-text">Sab Milega</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto' }}>
            Website se Video tak, Logo se SEO tak — ek hi jagah pe aapke business ke liye sab kuch.
          </p>
        </div>

        <div ref={gridRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'auto auto', gap: '1.5rem' }}>
          {services.map((svc, i) => {
            const Icon = svc.icon;
            const isLarge = svc.size === 'large';
            return (
              <div key={i} className="glass-card"
                style={{ gridColumn: isLarge ? 'span 1' : 'span 1', gridRow: isLarge ? 'span 2' : 'span 1', display: 'flex', flexDirection: 'column', justifyContent: isLarge ? 'space-between' : 'flex-start', opacity: 0, border: isLarge ? `1px solid ${svc.color}33` : undefined }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = `0 20px 60px ${svc.color}22`}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = ''}
              >
                {/* Icon */}
                <div>
                  <div style={{ width: 54, height: 54, borderRadius: '14px', background: `${svc.color}15`, border: `1px solid ${svc.color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <Icon size={26} color={svc.color} strokeWidth={1.8} />
                  </div>
                  <h3 style={{ fontSize: isLarge ? '1.8rem' : '1.2rem', marginBottom: '0.75rem' }}>{svc.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.7' }}>{svc.desc}</p>
                </div>

                {/* Price & time */}
                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-head)', fontSize: isLarge ? '2rem' : '1.4rem', fontWeight: 800, color: svc.color }}>{svc.price}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>⏱ {svc.time}</div>
                  </div>
                  {isLarge && (
                    <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="btn-glow" style={{ fontSize: '0.9rem', padding: '0.8rem 1.8rem' }}>
                      Start Now →
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
