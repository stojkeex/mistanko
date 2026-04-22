import React from 'react';
import { motion } from 'framer-motion';

export function Marquee() {
  const text = "EXCLUSIVE CONTENT • LUXURY LIFESTYLE • DAILY DROPS • VIP ACCESS • NEW VIDEOS WEEKLY • ";
  
  return (
    <div className="w-full overflow-hidden bg-white/5 border-y border-white/10 py-3 relative flex items-center">
      <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black to-transparent z-10" />
      
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20
        }}
      >
        <span className="text-xs tracking-[0.2em] font-medium text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-white to-pink-300 px-4">
          {text}
        </span>
        <span className="text-xs tracking-[0.2em] font-medium text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-white to-pink-300 px-4">
          {text}
        </span>
        <span className="text-xs tracking-[0.2em] font-medium text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-white to-pink-300 px-4">
          {text}
        </span>
        <span className="text-xs tracking-[0.2em] font-medium text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-white to-pink-300 px-4">
          {text}
        </span>
      </motion.div>
    </div>
  );
}
