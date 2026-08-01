import React from 'react';
import { Sparkles, ShieldCheck, Heart, Award } from 'lucide-react';

interface AboutPageProps {
  onOpenStyleDna: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenStyleDna }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C19A6B]">
          AURACLUB Atelier Paris
        </span>
        <h1 className="font-editorial text-4xl sm:text-6xl font-light text-[#121212]">
          Effortless Style. Personal Presence.
        </h1>
        <p className="font-editorial text-2xl font-light text-[#C19A6B] italic">
          "Wear the Vibe."
        </p>
      </div>

      {/* Manifesto Body */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="font-editorial text-3xl font-light text-[#121212]">
            The Genesis of AURACLUB
          </h2>
          <p className="text-xs text-gray-700 font-light leading-relaxed">
            Founded in Paris with production ateliers in Florence and Como, AURACLUB was created as an antidote to disposable fast fashion. We believe garments should carry gravity without weight, elegance without pretension, and personality without noise.
          </p>
          <p className="text-xs text-gray-700 font-light leading-relaxed">
            Each garment in our 25 signature style collectives is engineered from raw fiber to final stitch to give you quiet confidence in any room.
          </p>

          <button
            onClick={onOpenStyleDna}
            className="inline-flex items-center gap-2 bg-[#121212] hover:bg-black text-[#FAF9F6] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C19A6B]" />
            <span>Discover Your AI Style Archetype</span>
          </button>
        </div>

        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl bg-[#F5F3EE]">
          <img
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200&auto=format&fit=crop"
            alt="Atelier Craftsmanship"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-t border-b border-[#EAE7DC]">
        <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] space-y-3 text-center">
          <div className="w-10 h-10 bg-[#F3ECE1] text-[#C19A6B] rounded-full flex items-center justify-center mx-auto">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-editorial text-xl font-normal text-[#121212]">Italian Mills Only</h3>
          <p className="text-xs text-gray-600 font-light leading-relaxed">
            100% Mongolian cashmere, Tuscan nappa leather, and Biella virgin wools.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] space-y-3 text-center">
          <div className="w-10 h-10 bg-[#F3ECE1] text-[#C19A6B] rounded-full flex items-center justify-center mx-auto">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-editorial text-xl font-normal text-[#121212]">AI Style Personalization</h3>
          <p className="text-xs text-gray-600 font-light leading-relaxed">
            Custom styling engines adapt product feeds to your personal silhouette.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] space-y-3 text-center">
          <div className="w-10 h-10 bg-[#F3ECE1] text-[#C19A6B] rounded-full flex items-center justify-center mx-auto">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-editorial text-xl font-normal text-[#121212]">Zero-Waste Production</h3>
          <p className="text-xs text-gray-600 font-light leading-relaxed">
            Small-batch artisanal drops ensure zero unsold inventory impact.
          </p>
        </div>
      </div>
    </div>
  );
};
