import { motion } from "framer-motion";
import { useState } from "react";
import { Plus, X, GraduationCap, Code2 } from "lucide-react";
import { Link } from "react-router";

const AboutSection = () => {
  const [activeTab, setActiveTab] = useState("education");

  const educationData = [
    {
      title: "Masters in Dawraye Hadith",
      institution:
        "Al-Jamiatul Ahliya Darul Ulum Mueenul Islam Hathhazari, Chittagong",
      period: "2023 - 2026",
      desc: "Deep research in Islamic theology and analytical thinking.",
    },
    {
      title: "Hifz-ul-Quran",
      institution: "Markazul Ulum Halishahar, Chittagong",
      period: "2012 - 2015",
      desc: "Achieved the title of Hafez with discipline.",
    },
  ];

  const professionalData = [
    {
      title: "Full Stack Development",
      platform: "Programming Hero",
      desc: "Mastering MERN stack for scalable web solutions.",
    },
    {
      title: "Problem Solving",
      platform: "LeetCode & HackerRank",
      desc: "Refining logical precision and execution.",
    },
  ];

  return (
    <section className="mt-20 relative flex justify-center">
      {/* ১. মেইন কার্ড - Warm Cream Glass */}
      <div className="w-full bg-[#fffdf9]/85 backdrop-blur-xl border border-[#1c1917]/[0.08] rounded-[2rem] p-8 md:p-12 overflow-hidden shadow-[0_24px_60px_-24px_rgba(28,25,23,0.12)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* ২. বাম পাশ - ইন্ট্রো ও বাটন */}
          <div className="md:col-span-6 space-y-6">
            <div className="space-y-2">
              <motion.span
                initial={{ opacity: 0, letterSpacing: "0.1em" }}
                whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
                className="text-[10px] font-bold text-[#8b6f4e] uppercase block mb-3"
              >
                Personal Info
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-5xl font-black text-[#1c1917] tracking-tighter mb-4"
              >
                Explore{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1c1917] to-[#8b6f4e] italic">
                  Me.
                </span>
              </motion.h2>
            </div>

            <p className="text-[#57534e] text-[11px] uppercase tracking-widest mb-2 leading-relaxed max-w-[400px]">
              Driven by code and creativity. I architect high-performance
              digital solutions with focus on precision.
            </p>

            <div className="w-full">
              <div className="w-64 h-[1.5px] bg-[#1c1917]/10 mt-2 relative overflow-hidden">
                <motion.div
                  animate={{ left: ["-100%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-[#8b6f4e] to-transparent"
                />
              </div>
            </div>

            {/* ম্যাগনেটিক ওভারল্যাপিং বাটন */}
            <div className="relative h-32 w-full flex items-center mt-12">
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                whileHover={{
                  scale: 1.1,
                  zIndex: 50,
                  transition: { type: "spring", stiffness: 300 },
                }}
                className="relative z-10"
              >
                <Link
                  to="/projects"
                  className="w-28 h-28 rounded-full bg-[#f5efe6] backdrop-blur-xl border border-[#1c1917]/15 flex items-center justify-center text-center p-4 shadow-md relative z-20 overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-[#8b6f4e]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 border border-dashed border-[#8b6f4e]/40 rounded-full scale-90"
                  />

                  <span className="text-[#1c1917] text-[10px] font-black uppercase leading-tight tracking-tighter relative z-10">
                    View My <br /> Work
                  </span>
                </Link>
              </motion.div>

              <motion.div
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                whileHover={{
                  scale: 1.1,
                  zIndex: 50,
                  transition: { type: "spring", stiffness: 300 },
                }}
                className="absolute left-20"
              >
                <Link
                  to="/contact"
                  className="w-28 h-28 rounded-full bg-[#1c1917] backdrop-blur-2xl border border-[#1c1917] flex items-center justify-center text-center p-4 transition-all duration-500 hover:bg-[#8b6f4e] hover:border-[#8b6f4e] shadow-[0_12px_30px_rgba(28,25,23,0.2)] relative overflow-hidden group"
                >
                  <motion.div
                    initial={{ left: "-100%" }}
                    whileHover={{ left: "100%" }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12"
                  />

                  <span className="text-[#faf7f2] text-[10px] font-black uppercase leading-tight tracking-tighter relative z-10">
                    Contact <br /> Me
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* ৩. ডান পাশ - ক্লীন লিস্ট */}
          <div className="md:col-span-6 space-y-3">
            {[
              {
                id: "education",
                label: "Academic Journey",
                icon: GraduationCap,
                data: educationData,
              },
              {
                id: "professional",
                label: "Technical Expertise",
                icon: Code2,
                data: professionalData,
              },
            ].map((tab) => (
              <div
                key={tab.id}
                className={`group rounded-2xl border transition-all duration-500 overflow-hidden ${
                  activeTab === tab.id
                    ? "bg-[#f5efe6]/70 backdrop-blur-2xl border-[#8b6f4e]/30 shadow-sm"
                    : "bg-transparent border-[#1c1917]/[0.08] hover:border-[#1c1917]/20 hover:bg-[#f5efe6]/40"
                }`}
              >
                <button
                  onClick={() =>
                    setActiveTab(activeTab === tab.id ? "" : tab.id)
                  }
                  className="w-full flex items-center justify-between p-6 md:p-7"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-2 rounded-xl transition-colors ${activeTab === tab.id ? "bg-[#8b6f4e]/15" : "bg-[#1c1917]/[0.04]"}`}
                    >
                      <tab.icon
                        size={18}
                        className={`transition-colors duration-500 ${activeTab === tab.id ? "text-[#8b6f4e]" : "text-[#78716c]"}`}
                      />
                    </div>
                    <span
                      className={`text-[14px] md:text-[15px] font-black tracking-tighter uppercase transition-colors ${activeTab === tab.id ? "text-[#1c1917]" : "text-[#57534e]"}`}
                    >
                      {tab.label}
                    </span>
                  </div>

                  <motion.div
                    animate={{ rotate: activeTab === tab.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-7 h-7 rounded-full bg-[#1c1917]/[0.04] flex items-center justify-center border border-[#1c1917]/10"
                  >
                    {activeTab === tab.id ? (
                      <X size={14} className="text-[#57534e]" />
                    ) : (
                      <Plus size={14} className="text-[#57534e]" />
                    )}
                  </motion.div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: activeTab === tab.id ? "auto" : 0,
                    opacity: activeTab === tab.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="px-6 md:px-7 pb-8 space-y-8 overflow-hidden"
                >
                  {tab.data.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 15 }}
                      animate={
                        activeTab === tab.id
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 15 }
                      }
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="relative pl-6 border-l border-[#1c1917]/10 hover:border-[#8b6f4e]/50 transition-colors group/item"
                    >
                      <div
                        className={`absolute -left-[3.5px] top-1.5 w-1.5 h-1.5 rounded-full transition-all duration-500 ${activeTab === tab.id ? "bg-[#8b6f4e]" : "bg-[#1c1917]/20"}`}
                      />

                      <h4 className="text-[#1c1917] text-[12px] md:text-[13px] font-black uppercase tracking-wider leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-[#8b6f4e] text-[8px] md:text-[9px] font-black uppercase mt-1 tracking-[0.1em]">
                        {item.institution || item.platform}
                      </p>
                      <p className="text-[#57534e] text-xs mt-3 leading-relaxed font-medium max-w-sm">
                        {item.desc}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
