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
      className="fixed inset-0 z-[9999] bg-[#030303] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* 1. Deep Background Glow (ডিপার এবং আরও ছড়িয়ে পড়া) */}
      <div className="absolute w-[800px] h-[800px] bg-indigo-950/10 blur-[180px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Main Container */}
      <div className="relative flex flex-col items-center">
        {/* 2. Image and Ring Container (মেইন আকর্ষণ) */}
        <div className="relative w-40 h-40 mb-12 flex items-center justify-center">
          {/* Neon Rotating Rings (আরও সূক্ষ্ম এবং প্রিমিয়াম) */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ rotate: 360 }}
              transition={{
                duration: 2 + i * 0.5, // রিঙের গতি ভিন্ন ভিন্ন হবে
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border-t border-l border-indigo-500/10 shadow-[0_0_20px_rgba(99,102,241,0.1)]"
              style={{ padding: `${i * 10}px` }} // রিঙের দূরত্ব বাড়িয়েছি
            />
          ))}

          {/* Masked Image Reveal (আপনার ছবি) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "grayscale(100%)" }}
            animate={{
              opacity: [0, 1, 1],
              scale: [0.8, 1, 1],
              filter: ["grayscale(100%)", "grayscale(0%)", "grayscale(0%)"],
            }}
            transition={{
              duration: 2.5,
              times: [0, 0.6, 1], // টাইমলাইন কন্ট্রোল
              ease: [0.33, 1, 0.68, 1], // Custom Bézier for reveal
            }}
            className="w-28 h-28 rounded-full overflow-hidden border border-white/10 p-1 relative z-20 shadow-[0_0_40px_rgba(99,102,241,0.2)] bg-black/50"
          >
            <img
              src={arman_image}
              alt="Arman"
              className="w-full h-full object-cover rounded-full"
            />
            {/* ছবির ওপর হালকা ডার্ক ওভারলে */}
            <div className="absolute inset-0 bg-black/10 rounded-full" />
          </motion.div>

          {/* ছবির পেছনে গ্লো (হোভার ইফেক্ট) */}
          <motion.div
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 m-auto w-32 h-32 bg-indigo-500/20 blur-2xl rounded-full z-10 pointer-events-none"
          />
        </div>

        {/* 3. New Minimalist Status & Progress (সেন্ট্রাল অ্যালাইনমেন্ট) */}
        <div className="w-64 text-center space-y-4">
          {/* Status Text (ফন্ট সাইজ বাড়িয়ে tracking কমিয়েছি) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-[12px] md:text-[14px] font-black uppercase tracking-[0.4em] text-white/50"
          >
            System<span className="text-white/80">.</span> Initializing
            <span className="text-indigo-500 animate-pulse">...</span>
          </motion.div>

          {/* Premium Minimal Progress Bar */}
          <div className="w-full h-px bg-white/5 rounded-full overflow-hidden relative">
            <motion.div
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-400 to-transparent shadow-[0_0_15px_rgba(99,102,241,0.6)]"
            />
          </div>
        </div>
      </div>

      {/* 4. Background Grid/Noise (মডার্ন ডিটেইলিং) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0" />
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:32px_32px]" />
    </motion.div>
  );
};

export default HomeLoader;
