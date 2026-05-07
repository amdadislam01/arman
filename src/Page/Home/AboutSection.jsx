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
      {/* ১. মেইন কার্ড - স্মল এবং কম্প্যাক্ট সাইজ */}
      <div className="w-full bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/[0.05] rounded-[2rem] p-8 md:p-12 overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* ২. বাম পাশ - ইন্ট্রো ও বাটন (কম্প্যাক্ট) */}
          <div className="md:col-span-6 space-y-6">
            <div className="space-y-2">
              <motion.span
                initial={{ opacity: 0, letterSpacing: "0.1em" }}
                whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
                className="text-[10px] font-bold text-indigo-400 uppercase block mb-3"
              >
                Personal Info
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4"
              >
                Explore{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
                  Me.
                </span>
              </motion.h2>
            </div>

            <p className="text-white/40 text-[11px] uppercase tracking-widest mb-2 leading-relaxed max-w-[400px]">
              Driven by code and creativity. I architect high-performance
              digital solutions with focus on precision.
            </p>

            <div className="w-full">
              <div className="w-64 h-[1.5px] bg-white/10 mt-2 relative overflow-hidden">
                <motion.div
                  animate={{ left: ["-100%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
                />
              </div>
            </div>

            {/* আপনার ইমেজের ম্যাগনেটিক বাটন - সাইজ কমিয়ে আনা হয়েছে */}
            <div className="relative h-32 w-full flex items-center mt-12">
              {/* View My Work - Your Primary Action Color */}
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
                  className="w-28 h-28 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-center p-4 shadow-[0_0_30px_rgba(99,102,241,0.1)] relative z-20 overflow-hidden group"
                >
                  {/* ভেতরের আধুনিক গ্লো অ্যানিমেশন */}
                  <div className="absolute inset-0 bg-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 border border-dashed border-indigo-500/20 rounded-full scale-90"
                  />

                  <span className="text-white text-[10px] font-black uppercase leading-tight tracking-tighter relative z-10">
                    View My <br /> Work
                  </span>
                </Link>
              </motion.div>

              {/* Contact Me - Overlapping Modern Design */}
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
                  className="w-28 h-28 rounded-full bg-indigo-600/20 backdrop-blur-2xl border border-indigo-500/30 flex items-center justify-center text-center p-4 transition-all duration-500 hover:border-indigo-500 shadow-[0_0_40px_rgba(99,102,241,0.2)] relative overflow-hidden group"
                >
                  {/* প্রিমিয়াম শিমার ইফেক্ট */}
                  <motion.div
                    initial={{ left: "-100%" }}
                    whileHover={{ left: "100%" }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                  />

                  <span className="text-indigo-100 text-[10px] font-black uppercase leading-tight tracking-tighter relative z-10">
                    Contact <br /> Me
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* ৩. ডান পাশ - ক্লীন লিস্ট (স্মল ডিটেইলস) */}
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
                    ? "bg-[#0d0d0d]/60 backdrop-blur-2xl border-white/10 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)]"
                    : "bg-transparent border-white/5 hover:border-white/10 hover:bg-white/[0.02]"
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
                      className={`p-2 rounded-xl transition-colors ${activeTab === tab.id ? "bg-indigo-500/10" : "bg-white/5"}`}
                    >
                      <tab.icon
                        size={18}
                        className={`transition-colors duration-500 ${activeTab === tab.id ? "text-indigo-400" : "text-white/30"}`}
                      />
                    </div>
                    <span
                      className={`text-[14px] md:text-[15px] font-black tracking-tighter uppercase transition-colors ${activeTab === tab.id ? "text-white" : "text-white/40"}`}
                    >
                      {tab.label}
                    </span>
                  </div>

                  <motion.div
                    animate={{ rotate: activeTab === tab.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-white/10"
                  >
                    {activeTab === tab.id ? (
                      <X size={14} className="text-white/30" />
                    ) : (
                      <Plus size={14} className="text-white/30" />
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
                      className="relative pl-6 border-l border-white/5 hover:border-indigo-500/20 transition-colors group/item"
                    >
                      {/* Timeline Dot with Glow */}
                      <div
                        className={`absolute -left-[3.5px] top-1.5 w-1.5 h-1.5 rounded-full transition-all duration-500 ${activeTab === tab.id ? "bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]" : "bg-white/10"}`}
                      />

                      <h4 className="text-white text-[12px] md:text-[13px] font-black uppercase tracking-wider leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-indigo-400/70 text-[6px] md:text-[8px] font-black uppercase mt-1 tracking-[0.1em]">
                        {item.institution || item.platform}
                      </p>
                      <p className="text-white/30 text-xs mt-3 leading-relaxed font-medium max-w-sm">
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
