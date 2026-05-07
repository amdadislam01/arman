import React from "react";
import { motion } from "framer-motion";

const EducationTimeline = () => {
  const educationData = [
    {
      degree: "Dawraye Hadith (Masters)",
      inst: "Al-Jamiatul Ahliya Darul Ulum Mueenul Islam Hathhazari, Chittagong",
      result: "GPA: A",
      year: "2026",
      status: "Final Year",
    },
    {
      degree: "Fozilot (HSC Equiv.)",
      inst: "Al-Jamiatul Ahliya Darul Ulum Mueenul Islam Hathhazari, Chittagong",
      result: "GPA: A-",
      year: "2025",
      status: "Passed",
    },
    {
      degree: "Sanabiya Uliya (SSC Equiv.)",
      inst: "Al-Jamiatul Islamia Baitul Karim Halishahar, Chittagong",
      result: "GPA: A-",
      year: "2023",
      status: "Passed",
    },
    {
      degree: "Hifz-ul-Quran",
      inst: "Markazul Ulum Halishahar, Chittagong",
      result: "Completed",
      year: "2015",
      status: "Hafiz",
    },
  ];

  return (
    <section className="mt-20  relative">
      {/* মিনিমাল হেডার */}
      <div className="text-center mb-10">
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
          className="text-[10px] font-bold text-indigo-400 uppercase block mb-3"
        >
          Qualifications
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4"
        >
          Education{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
            Timeline.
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

      {/* গ্লসি গ্রিড লেআউট */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch w-full">
        {educationData.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative w-full flex flex-col p-5 md:p-6 rounded-[1.5rem] border border-white/10 bg-white/[0.02] backdrop-blur-md hover:border-white/20 transition-all duration-500 overflow-hidden h-full"
          >
            {/* টপ সেকশন: ছোট এবং কম্প্যাক্ট */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-[8px] font-black text-indigo-400 bg-indigo-400/5 px-2 py-0.5 rounded border border-indigo-400/10 uppercase tracking-widest">
                {edu.status}
              </span>
              <span className="text-[9px] font-bold text-white/10 group-hover:text-white/30 transition-colors tracking-tighter uppercase">
                {edu.year}
              </span>
            </div>

            {/* মিডল সেকশন: টাইটেল গ্যাপ কমানো হয়েছে */}
            <div className="flex-grow">
              <h3 className="text-sm md:text-lg font-black text-white leading-tight uppercase tracking-tight mb-1">
                {edu.degree}
              </h3>
              <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">
                {edu.inst}
              </p>
            </div>

            {/* বটম সেকশন: মিনিমাল বর্ডার ও প্যাডিং */}
            <div className="flex items-center justify-end mt-4 pt-3 border-t border-white/[0.03]">
              <p className="text-[9px] font-black text-white/10 uppercase tracking-widest">
                Result: <span className="text-white/40 ml-1">{edu.result}</span>
              </p>
            </div>

            {/* গ্লো ইফেক্ট ছোট করা হয়েছে */}
            <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-indigo-500/5 blur-[50px] rounded-full group-hover:bg-indigo-500/10 transition-all duration-700" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default EducationTimeline;
