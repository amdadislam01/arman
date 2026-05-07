import React from "react";
import { motion } from "framer-motion";

const ProjectTabs = ({ activeCategory, setCategory }) => {
  const tabs = ["development", "design"];

  // নিশ্চিত করুন এখানে 'return (' আছে
  return (
    <div className="flex bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md w-fit">
      {tabs.map((t) => (
        // ... ভেতরে map ফাংশনের অংশটুকু:

        <button
          key={t}
          onClick={() => setCategory(t)}
          className={`relative px-8 py-3 rounded-full text-[10px] font-black tracking-[0.2em] uppercase transition-colors duration-500 z-10 ${
            activeCategory === t
              ? "text-white"
              : "text-white/40 hover:text-white/70"
          }`}
        >
          {/* বাটন টেক্সট */}
          <span className="relative z-20">{t}</span>

          {/* Sliding Background (Active State) */}
          {activeCategory === t && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-indigo-600 rounded-full shadow-[0_0_20px_rgba(79,70,229,0.4)]"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}

          {/* Hover Glow Effect (Optional) */}
          <div className="absolute inset-0 rounded-full bg-white/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </button>
      ))}
    </div>
  );
};

export default ProjectTabs;
