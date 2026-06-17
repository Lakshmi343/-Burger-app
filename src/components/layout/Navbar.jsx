import { useState, useEffect } from 'react';
import MagneticButton from '../UI/MagneticButton';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-logo">
        <span className="text-orange">G</span>-BURGER
      </div>
      
      <div className="navbar-links">
        <a href="#home" className="nav-link">Home</a>
        <a href="#menu" className="nav-link">Menu</a>
        <a href="#story" className="nav-link">Story</a>
        <a href="#reviews" className="nav-link">Reviews</a>
      </div>

      <div className="navbar-cta" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <MagneticButton className="desktop-only" onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
          Order Now
        </MagneticButton>
        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ display: 'none' }}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
