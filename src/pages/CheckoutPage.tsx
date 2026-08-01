import React, { useState } from 'react';
import { CartItem, Order } from '../types';
import { ShieldCheck, Lock, Truck, ArrowRight, CheckCircle2 } from 'lucide-react';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onOrderComplete: (order: Order) => void;
  onNavigateToShop: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cartItems,
  onOrderComplete,
  onNavigateToShop,
}) => {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'applepay' | 'klarna'>('card');
  const [submitting, setSubmitting] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = subtotal >= 300 ? 0 : 25;
  const total = subtotal + shippingFee;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cartItems.length || submitting) return;

    setSubmitting(true);
    try {
      const orderPayload = {
        customerEmail: email,
        customerName: fullName,
        shippingAddress: { address, city, postalCode, country },
        items: cartItems.map((ci) => ({
          productId: ci.product.id,
          productName: ci.product.name,
          quantity: ci.quantity,
          price: ci.product.price,
          selectedSize: ci.selectedSize,
          selectedColor: ci.selectedColor,
          image: ci.product.images.front,
        })),
        subtotal,
        shippingFee,
        total,
        paymentMethod,
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const newOrder = await response.json();
      onOrderComplete(newOrder);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (!cartItems.length) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="font-editorial text-3xl text-[#121212]">Your Bag is Empty</h2>
        <button
          onClick={onNavigateToShop}
          className="px-8 py-3.5 bg-[#121212] text-[#FAF9F6] rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C19A6B]">
          Encrypted VIP Checkout
        </span>
        <h1 className="font-editorial text-4xl font-light text-[#121212]">
          Confirm Your Order
        </h1>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Customer Information & Address Form */}
        <div className="lg:col-span-7 space-y-8">
          {/* Contact */}
          <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] shadow-2xs space-y-4">
            <h3 className="font-editorial text-xl font-normal text-[#121212]">
              1. Customer Contact
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Lord / Lady Sterling"
                  className="w-full p-3 bg-[#F5F3EE] rounded-xl text-xs font-medium text-[#121212] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="presence@auraclub.com"
                  className="w-full p-3 bg-[#F5F3EE] rounded-xl text-xs font-medium text-[#121212] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] shadow-2xs space-y-4">
            <h3 className="font-editorial text-xl font-normal text-[#121212]">
              2. Express Courier Delivery Destination
            </h3>
            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="740 Park Avenue, Apt 12B"
                  className="w-full p-3 bg-[#F5F3EE] rounded-xl font-medium text-[#121212] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New York"
                    className="w-full p-3 bg-[#F5F3EE] rounded-xl font-medium text-[#121212] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10021"
                    className="w-full p-3 bg-[#F5F3EE] rounded-xl font-medium text-[#121212] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">
                    Country
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full p-3 bg-[#F5F3EE] rounded-xl font-medium text-[#121212] focus:outline-none cursor-pointer"
                  >
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>France</option>
                    <option>Germany</option>
                    <option>Japan</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] shadow-2xs space-y-4">
            <h3 className="font-editorial text-xl font-normal text-[#121212]">
              3. Payment Protocol
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'card', label: 'Credit Card (Visa/Amex)' },
                { id: 'applepay', label: 'Apple Pay' },
                { id: 'klarna', label: 'Klarna 4x Split' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPaymentMethod(p.id as any)}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    paymentMethod === p.id
                      ? 'border-[#121212] bg-[#121212] text-white'
                      : 'border-[#D7CFC2] bg-white text-[#121212]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 bg-white rounded-2xl border border-[#EAE7DC] shadow-md space-y-6">
            <h3 className="font-editorial text-2xl font-light text-[#121212] pb-4 border-b border-[#F0ECE1]">
              Order Summary
            </h3>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cartItems.map((ci, idx) => (
                <div key={idx} className="flex gap-3 text-xs">
                  <img
                    src={ci.product.images.front}
                    alt={ci.product.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-14 object-cover rounded-lg bg-[#F5F3EE]"
                  />
                  <div className="flex-1">
                    <h4 className="font-editorial font-medium text-[#121212] line-clamp-1">
                      {ci.product.name}
                    </h4>
                    <p className="text-[10px] text-gray-500">
                      Qty: {ci.quantity} • {ci.selectedSize} / {ci.selectedColor}
                    </p>
                    <p className="font-display font-bold text-[#121212] mt-0.5">
                      ${ci.product.price * ci.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#F0ECE1] space-y-2 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-display font-bold text-[#121212]">${subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Express Courier</span>
                <span className="font-medium text-emerald-700">
                  {shippingFee === 0 ? 'Complimentary' : '$25'}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#121212] pt-2 border-t border-[#F0ECE1]">
                <span>Total Due</span>
                <span className="font-display text-xl">${total}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-[#121212] hover:bg-black text-[#FAF9F6] rounded-2xl text-xs font-bold uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <span>Encrypting Order...</span>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-[#C19A6B]" />
                  <span>Authorize Order (${total})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
