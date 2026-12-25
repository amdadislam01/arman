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
          className="text-[10px] font-bold text-[#8b6f4e] uppercase block mb-3"
        >
          Identity
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black text-[#1c1917] tracking-tighter mb-4"
        >
          Personal &{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1c1917] to-[#8b6f4e] italic">
            Family Bio.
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

      <div className="flex justify-center items-center w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-32 items-center">
          <div className="grid grid-cols-2 gap-y-8 gap-x-12 justify-center">
            {personal.map((p, i) => (
              <div
                key={i}
                className="flex flex-col border-l-2 border-[#8b6f4e]/35 pl-4 min-w-[120px] group"
              >
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#8b6f4e] group-hover:text-[#1c1917] transition-colors">
                  {p.l}
                </span>
                <span className="text-sm md:text-base font-bold text-[#1c1917] uppercase whitespace-nowrap tracking-tight">
                  {p.v}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-center gap-10">
            <div className="space-y-5">
              {family.map((f, i) => (
                <div key={i} className="flex items-center gap-5 text-sm">
                  <span className="w-16 text-[9px] font-black text-[#8b6f4e] uppercase italic shrink-0 border-r border-[#1c1917]/15 pr-3">
                    {f.r}
                  </span>
                  <div className="flex flex-col md:flex-row md:items-baseline md:gap-3">
                    <span className="text-[#1c1917] font-bold uppercase tracking-wide text-sm md:text-base">
                      {f.n}
                    </span>
                    <span className="text-[10px] text-[#78716c] italic font-medium">
                      — {f.j}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://drive.google.com/file/d/1EI02_e6k-qVrmnTsRV-3sBeKpjpTPqmi/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                whileHover={{ x: 8 }}
                className="flex items-center gap-4 group w-fit mt-4"
              >
                <span className="text-xs font-black uppercase tracking-[0.3em] text-[#1c1917] border-b-2 border-[#8b6f4e]/40 pb-1 group-hover:border-[#1c1917] transition-all duration-300">
                  View Full Bio-Data
                </span>
                <div className="p-2 rounded-full bg-[#f5efe6] group-hover:bg-[#1c1917] group-hover:text-[#faf7f2] text-[#8b6f4e] transition-colors">
                  <FiArrowRight className="text-sm" />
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
