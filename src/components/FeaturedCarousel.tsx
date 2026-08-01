import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { ALL_COLLECTIONS_META } from '../data/products';

interface FeaturedCarouselProps {
  onSelectCollection: (collectionName: string) => void;
}

export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({ onSelectCollection }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const amount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-[#FAF9F6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C19A6B] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Style Collectives</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-light text-[#121212]">
              Explore 25 Signature Aesthetics
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full border border-[#D7CFC2] hover:bg-[#EAE4D7] transition-colors cursor-pointer"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-4 h-4 text-[#121212]" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full border border-[#D7CFC2] hover:bg-[#EAE4D7] transition-colors cursor-pointer"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-4 h-4 text-[#121212]" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-6 cursor-grab active:cursor-grabbing"
        >
          {ALL_COLLECTIONS_META.map((col) => (
            <div
              key={col.id}
              onClick={() => onSelectCollection(col.name)}
              className="flex-shrink-0 w-[280px] sm:w-[340px] group relative rounded-2xl overflow-hidden bg-[#121212] aspect-[3/4] shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              {/* Background Image with Zoom */}
              <img
                src={col.cover}
                alt={col.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out opacity-85 group-hover:opacity-100"
              />

              {/* Glass Overlay Card */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6 flex flex-col justify-end text-[#FAF9F6]">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C19A6B] font-semibold mb-1">
                  Collection Archetype
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl font-normal leading-tight mb-2">
                  {col.name}
                </h3>
                <p className="text-xs text-gray-300 line-clamp-2 font-light leading-relaxed mb-4">
                  {col.tagline}
                </p>
                <div className="flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-[#FAF9F6] group-hover:text-[#C19A6B] transition-colors">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
