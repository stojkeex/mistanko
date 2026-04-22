import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShareNodes, FaCheck } from 'react-icons/fa6';

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <motion.button
      onClick={handleShare}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed top-6 right-6 z-50 glass rounded-full px-4 py-2 flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 hover:border-pink-500/30 transition-colors shadow-lg"
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.div
            key="check"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="flex items-center gap-2 text-pink-400"
          >
            <FaCheck size={14} />
            <span>Copied</span>
          </motion.div>
        ) : (
          <motion.div
            key="share"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="flex items-center gap-2"
          >
            <FaShareNodes size={14} />
            <span>Share</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
