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
      <div className="mx-auto relative z-10 mt-10 md:mt-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-start mb-20"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
            className="text-[10px] font-bold text-[#8b6f4e] uppercase block mb-3"
          >
            Get in touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black text-[#1c1917] tracking-tighter mb-4"
          >
            Let's{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#1c1917] to-[#8b6f4e] italic">
              Connect.
            </span>
          </motion.h2>
          <p className="text-[#57534e] text-[11px] uppercase tracking-widest w-60 md:w-80 mb-2">
            Have a project in mind? Let's build something extraordinary
            together.
          </p>
          <div className="w-full">
            <div className="w-40 md:w-64 h-[1.5px] bg-[#1c1917]/10 relative overflow-hidden">
              <motion.div
                animate={{ left: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-[#8b6f4e] to-transparent"
              />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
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
                className="group p-6 bg-[#fffdf9]/85 backdrop-blur-xl shadow-[0_12px_32px_-16px_rgba(28,25,23,0.1)] border border-[#1c1917]/[0.08] rounded-[32px] flex items-center gap-5 hover:bg-[#fffdf9] hover:border-[#8b6f4e]/40 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#f5efe6] flex items-center justify-center text-[#8b6f4e] group-hover:bg-[#1c1917] group-hover:text-[#faf7f2] transition-all duration-500">
                  {React.cloneElement(item.icon, { size: 20 })}
                </div>
                <div>
                  <p className="text-[10px] font-black text-[#8b6f4e] uppercase tracking-[0.2em] mb-1">
                    {item.label}
                  </p>
                  <p className="text-[#1c1917] font-semibold tracking-tight">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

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
              backgroundColor: "rgba(28,25,23,0.92)",
              color: "#faf7f2",
            }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-24 right-7 md:bottom-26 md:right-9 z-50 w-11 h-11 rounded-full border border-[#1c1917]/15 bg-[#fffdf9]/85 backdrop-blur-xl flex items-center justify-center text-[#1c1917] transition-all shadow-[0_12px_30px_rgba(28,25,23,0.12)] cursor-pointer"
          >
            <FaArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Contact;
