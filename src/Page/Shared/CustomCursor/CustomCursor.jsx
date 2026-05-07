import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  // মূল পজিশনের জন্য Motion Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // সিঙ্গেল এবং ব্যালেন্সড স্প্রিং (যাতে ফাংশনালিটি ঠিক থাকে)
  const springConfig = { stiffness: 600, damping: 35, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const mouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const mouseDown = () => setIsClicking(true);
    const mouseUp = () => setIsClicking(false);

    const mouseOver = (e) => {
      // ইন্টারেক্টিভ এলিমেন্ট ডিটেকশন
      if (e.target.closest("button, a, .hover-target, input, textarea")) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("mousedown", mouseDown);
    window.addEventListener("mouseup", mouseUp);
    window.addEventListener("mouseover", mouseOver);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("mousedown", mouseDown);
      window.removeEventListener("mouseup", mouseUp);
      window.removeEventListener("mouseover", mouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="hidden md:block pointer-events-none">
      {/* 1. মেইন সেন্টার ডট */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full z-[10000] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_white]"
      />

      {/* 2. মডার্ন আউটার রিং (এটিই মেইন প্রিমিয়াম লুক দিবে) */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: isHovering ? 2 : isClicking ? 0.8 : 1,
          opacity: isHovering ? 1 : 0.4,
          borderWidth: isHovering ? "1px" : "2px",
        }}
        className="fixed top-0 left-0 w-10 h-10 border-indigo-500 rounded-full z-[9999] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      >
        {/* হোভার করলে ভেতরের ছোট ডট এর এনিমেশন */}
        <motion.div
          animate={{ scale: isHovering ? 1 : 0 }}
          className="w-1 h-1 bg-indigo-500 rounded-full"
        />
      </motion.div>

      {/* 3. ইনভিজিবল গ্লো (HomeLoader এর সাথে ম্যাচিং) */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: isHovering ? 3 : 1.5 }}
        className="fixed top-0 left-0 w-24 h-24 bg-indigo-500/10 blur-[40px] rounded-full z-[9998] -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  );
};

export default CustomCursor;
