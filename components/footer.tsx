"use client";

import { motion } from "framer-motion";
//import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-32 border-t border-gray-100 bg-white/50 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Left Side: Brand & Status */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase">
                Systems Nominal // {currentYear}
              </span>
            </div>
            <p className="text-sm text-gray-500">
              Designed & Developed by <span className="text-black font-bold">Ankit Sharma</span>
            </p>
          </div>

          {/* Right Side: Professional Links */}
          <div className="flex items-center gap-6">
            <motion.a 
              whileHover={{ y: -2, color: "#2563eb" }}
              href="https://github.com/Ankit-sharma-git" 
              target="_blank" 
              className="text-sm font-bold text-gray-600 transition-colors"
            >
              GitHub
            </motion.a>
            
            <div className="h-4 w-[1px] bg-gray-200" />
            
            <motion.a 
              whileHover={{ y: -2, color: "#2563eb" }}
              href="/cv.pdf" 
              target="_blank"
              className="text-sm font-bold text-gray-600 transition-colors"
            >
              Curriculum Vitae
            </motion.a>

            <div className="h-4 w-[1px] bg-gray-200" />

            <motion.a 
              whileHover={{ y: -2, color: "#2563eb" }}
              href="mailto:ankitrajsharma74@gmail.com"
              className="text-sm font-bold text-gray-600 transition-colors"
            >
              Email
            </motion.a>
          </div>
        </div>

        {/* Bottom Decorative Line */}
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent mt-8"
        />
        
        <div className="mt-4 text-center">
          <p className="text-[10px] font-mono text-gray-300 uppercase tracking-[0.5em]">
            Advancing Scientific Computing through Neural Architectures
          </p>
        </div>
      </div>
    </footer>
  );
}