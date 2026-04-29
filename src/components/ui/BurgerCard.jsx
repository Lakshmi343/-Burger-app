import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const BurgerCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.05 }}
      className="bg-black/40 backdrop-blur-md rounded-3xl overflow-hidden border border-gray-800/50 shadow-lg hover:shadow-[0_20px_40px_rgba(255,107,0,0.3)] transition-all duration-300 flex flex-col"
    >
      <div className="h-64 overflow-hidden relative">
        <motion.img 
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.4 }}
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform origin-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      </div>
      
      <div className="p-8 relative z-10 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-bold text-white leading-tight">{product.name}</h3>
          <span className="text-xl font-black text-burger-orange ml-4">${product.price}</span>
        </div>
        <p className="text-gray-400 mb-6 flex-1 text-sm">{product.description}</p>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => addToCart(product)}
          className="w-full py-4 rounded-xl relative overflow-hidden bg-transparent border border-burger-orange text-white font-bold flex items-center justify-center gap-2 group mt-auto"
        >
          {/* Hover Fill Background */}
          <div className="absolute inset-0 bg-burger-orange transform scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-300 ease-out z-0"></div>
          
          <ShoppingCart size={20} className="relative z-10 group-hover:scale-110 transition-transform duration-300" />
          <span className="relative z-10">Add to Cart</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default BurgerCard;
