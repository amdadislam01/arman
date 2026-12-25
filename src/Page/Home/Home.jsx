import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";
import Hero from "./Hero";
import SkillsSection from "./SkillsSection";
import AchievementSection from "./AchievementSection";
import ProjectsSection from "./ProjectsSection";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";

const Home = () => {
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
    <main className="relative">
      <Hero />
      <SkillsSection />
      <AchievementSection />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />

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
              backgroundColor: "rgba(28,25,23,0.92)",
              color: "#faf7f2",
            }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-24 right-7 md:bottom-26 md:right-9 z-50 w-11 h-11 rounded-full border border-[#1c1917]/15 bg-[#fffdf9]/85 backdrop-blur-xl flex items-center justify-center text-[#1c1917] transition-all shadow-[0_12px_30px_rgba(28,25,23,0.12)] cursor-pointer"
          >
            <FaArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Home;
