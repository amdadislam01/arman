import React from "react";
import { motion } from "framer-motion";

const ProjectCardLoader = () => {
  return (
    <div className="w-full bg-[#0a0a0a] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
      {/* ১. ইমেজ সেকশন কন্টেইনার (Skeleton) */}
      <div className="relative aspect-video w-full bg-white/[0.02] overflow-hidden flex items-center justify-center">
        {/* লোডিং এনিমেশন - সেন্টারে */}
        <div className="relative w-16 h-16">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-t-2 border-indigo-500/30"
          />
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 m-auto w-2 h-2 bg-indigo-500 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)]"
          />
        </div>

        {/* Shimmer Effect for Image area */}
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent pointer-events-none"
        />
      </div>

      {/* ২. কন্টেন্ট সেকশন (Skeleton) */}
      <div className="p-4 lg:p-6 space-y-6">
        <div className="flex justify-between items-end gap-2">
          <div className="space-y-3 flex-1">
            {/* Title Skeleton */}
            <div className="h-6 w-3/4 bg-white/[0.03] rounded-lg relative overflow-hidden">
              <motion.div
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent"
              />
            </div>
            {/* Description Skeleton */}
            <div className="space-y-2">
              <div className="h-3 w-full bg-white/[0.02] rounded relative overflow-hidden" />
              <div className="h-3 w-1/2 bg-white/[0.02] rounded relative overflow-hidden" />
            </div>
          </div>

          {/* Button Skeleton */}
          <div className="w-12 h-12 rounded-2xl bg-white/[0.03] shrink-0" />
        </div>

        {/* ৩. টেক স্ট্যাক Skeleton */}
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-6 w-16 bg-white/[0.02] border border-white/5 rounded-lg"
            />
          ))}
        </div>

        {/* ৪. ফুটার Skeleton */}
        <div className="pt-6 border-t border-white/5 flex items-center justify-between">
          <div className="h-3 w-24 bg-white/[0.02] rounded" />
          <div className="h-3 w-16 bg-white/[0.02] rounded" />
        </div>
      </div>
    </div>
  );
};

export default ProjectCardLoader;
