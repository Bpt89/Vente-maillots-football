import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Icons } from './Icons';
import { PRODUCTS } from '../constants';

interface ShopProps {
  onProductSelect: (id: string) => void;
}

export const Shop: React.FC<ShopProps> = ({ onProductSelect }) => {
  const [selectedLeague, setSelectedLeague] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('Featured');

  let filteredProducts = PRODUCTS.filter(p => {
    const leagueMatch = !selectedLeague || p.league === selectedLeague;
    const brandMatch = !selectedBrand || p.brand === selectedBrand;
    return leagueMatch && brandMatch;
  });

  if (sortBy === 'Price: Low-High') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'Price: High-Low') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'Newest') {
    filteredProducts = [...filteredProducts].reverse();
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 py-12"
    >
      {/* Banner */}
      <div className="mb-12 relative rounded-3xl overflow-hidden group shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-transparent z-10 flex items-center px-12 md:px-24">
          <div className="max-w-md">
            <span className="text-secondary-fixed font-display text-[10px] tracking-[0.3em] mb-4 block font-black uppercase">Official Matchwear</span>
            <h1 className="text-white font-display text-5xl md:text-6xl font-black leading-tight mb-6 uppercase tracking-tighter italic">WIN FROM WITHIN</h1>
            <p className="text-white/70 text-base mb-8 max-w-sm">Engineered with next-gen AeroReady technology for maximum performance on the world's biggest stages.</p>
            <div className="flex gap-4">
              <div className="w-12 h-1 bg-secondary"></div>
              <div className="w-4 h-1 bg-white/20"></div>
              <div className="w-4 h-1 bg-white/20"></div>
            </div>
          </div>
        </div>
        <img 
          src="https://lh3.googleusercontent.com/aida/ADBb0ugtk7EsxhG-y2tIHW_Y8mVlZqTyxS4z47Bkduqvc10bFFVQp7BMFeWqhMsV_htuy_ZNckn9J1A5z5fMA_mr2WiG1F_NTNkc24dECst9u3D-B-QydTJ30r11IFAe6jK0l-gkV_PY0bw3Rme3SCNtLSTjZs0RsXKOAusztWM67_29LXWrKfoA5UnLsFAu5Q8SEMlGtumG4DTjBTj2m2e-EbBhEMPYVh8tv2qnLnr89MTMWrTk4Pq1Hyv1zrTC--HXdrB6GsUazQvZzQ" 
          className="w-full h-[400px] object-cover transition-transform duration-1000 group-hover:scale-105 mix-blend-overlay opacity-80"
          alt="Banner"
        />
        <div className="absolute inset-0 jersey-texture z-0 pointer-events-none"></div>
      </div>

      <div className="flex flex-col lg:flex-row gap-16">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-72 space-y-12 shrink-0">
          <div>
            <div className="flex justify-between items-center border-b-2 border-primary pb-4 mb-8">
              <h3 className="font-display text-base font-black uppercase tracking-tight text-primary">REFINE SQUAD</h3>
              {(selectedLeague || selectedBrand) && (
                <button 
                  onClick={() => { setSelectedLeague(null); setSelectedBrand(null); }}
                  className="text-[10px] font-bold text-secondary uppercase hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>
            
            <div className="space-y-10">
              <div>
                <h4 className="font-display text-[10px] font-black uppercase text-on-surface-variant mb-6 tracking-widest flex items-center justify-between">
                  LEAGUE <span>+</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1'].map(league => (
                    <button 
                      key={league}
                      onClick={() => setSelectedLeague(selectedLeague === league ? null : league)}
                      className={`px-4 py-2 border font-display text-[10px] font-bold uppercase tracking-wider transition-all ${
                        selectedLeague === league 
                          ? 'bg-primary text-on-primary border-primary shadow-lg' 
                          : 'border-outline-variant hover:border-primary text-on-surface-variant'
                      }`}
                    >
                      {league}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-[10px] font-black uppercase text-on-surface-variant mb-6 tracking-widest flex items-center justify-between">
                  BRAND <span>+</span>
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {['Adidas', 'Nike', 'Puma', 'Jordan'].map(brand => (
                    <button 
                      key={brand}
                      onClick={() => setSelectedBrand(selectedBrand === brand ? null : brand)}
                      className={`px-4 py-3 border font-display text-[10px] font-bold uppercase tracking-wider transition-all ${
                        selectedBrand === brand 
                          ? 'bg-secondary text-on-secondary border-secondary shadow-lg' 
                          : 'border-outline-variant hover:border-primary text-on-surface-variant'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-surface-container-low border border-outline-variant/30 rounded-2xl relative overflow-hidden group">
                <div className="absolute inset-0 mesh-texture opacity-10"></div>
                <h5 className="font-display text-xs font-black text-primary mb-2 relative z-10">ELITE MEMBERSHIP</h5>
                <p className="text-[10px] text-on-surface-variant/70 leading-relaxed mb-4 relative z-10">Access player-exclusive drops and limited edition heritage kits.</p>
                <button className="text-[10px] font-black text-secondary uppercase tracking-widest hover:translate-x-1 transition-transform relative z-10 flex items-center gap-2">
                  LEARN MORE <Icons.ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex flex-col md:row justify-between items-start md:items-center mb-12 gap-6">
            <div>
              <h2 className="font-display text-3xl font-black uppercase text-primary tracking-tighter italic">AUTHENTIC SELECTION</h2>
              <p className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest mt-1">Showing {filteredProducts.length} Results</p>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-low p-2 rounded-xl border border-outline-variant/20 shadow-sm w-full md:w-auto">
              <span className="text-[9px] font-black uppercase text-on-surface-variant font-display tracking-widest pl-4">Sort By:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent px-4 py-2 text-xs font-display font-black uppercase tracking-widest focus:ring-0 outline-none cursor-pointer"
              >
                <option>Featured</option>
                <option>Newest</option>
                <option>Price: Low-High</option>
                <option>Price: High-Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map(product => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                key={product.id} 
                className="group cursor-pointer"
                onClick={() => onProductSelect(product.id)}
              >
                <div className="relative aspect-[3/4] bg-surface-container-low overflow-hidden shadow-sm transition-all duration-500 group-hover:shadow-2xl rounded-sm border border-outline-variant/10">
                  <div className="jersey-texture absolute inset-0 z-0"></div>
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 mix-blend-multiply grayscale-[20%] group-hover:grayscale-0"
                  />
                  {product.badge && (
                    <div className="absolute top-4 left-4 z-20">
                      <span className="bg-primary text-on-primary px-3 py-1 font-display text-[9px] font-black tracking-[0.2em] shadow-md uppercase">
                        {product.badge}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-30">
                    <button className="w-full bg-secondary-container text-on-secondary-container py-4 font-display text-[10px] font-black uppercase tracking-widest shadow-xl active:scale-95">
                      View Details
                    </button>
                  </div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="mt-8 flex flex-col items-start space-y-2">
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[9px] font-black text-secondary uppercase tracking-[0.3em] font-display">
                      {product.team}
                    </span>
                    <span className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest">
                      {product.brand}
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-black text-primary group-hover:text-secondary transition-colors uppercase tracking-tight leading-tight w-full">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-base font-black font-display text-primary shadow-[0_4px_0_rgba(115,92,0,0.1)] group-hover:shadow-[0_4px_0_rgba(115,92,0,0.3)] transition-all">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-on-surface-variant/40 text-xs line-through font-display font-bold">${product.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-32 text-center">
              <Icons.Search className="w-12 h-12 text-outline-variant mx-auto mb-6 opacity-20" />
              <h3 className="font-display text-2xl font-black uppercase text-on-surface-variant/50">Tactical Error: No Kits Found</h3>
              <p className="text-on-surface-variant/40 mt-2">Try adjusting your filters to find your match.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
