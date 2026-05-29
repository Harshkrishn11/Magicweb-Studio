import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: "Kitne din mein website banega?", a: "Standard websites 2-5 business days mein deliver hoti hain. Agar aapko urgent chahiye, hum rush delivery bhi karte hain — sirf 24-48 ghante mein!" },
  { q: "Kya mujhe technical knowledge chahiye?", a: "Bilkul nahi! Hum sab kuch sambhaalte hain — domain, hosting, design, development. Aapko bas content dena hai (ya hum woh bhi help karte hain)." },
  { q: "Hidden charges hain kya?", a: "Zero hidden charges. Jo quote milega, wahi final price hai. Domain aur basic hosting bhi included hai pehle saal ke liye." },
  { q: "Kya website mobile pe achhi dikhegi?", a: "100% mobile-first design. Hum ensure karte hain ki aapki website Google Core Web Vitals pass kare aur har phone pe perfect dikhe." },
  { q: "Revision kitni baar mil sakti hai?", a: "Professional aur Enterprise plan mein unlimited revisions hain. Starter plan mein 1 round milta hai, lekin generally 1 round mein hi kaam ho jaata hai!" },
  { q: "Payment kaise karna hai?", a: "50% advance start pe, 50% delivery pe. UPI, bank transfer, credit/debit card — sab accepted hai. EMI bhi available hai select plans pe." },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section style={{ padding: '8rem 0', background: 'var(--bg-card)', position: 'relative' }}>
      <div className="container" style={{ maxWidth: '850px' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '50px', background: 'rgba(255,184,0,0.1)', border: '1px solid rgba(255,184,0,0.25)', fontSize: '0.85rem', color: 'var(--gold)', marginBottom: '1.5rem' }}>
            Aam Sawaal
          </div>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
            Aapke Sawaal, <span className="grad-text">Hamare Jawab</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{
              background: 'var(--bg-dark)', border: `1px solid ${open === i ? 'rgba(0,212,255,0.3)' : 'rgba(255,255,255,0.06)'}`,
              borderRadius: '14px', overflow: 'hidden', transition: 'border-color 0.3s ease',
              boxShadow: open === i ? '0 0 30px rgba(0,212,255,0.07)' : 'none',
            }}>
              <button onClick={() => setOpen(open === i ? -1 : i)} style={{
                width: '100%', padding: '1.4rem 1.8rem', background: 'none', border: 'none',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                cursor: 'pointer', color: 'var(--white)', fontFamily: 'var(--font-body)',
                fontSize: '1.05rem', fontWeight: 600, textAlign: 'left', gap: '1rem'
              }}>
                {faq.q}
                <ChevronDown size={20} color="var(--cyan)" style={{ flexShrink: 0, transform: open === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }} />
              </button>
              <div style={{
                maxHeight: open === i ? '200px' : '0',
                overflow: 'hidden', transition: 'max-height 0.4s ease',
              }}>
                <p style={{ padding: '0 1.8rem 1.4rem', color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '0.98rem' }}>
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
