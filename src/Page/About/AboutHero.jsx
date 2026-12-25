import React from "react";
import { motion } from "framer-motion";
import arman from "../../assets/arman-1.png";

const AboutHero = () => {
  return (
    <section className="relative pt-32 pb-16 px-6 overflow-hidden flex justify-center items-center min-h-[60vh]">
      {/* সেন্ট্রাল কন্টেইনার */}
      <div className="max-w-5xl w-full mx-auto flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">
        {/* ইমেজ সেকশন: পারফেক্টলি সেন্টারড */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative flex-shrink-0 flex justify-center"
        >
          <div className="relative w-44 h-44 md:w-52 md:h-52">
            <div className="absolute inset-0 bg-[#d6c2a6]/40 blur-3xl rounded-full" />
            <img
              src={arman}
              alt="Arman"
              className="relative z-10 w-full h-full object-cover rounded-3xl border border-[#1c1917]/10 p-1.5 bg-[#fffdf9] shadow-[0_20px_50px_-15px_rgba(28,25,23,0.18)]"
            />
            <div className="absolute -bottom-3 -right-3 w-14 h-14 border-b-2 border-r-2 border-[#8b6f4e]/50 rounded-br-3xl" />
          </div>
        </motion.div>

        {/* কন্টেন্ট সেকশন: স্লিক টাইপোগ্রাফি */}
        <div className="flex flex-col space-y-6 text-center md:text-left items-center md:items-start max-w-xl">
          <div className="flex flex-col items-center md:items-start space-y-3 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <motion.span
                initial={{ opacity: 0, letterSpacing: "0.1em" }}
                whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
                transition={{ duration: 1 }}
                className="text-[10px] font-bold text-[#8b6f4e] uppercase block mb-3 pl-[0.5em] md:pl-0"
              >
                Biography
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-5xl font-black text-[#1c1917] tracking-tighter leading-[0.9] uppercase flex flex-col items-center md:items-start"
              >
                <span className="text-[10px] md:text-[12px] font-medium tracking-[0.2em] text-[#78716c] mb-2 normal-case italic font-serif">
                  Hafez Mawlana Mohammed
                </span>

                <span>ABDUL HAKIM</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1c1917] to-[#8b6f4e] italic">
                  ARMAN.
                </span>
              </motion.h2>
            </motion.div>

            <div className="relative">
              <div className="w-44 h-[1.5px] bg-[#1c1917]/10 relative overflow-hidden rounded-full">
                <motion.div
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 w-full bg-gradient-to-r from-transparent via-[#8b6f4e] to-transparent"
                />
              </div>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[#57534e] text-xs md:text-sm leading-relaxed font-medium"
          >
            মাদ্রাসা ব্যাকগ্রাউন্ড থেকে উঠে আসা একজন Full-Stack Developer।
            ধৈর্য এবং একাগ্রতাই আমার শক্তি। আমি বর্তমানে জটিল ওয়েব সলিউশন এবং
            মডার্ন ইউজার ইন্টারফেস তৈরিতে কাজ করছি।
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center md:justify-start gap-3"
          >
            {[
              { label: "Status", value: "Full-Stack Dev" },
              { label: "Education", value: "Darul Hadith (Masters)" },
              { label: "Base", value: "Chittagong, BD" },
            ].map((stat, i) => (
              <div
                key={i}
                className="px-5 py-2.5 bg-[#fffdf9]/85 border border-[#1c1917]/[0.08] rounded-xl backdrop-blur-xl shadow-sm"
              >
                <p className="text-[8px] font-black text-[#8b6f4e] uppercase tracking-[0.2em]">
                  {stat.label}
                </p>
                <p className="text-[#1c1917] font-bold text-[11px] mt-0.5 uppercase">
                  {stat.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
