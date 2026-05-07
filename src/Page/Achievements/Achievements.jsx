import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

const Achievements = () => {
  const [isVisible, setIsVisible] = useState(false);

  // স্ক্রল পজিশন চেক করার জন্য ফাংশন
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <main className="min-h-screen relative">
      {/* ১. শিমার এবং লাইট ইফেক্ট (সাদা ভাব দূর করে ইন্ডিগো গ্লো দিবে) */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      <div className="flex items-center justify-center min-h-screen text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-[18px] font-black text-white tracking-tighter"
        >
          এই পেইজের কাজ চলমান আছে।{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
            দয়া করে পরে আবার চেক করুন। ধন্যবাদ !{" "}
          </span>
          😊
        </motion.h2>
      </div>
      {/* Floating Scroll to Top Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            whileHover={{
              scale: 1.1,
              backgroundColor: "rgba(255,255,255,0.1)",
              borderColor: "rgba(255,255,255,0.2)",
            }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-10 right-10 z-50 w-12 h-12 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl flex items-center justify-center text-white/40 transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)] cursor-pointer"
          >
            <FaArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Achievements;
