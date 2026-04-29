import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

// Quick particles component for the anti-gravity effect
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 rounded-3xl">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-burger-orange rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            filter: 'blur(2px)',
          }}
          animate={{
            y: [0, -Math.random() * 80 - 40],
            opacity: [0, Math.random() * 0.6 + 0.3, 0],
            scale: [0.5, 1.2, 0.5]
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

const About = () => {
  const containerRef = useRef(null);
  
  // Hover tilt effect setup
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section ref={containerRef} className="relative pt-32 pb-24 min-h-screen bg-[#121212] overflow-hidden flex items-center">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#121212] via-[#1a120b] to-[#121212] pointer-events-none z-0"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-lg">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-burger-orange to-yellow-500">Story</span>
          </h1>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto font-medium tracking-wide"
          >
            Defying gravity since 2026.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Text Animation */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6 relative z-10"
          >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-white mb-8">
              The Anti-Gravity Experience
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-300 text-lg leading-relaxed">
              It started with a simple question: What if eating a burger felt like floating in space? 
              We spent years engineering the perfect culinary experience, combining premium locally-sourced 
              ingredients with cutting-edge presentation to bring you flavors that are truly out of this world.
            </motion.p>
            <motion.p variants={itemVariants} className="text-gray-300 text-lg leading-relaxed">
              Every burger is crafted with zero-gravity precision to ensure maximum flavor distribution. 
              From our signature toasted brioche buns to our perfectly seared patties, we don't just make 
              food — we create an experience that defies expectations.
            </motion.p>
          </motion.div>

          {/* Right Side: Image Animation */}
          <div className="relative">
            {/* Radial Glow behind image */}
            <motion.div 
              className="absolute inset-0 bg-burger-orange/20 blur-[100px] rounded-full z-0"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              initial={{ opacity: 0, x: 50, scale: 1.1 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY, perspective: 1000 }}
              className="relative z-10 w-full"
            >
              <motion.div 
                className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden border border-burger-orange/30 group cursor-pointer"
                animate={{ 
                  y: [0, -15, 0],
                  boxShadow: [
                    "0px 0px 20px rgba(255,107,0,0.15)", 
                    "0px 0px 60px rgba(255,107,0,0.5)", 
                    "0px 0px 20px rgba(255,107,0,0.15)"
                  ]
                }}
                transition={{ 
                  y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  boxShadow: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                whileHover={{ scale: 1.03 }}
              >
                {/* Floating Particles Overlay */}
                <FloatingParticles />

                <motion.img 
                  src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80" 
                  alt="Making burgers" 
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
