import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import HeroParticles from '../components/hero/HeroParticles';
import BurgerCard from '../components/ui/BurgerCard';
import { PRODUCTS } from '../data/products';
import About from './About';
import Contact from './Contact';
import { Link } from 'react-router-dom';
import buger2Video from '../assets/buger2.mp4';

const Home = () => {
  const { scrollY } = useScroll();
  const videoScale = useTransform(scrollY, [0, 800], [1.05, 1.25]);
  const videoOpacity = useTransform(scrollY, [0, 800], [1, 0.2]);

  return (
    <div className="min-h-screen bg-[#121212]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        
        {/* Cinematic Video Background */}
        <motion.div 
          className="absolute inset-0 w-full h-full z-0 origin-center"
          style={{ scale: videoScale, opacity: videoOpacity }}
        >
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            poster="/assets/poster.png"
            className="absolute inset-0 w-full h-full object-cover"
          >
            {/* Note: Imported correctly from src/assets */}
            <source src={buger2Video} type="video/mp4" />
          </video>
          {/* Dark Overlay for Text Readability */}
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent z-10"></div>
        </motion.div>

        {/* Optional 2D Particles Overlay */}
        <div className="absolute inset-0 z-15 pointer-events-none">
           <HeroParticles />
        </div>

        <div className="container mx-auto px-6 relative z-20 flex flex-col items-center justify-center h-full text-center mt-16">
          
          {/* Centered Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="space-y-8 flex flex-col items-center max-w-4xl"
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-[1.1] tracking-tighter drop-shadow-2xl">
              TASTE THE <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-burger-orange to-yellow-500">
                REAL BURGER
              </span>
            </h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl md:text-3xl text-gray-200 max-w-2xl mx-auto leading-relaxed drop-shadow-lg font-medium"
            >
              Experience the perfect blend of premium ingredients and out-of-this-world flavors. Hand-crafted and delivered straight to you.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex gap-6 mt-10 justify-center"
            >
              <Link to="/menu" className="px-12 py-5 bg-burger-orange hover:bg-[#e66000] text-white rounded-full font-bold text-xl transition-all shadow-[0_0_40px_rgba(255,107,0,0.5)] hover:shadow-[0_0_60px_rgba(255,107,0,0.8)] hover:-translate-y-1 transform inline-flex items-center justify-center relative overflow-hidden group">
                <span className="relative z-10 tracking-wide uppercase">Order Now</span>
                <div className="absolute inset-0 bg-white/20 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out"></div>
              </Link>
            </motion.div>
          </motion.div>
          
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-32 bg-[#0f0f0f] relative z-20 border-t border-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl font-black mb-4"
            >
              Featured Menu
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-lg max-w-2xl mx-auto"
            >
              Our most popular gravity-defying creations.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {PRODUCTS.slice(0, 4).map(product => (
              <BurgerCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-16">
             <Link to="/menu" className="inline-block px-8 py-3 rounded-full border-2 border-burger-orange text-burger-orange font-bold hover:bg-burger-orange hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,107,0,0.3)]">
                View Full Menu
             </Link>
          </div>
        </div>
      </section>
      
      {/* About & Contact */}
      <About/>
      <Contact/>
    </div>
  );
};

export default Home;
