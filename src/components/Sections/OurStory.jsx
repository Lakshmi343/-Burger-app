import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import storyBg from '../../assets/story_bg.png';
import burger2Video from '../../assets/buger2.mp4';

gsap.registerPlugin(ScrollTrigger);

export default function OurStory() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax Background
      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      // Text Reveal
      const words = textRef.current.querySelectorAll('.story-word');
      gsap.from(words, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 50%',
          end: 'bottom 80%',
          scrub: 1
        },
        opacity: 0.1,
        y: 20,
        stagger: 0.1,
        ease: 'none'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const storyText = "We don't just make burgers. We craft edible masterpieces. Born from a passion for perfection, every bite is a cinematic experience designed to defy gravity and elevate your senses.";

  return (
    <section 
      id="story"
      ref={sectionRef} 
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '4rem 2rem'
      }}
    >
      <div 
        ref={bgRef}
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '120%',
          height: '140%',
          zIndex: 0,
        }}
      >
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.3) contrast(1.1)'
          }}
        >
          <source src={burger2Video} type="video/mp4" />
        </video>
      </div>

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1000px', textAlign: 'center' }}>
        <h2 className="title-section" style={{ color: 'var(--color-orange)', marginBottom: '4rem' }}>OUR STORY</h2>
        
        <p ref={textRef} style={{ fontFamily: 'var(--font-satoshi)', fontSize: 'clamp(2rem, 4vw, 4rem)', fontWeight: 700, lineHeight: 1.2 }}>
          {storyText.split(' ').map((word, i) => (
            <span key={i} className="story-word" style={{ display: 'inline-block', marginRight: '0.3em', color: 'var(--color-white)' }}>
              {word}
            </span>
          ))}
        </p>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '30vh', background: 'linear-gradient(to top, var(--color-black), transparent)', zIndex: 5 }} />
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '30vh', background: 'linear-gradient(to bottom, var(--color-black), transparent)', zIndex: 5 }} />
    </section>
  );
}
