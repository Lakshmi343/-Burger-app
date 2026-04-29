import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#121212]">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6">Our <span className="text-burger-orange">Story</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Defying gravity since 2026.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-white">The Anti-Gravity Experience</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              It started with a simple question: What if eating a burger felt like floating in space? 
              We spent years engineering the perfect culinary experience, combining premium locally-sourced 
              ingredients with cutting-edge presentation to bring you flavors that are truly out of this world.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Every burger is crafted with zero-gravity precision to ensure maximum flavor distribution. 
              From our signature toasted brioche buns to our perfectly seared patties, we don't just make 
              food — we create an experience that defies expectations.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative h-[500px] rounded-3xl overflow-hidden border border-gray-800/50 shadow-[0_0_50px_rgba(255,107,0,0.15)]"
          >
            <img 
              src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80" 
              alt="Making burgers" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"></div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
