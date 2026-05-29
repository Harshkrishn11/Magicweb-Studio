import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(textRef.current.children, 
      { opacity: 0, y: 50 },
      {
        opacity: 1, 
        y: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="section" style={{ backgroundColor: 'var(--charcoal)', padding: '10vw 0' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <div className="3d-container" style={{ height: '500px', border: '1px dashed var(--violet)' }}>
          {/* Abstract 3D shape will go here */}
          <div style={{ padding: '2rem', color: 'var(--violet)' }}>[3D Digital Alchemy Placeholder]</div>
        </div>
        <div ref={textRef} style={{ fontSize: '2rem', lineHeight: '1.4' }}>
          <p style={{ marginBottom: '2rem' }}>We believe in <span style={{ color: 'var(--copper)' }}>Digital Alchemy</span>.</p>
          <p style={{ marginBottom: '2rem' }}>Transforming raw concepts into luminous, polished digital experiences.</p>
          <p style={{ fontSize: '1.2rem', color: '#aaa' }}>Our process melds high-art aesthetics with uncompromising technical precision to craft spaces that breathe.</p>
        </div>
      </div>
    </section>
  );
}
