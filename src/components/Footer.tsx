import React from 'react';
import { Icons } from './Icons';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1">
          <h2 className="font-display text-3xl font-black text-secondary-fixed mb-6 uppercase">ELITE KIT CO.</h2>
          <p className="text-white/60 text-sm mb-6 leading-relaxed">
            Elevating the culture of the beautiful game through premium apparel and performance excellence.
          </p>
          <div className="flex gap-4">
            <Icons.Shield className="w-5 h-5 opacity-50 hover:opacity-100 cursor-pointer" />
            <Icons.Wind className="w-5 h-5 opacity-50 hover:opacity-100 cursor-pointer" />
            <Icons.Package className="w-5 h-5 opacity-50 hover:opacity-100 cursor-pointer" />
          </div>
        </div>
        <div>
          <h5 className="font-display text-sm uppercase tracking-widest text-secondary mb-6">SHOPPING</h5>
          <ul className="space-y-4">
            {['Shop All', 'New Arrivals', 'Training Wear', 'Size Guide'].map(item => (
              <li key={item}>
                <a href="#" className="text-white/60 hover:text-secondary-fixed text-sm uppercase font-display tracking-wider transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="font-display text-sm uppercase tracking-widest text-secondary mb-6">HELP</h5>
          <ul className="space-y-4">
            {['Shipping & Returns', 'Track Order', 'Contact Us', 'FAQs'].map(item => (
              <li key={item}>
                <a href="#" className="text-white/60 hover:text-secondary-fixed text-sm uppercase font-display tracking-wider transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5 className="font-display text-sm uppercase tracking-widest text-secondary mb-6">LEGAL</h5>
          <ul className="space-y-4">
            {['Privacy Policy', 'Terms of Service'].map(item => (
              <li key={item}>
                <a href="#" className="text-white/60 hover:text-secondary-fixed text-sm uppercase font-display tracking-wider transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/10 flex flex-col md:row justify-between items-center gap-6">
        <p className="text-white/40 text-[10px] uppercase font-display tracking-widest">© 2024 ELITE KIT CO. THE ART OF THE PITCH.</p>
        <div className="flex gap-4 opacity-30 grayscale">
          <Icons.CreditCard className="w-8 h-8" />
          <Icons.Wallet className="w-8 h-8" />
          <Icons.Truck className="w-8 h-8" />
        </div>
      </div>
    </footer>
  );
};
