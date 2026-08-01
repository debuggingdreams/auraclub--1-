import React, { useState, useMemo } from 'react';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { Filter, SlidersHorizontal, Search, RefreshCw, X, Sparkles, ChevronDown, Check } from 'lucide-react';
import { ALL_COLLECTIONS_META } from '../data/products';

interface ShopPageProps {
  products: Product[];
  initialCategory?: string;
  initialStyle?: string;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onBuildOutfit: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAddToCart?: (product: Product) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  initialCategory = 'all',
  initialStyle = 'all',
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onBuildOutfit,
  onSelectProduct,
  onQuickAddToCart,
}) => {
  // Primary Collections defined by user mandate
  const primaryCollections = [
    { id: 'all', label: 'All Items' },
    { id: 'new-arrivals', label: 'New Arrivals' },
    { id: 'best-sellers', label: 'Best Sellers' },
    { id: 'clothing', label: 'Clothing' },
    { id: 'sneakers', label: 'Sneakers' },
    { id: 'perfumes', label: 'Perfumes' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'men', label: 'Men' },
    { id: 'women', label: 'Women' },
    { id: 'unisex', label: 'Unisex' },
    { id: 'sale', label: 'Sale' },
  ];

  const [activeTab, setActiveTab] = useState<string>(initialCategory || 'all');
  const [selectedStyle, setSelectedStyle] = useState<string>(initialStyle || 'all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(1500);
  const [visibleCount, setVisibleCount] = useState<number>(24);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync state if initial props change
  React.useEffect(() => {
    if (initialCategory && initialCategory !== 'all') {
      setActiveTab(initialCategory);
    }
    if (initialStyle && initialStyle !== 'all') {
      setSelectedStyle(initialStyle);
    }
  }, [initialCategory, initialStyle]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Primary Collections Filter
      if (activeTab === 'new-arrivals' && !p.isNew) return false;
      if (activeTab === 'best-sellers' && !p.isBestseller) return false;
      if (activeTab === 'clothing' && p.category !== 'clothing') return false;
      if (activeTab === 'sneakers' && p.category !== 'sneakers') return false;
      if (activeTab === 'perfumes' && p.category !== 'perfume') return false;
      if (activeTab === 'accessories' && p.category !== 'accessories') return false;
      if (activeTab === 'men' && p.gender !== 'men' && p.gender !== 'unisex') return false;
      if (activeTab === 'women' && p.gender !== 'women' && p.gender !== 'unisex') return false;
      if (activeTab === 'unisex' && p.gender !== 'unisex') return false;
      if (activeTab === 'sale' && (!p.originalPrice || p.originalPrice <= p.price)) return false;

      // Style Collection Aesthetic Filter (Old Money, Gothic, Coquette, etc)
      if (
        selectedStyle !== 'all' &&
        !p.styleCollections.some((s) => s.toLowerCase() === selectedStyle.toLowerCase())
      ) {
        return false;
      }

      // Max Price
      if (p.price > maxPrice) return false;

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchBrand = p.brand.toLowerCase().includes(q);
        const matchTag = p.tags.some((t) => t.toLowerCase().includes(q));
        const matchSub = p.subcategory?.toLowerCase().includes(q);
        if (!matchName && !matchBrand && !matchTag && !matchSub) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0; // featured default
    });
  }, [products, activeTab, selectedStyle, searchQuery, sortBy, maxPrice]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const resetFilters = () => {
    setActiveTab('all');
    setSelectedStyle('all');
    setSearchQuery('');
    setSortBy('featured');
    setMaxPrice(1500);
    setVisibleCount(24);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C19A6B]">
          AURACLUB Curated Collection
        </span>
        <h1 className="font-editorial text-4xl sm:text-6xl font-light text-[#121212]">
          The Complete Shop
        </h1>
        <p className="text-xs text-gray-500 font-light max-w-xl mx-auto leading-relaxed">
          Explore over 1,000 Italian-milled clothing items, sneakers, fragrances, and accessories.
        </p>
      </div>

      {/* Primary Collections Tab Bar */}
      <div className="overflow-x-auto no-scrollbar pb-2 border-b border-[#EAE7DC]">
        <div className="flex items-center gap-2 sm:gap-3 min-w-max">
          {primaryCollections.map((col) => {
            const isActive = activeTab === col.id;
            return (
              <button
                key={col.id}
                onClick={() => {
                  setActiveTab(col.id);
                  setVisibleCount(24);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#121212] text-[#FAF9F6] shadow-sm'
                    : 'bg-[#F5F3EE] text-gray-600 hover:bg-[#EAE7DC] hover:text-[#121212]'
                }`}
              >
                {col.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary Filter & Search Bar */}
      <div className="p-4 sm:p-6 bg-white rounded-2xl border border-[#EAE7DC] shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(24);
              }}
              placeholder="Search keyword, material, jacket..."
              className="w-full pl-10 pr-8 py-2.5 bg-[#F5F3EE] rounded-xl text-xs font-medium text-[#121212] focus:outline-none focus:ring-1 focus:ring-[#121212]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Controls Right */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <span className="text-xs text-gray-500 font-light">
              Showing <strong className="text-[#121212] font-semibold">{filteredProducts.length}</strong> Products
            </span>

            {/* Mobile Filter Sheet Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="md:hidden flex items-center gap-1.5 px-3 py-2 bg-[#121212] text-[#FAF9F6] rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C19A6B]" />
              <span>Filters</span>
            </button>

            {/* Sort Select */}
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#121212]">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#F5F3EE] p-2 rounded-xl text-xs font-medium text-[#121212] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured Order</option>
                <option value="newest">Newest Releases</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Desktop Aesthetic Filter Dropdowns */}
        <div className="hidden md:flex items-center gap-4 pt-3 border-t border-[#F0ECE1]">
          <div className="flex-1">
            <label className="block text-[10px] uppercase tracking-wider font-bold text-[#777777] mb-1">
              Filter by Style Aesthetic (25 Collections)
            </label>
            <select
              value={selectedStyle}
              onChange={(e) => {
                setSelectedStyle(e.target.value);
                setVisibleCount(24);
              }}
              className="w-full bg-[#F5F3EE] p-2.5 rounded-xl text-xs font-medium text-[#121212] focus:outline-none cursor-pointer"
            >
              <option value="all">All Style Aesthetics (Old Money, Gothic, Fairycore, Coquette...)</option>
              {ALL_COLLECTIONS_META.map((col) => (
                <option key={col.id} value={col.name}>
                  {col.name} — {col.tagline.substring(0, 50)}...
                </option>
              ))}
            </select>
          </div>

          <div className="w-64">
            <div className="flex justify-between items-center text-[10px] uppercase font-bold text-[#777777] mb-1">
              <span>Max Price: ${maxPrice}</span>
            </div>
            <input
              type="range"
              min="100"
              max="1500"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#121212] cursor-pointer"
            />
          </div>

          <button
            onClick={resetFilters}
            className="px-4 py-2.5 bg-[#F3ECE1] hover:bg-[#121212] hover:text-[#FAF9F6] text-[#121212] rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer mt-4"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Product Grid: Mobile 2-per-row, Desktop 4-per-row */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center space-y-4 bg-white rounded-3xl border border-[#EAE7DC]">
          <p className="font-editorial text-3xl text-[#121212]">
            No garments match your active filter selections.
          </p>
          <button
            onClick={resetFilters}
            className="px-6 py-3 bg-[#121212] text-[#FAF9F6] rounded-full text-xs font-semibold uppercase tracking-widest cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {/* Main Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {displayedProducts.map((prod, index) => (
              <React.Fragment key={prod.id}>
                <ProductCard
                  product={prod}
                  isWishlisted={wishlistIds.includes(prod.id)}
                  onToggleWishlist={onToggleWishlist}
                  onQuickView={onQuickView}
                  onBuildOutfit={onBuildOutfit}
                  onSelectProduct={onSelectProduct}
                  onQuickAddToCart={onQuickAddToCart}
                />

                {/* Editorial Banner Inserted every 12 products */}
                {index === 11 && (
                  <div className="col-span-2 md:col-span-3 lg:col-span-4 p-8 bg-[#121212] text-[#FAF9F6] rounded-3xl border border-[#C19A6B]/40 my-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                    <div className="space-y-2 text-center md:text-left">
                      <span className="text-[10px] uppercase tracking-[0.25em] text-[#C19A6B] font-bold block">
                        AURACLUB Atelier Feature
                      </span>
                      <h3 className="font-editorial text-3xl font-light">
                        Complete 7-Piece Harmonized Ensembles
                      </h3>
                      <p className="text-xs text-gray-400 font-light max-w-lg">
                        Let our Gemini AI stylist curate a complete look with matching footwear, scent notes, and leather accessories.
                      </p>
                    </div>
                    <button
                      onClick={() => onBuildOutfit(displayedProducts[0])}
                      className="bg-[#C19A6B] hover:bg-[#a88255] text-white px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer flex items-center gap-2 whitespace-nowrap shadow-lg"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Launch AI Outfit Builder</span>
                    </button>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Load More Button / Pagination */}
          {visibleCount < filteredProducts.length && (
            <div className="pt-8 text-center space-y-3">
              <p className="text-xs text-gray-500 font-light">
                Viewing {displayedProducts.length} of {filteredProducts.length} curated products
              </p>
              <button
                onClick={() => setVisibleCount((prev) => prev + 24)}
                className="px-8 py-4 bg-[#121212] hover:bg-black text-[#FAF9F6] rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-lg cursor-pointer transition-transform hover:scale-105"
              >
                Load More Products ({filteredProducts.length - visibleCount} Remaining)
              </button>
            </div>
          )}
        </div>
      )}

      {/* Mobile Bottom Sheet Filters Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <div className="relative w-full bg-[#FAF9F6] rounded-t-3xl shadow-2xl p-6 space-y-6 max-h-[85vh] overflow-y-auto z-10 border-t border-[#EAE7DC]">
            <div className="flex items-center justify-between pb-4 border-b border-[#EAE7DC]">
              <h3 className="font-editorial text-2xl font-light text-[#121212]">
                Catalog Filters
              </h3>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-1 rounded-full hover:bg-gray-200 cursor-pointer"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase font-bold text-[#121212] mb-2">
                  Style Aesthetic Collection
                </label>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="w-full bg-white p-3 rounded-xl text-xs font-medium border border-[#EAE7DC] text-[#121212]"
                >
                  <option value="all">All 25 Style Aesthetics</option>
                  {ALL_COLLECTIONS_META.map((col) => (
                    <option key={col.id} value={col.name}>
                      {col.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase font-bold text-[#121212] mb-2">
                  Max Price (${maxPrice})
                </label>
                <input
                  type="range"
                  min="100"
                  max="1500"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#121212]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold text-[#121212] mb-2">
                  Sort Order
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-white p-3 rounded-xl text-xs font-medium border border-[#EAE7DC] text-[#121212]"
                >
                  <option value="featured">Featured Order</option>
                  <option value="newest">Newest Releases</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EAE7DC] flex gap-3">
              <button
                onClick={resetFilters}
                className="flex-1 py-3.5 bg-gray-200 text-[#121212] rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Reset
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 py-3.5 bg-[#121212] text-white rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Apply ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
