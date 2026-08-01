import React from 'react';
import { ShoppingBag, Heart, Sparkles, Compass, Layers } from 'lucide-react';

interface MobileBottomNavProps {
  currentView: string;
  onNavigate: (view: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenStyleDna: () => void;
  onOpenCart: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentView,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenStyleDna,
  onOpenCart,
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#121212]/95 backdrop-blur-md text-[#FAF9F6] border-t border-white/10 px-3 py-2 flex items-center justify-around shadow-2xl">
      <button
        onClick={() => onNavigate('shop')}
        className={`flex flex-col items-center gap-1 p-1.5 transition-colors cursor-pointer ${
          currentView === 'shop' ? 'text-[#C19A6B]' : 'text-gray-400 hover:text-white'
        }`}
      >
        <Compass className="w-5 h-5" />
        <span className="text-[9px] uppercase tracking-wider font-medium">Shop</span>
      </button>

      <button
        onClick={() => onNavigate('outfits')}
        className={`flex flex-col items-center gap-1 p-1.5 transition-colors cursor-pointer ${
          currentView === 'outfits' ? 'text-[#C19A6B]' : 'text-gray-400 hover:text-white'
        }`}
      >
        <Layers className="w-5 h-5" />
        <span className="text-[9px] uppercase tracking-wider font-medium">Outfits</span>
      </button>

      <button
        onClick={onOpenStyleDna}
        className="flex flex-col items-center gap-1 p-1.5 transition-colors cursor-pointer text-[#C19A6B]"
      >
        <div className="p-1 bg-[#C19A6B]/20 rounded-full border border-[#C19A6B]/50">
          <Sparkles className="w-4 h-4 text-[#C19A6B]" />
        </div>
        <span className="text-[9px] uppercase tracking-wider font-bold text-[#C19A6B]">
          AI Stylist
        </span>
      </button>

      <button
        onClick={() => onNavigate('account')}
        className={`flex flex-col items-center gap-1 p-1.5 transition-colors relative cursor-pointer ${
          currentView === 'account' ? 'text-[#C19A6B]' : 'text-gray-400 hover:text-white'
        }`}
      >
        <Heart className="w-5 h-5" />
        {wishlistCount > 0 && (
          <span className="absolute top-1 right-2 w-3.5 h-3.5 bg-[#C19A6B] text-black text-[8px] font-bold rounded-full flex items-center justify-center">
            {wishlistCount}
          </span>
        )}
        <span className="text-[9px] uppercase tracking-wider font-medium">Saved</span>
      </button>

      <button
        onClick={onOpenCart}
        className="flex flex-col items-center gap-1 p-1.5 transition-colors relative text-gray-400 hover:text-white cursor-pointer"
      >
        <ShoppingBag className="w-5 h-5" />
        {cartCount > 0 && (
          <span className="absolute top-1 right-2 w-3.5 h-3.5 bg-[#C19A6B] text-black text-[8px] font-bold rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
        <span className="text-[9px] uppercase tracking-wider font-medium">Bag</span>
      </button>
    </div>
  );
};
