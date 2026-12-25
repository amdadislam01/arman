import React from "react";
import { motion } from "framer-motion";
import arman_image from "../../../assets/arman-1.png";

const AboutLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#faf7f2] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute w-[400px] h-[400px] bg-[#e6d5bf]/50 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative flex flex-col items-center">
        <div className="relative w-36 h-36 mb-10 flex items-center justify-center">
          {[...Array(2)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ rotate: i === 0 ? 360 : -360 }}
              transition={{
                duration: 4 + i * 2,
                repeat: Infinity,
                ease: "linear",
              }}
              className={`absolute inset-0 rounded-full border-t ${i === 0 ? "border-[#8b6f4e]/40" : "border-[#8b6f4e]/20"}`}
              style={{ padding: `${i * 12}px` }}
            />
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-24 h-24 rounded-2xl overflow-hidden border border-[#1c1917]/15 bg-[#fffdf9] p-1 shadow-xl relative z-10"
          >
            <img
              src={arman_image}
              alt="Arman"
              className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>

          <motion.div
            animate={{ top: ["10%", "90%", "10%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-6 right-6 h-[1px] bg-[#8b6f4e] z-20"
          />
        </div>

        <div className="flex flex-col items-center space-y-4">
          <div className="overflow-hidden h-5">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              className="text-[10px] font-black uppercase tracking-[0.6em] text-[#78716c]"
            >
              Analyzing <span className="text-[#1c1917]">Experience</span>
            </motion.p>
          </div>

          <div className="w-40 h-[1px] bg-[#1c1917]/10 rounded-full overflow-hidden relative">
            <motion.div
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-[#8b6f4e] to-transparent"
            />
          </div>

          <span className="text-[8px] font-mono text-[#78716c] tracking-widest uppercase">
            Data_Source: Profile.v2
          </span>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-10 h-10 border-t border-l border-[#1c1917]/10 rounded-tl-2xl" />
      <div className="absolute bottom-0 right-0 w-10 h-10 border-b border-r border-[#1c1917]/10 rounded-br-2xl" />
    </div>
  );
};

export default AboutLoader;
