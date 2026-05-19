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
          className="text-[10px] font-bold text-indigo-400 uppercase block mb-3"
        >
          Portfolio
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4"
        >
          Featured{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
            Projects.
          </span>
        </motion.h2>

        <p className="text-white/40 text-[11px] uppercase tracking-widest max-w-md mx-auto mb-2">
          Showcase of my best work in web development and design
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
                className="relative rounded-[2rem] overflow-hidden bg-white/[0.01] border border-white/5 p-2 transition-all duration-700 hover:border-indigo-500/20 shadow-2xl"
              >
                <div className="relative aspect-video rounded-[1.6rem] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    /* object-cover বদলে object-fill ব্যবহার করা হয়েছে যাতে এক পিক্সেলও না কাটে */
                    className="w-full h-full object-fill transition-transform duration-[2s] group-hover:scale-110"
                  />

                  {/* গ্লাস ওভারলে - এটি ইমেজের ওপর হালকা অন্ধকার ভাব বজায় রাখবে */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0510]/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-700" />
                </div>

                {/* ব্যাজ */}
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 text-[8px] font-black uppercase tracking-widest text-white/50 z-20">
                  {index + 1} / 0{projects.length}
                </div>
              </motion.div>
            </div>

            {/* কন্টেন্ট কন্টেইনার */}
            <div className="w-full lg:w-[42%] space-y-8 px-4 lg:px-0">
              <div className="space-y-4">
                <h3 className="text-3xl md:text-5xl font-black text-white leading-none tracking-tighter">
                  {project.title}
                </h3>
                <p className="text-[14px] md:text-[16px] text-white/40 leading-relaxed font-medium">
                  {project.desc}
                </p>
              </div>

              {/* টেক স্ট্যাক - মিনিমাল লুকে */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[9px] font-bold uppercase tracking-wider text-indigo-400/60"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* অ্যাকশন বাটন - আধুনিক রিফ্লেকশন সহ */}
              <div className="flex gap-4 pt-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn relative px-7 py-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-3 overflow-hidden transition-all duration-500 hover:scale-105 hover:border-white/20"
                >
                  <FiGithub
                    className="text-white/40 group-hover/btn:text-white transition-colors"
                    size={16}
                  />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 group-hover/btn:text-white">
                    Code
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn relative px-7 py-3 rounded-xl bg-indigo-500/5 border border-indigo-500/20 flex items-center gap-3 overflow-hidden transition-all duration-500 hover:scale-105 hover:bg-indigo-500/10"
                >
                  <ExternalLink className="text-indigo-400" size={16} />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300 group-hover/btn:text-indigo-100">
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
          className="group mt-16 mb-2 relative flex items-center gap-3 px-8 lg:px-10 py-3.5 lg:py-4 rounded-full text-[10px] lg:text-xs font-black tracking-widest uppercase overflow-hidden border border-white/20 bg-white/5 backdrop-blur-xl transition-all duration-500"
        >
          <span className="relative z-10 flex items-center gap-2 text-white">
            View All Projects
          </span>
          <FiArrowUpRight className="group-hover:rotate-45 transition-transform duration-500 text-indigo-400" />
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
      </Link>
    </section>
  );
};

export default ProjectsSection;
