import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';

import MagneticButton from '../UI/MagneticButton';
import buger2Video from '../../assets/buger2.mp4';


export default function HeroSection() {
  const containerRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  // Parallax setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);
  
  const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const translateX = useTransform(springX, [-0.5, 0.5], [-30, 30]);
  const translateY = useTransform(springY, [-0.5, 0.5], [-30, 30]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = clientX / innerWidth - 0.5;
    const y = clientY / innerHeight - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  useEffect(() => {
    const tl = gsap.timeline();

    // Custom SplitText alternative
    const chars1 = text1Ref.current.querySelectorAll('.char');
    
    tl.fromTo(chars1, 
      { y: 100, opacity: 0, rotateX: -90 },
      { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.05, ease: "power4.out" }
    )
    .fromTo(text2Ref.current,
      { scale: 0.5, opacity: 0, filter: 'blur(10px)' },
      { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1.2, ease: "back.out(1.7)" },
      "-=0.5"
    )
    .fromTo(subtitleRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.6"
    )
    .fromTo(ctaRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.6"
    );
  }, []);

  const title1 = "TASTE THE";
  
  return (
    <section 
      id="home"
      ref={containerRef}
      className="hero-section"
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        height: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        >
          <source src={buger2Video} type="video/mp4" />
        </video>
      </div>

      <div className="hero-content" style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '1440px', padding: '0 4rem' }}>
        
        <div className="hero-text" style={{ flex: 1, paddingTop: '10vh' }}>
          <h1 className="title-hero" style={{ display: 'flex', flexDirection: 'column' }}>
            <span ref={text1Ref} style={{ perspective: '1000px', display: 'flex' }}>
              {title1.split('').map((char, i) => (
                <span key={i} className="char" style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}>
                  {char}
                </span>
              ))}
            </span>
            <span ref={text2Ref} className="text-orange glow-orange" style={{ display: 'inline-block' }}>
              REAL BURGER
            </span>
          </h1>
          
          <p ref={subtitleRef} className="subtitle" style={{ maxWidth: '500px', marginTop: '2rem', marginBottom: '3rem' }}>
            Crafted with premium ingredients, grilled to perfection, and served with unforgettable flavor. Experience the Michelin-star quality.
          </p>
          
          <div ref={ctaRef}>
            <MagneticButton onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
              ORDER NOW
            </MagneticButton>
          </div>
        </div>



      </div>


      
      {/* Scroll Down Indicator */}
      <motion.div 
        style={{ position: 'absolute', bottom: '2rem', left: '50%', x: '-50%', color: 'var(--color-gray)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-satoshi)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem' }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span>Scroll to Explore</span>
        <div style={{ width: '1px', height: '30px', background: 'linear-gradient(to bottom, var(--color-orange), transparent)' }} />
      </motion.div>
    </section>
  );
}
