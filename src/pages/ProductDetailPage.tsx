import React, { useState } from 'react';
import { Product } from '../types';
import {
  Heart,
  ShoppingBag,
  Sparkles,
  Check,
  Star,
  Truck,
  ShieldCheck,
  RefreshCw,
  ChevronRight,
  Ruler,
  Maximize2,
  X,
  Plus,
  Minus,
  Layers,
  ArrowRight
} from 'lucide-react';
import { ALL_PRODUCTS } from '../data/products';

interface ProductDetailPageProps {
  product: Product;
  onAddToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  onAddOutfitToCart?: (products: Product[]) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onBuildOutfit: (product: Product) => void;
  onNavigateToShop: () => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onAddToCart,
  onAddOutfitToCart,
  onToggleWishlist,
  isWishlisted,
  onBuildOutfit,
  onNavigateToShop,
  onSelectProduct,
}) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Standard');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [quantity, setQuantity] = useState(1);
  const [activeImageKey, setActiveImageKey] = useState<keyof typeof product.images>('front');
  const [added, setAdded] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showZoomModal, setShowZoomModal] = useState(false);
  const [outfitVariation, setOutfitVariation] = useState<'casual' | 'luxury' | 'evening'>('luxury');
  const [outfitAdded, setOutfitAdded] = useState(false);

  // Derive matching 4 pieces for AI Complete the Look
  const matchingItems = React.useMemo(() => {
    const sneakers = ALL_PRODUCTS.find((p) => p.category === 'sneakers') || ALL_PRODUCTS[3];
    const perfume = ALL_PRODUCTS.find((p) => p.category === 'perfume') || ALL_PRODUCTS[4];
    const accessory = ALL_PRODUCTS.find((p) => p.category === 'accessories') || ALL_PRODUCTS[5];
    const outerwear = ALL_PRODUCTS.find((p) => p.category === 'clothing' && p.id !== product.id) || ALL_PRODUCTS[1];

    if (outfitVariation === 'casual') {
      return [product, sneakers, accessory];
    } else if (outfitVariation === 'evening') {
      return [product, perfume, accessory];
    }
    return [product, outerwear, sneakers, perfume, accessory];
  }, [product, outfitVariation]);

  const [activeOutfitItems, setActiveOutfitItems] = useState<Product[]>(matchingItems);

  React.useEffect(() => {
    setActiveOutfitItems(matchingItems);
  }, [matchingItems]);

  const handleSwapItem = (indexToSwap: number) => {
    const currentItem = activeOutfitItems[indexToSwap];
    if (!currentItem) return;
    const replacements = ALL_PRODUCTS.filter((p) => p.category === currentItem.category && p.id !== currentItem.id);
    if (replacements.length > 0) {
      const nextItem = replacements[Math.floor(Math.random() * replacements.length)];
      const updated = [...activeOutfitItems];
      updated[indexToSwap] = nextItem;
      setActiveOutfitItems(updated);
    }
  };

  const imagesList = [
    { key: 'front', label: 'Front Studio View', url: product.images.front },
    { key: 'lifestyle', label: 'Campaign Lifestyle', url: product.images.lifestyle },
    { key: 'back', label: 'Back View', url: product.images.back },
    { key: 'detail', label: 'Hardware & Stitch Detail', url: product.images.detail },
    { key: 'fabric', label: 'Fiber Texture', url: product.images.fabric },
  ].filter((img) => Boolean(img.url));

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleAddEntireLook = () => {
    if (onAddOutfitToCart) {
      onAddOutfitToCart(activeOutfitItems);
    } else {
      activeOutfitItems.forEach((item) => {
        onAddToCart(item, item.sizes[0] || 'M', item.colors[0]?.name || 'Standard', 1);
      });
    }
    setOutfitAdded(true);
    setTimeout(() => setOutfitAdded(false), 2500);
  };

  const totalOutfitPrice = activeOutfitItems.reduce((acc, item) => acc + item.price, 0);
  const discountedOutfitPrice = Math.round(totalOutfitPrice * 0.85); // 15% complete look discount

  const similarProducts = ALL_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.styleCollections.some((s) => product.styleCollections.includes(s)))
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16 pb-28 md:pb-16">
      {/* Breadcrumb Navigation */}
      <div className="text-xs text-gray-500 font-medium tracking-wider uppercase flex items-center gap-2">
        <button onClick={onNavigateToShop} className="hover:text-black cursor-pointer">
          Catalog
        </button>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <span className="capitalize">{product.category}</span>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <span className="text-[#121212] font-bold truncate">{product.name}</span>
      </div>

      {/* Main Product Display Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* 1. GALLERY SECTION */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
          {/* Gallery Thumbnails */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto no-scrollbar">
            {imagesList.map((img) => (
              <button
                key={img.key}
                onClick={() => setActiveImageKey(img.key as any)}
                className={`flex-shrink-0 w-20 h-24 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  activeImageKey === img.key
                    ? 'border-[#121212] shadow-sm'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={img.url}
                  alt={img.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Active Image Stage with Fullscreen Zoom Trigger */}
          <div className="relative flex-1 aspect-[3/4] rounded-2xl overflow-hidden bg-[#F5F3EE] shadow-md border border-[#EAE7DC] group">
            <img
              src={product.images[activeImageKey] || product.images.front}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <button
              onClick={() => setShowZoomModal(true)}
              className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-md rounded-full text-[#121212] hover:bg-black hover:text-white transition-colors cursor-pointer shadow-sm"
              title="Zoom image"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PRODUCT DETAILS SIDEBAR */}
        <div className="lg:col-span-5 space-y-6">
          {/* 2. PRODUCT TITLE & BRAND */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-[#C19A6B] mb-2">
              <span>{product.brand}</span>
              <div className="flex items-center gap-1 text-[#121212]">
                <Star className="w-3.5 h-3.5 fill-[#C19A6B] text-[#C19A6B]" />
                <span className="font-bold">{product.rating}</span>
                <span className="text-gray-400">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-normal text-[#121212] leading-tight">
              {product.name}
            </h1>
          </div>

          {/* 3. PRICE */}
          <div className="flex items-baseline gap-4 py-2 border-y border-[#EAE7DC]">
            <span className="font-display text-3xl font-bold text-[#121212]">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
            <span className="text-xs text-emerald-800 font-semibold uppercase tracking-wider ml-auto bg-emerald-50 px-2.5 py-1 rounded-full">
              In Stock — Atelier Paris
            </span>
          </div>

          {/* 4. SIZE SELECTOR */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs uppercase tracking-wider font-semibold text-[#121212]">
                Select Size: <span className="font-normal text-gray-600">{selectedSize}</span>
              </label>
              <button
                onClick={() => setShowSizeGuide(true)}
                className="text-xs text-[#C19A6B] font-semibold flex items-center gap-1 hover:underline cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Atelier Sizing Guide</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    selectedSize === size
                      ? 'border-[#121212] bg-[#121212] text-white shadow-sm'
                      : 'border-[#D7CFC2] bg-white text-[#121212] hover:border-[#121212]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* 5. COLOR SELECTOR */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#121212] mb-2">
              Color Finish: <span className="font-normal text-gray-600">{selectedColor}</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs transition-all cursor-pointer ${
                    selectedColor === color.name
                      ? 'border-[#121212] bg-[#121212] text-white shadow-sm'
                      : 'border-[#D7CFC2] bg-white text-[#121212] hover:border-[#121212]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/20"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* QUANTITY CONTROL & 6. ADD TO CART */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#D7CFC2] rounded-2xl bg-white p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-gray-600 hover:text-black cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center text-xs font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-gray-600 hover:text-black cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                  added
                    ? 'bg-emerald-800 text-white'
                    : 'bg-[#121212] hover:bg-black text-[#FAF9F6]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Shopping Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag (${product.price * quantity})</span>
                  </>
                )}
              </button>

              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-4 rounded-2xl border transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'border-[#C19A6B] bg-[#C19A6B] text-white'
                    : 'border-[#D7CFC2] bg-white hover:bg-[#F5F3EE] text-[#121212]'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 7. AI COMPLETE THE LOOK (CORE EMBEDDED FEATURE) */}
      <div className="p-8 sm:p-10 bg-[#121212] text-[#FAF9F6] rounded-3xl border border-[#C19A6B]/40 shadow-xl space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#C19A6B] text-xs font-bold uppercase tracking-[0.25em]">
              <Sparkles className="w-4 h-4" />
              <span>AI Complete The Look — Atelier Styling Engine</span>
            </div>
            <h2 className="font-editorial text-3xl font-light">
              Harmonized Ensemble Curated by Gemini AI
            </h2>
            <p className="text-xs text-gray-400 font-light">
              Crafted specifically around the {product.name} for effortless personal presence.
            </p>
          </div>

          {/* Occasion / Style Switcher */}
          <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-full text-xs">
            <button
              onClick={() => setOutfitVariation('luxury')}
              className={`px-4 py-1.5 rounded-full transition-colors cursor-pointer ${
                outfitVariation === 'luxury' ? 'bg-[#C19A6B] text-white font-bold' : 'text-gray-300 hover:text-white'
              }`}
            >
              Quiet Luxury
            </button>
            <button
              onClick={() => setOutfitVariation('casual')}
              className={`px-4 py-1.5 rounded-full transition-colors cursor-pointer ${
                outfitVariation === 'casual' ? 'bg-[#C19A6B] text-white font-bold' : 'text-gray-300 hover:text-white'
              }`}
            >
              Casual Resort
            </button>
            <button
              onClick={() => setOutfitVariation('evening')}
              className={`px-4 py-1.5 rounded-full transition-colors cursor-pointer ${
                outfitVariation === 'evening' ? 'bg-[#C19A6B] text-white font-bold' : 'text-gray-300 hover:text-white'
              }`}
            >
              Evening Statement
            </button>
          </div>
        </div>

        {/* Ensemble Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {activeOutfitItems.map((item, idx) => (
            <div
              key={item.id + idx}
              className="bg-white/5 p-3 rounded-2xl border border-white/10 flex flex-col justify-between group hover:border-[#C19A6B]/50 transition-all"
            >
              <div className="aspect-square rounded-xl overflow-hidden mb-3 bg-black/20 relative">
                <img
                  src={item.images.front}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <button
                  onClick={() => handleSwapItem(idx)}
                  className="absolute bottom-2 right-2 p-1.5 bg-black/80 hover:bg-[#C19A6B] text-white rounded-full text-[10px] flex items-center gap-1 cursor-pointer transition-colors"
                  title="Swap item"
                >
                  <RefreshCw className="w-3 h-3" />
                </button>
              </div>

              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-wider text-[#C19A6B] font-bold block truncate">
                  {item.category}
                </span>
                <p className="text-xs font-medium text-white truncate">{item.name}</p>
                <p className="text-xs text-gray-400 font-bold">${item.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Complete Look Add-To-Cart Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-white/10">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-baseline gap-3 justify-center sm:justify-start">
              <span className="text-xs text-gray-400 uppercase tracking-wider">
                Full Ensemble Bundle Price:
              </span>
              <span className="font-display text-2xl font-bold text-white">
                ${discountedOutfitPrice}
              </span>
              <span className="text-xs text-gray-500 line-through">${totalOutfitPrice}</span>
              <span className="text-[10px] text-[#C19A6B] font-bold uppercase tracking-wider bg-[#C19A6B]/20 px-2 py-0.5 rounded-full">
                Save 15% ($
                {totalOutfitPrice - discountedOutfitPrice})
              </span>
            </div>
            <p className="text-[11px] text-gray-400 font-light">
              Includes all {activeOutfitItems.length} items styled to complement each other seamlessly.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => onBuildOutfit(product)}
              className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-2xl text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Full Interactive Studio
            </button>
            <button
              onClick={handleAddEntireLook}
              className={`flex-1 sm:flex-initial px-8 py-3.5 rounded-2xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-all ${
                outfitAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#C19A6B] hover:bg-[#a88255] text-white'
              }`}
            >
              {outfitAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Entire Look Added To Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>1-Click Add Complete Look (${discountedOutfitPrice})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 8. PRODUCT DESCRIPTION */}
      <div className="max-w-4xl space-y-4 pt-4 border-t border-[#EAE7DC]">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C19A6B]">
          Architectural Design & Heritage Notes
        </span>
        <h2 className="font-editorial text-3xl font-light text-[#121212]">
          Designed for Posture, Fluidity & Tactile Luxury
        </h2>
        <p className="text-sm text-gray-700 font-light leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* 9. MATERIALS & FIT */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#EAE7DC]">
        <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#121212]">
            Raw Materials & Origin
          </h4>
          <p className="text-xs text-gray-600 font-light leading-relaxed">{product.material}</p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#121212]">
            Garment Care Instructions
          </h4>
          <p className="text-xs text-gray-600 font-light leading-relaxed">{product.care}</p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#121212]">
            Silhouette & Fit Profile
          </h4>
          <p className="text-xs text-gray-600 font-light leading-relaxed">{product.fit}</p>
        </div>
      </div>

      {/* 10. REVIEWS SECTION */}
      <div className="space-y-6 pt-8 border-t border-[#EAE7DC]">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C19A6B]">
              Verified Client Feedback
            </span>
            <h3 className="font-editorial text-3xl font-light text-[#121212]">
              Customer Reviews ({product.reviewCount})
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex text-[#C19A6B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#C19A6B]" />
              ))}
            </div>
            <span className="font-bold text-sm">{product.rating} / 5.0</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-[#121212]">Elena S., Paris</span>
              <span className="text-gray-400">Verified Buyer • Fits True to Size</span>
            </div>
            <div className="flex text-[#C19A6B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#C19A6B]" />
              ))}
            </div>
            <p className="text-xs text-gray-700 font-light italic leading-relaxed">
              "The weight and drape are exceptional. Feels instantly elevated without trying too hard. Styled it with the nappa shoulder bag as suggested by the AI builder."
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-[#121212]">Julian K., Zurich</span>
              <span className="text-gray-400">Verified Buyer • Exceptional Quality</span>
            </div>
            <div className="flex text-[#C19A6B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#C19A6B]" />
              ))}
            </div>
            <p className="text-xs text-gray-700 font-light italic leading-relaxed">
              "Sensational craftsmanship. The stitching details and lining texture speak for themselves. Express delivery arrived in Milan in 48 hours."
            </p>
          </div>
        </div>
      </div>

      {/* 11. SIMILAR PRODUCTS CAROUSEL */}
      <div className="space-y-6 pt-8 border-t border-[#EAE7DC]">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C19A6B]">
              You May Also Appreciate
            </span>
            <h3 className="font-editorial text-3xl font-light text-[#121212]">
              Similar Pieces from Atelier
            </h3>
          </div>
          <button
            onClick={onNavigateToShop}
            className="text-xs font-bold uppercase tracking-wider text-[#121212] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {similarProducts.map((sim) => (
            <div
              key={sim.id}
              onClick={() => onSelectProduct(sim)}
              className="group cursor-pointer space-y-2 bg-white p-3 rounded-2xl border border-[#EAE7DC] hover:shadow-md transition-all"
            >
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[#F5F3EE]">
                <img
                  src={sim.images.front}
                  alt={sim.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <p className="text-xs font-bold text-[#121212] truncate">{sim.name}</p>
              <p className="text-xs text-gray-500 font-medium">${sim.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowSizeGuide(false)} />
          <div className="relative bg-white rounded-3xl p-8 max-w-lg w-full z-10 space-y-6 shadow-2xl border border-[#EAE7DC]">
            <div className="flex justify-between items-center pb-4 border-b border-[#EAE7DC]">
              <h3 className="font-editorial text-2xl font-light text-[#121212]">Atelier Size Chart</h3>
              <button onClick={() => setShowSizeGuide(false)} className="p-1 rounded-full hover:bg-gray-100 cursor-pointer">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EAE7DC] text-gray-500 uppercase">
                    <th className="py-2">Size</th>
                    <th className="py-2">Bust / Chest</th>
                    <th className="py-2">Waist</th>
                    <th className="py-2">Hips</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  <tr><td className="py-2.5 font-bold">XS</td><td>82-86 cm</td><td>64-68 cm</td><td>88-92 cm</td></tr>
                  <tr><td className="py-2.5 font-bold">S</td><td>86-90 cm</td><td>68-72 cm</td><td>92-96 cm</td></tr>
                  <tr><td className="py-2.5 font-bold">M</td><td>90-94 cm</td><td>72-76 cm</td><td>96-100 cm</td></tr>
                  <tr><td className="py-2.5 font-bold">L</td><td>94-98 cm</td><td>76-80 cm</td><td>100-104 cm</td></tr>
                  <tr><td className="py-2.5 font-bold">XL</td><td>98-102 cm</td><td>80-84 cm</td><td>104-108 cm</td></tr>
                </tbody>
              </table>
              <p className="text-[11px] text-gray-500 italic pt-2">
                All garments are cut according to European sartorial standards. For an oversized drop posture, take your true size. For a fitted silhouette, size down.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Zoom Modal */}
      {showZoomModal && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={() => setShowZoomModal(false)}
            className="absolute top-6 right-6 p-3 text-white bg-white/20 hover:bg-white/40 rounded-full cursor-pointer z-10"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={product.images[activeImageKey] || product.images.front}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-2xl"
          />
        </div>
      )}

      {/* STICKY MOBILE BOTTOM ACTION BAR */}
      <div className="md:hidden fixed bottom-14 left-0 right-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-t border-[#EAE7DC] p-3 shadow-2xl flex items-center gap-3">
        <div>
          <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Price</span>
          <span className="font-display font-bold text-base text-[#121212]">${product.price}</span>
        </div>
        <button
          onClick={handleAddToCart}
          className="flex-1 py-3 bg-[#121212] text-[#FAF9F6] rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add To Bag</span>
        </button>
      </div>
    </div>
  );
};
