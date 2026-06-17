import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function MenuCard({ item, onClick }) {
  const cardRef = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className="menu-card glass-panel menu-card-anim"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(item)}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        cursor: 'pointer',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        position: 'relative'
      }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      layoutId={`card-container-${item.id}`}
    >
      <motion.div 
        style={{ transform: 'translateZ(50px)' }}
        layoutId={`card-image-container-${item.id}`}
      >
        <motion.img 
          src={item.image} 
          alt={item.name} 
          style={{ width: '200px', height: '200px', objectFit: 'contain', filter: 'drop-shadow(0 20px 20px rgba(0,0,0,0.8))' }}
          layoutId={`card-image-${item.id}`}
        />
      </motion.div>
      
      <motion.div style={{ transform: 'translateZ(30px)', textAlign: 'center' }} layoutId={`card-content-${item.id}`}>
        <motion.h3 layoutId={`card-title-${item.id}`} style={{ fontFamily: 'var(--font-anton)', fontSize: '2rem', letterSpacing: '1px' }}>{item.name}</motion.h3>
        <motion.p layoutId={`card-desc-${item.id}`} className="text-body" style={{ color: 'var(--color-gray)', margin: '1rem 0' }}>{item.description}</motion.p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginTop: '1.5rem' }}>
          <motion.span layoutId={`card-price-${item.id}`} style={{ fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', color: 'var(--color-orange)' }}>
            ${item.price.toFixed(2)}
          </motion.span>
          <button 
            className="add-to-cart-btn"
            onClick={(e) => { e.stopPropagation(); /* Add to cart logic */ }}
            style={{ 
              background: 'var(--color-white)', 
              color: 'var(--color-black)', 
              width: '50px', 
              height: '50px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              transition: 'transform 0.3s ease, background 0.3s ease'
            }}
          >
            <ShoppingCart size={24} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
