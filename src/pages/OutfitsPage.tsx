import React from 'react';
import { ALL_PRODUCTS } from '../data/products';
import { SAMPLE_OUTFITS } from '../data/outfits';
import { Product, Outfit } from '../types';
import { Sparkles, ShoppingBag, ArrowRight } from 'lucide-react';

interface OutfitsPageProps {
  onAddOutfitToCart: (products: Product[]) => void;
  onOpenStyleDna: () => void;
}

export const OutfitsPage: React.FC<OutfitsPageProps> = ({
  onAddOutfitToCart,
  onOpenStyleDna,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C19A6B]">
          AURACLUB Editorial Lookbook
        </span>
        <h1 className="font-editorial text-4xl sm:text-6xl font-light text-[#121212]">
          Curated 7-Piece Ensembles
        </h1>
        <p className="text-xs text-gray-500 font-light max-w-xl mx-auto leading-relaxed">
          Complete, harmonized outfits featuring top, bottom, footwear, accessories, bag, jewelry, and fragrance.
        </p>
        <button
          onClick={onOpenStyleDna}
          className="inline-flex items-center gap-2 bg-[#121212] hover:bg-black text-[#FAF9F6] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#C19A6B]" />
          <span>Generate AI Custom Outfit for Your Style DNA</span>
        </button>
      </div>

      {/* Outfits List */}
      <div className="space-y-16">
        {SAMPLE_OUTFITS.map((outfit) => {
          const outfitProducts: Product[] = outfit.pieces.map((p) => p.product);
          const outfitTotal = outfit.totalPrice || outfitProducts.reduce((sum, p) => sum + p.price, 0);

          return (
            <div
              key={outfit.id}
              className="p-8 bg-white rounded-3xl border border-[#EAE7DC] shadow-md space-y-8"
            >
              {/* Outfit Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#F0ECE1]">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C19A6B] font-bold block mb-1">
                    {outfit.styleCategory}
                  </span>
                  <h2 className="font-editorial text-3xl font-light text-[#121212]">
                    {outfit.title}
                  </h2>
                  <p className="text-xs text-gray-600 font-light max-w-2xl mt-1">
                    {outfit.editorialNote}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 block">
                      Ensemble Price
                    </span>
                    <span className="font-display text-2xl font-bold text-[#121212]">
                      ${outfitTotal}
                    </span>
                  </div>

                  <button
                    onClick={() => onAddOutfitToCart(outfitProducts)}
                    className="bg-[#121212] hover:bg-black text-[#FAF9F6] px-6 py-3.5 rounded-2xl text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#C19A6B]" />
                    <span>Buy Complete Ensemble</span>
                  </button>
                </div>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {outfitProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-3 bg-[#F5F3EE] rounded-xl border border-[#EAE7DC] space-y-2 group"
                  >
                    <div className="w-full aspect-square rounded-lg overflow-hidden bg-white">
                      <img
                        src={prod.images.front}
                        alt={prod.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-[#C19A6B] font-bold block">
                        {prod.category}
                      </span>
                      <h4 className="font-editorial text-xs font-medium text-[#121212] line-clamp-1">
                        {prod.name}
                      </h4>
                      <p className="font-display text-xs font-bold text-[#121212] mt-0.5">
                        ${prod.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
