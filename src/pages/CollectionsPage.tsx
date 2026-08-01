import React from 'react';
import { ALL_COLLECTIONS_META } from '../data/products';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CollectionsPageProps {
  onSelectCollection: (colName: string) => void;
  onOpenStyleDna: () => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({
  onSelectCollection,
  onOpenStyleDna,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C19A6B]">
          AURACLUB Archetype Archive
        </span>
        <h1 className="font-editorial text-4xl sm:text-6xl font-light text-[#121212]">
          The 25 Signature Collectives
        </h1>
        <p className="text-xs text-gray-500 font-light max-w-xl mx-auto leading-relaxed">
          Each archetype represents an intentional mood, silhouette, and fiber selection designed to articulate effortless personal presence.
        </p>
        <button
          onClick={onOpenStyleDna}
          className="inline-flex items-center gap-2 bg-[#121212] hover:bg-black text-[#FAF9F6] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#C19A6B]" />
          <span>Find Which Collective Matches Your AI Style DNA</span>
        </button>
      </div>

      {/* Grid of 25 Collections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ALL_COLLECTIONS_META.map((col, idx) => (
          <div
            key={col.id}
            onClick={() => onSelectCollection(col.name)}
            className="group relative rounded-2xl overflow-hidden bg-[#121212] aspect-[3/4] shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer"
          >
            <img
              src={col.cover}
              alt={col.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out opacity-85 group-hover:opacity-100"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 flex flex-col justify-end text-[#FAF9F6]">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C19A6B] font-bold mb-1">
                Archetype {String(idx + 1).padStart(2, '0')} / 25
              </span>

              <h3 className="font-editorial text-3xl font-light leading-tight mb-2">
                {col.name}
              </h3>

              <p className="text-xs text-gray-300 font-light line-clamp-2 leading-relaxed mb-4">
                {col.tagline}
              </p>

              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-[#FAF9F6] group-hover:text-[#C19A6B] transition-colors">
                <span>Explore {col.name}</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
