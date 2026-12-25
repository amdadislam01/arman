import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiExternalLink } from "react-icons/fi";

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative w-full bg-[#fffdf9]/90 rounded-[2.5rem] border border-[#1c1917]/[0.08] overflow-hidden shadow-[0_16px_40px_-20px_rgba(28,25,23,0.14)] transition-all duration-500 hover:border-[#8b6f4e]/45"
    >
      {/* ১. ইমেজ সেকশন */}
      <div className="relative aspect-video w-full bg-[#f5efe6] overflow-hidden group">
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-fill transition-transform duration-700 group-hover:scale-105"
        />

        {/* ক্যাটাগরি ব্যাজ */}
        <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-[#fffdf9]/90 backdrop-blur-md border border-[#1c1917]/10 z-20 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8b6f4e] leading-none block pl-[0.2em]">
            {project.category}
          </span>
        </div>
      </div>

      {/* ২. কন্টেন্ট সেকশন */}
      <div className="p-4 lg:p-6">
        <div className="flex justify-between items-end gap-2 mb-6">
          <div className="space-y-1">
            <h3 className="text-xl font-black text-[#1c1917] tracking-tighter uppercase italic">
              {project.title}
            </h3>
            <p className="text-[#57534e] text-[10px] font-medium max-w-xs leading-relaxed line-clamp-2">
              {project.description}
            </p>
          </div>

          {/* লাইভ লিঙ্ক বাটন */}
          <motion.a
            href={project.liveLink}
            target="_blank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-2xl bg-[#1c1917] hover:bg-[#8b6f4e] transition-colors flex items-center justify-center text-[#faf7f2] shadow-md shrink-0"
          >
            <FiArrowUpRight size={24} />
          </motion.a>
        </div>

        {/* ৩. টেক স্ট্যাক */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-lg bg-[#f5efe6] border border-[#1c1917]/[0.06] text-[9px] font-bold uppercase tracking-widest text-[#57534e]"
            >
              {t}
            </span>
          ))}
        </div>

        {/* ৪. ফুটার */}
        <div className="pt-6 border-t border-[#1c1917]/[0.07] flex items-center justify-between">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#57534e] hover:text-[#1c1917] transition-colors"
            >
              <FiGithub size={14} className="text-[#8b6f4e]" /> Source Code
            </a>
          )}
          <span className="text-[9px] font-medium text-[#a8a29e] tracking-[0.3em] uppercase">
            Project v2.0
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
