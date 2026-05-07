import React from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiMongodb,
  SiNodedotjs,
  SiExpress,
  SiTailwindcss,
  SiFramer,
  SiJavascript,
  SiFirebase,
} from "react-icons/si";

const SkillsGrid = () => {
  const skills = [
    {
      name: "Frontend",
      techs: [
        { n: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
        {
          n: "Tailwind CSS",
          icon: <SiTailwindcss className="text-[#06B6D4]" />,
        },
        { n: "Framer Motion", icon: <SiFramer className="text-white" /> },
        { n: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
      ],
    },
    {
      name: "Backend",
      techs: [
        { n: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
        { n: "Express.js", icon: <SiExpress className="text-white" /> },
        { n: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
        { n: "Firebase", icon: <SiFirebase className="text-[#FFCA28]" /> },
      ],
    },
  ];

  return (
    <div className="my-20">
      {/* Header */}
      <div className="text-center mb-10">
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
          className="text-[10px] font-bold text-indigo-400 uppercase block mb-3"
        >
          Stack
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4"
        >
          Technical{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
            Arsenal.
          </span>
        </motion.h2>
        <div className="w-full flex justify-center">
          <div className="w-64 h-[1.5px] bg-white/10 relative overflow-hidden">
            <motion.div
              animate={{ left: ["-100%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {skills.map((category, idx) => (
          <div key={idx} className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 ml-2">
              {category.name} Development
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {category.techs.map((tech, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group relative p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-xl hover:border-indigo-500/30 transition-all duration-500 overflow-hidden"
                >
                  <div className="relative z-10 flex items-center gap-4">
                    <div className="text-3xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform">
                      {tech.icon}
                    </div>
                    <div>
                      <h4 className="text-sm md:text-base font-bold text-white/80 group-hover:text-white transition-colors">
                        {tech.n}
                      </h4>
                      <div className="h-1 w-0 group-hover:w-full bg-indigo-500/20 transition-all duration-500 mt-1" />
                    </div>
                  </div>

                  {/* Hover Background Glow */}
                  <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-indigo-500/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsGrid;
