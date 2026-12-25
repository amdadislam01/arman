import React from "react";
import { motion } from "framer-motion";
import arman from "../../../assets/arman-1.png";
import { Link } from "react-router";
import { FiFacebook, FiGithub, FiLinkedin } from "react-icons/fi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#f5efe6]/75 backdrop-blur-xl pt-16 pb-8 px-6 md:px-16 lg:px-24 border-t border-[#1c1917]/[0.08] relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          {/* লোগো সেকশন: আল্ট্রা-মডার্ন ও কমপ্যাক্ট */}
          <Link to="/" className="group flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-[#8b6f4e]/15 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <img
                src={arman}
                alt="Arman"
                className="relative w-10 h-10 rounded-full border border-[#1c1917]/15 object-cover transition-all duration-500"
              />
            </div>
            <div className="flex flex-col">
              <h2 className="text-sm font-black text-[#1c1917] tracking-widest uppercase leading-none">
                ABDUL HAKIM <span className="text-[#8b6f4e]">ARMAN</span>
              </h2>
              <div className="w-full">
                <div className="w-29 h-[1.5px] bg-[#1c1917]/10 mt-2 relative overflow-hidden">
                  <motion.div
                    animate={{ left: ["-100%", "100%"] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-[#8b6f4e] to-transparent"
                  />
                </div>
              </div>
            </div>
          </Link>

          {/* মাঝখান: স্লিক কপিরাইট */}
          <div className="flex flex-col items-center">
            <p className="text-[11px] md:text-[12px] font-medium text-[#78716c] tracking-wide text-center">
              © {currentYear} All rights reserved. Designed & developed by{" "}
              <span className="text-[#1c1917] font-semibold">Arman</span>
            </p>
          </div>

          {/* সোশ্যাল: মিনিমালিস্ট সার্কেল বাটন */}
          <div className="flex items-center gap-3">
            {[
              { icon: FiGithub, url: "https://github.com/abdulhakimarman" },
              {
                icon: FiLinkedin,
                url: "https://www.linkedin.com/in/mohammed-abdul-hakim-arman",
              },
              {
                icon: FiFacebook,
                url: "https://www.facebook.com/a.h.arman.hussain",
              },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.url}
                aria-label={`Visit my ${social.url.split('.')[1]} profile`}
                whileHover={{
                  y: -2,
                  backgroundColor: "rgba(28,25,23,0.06)",
                }}
                className="w-9 h-9 rounded-full border border-[#1c1917]/10 flex items-center justify-center text-[#57534e] hover:text-[#1c1917] hover:border-[#8b6f4e]/40 transition-all"
              >
                <social.icon size={14} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* ছোট স্ক্রিনে হাইড থাকবে, বড় স্ক্রিনে (sm) ফ্লেক্স হয়ে মাঝখানে আসবে */}
        <div className="hidden sm:flex mt-12 justify-center">
          <p className="text-[8px] font-black text-[#1c1917]/25 tracking-[1.5em] uppercase pointer-events-none select-none text-center pl-[1.5em]">
            INNOVATION • PRECISION • EXCELLENCE
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
