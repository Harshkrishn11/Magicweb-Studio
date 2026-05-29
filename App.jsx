import React, { useEffect, useRef, useState } from 'react';
import './index.css';

/* ─── Real contact details ─── */
const PHONE = '917361911394';
const EMAIL = 'hraj12104@gmail.com';
const WA_MSG = encodeURIComponent('Hi MagicWeb Studio! 👋 Mujhe apne business ke liye website banani hai. Please details share karein.');
const WA_LINK = `https://wa.me/${PHONE}?text=${WA_MSG}`;

/* ─── Utility: Intersection Observer hook ─── */
function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.15, ...options });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ─── Animated Counter ─── */
function Counter({ to, suffix = '', duration = 2000 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const tick = () => {
          const progress = Math.min((Date.now() - start) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          setVal(Math.floor(ease * to));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ─── Floating Emoji ─── */
function FloatEmoji({ emoji, style = {}, anim = 'float' }) {
  const anims = { float: 'float 4s ease-in-out infinite', floatB: 'floatB 5s ease-in-out infinite', floatC: 'floatC 3.5s ease-in-out infinite' };
  return (
    <span style={{ display: 'inline-block', fontSize: '2.5rem', animation: anims[anim] || anims.float, userSelect: 'none', filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.5))', ...style }}>
      {emoji}
    </span>
  );
}

/* ══════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1000,
      padding: '1rem 0',
      background: scrolled ? 'rgba(10,10,10,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(24px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : 'none',
      transition: 'all 0.4s ease',
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ width: 40, height: 40, borderRadius: '12px', overflow: 'hidden', border: '1.5px solid rgba(255,184,0,0.4)', boxShadow: '0 0 15px rgba(255,184,0,0.2)' }}>
            <img src="/actual_logo.jpg" alt="MagicWeb" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px' }}>
            Magic<span style={{ background: 'linear-gradient(90deg, #FFB800, #00F0FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Web</span>
          </span>
        </div>
        {/* Links */}
        <div style={{ display: 'flex', gap: '2rem', fontSize: '0.95rem', fontWeight: 500, color: 'rgba(255,255,255,0.65)' }}>
          {['Services', 'Portfolio', 'Pricing'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              onMouseEnter={e => e.target.style.color = '#fff'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.65)'}
              style={{ transition: 'color 0.2s' }}>{l}</a>
          ))}
        </div>
        {/* CTA */}
        <a href={WA_LINK} target="_blank" rel="noreferrer" style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          padding: '0.65rem 1.4rem', borderRadius: '50px',
          background: 'linear-gradient(135deg, rgba(255,184,0,0.15), rgba(0,240,255,0.1))',
          border: '1px solid rgba(255,184,0,0.35)',
          fontSize: '0.9rem', fontWeight: 600,
          transition: 'all 0.3s ease',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,184,0,0.25), rgba(0,240,255,0.2))'; e.currentTarget.style.borderColor = 'rgba(255,184,0,0.6)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,184,0,0.15), rgba(0,240,255,0.1))'; e.currentTarget.style.borderColor = 'rgba(255,184,0,0.35)'; }}
        >
          💬 WhatsApp
        </a>
      </div>
    </nav>
  );
}

/* ══════════════════════════════════════════
   SCREEN 1 — THE STUDIO HERO
══════════════════════════════════════════ */
function Hero() {
  const [ref, visible] = useReveal();

  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: '80px' }}>

      {/* ── Animated orbs ── */}
      <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,184,0,0.18) 0%, transparent 70%)', top: '-10%', left: '-15%', animation: 'orb-1 12s ease-in-out infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,240,255,0.14) 0%, transparent 70%)', bottom: '0%', right: '-10%', animation: 'orb-2 15s ease-in-out infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,184,0,0.1) 0%, transparent 70%)', top: '40%', right: '30%', animation: 'orb-3 10s ease-in-out infinite', pointerEvents: 'none' }} />

      {/* ── Grid pattern ── */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '80px 80px', maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)', pointerEvents: 'none' }} />

      <div className="container" ref={ref} style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '4rem 2rem' }}>

        {/* ── Badge ── */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.45rem 1.1rem', borderRadius: '50px', background: 'rgba(255,184,0,0.08)', border: '1px solid rgba(255,184,0,0.25)', fontSize: '0.85rem', fontWeight: 600, color: '#FFB800', marginBottom: '2rem', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(20px)', transition: 'all 0.6s ease' }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#FFB800', boxShadow: '0 0 8px #FFB800', display: 'inline-block' }} />
          🇮🇳 India's Premium Creative Studio
        </div>

        {/* ── Headline ── */}
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(40px)', transition: 'all 0.8s ease 0.1s' }}>
          <h1 style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', fontWeight: 900, lineHeight: 1.0, letterSpacing: '-2px', marginBottom: '1.5rem' }}>
            Aapka Business Badhega,<br />
            <span style={{ background: 'linear-gradient(90deg, #FFB800 0%, #FF8C00 40%, #00F0FF 100%)', backgroundSize: '200% auto', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'shimmer 4s linear infinite' }}>
              Jab Hogi Online Pehchaan!
            </span>{' '}
            <FloatEmoji emoji="🚀" style={{ fontSize: '3.5rem', verticalAlign: 'middle' }} anim="floatB" />
            <FloatEmoji emoji="✨" style={{ fontSize: '2.5rem', verticalAlign: 'middle', animationDelay: '0.5s' }} anim="floatC" />
          </h1>
        </div>

        {/* ── Subheadline ── */}
        <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.3rem)', color: 'rgba(255,255,255,0.6)', maxWidth: '640px', margin: '0 auto 3rem', lineHeight: 1.65, fontWeight: 400, opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(30px)', transition: 'all 0.8s ease 0.2s' }}>
          Premium websites and digital branding for Gyms, Cafés, Clinics, and local businesses.<br />
          <strong style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>100% Studio Quality. Sirf ₹1,999 se shuruaat! 🔥</strong>
        </p>

        {/* ── CTA buttons ── */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '5rem', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(30px)', transition: 'all 0.8s ease 0.3s' }}>
          {/* Primary */}
          <a href={WA_LINK} target="_blank" rel="noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
            padding: '1.1rem 2.5rem', borderRadius: '50px',
            background: 'linear-gradient(135deg, #FFB800 0%, #FF8C00 50%, #FFB800 100%)',
            backgroundSize: '200% auto',
            color: '#0A0A0A', fontWeight: 800, fontSize: '1.1rem',
            boxShadow: '0 8px 40px rgba(255,184,0,0.45)',
            transition: 'all 0.3s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.backgroundPosition = 'right center'; e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)'; e.currentTarget.style.boxShadow = '0 16px 60px rgba(255,184,0,0.6)'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundPosition = 'left center'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 40px rgba(255,184,0,0.45)'; }}
          >
            <span style={{ fontSize: '1.3rem', animation: 'floatC 2s ease-in-out infinite' }}>⚡</span>
            Start Your Project
          </a>

          {/* Secondary — glassmorphic */}
          <a href="#services" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
            padding: '1.1rem 2.5rem', borderRadius: '50px',
            background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.15)',
            color: '#fff', fontWeight: 600, fontSize: '1.1rem',
            transition: 'all 0.3s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.borderColor = 'rgba(0,240,255,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
          >
            Hamare Kaam Dekho →
          </a>
        </div>

        {/* ── Mock device ── */}
        <div style={{ position: 'relative', display: 'inline-block', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'scale(0.9)', transition: 'all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.4s' }}>
          
          {/* Laptop */}
          <div style={{ display: 'inline-block', position: 'relative', animation: 'floatB 8s ease-in-out infinite' }}>
            {/* Main Laptop Body */}
            <div style={{ 
              width: 'min(640px, 92vw)', 
              background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)', 
              border: '1px solid rgba(255,255,255,0.15)', 
              borderRadius: '24px 24px 0 0', 
              padding: '16px', 
              backdropFilter: 'blur(24px)', 
              boxShadow: '0 -20px 80px rgba(255,184,0,0.15), 0 40px 100px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.2)' 
            }}>
              {/* Screen bar */}
              <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '12px 12px 0 0', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)' }}>
                {['#FF5F57','#FFBD2E','#28CA41'].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c, boxShadow: `0 0 10px ${c}88` }} />)}
                <div style={{ flex: 1, height: 20, background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginLeft: '12px', border: '1px solid rgba(255,255,255,0.05)' }} />
              </div>
              
              {/* Website mockup (Inner screen) */}
              <div style={{ borderRadius: '10px', overflow: 'hidden', height: '320px', position: 'relative', border: '1px solid rgba(0,0,0,0.8)', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)' }}>
                <img src="/actual_model.png" alt="Website mockup" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                
                {/* Gradient overlay */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(255,184,0,0.15) 0%, rgba(0,240,255,0.05) 100%)', pointerEvents: 'none' }} />
                
                {/* Mini Navbar inside Mockup */}
                <div style={{ position: 'absolute', top: 16, left: 16, right: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,184,0,0.4)', borderRadius: '10px', padding: '6px 14px', fontSize: '0.8rem', fontWeight: 800, color: '#FFB800', boxShadow: '0 4px 15px rgba(0,0,0,0.5)' }}>
                    ✨ MagicWeb
                  </div>
                  <div style={{ background: 'linear-gradient(135deg, #FFB800, #FF8C00)', borderRadius: '8px', padding: '6px 14px', fontSize: '0.75rem', fontWeight: 800, color: '#000', boxShadow: '0 4px 15px rgba(255,184,0,0.4)' }}>
                    Get Started ⚡
                  </div>
                </div>
              </div>
            </div>
            
            {/* Laptop Base (Keyboard area edge) */}
            <div style={{ width: '100%', height: '14px', background: 'linear-gradient(90deg, #1a1a1a, #333, #1a1a1a)', borderRadius: '0 0 6px 6px', borderTop: '1px solid rgba(255,255,255,0.2)', boxShadow: '0 10px 20px rgba(0,0,0,0.8)' }} />
            <div style={{ width: '20%', height: '8px', background: '#111', borderRadius: '0 0 8px 8px', margin: '0 auto', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)' }} />
          </div>

          {/* Floating phone */}
          <div style={{ position: 'absolute', right: '-10%', bottom: '5%', width: '140px', animation: 'float 6s ease-in-out infinite 1.5s', zIndex: 10 }}>
            {/* Phone Body */}
            <div style={{ 
              background: 'linear-gradient(135deg, rgba(40,40,40,0.9) 0%, rgba(10,10,10,0.95) 100%)', 
              border: '2px solid rgba(255,255,255,0.15)', 
              borderRadius: '24px', 
              padding: '8px', 
              backdropFilter: 'blur(20px)', 
              boxShadow: '-20px 20px 60px rgba(0,0,0,0.8), inset 0 1px 2px rgba(255,255,255,0.3)',
              transform: 'rotate(-5deg)'
            }}>
              {/* Dynamic Island Notch */}
              <div style={{ width: '40px', height: '12px', background: '#000', borderRadius: '10px', margin: '0 auto 8px', boxShadow: 'inset 0 -1px 2px rgba(255,255,255,0.1)' }} />
              
              {/* Phone Screen */}
              <div style={{ height: '260px', borderRadius: '16px', overflow: 'hidden', position: 'relative', border: '1px solid #000' }}>
                <img src="/actual_model.png" alt="mobile mockup" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(10,10,10,0.8) 0%, transparent 50%)' }} />
              </div>
            </div>
          </div>

          {/* Floating badge 1 (Left top) */}
          <div style={{ 
            position: 'absolute', left: '-18%', top: '15%', 
            background: 'linear-gradient(135deg, rgba(20,20,20,0.9), rgba(10,10,10,0.95))', 
            backdropFilter: 'blur(24px)', 
            border: '1px solid rgba(255,184,0,0.4)', 
            borderRadius: '16px', 
            padding: '12px 18px', 
            animation: 'floatC 4s ease-in-out infinite 0.2s',
            boxShadow: '0 20px 40px rgba(0,0,0,0.6), 0 0 20px rgba(255,184,0,0.15)',
            zIndex: 10
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: 36, height: 36, borderRadius: '10px', background: 'rgba(255,184,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>⚡</div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginBottom: '2px', textTransform: 'uppercase', letterSpacing: '1px' }}>Website Ready</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#FFB800' }}>Sirf 2 Din!</div>
              </div>
            </div>
          </div>

          {/* Floating badge 2 (Left bottom) */}
          <div style={{ 
            position: 'absolute', left: '-12%', bottom: '20%', 
            background: 'linear-gradient(135deg, rgba(20,20,20,0.9), rgba(10,10,10,0.95))', 
            backdropFilter: 'blur(24px)', 
            border: '1px solid rgba(0,240,255,0.4)', 
            borderRadius: '16px', 
            padding: '12px 18px', 
            animation: 'floatB 5.5s ease-in-out infinite 1.2s',
            boxShadow: '0 20px 40px rgba(0,0,0,0.6), 0 0 20px rgba(0,240,255,0.15)',
            zIndex: 10
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: 36, height: 36, borderRadius: '10px', background: 'rgba(0,240,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>⭐</div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginBottom: '2px', textTransform: 'uppercase', letterSpacing: '1px' }}>Happy Clients</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#00F0FF' }}>250+</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   SCREEN 2 — HAMARI SERVICES (Bento Grid)
══════════════════════════════════════════ */
const services = [
  { emoji: '💻', title: 'Website Development', sub: 'Modern, Fast aur Mobile Friendly', desc: 'Ek aisi website jo customers ko wow kare aur business badhaye. React, WordPress — aap choose karo.', color: '#00F0FF', span: 'col' },
  { emoji: '🎥', title: 'Professional Video Shoot', sub: 'Studio Quality Ads', desc: 'Instagram Reels, Product Videos aur Brand Films — sab studio quality mein.', color: '#FF6B35', span: '' },
  { emoji: '🎨', title: 'Logo Design', sub: 'Unique Brand Identity', desc: 'Ek logo jo aapki brand ki pehchaan bane — bold, memorable, aur professional.', color: '#FFB800', span: '' },
  { emoji: '🖼️', title: 'Banner Template Design', sub: 'Social Media Promotion', desc: 'Har post, story, aur banner jo feed mein stand out kare.', color: '#A855F7', span: '' },
  { emoji: '📇', title: 'Business Card Design', sub: 'Premium Print Design', desc: 'First impression hamesha lasting hoti hai — premium cards jo yaad rahein.', color: '#00E676', span: '' },
];

function ServiceCard({ emoji, title, sub, desc, color, delay = 0 }) {
  const [hovered, setHovered] = useState(false);
  const [ref, visible] = useReveal();

  return (
    <div ref={ref} style={{
      background: 'rgba(255,255,255,0.04)',
      border: `1px solid ${hovered ? color + '55' : 'rgba(255,255,255,0.08)'}`,
      borderRadius: '24px',
      padding: '2rem',
      cursor: 'default',
      transition: 'all 0.4s cubic-bezier(0.175,0.885,0.32,1.275)',
      transform: visible ? (hovered ? 'translateY(-10px)' : 'translateY(0)') : 'translateY(50px)',
      opacity: visible ? 1 : 0,
      boxShadow: hovered ? `0 20px 60px ${color}20, 0 0 0 1px ${color}22` : '0 4px 24px rgba(0,0,0,0.3)',
      backdropFilter: 'blur(10px)',
      transitionDelay: `${delay}ms`,
      position: 'relative',
      overflow: 'hidden',
    }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Glow corner */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: '120px', height: '120px', background: `radial-gradient(circle at top right, ${color}18, transparent 70%)`, pointerEvents: 'none', borderRadius: '0 24px 0 0' }} />

      {/* Emoji */}
      <div style={{ fontSize: '3rem', marginBottom: '1.2rem', display: 'inline-block', animation: hovered ? 'emojiPop 0.5s ease forwards' : `float ${3.5 + Math.random()}s ease-in-out infinite`, filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.4))' }}>
        {emoji}
      </div>

      {/* Tag */}
      <div style={{ display: 'inline-block', fontSize: '0.72rem', fontWeight: 700, color: color, background: `${color}18`, border: `1px solid ${color}33`, borderRadius: '50px', padding: '0.25rem 0.7rem', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
        {sub}
      </div>

      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.6rem', color: '#fff' }}>{title}</h3>
      <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.65 }}>{desc}</p>

      {/* Arrow */}
      <div style={{ marginTop: '1.5rem', color: color, fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem', opacity: hovered ? 1 : 0.4, transition: 'opacity 0.3s ease' }}>
        Abhi Book Karein <span style={{ transition: 'transform 0.3s ease', display: 'inline-block', transform: hovered ? 'translateX(4px)' : 'none' }}>→</span>
      </div>
    </div>
  );
}

function Services() {
  const [headRef, headVisible] = useReveal();
  return (
    <section id="services" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="container">
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: '4rem', opacity: headVisible ? 1 : 0, transform: headVisible ? 'none' : 'translateY(30px)', transition: 'all 0.7s ease' }}>
          <div style={{ display: 'inline-block', fontSize: '0.8rem', fontWeight: 700, color: '#FFB800', background: 'rgba(255,184,0,0.08)', border: '1px solid rgba(255,184,0,0.2)', borderRadius: '50px', padding: '0.35rem 1rem', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1.2rem' }}>
            Hamari Services
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', fontWeight: 900, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: '1rem' }}>
            Jo Chahiye,{' '}
            <span style={{ background: 'linear-gradient(90deg, #FFB800, #00F0FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Sab Milega</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem', maxWidth: '540px', margin: '0 auto' }}>Website se Video tak, Logo se Branding tak — ek jagah, sab kuch.</p>
        </div>

        {/* Bento grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'auto auto', gap: '1.25rem' }}>
          {/* Large feature card */}
          <div style={{ gridColumn: '1 / 2', gridRow: '1 / 3' }}>
            <ServiceCard {...services[0]} delay={0} />
          </div>
          <div style={{ gridColumn: '2 / 3', gridRow: '1 / 2' }}><ServiceCard {...services[1]} delay={80} /></div>
          <div style={{ gridColumn: '3 / 4', gridRow: '1 / 2' }}><ServiceCard {...services[2]} delay={160} /></div>
          <div style={{ gridColumn: '2 / 3', gridRow: '2 / 3' }}><ServiceCard {...services[3]} delay={240} /></div>
          <div style={{ gridColumn: '3 / 4', gridRow: '2 / 3' }}><ServiceCard {...services[4]} delay={320} /></div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   SCREEN 3 — HAR BUSINESS KE LIYE PERFECT
══════════════════════════════════════════ */
const audiences = [
  { emoji: '🏋️', label: 'Gym & Fitness', tagline: 'Memberships badhao', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=700&auto=format&fit=crop', color: '#FF6B35' },
  { emoji: '☕', label: 'Café & Restaurant', tagline: 'Humesha full house', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=700&auto=format&fit=crop', color: '#FFB800' },
  { emoji: '🩺', label: 'Clinic & Doctor', tagline: 'Patients ka trust', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=700&auto=format&fit=crop', color: '#00F0FF' },
  { emoji: '🏫', label: 'Coaching Center', tagline: 'Admissions double', img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=700&auto=format&fit=crop', color: '#A855F7' },
  { emoji: '💆', label: 'Salon & Spa', tagline: 'Beauty business chamkao', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=700&auto=format&fit=crop', color: '#FF6EC7' },
  { emoji: '🛒', label: 'Retail & eCommerce', tagline: 'Online store kholo', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=700&auto=format&fit=crop', color: '#00E676' },
];

function AudienceCard({ emoji, label, tagline, img, color }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ flex: '0 0 320px', height: '420px', borderRadius: '28px', overflow: 'hidden', position: 'relative', cursor: 'pointer', border: `1px solid ${hovered ? color + '55' : 'rgba(255,255,255,0.06)'}`, transition: 'all 0.4s ease', transform: hovered ? 'scale(1.03)' : 'scale(1)', boxShadow: hovered ? `0 30px 80px ${color}25` : '0 10px 40px rgba(0,0,0,0.5)' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img src={img} alt={label} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease', transform: hovered ? 'scale(1.08)' : 'scale(1)' }} />
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, rgba(10,10,10,0.1) 0%, rgba(10,10,10,0.85) 70%)` }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2rem' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', animation: hovered ? 'emojiPop 0.5s ease' : `float 4s ease-in-out infinite`, display: 'inline-block' }}>{emoji}</div>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: color, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '0.4rem', background: `${color}22`, border: `1px solid ${color}44`, borderRadius: '50px', padding: '0.2rem 0.7rem', display: 'inline-block' }}>{tagline}</div>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', marginTop: '0.5rem' }}>{label}</h3>
      </div>
    </div>
  );
}

function Audience() {
  const [headRef, headVisible] = useReveal();
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e) => { setIsDragging(true); startX.current = e.pageX - trackRef.current.offsetLeft; scrollLeft.current = trackRef.current.scrollLeft; };
  const onMouseMove = (e) => { if (!isDragging) return; e.preventDefault(); const x = e.pageX - trackRef.current.offsetLeft; trackRef.current.scrollLeft = scrollLeft.current - (x - startX.current); };
  const onMouseUp = () => setIsDragging(false);

  return (
    <section id="portfolio" style={{ padding: '8rem 0', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,184,0,0.05), transparent)' }} />

      <div ref={headRef} style={{ opacity: headVisible ? 1 : 0, transform: headVisible ? 'none' : 'translateY(30px)', transition: 'all 0.7s ease', textAlign: 'center', marginBottom: '4rem', padding: '0 2rem' }}>
        <div style={{ display: 'inline-block', fontSize: '0.8rem', fontWeight: 700, color: '#00F0FF', background: 'rgba(0,240,255,0.08)', border: '1px solid rgba(0,240,255,0.2)', borderRadius: '50px', padding: '0.35rem 1rem', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1.2rem' }}>
          Har Business Ke Liye Perfect
        </div>
        <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', fontWeight: 900, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: '1rem' }}>
          Har Business Ke Liye{' '}
          <span style={{ background: 'linear-gradient(90deg, #FFB800, #FF6B35)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Perfect
          </span>
        </h2>

      </div>

      {/* Horizontal scroll */}
      <div ref={trackRef} style={{ display: 'flex', gap: '1.25rem', overflowX: 'auto', padding: '1rem 2rem 2rem', scrollbarWidth: 'none', cursor: isDragging ? 'grabbing' : 'grab' }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        <div style={{ width: '2rem', flexShrink: 0 }} />
        {audiences.map((a, i) => <AudienceCard key={i} {...a} />)}
        <div style={{ width: '2rem', flexShrink: 0 }} />
      </div>

      {/* Fade edges */}
      <div style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: '100px', height: '100%', background: 'linear-gradient(to right, var(--obsidian), transparent)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', width: '100px', height: '100%', background: 'linear-gradient(to left, var(--obsidian), transparent)', pointerEvents: 'none' }} />
    </section>
  );
}

/* ══════════════════════════════════════════
   SCREEN 4 — THE MAGICWEB ADVANTAGE
══════════════════════════════════════════ */
const advantages = [
  { emoji: '⚡', title: 'Fast Delivery', sub: 'Sirf 2 Din Mein Website Ready!', color: '#FFB800', desc: 'Speed is our superpower. No delays, no excuses.' },
  { emoji: '📱', title: 'Mobile Friendly', sub: '100% Responsive Design', color: '#00F0FF', desc: 'Google pe rank karo aur mobile users ko impress karo.' },
  { emoji: '🛡️', title: 'Secure & Reliable', sub: 'SSL + 99.9% Uptime', color: '#00E676', desc: 'Aapki website hamesha online aur safe rahegi.' },
  { emoji: '👑', title: 'Premium Quality', sub: 'Affordable Price Mein!', color: '#A855F7', desc: 'Apple-level design, Indian budget mein.' },
];

function Advantage() {
  const [headRef, headVisible] = useReveal();

  return (
    <section id="why" style={{ padding: '8rem 0', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(168,85,247,0.06), transparent)' }} />
      <div className="container">
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: '5rem', opacity: headVisible ? 1 : 0, transform: headVisible ? 'none' : 'translateY(30px)', transition: 'all 0.7s ease' }}>
          <div style={{ display: 'inline-block', fontSize: '0.8rem', fontWeight: 700, color: '#A855F7', background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.2)', borderRadius: '50px', padding: '0.35rem 1rem', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1.2rem' }}>
            The MagicWeb Advantage
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', fontWeight: 900, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: '1rem' }}>
            Hum Hi Kyun?{' '}
            <span style={{ background: 'linear-gradient(90deg, #A855F7, #00F0FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Ye Raha Jawab</span>
          </h2>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1px', background: 'rgba(255,255,255,0.06)', borderRadius: '24px', overflow: 'hidden', marginBottom: '4rem' }}>
          {[{ n: 250, s: '+', l: 'Websites Delivered', c: '#FFB800' }, { n: 98, s: '%', l: 'Client Satisfaction', c: '#00F0FF' }, { n: 2, s: ' Days', l: 'Avg. Delivery Time', c: '#A855F7' }].map((s, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.03)', padding: '3rem 2rem', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font)', fontSize: '3.5rem', fontWeight: 900, color: s.c, lineHeight: 1, marginBottom: '0.5rem' }}>
                <Counter to={s.n} suffix={s.s} />
              </div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem', fontWeight: 500 }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Advantage cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
          {advantages.map((adv, i) => {
            const [ref, visible] = useReveal();
            const [hovered, setHovered] = useState(false);
            return (
              <div key={i} ref={ref} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${hovered ? adv.color + '55' : 'rgba(255,255,255,0.08)'}`, borderRadius: '24px', padding: '2.5rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start', cursor: 'default', transition: 'all 0.4s ease', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(40px)', transitionDelay: `${i * 100}ms`, boxShadow: hovered ? `0 20px 60px ${adv.color}18` : 'none' }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                <div style={{ fontSize: '3.2rem', animation: `float ${4 + i * 0.5}s ease-in-out infinite`, flexShrink: 0, filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.5))' }}>{adv.emoji}</div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: adv.color, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.4rem' }}>{adv.sub}</div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>{adv.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>{adv.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   PRICING SECTION — ₹1,999 ONLY
══════════════════════════════════════════ */
const pricingFeatures = [
  { emoji: '💻', text: 'Professional Website' },
  { emoji: '📱', text: '100% Mobile Friendly' },
  { emoji: '⚡', text: 'Ready in Just 2 Days' },
  { emoji: '🔍', text: 'Basic SEO Setup' },
  { emoji: '💬', text: 'WhatsApp Button' },
  { emoji: '🛡️', text: 'SSL Secure + Hosting' },
  { emoji: '🔄', text: 'Free Revisions' },
  { emoji: '🎨', text: 'Custom Design' },
];

function Pricing() {
  const [ref, visible] = useReveal();
  const [hovered, setHovered] = useState(false);

  return (
    <section id="pricing" style={{ padding: '8rem 0', position: 'relative', overflow: 'hidden' }}>
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,184,0,0.08) 0%, transparent 65%)' }} />
      <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,184,0,0.12), transparent 70%)', top: '10%', right: '5%', animation: 'orb-2 12s ease-in-out infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,240,255,0.08), transparent 70%)', bottom: '10%', left: '5%', animation: 'orb-3 10s ease-in-out infinite', pointerEvents: 'none' }} />

      <div className="container">
        <div ref={ref} style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center',
          opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(50px)',
          transition: 'all 0.9s cubic-bezier(0.175,0.885,0.32,1.275)',
        }}>

          {/* ── Left: Price Reveal ── */}
          <div>
            <div style={{ display: 'inline-block', fontSize: '0.8rem', fontWeight: 700, color: '#FFB800', background: 'rgba(255,184,0,0.08)', border: '1px solid rgba(255,184,0,0.25)', borderRadius: '50px', padding: '0.4rem 1rem', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '2rem' }}>
              💰 Zero Hidden Charges · GST Included
            </div>

            <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-2px', marginBottom: '1.5rem' }}>
              Ek Premium Website<br />
              <span style={{ color: 'rgba(255,255,255,0.45)', fontWeight: 400, fontSize: '0.65em' }}>sirf itne mein</span>
            </h2>

            {/* Big Price Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'flex-start', gap: '0.5rem',
              marginBottom: '1.2rem',
            }}>
              <span style={{ fontSize: '2rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem', lineHeight: 1 }}>₹</span>
              <span style={{
                fontSize: 'clamp(5rem, 10vw, 8rem)', fontWeight: 900, lineHeight: 1,
                background: 'linear-gradient(135deg, #FFB800 0%, #FF8C00 50%, #FFD055 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 40px rgba(255,184,0,0.4))',
                letterSpacing: '-4px',
              }}>1,999</span>
            </div>

            {/* Crossed out old price */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
              <span style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.25)', textDecoration: 'line-through' }}>₹9,999</span>
              <span style={{ background: 'rgba(0,230,118,0.15)', border: '1px solid rgba(0,230,118,0.3)', color: '#00E676', fontSize: '0.85rem', fontWeight: 700, padding: '0.3rem 0.8rem', borderRadius: '50px' }}>
                80% OFF 🎉
              </span>
            </div>

            {/* CTA Button */}
            <a href={WA_LINK} target="_blank" rel="noreferrer"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
                padding: '1.2rem 3rem', borderRadius: '50px',
                background: 'linear-gradient(135deg, #FFB800 0%, #FF8C00 100%)',
                color: '#000', fontWeight: 800, fontSize: '1.2rem',
                textDecoration: 'none',
                boxShadow: hovered ? '0 20px 60px rgba(255,184,0,0.6)' : '0 10px 40px rgba(255,184,0,0.4)',
                transform: hovered ? 'translateY(-4px) scale(1.03)' : 'none',
                transition: 'all 0.3s cubic-bezier(0.175,0.885,0.32,1.275)',
              }}>
              <span style={{ fontSize: '1.4rem' }}>💬</span>
              Abhi Book Karein — ₹1,999
            </a>

            <p style={{ marginTop: '1.2rem', color: 'rgba(255,255,255,0.35)', fontSize: '0.88rem' }}>
              📞 <a href={`tel:+${PHONE}`} style={{ color: '#FFB800', fontWeight: 600, textDecoration: 'none' }}>+91 73619 11394</a>
              {' · '}
              ✉️ <a href={`mailto:${EMAIL}`} style={{ color: '#00F0FF', fontWeight: 600, textDecoration: 'none' }}>{EMAIL}</a>
            </p>
          </div>

          {/* ── Right: Feature Grid ── */}
          <div>
            {/* Glass card wrapping features */}
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '32px',
              padding: '2.5rem',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 0 80px rgba(255,184,0,0.06), inset 0 1px 0 rgba(255,255,255,0.06)',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Top glow line */}
              <div style={{ position: 'absolute', top: 0, left: '10%', width: '80%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,184,0,0.5), transparent)' }} />

              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FFB800', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00E676', boxShadow: '0 0 8px #00E676', display: 'inline-block' }} />
                Sab Kuch Included Hai
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {pricingFeatures.map((feat, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '14px', padding: '0.9rem 1rem',
                    transition: 'all 0.3s ease',
                    animation: `float ${4 + (i * 0.3)}s ease-in-out infinite`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,184,0,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,184,0,0.25)'; e.currentTarget.style.transform = 'scale(1.04)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'none'; }}
                  >
                    <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{feat.emoji}</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'rgba(255,255,255,0.8)', lineHeight: 1.3 }}>{feat.text}</span>
                  </div>
                ))}
              </div>

              {/* Bottom trust strip */}
              <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['50% Advance', '50% On Delivery', 'UPI · Card · EMI'].map((t, i) => (
                  <span key={i} style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span style={{ color: '#00E676' }}>✓</span> {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════

   SCREEN 5 — THE VIP CONNECTION
══════════════════════════════════════════ */
function Footer() {
  const [ref, visible] = useReveal();
  return (
    <>
      {/* CTA Block */}
      <section id="contact" style={{ padding: '8rem 0', position: 'relative', overflow: 'hidden' }}>
        {/* Full gradient bg */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,184,0,0.12) 0%, rgba(0,10,20,0.8) 40%, rgba(0,240,255,0.08) 100%)' }} />
        <div style={{ position: 'absolute', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,184,0,0.15), transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animation: 'orb-1 12s ease-in-out infinite', pointerEvents: 'none' }} />

        <div ref={ref} className="container" style={{ position: 'relative', textAlign: 'center' }}>
          {/* Trust badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.2rem', borderRadius: '50px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '2.5rem', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(20px)', transition: 'all 0.6s ease' }}>
            🛡️ Aapka Bharosa, Hamari Zimmedari
          </div>

          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 900, letterSpacing: '-2px', lineHeight: 1.05, marginBottom: '1.5rem', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(40px)', transition: 'all 0.8s ease 0.1s' }}>
            Better Website.<br />
            <span style={{ background: 'linear-gradient(90deg, #FFB800 0%, #FF8C00 50%, #00F0FF 100%)', backgroundSize: '200% auto', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'shimmer 4s linear infinite' }}>
              Better Pehchaan.
            </span><br />
            Better Business. 🤝
          </h2>

          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.15rem', marginBottom: '4rem', maxWidth: '560px', margin: '0 auto 4rem', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(30px)', transition: 'all 0.8s ease 0.2s' }}>
            Free consultation lein — aaj hi apni brand ki nayi shuruaat karein.
          </p>

          {/* WhatsApp Mega Button */}
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(30px)', transition: 'all 0.8s ease 0.3s' }}>
            <a href={WA_LINK} target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: '1rem',
              padding: '1.4rem 4rem', borderRadius: '100px',
              background: 'linear-gradient(135deg, #25D366, #128C7E)',
              color: '#fff', fontWeight: 800, fontSize: '1.4rem',
              animation: 'waPulse 3s ease-in-out infinite',
              boxShadow: '0 20px 60px rgba(37,211,102,0.4)',
              textDecoration: 'none',
            }}>
              <span style={{ fontSize: '1.8rem' }}>💬</span>
              Abhi WhatsApp Karein
            </a>
            <p style={{ marginTop: '1.5rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
              ⚡ Response in under 30 minutes · Available Mon-Sat 9AM–9PM
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#050505', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '4rem 0 2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }}>
            {/* Brand col */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <div style={{ width: 40, height: 40, borderRadius: '12px', overflow: 'hidden', border: '1.5px solid rgba(255,184,0,0.3)' }}>
                  <img src="/actual_logo.jpg" alt="MagicWeb" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <span style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                  Magic<span style={{ background: 'linear-gradient(90deg, #FFB800, #00F0FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Web</span> Studio
                </span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: '280px', marginBottom: '1.5rem' }}>
                India ka premium creative studio — Har business ke liye stunning digital presence.
              </p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['📷', '▶️', '👥'].map((icon, i) => (
                  <a key={i} href="#" style={{ width: 36, height: 36, borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', transition: 'all 0.2s ease' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,184,0,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,184,0,0.3)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                  >{icon}</a>
                ))}
              </div>
            </div>
            {/* Link cols */}
            {[
              { head: 'Services', links: ['Website Design', 'Video Shoot', 'Logo Design', 'SEO & Ads', 'Social Media'] },
              { head: 'Company', links: ['About Us', 'Portfolio', 'Pricing', 'Blog', 'Careers'] },
              { head: 'Contact', links: ['+91 73619 11394', 'hraj12104@gmail.com', 'Delhi · Mumbai · Pan India', 'Mon–Sat: 9AM–9PM'] },
            ].map((col, i) => (
              <div key={i}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1.2rem', color: '#fff' }}>{col.head}</h4>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {col.links.map((link, j) => (
                    <li key={j}><a href="#" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.88rem', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.target.style.color = '#FFB800'}
                      onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.4)'}
                    >{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.82rem' }}>© 2026 MagicWeb Studio. Made with ❤️ in India 🇮🇳</p>
            <div style={{ display: 'flex', gap: '2rem' }}>
              {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((t, i) => (
                <a key={i} href="#" style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.82rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.25)'}
                >{t}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ══════════════════════════════════════════
   STICKY WhatsApp FAB
══════════════════════════════════════════ */
function WhatsAppFAB() {
  return (
    <a href={WA_LINK} target="_blank" rel="noreferrer" style={{
      position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999,
      width: 60, height: 60, borderRadius: '50%',
      background: 'linear-gradient(135deg, #25D366, #128C7E)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '1.8rem',
      boxShadow: '0 8px 30px rgba(37,211,102,0.5)',
      animation: 'waPulse 3s ease-in-out infinite',
      transition: 'transform 0.2s ease',
    }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      title="Chat on WhatsApp"
    >💬</a>
  );
}

/* ══════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════ */
export default function App() {
  useEffect(() => {
    document.title = 'MagicWeb Studio — Premium Websites for Indian Businesses';
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Audience />
      <Advantage />
      <Pricing />
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
