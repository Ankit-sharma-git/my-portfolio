"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  const socials = [
    { name: "Research Gate", url: "https://www.researchgate.net/profile/Ankit-Sharma-264" },
    { name: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=GoOTv6YAAAAJ" },
    { name: "ORCID", url: "https://orcid.org/0009-0008-4882-7943" },
    { name: "GitHub", url: "https://github.com/Ankit-sharma-git" },
    { name: "LinkedIn", url: "#" }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-15 pb-20">
      
      {/* --- SECTION 1: HEADER --- */}
      <motion.section 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-2">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-3 h-3 bg-blue-600 rounded-full" 
          />
          <span className="text-xs font-mono font-bold tracking-[0.4em] text-gray-400 uppercase">
            Communication Channel 
          </span>
        </div>
        <h1 className="text-6xl font-black tracking-tighter italic">
          Get in <span className="text-gray-300">touch.</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
         Currently seeking opportunities in <strong>ML Research and Computer Vision</strong>. Whether you have a question about my work or just want to talk about model optimization, I’d love to hear from you.
        </p>
      </motion.section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* --- LEFT SIDE: CONTACT INFO (Research Style) --- */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="group relative p-8 rounded-[2.5rem] border border-gray-100 bg-white hover:border-blue-100 transition-all duration-500"
          >
            {/* The Scan Line */}
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1 }}
              className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-blue-600 to-transparent rounded-full"
            />
            
            <h2 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Coordinates</h2>
            <div className="space-y-6">
              <div>
                <p className="text-xs font-mono text-blue-500 font-bold uppercase mb-1">Personal Email</p>
                <a href="mailto:ankitrajsharma74@gmail.com" className="text-lg font-bold hover:text-blue-600 transition-colors">
                  ankitrajsharma74@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs font-mono text-blue-500 font-bold uppercase mb-1">University Email</p>
                <a href="mailto:2450666809@ignou.ac.in" className="text-lg font-bold hover:text-blue-600 transition-colors">
                  2450666809@ignou.ac.in
                </a>
              </div>
              <div>
                <p className="text-xs font-mono text-blue-500 font-bold uppercase mb-1">Home</p>
                <p className="text-lg font-bold">Siliguri, West Bengal, India 📍</p>
              </div>
            </div>
          </motion.div>

          {/* Socials Grid */}
          <div className="grid grid-cols-2 gap-4">
            {socials.map((social, i) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 + 0.5 }}
                whileHover={{ y: -5, borderColor: "#2563eb", color: "#2563eb" }}
                className="p-4 border border-gray-100 rounded-2xl bg-gray-50/50 text-center transition-all text-xs font-bold uppercase tracking-widest"
              >
                {social.name}
              </motion.a>
            ))}
          </div>
        </div>

        {/* --- RIGHT SIDE: FORM (Lab Style) --- */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="relative p-8 md:p-10 rounded-[2.5rem] border border-gray-100 bg-white shadow-2xl shadow-blue-500/5"
        >
          {/* Functional Formspree Integration */}
          <form action="https://formspree.io/f/mqeeewrk" method="POST" className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Full Name</label>
              <input 
                type="text" name="name" required
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-500 transition-all outline-none text-sm font-medium"
                placeholder="Ankit Sharma"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Return Address</label>
              <input 
                type="email" name="email" required
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-500 transition-all outline-none text-sm font-medium"
                placeholder="ankit@university.edu"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Message Payload</label>
              <textarea 
                name="message" rows={4} required
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-500 transition-all outline-none resize-none text-sm font-medium"
                placeholder="Inquiry regarding GNN research..."
              ></textarea>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              className="w-full bg-black text-white font-black uppercase tracking-[0.2em] py-5 rounded-2xl hover:bg-gray-800 transition-all shadow-lg"
            >
              Send 🚀
            </motion.button>
          </form>
          
          <p className="text-[10px] text-center text-gray-400 font-mono mt-6 uppercase tracking-widest">
            Encryption: standard // Latency: &lt; 24h
          </p>
        </motion.div>
      </div>
    </div>
  );
}