import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: 'Happy Customers', value: 10, suffix: 'K+' },
  { label: 'Premium Burgers', value: 50, suffix: '+' },
  { label: 'Fresh Ingredients', value: 100, suffix: '%' }
];

export default function Statistics() {
  const sectionRef = useRef(null);
  const countersRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      countersRef.current.forEach((counter, i) => {
        const targetValue = stats[i].value;
        gsap.to(counter, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
          innerHTML: targetValue,
          duration: 2,
          snap: { innerHTML: 1 },
          ease: 'power3.out',
          onUpdate: function() {
            counter.innerHTML = Math.round(counter.innerHTML);
          }
        });
      });
      
      gsap.from('.stat-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section container" style={{ borderTop: '1px solid var(--color-glass-border)', borderBottom: '1px solid var(--color-glass-border)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem', textAlign: 'center' }}>
        {stats.map((stat, index) => (
          <div key={index} className="stat-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', color: 'var(--color-orange)', fontFamily: 'var(--font-bebas)', fontSize: '5rem', lineHeight: 1 }}>
              <span ref={el => countersRef.current[index] = el}>0</span>
              <span>{stat.suffix}</span>
            </div>
            <p className="subtitle" style={{ color: 'var(--color-white)', fontFamily: 'var(--font-anton)', fontSize: '1.5rem', letterSpacing: '1px' }}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
