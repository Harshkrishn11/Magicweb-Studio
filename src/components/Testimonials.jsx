import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  { name: 'Rahul Mehta', city: 'Delhi', biz: 'RMGym & Fitness', stars: 5, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=80&auto=format&fit=crop&crop=face', text: 'Bhai, seedha batata hoon — website dekh ke meri aankhein khul gayi! 2 din mein ready tha, aur memberships ek hafte mein double ho gayi. MagicWeb ka koi jawab nahi!', color: '#00D4FF' },
  { name: 'Sneha Agarwal', city: 'Jaipur', biz: 'The Brew Café', stars: 5, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=80&auto=format&fit=crop&crop=face', text: 'Instagram pe website share ki aur orders aane lage! Pehle week hi 40+ new customers. Bohot professional team hai, patient rehte hain aur kaam ek dum mast karte hain.', color: '#FFB800' },
  { name: 'Dr. Amit Patel', city: 'Surat', biz: 'City Care Clinic', stars: 5, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=80&auto=format&fit=crop&crop=face', text: 'Patients ab Google pe dhundh ke aate hain. Appointment booking feature ne receptionist ka kaam half kar diya. Highly recommend karta hoon!', color: '#00E676' },
  { name: 'Pooja Sharma', city: 'Pune', biz: 'Sharma Coaching', stars: 5, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=80&auto=format&fit=crop&crop=face', text: 'Admissions is saal record high hain! Parents kehte hain website dekh ke hi trust ho gaya. Price bhi bahut reasonable hai quality ke hisaab se.', color: '#A855F7' },
];

export default function Testimonials() {
  const headRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(headRef.current, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: headRef.current, start: 'top 85%' }
    });
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(card, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.8, delay: i * 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 90%' }
      });
    });
  }, []);

  return (
    <section style={{ padding: '8rem 0', background: 'var(--bg-dark)', position: 'relative', overflow: 'hidden' }}>
      <div className="orb" style={{ width: 500, height: 500, background: 'rgba(168,85,247,0.07)', top: '10%', left: '50%', transform: 'translateX(-50%)' }} />

      <div className="container">
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: '5rem', opacity: 0 }}>
          <div style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '50px', background: 'rgba(255,184,0,0.1)', border: '1px solid rgba(255,184,0,0.25)', fontSize: '0.85rem', color: 'var(--gold)', marginBottom: '1.5rem' }}>
            Real Clients, Real Results
          </div>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
            Hamare Clients <span className="grad-text">Kya Kehte Hain</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem' }}>
            4.9★ average rating — 250+ khush clients India bhar mein
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
          {reviews.map((rev, i) => (
            <div key={i} ref={el => cardsRef.current[i] = el} className="glass-card" style={{ opacity: 0 }}>
              {/* Stars */}
              <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '1.2rem' }}>
                {[...Array(rev.stars)].map((_, j) => (
                  <Star key={j} size={18} fill={rev.color} color={rev.color} />
                ))}
              </div>

              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'rgba(255,255,255,0.85)', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                "{rev.text}"
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.2rem' }}>
                <div style={{ position: 'relative' }}>
                  <img src={rev.avatar} alt={rev.name} style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${rev.color}55` }} />
                  <div style={{ position: 'absolute', bottom: 0, right: 0, width: 14, height: 14, borderRadius: '50%', background: 'var(--green)', border: '2px solid var(--bg-dark)' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>{rev.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{rev.biz} · {rev.city}</div>
                </div>
                <div style={{ marginLeft: 'auto', color: rev.color, fontSize: '0.8rem', fontWeight: 600, background: `${rev.color}15`, border: `1px solid ${rev.color}30`, padding: '0.3rem 0.8rem', borderRadius: '50px' }}>
                  Verified ✓
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust band */}
        <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
          {['Google Reviews: 4.9★', 'ISO Certified', '100% Secure Payment', '30-Day Support'].map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--cyan)' }}>✓</span> {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
