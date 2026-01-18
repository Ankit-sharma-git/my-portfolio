"use client";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/project_card";

export default function ProjectsPage() {
  // Animation for the container to stagger the children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  return (
    <div className="max-w-5xl mx-auto space-y-20">
      {/* Animated Header */}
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
            Project Archieve
          </span>
        </div>
        <h1 className="text-6xl font-black tracking-tighter italic">
          Project <span className="text-gray-300">Experience.</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
          Worked and Developed few projects at the intersection of <span className="text-black font-semibold">Deep Learning and Computer Vision</span>
        </p>
      </motion.section>
      {/* Projects Grid with Scroll Animation */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-12"
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>

      {/* Creative Footer Quote */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="pt-20 border-t border-gray-100 text-center"
      >
        <p className="text-sm font-mono text-gray-400 uppercase tracking-[0.3em]">
          End of Gallery // More on <a href="https://github.com/Ankit-sharma-git?tab=repositories" className="text-black hover:underline">GitHub</a>
        </p>
      </motion.div>
    </div>
  );
}