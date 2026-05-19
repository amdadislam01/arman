import { motion } from "framer-motion";
import { ExternalLink, Award, Calendar } from "lucide-react";
import certificate_L1 from "../../assets/certificate_L1.png";
import black_belt from "../../assets/black_belt.png";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router";

const AchievementSection = () => {
  const certifications = [
    {
      title: "Complete Web Development",
      provider: "Programming Hero",
      year: "2025",
      img: certificate_L1,
      link: "https://drive.google.com/file/d/1vv9k3OfLh6LvJH9UI1n-h-YdyGe1nxgR/view?usp=sharing",
    },
    {
      title: "Black Belt From Programming Hero",
      provider: "Programming Hero",
      year: "2026",
      img: black_belt,
      link: "https://drive.google.com/file/d/1Fxe2OqvVmkWJ3V1hFL0DQ34jDFubnyJj/view?usp=drive_link",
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
    <section className="mt-20 relative bg-transparent flex flex-col items-center overflow-hidden">
      {/* হেডিং পার্ট */}
      <div className="text-center mb-10 px-4">
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
          className="text-[10px] font-bold text-indigo-400 uppercase block mb-3"
        >
          Achievements
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4"
        >
          Latest{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
            Certifications.
          </span>
        </motion.h2>

        <p className="text-white/40 text-[11px] uppercase tracking-widest max-w-md mx-auto mb-2">
          Continuous learning and professional development in modern web
          technologies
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

      {/* সার্টিফিকেট কার্ড গ্রিড */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="group relative w-full bg-[#0a0510]/80 backdrop-blur-2xl rounded-[2rem] overflow-hidden border border-white/[0.08] transition-all duration-500 hover:border-white/20"
          >
            {/* ১. ইমেজ সেকশন */}
            <div className="relative aspect-[16/11] overflow-hidden">
              <img
                src={cert.img}
                alt={cert.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0510] via-transparent to-transparent opacity-100" />
            </div>

            {/* ২. কার্ড বডি */}
            <div className="p-6 relative">
              <div className="flex items-center gap-2 mb-4">
                <Award size={16} className="text-indigo-400 opacity-80" />
                <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">
                  {cert.provider}
                </span>
              </div>

              <h3 className="text-[17px] font-bold text-white/90 mb-4 truncate tracking-tight group-hover:text-indigo-400 transition-colors">
                {cert.title}
              </h3>

              {/* ৩. ফুটার */}
              <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
                <div className="flex items-center gap-2 text-white/20">
                  <Calendar size={13} />
                  <span className="text-[10px] font-bold tracking-widest">
                    {cert.year}
                  </span>
                </div>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-white/20 hover:text-indigo-400 transition-all group/verify"
                >
                  Verify
                  <ExternalLink
                    size={12}
                    className="group-hover/verify:translate-x-0.5 group-hover/verify:-translate-y-0.5 transition-transform"
                  />
                </a>
              </div>
            </div>

            {/* ৪. নতুন হোভার এনিমেশন (Glossy Sweep Effect) */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/[0.05] to-transparent pointer-events-none" />

            {/* ৫. গ্লসি লাইট রিফ্লেকশন (Static) */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] via-transparent to-transparent pointer-events-none" />
          </motion.div>
        ))}
      </div>

      {/* নিচের বাটন */}
      <Link to="/achievements">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group mt-16 mb-2 relative flex items-center gap-3 px-8 lg:px-10 py-3.5 lg:py-4 rounded-full text-[10px] lg:text-xs font-black tracking-widest uppercase overflow-hidden border border-white/20 bg-white/5 backdrop-blur-xl transition-all duration-500"
        >
          <span className="relative z-10 flex items-center gap-2 text-white">
            View All Achievements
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

export default AchievementSection;
