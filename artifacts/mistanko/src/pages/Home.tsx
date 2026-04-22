import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useSpring, useTransform, useScroll, useMotionValue } from "framer-motion";
import { FaInstagram, FaTiktok, FaChevronLeft, FaChevronRight, FaXmark, FaHeart, FaUsers, FaUpRightAndDownLeftFromCenter } from "react-icons/fa6";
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

import { IntroOverlay } from "@/components/IntroOverlay";
import { StoryViewer } from "@/components/StoryViewer";
import { ShareButton } from "@/components/ShareButton";
import { Marquee } from "@/components/Marquee";
import { ParticleField } from "@/components/ParticleField";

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

const storyData = [
  { id: '1', image: img0488, label: 'Glow', timeAgo: '2h' },
  { id: '2', image: img0471, label: 'Drive', timeAgo: '5h' },
  { id: '3', image: img0338, label: 'Glam', timeAgo: '12h' },
  { id: '4', image: img0346, label: 'Gym', timeAgo: '1d' },
  { id: '5', image: img0330, label: 'Cozy', timeAgo: '2d' },
  { id: '6', image: img0327, label: 'Night', timeAgo: '3d' },
  { id: '7', image: img0304, label: 'Bunny', timeAgo: '1w' },
  { id: '8', image: img0104, label: 'Pink', timeAgo: '1w' },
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
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);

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

  // Scroll animations
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, 200]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.8]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  // 3D Tilt for Hero Avatar
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      <IntroOverlay />
      <ParticleField />
      <ShareButton />

      {/* Animated Background Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div
          style={{ y: y1 }}
          animate={{ scale: [1, 1.2, 1], x: [0, 100, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-pink-600/10 blur-[100px]"
        />
        <motion.div
          style={{ y: y2 }}
          animate={{ scale: [1, 1.5, 1], x: [0, -100, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-rose-600/10 blur-[120px]"
        />
      </div>

      <main className="relative z-10 mx-auto pb-12 flex flex-col items-center">
        
        {/* Hero Section */}
        <motion.section 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="flex flex-col items-center text-center space-y-6 pt-16 pb-8 px-6 w-full max-w-3xl"
        >
          <div 
            className="relative group perspective-1000"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.div 
              style={{ rotateX, rotateY }}
              className="relative rounded-full border-2 border-white/20 shadow-2xl transform-style-3d p-1"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-700" />
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(255,20,147,0.5)] z-20 pointer-events-none mix-blend-overlay" />
              <img 
                src={avatarImg} 
                alt="Mistanko" 
                className="relative w-40 h-40 md:w-48 md:h-48 object-cover rounded-full z-10"
              />
            </motion.div>
          </div>
          
          <div className="space-y-1">
            <h1 className="text-5xl md:text-7xl tracking-[0.15em] text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-pink-200 uppercase" style={{ fontFamily: 'Italiana, serif' }}>
              Mistanko
            </h1>
            <p className="text-sm md:text-base text-pink-200/60 font-light tracking-[0.2em] max-w-md mx-auto uppercase">
              Exclusive Access
            </p>
          </div>
        </motion.section>

        {/* Stories Row */}
        <section className="w-full max-w-3xl px-4 md:px-6 mb-10 overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing">
          <div className="flex gap-4 md:gap-6 min-w-max pb-4 px-2">
            {storyData.map((story, idx) => (
              <div 
                key={story.id} 
                className="flex flex-col items-center gap-2 group cursor-pointer"
                onClick={() => setActiveStoryIndex(idx)}
              >
                <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full p-[2px] bg-gradient-to-tr from-pink-500 via-rose-400 to-purple-500 group-hover:scale-105 transition-transform duration-300">
                  <div className="w-full h-full rounded-full border-2 border-black overflow-hidden bg-black">
                    <img src={story.image} alt={story.label} className="w-full h-full object-cover" />
                  </div>
                </div>
                <span className="text-[10px] md:text-xs text-white/70 font-medium tracking-wider group-hover:text-white transition-colors">
                  {story.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <div className="w-full max-w-3xl px-6 flex flex-col gap-12 items-center">
          
          {/* Latest Drop Card */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="w-full"
          >
            <div className="w-full flex items-center gap-4 mb-6">
              <h2 className="text-xs font-semibold tracking-[0.2em] text-white/50 uppercase whitespace-nowrap">Latest Drop</h2>
              <div className="hairline-divider" />
            </div>
            
            <a href="https://www.instagram.com/mistanko" target="_blank" rel="noreferrer" className="block w-full">
              <div className="glass group relative overflow-hidden rounded-3xl transition-all duration-700 hover:scale-[1.01] hover:shadow-[0_0_40px_rgba(255,20,147,0.2)] hover:border-pink-500/30">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />
                <img src={img0488} alt="Latest Drop" className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-700" />
                
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <div className="bg-pink-500 text-white text-[10px] font-bold px-2 py-1 rounded tracking-wider animate-pulse shadow-[0_0_10px_rgba(255,20,147,0.5)]">
                    NEW
                  </div>
                  <span className="text-xs text-white/80 shadow-black drop-shadow-md">2h ago</span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                  <div className="space-y-1">
                    <p className="text-white font-medium text-lg md:text-xl drop-shadow-md">POV: We're on a late night drive 🏎️✨</p>
                    <p className="text-pink-200/80 text-sm">Exclusive set dropping now.</p>
                  </div>
                  <button className="bg-white text-black px-5 py-2 rounded-full font-semibold text-sm hover:bg-pink-100 transition-colors shadow-lg whitespace-nowrap">
                    View on Instagram
                  </button>
                </div>
              </div>
            </a>
          </motion.section>

          {/* Links Section */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-md space-y-4"
          >
            <a href="https://www.fanvue.com/mistanko" target="_blank" rel="noreferrer" className="block">
              <div className="glass group relative overflow-hidden rounded-2xl p-4 flex items-center justify-between transition-all duration-500 hover:scale-[1.02] hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,20,147,0.3)] hover:border-pink-500/50">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-white/20 group-hover:bg-pink-400 group-hover:shadow-[0_0_10px_#f472b6] transition-all" />
                <div className="flex items-center gap-4 z-10 pl-2">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-pink-400 group-hover:text-pink-300 group-hover:scale-110 transition-all">
                    <IoDiamond size={24} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-semibold text-lg tracking-wide group-hover:text-white transition-colors">Fanvue • VIP</span>
                    <span className="text-sm text-pink-400/80 group-hover:text-pink-300 transition-colors">Unlock the Vault</span>
                  </div>
                </div>
              </div>
            </a>

            <a href="https://www.instagram.com/mistanko" target="_blank" rel="noreferrer" className="block">
              <div className="glass group relative overflow-hidden rounded-2xl p-4 flex items-center gap-4 transition-all duration-500 hover:scale-[1.02] hover:bg-white/10 hover:border-white/30">
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-white/10 group-hover:bg-white/50 transition-colors" />
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/70 group-hover:text-white transition-colors ml-2">
                  <FaInstagram size={24} />
                </div>
                <span className="font-semibold text-lg text-white/90 tracking-wide group-hover:text-white transition-colors">Instagram</span>
              </div>
            </a>

            <a href="https://www.tiktok.com/@mistanko" target="_blank" rel="noreferrer" className="block">
              <div className="glass group relative overflow-hidden rounded-2xl p-4 flex items-center gap-4 transition-all duration-500 hover:scale-[1.02] hover:bg-white/10 hover:border-white/30">
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-white/10 group-hover:bg-white/50 transition-colors" />
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/70 group-hover:text-white transition-colors ml-2">
                  <FaTiktok size={24} />
                </div>
                <span className="font-semibold text-lg text-white/90 tracking-wide group-hover:text-white transition-colors">TikTok</span>
              </div>
            </a>
          </motion.section>

          {/* Marquee Break */}
          <div className="w-full pt-8 pb-4">
            <Marquee />
          </div>

          {/* Stats Section */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full glass rounded-3xl p-6 md:p-8 space-y-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="text-sm font-semibold tracking-[0.2em] text-white/50 uppercase">Live Status</h2>
              <div className="flex items-center gap-2 text-xs font-medium text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/20">
                <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                LIVE
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8">
              
              {/* Instagram Stats */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <FaInstagram size={16} /> <span>Instagram</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col group">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest mb-1 flex items-center gap-1"><FaUsers /> Followers</span>
                    <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-200 tracking-tighter drop-shadow-lg group-hover:scale-105 transition-transform origin-left">
                      <AnimatedNumber value={stats?.instagram.followers} />
                    </span>
                  </div>
                  <div className="flex flex-col group">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest mb-1 flex items-center gap-1"><FaHeart /> Posts</span>
                    <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-200 tracking-tighter drop-shadow-lg group-hover:scale-105 transition-transform origin-left">
                      <AnimatedNumber value={stats?.instagram.videos} />
                    </span>
                  </div>
                </div>
              </div>

              {/* TikTok Stats */}
              <div className="flex flex-col gap-4 md:border-l md:border-white/10 md:pl-8">
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <FaTiktok size={16} /> <span>TikTok</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col group">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest mb-1 flex items-center gap-1"><FaUsers /> Followers</span>
                    <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-200 tracking-tighter drop-shadow-lg group-hover:scale-105 transition-transform origin-left">
                      <AnimatedNumber value={stats?.tiktok.followers} />
                    </span>
                  </div>
                  <div className="flex flex-col group">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest mb-1 flex items-center gap-1"><FaHeart /> Likes</span>
                    <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-200 tracking-tighter drop-shadow-lg group-hover:scale-105 transition-transform origin-left">
                      <AnimatedNumber value={stats?.tiktok.likes} />
                    </span>
                  </div>
                </div>
              </div>

              {/* Fanvue Stats */}
              <div className="flex flex-col gap-4 md:border-l md:border-white/10 md:pl-8">
                <div className="flex items-center gap-2 text-pink-400/80 text-sm">
                  <IoDiamond size={16} /> <span>Fanvue</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-pink-400/50 uppercase tracking-widest mb-1">Exclusive</span>
                  <a
                    href="https://www.fanvue.com/mistanko"
                    target="_blank"
                    rel="noreferrer"
                    className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-300 tracking-tighter hover:opacity-80 transition-opacity drop-shadow-[0_0_10px_rgba(255,20,147,0.3)]"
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
            className="w-full mt-8"
          >
            <div className="w-full flex items-center gap-4 mb-8">
              <div className="hairline-divider" />
              <h2 className="text-xs font-semibold tracking-[0.2em] text-white/50 uppercase whitespace-nowrap">Gallery</h2>
              <div className="hairline-divider" />
            </div>
            
            <div className="columns-2 md:columns-3 gap-3 space-y-3">
              {gallery.map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="relative group overflow-hidden rounded-xl cursor-pointer break-inside-avoid border border-white/5 bg-white/5"
                  onClick={() => setSelectedIndex(i)}
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-pink-500/20 transition-colors duration-500 z-10 mix-blend-overlay" />
                  <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] z-10 pointer-events-none" />
                  
                  {/* Expand icon overlay */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-black/50 backdrop-blur-sm p-3 rounded-full text-white/90">
                      <FaUpRightAndDownLeftFromCenter size={16} />
                    </div>
                  </div>

                  <img 
                    src={img} 
                    alt="Gallery" 
                    className="w-full h-auto object-cover transform group-hover:scale-110 group-hover:-rotate-1 transition-all duration-700 ease-out" 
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
            className="w-full pt-16 pb-8 flex flex-col items-center gap-8 relative"
          >
            <div className="absolute top-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="flex gap-8">
              <a href="https://www.instagram.com/mistanko" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white hover:-translate-y-1 transition-all">
                <FaInstagram size={24} />
              </a>
              <a href="https://www.tiktok.com/@mistanko" target="_blank" rel="noreferrer" className="text-white/40 hover:text-white hover:-translate-y-1 transition-all">
                <FaTiktok size={24} />
              </a>
              <a href="https://www.fanvue.com/mistanko" target="_blank" rel="noreferrer" className="text-white/40 hover:text-pink-400 hover:-translate-y-1 transition-all">
                <IoDiamond size={24} />
              </a>
            </div>
            <p className="text-[10px] text-white/30 tracking-[0.3em] uppercase">
              © MISTANKO {new Date().getFullYear()} • ALL RIGHTS RESERVED
            </p>
          </motion.footer>

        </div>
      </main>

      {/* Story Viewer Modal */}
      {activeStoryIndex !== null && (
        <StoryViewer 
          stories={storyData} 
          initialIndex={activeStoryIndex} 
          onClose={() => setActiveStoryIndex(null)} 
        />
      )}

      {/* Lightbox Modal */}
      <Dialog open={selectedIndex !== null} onOpenChange={(open) => !open && setSelectedIndex(null)}>
        <DialogContent className="max-w-[100vw] h-[100dvh] p-0 bg-black/98 backdrop-blur-2xl border-none shadow-none focus:outline-none flex items-center justify-center m-0 rounded-none overflow-hidden">
          <DialogTitle className="sr-only">Image Gallery</DialogTitle>
          <DialogDescription className="sr-only">Full screen view of Mistanko gallery image</DialogDescription>
          
          <button 
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 z-50 p-3 text-white/60 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full transition-all"
          >
            <FaXmark size={20} />
          </button>

          <button 
            onClick={handlePrev}
            className="absolute left-4 md:left-8 z-50 p-4 text-white/60 hover:text-white hover:scale-110 transition-all"
          >
            <FaChevronLeft size={32} />
          </button>

          <button 
            onClick={handleNext}
            className="absolute right-4 md:right-8 z-50 p-4 text-white/60 hover:text-white hover:scale-110 transition-all"
          >
            <FaChevronRight size={32} />
          </button>

          <AnimatePresence mode="wait">
            {selectedIndex !== null && (
              <motion.div 
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                transition={{ duration: 0.3 }}
                className="relative flex items-center justify-center w-full h-full p-4 md:p-16"
                onClick={() => setSelectedIndex(null)}
              >
                <img 
                  src={gallery[selectedIndex]} 
                  alt="Expanded gallery view" 
                  className="max-w-full max-h-full object-contain rounded-xl shadow-2xl shadow-pink-500/10"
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
