import React, { useState } from 'react';
import { X, Sparkles, ShoppingBag, Heart, Check, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Product } from '../types';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onBuildOutfit: (product: Product) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onBuildOutfit,
}) => {
  if (!product) return null;

  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [activeImageKey, setActiveImageKey] = useState<keyof typeof product.images>('front');
  const [added, setAdded] = useState(false);

  const imagesList = [
    { key: 'front', label: 'Front View', url: product.images.front },
    { key: 'lifestyle', label: 'Lifestyle Editorial', url: product.images.lifestyle },
    { key: 'back', label: 'Back View', url: product.images.back },
    { key: 'detail', label: 'Detail View', url: product.images.detail },
    { key: 'fabric', label: 'Fabric Close-up', url: product.images.fabric },
  ].filter((img) => Boolean(img.url));

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#FAF9F6] rounded-2xl shadow-2xl overflow-y-auto flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-[#121212] transition-colors shadow-xs cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery Column */}
        <div className="w-full md:w-1/2 p-6 bg-[#F5F3EE] flex flex-col justify-between">
          <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-white mb-4 shadow-sm img-zoom-container">
            <img
              src={product.images[activeImageKey] || product.images.front}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {imagesList.map((img) => (
              <button
                key={img.key}
                onClick={() => setActiveImageKey(img.key as any)}
                className={`flex-shrink-0 w-16 h-20 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                  activeImageKey === img.key ? 'border-[#121212]' : 'border-transparent opacity-60 hover:opacity-100'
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
        </div>

        {/* Info Column */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#777777] mb-2">
              <span>{product.brand}</span>
              <span>{product.category}</span>
            </div>

            <h2 className="font-editorial text-2xl md:text-3xl font-normal text-[#121212] mb-2">
              {product.name}
            </h2>

            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-display text-xl font-bold text-[#121212]">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
              )}
              <span className="text-xs text-[#C19A6B] font-semibold uppercase tracking-wider ml-auto">
                {product.fit}
              </span>
            </div>

            <p className="text-xs text-gray-600 font-light leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Perfume Notes if applicable */}
            {product.notes && (
              <div className="p-3 bg-[#F3ECE1] rounded-xl text-xs text-[#121212] mb-6 border border-[#E4DACB]">
                <span className="font-semibold block uppercase tracking-wider text-[10px] text-[#C19A6B] mb-1">
                  Olfactory Pyramid
                </span>
                <p className="font-editorial text-sm">{product.notes}</p>
              </div>
            )}

            {/* Color Selection */}
            <div className="mb-5">
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#121212] mb-2">
                Color: <span className="font-normal text-gray-600">{selectedColor}</span>
              </label>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs transition-all cursor-pointer ${
                      selectedColor === color.name
                        ? 'border-[#121212] bg-[#121212] text-white'
                        : 'border-[#D7CFC2] bg-white text-[#121212] hover:border-[#121212]'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-wider font-semibold text-[#121212]">
                  Select Size
                </label>
                <span className="text-[11px] text-gray-500 underline cursor-pointer">
                  Size Guide
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'border-[#121212] bg-[#121212] text-white'
                        : 'border-[#D7CFC2] bg-white text-[#121212] hover:border-[#121212]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4 border-t border-[#EAE7DC]">
            <div className="flex gap-3">
              <button
                onClick={handleAdd}
                className={`flex-1 py-3.5 rounded-xl text-xs font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${
                  added
                    ? 'bg-emerald-800 text-white'
                    : 'bg-[#121212] hover:bg-[#2A2A2A] text-[#FAF9F6]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>

              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'border-[#C19A6B] bg-[#C19A6B] text-white'
                    : 'border-[#D7CFC2] bg-white hover:bg-[#F5F3EE] text-[#121212]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
              </button>
            </div>

            <button
              onClick={() => {
                onClose();
                onBuildOutfit(product);
              }}
              className="w-full py-3 rounded-xl bg-[#F3ECE1] hover:bg-[#EAE1D2] text-[#121212] border border-[#D9CFC1] text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#C19A6B]" />
              <span>Generate AI Outfit Around This Item</span>
            </button>

            {/* Micro Commitments */}
            <div className="grid grid-cols-3 gap-2 pt-4 text-[10px] text-gray-500 border-t border-[#EAE7DC]/60">
              <div className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#C19A6B]" />
                <span>Express Courier</span>
              </div>
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C19A6B]" />
                <span>100% Authentic</span>
              </div>
              <div className="flex items-center gap-1">
                <RefreshCw className="w-3.5 h-3.5 text-[#C19A6B]" />
                <span>30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
