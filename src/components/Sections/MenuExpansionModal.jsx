import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart } from 'lucide-react';
import MagneticButton from '../UI/MagneticButton';

export default function MenuExpansionModal({ selectedItem, onClose }) {
  if (!selectedItem) return null;

  return (
    <AnimatePresence>
      <motion.div 
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.8)',
          backdropFilter: 'blur(10px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem'
        }}
      >
        <motion.div 
          className="modal-content glass-panel"
          layoutId={`card-container-${selectedItem.id}`}
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: '1000px',
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'row',
            overflow: 'hidden',
            position: 'relative',
            background: 'rgba(20,20,20,0.95)'
          }}
        >
          <button 
            onClick={onClose}
            style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 10, background: 'var(--color-glass)', borderRadius: '50%', padding: '0.5rem' }}
          >
            <X size={24} />
          </button>
          
          <div style={{ flex: 1, padding: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div layoutId={`card-image-container-${selectedItem.id}`}>
              <motion.img 
                layoutId={`card-image-${selectedItem.id}`}
                src={selectedItem.image} 
                alt={selectedItem.name} 
                style={{ width: '400px', height: '400px', objectFit: 'contain', filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.8))' }}
              />
            </motion.div>
          </div>
          
          <div style={{ flex: 1, padding: '4rem 4rem 4rem 0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <motion.div layoutId={`card-content-${selectedItem.id}`}>
              <motion.h2 layoutId={`card-title-${selectedItem.id}`} style={{ fontFamily: 'var(--font-anton)', fontSize: '3.5rem', letterSpacing: '1px' }}>
                {selectedItem.name}
              </motion.h2>
              <motion.span layoutId={`card-price-${selectedItem.id}`} style={{ fontFamily: 'var(--font-bebas)', fontSize: '2.5rem', color: 'var(--color-orange)', display: 'block', margin: '1rem 0' }}>
                ${selectedItem.price.toFixed(2)}
              </motion.span>
              <motion.p layoutId={`card-desc-${selectedItem.id}`} className="text-body" style={{ color: 'var(--color-gray)', fontSize: '1.1rem', marginBottom: '2rem' }}>
                {selectedItem.description}
              </motion.p>
            </motion.div>

            {/* Staggered Ingredients Reveal */}
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontFamily: 'var(--font-anton)', marginBottom: '1rem', color: 'var(--color-white)' }}>INGREDIENTS</h4>
              <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {selectedItem.ingredients.map((ing, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    style={{ color: 'var(--color-gray)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-orange)' }} />
                    {ing}
                  </motion.li>
                ))}
              </ul>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}
            >
              <MagneticButton>
                Add to Cart
              </MagneticButton>
              <div style={{ fontFamily: 'var(--font-bebas)', color: 'var(--color-gray)', fontSize: '1.2rem', marginLeft: 'auto' }}>
                {selectedItem.calories} CAL
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
