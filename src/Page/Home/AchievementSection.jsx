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
          className="text-[10px] font-bold text-[#8b6f4e] uppercase block mb-3"
        >
          Achievements
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-[#1c1917] tracking-tighter mb-4"
        >
          Latest{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1c1917] to-[#8b6f4e] italic">
            Certifications.
          </span>
        </motion.h2>

        <p className="text-[#78716c] text-[11px] uppercase tracking-widest max-w-md mx-auto mb-2">
          Continuous learning and professional development in modern web
          technologies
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

      {/* সার্টিফিকেট কার্ড গ্রিড */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="group relative w-full bg-[#fffdf9]/85 backdrop-blur-2xl rounded-[2rem] overflow-hidden border border-[#1c1917]/[0.08] shadow-[0_12px_32px_-16px_rgba(28,25,23,0.12)] transition-all duration-500 hover:border-[#8b6f4e]/40"
          >
            {/* ১. ইমেজ সেকশন */}
            <div className="relative aspect-[16/11] overflow-hidden bg-[#f5efe6]">
              <img
                src={cert.img}
                alt={cert.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#fffdf9]/60 via-transparent to-transparent opacity-100" />
            </div>

            {/* ২. কার্ড বডি */}
            <div className="p-6 relative">
              <div className="flex items-center gap-2 mb-4">
                <Award size={16} className="text-[#8b6f4e]" />
                <span className="text-[10px] font-black text-[#8b6f4e] uppercase tracking-[0.3em]">
                  {cert.provider}
                </span>
              </div>

              <h3 className="text-[17px] font-bold text-[#1c1917] mb-4 truncate tracking-tight group-hover:text-[#8b6f4e] transition-colors">
                {cert.title}
              </h3>

              {/* ৩. ফুটার */}
              <div className="flex items-center justify-between pt-4 border-t border-[#1c1917]/[0.07]">
                <div className="flex items-center gap-2 text-[#78716c]">
                  <Calendar size={13} />
                  <span className="text-[10px] font-bold tracking-widest">
                    {cert.year}
                  </span>
                </div>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#57534e] hover:text-[#1c1917] transition-all group/verify"
                >
                  Verify
                  <ExternalLink
                    size={12}
                    className="group-hover/verify:translate-x-0.5 group-hover/verify:-translate-y-0.5 transition-transform"
                  />
                </a>
              </div>
            </div>

            {/* ৪. নতুন হোভার এনিমেশন */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-[#8b6f4e]/[0.06] to-transparent pointer-events-none" />
          </motion.div>
        ))}
      </div>

      {/* নিচের বাটন */}
      <Link to="/achievements">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group mt-16 mb-2 relative flex items-center gap-3 px-8 lg:px-10 py-3.5 lg:py-4 rounded-full text-[10px] lg:text-xs font-black tracking-widest uppercase overflow-hidden border border-[#1c1917]/15 bg-[#fffdf9]/85 backdrop-blur-xl shadow-sm transition-all duration-500 hover:bg-[#1c1917] hover:text-[#faf7f2]"
        >
          <span className="relative z-10 flex items-center gap-2 text-[#1c1917] group-hover:text-[#faf7f2] transition-colors">
            View All Achievements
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

export default AchievementSection;
