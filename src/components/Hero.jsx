import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

function AnimatedCounter({ target, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = target / (duration * 60);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 1000 / 60);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Hero() {
  const headRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const statsRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(headRef.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1, ease: 'power4.out' })
      .fromTo(subRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo(ctaRef.current.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.15, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .fromTo(statsRef.current.children, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, stagger: 0.1, duration: 0.6, ease: 'back.out(1.4)' }, '-=0.3')
      .fromTo(imageRef.current, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 1.2, ease: 'power3.out' }, '-=1');
  }, []);

  const stats = [
    { n: 250, s: '+', label: 'Websites Delivered' },
    { n: 98, s: '%', label: 'Client Satisfaction' },
    { n: 2, s: ' Days', label: 'Average Delivery' },
  ];

  const techBadges = ['React', 'Next.js', 'WordPress', 'SEO', 'Video', 'Branding'];

  return (
    <section style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      position: 'relative', 
      overflow: 'hidden',
      paddingTop: '80px',
      background: 'radial-gradient(ellipse 80% 60% at 20% 50%, rgba(0,102,255,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 80% 30%, rgba(0,212,255,0.08) 0%, transparent 60%), var(--bg-dark)'
    }}>
      {/* Animated grid */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.07,
        backgroundImage: 'linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 70% 80% at 50% 50%, black, transparent)',
      }} />

      {/* Orbs */}
      <div className="orb" style={{ width: 500, height: 500, background: 'rgba(0,102,255,0.18)', top: '-10%', left: '-10%' }} />
      <div className="orb" style={{ width: 400, height: 400, background: 'rgba(0,212,255,0.12)', bottom: '-15%', right: '5%' }} />

      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', padding: '4rem 2rem' }}>
        {/* Left Content */}
        <div>
          {/* Live badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '50px', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.3)', fontSize: '0.85rem', color: 'var(--green)', marginBottom: '2rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 8px var(--green)', animation: 'pulse-ring 1.5s ease infinite', display: 'inline-block' }} />
            🇮🇳  India ka #1 Affordable Web Agency
          </div>

          <h1 ref={headRef} style={{ fontSize: '4.5rem', lineHeight: 1.05, marginBottom: '1.5rem', opacity: 0 }}>
            Aapki Online<br />
            <span className="grad-text">Duniya Banate</span><br />
            Hain Hum! 🚀
          </h1>

          <p ref={subRef} style={{ fontSize: '1.25rem', color: 'var(--text-muted)', lineHeight: '1.7', marginBottom: '2.5rem', opacity: 0, maxWidth: '520px' }}>
            Gym se Clinic tak, Café se Coaching Center tak — <strong style={{ color: 'var(--white)' }}>sirf ₹9,999 mein</strong> ek stunning website jise dekh ke customers aapke paas khud aayenge.
          </p>

          <div ref={ctaRef} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="btn-glow">
              💬 Free Consult Lein — WhatsApp Par
            </a>
            <a href="#portfolio" className="btn-ghost">
              ✨ Hamare Kaam Dekho
            </a>
          </div>

          {/* Tech badges */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {techBadges.map(b => (
              <span key={b} style={{ padding: '0.35rem 0.9rem', borderRadius: '50px', background: 'rgba(0,212,255,0.07)', border: '1px solid rgba(0,212,255,0.2)', fontSize: '0.8rem', color: 'var(--cyan)' }}>{b}</span>
            ))}
          </div>
        </div>

        {/* Right — Image with decorations */}
        <div ref={imageRef} style={{ position: 'relative', opacity: 0 }}>
          {/* Spinning ring */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '110%', height: '110%',
            border: '1px dashed rgba(0,212,255,0.2)',
            borderRadius: '50%',
            animation: 'spin-slow 20s linear infinite',
          }} />

          {/* Image container */}
          <div style={{
            position: 'relative',
            borderRadius: '30px',
            overflow: 'hidden',
            border: '1px solid rgba(0,212,255,0.2)',
            boxShadow: '0 0 60px rgba(0,102,255,0.2), 0 0 120px rgba(0,212,255,0.1)',
            aspectRatio: '4/5',
          }}>
            <img src="/actual_model.png" alt="Professional Indian Businesswoman"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(2,7,20,0.7) 0%, transparent 40%)'
            }} />
            {/* Floating badge bottom */}
            <div style={{
              position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem',
              background: 'rgba(8,15,34,0.9)', backdropFilter: 'blur(20px)',
              border: '1px solid rgba(0,212,255,0.2)', borderRadius: '14px', padding: '1rem 1.2rem',
              display: 'flex', alignItems: 'center', gap: '1rem'
            }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, var(--electric-blue), var(--cyan))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>⭐</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Priya Kapoor, Noida</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>"2 din mein website ready — bilkul wahi jo chahiye tha!"</div>
              </div>
            </div>
          </div>

          {/* Floating stat cards */}
          <div style={{
            position: 'absolute', top: '12%', left: '-22%',
            background: 'rgba(8,15,34,0.95)', border: '1px solid rgba(0,212,255,0.2)',
            borderRadius: '14px', padding: '1rem 1.2rem', backdropFilter: 'blur(20px)',
            animation: 'float 4s ease-in-out infinite',
          }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-head)', color: 'var(--cyan)' }}>250+</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Websites Live</div>
          </div>

          <div style={{
            position: 'absolute', top: '45%', right: '-18%',
            background: 'rgba(8,15,34,0.95)', border: '1px solid rgba(255,184,0,0.3)',
            borderRadius: '14px', padding: '1rem 1.2rem', backdropFilter: 'blur(20px)',
            animation: 'float 5s ease-in-out infinite 1s',
          }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-head)', color: 'var(--gold)' }}>⚡ 2 Din</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Delivery Guaranteed</div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, width: '100%',
        background: 'rgba(8,15,34,0.8)', backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(0,212,255,0.1)',
        padding: '1.5rem 0',
      }}>
        <div ref={statsRef} className="container" style={{ display: 'flex', justifyContent: 'space-around' }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-head)', fontSize: '2.2rem', fontWeight: 800, color: 'var(--cyan)' }}>
                <AnimatedCounter target={s.n} suffix={s.s} />
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
