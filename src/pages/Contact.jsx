import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Stars, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';

const Background3D = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#ff6b00" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#4a90e2" />
        
        {/* Cinematic Starfield */}
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1.5} />
        
        {/* Floating Abstract "Planets" or Energy Orbs */}
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[1.2, 64, 64]} position={[-4, 2, -5]}>
            <MeshDistortMaterial color="#ff6b00" distort={0.5} speed={2} roughness={0.2} metalness={0.8} />
          </Sphere>
        </Float>

        <Float speed={1.5} rotationIntensity={1.5} floatIntensity={3}>
          <Sphere args={[0.8, 64, 64]} position={[4, -1, -3]}>
            <MeshDistortMaterial color="#ffb703" distort={0.3} speed={1.5} opacity={0.8} transparent roughness={0.1} metalness={0.5} />
          </Sphere>
        </Float>
        
        <Float speed={2.5} rotationIntensity={2} floatIntensity={1}>
          <Sphere args={[0.5, 32, 32]} position={[-2, -3, -2]}>
             <meshStandardMaterial color="#ffffff" emissive="#ff6b00" emissiveIntensity={2} />
          </Sphere>
        </Float>
      </Canvas>
    </div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="relative pt-32 pb-24 min-h-screen bg-[#0a0a0a] overflow-hidden flex items-center">
      
      {/* 3D React Three Fiber Background */}
      <Background3D />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-xl">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-burger-orange to-yellow-500">Mission Control</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">
            Got a question or feedback? Send a transmission to our base.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95, rotateX: 10 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
          style={{ perspective: 1000 }}
          className="relative"
        >
          {/* Glassmorphism Contact Box */}
          <div className="bg-[#1a1a1a]/60 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-gray-700/50 shadow-[0_0_50px_rgba(255,107,0,0.1)] relative overflow-hidden">
            
            {/* Subtle inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-burger-orange/10 to-transparent pointer-events-none"></div>

            {submitted ? (
              <div className="text-center py-20 relative z-10">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]"
                >
                  <Send size={32} />
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-4">Transmission Received!</h2>
                <p className="text-gray-400">We'll respond to your coordinates shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-gray-400 font-medium">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-black/40 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-burger-orange focus:ring-1 focus:ring-burger-orange transition-all placeholder-gray-600"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-gray-400 font-medium">Your Email</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-black/40 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-burger-orange focus:ring-1 focus:ring-burger-orange transition-all placeholder-gray-600"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-400 font-medium">Message</label>
                  <textarea 
                    required
                    rows="5"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-black/40 border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-burger-orange focus:ring-1 focus:ring-burger-orange transition-all resize-none placeholder-gray-600"
                    placeholder="Your transmission here..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-burger-orange hover:bg-[#e66000] text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_30px_rgba(255,107,0,0.5)] transform hover:-translate-y-1"
                >
                  <Send size={20} />
                  Send Transmission
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
