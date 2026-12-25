import React from "react";
import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi"; // একটি মডার্ন এবং স্লিক অ্যাওয়ার্ড আইকন

const AchievementsLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#faf7f2] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute w-[500px] h-[500px] bg-[#e6d5bf]/50 blur-[150px] rounded-full animate-pulse pointer-events-none" />

      <div className="relative flex flex-col items-center">
        <div className="relative w-32 h-32 mb-10 flex items-center justify-center">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ rotate: 360 }}
              transition={{
                duration: 2 + i,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 border-t-2 border-r-2 border-[#8b6f4e]/35 rounded-full"
              style={{ padding: `${i * 8}px` }}
            />
          ))}

          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute inset-0 flex items-center justify-center text-4xl text-[#8b6f4e]"
          >
            <FiAward />
          </motion.div>
        </div>

        <div className="flex flex-col items-center space-y-6">
          <div className="w-48 h-[2px] bg-[#1c1917]/10 rounded-full overflow-hidden relative">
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

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[10px] font-black uppercase tracking-[0.8em] text-[#57534e]"
          >
            Unlocking Milestones
          </motion.div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-10 left-10 w-20 h-px bg-gradient-to-r from-[#8b6f4e] to-transparent" />
        <div className="absolute bottom-10 right-10 w-20 h-px bg-gradient-to-l from-[#8b6f4e] to-transparent" />
      </div>
    </div>
  );
};

export default AchievementsLoader;
