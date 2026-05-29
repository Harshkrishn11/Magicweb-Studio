import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: 'Starter', nameHindi: 'Shuruwaat',
    price: '9,999', oldPrice: '19,999',
    color: '#00D4FF',
    features: ['5 Page Website', 'Mobile Responsive', 'Contact Form + WhatsApp Button', 'Basic SEO Setup', '1 Revision Round', '1 Year Free Hosting (Basic)', '7-Day Support'],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Professional', nameHindi: 'Business ke liye',
    price: '19,999', oldPrice: '39,999',
    color: '#0066FF',
    features: ['15 Pages + Blog/Portfolio', 'Ultra-Fast Loading (<2s)', 'WhatsApp Chat Integration', 'Advanced SEO + Google Maps', 'Unlimited Revisions', '1 Year Premium Hosting', 'Social Media Banner Pack', '30-Day Priority Support'],
    cta: 'Most Popular — Book Now',
    popular: true,
  },
  {
    name: 'Enterprise', nameHindi: 'Bade Business ke liye',
    price: '49,999', oldPrice: '99,999',
    color: '#A855F7',
    features: ['Custom Web App / eCommerce', 'Payment Gateway Integration', 'Admin Dashboard', 'Video Shoot (1 Day)', 'Complete Branding Kit', '2 Year Managed Hosting', 'Dedicated Account Manager', '90-Day Priority Support'],
    cta: 'Talk to Us',
    popular: false,
  },
];

export default function Pricing() {
  const headRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(headRef.current, { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: headRef.current, start: 'top 85%' }
    });
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(card, { opacity: 0, y: 60, scale: 0.95 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.8, delay: i * 0.15, ease: 'back.out(1.2)',
        scrollTrigger: { trigger: card, start: 'top 90%' }
      });
    });
  }, []);

  return (
    <section id="pricing" style={{ padding: '8rem 0', background: 'linear-gradient(180deg, var(--bg-dark) 0%, var(--bg-card) 100%)', position: 'relative' }}>
      <div className="orb" style={{ width: 600, height: 600, background: 'rgba(0,102,255,0.07)', top: '30%', left: '50%', transform: 'translateX(-50%)' }} />

      <div className="container">
        <div ref={headRef} style={{ textAlign: 'center', marginBottom: '5rem', opacity: 0 }}>
          <div style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '50px', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.25)', fontSize: '0.85rem', color: 'var(--green)', marginBottom: '1.5rem' }}>
            💰 No Hidden Charges — Zero Surprises
          </div>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
            Transparent <span className="grad-text">Pricing</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem' }}>
            EMI available · GST included · 50% advance, 50% on delivery
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', alignItems: 'start' }}>
          {plans.map((plan, i) => (
            <div key={i} ref={el => cardsRef.current[i] = el}
              style={{
                background: plan.popular ? `linear-gradient(145deg, ${plan.color}18, ${plan.color}08)` : 'var(--bg-card)',
                border: `1px solid ${plan.popular ? plan.color + '55' : 'var(--border)'}`,
                borderRadius: '20px', padding: '2.5rem',
                position: 'relative', opacity: 0,
                transform: plan.popular ? 'scale(1.03)' : 'none',
                boxShadow: plan.popular ? `0 0 60px ${plan.color}22` : 'none',
                transition: 'all 0.4s ease',
              }}
              onMouseEnter={(e) => !plan.popular && (e.currentTarget.style.boxShadow = `0 20px 60px ${plan.color}18`)}
              onMouseLeave={(e) => !plan.popular && (e.currentTarget.style.boxShadow = 'none')}
            >
              {plan.popular && (
                <div style={{ position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', background: `linear-gradient(135deg, var(--electric-blue), var(--cyan))`, color: 'white', padding: '0.4rem 1.5rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 700, whiteSpace: 'nowrap', boxShadow: '0 4px 20px rgba(0,102,255,0.4)' }}>
                  🔥 Sabse Zyada Popular
                </div>
              )}

              <div style={{ marginBottom: '0.3rem', fontSize: '0.85rem', color: plan.color, fontWeight: 600 }}>{plan.nameHindi}</div>
              <h3 style={{ fontSize: '1.6rem', marginBottom: '1.2rem' }}>{plan.name}</h3>

              <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                  <span style={{ fontFamily: 'var(--font-head)', fontSize: '3rem', fontWeight: 800, color: plan.color }}>₹{plan.price}</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>MRP: ₹{plan.oldPrice}</div>
              </div>

              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {plan.features.map((f, j) => (
                  <li key={j} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.95rem', color: 'rgba(255,255,255,0.8)', alignItems: 'flex-start' }}>
                    <Check size={18} color={plan.color} style={{ flexShrink: 0, marginTop: '2px' }} />
                    {f}
                  </li>
                ))}
              </ul>

              <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer"
                className={plan.popular ? 'btn-glow' : 'btn-ghost'}
                style={{ width: '100%', justifyContent: 'center', borderColor: plan.popular ? undefined : plan.color + '66', color: plan.popular ? undefined : plan.color }}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          💳 EMI available · 🏦 UPI, Bank Transfer, Card sab accepted · 🤝 100% Satisfaction Guarantee
        </p>
      </div>
    </section>
  );
}
