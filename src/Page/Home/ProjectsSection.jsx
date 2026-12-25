import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import scholarStream from "../../assets/SchollarStream.png";
import eduLearn from "../../assets/EduLearn.png";
import { Link } from "react-router";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Scholar Stream",
      desc: "A real-time healthcare platform connecting blood donors with recipients through intelligent matching and verified donor networks.",
      tech: ["React.js", "Tailwind", "Node.js", "Express", "MongoDB", "Stripe"],
      image: scholarStream,
      github: "https://github.com/abdulhakimarman/ScholarStream-client",
      demo: "https://scholar-stream-1.netlify.app/",
    },
    {
      title: "Edu Learn Platform",
      image: eduLearn,
      desc: "A clean, responsive online learning platform built with React — course browsing, details, authentication, and admin features.",
      tech: ["React", "Firebase", "Node.js", "Context API"],
      github: "https://github.com/abdulhakimarman/edu-learn-client",
      demo: "https://edu-learn-1.netlify.app",
    },
  ];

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
    <section className="mt-32 relative flex flex-col items-center">
      {/* ১. হেডার - প্রিমিয়াম টাইপোগ্রাফি */}
      <div className="text-center mb-10">
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
          className="text-[10px] font-bold text-[#8b6f4e] uppercase block mb-3"
        >
          Portfolio
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-[#1c1917] tracking-tighter mb-4"
        >
          Featured{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1c1917] to-[#8b6f4e] italic">
            Projects.
          </span>
        </motion.h2>

        <p className="text-[#78716c] text-[11px] uppercase tracking-widest max-w-md mx-auto mb-2">
          Showcase of my best work in web development and design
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

      {/* ২. প্রোজেক্ট লিস্ট - ক্লিন স্ট্রাকচার */}
      <div className="w-full space-y-32 lg:space-y-48">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className={`flex flex-col ${
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            } items-center gap-12 lg:gap-24`}
          >
            {/* ইমেজ কন্টেইনার */}
            <div className="w-full lg:w-[58%] group">
              <motion.div
                whileHover={{ y: -10 }}
                className="relative rounded-[2rem] overflow-hidden bg-[#fffdf9] border border-[#1c1917]/[0.08] p-2 transition-all duration-700 hover:border-[#8b6f4e]/40 shadow-[0_24px_60px_-24px_rgba(28,25,23,0.18)]"
              >
                <div className="relative aspect-video rounded-[1.6rem] overflow-hidden bg-[#f5efe6]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-fill transition-transform duration-[2s] group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c1917]/20 via-transparent to-transparent opacity-40 group-hover:opacity-15 transition-opacity duration-700" />
                </div>

                {/* ব্যাজ */}
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-[#fffdf9]/90 backdrop-blur-xl border border-[#1c1917]/10 text-[8px] font-black uppercase tracking-widest text-[#1c1917] z-20 shadow-sm">
                  {index + 1} / 0{projects.length}
                </div>
              </motion.div>
            </div>

            {/* কন্টেন্ট কন্টেইনার */}
            <div className="w-full lg:w-[42%] space-y-8 px-4 lg:px-0">
              <div className="space-y-4">
                <h3 className="text-3xl md:text-5xl font-black text-[#1c1917] leading-none tracking-tighter">
                  {project.title}
                </h3>
                <p className="text-[14px] md:text-[16px] text-[#57534e] leading-relaxed font-medium">
                  {project.desc}
                </p>
              </div>

              {/* টেক স্ট্যাক - মিনিমাল লুকে */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg bg-[#fffdf9] border border-[#1c1917]/[0.08] text-[9px] font-bold uppercase tracking-wider text-[#57534e] shadow-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* অ্যাকশন বাটন */}
              <div className="flex gap-4 pt-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn relative px-7 py-3 rounded-xl bg-[#fffdf9] border border-[#1c1917]/15 flex items-center gap-3 overflow-hidden transition-all duration-500 hover:scale-105 hover:border-[#1c1917] shadow-sm"
                >
                  <FiGithub
                    className="text-[#57534e] group-hover/btn:text-[#1c1917] transition-colors"
                    size={16}
                  />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#57534e] group-hover/btn:text-[#1c1917]">
                    Code
                  </span>
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn relative px-7 py-3 rounded-xl bg-[#1c1917] border border-[#1c1917] flex items-center gap-3 overflow-hidden transition-all duration-500 hover:scale-105 hover:bg-[#8b6f4e] hover:border-[#8b6f4e] shadow-sm"
                >
                  <ExternalLink className="text-[#e6d5bf]" size={16} />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#faf7f2]">
                    Live
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ৩. ভিউ অল বাটন - স্টাইলিশ ফিনিশিং */}
      <Link to="/projects">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group mt-16 mb-2 relative flex items-center gap-3 px-8 lg:px-10 py-3.5 lg:py-4 rounded-full text-[10px] lg:text-xs font-black tracking-widest uppercase overflow-hidden border border-[#1c1917]/15 bg-[#fffdf9]/85 backdrop-blur-xl shadow-sm transition-all duration-500 hover:bg-[#1c1917]"
        >
          <span className="relative z-10 flex items-center gap-2 text-[#1c1917] group-hover:text-[#faf7f2] transition-colors">
            View All Projects
          </span>
          <FiArrowUpRight className="group-hover:rotate-45 transition-transform duration-500 text-[#8b6f4e] group-hover:text-[#e6d5bf]" />
          <motion.div
            variants={shimmerVariants}
            initial="initial"
            animate="animate"
            className="absolute inset-0 bg-gradient-to-r from-transparent via-[#8b6f4e]/10 to-transparent md:hidden"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </motion.button>
      </Link>
    </section>
  );
};

export default ProjectsSection;
