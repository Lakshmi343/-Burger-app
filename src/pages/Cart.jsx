import React from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#121212]">
      <div className="container mx-auto px-6 max-w-5xl">
        <h1 className="text-5xl font-black text-white mb-12">Your <span className="text-burger-orange">Cart</span></h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-[#1a1a1a] rounded-3xl border border-gray-800/50">
            <h2 className="text-3xl font-bold text-gray-400 mb-6">Your cart is floating in empty space.</h2>
            <Link to="/menu" className="px-8 py-4 bg-burger-orange text-white rounded-full font-bold inline-block hover:bg-[#e66000] transition-colors">
              Return to Menu
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence>
                {cartItems.map(item => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, x: -100 }}
                    key={item.id} 
                    className="flex flex-col sm:flex-row items-center gap-6 bg-[#1a1a1a] p-6 rounded-3xl border border-gray-800/50 relative group"
                  >
                    <img src={item.image} alt={item.name} className="w-32 h-32 object-cover rounded-2xl" />
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-2xl font-bold text-white mb-2">{item.name}</h3>
                      <p className="text-burger-orange font-black text-xl mb-4">${item.price}</p>
                      
                      <div className="flex items-center justify-center sm:justify-start gap-4">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-bold text-lg w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="absolute top-6 right-6 p-3 text-red-500 hover:bg-red-500/20 rounded-full transition-colors opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <Trash2 size={24} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            <div className="bg-[#1a1a1a] p-8 rounded-3xl border border-gray-800/50 h-fit sticky top-32">
              <h3 className="text-2xl font-bold mb-6">Order Summary</h3>
              <div className="space-y-4 text-gray-400 mb-8 border-b border-gray-800 pb-8">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Space Delivery</span>
                  <span className="text-white">$4.99</span>
                </div>
              </div>
              <div className="flex justify-between text-2xl font-black mb-8">
                <span>Total</span>
                <span className="text-burger-orange">${(cartTotal + 4.99).toFixed(2)}</span>
              </div>
              <button className="w-full py-4 bg-burger-orange hover:bg-[#e66000] text-white rounded-xl font-bold text-lg transition-colors shadow-lg">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
