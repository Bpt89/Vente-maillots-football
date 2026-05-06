import React from 'react';
import { motion } from 'motion/react';
import { Icons } from './Icons';
import { CartItem } from '../types';

interface CheckoutProps {
  cart: CartItem[];
  onRemove: (itemId: string, options?: { size?: string; name?: string; number?: string }) => void;
  onUpdateQuantity: (itemId: string, delta: number, options?: { size?: string; name?: string; number?: string }) => void;
  onContinueShopping: () => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ cart, onRemove, onUpdateQuantity, onContinueShopping }) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (cart.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto px-6 py-32 text-center"
      >
        <div className="bg-surface-container-low p-16 rounded-[3rem] border border-outline-variant/20 shadow-sm inline-block">
          <Icons.ShoppingCart className="w-16 h-16 text-outline-variant mx-auto mb-6" />
          <h2 className="font-display text-3xl font-black uppercase tracking-tight text-primary mb-4">Your bag is empty</h2>
          <p className="text-on-surface-variant mb-10 max-w-sm mx-auto">Looks like you haven't selected your squad yet. Explore our latest kits to get started.</p>
          <button 
            onClick={onContinueShopping}
            className="bg-primary text-on-primary px-10 py-5 font-display font-black uppercase tracking-widest text-xs hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            Go to Shop
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-7xl mx-auto px-6 py-12"
    >
      <div className="mb-12">
        <h1 className="font-display text-4xl font-black uppercase tracking-tight text-primary">Your Pitch Selection</h1>
        <p className="font-sans text-on-surface-variant mt-2 text-lg">Complete your transfer by finalizing your order details below.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-8 space-y-16">
          <section className="space-y-8">
            <h2 className="font-display text-2xl font-black uppercase border-b border-outline-variant pb-4">Current Squad ({cart.length})</h2>
            {cart.map((item, index) => (
              <React.Fragment key={`${item.id}-${item.selectedSize}-${item.personalizedName}`}>
                <div className="flex gap-8 group">
                  <div className="w-32 h-44 bg-surface-container overflow-hidden rounded-2xl relative shadow-xl shrink-0">
                    <img src={item.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={item.name} />
                    <div className="absolute inset-0 jersey-texture"></div>
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-display text-sm font-black uppercase tracking-tight text-primary">{item.team} {item.name}</h3>
                        <p className="font-display text-[10px] font-bold text-on-surface-variant mt-1 uppercase tracking-widest">{item.brand} • Authentic Edition</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.selectedSize && (
                            <span className="bg-surface-container-high px-2 py-1 font-display text-[9px] font-black rounded uppercase">SIZE: {item.selectedSize}</span>
                          )}
                          {item.personalizedName && (
                            <span className="bg-secondary-container text-on-secondary-container px-2 py-1 font-display text-[9px] font-black rounded uppercase">NAME: {item.personalizedName}</span>
                          )}
                          {item.personalizedNumber && (
                            <span className="bg-secondary-container text-on-secondary-container px-2 py-1 font-display text-[9px] font-black rounded uppercase">NUMBER: {item.personalizedNumber}</span>
                          )}
                        </div>
                      </div>
                      <div className="bg-secondary-container text-on-secondary-container px-4 py-1 font-display font-black text-xs rounded-full shadow-md">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-outline-variant rounded-xl bg-white shadow-sm overflow-hidden">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1, { size: item.selectedSize, name: item.personalizedName, number: item.personalizedNumber })}
                          className="px-3 py-2 hover:bg-surface-container-low transition-colors"
                        >
                          <Icons.ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="px-4 font-display font-black text-sm">{item.quantity.toString().padStart(2, '0')}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1, { size: item.selectedSize, name: item.personalizedName, number: item.personalizedNumber })}
                          className="px-3 py-2 hover:bg-surface-container-low transition-colors"
                        >
                          <Icons.ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                      <button 
                        onClick={() => onRemove(item.id, { size: item.selectedSize, name: item.personalizedName, number: item.personalizedNumber })}
                        className="text-outline hover:text-error transition-colors flex items-center gap-2 font-display text-[10px] font-black uppercase tracking-widest"
                      >
                        <Icons.Trash2 className="w-4 h-4" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
                {index < cart.length - 1 && <div className="h-px bg-outline-variant/30"></div>}
              </React.Fragment>
            ))}
          </section>

          {/* Form Sections */}
          <section className="bg-surface-container-low p-10 rounded-3xl space-y-12 shadow-sm border border-outline-variant/20">
            <div>
              <h2 className="font-display text-2xl font-black uppercase mb-8 text-primary tracking-tight">Shipping Logistics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="font-display text-[10px] font-bold uppercase text-on-surface-variant tracking-[0.2em]">Full Name</label>
                  <input type="text" placeholder="ALEX MERCER" className="w-full bg-white border border-outline-variant focus:border-primary focus:ring-0 rounded-xl p-4 text-sm font-display font-black tracking-widest outline-none shadow-sm" />
                </div>
                <div className="space-y-2">
                  <label className="font-display text-[10px] font-bold uppercase text-on-surface-variant tracking-[0.2em]">Email Address</label>
                  <input type="email" placeholder="ALEX.M@ELITEKIT.COM" className="w-full bg-white border border-outline-variant focus:border-primary focus:ring-0 rounded-xl p-4 text-sm font-display font-black tracking-widest outline-none shadow-sm" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="font-display text-[10px] font-bold uppercase text-on-surface-variant tracking-[0.2em]">Shipping Address</label>
                  <input type="text" placeholder="123 STADIUM WAY, LONDON, UK" className="w-full bg-white border border-outline-variant focus:border-primary focus:ring-0 rounded-xl p-4 text-sm font-display font-black tracking-widest outline-none shadow-sm" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-black uppercase mb-8 text-primary tracking-tight">Payment Method</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2 flex gap-4">
                  <button className="flex-1 p-6 border-2 border-primary bg-white flex items-center justify-center gap-3 rounded-2xl shadow-lg group">
                    <Icons.CreditCard className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                    <span className="font-display font-black text-xs uppercase tracking-[0.2em]">CREDIT CARD</span>
                  </button>
                  <button className="flex-1 p-6 border border-outline-variant bg-surface-container flex items-center justify-center gap-3 rounded-2xl opacity-60 hover:opacity-100 transition-all hover:bg-white text-on-surface-variant">
                    <Icons.Wallet className="w-5 h-5" />
                    <span className="font-display font-black text-xs uppercase tracking-[0.2em]">PAYPAL</span>
                  </button>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="font-display text-[10px] font-bold uppercase text-on-surface-variant tracking-[0.2em]">Card Number</label>
                  <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full bg-white border border-outline-variant focus:border-primary focus:ring-0 rounded-xl p-4 text-sm font-display font-black tracking-widest outline-none shadow-sm" />
                </div>
                <div className="space-y-2">
                  <label className="font-display text-[10px] font-bold uppercase text-on-surface-variant tracking-[0.2em]">Expiry Date</label>
                  <input type="text" placeholder="MM / YY" className="w-full bg-white border border-outline-variant focus:border-primary focus:ring-0 rounded-xl p-4 text-sm font-display font-black tracking-widest outline-none shadow-sm" />
                </div>
                <div className="space-y-2">
                  <label className="font-display text-[10px] font-bold uppercase text-on-surface-variant tracking-[0.2em]">CVV</label>
                  <input type="text" placeholder="123" className="w-full bg-white border border-outline-variant focus:border-primary focus:ring-0 rounded-xl p-4 text-sm font-display font-black tracking-widest outline-none shadow-sm" />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Summary Sticky */}
        <div className="lg:col-span-4 sticky top-32">
          <section className="bg-primary text-on-primary p-10 rounded-[2rem] shadow-2xl space-y-8 relative overflow-hidden">
            <div className="absolute inset-0 jersey-texture opacity-10"></div>
            <h2 className="font-display text-2xl font-black uppercase border-b border-white/20 pb-4 relative z-10">Match Report</h2>
            <div className="space-y-4 py-4 relative z-10">
              <div className="flex justify-between items-center text-white/70">
                <span className="font-sans text-sm">Subtotal</span>
                <span className="font-display font-black text-sm text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-white/70">
                <span className="font-sans text-sm">Shipping (Standard)</span>
                <span className="font-display font-black text-sm text-secondary-fixed">FREE</span>
              </div>
              <div className="flex justify-between items-center text-white/70">
                <span className="font-sans text-sm">Tax Estimate (8%)</span>
                <span className="font-display font-black text-sm text-white">${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="h-px bg-white/20 relative z-10"></div>
            <div className="flex justify-between items-center py-4 relative z-10">
              <span className="font-display text-2xl font-black uppercase">Total Cost</span>
              <span className="font-display text-3xl font-black text-secondary-fixed shadow-[0_0_20px_rgba(255,224,136,0.3)]">${total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-secondary-fixed text-primary py-6 rounded-2xl font-display font-black uppercase text-sm tracking-[0.2em] shadow-xl hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3 relative z-10">
              CONFIRM TRANSFER <Icons.ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-center font-display text-[9px] font-bold text-white/40 tracking-[0.3em] relative z-10 uppercase">Secure Encrypted Checkout</p>
          </section>
        </div>
      </div>
    </motion.div>
  );
};
