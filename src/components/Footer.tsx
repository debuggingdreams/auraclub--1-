import React, { useState } from 'react';
import { ArrowRight, Sparkles, Check, Globe } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, param?: string) => void;
  onOpenStyleDna: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenStyleDna }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [currency, setCurrency] = useState('USD ($)');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#121212] text-[#FAF9F6] pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Brand Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-display text-3xl md:text-4xl font-extrabold tracking-[0.18em] block">
              AURACLUB
            </span>
            <p className="font-editorial text-2xl font-light italic text-[#C19A6B]">
              "Effortless Style. Personal Presence. Wear the Vibe."
            </p>
            <p className="text-xs text-gray-400 font-light max-w-md leading-relaxed">
              An original fashion storytelling experience blending fine Italian craftsmanship, 25 signature luxury archetypes, and intelligent AI Style DNA personalization.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenStyleDna}
                className="inline-flex items-center gap-2 bg-[#C19A6B] hover:bg-[#a88255] text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Curate Your AI Style DNA</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
            <h3 className="font-editorial text-2xl font-light">
              Join the AURACLUB Private Journal
            </h3>
            <p className="text-xs text-gray-400 font-light">
              Receive private invitations to seasonal campaign drops, editorial lookbooks, and AI style recommendations.
            </p>

            {subscribed ? (
              <div className="p-4 bg-emerald-950/60 border border-emerald-500/40 rounded-2xl text-emerald-300 text-xs font-medium flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Welcome to the AURACLUB Private Journal. Confirmation dispatched.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#C19A6B]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#FAF9F6] hover:bg-[#EAE7DC] text-[#121212] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-white/10 text-xs">
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C19A6B] mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-gray-400 font-light">
              <li>
                <button onClick={() => onNavigate('collections', 'Old Money')} className="hover:text-white cursor-pointer">
                  Old Money
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('collections', 'Quiet Luxury')} className="hover:text-white cursor-pointer">
                  Quiet Luxury
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('collections', 'Minimalist')} className="hover:text-white cursor-pointer">
                  Minimalist
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('collections', 'Streetwear')} className="hover:text-white cursor-pointer">
                  Streetwear
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('collections')} className="hover:text-white text-[#C19A6B] font-medium cursor-pointer">
                  View All 25 Styles →
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C19A6B] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-gray-400 font-light">
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-white cursor-pointer">
                  Full Catalog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('outfits')} className="hover:text-white cursor-pointer">
                  Lookbook Outfits
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('journal')} className="hover:text-white cursor-pointer">
                  Journal & Trend Reports
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white cursor-pointer">
                  Brand Manifesto
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C19A6B] mb-4">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-gray-400 font-light">
              <li>
                <button onClick={() => onNavigate('account')} className="hover:text-white cursor-pointer">
                  Track Order
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('faq')} className="hover:text-white cursor-pointer">
                  FAQ & Shipping
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white cursor-pointer">
                  VIP Concierge
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('account')} className="hover:text-white cursor-pointer">
                  Member Portal
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C19A6B] mb-4">
              Region & Currency
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 bg-white/5 p-2.5 rounded-xl border border-white/10">
                <Globe className="w-4 h-4 text-[#C19A6B]" />
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="bg-transparent text-xs text-white focus:outline-none cursor-pointer w-full"
                >
                  <option className="bg-[#121212] text-white">USD ($) - United States</option>
                  <option className="bg-[#121212] text-white">EUR (€) - European Union</option>
                  <option className="bg-[#121212] text-white">GBP (£) - United Kingdom</option>
                  <option className="bg-[#121212] text-white">JPY (¥) - Japan</option>
                </select>
              </div>
              <p className="text-[10px] text-gray-500 font-light">
                Prices include global duties & express courier handling.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Rights */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-gray-500 font-light gap-4">
          <p>© 2026 AURACLUB Atelier Paris. All Rights Reserved. Motto: Wear the Vibe.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Craftsmanship</span>
            <span className="hover:text-white cursor-pointer">Sustainability Report</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
