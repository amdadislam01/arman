import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router";
import {
  FiArrowUpRight,
  FiMail,
  FiMessageCircle,
  FiPhone,
  FiX,
} from "react-icons/fi";
import {
  FaFacebookMessenger,
  FaTelegramPlane,
  FaWhatsapp,
} from "react-icons/fa";

const CONTACT_ITEMS = [
  {
    label: "WhatsApp",
    hint: "+880 1315-315449",
    href: "https://wa.me/8801315315449",
    external: true,
    icon: FaWhatsapp,
    badgeClass: "bg-emerald-500/12 text-emerald-600",
  },
  {
    label: "Messenger",
    hint: "@a.h.arman.hussain",
    href: "https://m.me/a.h.arman.hussain",
    external: true,
    icon: FaFacebookMessenger,
    badgeClass: "bg-blue-500/12 text-blue-600",
  },
  {
    label: "Phone",
    hint: "Call directly",
    href: "tel:+8801315315449",
    external: false,
    icon: FiPhone,
    badgeClass: "bg-[#1c1917]/[0.08] text-[#1c1917]",
  },
  {
    label: "Email",
    hint: "armanhd16@gmail.com",
    href: "mailto:armanhd16@gmail.com",
    external: false,
    icon: FiMail,
    badgeClass: "bg-[#8b6f4e]/15 text-[#8b6f4e]",
  },
  {
    label: "Telegram",
    hint: "Chat on Telegram",
    href: "https://t.me/mohammed_abdul_hakim_arman",
    external: true,
    icon: FaTelegramPlane,
    badgeClass: "bg-sky-500/12 text-sky-600",
  },
];

const QuickContact = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const containerRef = useRef(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[95] flex flex-col items-end gap-3"
    >
      {/* Popup Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Quick contact options"
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="origin-bottom-right w-[272px] rounded-[1.75rem] bg-[#fffdf9]/95 backdrop-blur-2xl border border-[#1c1917]/10 shadow-[0_24px_60px_-16px_rgba(28,25,23,0.22)] p-3 overflow-hidden"
          >
            {/* Header */}
            <div className="px-3 pt-2 pb-3 border-b border-[#1c1917]/[0.07] flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-[#8b6f4e]">
                  Quick Contact
                </p>
                <p className="text-xs font-semibold text-[#1c1917] mt-0.5">
                  Let&apos;s connect directly
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 text-[9px] font-bold uppercase tracking-wider text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            </div>

            {/* Contact Links */}
            <div className="py-2 flex flex-col gap-1">
              {CONTACT_ITEMS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.035 }}
                    whileHover={{ x: 2 }}
                    className="group flex items-center gap-3 px-2.5 py-2.5 rounded-2xl hover:bg-[#f5efe6] transition-colors"
                  >
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${item.badgeClass}`}
                    >
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#1c1917] leading-tight">
                        {item.label}
                      </p>
                      <p className="text-[10px] font-medium text-[#78716c] truncate mt-0.5">
                        {item.hint}
                      </p>
                    </div>
                    <FiArrowUpRight
                      size={14}
                      className="text-[#a8a29e] group-hover:text-[#1c1917] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    />
                  </motion.a>
                );
              })}
            </div>

            {/* Footer Link */}
            <div className="pt-2 border-t border-[#1c1917]/[0.07]">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-[#57534e] hover:text-[#1c1917] hover:bg-[#f5efe6]/70 transition-colors"
              >
                <span>Open Contact Form</span>
                <FiArrowUpRight size={13} className="text-[#8b6f4e]" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger FAB */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={
          isOpen ? "Close quick contact popup" : "Open quick contact popup"
        }
        aria-expanded={isOpen}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="relative w-13 h-13 rounded-full bg-[#1c1917] hover:bg-[#8b6f4e] text-[#faf7f2] border border-[#fffdf9]/20 shadow-[0_14px_34px_-8px_rgba(28,25,23,0.42)] flex items-center justify-center transition-colors duration-300 cursor-pointer"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }}
            >
              <FiX size={20} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }}
            >
              <FiMessageCircle size={20} />
            </motion.span>
          )}
        </AnimatePresence>

        {/* Active Availability Dot */}
        {!isOpen && (
          <span className="absolute top-0.5 right-0.5 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-[#faf7f2]" />
          </span>
        )}
      </motion.button>
    </div>
  );
};

export default QuickContact;
