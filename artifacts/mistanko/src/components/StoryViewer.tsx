import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaXmark, FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import avatarImg from '@assets/IMG_0846_1776857871838.png';

interface Story {
  id: string;
  image: string;
  label: string;
  timeAgo: string;
}

interface StoryViewerProps {
  stories: Story[];
  initialIndex: number;
  onClose: () => void;
}

const STORY_DURATION = 5000;

export function StoryViewer({ stories, initialIndex, onClose }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const lastUpdateRef = useRef<number>(Date.now());
  const requestRef = useRef<number>();

  const handleNext = useCallback(() => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setProgress(0);
    } else {
      setCurrentIndex(0); // loop back
      setProgress(0);
    }
  }, [currentIndex, stories.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setProgress(0);
    } else {
      setCurrentIndex(stories.length - 1);
      setProgress(0);
    }
  }, [currentIndex, stories.length]);

  const animate = useCallback(() => {
    const now = Date.now();
    const dt = now - lastUpdateRef.current;
    
    if (!isPaused) {
      setProgress(prev => {
        const next = prev + (dt / STORY_DURATION) * 100;
        if (next >= 100) {
          handleNext();
          return 0;
        }
        return next;
      });
    }
    
    lastUpdateRef.current = now;
    requestRef.current = requestAnimationFrame(animate);
  }, [isPaused, handleNext]);

  useEffect(() => {
    lastUpdateRef.current = Date.now();
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [animate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext, onClose]);

  return (
    <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center overflow-hidden">
      {/* Progress Bars */}
      <div className="absolute top-0 left-0 right-0 z-50 p-4 flex gap-1.5 md:gap-2 max-w-lg mx-auto w-full">
        {stories.map((story, i) => (
          <div key={story.id} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white rounded-full"
              initial={{ width: 0 }}
              animate={{ 
                width: i < currentIndex ? "100%" : i === currentIndex ? `${progress}%` : "0%" 
              }}
              transition={{ duration: 0.1, ease: "linear" }}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-8 left-0 right-0 z-50 px-4 flex items-center justify-between max-w-lg mx-auto w-full">
        <div className="flex items-center gap-3">
          <img src={avatarImg} alt="Mistanko" className="w-8 h-8 rounded-full object-cover border border-white/20" />
          <div className="text-white text-sm font-medium drop-shadow-md">
            Mistanko <span className="opacity-60 font-normal ml-1 text-xs">• {stories[currentIndex].timeAgo}</span>
          </div>
        </div>
        <button onClick={onClose} className="p-2 text-white/80 hover:text-white transition-colors">
          <FaXmark size={24} />
        </button>
      </div>

      {/* Navigation Zones */}
      <div 
        className="absolute inset-y-0 left-0 w-1/3 z-40" 
        onClick={handlePrev}
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      />
      <div 
        className="absolute inset-y-0 right-0 w-2/3 z-40" 
        onClick={handleNext}
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      />

      {/* Image Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.2 }}
          className="w-full h-full max-w-lg mx-auto relative flex items-center justify-center bg-black md:rounded-xl md:my-12 overflow-hidden"
        >
          <img 
            src={stories[currentIndex].image} 
            alt={stories[currentIndex].label}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
