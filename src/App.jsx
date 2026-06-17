import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import HeroSection from './components/Sections/HeroSection';
import FeaturedMenu from './components/Sections/FeaturedMenu';
import OurStory from './components/Sections/OurStory';
import Statistics from './components/Sections/Statistics';
import Testimonials from './components/Sections/Testimonials';
import MenuExpansionModal from './components/Sections/MenuExpansionModal';

import './index.css';

function App() {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Stop Lenis when modal is open to prevent background scrolling
    if (selectedItem) {
      lenis.stop();
    } else {
      lenis.start();
    }

    return () => {
      lenis.destroy();
    };
  }, [selectedItem]);

  return (
    <>
      <Navbar />
      
      <main>
        <HeroSection />
        <FeaturedMenu onCardClick={setSelectedItem} />
        <OurStory />
        <Statistics />
        <Testimonials />
      </main>
      
      <Footer />

      <MenuExpansionModal 
        selectedItem={selectedItem} 
        onClose={() => setSelectedItem(null)} 
      />
    </>
  );
}

export default App;
