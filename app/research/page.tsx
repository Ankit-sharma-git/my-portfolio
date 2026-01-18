"use client";

import { motion } from "framer-motion";

import { publications } from "@/data/research"


export default function ResearchPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-20">
      
      {/* --- SECTION 1: HEADER --- */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-2">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-3 h-3 bg-blue-600 rounded-full" 
          />
          <span className="text-xs font-mono font-bold tracking-[0.4em] text-gray-400 uppercase">
            Scientific Archive
          </span>
        </div>
        <h1 className="text-6xl font-black tracking-tighter italic">
          Research <span className="text-gray-300">Experience.</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
          My work transitions from Computer Vision (ResNet depth analysis) to Graph Machine Learning (LightTopoGAT & Attentionless models), united by a single goal: Identifying the minimum complexity required for maximum performance
        </p>
      </motion.section>

      

      {/* --- SECTION 3: PUBLICATIONS LIST --- */}
      <div className="space-y-8">
        {publications.map((pub, index) => (
          <motion.article
            key={pub.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            className="group relative p-8 rounded-[2.5rem] border border-gray-100 bg-white hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500"
          >
            {/* Animated Underline on Hover */}
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-blue-600 via-purple-500 to-transparent rounded-full"
            />

            <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
              <div className="space-y-4">
                <div className="flex gap-3 items-center">
                  <span className="text-[10px] font-black px-2 py-1 bg-black text-white rounded uppercase tracking-tighter">
                    {pub.year}
                  </span>
                  <span className="text-sm font-mono text-blue-600 font-bold">{pub.venue}</span>
                </div>

                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight group-hover:text-blue-600 transition-colors">
                  {pub.title}
                </h2>

                <p className="text-gray-500 text-sm leading-relaxed max-w-3xl">
                  {pub.abstract}
                </p>

                <div className="flex flex-wrap gap-2 py-2">
                  {pub.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold text-gray-400 border border-gray-200 px-2 py-1 rounded-full uppercase">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-8 pt-4">
                  <motion.a 
                    whileHover={{ scale: 1.1, x: 5 }}
                    href={pub.links.paper} 
                    className="flex items-center gap-2 text-xs font-black uppercase tracking-widest border-b-2 border-black pb-1"
                  >
                    Read Paper ↗
                  </motion.a>
                  {pub.links.code && (
                    <motion.a 
                      whileHover={{ scale: 1.1, x: 5 }}
                      href={pub.links.code} 
                      className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-600 border-b-2 border-blue-600 pb-1"
                    >
                      GitHub Repo 💻
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Back-numbering (01, 02) */}
              <span className="hidden md:block text-7xl font-black text-gray-50 group-hover:text-blue-50/50 transition-colors select-none">
                0{index + 1}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

/*{/* --- SECTION 2: INTERESTS (Great for INSAIT/CERN) --- 
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Manifold Learning', 'Physics-Informed ML', 'Algorithm Rigor'].map((topic, i) => (
          <motion.div
            key={topic}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 + 0.5 }}
            className="p-6 border border-gray-100 rounded-3xl bg-gray-50/50 hover:bg-white hover:shadow-xl hover:shadow-blue-500/5 transition-all"
          >
            <span className="text-blue-600 font-bold text-lg">0{i+1}</span>
            <h3 className="font-black mt-2">{topic}</h3>
          </motion.div>
        ))}
      </div>/*} */