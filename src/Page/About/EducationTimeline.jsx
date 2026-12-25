import React from "react";
import { motion } from "framer-motion";

const EducationTimeline = () => {
  const educationData = [
    {
      degree: "Dawraye Hadith (Masters)",
      inst: "Al-Jamiatul Ahliya Darul Ulum Mueenul Islam Hathhazari, Chittagong",
      result: "GPA: A",
      year: "2026",
      status: "Passed",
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
          className="text-[10px] font-bold text-[#8b6f4e] uppercase block mb-3"
        >
          Qualifications
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-[#1c1917] tracking-tighter mb-4"
        >
          Education{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1c1917] to-[#8b6f4e] italic">
            Timeline.
          </span>
        </motion.h2>
        <div className="w-full flex justify-center">
          <div className="w-64 h-[1.5px] bg-[#1c1917]/10 relative overflow-hidden">
            <motion.div
              animate={{ left: ["-100%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-[#8b6f4e] to-transparent"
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
            className="group relative w-full flex flex-col p-5 md:p-6 rounded-[1.5rem] border border-[#1c1917]/[0.08] bg-[#fffdf9]/85 backdrop-blur-md hover:border-[#8b6f4e]/40 shadow-sm transition-all duration-500 overflow-hidden h-full"
          >
            <div className="flex justify-between items-center mb-4">
              <span className="text-[8px] font-black text-[#8b6f4e] bg-[#f5efe6] px-2.5 py-0.5 rounded border border-[#8b6f4e]/20 uppercase tracking-widest">
                {edu.status}
              </span>
              <span className="text-[9px] font-bold text-[#78716c] group-hover:text-[#1c1917] transition-colors tracking-tighter uppercase">
                {edu.year}
              </span>
            </div>

            <div className="flex-grow">
              <h3 className="text-sm md:text-lg font-black text-[#1c1917] leading-tight uppercase tracking-tight mb-1">
                {edu.degree}
              </h3>
              <p className="text-[9px] font-bold text-[#78716c] uppercase tracking-widest">
                {edu.inst}
              </p>
            </div>

            <div className="flex items-center justify-end mt-4 pt-3 border-t border-[#1c1917]/[0.06]">
              <p className="text-[9px] font-black text-[#78716c] uppercase tracking-widest">
                Result: <span className="text-[#1c1917] ml-1">{edu.result}</span>
              </p>
            </div>

            <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-[#e6d5bf]/30 blur-[50px] rounded-full group-hover:bg-[#d6c2a6]/40 transition-all duration-700" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default EducationTimeline;
