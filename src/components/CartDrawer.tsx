import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, size: string, color: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string, color: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 300;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeeded = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#FAF9F6] h-full shadow-2xl flex flex-col justify-between overflow-hidden z-10">
        {/* Header */}
        <div className="p-6 bg-[#121212] text-[#FAF9F6] flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#C19A6B]" />
            <h2 className="font-editorial text-2xl font-light">Your Shopping Bag</h2>
            <span className="text-xs text-gray-400">({cartItems.length})</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="p-4 bg-[#F3ECE1] border-b border-[#D9CFC1]">
          <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-[#121212] mb-1.5">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#C19A6B]" />
              {amountNeeded === 0
                ? 'You Unlocked Free Express Courier!'
                : `Add $${amountNeeded} for Free Express Courier`}
            </span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full h-1.5 bg-[#D7CFC2] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#121212] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="p-6 flex-1 overflow-y-auto space-y-4">
          {cartItems.length === 0 ? (
            <div className="py-20 text-center space-y-4 text-gray-500">
              <ShoppingBag className="w-12 h-12 mx-auto text-[#D7CFC2]" />
              <p className="font-editorial text-2xl text-[#121212]">Your Bag is Empty</p>
              <p className="text-xs font-light max-w-xs mx-auto">
                Explore our signature 25 collections or let AI Style DNA curate your presence.
              </p>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                className="p-3 bg-white rounded-xl border border-[#EAE7DC] flex gap-3 relative shadow-2xs"
              >
                <img
                  src={item.product.images.front}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-24 object-cover rounded-lg bg-[#F5F3EE] flex-shrink-0"
                />

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-editorial text-base font-medium text-[#121212] line-clamp-1 pr-4">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() =>
                          onRemoveItem(item.product.id, item.selectedSize, item.selectedColor)
                        }
                        className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[11px] text-gray-500 font-light mt-0.5">
                      Size: <span className="font-medium text-[#121212]">{item.selectedSize}</span> • Color:{' '}
                      <span className="font-medium text-[#121212]">{item.selectedColor}</span>
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-2">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 bg-[#F5F3EE] rounded-lg p-1 border border-[#EAE7DC]">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.product.id, item.selectedSize, item.selectedColor, -1)
                        }
                        className="p-1 hover:bg-white rounded-md text-[#121212] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold px-1.5">{item.quantity}</span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.product.id, item.selectedSize, item.selectedColor, 1)
                        }
                        className="p-1 hover:bg-white rounded-md text-[#121212] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-display text-sm font-bold text-[#121212]">
                      ${item.product.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout Trigger */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-white border-t border-[#EAE7DC] space-y-4">
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-display font-bold text-[#121212]">${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Express Courier</span>
                <span className="font-medium text-emerald-700">
                  {amountNeeded === 0 ? 'Complimentary' : '$25'}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#F0ECE1] flex justify-between items-center text-sm font-bold">
              <span className="uppercase tracking-wider">Total</span>
              <span className="font-display text-lg text-[#121212]">
                ${subtotal + (amountNeeded === 0 ? 0 : 25)}
              </span>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full py-4 bg-[#121212] hover:bg-black text-[#FAF9F6] rounded-2xl text-xs font-bold uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 text-[#C19A6B]" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 uppercase tracking-widest text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C19A6B]" />
              <span>Encrypted Checkout • 30-Day Compliments Return</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
