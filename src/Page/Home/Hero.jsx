import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiFacebook,
  FiStar,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const achievements = [
    { label: "Hafez", desc: "Quran Guardian" },
    { label: "Mawlana", desc: "Islamic Scholar" },
    { label: "Designer", desc: "Visual Artisan" },
    { label: "Developer", desc: "MERN Architect" },
  ];

  const next = () =>
    setCurrent((prev) => (prev === achievements.length - 1 ? 0 : prev + 1));
  const prev = () =>
    setCurrent((prev) => (prev === 0 ? achievements.length - 1 : prev - 1));

  const shimmerVariants = {
    initial: { x: "-100%" },
    animate: {
      x: "100%",
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  return (
    <section className="relative w-full lg:min-h-[calc(100vh-5rem)] lg:flex lg:items-center lg:justify-center overflow-x-clip">
      {/* Soft Warm Glow */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#d6c2a6]/25 blur-[120px] rounded-full animate-pulse pointer-events-none" />

      <div className="w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:items-center lg:gap-12 w-full">
          {/* বাম পাশ: মূল পরিচয় (যে কোনো ফোনে প্রথম 100svh স্ক্রিনে ঠিক এই অংশটুকুই সুন্দরভাবে দেখাবে) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="min-h-[100svh] lg:min-h-0 flex flex-col items-center lg:items-start justify-end lg:justify-center text-center lg:text-left pt-24 pb-24 sm:pb-14 lg:py-0 px-2 sm:px-4 lg:px-0"
          >
            {/* Interactive Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2.5 sm:gap-3 px-4 py-1.5 sm:py-2 rounded-full border border-[#1c1917]/10 bg-[#fffdf9]/85 backdrop-blur-md shadow-sm mb-4 sm:mb-6 lg:mb-8 cursor-default"
            >
              <FiStar className="text-[#8b6f4e] animate-spin-slow" size={12} />
              <span className="text-[9px] lg:text-[10px] font-bold tracking-[0.35em] sm:tracking-[0.4em] uppercase text-[#57534e]">
                Faith & Innovation
              </span>
            </motion.div>

            {/* Name */}
            <motion.h2
              whileHover={{ scale: 1.03 }}
              className="text-[2.15rem] sm:text-5xl font-black text-[#1c1917] tracking-tighter leading-[0.92] uppercase flex flex-col items-center lg:items-start"
            >
              {/* ছোট এবং মার্জিত টাইটেল */}
              <span className="text-[11px] sm:text-[12px] font-medium tracking-[0.18em] sm:tracking-[0.2em] text-[#57534e] mb-2 normal-case italic font-serif">
                Hafez Mawlana Mohammed
              </span>

              {/* আপনার মূল নাম */}
              <span>ABDUL HAKIM</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1c1917] to-[#6e5538] italic">
                ARMAN.
              </span>
            </motion.h2>

            {/* Call-to-action & Social */}
            <div className="mt-6 sm:mt-8 lg:mt-10 flex flex-col sm:flex-row items-center gap-5 sm:gap-6 lg:gap-8">
              <a href="mailto:armanhd16@gmail.com">
                <motion.button
                  whileHover="hover"
                  className="group relative flex items-center gap-3 px-8 lg:px-10 py-3.5 lg:py-4 rounded-full text-[10px] lg:text-xs font-black tracking-widest uppercase overflow-hidden border border-[#1c1917] bg-[#1c1917] text-[#faf7f2] shadow-[0_12px_28px_-10px_rgba(28,25,23,0.35)] transition-all duration-500 hover:bg-[#8b6f4e] hover:border-[#8b6f4e]"
                >
                  <span className="relative z-10 flex items-center gap-2 text-[#faf7f2]">
                    Hire Me{" "}
                    <FiArrowUpRight className="group-hover:rotate-45 transition-transform duration-500 text-[#e6d5bf]" />
                  </span>

                  {/* Mobile Layer */}
                  <motion.div
                    variants={shimmerVariants}
                    initial="initial"
                    animate="animate"
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent md:hidden"
                  />

                  {/* Desktop Layer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </motion.button>
              </a>

              <div className="flex items-center gap-4 sm:gap-6 sm:border-l border-[#1c1917]/15 sm:pl-8">
                {[
                  {
                    Icon: FiGithub,
                    label: "GitHub",
                    link: "https://github.com/abdulhakimarman",
                  },
                  {
                    Icon: FiLinkedin,
                    label: "LinkedIn",
                    link: "https://www.linkedin.com/in/mohammed-abdul-hakim-arman",
                  },
                  {
                    Icon: FiFacebook,
                    label: "Facebook",
                    link: "https://www.facebook.com/a.h.arman.hussain",
                  },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.link}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, color: "#1c1917" }}
                    className="w-9 h-9 sm:w-auto sm:h-auto rounded-full sm:rounded-none bg-[#fffdf9]/80 sm:bg-transparent border border-[#1c1917]/10 sm:border-0 flex items-center justify-center text-[#292524] sm:text-[#78716c] text-lg sm:text-xl shadow-sm sm:shadow-none transition-all"
                  >
                    <social.Icon />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ডান পাশ: স্লাইডার (মোবাইলে স্ক্রল করার পর আসবে) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col items-center lg:items-end text-center lg:text-right w-full py-16 lg:py-0"
          >
            {/* Progressive Achievement Number */}
            <div className="mb-6 lg:mb-0">
              <div className="flex items-baseline justify-center lg:justify-end gap-2 text-[#1c1917]">
                <span className="text-5xl lg:text-6xl font-black tracking-tighter">
                  0{current + 1}
                </span>
                <span className="text-lg text-[#a8a29e] font-light italic">
                  / 04
                </span>
              </div>
              <div className="w-32 lg:w-40 h-[1px] bg-[#1c1917]/15 mt-2 relative overflow-hidden mx-auto lg:mx-0">
                <motion.div
                  animate={{ left: ["-100%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-[#8b6f4e]/60 to-transparent"
                />
              </div>
            </div>

            {/* Achievement Card */}
            <div className="border-y border-[#1c1917]/10 py-4 lg:py-10 w-full lg:max-w-[320px] relative flex flex-col items-center lg:items-end">
              <div className="h-20 lg:h-24 flex items-center justify-center lg:justify-end w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex flex-col items-center lg:items-end group"
                  >
                    <h3 className="text-3xl md:text-5xl font-bold text-[#1c1917] uppercase italic tracking-tighter leading-none">
                      {achievements[current].label}
                    </h3>
                    <p className="text-[9px] uppercase tracking-[0.4em] text-[#8b6f4e] mt-3 font-bold">
                      {achievements[current].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Nav */}
              <div className="flex gap-3 mt-6 lg:mt-0 lg:absolute lg:-bottom-5 lg:right-0 bg-[#faf7f2]/90 backdrop-blur-md p-1.5 rounded-full border border-[#1c1917]/10 shadow-sm">
                <button
                  onClick={prev}
                  aria-label="Previous role"
                  className="text-[#57534e] hover:text-[#1c1917] hover:bg-[#1c1917]/5 transition-colors p-2 border border-[#1c1917]/10 rounded-full cursor-pointer"
                >
                  <FiChevronLeft size={18} />
                </button>
                <button
                  onClick={next}
                  aria-label="Next role"
                  className="text-[#57534e] hover:text-[#1c1917] hover:bg-[#1c1917]/5 transition-colors p-2 border border-[#1c1917]/10 rounded-full cursor-pointer"
                >
                  <FiChevronRight size={18} />
                </button>
              </div>
            </div>

            <p className="mt-10 lg:mt-12 text-[#57534e] text-[11px] lg:text-xs italic font-light max-w-[280px] leading-relaxed mx-auto lg:mx-0">
              "কুরআনের আলোয় জীবন গড়া এবং আধুনিক প্রযুক্তির মাধ্যমে সুন্দর
              পৃথিবী গড়ার এক নিরন্তর প্রচেষ্টা।"
            </p>
          </motion.div>
        </div>
      </div>

      {/* Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none z-0 text-[#1c1917] overflow-hidden">
        <h2 className="text-[25vw] lg:text-[15vw] font-black tracking-tighter uppercase italic">
          Identity
        </h2>
      </div>
    </section>
  );
};

export default Hero;
