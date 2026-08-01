import React, { useState } from 'react';
import { Search, X, Sparkles, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { ALL_PRODUCTS } from '../data/products';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSelectStyle: (styleName: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onSelectStyle,
}) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const trendingQueries = [
    'Old Money',
    'Quiet Luxury',
    'Cashmere Trench',
    'Silk Georgette',
    'Leather Sneaker',
    'Smoked Vanilla',
    'Coquette Corset',
    'Cordura Techwear',
  ];

  const results = query.trim()
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.styleCollections.some((s) => s.toLowerCase().includes(query.toLowerCase())) ||
          p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl bg-[#FAF9F6] rounded-3xl shadow-2xl overflow-hidden border border-[#EAE7DC] flex flex-col max-h-[85vh]">
        {/* Search Input Bar */}
        <div className="p-6 bg-white border-b border-[#EAE7DC] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#C19A6B]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, cashmere, 25 style archetypes..."
            className="flex-1 text-base font-editorial text-[#121212] focus:outline-none placeholder:text-gray-400 placeholder:font-sans placeholder:text-xs"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-gray-400 hover:text-black">
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F5F3EE] text-[#121212] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Results */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {!query.trim() ? (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#121212] mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C19A6B]" />
                  <span>Trending Search Archetypes</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {trendingQueries.map((item) => (
                    <button
                      key={item}
                      onClick={() => setQuery(item)}
                      className="px-3.5 py-1.5 bg-[#F3ECE1] hover:bg-[#121212] hover:text-[#FAF9F6] text-[#121212] rounded-full text-xs font-medium transition-colors cursor-pointer"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#121212] mb-3">
                  Browse by Popular Category
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  {[
                    { label: 'Outerwear', style: 'Old Money' },
                    { label: 'Silk Dresses', style: 'Quiet Luxury' },
                    { label: 'Sneakers', style: 'Scandinavian' },
                    { label: 'Perfumes', style: 'Clean Girl' },
                  ].map((cat) => (
                    <button
                      key={cat.label}
                      onClick={() => {
                        onClose();
                        onSelectStyle(cat.style);
                      }}
                      className="p-3 bg-white rounded-xl border border-[#EAE7DC] hover:border-[#121212] text-left font-medium transition-all flex justify-between items-center cursor-pointer"
                    >
                      <span>{cat.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C19A6B]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-12 text-center text-gray-500 font-editorial text-xl">
              No matching products found for "{query}"
            </div>
          ) : (
            <div>
              <p className="text-xs text-gray-500 font-light mb-4 uppercase tracking-wider">
                Found {results.length} Matching Items
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {results.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      onClose();
                      onSelectProduct(product);
                    }}
                    className="p-3 bg-white rounded-xl border border-[#EAE7DC] hover:border-[#121212] flex gap-3 transition-all cursor-pointer group"
                  >
                    <img
                      src={product.images.front}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-20 object-cover rounded-lg bg-[#F5F3EE]"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-[#C19A6B] font-bold block">
                          {product.brand}
                        </span>
                        <h4 className="font-editorial text-sm font-medium text-[#121212] group-hover:text-[#C19A6B] transition-colors line-clamp-1">
                          {product.name}
                        </h4>
                      </div>
                      <span className="font-display text-xs font-bold text-[#121212]">
                        ${product.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
