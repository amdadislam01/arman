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
    <section className="relative min-h-screen lg:h-screen flex items-center justify-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-600/5 blur-[120px] rounded-full animate-pulse" />

      <div className="container mx-auto px-6 relative z-10 mt-85 md:mt-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16 lg:gap-12 w-full">
          {/* বাম পাশ: মূল পরিচয় */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Interactive Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/5 bg-white/[0.03] backdrop-blur-md mb-6 lg:mb-8 cursor-default"
            >
              <FiStar className="text-indigo-400 animate-spin-slow" size={12} />
              <span className="text-[9px] lg:text-[10px] font-bold tracking-[0.4em] uppercase text-gray-500">
                Faith & Innovation
              </span>
            </motion.div>

            {/* Name - Mobile Optimization (text size reduced) */}
            <motion.h2
              whileHover={{ scale: 1.05 }}
              className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-[0.9] uppercase flex flex-col items-center md:items-start"
            >
              {/* ছোট এবং মার্জিত টাইটেল */}
              <span className="text-[10px] md:text-[12px] font-medium tracking-[0.2em] text-white/40 mb-2 normal-case italic font-serif">
                Hafez Mawlana Mohammed
              </span>

              {/* আপনার মূল নাম */}
              <span>ABDUL HAKIM</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
                ARMAN.
              </span>
            </motion.h2>

            {/* Call-to-action & Social */}
            <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row items-center gap-6 lg:gap-8">
              <a href="mailto:armanhd16@gmail.com">
                <motion.button
                  whileHover="hover" // ডেস্কটপে হোভার করলে 'hover' ভ্যারিয়েন্ট চলবে
                  className="group relative flex items-center gap-3 px-8 lg:px-10 py-3.5 lg:py-4 rounded-full text-[10px] lg:text-xs font-black tracking-widest uppercase overflow-hidden border border-white/20 bg-white/5 backdrop-blur-xl transition-all duration-500"
                >
                  <span className="relative z-10 flex items-center gap-2 text-white">
                    Hire Me{" "}
                    <FiArrowUpRight className="group-hover:rotate-45 transition-transform duration-500 text-indigo-400" />
                  </span>

                  {/* Mobile Layer: শুধু sm এ দেখা যাবে এবং সারাক্ষণ চলবে */}
                  <motion.div
                    variants={shimmerVariants}
                    initial="initial"
                    animate="animate"
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent md:hidden"
                  />

                  {/* Desktop Layer: শুধু md এ দেখা যাবে এবং শুধু হোভারে চলবে */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </motion.button>
              </a>
              {/* md:hidden যোগ করায় এটি মিডিয়াম স্ক্রিন থেকে অদৃশ্য হয়ে যাবে */}
              <div className="w-32 lg:w-40 h-[1px] bg-white/10 mt-2 relative overflow-hidden mx-auto lg:mx-0 md:hidden">
                <motion.div
                  animate={{ left: ["-100%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent"
                />
              </div>
              <div className="flex gap-6 sm:border-l border-white/10 pt-6 sm:pt-0 sm:pl-8">
                {[
                  {
                    Icon: FiGithub,
                    link: "https://github.com/a-h-arman-hussain",
                  },
                  {
                    Icon: FiLinkedin,
                    link: "https://www.linkedin.com/in/mohammed-abdul-hakim-arman",
                  },
                  {
                    Icon: FiFacebook,
                    link: "https://www.facebook.com/a.h.arman.hussain",
                  },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, color: "#fff" }}
                    className="text-gray-500 text-xl transition-all"
                  >
                    <social.Icon />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ডান পাশ: স্লাইডার */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center lg:items-end text-center lg:text-right w-full"
          >
            {/* Progressive Achievement Number */}
            <div className="mb-6 lg:mb-0">
              <div className="flex items-baseline justify-center lg:justify-end gap-2 text-white">
                <span className="text-5xl lg:text-6xl font-black tracking-tighter">
                  0{current + 1}
                </span>
                <span className="text-lg text-gray-600 font-light italic">
                  / 04
                </span>
              </div>
              <div className="w-32 lg:w-40 h-[1px] bg-white/10 mt-2 relative overflow-hidden mx-auto lg:mx-0">
                <motion.div
                  animate={{ left: ["-100%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent"
                />
              </div>
            </div>

            {/* Achievement Card */}
            <div className="border-y border-white/5 py-4 lg:py-10 w-full lg:max-w-[320px] relative flex flex-col items-center lg:items-end">
              <div className="h-20 lg:h-24 flex items-center justify-center lg:justify-end w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex flex-col items-center lg:items-end group"
                  >
                    <h3 className="text-3xl md:text-5xl font-bold text-white uppercase italic tracking-tighter leading-none">
                      {achievements[current].label}
                    </h3>
                    <p className="text-[9px] uppercase tracking-[0.4em] text-gray-500 mt-3 font-bold">
                      {achievements[current].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Nav */}
              <div className="flex gap-6 mt-6 lg:mt-0 lg:absolute lg:-bottom-5 lg:right-0 bg-[#06070a]/40 backdrop-blur-md p-2 rounded-full border border-white/5">
                <button
                  onClick={prev}
                  className="text-gray-500 hover:text-white transition-colors p-2 border border-white/10 rounded-full cursor-pointer"
                >
                  <FiChevronLeft size={20} />
                </button>
                <button
                  onClick={next}
                  className="text-gray-500 hover:text-white transition-colors p-2 border border-white/10 rounded-full cursor-pointer"
                >
                  <FiChevronRight size={20} />
                </button>
              </div>
            </div>

            <p className="mt-10 lg:mt-12 text-gray-500 text-[11px] lg:text-xs italic font-light max-w-[280px] leading-relaxed mx-auto lg:mx-0">
              "কুরআনের আলোয় জীবন গড়া এবং আধুনিক প্রযুক্তির মাধ্যমে সুন্দর
              পৃথিবী গড়ার এক নিরন্তর প্রচেষ্টা।"
            </p>
          </motion.div>
        </div>
      </div>

      {/* Background Watermark - Adjusted for Mobile */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.01] select-none z-0">
        <h2 className="text-[25vw] lg:text-[15vw] font-black tracking-tighter uppercase italic">
          Identity
        </h2>
      </div>
    </section>
  );
};

export default Hero;
