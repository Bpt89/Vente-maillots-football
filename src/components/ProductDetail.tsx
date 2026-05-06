import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Icons } from './Icons';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (options: { size: string; name?: string; number?: string }) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState('M');
  const [customName, setCustomName] = useState('');
  const [customNumber, setCustomNumber] = useState('');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 py-12"
    >
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-8 font-display text-xs font-bold uppercase tracking-widest"
      >
        <Icons.ChevronLeft className="w-4 h-4" /> Back to Shop
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          <div className="col-span-2 aspect-[4/5] bg-surface-container overflow-hidden rounded-2xl relative group shadow-2xl">
            <div className="jersey-texture absolute inset-0 z-0"></div>
            <motion.img 
              layoutId={product.id}
              src={product.image} 
              className="w-full h-full object-cover transition-transform duration-700"
              alt={product.name}
            />
            {product.badge && (
              <div className="absolute top-6 right-6 bg-secondary text-on-secondary px-4 py-2 rounded-full font-display text-xs font-bold uppercase tracking-widest shadow-xl flex items-center gap-2">
                <Icons.Shield className="w-3 h-3 fill-current" />
                {product.badge}
              </div>
            )}
          </div>
          <div className="aspect-square bg-surface-container-low rounded-2xl overflow-hidden shadow-xl group cursor-pointer border border-outline-variant/10">
            <img src={product.image} className="w-full h-full object-cover scale-150 grayscale group-hover:grayscale-0 transition-all duration-500" alt="Detail 1" />
          </div>
          <div className="aspect-square bg-surface-container-low rounded-2xl overflow-hidden shadow-xl group cursor-pointer border border-outline-variant/10">
            <img src={product.image} className="w-full h-full object-cover -scale-x-100 group-hover:scale-105 transition-all duration-500" alt="Detail 2" />
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="lg:col-span-5 flex flex-col gap-10">
          <div>
            <span className="font-display text-[11px] text-secondary uppercase tracking-[0.3em] font-black">{product.team} • {product.league}</span>
            <h1 className="font-display text-5xl font-black mt-4 text-primary leading-tight uppercase tracking-tight">{product.name}</h1>
            <div className="flex items-baseline gap-4 mt-4">
              <span className="font-display text-3xl font-black text-primary">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="font-display text-lg text-outline line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
          </div>

          <div className="font-sans text-on-surface-variant border-l-4 border-secondary-container pl-6 leading-relaxed bg-surface-container-low py-4 pr-4 rounded-r-xl">
            {product.description || 'Engineered for the elite. This kit combines recycled performance fabric with advanced moisture-wicking technology to keep you dry through 90 minutes of intensity.'}
          </div>

          {/* Size Selector */}
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <span className="font-display text-sm font-black text-primary uppercase tracking-widest">Select Size</span>
              <button className="text-secondary font-display text-[10px] uppercase font-bold underline underline-offset-4 hover:text-secondary-fixed transition-colors">Size Guide</button>
            </div>
            <div className="flex gap-2">
              {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`flex-1 py-4 border font-display text-xs font-bold transition-all ${
                    size === selectedSize ? 'border-2 border-primary bg-primary text-on-primary shadow-xl' : 'border-outline-variant hover:border-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Personalization */}
          <div className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant/20 flex flex-col gap-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Icons.Edit3 className="w-4 h-4 text-secondary" />
              <span className="font-display text-xs font-black text-primary uppercase tracking-widest">Personalize Your Kit</span>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2 space-y-2">
                <label className="font-display text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block">NAME (MAX 12)</label>
                <input 
                  type="text" 
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value.toUpperCase())}
                  maxLength={12}
                  placeholder="PLAYER NAME"
                  className="w-full bg-white border border-outline-variant focus:border-primary focus:ring-0 uppercase font-display text-sm font-black py-4 px-4 shadow-sm outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="font-display text-[10px] font-bold text-on-surface-variant uppercase tracking-widest block">NUMBER</label>
                <input 
                  type="text" 
                  value={customNumber}
                  onChange={(e) => setCustomNumber(e.target.value.replace(/\D/g, '').slice(0, 2))}
                  placeholder="10"
                  className="w-full bg-white border border-outline-variant focus:border-primary focus:ring-0 text-center font-display text-sm font-black py-4 px-4 shadow-sm outline-none transition-all"
                />
              </div>
            </div>
            <p className="text-[10px] text-on-surface-variant/70 uppercase font-bold tracking-tighter">Customized items are final sale and cannot be returned.</p>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => onAddToCart({ size: selectedSize, name: customName, number: customNumber })}
              className="w-full bg-secondary-container text-on-secondary-container py-6 font-display font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex justify-center items-center gap-3 group"
            >
              <Icons.ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Add to Pitch Bag
            </button>
            <button className="w-full border-2 border-primary text-primary py-6 font-display font-black uppercase tracking-[0.2em] hover:bg-primary hover:text-on-primary transition-all shadow-lg">
              Find in Store
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
