import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Play, Pause, Sparkles } from 'lucide-react';

interface Slide {
  id: string;
  season: string;
  title: string;
  subtitle: string;
  tagline: string;
  image: string;
  ctaText: string;
  targetView: string;
  targetParam?: string;
}

const HERO_SLIDES: Slide[] = [
  {
    id: 'slide-1',
    season: 'Autumn / Winter Campaign 2026',
    title: 'THE ART OF SILENT PRESENCE',
    subtitle: 'Crafted in 100% Mongolian Cashmere and Structured Melton Wool',
    tagline: 'Effortless Style. Personal Presence.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1920&auto=format&fit=crop',
    ctaText: 'Discover Campaign',
    targetView: 'collections',
    targetParam: 'Old Money'
  },
  {
    id: 'slide-2',
    season: 'Resort & Eveningwear 2026',
    title: 'FLUID SILK & UNBRANDED LUXURY',
    subtitle: 'Hand-Draped Crepe de Chine, Sculptural 18K Gold, and Italian Crescent Nappa',
    tagline: 'Wear the Vibe.',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1920&auto=format&fit=crop',
    ctaText: 'Explore Riviera Eveningwear',
    targetView: 'shop',
    targetParam: 'clothing'
  },
  {
    id: 'slide-3',
    season: 'AI Personalization Engine',
    title: 'YOUR AI STYLE DNA',
    subtitle: 'Upload your selfie or moodboard to instantly adapt the homepage and product feeds',
    tagline: 'Personalized to your silhouette and luxury archetype',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1920&auto=format&fit=crop',
    ctaText: 'Analyze My Style DNA',
    targetView: 'style-dna'
  }
];

interface HeroSlideshowProps {
  onNavigate: (view: string, param?: string) => void;
  onOpenStyleDna: () => void;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({ onNavigate, onOpenStyleDna }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      }, 6000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <section className="relative w-full h-[88vh] min-h-[600px] max-h-[900px] bg-[#121212] overflow-hidden select-none">
      {/* Background Image Slideshow with Ken Burns Effect */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle Editorial Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Slide Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-6 lg:px-12 flex flex-col justify-between py-12 md:py-16 text-[#FAF9F6]">
        {/* Top Tagline / Season */}
        <div className="flex items-center justify-between">
          <motion.div
            key={`season-${currentSlide.id}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-[10px] md:text-xs uppercase tracking-[0.25em] font-medium"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C19A6B]" />
            <span>{currentSlide.season}</span>
          </motion.div>

          <button
            onClick={onOpenStyleDna}
            className="hidden sm:flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/30 text-xs font-semibold uppercase tracking-widest transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C19A6B]" />
            <span>AI Personalization</span>
          </button>
        </div>

        {/* Center Editorial Headlines */}
        <div className="max-w-3xl space-y-4">
          <motion.p
            key={`tagline-${currentSlide.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xs md:text-sm font-display tracking-[0.3em] uppercase text-[#C19A6B] font-semibold"
          >
            {currentSlide.tagline}
          </motion.p>

          <motion.h1
            key={`title-${currentSlide.id}`}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-editorial text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[0.95]"
          >
            {currentSlide.title}
          </motion.h1>

          <motion.p
            key={`subtitle-${currentSlide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-sm md:text-base text-gray-200 font-light max-w-xl leading-relaxed"
          >
            {currentSlide.subtitle}
          </motion.p>

          <motion.div
            key={`cta-${currentSlide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="pt-4 flex flex-wrap items-center gap-4"
          >
            {currentSlide.targetView === 'style-dna' ? (
              <button
                onClick={onOpenStyleDna}
                className="bg-[#FAF9F6] text-[#121212] hover:bg-[#EAE7DC] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] transition-all transform hover:scale-105 shadow-xl flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C19A6B]" />
                <span>{currentSlide.ctaText}</span>
              </button>
            ) : (
              <button
                onClick={() => onNavigate(currentSlide.targetView, currentSlide.targetParam)}
                className="bg-[#FAF9F6] text-[#121212] hover:bg-[#EAE7DC] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] transition-all transform hover:scale-105 shadow-xl cursor-pointer"
              >
                {currentSlide.ctaText}
              </button>
            )}

            <button
              onClick={() => onNavigate('shop')}
              className="border border-white/40 hover:bg-white/10 text-[#FAF9F6] px-6 py-3.5 rounded-full text-xs font-medium uppercase tracking-[0.2em] backdrop-blur-xs transition-all cursor-pointer"
            >
              View Full Catalog
            </button>
          </motion.div>
        </div>

        {/* Bottom Slide Navigation Controls & Progress */}
        <div className="flex items-center justify-between border-t border-white/15 pt-4">
          {/* Progress Indicators */}
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentIndex(idx)}
                className="group relative py-2 cursor-pointer"
                aria-label={`Go to slide ${idx + 1}`}
              >
                <div
                  className={`h-0.5 rounded-full transition-all duration-500 ${
                    currentIndex === idx ? 'w-12 bg-[#C19A6B]' : 'w-5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Autoplay & Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-full border border-white/20 hover:bg-white/10 text-white transition-colors cursor-pointer"
              title={isPlaying ? 'Pause Slideshow' : 'Play Slideshow'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={goToPrev}
              className="p-2 rounded-full border border-white/20 hover:bg-white/10 text-white transition-colors cursor-pointer"
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={goToNext}
              className="p-2 rounded-full border border-white/20 hover:bg-white/10 text-white transition-colors cursor-pointer"
              aria-label="Next slide"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
