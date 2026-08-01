import React, { useState } from 'react';
import { StyleProfile, Order, Product } from '../types';
import { User, Sparkles, Heart, Package, ShieldCheck, ArrowRight, Truck } from 'lucide-react';

interface AccountPageProps {
  styleProfile: StyleProfile | null;
  orders: Order[];
  wishlistProducts: Product[];
  onOpenStyleDna: () => void;
  onNavigateToShop: () => void;
  onSelectProduct: (product: Product) => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({
  styleProfile,
  orders,
  wishlistProducts,
  onOpenStyleDna,
  onNavigateToShop,
  onSelectProduct,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist'>('profile');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Account Header */}
      <div className="p-8 bg-[#121212] text-[#FAF9F6] rounded-3xl border border-[#C19A6B]/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#C19A6B]/20 border border-[#C19A6B] flex items-center justify-center text-[#C19A6B]">
            <User className="w-8 h-8" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C19A6B] font-bold block">
              AURACLUB Atelier VIP Member
            </span>
            <h1 className="font-editorial text-3xl font-light">Client Account Portal</h1>
            <p className="text-xs text-gray-400 font-light">
              Member ID: AC-88219 • Complimentary Express Shipping Unlocked
            </p>
          </div>
        </div>

        <button
          onClick={onOpenStyleDna}
          className="bg-[#C19A6B] hover:bg-[#a88255] text-white px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest cursor-pointer flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>{styleProfile ? 'Edit Style DNA' : 'Curate Style DNA'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#EAE7DC] text-xs font-semibold uppercase tracking-wider">
        <button
          onClick={() => setActiveTab('profile')}
          className={`py-3 px-6 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'profile'
              ? 'border-[#121212] text-[#121212]'
              : 'border-transparent text-gray-400 hover:text-[#121212]'
          }`}
        >
          AI Style DNA Profile
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`py-3 px-6 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'orders'
              ? 'border-[#121212] text-[#121212]'
              : 'border-transparent text-gray-400 hover:text-[#121212]'
          }`}
        >
          Orders & Tracking ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('wishlist')}
          className={`py-3 px-6 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'wishlist'
              ? 'border-[#121212] text-[#121212]'
              : 'border-transparent text-gray-400 hover:text-[#121212]'
          }`}
        >
          Saved Wishlist ({wishlistProducts.length})
        </button>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeTab === 'profile' && (
          <div className="p-8 bg-white rounded-3xl border border-[#EAE7DC] space-y-6">
            {styleProfile ? (
              <div className="space-y-6">
                <div className="p-6 bg-[#F3ECE1] rounded-2xl border border-[#D9CFC1]">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C19A6B] font-bold block mb-1">
                    Active Archetype
                  </span>
                  <h3 className="font-editorial text-3xl font-light text-[#121212] mb-1">
                    {styleProfile.archetype}
                  </h3>
                  <p className="text-xs text-gray-700 font-light italic">
                    "{styleProfile.tagline}"
                  </p>
                  <p className="text-xs text-gray-600 font-light mt-3 leading-relaxed">
                    {styleProfile.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#121212] mb-3">
                    Preferred Palette Swatches
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {styleProfile.colorPalette?.map((c, i) => (
                      <div
                        key={i}
                        className="p-3 bg-[#F5F3EE] rounded-xl flex items-center gap-2 text-xs"
                      >
                        <span
                          className="w-5 h-5 rounded-full border border-black/10"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span className="font-medium text-[#121212]">{c.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center space-y-4">
                <Sparkles className="w-10 h-10 text-[#C19A6B] mx-auto" />
                <h3 className="font-editorial text-2xl text-[#121212]">
                  No Style DNA Profile Configured Yet
                </h3>
                <button
                  onClick={onOpenStyleDna}
                  className="px-6 py-3 bg-[#121212] text-[#FAF9F6] rounded-full text-xs font-semibold uppercase tracking-widest cursor-pointer"
                >
                  Generate AI Style DNA
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="p-8 bg-white rounded-3xl border border-[#EAE7DC] space-y-6">
            {orders.length === 0 ? (
              <div className="py-12 text-center text-gray-500 font-editorial text-xl">
                No orders placed yet in this session.
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="p-6 bg-[#F5F3EE] rounded-2xl border border-[#EAE7DC] space-y-4"
                >
                  <div className="flex justify-between items-center pb-4 border-b border-[#EAE7DC]">
                    <div>
                      <span className="font-display font-bold text-[#121212] block">
                        Order #{order.id}
                      </span>
                      <span className="text-xs text-gray-500 font-light">
                        Date: {order.createdAt} • Carrier: DHL Express ({order.trackingNumber})
                      </span>
                    </div>
                    <span className="px-3 py-1 bg-[#121212] text-[#C19A6B] text-[10px] font-bold uppercase tracking-wider rounded-full">
                      {order.status}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex gap-3 items-center text-xs">
                        <img
                          src={item.image}
                          alt={item.productName}
                          className="w-10 h-12 object-cover rounded-lg bg-white"
                        />
                        <div className="flex-1">
                          <span className="font-editorial font-medium text-[#121212] block">
                            {item.productName}
                          </span>
                          <span className="text-gray-500 text-[10px]">
                            Qty: {item.quantity} • {item.selectedSize} / {item.selectedColor}
                          </span>
                        </div>
                        <span className="font-display font-bold">${item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div className="p-8 bg-white rounded-3xl border border-[#EAE7DC]">
            {wishlistProducts.length === 0 ? (
              <div className="py-12 text-center text-gray-500 font-editorial text-xl">
                Your wishlist is empty.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {wishlistProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => onSelectProduct(p)}
                    className="p-3 bg-[#F5F3EE] rounded-2xl border border-[#EAE7DC] flex gap-3 cursor-pointer group"
                  >
                    <img
                      src={p.images.front}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-20 object-cover rounded-xl bg-white"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-[#C19A6B] font-bold block">
                          {p.brand}
                        </span>
                        <h4 className="font-editorial text-sm font-medium text-[#121212] group-hover:text-[#C19A6B] line-clamp-1">
                          {p.name}
                        </h4>
                      </div>
                      <span className="font-display text-xs font-bold">${p.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
