import { useMemo, useRef, useState } from "react";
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

const CATEGORIES_DATA = [
  { id: "Frontend", icon: Layout },
  { id: "Backend", icon: Server },
  { id: "Database & Cloud", icon: Database },
  { id: "Development Tools", icon: Wrench },
  { id: "Hosting & Deployment", icon: Globe },
  { id: "Design Tools", icon: Palette },
  { id: "Version Control", icon: GitBranch },
  { id: "Languages", icon: Terminal },
];

const ALL_SKILLS = {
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
    { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/1c1917" },
    {
      name: "TypeScript",
      icon: "https://cdn.simpleicons.org/typescript/3178C6",
    },
  ],
  Backend: [
    { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
    { name: "Express.js", icon: "https://cdn.simpleicons.org/express/1c1917" },
    { name: "Firebase", icon: "https://cdn.simpleicons.org/firebase/FFCA28" },
    {
      name: "Socket.io",
      icon: "https://cdn.simpleicons.org/socketdotio/1c1917",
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
    { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/1c1917" },
    { name: "Netlify", icon: "https://cdn.simpleicons.org/netlify/00C7B7" },
    { name: "Firebase", icon: "https://cdn.simpleicons.org/firebase/FFCA28" },
    { name: "Render", icon: "https://cdn.simpleicons.org/render/1c1917" },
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
    { name: "GitHub", icon: "https://cdn.simpleicons.org/github/1c1917" },
  ],
  Languages: [
    {
      name: "JavaScript",
      icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
    },
    { name: "C++", icon: "https://cdn.simpleicons.org/cplusplus/00599C" },
  ],
};

const SOFT_SKILLS = [
  { name: "Problem Solving", icon: "🧩" },
  { name: "Team Collaboration", icon: "🤝" },
  { name: "Critical Thinking", icon: "💡" },
  { name: "Communication", icon: "🗣️" },
  { name: "Adaptability", icon: "🔄" },
  { name: "Time Management", icon: "⏳" },
  { name: "Mentoring", icon: "🎓" },
  { name: "Leadership", icon: "👑" },
];

const SkillIcon = ({ src, name, className = "w-7 h-7" }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-hidden="true"
        className={`${className} rounded-full bg-[#1c1917]/10 text-[#1c1917] text-[10px] font-black flex items-center justify-center shrink-0`}
      >
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} icon`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} object-contain shrink-0 opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500`}
    />
  );
};

const SkillsSection = () => {
  const scrollRef = useRef(null);
  const softSkillsRef = useRef(null);
  const [activeTab, setActiveTab] = useState(null);
  const [pausedRow, setPausedRow] = useState(null);

  const uniqueMarqueeSkills = useMemo(() => {
    const seen = new Set();
    return Object.entries(ALL_SKILLS).flatMap(([category, items]) =>
      items
        .filter((item) => {
          if (seen.has(item.name)) return false;
          seen.add(item.name);
          return true;
        })
        .map((item) => ({ ...item, category })),
    );
  }, []);

  const scrollContainer = (ref, direction) => {
    if (!ref.current) return;
    const { scrollLeft, clientWidth } = ref.current;
    const offset = Math.max(240, clientWidth * 0.85);
    ref.current.scrollTo({
      left: direction === "left" ? scrollLeft - offset : scrollLeft + offset,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="skills"
      className="mt-20 relative flex flex-col items-center overflow-visible bg-transparent"
    >
      {/* হেডিং পার্ট */}
      <div className="text-center mb-10 px-4">
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
          className="text-[10px] font-bold text-[#8b6f4e] uppercase block mb-3"
        >
          My Technical Expertise
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-[#1c1917] tracking-tighter mb-4"
        >
          Skills{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1c1917] to-[#8b6f4e] italic">
            & Mastery.
          </span>
        </motion.h2>

        <p className="text-[#78716c] text-[11px] uppercase tracking-widest max-w-md mx-auto mb-2">
          The architecture of my digital solutions
        </p>
        <div className="w-full flex justify-center">
          <div className="w-64 h-[1.5px] bg-[#1c1917]/10 mt-2 relative overflow-hidden">
            <motion.div
              animate={{ left: ["-100%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-[#8b6f4e] to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Unified Category Dock */}
      <div className="relative mb-10 w-full flex justify-center px-2 sm:px-0">
        <div className="relative w-full lg:w-auto max-w-full rounded-2xl bg-[#fffdf9]/85 border border-[#1c1917]/[0.09] backdrop-blur-xl shadow-[0_10px_30px_-14px_rgba(28,25,23,0.12)] p-1.5">
          {/* Mobile Scroll Controls (integrated cleanly inside the bar edges) */}
          <button
            type="button"
            onClick={() => scrollContainer(scrollRef, "left")}
            aria-label="Scroll categories left"
            className="absolute left-1.5 top-1/2 -translate-y-1/2 z-30 h-8 w-8 flex items-center justify-center bg-[#fffdf9]/95 text-[#1c1917] rounded-xl lg:hidden border border-[#1c1917]/10 shadow-sm active:scale-90 transition-all"
          >
            <FiChevronLeft size={18} />
          </button>

          <div
            ref={scrollRef}
            role="tablist"
            aria-label="Skill categories"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar scroll-smooth lg:overflow-visible lg:flex-wrap lg:justify-center px-10 lg:px-0"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={!activeTab}
              onClick={() => setActiveTab(null)}
              className={`relative shrink-0 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.16em] transition-colors duration-300 cursor-pointer whitespace-nowrap ${
                !activeTab
                  ? "text-[#faf7f2]"
                  : "text-[#57534e] hover:text-[#1c1917] hover:bg-[#1c1917]/[0.04]"
              }`}
            >
              <span className="relative z-10">
                All Tech ({uniqueMarqueeSkills.length})
              </span>
              {!activeTab && (
                <motion.div
                  layoutId="dock-active"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 bg-[#1c1917] rounded-xl shadow-sm"
                />
              )}
            </button>

            {CATEGORIES_DATA.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative shrink-0 px-4 py-2.5 rounded-xl font-black uppercase tracking-[0.14em] transition-colors duration-300 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-[#faf7f2]"
                      : "text-[#57534e] hover:text-[#1c1917] hover:bg-[#1c1917]/[0.04]"
                  }`}
                >
                  <Icon size={13} className="relative z-10 shrink-0" />
                  <span className="relative z-10 text-[10px]">{cat.id}</span>
                  {isActive && (
                    <motion.div
                      layoutId="dock-active"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-[#1c1917] rounded-xl shadow-sm"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollContainer(scrollRef, "right")}
            aria-label="Scroll categories right"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 z-30 h-8 w-8 flex items-center justify-center bg-[#fffdf9]/95 text-[#1c1917] rounded-xl lg:hidden border border-[#1c1917]/10 shadow-sm active:scale-90 transition-all"
          >
            <FiChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Marquee / Grid */}
      <div className="mb-10 w-full relative px-2 sm:px-0">
        <AnimatePresence mode="wait">
          {!activeTab ? (
            <motion.div
              key="marquee-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, filter: "blur(12px)" }}
              transition={{ duration: 0.25 }}
              className="space-y-8 relative z-30"
            >
              {[1, 2].map((row) => {
                const items =
                  row === 1
                    ? uniqueMarqueeSkills
                    : [...uniqueMarqueeSkills].reverse();
                const isPaused = pausedRow === row;

                return (
                  <div
                    key={row}
                    onMouseEnter={() => setPausedRow(row)}
                    onMouseLeave={() => setPausedRow(null)}
                    className="relative flex overflow-hidden py-1"
                  >
                    <div className="absolute inset-y-0 left-0 w-10 md:w-20 bg-gradient-to-r from-[#faf7f2] via-[#faf7f2]/90 to-transparent z-20 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-10 md:w-20 bg-gradient-to-l from-[#faf7f2] via-[#faf7f2]/90 to-transparent z-20 pointer-events-none" />

                    <motion.div
                      animate={
                        isPaused
                          ? undefined
                          : { x: row === 1 ? ["0%", "-50%"] : ["-50%", "0%"] }
                      }
                      transition={{
                        duration: row === 1 ? 65 : 58,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="flex gap-6 items-center whitespace-nowrap will-change-transform"
                    >
                      {[...items, ...items].map((skill, i) => (
                        <button
                          key={`${row}-${skill.name}-${i}`}
                          type="button"
                          onClick={() => setActiveTab(skill.category)}
                          className="group flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#fffdf9]/85 border border-[#1c1917]/[0.08] hover:bg-[#fffdf9] hover:border-[#8b6f4e]/45 hover:-translate-y-0.5 transition-all duration-300 shadow-sm backdrop-blur-md cursor-pointer"
                        >
                          <SkillIcon src={skill.icon} name={skill.name} />
                          <span className="text-[11px] font-black text-[#57534e] group-hover:text-[#1c1917] tracking-[0.25em] uppercase transition-colors">
                            {skill.name}
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-6xl mx-auto"
            >
              <div className="flex items-center justify-between mb-5 px-1">
                <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#8b6f4e]">
                  {activeTab} · {ALL_SKILLS[activeTab]?.length || 0} Tools
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab(null)}
                  className="text-[10px] font-bold uppercase tracking-widest text-[#57534e] hover:text-[#1c1917] underline underline-offset-4 cursor-pointer"
                >
                  Show All Tech
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 w-full">
                {(ALL_SKILLS[activeTab] || []).map((skill, index) => (
                  <motion.div
                    key={`${activeTab}-${skill.name}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.04 }}
                    whileHover={{ y: -5 }}
                    className="group relative h-36 rounded-[2.25rem] bg-[#fffdf9]/85 border border-[#1c1917]/[0.08] flex flex-col items-center justify-center gap-3.5 transition-all duration-300 hover:bg-[#fffdf9] hover:border-[#8b6f4e]/45 shadow-sm"
                  >
                    <SkillIcon
                      src={skill.icon}
                      name={skill.name}
                      className="w-10 h-10"
                    />
                    <p className="text-[9px] font-black text-[#78716c] tracking-[0.2em] uppercase group-hover:text-[#1c1917]">
                      {skill.name}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interpersonal Skills */}
      <div className="mt-8 w-full">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <motion.h3
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
            viewport={{ once: true }}
            className="text-[10px] font-bold text-[#8b6f4e] uppercase tracking-[0.5em] mb-10"
          >
            Interpersonal Skills
          </motion.h3>

          <div className="relative w-full group">
            <button
              type="button"
              onClick={() => scrollContainer(softSkillsRef, "left")}
              aria-label="Scroll soft skills left"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-30 h-9 w-9 flex items-center justify-center bg-[#fffdf9]/90 backdrop-blur-md text-[#1c1917] rounded-full lg:hidden border border-[#1c1917]/10 shadow-sm active:scale-90 transition-all"
            >
              <FiChevronLeft size={20} />
            </button>

            <div
              ref={softSkillsRef}
              className="flex items-center overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory lg:overflow-visible lg:flex-wrap lg:justify-center gap-8 lg:gap-4 lg:snap-none px-10 lg:px-0"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {SOFT_SKILLS.map((skill, index) => (
                <div
                  key={skill.name}
                  className="shrink-0 w-full lg:w-auto flex justify-center snap-center"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                    whileHover={{
                      scale: 1.04,
                      backgroundColor: "rgba(255, 253, 249, 1)",
                      borderColor: "rgba(139, 111, 78, 0.45)",
                    }}
                    className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#fffdf9]/75 border border-[#1c1917]/[0.08] backdrop-blur-md transition-all duration-300 shadow-sm group cursor-default"
                  >
                    <span className="text-xl group-hover:scale-125 transition-transform duration-300">
                      {skill.icon}
                    </span>
                    <span className="text-[11px] font-bold text-[#57534e] group-hover:text-[#1c1917] tracking-widest uppercase">
                      {skill.name}
                    </span>
                  </motion.div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollContainer(softSkillsRef, "right")}
              aria-label="Scroll soft skills right"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-30 h-9 w-9 flex items-center justify-center bg-[#fffdf9]/90 backdrop-blur-md text-[#1c1917] rounded-full lg:hidden border border-[#1c1917]/10 shadow-sm active:scale-90 transition-all"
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
