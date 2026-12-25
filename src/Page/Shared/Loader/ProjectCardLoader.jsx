import React from "react";
import { motion } from "framer-motion";

const ProjectCardLoader = () => {
  return (
    <div className="w-full bg-[#fffdf9] rounded-[2.5rem] border border-[#1c1917]/[0.08] overflow-hidden shadow-sm">
      <div className="relative aspect-video w-full bg-[#f5efe6] overflow-hidden flex items-center justify-center">
        <div className="relative w-16 h-16">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-t-2 border-[#8b6f4e]/40"
          />
          <motion.div
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 m-auto w-2 h-2 bg-[#8b6f4e] rounded-full"
          />
        </div>

        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none"
        />
      </div>

      <div className="p-4 lg:p-6 space-y-6">
        <div className="flex justify-between items-end gap-2">
          <div className="space-y-3 flex-1">
            <div className="h-6 w-3/4 bg-[#f2ebe0] rounded-lg relative overflow-hidden">
              <motion.div
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              />
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full bg-[#f5efe6] rounded relative overflow-hidden" />
              <div className="h-3 w-1/2 bg-[#f5efe6] rounded relative overflow-hidden" />
            </div>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-[#f2ebe0] shrink-0" />
        </div>

        <div className="flex flex-wrap gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-6 w-16 bg-[#f5efe6] border border-[#1c1917]/[0.06] rounded-lg"
            />
          ))}
        </div>

        <div className="pt-6 border-t border-[#1c1917]/[0.06] flex items-center justify-between">
          <div className="h-3 w-24 bg-[#f5efe6] rounded" />
          <div className="h-3 w-16 bg-[#f5efe6] rounded" />
        </div>
      </div>
    </div>
  );
};

export default ProjectCardLoader;
