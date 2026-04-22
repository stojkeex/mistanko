import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useSpring, useTransform } from "framer-motion";
import { FaInstagram, FaTiktok, FaChevronLeft, FaChevronRight, FaXmark, FaHeart, FaUsers } from "react-icons/fa6";
import { IoDiamond } from "react-icons/io5";
import avatarImg from "@assets/IMG_0846_1776857871838.png";
import img0488 from "@assets/IMG_0488_1776857871838.jpeg";
import img0471 from "@assets/IMG_0471_1776857871838.jpeg";
import img0338 from "@assets/IMG_0338_1776857871838.jpeg";
import img0346 from "@assets/IMG_0346_1776857871838.jpeg";
import img0330 from "@assets/IMG_0330_1776857871838.jpeg";
import img0327 from "@assets/IMG_0327_1776857871838.jpeg";
import img0304 from "@assets/IMG_0304_1776857871838.jpeg";
import img0310 from "@assets/IMG_0310_1776857871838.jpeg";
import img0104 from "@assets/IMG_0104_1776857871838.jpeg";
import img0161 from "@assets/IMG_0161_1776857871838.jpeg";
import img0294 from "@assets/IMG_0294_1776857871838.jpeg";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useGetSocialStats, getGetSocialStatsQueryKey } from "@workspace/api-client-react";

function AnimatedNumber({ value }: { value: number | null | undefined }) {
  const safe = typeof value === "number" && !Number.isNaN(value) ? value : 0;
  const spring = useSpring(safe, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => {
    if (current >= 1000000) return (current / 1000000).toFixed(2) + "M";
    if (current >= 1000) return (current / 1000).toFixed(1) + "K";
    return Math.round(current).toString();
  });

  useEffect(() => {
    spring.set(safe);
  }, [spring, safe]);

  if (value == null) return <span className="text-white/40">—</span>;
  return <motion.span>{display}</motion.span>;
}

function timeAgo(iso: string | undefined): string {
  if (!iso) return "syncing…";
  const diff = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diff < 5) return "just now";
  if (diff < 60) return `${diff}s ago`;
  const m = Math.floor(diff / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  return `${h}h ago`;
}

const gallery = [
  img0488, img0471, img0338, img0346, img0330, img0327,
  img0304, img0310, img0104, img0161, img0294
];

export default function Home() {
  const social = useGetSocialStats({
    query: {
      queryKey: getGetSocialStatsQueryKey(),
      refetchInterval: 30_000,
      refetchOnWindowFocus: true,
      staleTime: 15_000,
    },
  });
  const stats = social.data;

  const [, forceTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => forceTick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handlePrev = useCallback((e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + gallery.length) % gallery.length);
    }
  }, [selectedIndex]);

  const handleNext = useCallback((e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % gallery.length);
    }
  }, [selectedIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-pink-600/10 blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.5, 1], x: [0, -100, 0], y: [0, 100, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-rose-600/10 blur-[120px]"
        />
      </div>

      <main className="relative z-10 max-w-3xl mx-auto px-6 py-12 flex flex-col gap-12 items-center">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center space-y-6"
        >
          <div className="relative group">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-700" />
            <img 
              src={avatarImg} 
              alt="Mistanko" 
              className="relative w-40 h-40 md:w-48 md:h-48 object-cover rounded-full border-2 border-white/10 shadow-2xl z-10"
            />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-pink-200" style={{ fontFamily: 'Syne, sans-serif' }}>
              Mistanko
            </h1>
            <p className="text-lg md:text-xl text-white/60 font-light tracking-wide max-w-md mx-auto">
              Luxury lifestyle, exclusive content & unfiltered moments.
            </p>
          </div>
        </motion.section>

        {/* Links Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-md space-y-4"
        >
          <a href="https://www.fanvue.com/mistanko" target="_blank" rel="noreferrer" className="block">
            <div className="glass group relative overflow-hidden rounded-2xl p-4 flex items-center justify-between transition-all duration-500 hover:scale-[1.02] hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,20,147,0.3)] hover:border-pink-500/30">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex items-center gap-4 z-10">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-pink-400 group-hover:text-pink-300 transition-colors">
                  <IoDiamond size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-lg group-hover:text-white transition-colors">Fanvue • Exclusive</span>
                  <span className="text-sm text-pink-400/80 group-hover:text-pink-300 transition-colors">Unlock VIP Access</span>
                </div>
              </div>
            </div>
          </a>

          <a href="https://www.instagram.com/mistanko" target="_blank" rel="noreferrer" className="block">
            <div className="glass group relative overflow-hidden rounded-2xl p-4 flex items-center gap-4 transition-all duration-500 hover:scale-[1.02] hover:bg-white/10 hover:border-white/20">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/70 group-hover:text-white transition-colors">
                <FaInstagram size={24} />
              </div>
              <span className="font-semibold text-lg text-white/90 group-hover:text-white transition-colors">Instagram</span>
            </div>
          </a>

          <a href="https://www.tiktok.com/@mistanko" target="_blank" rel="noreferrer" className="block">
            <div className="glass group relative overflow-hidden rounded-2xl p-4 flex items-center gap-4 transition-all duration-500 hover:scale-[1.02] hover:bg-white/10 hover:border-white/20">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/70 group-hover:text-white transition-colors">
                <FaTiktok size={24} />
              </div>
              <span className="font-semibold text-lg text-white/90 group-hover:text-white transition-colors">TikTok</span>
            </div>
          </a>
        </motion.section>

        {/* Stats Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full glass rounded-3xl p-6 md:p-8 space-y-6"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-xl font-bold tracking-tight text-white/90" style={{ fontFamily: 'Syne, sans-serif' }}>Live Status</h2>
            <div className="flex items-center gap-2 text-xs font-medium text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/20">
              <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
              LIVE
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            
            {/* Instagram Stats */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <FaInstagram size={16} /> <span>Instagram</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/40 uppercase tracking-widest mb-1 flex items-center gap-1"><FaUsers /> Followers</span>
                  <span className="text-xl font-bold text-white tracking-tight">
                    <AnimatedNumber value={stats?.instagram.followers} />
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/40 uppercase tracking-widest mb-1 flex items-center gap-1"><FaHeart /> Posts</span>
                  <span className="text-xl font-bold text-white tracking-tight">
                    <AnimatedNumber value={stats?.instagram.videos} />
                  </span>
                </div>
              </div>
            </div>

            {/* TikTok Stats */}
            <div className="flex flex-col gap-3 md:border-l md:border-white/10 md:pl-8">
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <FaTiktok size={16} /> <span>TikTok</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/40 uppercase tracking-widest mb-1 flex items-center gap-1"><FaUsers /> Followers</span>
                  <span className="text-xl font-bold text-white tracking-tight">
                    <AnimatedNumber value={stats?.tiktok.followers} />
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/40 uppercase tracking-widest mb-1 flex items-center gap-1"><FaHeart /> Likes</span>
                  <span className="text-xl font-bold text-white tracking-tight">
                    <AnimatedNumber value={stats?.tiktok.likes} />
                  </span>
                </div>
              </div>
            </div>

            {/* Fanvue Stats */}
            <div className="flex flex-col gap-3 md:border-l md:border-white/10 md:pl-8">
              <div className="flex items-center gap-2 text-pink-400/80 text-sm">
                <IoDiamond size={16} /> <span>Fanvue</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-pink-400/50 uppercase tracking-widest mb-1">Exclusive</span>
                <a
                  href="https://www.fanvue.com/mistanko"
                  target="_blank"
                  rel="noreferrer"
                  className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-300 tracking-tight hover:opacity-80 transition-opacity"
                >
                  Unlock
                </a>
              </div>
            </div>

          </div>
          <div className="text-center text-[10px] text-white/30 uppercase tracking-widest pt-2">
            {social.isError ? "Sync failed — retrying" : `Updated ${timeAgo(stats?.updatedAt)}`}
          </div>
        </motion.section>

        {/* Gallery Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="w-full space-y-6"
        >
          <h2 className="text-2xl font-bold tracking-tight text-white/90 text-center" style={{ fontFamily: 'Syne, sans-serif' }}>Gallery</h2>
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {gallery.map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.05 }}
                className="relative group overflow-hidden rounded-xl cursor-pointer break-inside-avoid"
                onClick={() => setSelectedIndex(i)}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                <img 
                  src={img} 
                  alt="Gallery" 
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" 
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Footer */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="w-full pt-12 pb-6 flex flex-col items-center gap-6"
        >
          <div className="flex gap-6">
            <a href="https://www.instagram.com/mistanko" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors">
              <FaInstagram size={20} />
            </a>
            <a href="https://www.tiktok.com/@mistanko" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors">
              <FaTiktok size={20} />
            </a>
            <a href="https://www.fanvue.com/mistanko" target="_blank" rel="noreferrer" className="text-white/40 hover:text-pink-400 transition-colors">
              <IoDiamond size={20} />
            </a>
          </div>
          <p className="text-xs text-white/30 tracking-widest">
            © MISTANKO {new Date().getFullYear()}
          </p>
        </motion.footer>

      </main>

      {/* Lightbox Modal */}
      <Dialog open={selectedIndex !== null} onOpenChange={(open) => !open && setSelectedIndex(null)}>
        <DialogContent className="max-w-[100vw] h-[100dvh] p-0 bg-black/95 border-none shadow-none focus:outline-none flex items-center justify-center m-0 rounded-none overflow-hidden">
          <DialogTitle className="sr-only">Image Gallery</DialogTitle>
          <DialogDescription className="sr-only">Full screen view of Mistanko gallery image</DialogDescription>
          
          {/* Close Button */}
          <button 
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 z-50 p-3 text-white/60 hover:text-white bg-black/20 hover:bg-black/40 rounded-full transition-all"
          >
            <FaXmark size={24} />
          </button>

          {/* Prev/Next Buttons */}
          <button 
            onClick={handlePrev}
            className="absolute left-4 z-50 p-4 text-white/60 hover:text-white hover:scale-110 transition-all"
          >
            <FaChevronLeft size={32} />
          </button>

          <button 
            onClick={handleNext}
            className="absolute right-4 z-50 p-4 text-white/60 hover:text-white hover:scale-110 transition-all"
          >
            <FaChevronRight size={32} />
          </button>

          <AnimatePresence mode="wait">
            {selectedIndex !== null && (
              <motion.div 
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative flex items-center justify-center w-full h-full p-4 md:p-12"
                onClick={() => setSelectedIndex(null)}
              >
                <img 
                  src={gallery[selectedIndex]} 
                  alt="Expanded gallery view" 
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>

    </div>
  );
}