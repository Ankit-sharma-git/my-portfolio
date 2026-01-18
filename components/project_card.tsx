"use client";
import { motion } from "framer-motion";
import Badge from "./badge";

// 1. Define the Interface (The Fix)
interface ProjectProps {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: string; // The '?' means this is optional
}

// 2. Apply the Interface to the function
export default function ProjectCard({ title, description, tags, image, }: ProjectProps) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group relative flex flex-col gap-6"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-gray-100 border border-gray-100">
        <motion.img 
          whileHover={{ scale: 1.05 }}
          src={image} 
          alt={title} 
          className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
        />
      </div>

      <div className="space-y-3 px-2">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} text={tag} variant="tech" />
          ))}
        </div>
        <h3 className="text-2xl font-bold tracking-tight group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>
    </motion.div>
  );
}