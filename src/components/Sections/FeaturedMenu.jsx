import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MenuCard from '../UI/MenuCard';
import { menuItems } from '../../data/menuData';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedMenu({ onCardClick }) {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });
      
      // Counter animation for title
      gsap.from('.menu-title-word', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="menu" ref={sectionRef} className="section container">
      <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <h2 className="title-section" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', overflow: 'hidden' }}>
          <span className="menu-title-word">FEATURED</span>
          <span className="menu-title-word text-orange">MENU</span>
        </h2>
        <p className="subtitle" style={{ marginTop: '1rem' }}>
          Crafted to perfection.
        </p>
      </div>

      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '3rem' 
        }}
      >
        {menuItems.map((item, index) => (
          <div key={item.id} ref={el => cardsRef.current[index] = el}>
            <MenuCard item={item} onClick={onCardClick} />
          </div>
        ))}
      </div>
    </section>
  );
}
