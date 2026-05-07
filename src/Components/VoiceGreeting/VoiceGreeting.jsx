import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import greetingVoice from "../../assets/greeting-massage.wav";

const VoiceGreeting = ({ onEnter }) => {
  const startSite = () => {
    const audio = new Audio(greetingVoice);
    audio.play().catch((err) => console.log("Audio Error:", err));
    if (onEnter) onEnter();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        // items-center এবং justify-center কার্ডটিকে স্ক্রিনের ঠিক মাঝখানে রাখবে
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#030406] overflow-hidden"
      >
        {/* ব্যাকগ্রাউন্ডে ইনফিনিটি মুভিং ব্লবস */}
        <div className="absolute inset-0">
          <motion.div
            animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full"
          />
          <motion.div
            animate={{ x: [0, -60, 0], y: [0, -40, 0], scale: [1, 1.3, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 blur-[140px] rounded-full"
          />
        </div>

        {/* মেইন কার্ড - এটি এখন স্ক্রিনের মাঝখানে থাকবে */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-md px-8 py-12 mx-4 text-center border bg-white/5 backdrop-blur-2xl border-white/10 rounded-[2.5rem] shadow-2xl"
        >
          {/* রোটেটিং আইকন (Infinity Motion) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 mx-auto mb-8 border-2 border-dashed border-indigo-500/30 rounded-full flex items-center justify-center"
          >
            <div className="w-12 h-12 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-full shadow-lg shadow-indigo-500/50" />
          </motion.div>

          <motion.h1
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-4xl md:text-5xl font-black mb-4 tracking-tighter bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
          >
            WELCOME
          </motion.h1>

          <p className="text-gray-400 mb-10 text-lg font-light tracking-wide leading-relaxed">
            Step into the future of <br />
            <span className="text-indigo-400 font-medium">Web Development</span>
          </p>

          {/* আপনার সেই মডার্ন ইনফিনিটি বাটন */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startSite}
            className="group relative w-full flex items-center justify-center gap-3 px-10 py-4 rounded-2xl bg-[#0a0c10] overflow-hidden transition-all duration-500 shadow-2xl border border-white/5"
          >
            {/* ইনফিনিটি বর্ডার বিম */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#6366f1_50%,transparent_100%)] opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            <div className="absolute inset-[1.5px] rounded-[15px] bg-[#06070a] z-10" />

            {/* ইনফিনিটি শিমার */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: "linear",
                repeatDelay: 1,
              }}
              className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/5 to-transparent w-1/2 -skew-x-12 pointer-events-none"
            />

            <span className="relative z-30 text-xs font-black tracking-[0.3em] uppercase text-white/90 group-hover:text-white transition-colors">
              Enter Portfolio
            </span>

            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="relative z-30"
            >
              <svg
                className="w-5 h-5 text-indigo-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </motion.div>
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default VoiceGreeting;
