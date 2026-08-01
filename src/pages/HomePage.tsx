import React from 'react';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { ProductCard } from '../components/ProductCard';
import { Product, StyleProfile } from '../types';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Eye } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journal';

interface HomePageProps {
  products: Product[];
  styleProfile: StyleProfile | null;
  onNavigate: (view: string, param?: string) => void;
  onOpenStyleDna: () => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onBuildOutfit: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAddToCart?: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  styleProfile,
  onNavigate,
  onOpenStyleDna,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onBuildOutfit,
  onSelectProduct,
  onQuickAddToCart,
}) => {
  // Reorder products based on AI Style DNA if present!
  const displayProducts = React.useMemo(() => {
    if (!styleProfile || !styleProfile.favoriteCollections?.length) {
      return products;
    }
    const matched = products.filter((p) =>
      p.styleCollections.some((s) => styleProfile.favoriteCollections.includes(s))
    );
    const remaining = products.filter(
      (p) => !p.styleCollections.some((s) => styleProfile.favoriteCollections.includes(s))
    );
    return [...matched, ...remaining];
  }, [products, styleProfile]);

  const bestsellers = displayProducts.filter((p) => p.isBestseller).slice(0, 4);

  return (
    <div className="space-y-16">
      {/* Hero Slideshow */}
      <HeroSlideshow onNavigate={onNavigate} onOpenStyleDna={onOpenStyleDna} />

      {/* AI Persona Personalized Banner if user created a profile */}
      {styleProfile && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 md:p-8 bg-[#121212] text-[#FAF9F6] rounded-3xl border border-[#C19A6B]/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C19A6B] font-bold">
                <Sparkles className="w-4 h-4" />
                <span>AI Style DNA Active • Personalized Feed</span>
              </div>
              <h2 className="font-editorial text-3xl font-light">
                Welcome, {styleProfile.archetype}
              </h2>
              <p className="text-xs text-gray-300 font-light max-w-2xl leading-relaxed">
                "{styleProfile.tagline}" — Your feed and product recommendations have been customized for your preferred palette and luxury silhouette.
              </p>
            </div>

            <button
              onClick={onOpenStyleDna}
              className="bg-[#C19A6B] hover:bg-[#a88255] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors flex-shrink-0 cursor-pointer"
            >
              Modify DNA Profile
            </button>
          </div>
        </section>
      )}

      {/* Featured 25 Collections Carousel */}
      <FeaturedCarousel
        onSelectCollection={(colName) => onNavigate('shop', colName)}
      />

      {/* Category Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C19A6B]">
            Craftsmanship Departments
          </span>
          <h2 className="font-editorial text-4xl font-light text-[#121212]">
            Curated Category Showcases
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Outerwear & Knitwear',
              category: 'clothing',
              image:
                'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop',
              desc: 'Mongolian cashmere, French linen, and virgin wool tailoring.',
            },
            {
              title: 'Luxury Footwear',
              category: 'sneakers',
              image:
                'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop',
              desc: 'Handcrafted full-grain Italian calfskin and suede trainers.',
            },
            {
              title: 'Extrait Fragrances',
              category: 'perfume',
              image:
                'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop',
              desc: 'Smoked vanilla, Florentine iris, and Tuscan suede notes.',
            },
            {
              title: 'Leathergoods & Jewelry',
              category: 'accessories',
              image:
                'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop',
              desc: 'Italian crescent lambskin and 18K vermeil gold curves.',
            },
          ].map((cat, idx) => (
            <div
              key={idx}
              onClick={() => onNavigate('shop', cat.category)}
              className="group relative h-96 rounded-2xl overflow-hidden bg-[#121212] cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={cat.image}
                alt={cat.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-6 flex flex-col justify-end text-white">
                <h3 className="font-editorial text-2xl font-light mb-1">
                  {cat.title}
                </h3>
                <p className="text-xs text-gray-300 font-light mb-4 leading-relaxed">
                  {cat.desc}
                </p>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-[#C19A6B]">
                  <span>Explore Department</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bestsellers Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C19A6B] block mb-2">
              Curated Favorites
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-light text-[#121212]">
              Icons of Effortless Presence
            </h2>
          </div>

          <button
            onClick={() => onNavigate('shop')}
            className="text-xs font-bold uppercase tracking-widest text-[#121212] hover:text-[#C19A6B] flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              isWishlisted={wishlistIds.includes(prod.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
              onBuildOutfit={onBuildOutfit}
              onSelectProduct={onSelectProduct}
              onQuickAddToCart={onQuickAddToCart}
            />
          ))}
        </div>
      </section>

      {/* "Wear the Vibe" Editorial Manifesto Section */}
      <section className="bg-[#121212] text-[#FAF9F6] py-24 my-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#C19A6B] block">
              AURACLUB Manifesto
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl font-light leading-tight">
              "WEAR THE VIBE."
            </h2>
            <p className="text-sm sm:text-base font-light text-gray-300 leading-relaxed max-w-xl">
              Fashion is not a costume you put on to impress the world — it is the quiet resonance of how you move through it. When garments are built with uncompromised fiber density and exact silhouette engineering, confidence becomes effortless.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('about')}
                className="bg-[#FAF9F6] text-[#121212] hover:bg-[#EAE7DC] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] transition-all cursor-pointer"
              >
                Read Brand Story
              </button>
              <button
                onClick={onOpenStyleDna}
                className="border border-white/30 hover:bg-white/10 text-white px-6 py-3.5 rounded-full text-xs font-medium uppercase tracking-[0.2em] transition-all flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C19A6B]" />
                <span>Test AI Style DNA</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
              alt="Editorial Manifesto"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Journal Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C19A6B] block mb-2">
              Editorial Fashion Journal
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-light text-[#121212]">
              Stories on Presence & Craft
            </h2>
          </div>
          <button
            onClick={() => onNavigate('journal')}
            className="text-xs font-bold uppercase tracking-widest text-[#121212] hover:text-[#C19A6B] flex items-center gap-2 cursor-pointer"
          >
            <span>All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <div
              key={article.id}
              onClick={() => onNavigate('journal')}
              className="p-6 bg-white rounded-2xl border border-[#EAE7DC] hover:border-[#121212] transition-all cursor-pointer group shadow-xs space-y-4"
            >
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#F5F3EE]">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#C19A6B] font-bold block">
                {article.category} • {article.readTime}
              </span>
              <h3 className="font-editorial text-2xl font-normal text-[#121212] group-hover:text-[#C19A6B] transition-colors">
                {article.title}
              </h3>
              <p className="text-xs text-gray-600 font-light line-clamp-2">
                {article.excerpt}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
