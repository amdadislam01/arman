import React, { useEffect, useState } from "react";
import AboutHero from "./AboutHero";
import PersonalDetails from "./PersonalDetails";
import EducationTimeline from "./EducationTimeline";
import SkillsGrid from "./SkillsGrid";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

const About = () => {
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
      {/* সিনেমারটিক ব্যাকগ্রাউন্ড শিমার */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      {/* ১. ইন্ট্রোডাকশন সেকশন */}
      <AboutHero />

      {/* ২. পার্সোনাল ইনফো (পিতা-মাতা, পরিবার, ইন্টারেস্ট) */}
      <PersonalDetails />

      {/* ৩. এডুকেশন টাইমলাইন */}
      <EducationTimeline />

      {/* ৪. টেকনিক্যাল স্কিলস (বড় করে) */}
      <SkillsGrid />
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

export default About;
