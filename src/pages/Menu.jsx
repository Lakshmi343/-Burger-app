import React, { useState } from 'react';
import BurgerCard from '../components/ui/BurgerCard';
import { PRODUCTS } from '../data/products';
import { motion } from 'framer-motion';

const Menu = () => {
  const [filter, setFilter] = useState('all');

  const categories = ['all', ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#121212]">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6">Explore the <span className="text-burger-orange">Menu</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Discover our universe of flavors.</p>
          
          <div className="flex justify-center gap-4 mt-8 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-bold capitalize transition-all ${
                  filter === cat 
                    ? 'bg-burger-orange text-white scale-105' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {filteredProducts.map(product => (
            <BurgerCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Menu;
