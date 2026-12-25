import React from "react";
import { motion } from "framer-motion";
// আপনি ইমপোর্ট করেছেন, আমি এখানে 'arman_image' নাম দিচ্ছি ব্যবহারের সুবিধার্থে
import arman_image from "../../../assets/arman-1.png";

const HomeLoader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.1, // চলে যাওয়ার সময় হালকা জুম-ইন হবে
        filter: "blur(10px)", // এবং হালকা ঝাপসা হবে, যা প্রিমিয়াম ফিল দেবে
        transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] },
      }}
      className="fixed inset-0 z-[9999] bg-[#faf7f2] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* 1. Soft Warm Glow */}
      <div className="absolute w-[800px] h-[800px] bg-[#e6d5bf]/45 blur-[180px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Main Container */}
      <div className="relative flex flex-col items-center">
        {/* 2. Image and Ring Container */}
        <div className="relative w-40 h-40 mb-12 flex items-center justify-center">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ rotate: 360 }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border-t border-l border-[#8b6f4e]/25"
              style={{ padding: `${i * 10}px` }}
            />
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "grayscale(100%)" }}
            animate={{
              opacity: [0, 1, 1],
              scale: [0.8, 1, 1],
              filter: ["grayscale(100%)", "grayscale(0%)", "grayscale(0%)"],
            }}
            transition={{
              duration: 2.5,
              times: [0, 0.6, 1],
              ease: [0.33, 1, 0.68, 1],
            }}
            className="w-28 h-28 rounded-full overflow-hidden border border-[#1c1917]/15 p-1 relative z-20 shadow-[0_12px_40px_rgba(28,25,23,0.12)] bg-[#fffdf9]"
          >
            <img
              src={arman_image}
              alt="Arman"
              className="w-full h-full object-cover rounded-full"
            />
          </motion.div>

          <motion.div
            animate={{ opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 m-auto w-32 h-32 bg-[#d6c2a6]/40 blur-2xl rounded-full z-10 pointer-events-none"
          />
        </div>

        {/* 3. Status & Progress */}
        <div className="w-64 text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-[12px] md:text-[14px] font-black uppercase tracking-[0.4em] text-[#57534e]"
          >
            System<span className="text-[#1c1917]">.</span> Initializing
            <span className="text-[#8b6f4e] animate-pulse">...</span>
          </motion.div>

          <div className="w-full h-px bg-[#1c1917]/10 rounded-full overflow-hidden relative">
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
        </div>
      </div>

      {/* 4. Background Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[linear-gradient(to_right,#1c1917_1px,transparent_1px),linear-gradient(to_bottom,#1c1917_1px,transparent_1px)] bg-[size:32px_32px]" />
    </motion.div>
  );
};

export default HomeLoader;
