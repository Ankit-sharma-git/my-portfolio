"use client";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="relative min-h-[80vh] flex flex-col justify-center items-start overflow-hidden">
      
      
      <div className="absolute top-20 right-0 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-10 left-20 w-40 h-40 bg-purple-100/30 rounded-full blur-3xl -z-10" />

      
      <header className="space-y-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3"
        >
          <span className="px-3 py-1 bg-black text-white text-xs font-bold rounded-full tracking-widest uppercase">
            Learner & Researcher
          </span>
          <motion.span 
            animate={{ rotate: [0, 20, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-2xl"
          >
            👋
          </motion.span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-7xl md:text-8 font-black tracking-tighter leading-none">
           
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500">
            A Tech Enthusiast.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-xl md:text- text-gray-600 max-w-2xl leading-relaxed"
        >
          I am a final year graduate student focused on the challenge of <strong>Resource-Constrained AI</strong>. While many aim for the largest models, I am fascinated by how we can optimize Deep Learning and Computer Vision to run efficiently on everyday devices.
          I spend my time researching how to reduce the computational footprint of <strong> Neural Networks</strong> without sacrificing their intelligence. Deeply invested in the geometry of data.
          Specializing in 
          <strong> Graph Neural Networks</strong> and <strong>Vision Architectures</strong> to solve 
          complex scientific challenges.
        </motion.p>
      </header>

      {/* --- ANIMATED CARDS (THE "MESSAGES") --- */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        
        {/* Card 1 */}
        <motion.div 
          whileHover={{ y: -10 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="p-6 rounded-3xl bg-white border border-gray-100 shadow-xl shadow-gray-100/50"
        >
          <div className="text-3xl mb-4">🔬</div>
          <h3 className="font-bold text-lg">Efficient Architectures</h3>
          <p className="text-sm text-gray-500 mt-2">Specializing in model pruning, quantization, and distillation to fit big ideas into small chips.</p>
        </motion.div>

        {/* Card 2 */}
        <motion.div 
          whileHover={{ y: -10 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 }}
          className="p-6 rounded-3xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 shadow-xl shadow-blue-100/20"
        >
          <div className="text-3xl mb-4">⚡</div>
          <h3 className="font-bold text-lg">Deep Learning Systems</h3>
          <p className="text-sm text-gray-500 mt-2">Investigating the underlying math of
             Neural Networks to improve performance in hardware-limited settings..</p>
        </motion.div>

        {/* Card 3 */}
        <motion.div 
          whileHover={{ y: -10 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1 }}
          className="p-6 rounded-3xl bg-white border border-gray-100 shadow-xl shadow-gray-100/50"
        >
          <div className="text-3xl mb-4">🧠</div>
          <h3 className="font-bold text-lg">Computer Vision: </h3>
          <p className="text-sm text-gray-500 mt-2">Exploring how machines perceive the world using optimized, 
            real-time visual data processing.</p>
        </motion.div>
      </div>

      {/* --- FLOATING EMOJI DECOR --- */}
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute top-1/4 right-10 text-4xl hidden lg:block"
      >
        🛰️
      </motion.div>
      <motion.div
        animate={{ 
          y: [0, 15, 0],
          x: [0, 10, 0]
        }}
        transition={{ repeat: Infinity, duration: 5, delay: 1 }}
        className="absolute bottom-1/4 right-1/3 text-4xl hidden lg:block"
      >
        ⚛️
      </motion.div>
    </div>
  );
}