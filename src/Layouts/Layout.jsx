import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Navbar from "../Page/Shared/Navbar/Navbar";
import Footer from "../Page/Shared/Footer/Footer";
import QuickContact from "../Page/Shared/QuickContact/QuickContact";
import AiChatbot from "../Page/Shared/AiChatbot/AiChatbot";
import arman from "../assets/Arman.png";

const GRAIN_TEXTURE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`;

const PORTRAIT_MASK =
  "radial-gradient(ellipse 78% 88% at 50% 42%, #000 58%, rgba(0,0,0,0.8) 80%, transparent 100%)";

const GRID_MASK =
  "radial-gradient(ellipse 80% 70% at 50% 30%, rgba(0,0,0,0.8) 0%, transparent 82%)";

const Layout = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const prefersReducedMotion = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Home পেজে স্ক্রল করলে পোর্ট্রেট ধীরে ধীরে পেছনে ফেইড ও প্যারালাক্স হবে
  const portraitOpacity = useTransform(scrollY, [0, 820], [1, 0.14]);
  const portraitY = useTransform(scrollY, [0, 820], [0, 48]);
  const portraitScale = useTransform(scrollY, [0, 820], [1, 0.97]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="relative min-h-screen bg-[#faf7f2] text-[#1c1917] font-sans antialiased overflow-x-clip selection:bg-[#8b6f4e]/20 selection:text-[#1c1917]">
      {/* ১. টপ স্ক্রল প্রগ্রেস বার (Warm Charcoal & Bronze) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScale }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[120] pointer-events-none bg-gradient-to-r from-[#1c1917] via-[#8b6f4e] to-[#c4a882]"
      />

      {/* ২. ফিক্সড Warm Cream এডিটোরিয়াল ব্যাকগ্রাউন্ড লেয়ার */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      >
        {/* সফট ক্রিম বেস ডেপথ গ্রেডিয়েন্ট */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#fdfbf7] via-[#faf7f2] to-[#f2ebe0]" />

        {/* টপ ওয়ার্ম আইভরি-শ্যাম্পেন লাইট */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(218,199,172,0.45),transparent_72%)]" />

        {/* সূক্ষ্ম চারকোল আর্কিটেকচারাল মাইক্রো-গ্রিড */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(28,25,23,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(28,25,23,0.045)_1px,transparent_1px)] bg-[size:64px_64px]"
          style={{
            maskImage: GRID_MASK,
            WebkitMaskImage: GRID_MASK,
          }}
        />

        {/* সফট ওয়ার্ম অ্যাম্বিয়েন্ট গ্লো (Sand, Champagne & Stone) */}
        <motion.div
          animate={{ opacity: isHome ? 0.95 : 0.6 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="absolute w-[460px] h-[460px] md:w-[620px] md:h-[620px] -translate-y-10 rounded-full bg-[#e6d5bf]/60 blur-[120px]" />
          <div className="hidden sm:block absolute w-[400px] h-[400px] translate-x-48 translate-y-24 rounded-full bg-[#d8e0e8]/55 blur-[120px]" />
          <div className="hidden md:block absolute w-[360px] h-[360px] -translate-x-52 translate-y-8 rounded-full bg-[#ede2d2]/70 blur-[110px]" />
        </motion.div>

        {/* পোর্ট্রেট লেয়ার (ন্যাচারাল ও শার্প কালার) */}
        <motion.div
          animate={{
            opacity: isHome ? 1 : 0.14,
            scale: isHome ? 1 : 0.97,
          }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-start md:items-center justify-center pt-2 md:pt-0"
        >
          <motion.div
            style={
              isHome && !prefersReducedMotion
                ? {
                    opacity: portraitOpacity,
                    y: portraitY,
                    scale: portraitScale,
                  }
                : undefined
            }
            className="relative flex justify-center items-start md:items-center h-full w-full will-change-transform"
          >
            <img
              src={arman}
              alt=""
              draggable={false}
              loading="eager"
              decoding="async"
              style={{
                maskImage: PORTRAIT_MASK,
                WebkitMaskImage: PORTRAIT_MASK,
              }}
              className="h-[80svh] md:h-[100vh] w-auto object-contain object-top md:object-center opacity-95 md:opacity-100 md:translate-y-8 contrast-[1.03] saturate-[1.04] drop-shadow-[0_24px_48px_rgba(28,25,23,0.14)]"
            />
          </motion.div>
        </motion.div>

        {/* সফট ক্রিম এজ ও বটম ফেইড (মোবাইলে মুখ ক্লিয়ার রেখে নিচের টেক্সট পড়ার মতো পরিষ্কার করবে) */}
        <div
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#faf7f2] to-transparent transition-all duration-500 ${
            isHome
              ? "h-[54svh] via-[#faf7f2]/92 md:h-[26vh] md:via-[#faf7f2]/55"
              : "h-[26vh] via-[#faf7f2]/55"
          }`}
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#fdfbf7]/65 to-transparent" />

        {/* সূক্ষ্ম পেপার গ্রেইন টেক্সচার */}
        <div
          className="absolute inset-0 opacity-[0.025] mix-blend-multiply"
          style={{ backgroundImage: GRAIN_TEXTURE }}
        />

        {/* ডেস্কটপ সাইড আর্কিটেকচারাল গাইড লাইন */}
        <div className="hidden xl:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-7xl px-20">
          {/* <div className="w-full h-full border-x border-[#1c1917]/[0.06]" /> */}
        </div>
      </div>

      {/* ৩. কন্টেন্ট লেয়ার */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <div className="flex-1 w-full md:pt-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
            <Outlet />
          </div>
        </div>

        <Footer />
      </div>

      {/* ৪. ফ্লোটিং এআই চ্যাটবট (Bottom-Left — আলাদা ও হাইলাইটেড) */}
      <AiChatbot />

      {/* ৫. ফ্লোটিং কুইক কন্টাক্ট পপআপ (Bottom-Right) */}
      <QuickContact />
    </div>
  );
};

export default Layout;
