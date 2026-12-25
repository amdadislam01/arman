import React from "react";
import { motion } from "framer-motion";

const ProjectTabs = ({ activeCategory, setCategory }) => {
  const tabs = ["development", "design"];

  // নিশ্চিত করুন এখানে 'return (' আছে
  return (
    <div className="flex bg-[#f5efe6]/90 p-1 rounded-full border border-[#1c1917]/10 backdrop-blur-md w-fit shadow-sm">
      {tabs.map((t) => (
        <button
          key={t}
          onClick={() => setCategory(t)}
          className={`relative px-8 py-3 rounded-full text-[10px] font-black tracking-[0.2em] uppercase transition-colors duration-500 z-10 ${
            activeCategory === t
              ? "text-[#faf7f2]"
              : "text-[#78716c] hover:text-[#1c1917]"
          }`}
        >
          <span className="relative z-20">{t}</span>

          {activeCategory === t && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-[#1c1917] rounded-full shadow-md"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}

          <div className="absolute inset-0 rounded-full bg-[#1c1917]/5 opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </button>
      ))}
    </div>
  );
};

export default ProjectTabs;
