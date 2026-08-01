import React, { useState, useEffect } from 'react';
import { X, Sparkles, ShoppingBag, Check, Layers, RefreshCw, DollarSign } from 'lucide-react';
import { Product, Outfit } from '../types';
import { ALL_PRODUCTS } from '../data/products';

interface AiOutfitBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  seedProduct: Product | null;
  onAddOutfitToCart: (products: Product[]) => void;
}

export const AiOutfitBuilderModal: React.FC<AiOutfitBuilderModalProps> = ({
  isOpen,
  onClose,
  seedProduct,
  onAddOutfitToCart,
}) => {
  if (!isOpen) return null;

  const [loading, setLoading] = useState(false);
  const [outfitData, setOutfitData] = useState<any>(null);
  const [versionMode, setVersionMode] = useState<'standard' | 'luxury' | 'budget' | 'seasonal'>('standard');
  const [added, setAdded] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');

  const generateOutfit = async (promptOverride?: string) => {
    setLoading(true);
    try {
      const response = await fetch('/api/gemini/outfit-builder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          seedProductId: seedProduct?.id,
          prompt: promptOverride || customPrompt,
        }),
      });

      const data = await response.json();
      setOutfitData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      generateOutfit();
    }
  }, [isOpen, seedProduct]);

  // Resolve recommended products from IDs
  const outfitProducts: Product[] = (outfitData?.recommendedProductIds || [])
    .map((id: string) => ALL_PRODUCTS.find((p) => p.id === id))
    .filter((p: Product | undefined): p is Product => Boolean(p));

  const standardTotal = outfitProducts.reduce((sum, p) => sum + p.price, 0);

  const handleAddAll = () => {
    onAddOutfitToCart(outfitProducts);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-[#FAF9F6] rounded-3xl shadow-2xl overflow-hidden border border-[#EAE7DC] max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-[#121212] text-[#FAF9F6] flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#C19A6B]/20 rounded-full border border-[#C19A6B]/40">
              <Sparkles className="w-5 h-5 text-[#C19A6B]" />
            </div>
            <div>
              <h2 className="font-editorial text-2xl font-light tracking-wide">
                AI OUTFIT BUILDER
              </h2>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                Effortless 7-Piece Harmonized Look
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1">
          {loading ? (
            <div className="py-20 text-center space-y-4">
              <div className="w-12 h-12 border-3 border-[#C19A6B] border-t-transparent rounded-full animate-spin mx-auto" />
              <h3 className="font-editorial text-2xl font-normal text-[#121212]">
                Assembling Effortless 7-Piece Look...
              </h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto font-light">
                Harmonizing silhouettes, fabric weights, metal finishes, and fragrance notes based on your selection.
              </p>
            </div>
          ) : outfitData ? (
            <div className="space-y-6">
              {/* Outfit Header & Version Selector */}
              <div className="flex flex-col md:flex-row md:items-center justify-between p-5 bg-[#F3ECE1] rounded-2xl border border-[#D9CFC1] gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C19A6B] font-bold block mb-1">
                    {outfitData.styleCategory || 'Quiet Luxury'}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#121212] mb-1">
                    {outfitData.title}
                  </h3>
                  <p className="text-xs text-gray-700 font-light max-w-xl">
                    {outfitData.editorialNote}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 block">
                    Complete Outfit Price
                  </span>
                  <span className="font-display text-2xl font-bold text-[#121212]">
                    ${standardTotal}
                  </span>
                </div>
              </div>

              {/* Version Mode Switcher */}
              <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wider">
                <button
                  onClick={() => setVersionMode('standard')}
                  className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                    versionMode === 'standard'
                      ? 'bg-[#121212] text-white shadow-xs'
                      : 'bg-white text-gray-600 border border-[#D7CFC2]'
                  }`}
                >
                  Standard Ensemble (${standardTotal})
                </button>

                {outfitData.luxuryVersion && (
                  <button
                    onClick={() => setVersionMode('luxury')}
                    className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                      versionMode === 'luxury'
                        ? 'bg-[#121212] text-white shadow-xs'
                        : 'bg-white text-gray-600 border border-[#D7CFC2]'
                    }`}
                  >
                    Atelier Reserve (${outfitData.luxuryVersion.price})
                  </button>
                )}

                {outfitData.budgetVersion && (
                  <button
                    onClick={() => setVersionMode('budget')}
                    className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                      versionMode === 'budget'
                        ? 'bg-[#121212] text-white shadow-xs'
                        : 'bg-white text-gray-600 border border-[#D7CFC2]'
                    }`}
                  >
                    Essential Version (${outfitData.budgetVersion.price})
                  </button>
                )}
              </div>

              {/* Version Details Note */}
              {versionMode !== 'standard' && (
                <div className="p-3 bg-white rounded-xl border border-[#D7CFC2] text-xs text-[#121212]">
                  <span className="font-bold text-[#C19A6B] block mb-0.5">
                    {versionMode === 'luxury' && outfitData.luxuryVersion?.title}
                    {versionMode === 'budget' && outfitData.budgetVersion?.title}
                  </span>
                  <p className="font-light text-gray-600">
                    {versionMode === 'luxury' && outfitData.luxuryVersion?.description}
                    {versionMode === 'budget' && outfitData.budgetVersion?.description}
                  </p>
                </div>
              )}

              {/* 7-Piece Product Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {outfitProducts.map((prod, idx) => (
                  <div
                    key={prod.id}
                    className="p-3 bg-white rounded-xl border border-[#EAE7DC] space-y-2 relative group"
                  >
                    <div className="w-full aspect-square rounded-lg overflow-hidden bg-[#F5F3EE]">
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
                      <h4 className="font-editorial text-sm font-medium text-[#121212] line-clamp-1">
                        {prod.name}
                      </h4>
                      <p className="font-display text-xs font-bold text-[#121212] mt-1">
                        ${prod.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add All to Cart Bar */}
              <div className="pt-4 border-t border-[#EAE7DC] flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={() => generateOutfit()}
                  className="text-xs font-semibold uppercase text-gray-600 hover:text-[#121212] flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Regenerate Harmony</span>
                </button>

                <button
                  onClick={handleAddAll}
                  className={`w-full sm:w-auto px-8 py-4 rounded-2xl text-xs font-bold uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-3 transition-all cursor-pointer ${
                    added
                      ? 'bg-emerald-800 text-white'
                      : 'bg-[#121212] hover:bg-black text-[#FAF9F6]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added 7 Items to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-[#C19A6B]" />
                      <span>Add Complete Outfit to Cart (${standardTotal})</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
