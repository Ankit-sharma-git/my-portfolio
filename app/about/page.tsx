"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  const skills = ["Keras","Pandas","TensorFlow","PyTorch","Python","Numpy","ScikitLearn", "LaTeX"];

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      
      
      <motion.section 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-2">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-3 h-3 bg-purple-600 rounded-full" 
          />
          <span className="text-xs font-mono font-bold tracking-[0.4em] text-gray-400 uppercase">
            Profile 
          </span>
        </div>
        <h1 className="text-6xl font-black tracking-tighter italic">
          Ankit <span className="text-gray-300">Sharma.</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
          My journey in Computer Science has led me to specialize in  <strong>Neural Network Efficiency</strong>. Whether it’s through pruning redundant parameters or architectural innovation, I aim to deploy<strong> Computer Vision </strong> models on hardware with limited memory and power—without losing the `intelligence` that makes them useful.
        </p>
      </motion.section>

      
     

   <div className="text-gray-500 text-2xl leading-relaxed max-w-3xl italic"><h1><strong>Educational Background</strong></h1></div>
      <div className="space-y-10">
        {[
          {
            id: "M1",
            title: "Master's in Computer Applications",
            org: "Indira Gandhi National Open University",
            date: "2024 - PRESENT",
            desc: " Specializing in Image Processing and Computer Vision, Mobile Computing and Advanced Algorithms, Artificial Intelligence and Machine Learning, Data Science and Big Data Analytics.",
          },
          {
            id: "M2",
            title: "Bachelor's in Computer Applications",
            org: "North Bengal University",
            date: "2020 - 2023",
            desc: "Course work: Design and Analysis of Algorithms, Data Structures and Algorithms, Operating Systems, Computer Networks, Theory of Computation, Software Engineering, Mathematics, Statistics."
          }
        ].map((milestone, index) => (
          <motion.article
            key={milestone.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            className="group relative p-8 rounded-[2.5rem] border border-gray-100 bg-white hover:border-purple-100 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500"
          >
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-purple-600 via-blue-500 to-transparent rounded-full"
            />
            

            <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
              <div className="space-y-10">
                <div className="flex gap-3 items-center">
                  <span className="text-[10px] font-black px-2 py-1 bg-black text-white rounded uppercase tracking-tighter">
                    {milestone.date}
                  </span>
                  <span className="text-sm font-mono text-purple-600 font-bold">{milestone.org}</span>
                </div>

                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight group-hover:text-purple-600 transition-colors">
                  {milestone.title}
                </h2>

                <p className="text-gray-500 text-sm leading-relaxed max-w-3xl italic">
                  {milestone.desc}
                </p>

                <div className="pt-4">
                  <motion.a 
                    whileHover={{ x: 10 }}
                    href="/cv.pdf"
                    className="flex items-center gap-2 text-xs font-black uppercase tracking-widest border-b-2 border-black pb-1 w-fit"
                  >
                    View Full Credentials 📄
                  </motion.a>
                </div>
              </div>
              

              {/* Back-numbering (Matching Research styling) */}
              <span className="hidden md:block text-7xl font-black text-gray-50 group-hover:text-purple-50 transition-colors select-none">
                0{index + 1}
              </span>
            </div>
          </motion.article>
        ))}
        <div className="text-gray-500 text-2xl leading-relaxed max-w-3xl italic"><h1><strong>Skill Stack</strong></h1></div>
         <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {skills.map((skill, i) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 + 0.5 }}
            whileHover={{ y: -5, borderColor: "#9333ea" }}
            className="p-4 border border-gray-100 rounded-2xl bg-gray-50/50 text-center transition-all"
          >
            <h3 className="font-bold text-sm tracking-tight">{skill}</h3>
          </motion.div>
        ))}
      </div>
      </div>
    </div>
    
  );
}