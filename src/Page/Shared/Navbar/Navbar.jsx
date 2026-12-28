import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import armanProfile from "../../../assets/arman-profile.png";
import { Link, useLocation } from "react-router"; // useLocation যোগ করা হয়েছে

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // কারেন্ট পাথ অনুযায়ী একটিভ স্টেট সেট করা
  const active =
    location.pathname === "/"
      ? "Home"
      : location.pathname.slice(1).charAt(0).toUpperCase() +
        location.pathname.slice(2);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "/about" }, // হোম বা About এর জন্য "/"
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-4 md:top-6 left-0 w-full flex justify-center z-[110] px-4 pointer-events-none">
      <div className="relative flex flex-col items-center w-full md:w-auto pointer-events-auto">
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`
            flex items-center justify-between gap-3 p-1.5 rounded-full border transition-all duration-700 w-full md:w-auto
            ${
              scrolled || isOpen
                ? "bg-[#fffdf9]/85 backdrop-blur-2xl border-[#1c1917]/10 shadow-[0_12px_40px_-12px_rgba(28,25,23,0.14)]"
                : "bg-[#fffdf9]/65 backdrop-blur-md border-[#1c1917]/[0.08] shadow-[0_8px_24px_-12px_rgba(28,25,23,0.1)]"
            }
          `}
        >
          {/* লোগো */}
          <div className="relative group flex items-center justify-center h-10 w-10 min-w-[40px] rounded-full overflow-hidden border border-[#1c1917]/10 bg-[#f5efe6]">
            <Link to="/" aria-label="Go to home page">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#8b6f4e]">
                <img
                  src={armanProfile}
                  alt="Arman"
                  className="absolute inset-0 h-full w-full rounded-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-[#8b6f4e]/10 via-transparent to-transparent z-20 pointer-events-none" />
            </Link>
          </div>

          {/* ডেস্কটপ মেনু - ফিক্সড লিঙ্কস */}
          <ul className="hidden md:flex items-center gap-1 px-2">
            {navLinks.map((link) => (
              <li key={link.name} className="relative">
                <Link
                  to={link.href}
                  className={`relative px-5 py-2 text-[12px] font-black uppercase tracking-[0.2em] transition-all duration-500 rounded-full flex items-center ${
                    active === link.name
                      ? "text-[#1c1917]"
                      : "text-[#78716c] hover:text-[#1c1917]"
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {active === link.name && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-[#1c1917]/[0.06] border border-[#1c1917]/10 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Let's Talk */}
          <div className="h-10 hidden md:block">
            <Link
              to="https://drive.google.com/file/d/17pYVMR6hCxsQE48mofi3-WYRyms4ndzN/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="h-10 relative group overflow-hidden bg-[#1c1917] px-8 rounded-full border border-[#1c1917] transition-all duration-500"
              >
                {/* ১. ইনভার্টেড ব্যাকগ্রাউন্ড */}
                <div className="absolute inset-0 bg-[#8b6f4e] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.85,0,0.15,1)]" />

                {/* ২. টেক্সট মাস্কিং ইফেক্ট */}
                <div className="relative h-full flex items-center justify-center">
                  <span className="text-[#faf7f2] text-[10px] font-black uppercase tracking-[0.3em] transition-colors duration-500 ease-in-out">
                    DOWNLOAD{" "}
                    <span className="inline-block group-hover:scale-x-150 transition-transform duration-500">
                      CV
                    </span>
                  </span>
                </div>
              </motion.button>
            </Link>
          </div>

          {/* মোবাইল হামবার্গার */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="md:hidden flex items-center justify-center h-10 w-12 rounded-full hover:bg-[#1c1917]/5 transition-colors"
          >
            <div className="flex flex-col gap-1.5">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                className="h-[1.5px] w-5 bg-[#1c1917] rounded-full origin-center transition-all"
              />
              <motion.span
                animate={isOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }}
                className="h-[1.5px] w-5 bg-[#1c1917]/60 rounded-full transition-all"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                className="h-[1.5px] w-5 bg-[#1c1917] rounded-full origin-center transition-all"
              />
            </div>
          </button>
        </motion.nav>

        {/* মোবাইল ড্রপডাউন */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 12, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="absolute top-full left-0 right-0 bg-[#fffdf9]/95 backdrop-blur-3xl border border-[#1c1917]/10 rounded-[2.5rem] shadow-[0_30px_70px_rgba(28,25,23,0.14)] p-3 md:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-8 py-5 rounded-[1.8rem] text-[11px] font-black uppercase tracking-[0.3em] transition-all flex justify-between items-center ${
                      active === link.name
                        ? "bg-[#1c1917]/[0.06] text-[#1c1917] border border-[#1c1917]/10"
                        : "text-[#78716c] hover:text-[#1c1917]"
                    }`}
                  >
                    {link.name}
                    {active === link.name && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-1.5 h-1.5 rounded-full bg-[#8b6f4e]"
                      />
                    )}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
