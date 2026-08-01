import React, { useState } from 'react';
import { Heart, Eye, Sparkles, Plus, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onBuildOutfit: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAddToCart?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onBuildOutfit,
  onSelectProduct,
  onQuickAddToCart,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const hoverImage = product.images.lifestyle || product.images.back || product.images.front;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onQuickAddToCart) {
      onQuickAddToCart(product);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  return (
    <div
      onClick={() => onSelectProduct(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col bg-white rounded-xl overflow-hidden border border-[#EAE7DC]/80 hover:border-[#D7CFC1] transition-all duration-300 hover:shadow-lg cursor-pointer"
    >
      {/* Product Image Container */}
      <div className="relative w-full aspect-[3/4] bg-[#F5F3EE] overflow-hidden">
        {/* Front / Hover Image */}
        <img
          src={isHovered ? hoverImage : product.images.front}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestseller && (
            <span className="bg-[#121212] text-[#FAF9F6] text-[9px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 rounded-sm shadow-xs">
              Bestseller
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#C19A6B] text-[#FAF9F6] text-[9px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 rounded-sm shadow-xs">
              New Arrival
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 z-10 cursor-pointer ${
            isWishlisted
              ? 'bg-[#121212] text-[#C19A6B]'
              : 'bg-white/80 hover:bg-white text-[#121212] backdrop-blur-xs'
          }`}
          aria-label="Wishlist product"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#C19A6B]' : ''}`} />
        </button>

        {/* Quick Action Overlay Bar on Hover */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 bg-white/95 hover:bg-white text-[#121212] text-[11px] font-medium uppercase tracking-wider py-2 rounded-lg backdrop-blur-md shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onBuildOutfit(product);
            }}
            className="bg-[#121212] hover:bg-black text-[#C19A6B] p-2 rounded-lg shadow-sm cursor-pointer"
            title="Generate AI Outfit with this item"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col justify-between flex-1 bg-white">
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#777777] mb-1">
            <span>{product.brand}</span>
            <span>{product.category}</span>
          </div>

          <h3 className="font-editorial text-lg font-medium text-[#121212] group-hover:text-[#C19A6B] transition-colors line-clamp-1 mb-1">
            {product.name}
          </h3>

          <p className="text-xs text-gray-500 line-clamp-1 font-light mb-3">
            {product.styleCollections.join(' • ')}
          </p>
        </div>

        <div>
          {/* Color Swatch Dots */}
          <div className="flex items-center gap-1.5 mb-3">
            {product.colors.slice(0, 4).map((c, i) => (
              <span
                key={i}
                className="w-3 h-3 rounded-full border border-black/20 shadow-2xs"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-gray-400">
                +{product.colors.length - 4}
              </span>
            )}
          </div>

          {/* Price & Quick Add Button */}
          <div className="flex items-center justify-between pt-2 border-t border-[#F0ECE1]">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-sm font-bold text-[#121212]">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <button
              onClick={handleQuickAdd}
              className={`p-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                added
                  ? 'bg-emerald-700 text-white'
                  : 'bg-[#F3ECE1] hover:bg-[#121212] hover:text-[#FAF9F6] text-[#121212]'
              }`}
              title="Add to cart"
            >
              {added ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
