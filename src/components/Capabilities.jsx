import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MonitorPlay, LayoutTemplate, Network } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Capabilities() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    gsap.fromTo(containerRef.current.children,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, stagger: 0.15, duration: 0.8, ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%'
        }
      }
    );
  }, []);

  const bentoStyle = {
    border: '1px solid var(--copper)',
    borderRadius: '16px',
    padding: '2rem',
    background: 'rgba(26, 26, 26, 0.5)',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
    position: 'relative',
    overflow: 'hidden',
    cursor: 'pointer'
  };

  return (
    <section className="section" style={{ backgroundColor: 'var(--obsidian-black)', padding: '10vw 0' }}>
      <div className="container">
        <h2 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>
          The <span className="text-gradient-copper">Craftsmanship</span> Grid
        </h2>
        <div ref={containerRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          
          <div className="bento-card" style={bentoStyle}
               onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = 'var(--luminous-blue)'; }}
               onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--copper)'; }}>
            <MonitorPlay size={40} color="var(--copper)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Motion Graphics</h3>
            <p style={{ color: '#aaa' }}>Viscous, deliberate animations that tell a story.</p>
          </div>

          <div className="bento-card" style={bentoStyle}
               onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = 'var(--luminous-blue)'; }}
               onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--copper)'; }}>
            <LayoutTemplate size={40} color="var(--copper)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Web Design</h3>
            <p style={{ color: '#aaa' }}>Avant-garde, cinematic experiences bridging art and code.</p>
          </div>

          <div className="bento-card" style={bentoStyle}
               onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = 'var(--luminous-blue)'; }}
               onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--copper)'; }}>
            <Network size={40} color="var(--copper)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Digital Strategy</h3>
            <p style={{ color: '#aaa' }}>Data points dynamically connecting to form a broader vision.</p>
          </div>

        </div>
      </div>
    </section>
  );
}
