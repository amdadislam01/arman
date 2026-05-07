import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const PersonalDetails = () => {
  const personal = [
    { l: "Born", v: "10/07/2003" },
    { l: "Blood", v: "A+" },
    { l: "Height", v: "5'4\"" },
    { l: "Complexion", v: "Fair Brown" },
    { l: "Current", v: "Oxygen, CTG" },
    { l: "Home", v: "Sandwip, CTG" },
  ];

  const family = [
    { r: "Father", n: "Md. Solaiman", j: "Businessman" },
    { r: "Mother", n: "Kausara Begum", j: "Homemaker" },
    { r: "Sisters", n: "Asma & Naima", j: "Married to Scholars" },
  ];

  return (
    <section className="mt-20">
      {/* Header Section */}
      <div className="text-center mb-10">
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
          className="text-[10px] font-bold text-indigo-400 uppercase block mb-3"
        >
          Identity
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4"
        >
          Personal &{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
            Family Bio.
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

      {/* flex এবং justify-center নিশ্চিত করবে পুরো কন্টেন্ট সেটটি মাঝখানে থাকবে */}
      <div className="flex justify-center items-center w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-32 items-center">
          {/* Personal Section: Gap এবং Font Size বাড়ানো হয়েছে */}
          <div className="grid grid-cols-2 gap-y-8 gap-x-12 justify-center">
            {personal.map((p, i) => (
              <div
                key={i}
                className="flex flex-col border-l-2 border-indigo-500/20 pl-4 min-w-[120px] group"
              >
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-400/50 group-hover:text-indigo-400 transition-colors">
                  {p.l}
                </span>
                <span className="text-sm md:text-base font-bold text-white/90 uppercase whitespace-nowrap tracking-tight">
                  {p.v}
                </span>
              </div>
            ))}
          </div>

          {/* Family & Bio Button: Row spacing এবং layout বড় করা হয়েছে */}
          <div className="flex flex-col justify-center gap-10">
            <div className="space-y-5">
              {family.map((f, i) => (
                <div key={i} className="flex items-center gap-5 text-sm">
                  <span className="w-16 text-[9px] font-black text-white/20 uppercase italic shrink-0 border-r border-white/10 pr-3">
                    {f.r}
                  </span>
                  <div className="flex flex-col md:flex-row md:items-baseline md:gap-3">
                    <span className="text-white/80 font-bold uppercase tracking-wide text-sm md:text-base">
                      {f.n}
                    </span>
                    <span className="text-[10px] text-white/30 italic font-medium">
                      — {f.j}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bio Button: সাইজ এবং হোভার ইফেক্ট বাড়ানো হয়েছে */}
            <a
              href="https://drive.google.com/file/d/161IDwKffJcN-nGXbahoARC4OTxqAQa_v/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                whileHover={{ x: 8 }}
                className="flex items-center gap-4 group w-fit mt-4"
              >
                <span className="text-xs font-black uppercase tracking-[0.3em] text-indigo-400 border-b-2 border-indigo-400/10 pb-1 group-hover:border-indigo-400 transition-all duration-300">
                  View Full Bio-Data
                </span>
                <div className="p-2 rounded-full bg-indigo-500/5 group-hover:bg-indigo-500/10 transition-colors">
                  <FiArrowRight className="text-indigo-400 text-sm" />
                </div>
              </motion.button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalDetails;
