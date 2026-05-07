import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import ProjectTabs from "./ProjectTabs";
import { FaArrowUp } from "react-icons/fa";
import ProjectCardLoader from "../Shared/Loader/ProjectCardLoader";

const Projects = () => {
  const [category, setCategory] = useState("development");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    // public ফোল্ডার থেকে ডাটা ফেচ করা হচ্ছে
    fetch("/projects.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch projects");
        return res.json();
      })
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // JSON-এর 'category' ফিল্ড অনুযায়ী ফিল্টার
  const filteredProjects = projects.filter((p) => p.category === category);

  // আপনার .json ফাইলে ঠিক কয়টি প্রজেক্ট আছে তা এখানে লিখে দিন
  const projectCounts = {
    development: 3, // আপনার যদি ৪টি থাকে তবে ৪ দিন
    design: 2, // ৩টি থাকলে ৩ দিন
  };

  return (
    <main className="min-h-screen relative py-20">
      {/* সিনেমারটিক ব্যাকগ্রাউন্ড শিমার */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 mt-10 md:mt-0 mb-20">
        {/* মিনিমাল হেডার */}
        <div>
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
            className="text-[10px] font-bold text-indigo-400 uppercase block mb-3"
          >
            Selected Works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4"
          >
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
              Projects.
            </span>
          </motion.h2>
          <div className="w-full">
            <div className="w-40 md:w-64 h-[1.5px] bg-white/10 relative overflow-hidden">
              <motion.div
                animate={{ left: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Tabs Component */}
        <ProjectTabs activeCategory={category} setCategory={setCategory} />
      </div>
      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          /* এখন এটি আপনার দেওয়া সংখ্যা অনুযায়ী ডাইনামিক হবে */
          Array.from({ length: projectCounts[category] || 6 }).map(
            (_, index) => (
              <div key={index} className="w-full">
                <ProjectCardLoader />
              </div>
            ),
          )
        ) : (
          <AnimatePresence mode="wait">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))
            ) : (
              <div className="text-white/20 text-sm uppercase tracking-widest col-span-full text-center py-20 italic">
                No projects found in this category.
              </div>
            )}
          </AnimatePresence>
        )}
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

export default Projects;
