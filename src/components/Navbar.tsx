import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, User, Sparkles, Menu, X, ArrowRight } from 'lucide-react';
import { StyleProfile, CartItem } from '../types';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, params?: any) => void;
  cartItems: CartItem[];
  wishlistIds: string[];
  styleProfile: StyleProfile | null;
  onOpenStyleDna: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  cartItems,
  wishlistIds,
  styleProfile,
  onOpenStyleDna,
  onOpenSearch,
  onOpenCart,
  onOpenWishlist,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'collections', label: 'Collections' },
    { id: 'outfits', label: 'Outfits' },
    { id: 'style-dna', label: 'AI Style DNA' },
    { id: 'journal', label: 'Journal' },
    { id: 'about', label: 'About' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#121212] text-[#FAF9F6] text-[11px] tracking-[0.2em] uppercase py-2 px-4 text-center font-medium flex items-center justify-center gap-3">
        <span>Complimentary Express Courier on orders over $300</span>
        <span className="hidden md:inline-block w-1 h-1 rounded-full bg-[#C19A6B]" />
        <button
          onClick={onOpenStyleDna}
          className="hidden md:flex items-center gap-1.5 text-[#C19A6B] hover:underline cursor-pointer"
        >
          <Sparkles className="w-3 h-3" />
          <span>Curate Your AI Style DNA</span>
        </button>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#EAE7DC]/80 shadow-xs py-3'
            : 'bg-[#FAF9F6] py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden text-[#121212] p-1.5 rounded-md hover:bg-[#EAE7DC]/50 cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('home')}
              className="text-left group cursor-pointer"
            >
              <span className="font-display text-2xl md:text-3xl font-extrabold tracking-[0.18em] text-[#121212] block leading-none">
                AURACLUB
              </span>
              <span className="text-[9px] tracking-[0.25em] uppercase text-[#666666] font-medium block mt-1">
                Effortless Style. Personal Presence.
              </span>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-medium tracking-[0.15em] uppercase">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`transition-colors duration-200 relative py-1 cursor-pointer ${
                  currentView === link.id
                    ? 'text-[#121212] font-semibold'
                    : 'text-[#555555] hover:text-[#121212]'
                }`}
              >
                {link.label}
                {currentView === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#121212]" />
                )}
              </button>
            ))}
          </nav>

          {/* Actions Bar */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Active AI Style DNA Persona Pill */}
            {styleProfile ? (
              <button
                onClick={onOpenStyleDna}
                className="hidden sm:flex items-center gap-2 bg-[#F3ECE1] hover:bg-[#EAE1D2] text-[#121212] px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors border border-[#D9CFC1] cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C19A6B]" />
                <span className="truncate max-w-[120px] font-semibold">
                  {styleProfile.archetype}
                </span>
              </button>
            ) : (
              <button
                onClick={onOpenStyleDna}
                className="hidden sm:flex items-center gap-1.5 border border-[#121212] hover:bg-[#121212] hover:text-[#FAF9F6] text-[#121212] px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wider uppercase transition-all duration-200 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Style DNA</span>
              </button>
            )}

            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#121212] hover:bg-[#EAE7DC]/60 rounded-full transition-colors cursor-pointer"
              aria-label="Search clothing catalog"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Icon */}
            <button
              onClick={onOpenWishlist}
              className="p-2 text-[#121212] hover:bg-[#EAE7DC]/60 rounded-full transition-colors relative cursor-pointer"
              aria-label="View wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#C19A6B] text-[#FAF9F6] text-[9px] font-bold rounded-full flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={onOpenCart}
              className="p-2 bg-[#121212] text-[#FAF9F6] rounded-full hover:bg-[#2A2A2A] transition-colors relative flex items-center justify-center cursor-pointer"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C19A6B] text-[#FAF9F6] text-[9px] font-bold rounded-full flex items-center justify-center border border-[#FAF9F6]">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Customer Account Icon */}
            <button
              onClick={() => onNavigate('account')}
              className="hidden sm:block p-2 text-[#121212] hover:bg-[#EAE7DC]/60 rounded-full transition-colors cursor-pointer"
              aria-label="Account details"
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-4/5 max-w-sm bg-[#FAF9F6] h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#EAE7DC]">
                <span className="font-display text-2xl font-bold tracking-[0.15em]">
                  AURACLUB
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-full hover:bg-[#EAE7DC] cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile AI Persona Button */}
              <div className="mt-6 mb-8">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenStyleDna();
                  }}
                  className="w-full flex items-center justify-between bg-[#121212] text-[#FAF9F6] p-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#C19A6B]" />
                    <span>
                      {styleProfile ? styleProfile.archetype : 'Curate AI Style DNA'}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="flex flex-col gap-4 font-editorial text-2xl">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigate(link.id);
                    }}
                    className={`text-left transition-colors cursor-pointer ${
                      currentView === link.id
                        ? 'font-bold text-[#121212] underline decoration-1 underline-offset-8'
                        : 'text-[#666666] hover:text-[#121212]'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#EAE7DC] text-xs text-[#777777] space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('account');
                }}
                className="flex items-center gap-2 text-[#121212] font-semibold uppercase tracking-wider mb-3 cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>Customer Account & Orders</span>
              </button>
              <p>Motto: Wear the Vibe.</p>
              <p>© 2026 AURACLUB Atelier Paris.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
