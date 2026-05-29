import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Showreel() {
  const videoRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.to(videoRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: videoRef.current.parentNode,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      } 
    });

    gsap.fromTo(textRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1, scrollTrigger: { trigger: textRef.current, start: 'top 60%' } }
    );
  }, []);

  return (
    <section className="section" style={{ height: '120vh', position: 'relative', overflow: 'hidden', padding: 0 }}>
      <div ref={videoRef} style={{ 
        position: 'absolute', top: '-10%', left: 0, width: '100%', height: '120%', 
        background: 'linear-gradient(45deg, var(--charcoal), var(--violet))',
        zIndex: 0
      }} />
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(10,10,10,0.6)', zIndex: 1 }} />
      
      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <h2 ref={textRef} style={{ fontSize: '5vw', textAlign: 'center', fontWeight: 'bold' }}>
          Immersive <br /><span style={{ fontStyle: 'italic', color: 'var(--copper)' }}>Portfolio</span>
        </h2>
      </div>
    </section>
  );
}
