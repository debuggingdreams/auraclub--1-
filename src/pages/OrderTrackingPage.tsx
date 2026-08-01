import React from 'react';
import { Order } from '../types';
import { CheckCircle2, Truck, Package, Clock, ShieldCheck, MapPin } from 'lucide-react';

interface OrderTrackingPageProps {
  order: Order | null;
  onNavigateToShop: () => void;
}

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({
  order,
  onNavigateToShop,
}) => {
  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="font-editorial text-3xl text-[#121212]">No Active Order Found</h2>
        <p className="text-xs text-gray-500">Please enter your tracking number or complete a checkout session.</p>
        <button
          onClick={onNavigateToShop}
          className="px-8 py-3.5 bg-[#121212] text-[#FAF9F6] rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer"
        >
          Explore Catalog
        </button>
      </div>
    );
  }

  const steps = [
    { label: 'Order Confirmed', completed: true, date: 'Today' },
    { label: 'Crafted & Dispatched', completed: order.status !== 'Pending', date: 'In Progress' },
    { label: 'Air Courier Transport', completed: order.status === 'In Transit' || order.status === 'Delivered', date: 'Expected 2 Days' },
    { label: 'Delivered to Doorstep', completed: order.status === 'Delivered', date: order.estimatedDelivery },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Top Banner */}
      <div className="p-8 bg-[#121212] text-[#FAF9F6] rounded-3xl border border-[#C19A6B]/40 text-center space-y-3 shadow-2xl">
        <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C19A6B] font-bold block">
          Order Dispatched • VIP Air Courier
        </span>
        <h1 className="font-editorial text-3xl sm:text-4xl font-light">
          Order #{order.id}
        </h1>
        <p className="text-xs text-gray-400 font-light max-w-md mx-auto">
          Tracking Code: <span className="text-white font-mono font-bold">{order.trackingNumber}</span> • Carrier: DHL Express Atelier
        </p>
      </div>

      {/* Tracking Timeline */}
      <div className="p-8 bg-white rounded-3xl border border-[#EAE7DC] shadow-sm space-y-6">
        <h3 className="font-editorial text-2xl font-light text-[#121212] pb-4 border-b border-[#F0ECE1]">
          Delivery Status
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {steps.map((step, idx) => (
            <div key={idx} className="space-y-2 text-center sm:text-left">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto sm:mx-0 text-xs font-bold ${
                  step.completed
                    ? 'bg-[#121212] text-[#C19A6B]'
                    : 'bg-[#F5F3EE] text-gray-400 border border-[#EAE7DC]'
                }`}
              >
                {idx + 1}
              </div>
              <h4 className="font-editorial text-base font-medium text-[#121212]">
                {step.label}
              </h4>
              <p className="text-[10px] text-gray-500 font-light">{step.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Items Summary */}
      <div className="p-8 bg-white rounded-3xl border border-[#EAE7DC] shadow-sm space-y-6">
        <h3 className="font-editorial text-2xl font-light text-[#121212] pb-4 border-b border-[#F0ECE1]">
          Items in this Shipment
        </h3>

        <div className="space-y-4">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex gap-4 items-center p-3 bg-[#F5F3EE] rounded-2xl">
              <img
                src={item.image}
                alt={item.productName}
                referrerPolicy="no-referrer"
                className="w-16 h-20 object-cover rounded-xl bg-white"
              />
              <div className="flex-1">
                <h4 className="font-editorial text-lg font-medium text-[#121212]">
                  {item.productName}
                </h4>
                <p className="text-xs text-gray-500 font-light">
                  Size: {item.selectedSize} • Color: {item.selectedColor} • Qty: {item.quantity}
                </p>
                <p className="font-display text-sm font-bold text-[#121212] mt-1">
                  ${item.price * item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#F0ECE1] flex justify-between text-xs text-gray-600 font-light">
          <span>Destination Address: {order.shippingAddress.address}, {order.shippingAddress.city}</span>
          <span className="font-bold text-[#121212]">Total Paid: ${order.total}</span>
        </div>
      </div>
    </div>
  );
};
