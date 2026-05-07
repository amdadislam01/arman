import React from "react";
import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi"; // একটি মডার্ন এবং স্লিক অ্যাওয়ার্ড আইকন

const AchievementsLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#030303] flex flex-col items-center justify-center overflow-hidden">
      {/* 1. Background Ambient Glow (HomeLoader এর সাথে হুবহু মিল) */}
      <div className="absolute w-[500px] h-[500px] bg-indigo-600/10 blur-[150px] rounded-full animate-pulse pointer-events-none" />

      <div className="relative flex flex-col items-center">
        {/* 2. Central Animated Rings (HomeLoader এর সিগনেচার রিংস) */}
        <div className="relative w-32 h-32 mb-10 flex items-center justify-center">
          {/* Rotating Rings */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ rotate: 360 }}
              transition={{
                duration: 2 + i,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 border-t-2 border-r-2 border-indigo-500/20 rounded-full"
              style={{ padding: `${i * 8}px` }}
            />
          ))}

          {/* Center Award Icon (ইমেজের বদলে এখানে অ্যাওয়ার্ড আইকন) */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute inset-0 flex items-center justify-center text-4xl text-indigo-500 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]"
          >
            <FiAward />
          </motion.div>
        </div>

        {/* 3. Progress Bar & Text (HomeLoader এর সাথে সামঞ্জস্যপূর্ণ) */}
        <div className="flex flex-col items-center space-y-6">
          {/* Progress Bar Container */}
          <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
            <motion.div
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_15px_rgba(99,102,241,0.8)]"
            />
          </div>

          {/* Status Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[10px] font-black uppercase tracking-[0.8em] text-white/30"
          >
            Unlocking Milestones
          </motion.div>
        </div>
      </div>

      {/* 4. Cyber Lines (HomeLoader এর সিগনেচার ডেকোরেশন) */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-10 left-10 w-20 h-px bg-gradient-to-r from-indigo-500 to-transparent" />
        <div className="absolute bottom-10 right-10 w-20 h-px bg-gradient-to-l from-indigo-500 to-transparent" />
      </div>
    </div>
  );
};

export default AchievementsLoader;
