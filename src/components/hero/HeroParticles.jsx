import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const HeroParticles = () => {
  // Generate random particles
  const particles = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => {
      const type = Math.random() > 0.5 ? 'seed' : 'crumb';
      const size = type === 'seed' ? Math.random() * 4 + 4 : Math.random() * 8 + 2;
      return {
        id: i,
        x: Math.random() * 100, // percentage
        yOffset: Math.random() * 100, // random start y
        duration: Math.random() * 20 + 15, // 15 to 35 seconds
        delay: Math.random() * -20, // Start at different times
        opacity: Math.random() * 0.5 + 0.1,
        scale: Math.random() * 0.8 + 0.4,
        blur: Math.random() * 3, // For depth
        rotation: Math.random() * 360,
        type
      };
    });
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            filter: `blur(${p.blur}px)`,
            opacity: p.opacity,
          }}
          initial={{ y: `${100 + p.yOffset}vh`, rotate: p.rotation, scale: p.scale }}
          animate={{
            y: '-20vh',
            rotate: p.rotation + (Math.random() > 0.5 ? 360 : -360),
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {p.type === 'seed' ? (
            <div className="w-2 h-3 bg-[#FFE5B4] rounded-full rotate-45" />
          ) : (
            <div className="w-3 h-3 bg-burger-orange rounded-sm rotate-12 opacity-80" />
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default HeroParticles;
