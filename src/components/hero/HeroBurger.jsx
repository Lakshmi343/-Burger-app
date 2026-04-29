import React from 'react';
import { motion } from 'framer-motion';

const HeroBurger = () => {
  // Keyframe timeline: Start separated -> assemble -> float -> separate
  // Duration of one full loop: 6 seconds
  const animationProps = {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut",
    times: [0, 0.2, 0.5, 0.8, 1]
  };

  const layers = [
    {
      id: 'top-bun',
      name: 'Top Bun',
      zIndex: 50,
      y: [-150, 0, -10, 0, -150],
      svg: (
        <svg viewBox="0 0 200 100" className="w-full h-full drop-shadow-2xl">
          <path d="M 10 90 Q 100 -20 190 90 Q 190 100 100 100 Q 10 100 10 90 Z" fill="#E2A65A" />
          {/* Seeds */}
          <ellipse cx="60" cy="40" rx="3" ry="5" fill="#FFE5B4" transform="rotate(30 60 40)" />
          <ellipse cx="100" cy="30" rx="3" ry="5" fill="#FFE5B4" transform="rotate(10 100 30)" />
          <ellipse cx="140" cy="40" rx="3" ry="5" fill="#FFE5B4" transform="rotate(-30 140 40)" />
          <ellipse cx="40" cy="65" rx="3" ry="5" fill="#FFE5B4" transform="rotate(45 40 65)" />
          <ellipse cx="80" cy="55" rx="3" ry="5" fill="#FFE5B4" transform="rotate(15 80 55)" />
          <ellipse cx="120" cy="55" rx="3" ry="5" fill="#FFE5B4" transform="rotate(-15 120 55)" />
          <ellipse cx="160" cy="65" rx="3" ry="5" fill="#FFE5B4" transform="rotate(-45 160 65)" />
        </svg>
      )
    },
    {
      id: 'lettuce',
      name: 'Lettuce',
      zIndex: 40,
      y: [-75, 0, -5, 0, -75],
      svg: (
        <svg viewBox="0 0 200 40" className="w-full h-full drop-shadow-lg">
          <path d="M 5 20 Q 20 0 40 20 T 80 20 T 120 20 T 160 20 T 195 20 Q 195 40 100 40 Q 5 40 5 20 Z" fill="#4CAF50" />
        </svg>
      )
    },
    {
      id: 'cheese',
      name: 'Cheese',
      zIndex: 30,
      y: [0, 0, 0, 0, 0], // Cheese can stay relative to patty or move slightly
      svg: (
        <svg viewBox="0 0 200 40" className="w-full h-full drop-shadow-md">
          <polygon points="10,10 190,10 170,35 150,15 100,40 50,15 30,35" fill="#FFC107" />
        </svg>
      )
    },
    {
      id: 'patty',
      name: 'Patty',
      zIndex: 20,
      y: [75, 0, 5, 0, 75],
      svg: (
        <svg viewBox="0 0 200 60" className="w-full h-full drop-shadow-xl">
          <rect x="15" y="10" width="170" height="40" rx="20" fill="#5D4037" />
          <path d="M 30 20 Q 100 10 170 20" stroke="#4E342E" strokeWidth="2" fill="none" />
          <path d="M 25 35 Q 100 25 175 35" stroke="#4E342E" strokeWidth="2" fill="none" />
        </svg>
      )
    },
    {
      id: 'bottom-bun',
      name: 'Bottom Bun',
      zIndex: 10,
      y: [150, 0, 10, 0, 150],
      svg: (
        <svg viewBox="0 0 200 60" className="w-full h-full drop-shadow-2xl">
          <path d="M 15 10 Q 100 20 185 10 Q 185 50 100 50 Q 15 50 15 10 Z" fill="#E2A65A" />
        </svg>
      )
    }
  ];

  return (
    <div className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center">
      <div className="relative w-64 h-64 md:w-80 md:h-80 flex flex-col items-center justify-center">
        {layers.map((layer) => (
          <motion.div
            key={layer.id}
            className="absolute w-full h-auto flex justify-center items-center pointer-events-none"
            style={{ zIndex: layer.zIndex }}
            animate={{ y: layer.y }}
            transition={animationProps}
          >
            {/* If using real PNGs, replace SVG with <img src="/assets/layers/layer.id.png" /> */}
            <div className="w-[120%] h-auto">
              {layer.svg}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HeroBurger;
