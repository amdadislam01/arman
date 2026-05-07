import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  GitBranch,
  Globe,
  Layout,
  Palette,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const SkillsSection = () => {
  const scrollRef = useRef(null);
  const softSkillsRef = useRef(null); // ফিক্স ১: softSkillsRef ডিফাইন করা হয়েছে

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      // ফিক্স ২: একবারে একটি ক্যাটাগরি সরাতে ২০০ এর বদলে clientWidth ব্যবহার করা হয়েছে
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  const scrollSoftSkills = (direction) => {
    if (softSkillsRef.current) {
      const { scrollLeft, clientWidth } = softSkillsRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;
      softSkillsRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  const categoriesData = [
    { id: "Frontend", icon: <Layout size={12} /> },
    { id: "Backend", icon: <Server size={12} /> },
    { id: "Database & Cloud", icon: <Database size={12} /> },
    { id: "Development Tools", icon: <Wrench size={12} /> },
    { id: "Hosting & Deployment", icon: <Globe size={12} /> },
    { id: "Design Tools", icon: <Palette size={12} /> },
    { id: "Version Control", icon: <GitBranch size={12} /> },
    { id: "Languages", icon: <Terminal size={12} /> },
  ];

  const allSkills = {
    Frontend: [
      { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26" },
      {
        name: "Tailwind",
        icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
      },
      { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/white" },
      {
        name: "TypeScript",
        icon: "https://cdn.simpleicons.org/typescript/3178C6",
      },
    ],
    Backend: [
      { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
      { name: "Express.js", icon: "https://cdn.simpleicons.org/express/white" },
      { name: "Firebase", icon: "https://cdn.simpleicons.org/firebase/FFCA28" },
      {
        name: "Socket.io",
        icon: "https://cdn.simpleicons.org/socketdotio/white",
      },
    ],
    "Database & Cloud": [
      { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" },
      {
        name: "PostgreSQL",
        icon: "https://cdn.simpleicons.org/postgresql/4169E1",
      },
      { name: "Appwrite", icon: "https://cdn.simpleicons.org/appwrite/F02E65" },
      {
        name: "Cloudinary",
        icon: "https://cdn.simpleicons.org/cloudinary/3448C5",
      },
    ],
    "Development Tools": [
      { name: "VS Code", icon: "https://skillicons.dev/icons?i=vscode" },
      { name: "Postman", icon: "https://cdn.simpleicons.org/postman/FF6C37" },
      { name: "NPM", icon: "https://cdn.simpleicons.org/npm/CB3837" },
      { name: "Vite", icon: "https://cdn.simpleicons.org/vite/646CFF" },
    ],
    "Hosting & Deployment": [
      { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/white" },
      { name: "Netlify", icon: "https://cdn.simpleicons.org/netlify/00C7B7" },
      { name: "Firebase", icon: "https://cdn.simpleicons.org/firebase/FFCA28" },
      { name: "Render", icon: "https://cdn.simpleicons.org/render/white" },
    ],
    "Design Tools": [
      { name: "Figma", icon: "https://skillicons.dev/icons?i=figma" },
      { name: "Photoshop", icon: "https://skillicons.dev/icons?i=ps" },
      { name: "Illustrator", icon: "https://skillicons.dev/icons?i=ai" },
      {
        name: "Canva",
        icon: "https://cdn.worldvectorlogo.com/logos/canva-1.svg",
      },
    ],
    "Version Control": [
      { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
      { name: "GitHub", icon: "https://cdn.simpleicons.org/github/white" },
    ],
    Languages: [
      {
        name: "JavaScript",
        icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
      },
      { name: "C++", icon: "https://cdn.simpleicons.org/cplusplus/00599C" },
    ],
  };

  const softSkills = [
    { name: "Problem Solving", icon: "🧩" },
    { name: "Team Collaboration", icon: "🤝" },
    { name: "Critical Thinking", icon: "💡" },
    { name: "Communication", icon: "🗣️" },
    { name: "Adaptability", icon: "🔄" },
    { name: "Time Management", icon: "⏳" },
    { name: "Mentoring", icon: "🎓" },
    { name: "Leadership", icon: "👑" },
  ];

  const allIconsArray = Object.values(allSkills).flat();
  const [activeTab, setActiveTab] = useState(null);

  return (
    <section className="mt-20 relative flex flex-col items-center overflow-visible bg-transparent">
      <div className="mb-10 text-center relative z-30">
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
          className="text-[10px] font-bold text-indigo-400 uppercase block mb-3"
        >
          My Technical Expertise
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4"
        >
          Skills{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
            & Mastery.
          </span>
        </motion.h2>

        <p className="text-white/40 text-[11px] uppercase tracking-widest max-w-md mx-auto mb-2">
          The architecture of my digital solutions
        </p>

        <div className="w-full flex justify-center">
          <div className="w-64 h-[1.5px] bg-white/10 mt-2 relative overflow-hidden">
            <motion.div
              animate={{ left: ["-100%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
            />
          </div>
        </div>
      </div>

      <div className="relative mb-10 w-full group overflow-hidden">
        <button
          onClick={() => scroll("left")}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 h-10 w-10 flex items-center justify-center bg-black/40 backdrop-blur-md text-white rounded-full lg:hidden border border-white/10 active:scale-90 transition-all"
        >
          <FiChevronLeft size={24} />
        </button>

        <div
          ref={scrollRef}
          className="flex items-center overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory lg:overflow-visible lg:flex-wrap lg:justify-center lg:gap-3 lg:snap-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="shrink-0 w-full lg:w-auto flex justify-center snap-center">
            <button
              onClick={() => setActiveTab(null)}
              className={`relative px-10 py-4 rounded-2xl text-[12px] font-black uppercase tracking-widest transition-all duration-500 ${!activeTab ? "text-white" : "text-white/30"}`}
            >
              All Tech
              {!activeTab && (
                <motion.div
                  layoutId="dock-active"
                  className="absolute inset-0 bg-indigo-500/20 border border-indigo-500/30 rounded-2xl -z-10"
                />
              )}
            </button>
          </div>

          {categoriesData.map((cat) => (
            <div
              key={cat.id}
              className="shrink-0 w-full lg:w-auto flex justify-center snap-center"
            >
              <button
                onClick={() => setActiveTab(cat.id)}
                className={`relative px-10 py-4 rounded-2xl text-[12px] font-black uppercase tracking-widest transition-all duration-500 flex items-center gap-3 ${activeTab === cat.id ? "text-white" : "text-white/30"}`}
              >
                <span className="text-2xl">{cat.icon}</span>
                <span className="text-[10px]">{cat.id}</span>
                {activeTab === cat.id && (
                  <motion.div
                    layoutId="dock-active"
                    className="absolute inset-0 bg-white/10 border border-white/20 rounded-2xl -z-10"
                  />
                )}
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 h-10 w-10 flex items-center justify-center bg-black/40 backdrop-blur-md text-white rounded-full lg:hidden border border-white/10 active:scale-90 transition-all"
        >
          <FiChevronRight size={24} />
        </button>
      </div>

      <div className="mb-10 w-full relative">
        <AnimatePresence mode="wait">
          {!activeTab ? (
            <motion.div
              key="marquee-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, filter: "blur(20px)" }}
              className="space-y-10 relative z-30"
            >
              {[1, 2].map((row) => (
                <div key={row} className="relative flex overflow-hidden">
                  <div className="absolute inset-y-0 left-0 w-10 md:w-20 bg-gradient-to-r from-black via-black/90 to-transparent z-20 pointer-events-none" />
                  <div className="absolute inset-y-0 right-0 w-10 md:w-20 bg-gradient-to-l from-black via-black/90 to-transparent z-20 pointer-events-none" />

                  <motion.div
                    animate={{ x: row === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }}
                    transition={{
                      duration: row === 1 ? 90 : 80,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="flex gap-8 items-center whitespace-nowrap"
                  >
                    {[...allIconsArray, ...allIconsArray, ...allIconsArray].map(
                      (skill, i) => (
                        <div key={i} className="group relative">
                          <div className="flex items-center gap-2 px-6 py-2 rounded-full bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-indigo-500/30 transition-all duration-700 shadow-xl backdrop-blur-md">
                            <img
                              src={skill.icon}
                              className="w-7 h-7 object-contain opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                              alt={skill.name}
                            />
                            <span className="text-[11px] font-black text-white/20 group-hover:text-white tracking-[0.3em] uppercase transition-colors">
                              {skill.name}
                            </span>
                          </div>
                        </div>
                      ),
                    )}
                  </motion.div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 w-full"
            >
              {allSkills[activeTab].map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.04 }}
                  whileHover={{ y: -5 }}
                  className="group relative h-36 rounded-[2.5rem] bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center gap-4 transition-all duration-500 hover:bg-white/[0.06] hover:border-white/20"
                >
                  <img
                    src={skill.icon}
                    className="w-10 h-10 opacity-50 group-hover:opacity-100 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all"
                    alt={`${skill.name} icon`}
                  />
                  <p className="text-[8px] font-black text-white/10 tracking-[0.2em] uppercase group-hover:text-white/60">
                    {skill.name}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 w-full">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex flex-col items-center"
        >
          <motion.h3
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
            className="text-[10px] font-bold text-indigo-400/60 uppercase tracking-[0.5em] mb-10"
          >
            Interpersonal Skills
          </motion.h3>

          <div className="relative w-full group">
            <button
              onClick={() => scrollSoftSkills("left")}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-30 h-9 w-9 flex items-center justify-center bg-black/40 backdrop-blur-md text-white rounded-full lg:hidden border border-white/10 active:scale-90 transition-all"
            >
              <FiChevronLeft size={20} />
            </button>

            <div
              ref={softSkillsRef}
              className="flex items-center overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory lg:overflow-visible lg:flex-wrap lg:justify-center lg:gap-4 lg:snap-none"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {softSkills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="shrink-0 w-full lg:w-auto flex justify-center snap-center"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(255, 255, 255, 0.08)",
                      borderColor: "rgba(99, 102, 241, 0.4)",
                    }}
                    className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md transition-all duration-500 group cursor-default"
                  >
                    <span className="text-xl group-hover:scale-125 transition-transform duration-500">
                      {skill.icon}
                    </span>
                    <span className="text-[11px] font-bold text-white/30 group-hover:text-white/80 tracking-widest uppercase">
                      {skill.name}
                    </span>
                  </motion.div>
                </div>
              ))}
            </div>

            <button
              onClick={() => scrollSoftSkills("right")}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-30 h-9 w-9 flex items-center justify-center bg-black/40 backdrop-blur-md text-white rounded-full lg:hidden border border-white/10 active:scale-90 transition-all"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
