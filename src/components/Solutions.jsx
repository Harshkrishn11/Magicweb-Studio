import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const industries = [
  { emoji: '🏋️', title: 'Gym & Fitness', hindi: 'Memberships badhao', desc: 'Online booking, class schedules aur results jo members ko inspire karein.', color: '#FF6B35', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop' },
  { emoji: '☕', title: 'Café & Restaurant', hindi: 'Tables hamesha full karein', desc: 'Menu, reservations aur delivery sab ek jagah — aur design jo bhook jagaye.', color: '#FFB800', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop' },
  { emoji: '🎓', title: 'Coaching Center', hindi: 'Admissions double karein', desc: 'Course listings, student portal aur results page jo parents ka dil jeet le.', color: '#00D4FF', img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=600&auto=format&fit=crop' },
  { emoji: '🏥', title: 'Medical Clinic', hindi: 'Patients ka trust banao', desc: 'Appointment booking, doctor profiles aur professional image jo trust dilaye.', color: '#00E676', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop' },
  { emoji: '💆', title: 'Salon & Spa', hindi: 'Beauty business chamkao', desc: 'Service gallery, online booking aur review section jo naye clients laye.', color: '#FF6EC7', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop' },
  { emoji: '🛒', title: 'Retail & eCommerce', hindi: 'Apna online store kholo', desc: 'Product catalog, payment gateway aur delivery tracking sab set up karein.', color: '#A855F7', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=600&auto=format&fit=crop' },
];

export default function Solutions() {
  const cardsRef = useRef([]);
  const headRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(headRef.current, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: headRef.current, start: 'top 85%' }
    });
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(card, { opacity: 0, y: 60 }, {
        opacity: 1, y: 0, duration: 0.8, delay: i * 0.05, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 90%' }
      });
    });
  }, []);

  return (
    <section id="solutions" style={{ padding: '8rem 0', background: 'var(--bg-dark)', position: 'relative' }}>
      {/* Background accent */}
      <div className="orb" style={{ width: 600, height: 600, background: 'rgba(0,102,255,0.06)', top: '20%', right: '-15%' }} />

      <div className="container">
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: '5rem', opacity: 0 }}>
          <div style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '50px', background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)', fontSize: '0.85rem', color: 'var(--cyan)', marginBottom: '1.5rem' }}>
            Har Business Ke Liye Solution
          </div>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
            Aapke Business Ke Liye<br /><span className="grad-text">Perfact Digital Solution</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto' }}>
            Chahe aap koi bhi business chalate ho — hum aapke liye ek aisi website banate hain jo <strong style={{ color: 'var(--white)' }}>real results</strong> deti hai.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          {industries.map((ind, i) => (
            <div key={i} ref={el => cardsRef.current[i] = el}
              className="glass-card"
              style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', opacity: 0 }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = `0 20px 60px ${ind.color}22`; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
            >
              {/* Image */}
              <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                <img src={ind.img} alt={ind.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, rgba(8,15,34,0.85) 0%, transparent 60%)` }} />
                <div style={{ position: 'absolute', top: '1rem', left: '1rem', width: 44, height: 44, borderRadius: '12px', background: `${ind.color}22`, border: `1px solid ${ind.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>
                  {ind.emoji}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{ind.title}</h3>
                  <span style={{ fontSize: '0.75rem', color: ind.color, background: `${ind.color}15`, border: `1px solid ${ind.color}33`, padding: '0.2rem 0.6rem', borderRadius: '50px', whiteSpace: 'nowrap' }}>{ind.hindi}</span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>{ind.desc}</p>
                <div style={{ marginTop: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: ind.color, fontSize: '0.85rem', fontWeight: 600 }}>
                  Details Dekho <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
