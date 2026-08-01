import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { OutfitsPage } from './pages/OutfitsPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { JournalPage } from './pages/JournalPage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { AccountPage } from './pages/AccountPage';

import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { AiStyleDnaModal } from './components/AiStyleDnaModal';
import { AiOutfitBuilderModal } from './components/AiOutfitBuilderModal';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { AiStylistChat } from './components/AiStylistChat';

import { MobileBottomNav } from './components/MobileBottomNav';
import { ALL_PRODUCTS } from './data/products';
import { Product, CartItem, StyleProfile, Order } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewParam, setViewParam] = useState<string | undefined>(undefined);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart & Wishlist State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('auraclub_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('auraclub_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [styleProfile, setStyleProfile] = useState<StyleProfile | null>(() => {
    const saved = localStorage.getItem('auraclub_style_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const [orders, setOrders] = useState<Order[]>([]);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  // Modals
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isStyleDnaOpen, setIsStyleDnaOpen] = useState(false);
  const [isOutfitBuilderOpen, setIsOutfitBuilderOpen] = useState(false);
  const [seedProductForOutfit, setSeedProductForOutfit] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Save state
  useEffect(() => {
    localStorage.setItem('auraclub_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('auraclub_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    if (styleProfile) {
      localStorage.setItem('auraclub_style_profile', JSON.stringify(styleProfile));
    }
  }, [styleProfile]);

  // Navigation Helper
  const handleNavigate = (view: string, param?: string) => {
    if (view === 'style-dna') {
      setIsStyleDnaOpen(true);
      return;
    }
    setCurrentView(view);
    setViewParam(param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart Actions
  const handleAddToCart = (product: Product, size: string, color: string, quantity = 1) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (ci) =>
          ci.product.id === product.id &&
          ci.selectedSize === size &&
          ci.selectedColor === color
      );
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += quantity;
        return copy;
      }
      return [
        ...prev,
        {
          product,
          quantity,
          selectedSize: size || product.sizes[0] || 'M',
          selectedColor: color || product.colors[0]?.name || 'Standard',
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (
    productId: string,
    size: string,
    color: string,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((ci) => {
          if (
            ci.product.id === productId &&
            ci.selectedSize === size &&
            ci.selectedColor === color
          ) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter((ci): ci is CartItem => ci !== null)
    );
  };

  const handleRemoveCartItem = (productId: string, size: string, color: string) => {
    setCartItems((prev) =>
      prev.filter(
        (ci) =>
          !(
            ci.product.id === productId &&
            ci.selectedSize === size &&
            ci.selectedColor === color
          )
      )
    );
  };

  const handleAddOutfitToCart = (products: Product[]) => {
    products.forEach((p) => {
      handleAddToCart(p, p.sizes[0] || 'M', p.colors[0]?.name || 'Standard', 1);
    });
    setIsOutfitBuilderOpen(false);
    setIsCartOpen(true);
  };

  // Wishlist Actions
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  // Quick Actions
  const handleOpenOutfitBuilder = (product: Product) => {
    setSeedProductForOutfit(product);
    setIsOutfitBuilderOpen(true);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    handleNavigate('product-detail');
  };

  const handleOrderComplete = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setActiveOrder(order);
    setCartItems([]);
    handleNavigate('order-tracking');
  };

  const wishlistProducts = ALL_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#121212] flex flex-col font-sans selection:bg-[#C19A6B] selection:text-white">
      {/* Sticky Top Bar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        cartItems={cartItems}
        wishlistIds={wishlistIds}
        styleProfile={styleProfile}
        onOpenStyleDna={() => setIsStyleDnaOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => handleNavigate('account')}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            products={ALL_PRODUCTS}
            styleProfile={styleProfile}
            onNavigate={handleNavigate}
            onOpenStyleDna={() => setIsStyleDnaOpen(true)}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={(p) => setQuickViewProduct(p)}
            onBuildOutfit={handleOpenOutfitBuilder}
            onSelectProduct={handleSelectProduct}
            onQuickAddToCart={(p) =>
              handleAddToCart(p, p.sizes[0] || 'M', p.colors[0]?.name || 'Standard', 1)
            }
          />
        )}

        {currentView === 'shop' && (
          <ShopPage
            products={ALL_PRODUCTS}
            initialCategory={viewParam || 'all'}
            initialStyle={viewParam || 'all'}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={(p) => setQuickViewProduct(p)}
            onBuildOutfit={handleOpenOutfitBuilder}
            onSelectProduct={handleSelectProduct}
            onQuickAddToCart={(p) =>
              handleAddToCart(p, p.sizes[0] || 'M', p.colors[0]?.name || 'Standard', 1)
            }
          />
        )}

        {currentView === 'collections' && (
          <CollectionsPage
            onSelectCollection={(colName) => handleNavigate('shop', colName)}
            onOpenStyleDna={() => setIsStyleDnaOpen(true)}
          />
        )}

        {currentView === 'product-detail' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onAddOutfitToCart={handleAddOutfitToCart}
            onToggleWishlist={handleToggleWishlist}
            isWishlisted={wishlistIds.includes(selectedProduct.id)}
            onBuildOutfit={handleOpenOutfitBuilder}
            onNavigateToShop={() => handleNavigate('shop')}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentView === 'outfits' && (
          <OutfitsPage
            onAddOutfitToCart={handleAddOutfitToCart}
            onOpenStyleDna={() => setIsStyleDnaOpen(true)}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutPage
            cartItems={cartItems}
            onOrderComplete={handleOrderComplete}
            onNavigateToShop={() => handleNavigate('shop')}
          />
        )}

        {currentView === 'order-tracking' && (
          <OrderTrackingPage
            order={activeOrder}
            onNavigateToShop={() => handleNavigate('shop')}
          />
        )}

        {currentView === 'journal' && <JournalPage />}

        {currentView === 'about' && (
          <AboutPage onOpenStyleDna={() => setIsStyleDnaOpen(true)} />
        )}

        {currentView === 'faq' && <FaqPage />}

        {currentView === 'account' && (
          <AccountPage
            styleProfile={styleProfile}
            orders={orders}
            wishlistProducts={wishlistProducts}
            onOpenStyleDna={() => setIsStyleDnaOpen(true)}
            onNavigateToShop={() => handleNavigate('shop')}
            onSelectProduct={handleSelectProduct}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} onOpenStyleDna={() => setIsStyleDnaOpen(true)} />

      {/* Modals & Slide-overs */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onBuildOutfit={handleOpenOutfitBuilder}
      />

      <AiStyleDnaModal
        isOpen={isStyleDnaOpen}
        onClose={() => setIsStyleDnaOpen(false)}
        currentProfile={styleProfile}
        onSaveProfile={(prof) => setStyleProfile(prof)}
        onNavigateToShopWithCollection={(col) => handleNavigate('shop', col)}
      />

      <AiOutfitBuilderModal
        isOpen={isOutfitBuilderOpen}
        onClose={() => setIsOutfitBuilderOpen(false)}
        seedProduct={seedProductForOutfit}
        onAddOutfitToCart={handleAddOutfitToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => handleNavigate('checkout')}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
        onSelectStyle={(col) => handleNavigate('shop', col)}
      />

      {/* Floating AI Stylist Chat Widget */}
      <AiStylistChat />

      {/* Mobile Sticky Navigation Bar */}
      <MobileBottomNav
        currentView={currentView}
        onNavigate={handleNavigate}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenStyleDna={() => setIsStyleDnaOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />
    </div>
  );
}
