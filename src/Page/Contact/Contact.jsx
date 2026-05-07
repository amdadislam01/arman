import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import ContactForm from "./ContactForm";
import { FaArrowUp } from "react-icons/fa";

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);

  // স্ক্রল পজিশন চেক করার জন্য ফাংশন
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen relative py-24">
      {/* ১. শিমার এবং লাইট ইফেক্ট (সাদা ভাব দূর করে ইন্ডিগো গ্লো দিবে) */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

      <div className="mx-auto relative z-10 mt-10 md:mt-0">
        {/* ২. সেকশন হেডার */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-start mb-20"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
            className="text-[10px] font-bold text-indigo-400 uppercase block mb-3"
          >
            Get in touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4"
          >
            Let's{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 italic">
              Connect.
            </span>
          </motion.h2>
          <p className="text-white/40 text-[11px] uppercase tracking-widest w-60 md:w-80 mb-2">
            Have a project in mind? Let's build something extraordinary
            together.
          </p>
          <div className="w-full">
            <div className="w-40 md:w-64 h-[1.5px] bg-white/10 relative overflow-hidden">
              <motion.div
                animate={{ left: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
              />
            </div>
          </div>
        </motion.div>

        {/* ৩. গ্রিড লেআউট (বামে ইনফো, ডানে ফর্ম) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* কন্টাক্ট ইনফো কার্ডস (Bento Style) */}
          <div className="lg:col-span-1 space-y-6">
            {[
              {
                icon: <FiMail />,
                label: "Email",
                value: "armanhd16@gmail.com",
                href: "mailto:armanhd16@gmail.com",
              },
              {
                icon: <FiLinkedin />,
                label: "LinkedIn",
                value: "Connect with me",
                href: "https://www.linkedin.com/in/mohammed-abdul-hakim-arman",
              },
              {
                icon: <FiMapPin />,
                label: "Location",
                value: "Chittagong, Bangladesh",
                href: "https://www.google.com/maps/search/Chittagong,+Bangladesh",
              },
            ].map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group p-6 bg-white/[0.02] backdrop-blur-xl shadow-2xl border border-white/5 rounded-[32px] flex items-center gap-5 hover:bg-white/[0.05] hover:border-indigo-500/30 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500 shadow-lg shadow-indigo-500/10">
                  {React.cloneElement(item.icon, { size: 20 })}
                </div>
                <div>
                  <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] mb-1">
                    {item.label}
                  </p>
                  <p className="text-slate-200 font-semibold tracking-tight">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* ৪. আপনার রিকুয়েস্ট করা কন্টাক্ট ফর্ম (ডান সাইড) */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
      {/* Floating Scroll to Top Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            whileHover={{
              scale: 1.1,
              backgroundColor: "rgba(255,255,255,0.1)",
              borderColor: "rgba(255,255,255,0.2)",
            }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-10 right-10 z-50 w-12 h-12 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl flex items-center justify-center text-white/40 transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)] cursor-pointer"
          >
            <FaArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Contact;
