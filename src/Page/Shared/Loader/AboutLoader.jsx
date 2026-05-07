import React from "react";
import { motion } from "framer-motion";
import arman_image from "../../../assets/arman-1.png";

const AboutLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#030303] flex flex-col items-center justify-center overflow-hidden">
      {/* 1. Background Ambient Glow (HomeLoader এর সাথে মিল রেখে) */}
      <div className="absolute w-[400px] h-[400px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative flex flex-col items-center">
        {/* 2. Unified Ring & Image System */}
        <div className="relative w-36 h-36 mb-10 flex items-center justify-center">
          {/* Rotating Rings (HomeLoader এর সিগনেচার স্টাইল) */}
          {[...Array(2)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ rotate: i === 0 ? 360 : -360 }}
              transition={{
                duration: 4 + i * 2,
                repeat: Infinity,
                ease: "linear",
              }}
              className={`absolute inset-0 rounded-full border-t border-indigo-500/${i === 0 ? "20" : "10"}`}
              style={{ padding: `${i * 12}px` }}
            />
          ))}

          {/* Central Profile Image with Modern Reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-24 h-24 rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] p-1 shadow-2xl relative z-10"
          >
            <img
              src={arman_image}
              alt="Arman"
              className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
            />
            {/* Overlay Grid */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
          </motion.div>

          {/* Scanning Line (About স্পেশাল ইফেক্ট) */}
          <motion.div
            animate={{ top: ["10%", "90%", "10%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-6 right-6 h-[1px] bg-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.8)] z-20"
          />
        </div>

        {/* 3. Status & Progress (HomeLoader এর সাথে সামঞ্জস্যপূর্ণ) */}
        <div className="flex flex-col items-center space-y-4">
          <div className="overflow-hidden h-5">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              className="text-[10px] font-black uppercase tracking-[0.6em] text-white/40"
            >
              Analyzing <span className="text-white/80">Experience</span>
            </motion.p>
          </div>

          {/* Minimal Progress Bar */}
          <div className="w-40 h-[1px] bg-white/5 rounded-full overflow-hidden relative">
            <motion.div
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
            />
          </div>

          <span className="text-[8px] font-mono text-white/20 tracking-widest uppercase">
            Data_Source: Profile.v2
          </span>
        </div>
      </div>

      {/* 4. Cyber Corner Accents (স্লাইট ডিটেইলিং) */}
      <div className="absolute top-0 left-0 w-10 h-10 border-t border-l border-white/5 rounded-tl-2xl" />
      <div className="absolute bottom-0 right-0 w-10 h-10 border-b border-r border-white/5 rounded-br-2xl" />
    </div>
  );
};

export default AboutLoader;
