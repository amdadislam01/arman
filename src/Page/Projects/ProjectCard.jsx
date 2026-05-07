import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiExternalLink } from "react-icons/fi";

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative w-full bg-[#0a0a0a] rounded-[2.5rem] border border-white/5 overflow-hidden transition-all duration-500 hover:border-indigo-500/20"
    >
      {/* ১. ইমেজ সেকশন - ফিক্সড হাইট ছাড়া, রেশিও অনুযায়ী */}
      <div className="relative aspect-video w-full bg-[#0a0a0a] overflow-hidden group">
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-fill transition-transform duration-700 group-hover:scale-105"
        />

        {/* ক্যাটাগরি ব্যাজ (অবস্থান অপরিবর্তিত) */}
        <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/5 z-20">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400 leading-none block pl-[0.2em]">
            {project.category}
          </span>
        </div>
      </div>

      {/* ২. কন্টেন্ট সেকশন - ক্লিন এন্ড টাইট */}
      <div className="p-4 lg:p-6">
        <div className="flex justify-between items-end gap-2 mb-6">
          <div className="space-y-1">
            <h3 className="text-xl font-black text-white tracking-tighter uppercase italic">
              {project.title}
            </h3>
            <p className="text-white/40 text-[10px] font-medium max-w-xs leading-relaxed line-clamp-2">
              {project.description}
            </p>
          </div>

          {/* লাইভ লিঙ্ক বাটন */}
          <motion.a
            href={project.liveLink}
            target="_blank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20"
          >
            <FiArrowUpRight size={24} />
          </motion.a>
        </div>

        {/* ৩. টেক স্ট্যাক - মিনিমালিস্ট লুক */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-[9px] font-bold uppercase tracking-widest text-slate-500"
            >
              {t}
            </span>
          ))}
        </div>

        {/* ৪. ফুটার */}
        <div className="pt-6 border-t border-white/5 flex items-center justify-between">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
            >
              <FiGithub size={14} className="text-indigo-500" /> Source Code
            </a>
          )}
          <span className="text-[9px] font-medium text-white/10 tracking-[0.3em] uppercase">
            Project v2.0
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
