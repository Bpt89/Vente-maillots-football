import React from 'react';
import { motion } from 'motion/react';
import { ViewState } from '../types';

interface HomeProps {
  onViewChange: (view: ViewState) => void;
}

export const Home: React.FC<HomeProps> = ({ onViewChange }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-20"
    >
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden bg-primary -mt-px">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida/ADBb0ugtk7EsxhG-y2tIHW_Y8mVlZqTyxS4z47Bkduqvc10bFFVQp7BMFeWqhMsV_htuy_ZNckn9J1A5z5fMA_mr2WiG1F_NTNkc24dECst9u3D-B-QydTJ30r11IFAe6jK0l-gkV_PY0bw3Rme3SCNtLSTjZs0RsXKOAusztWM67_29LXWrKfoA5UnLsFAu5Q8SEMlGtumG4DTjBTj2m2e-EbBhEMPYVh8tv2qnLnr89MTMWrTk4Pq1Hyv1zrTC--HXdrB6GsUazQvZzQ" 
            alt="Stadium Context"
            className="w-full h-full object-cover opacity-60 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl">
            <span className="inline-block py-1 px-3 bg-secondary text-on-secondary font-display text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Authentic Matchwear 24/25
            </span>
            <h2 className="font-display text-6xl md:text-7xl font-black text-white leading-tight mb-8">
              ENGINEERED FOR THE <span className="text-secondary-fixed">MOMENT.</span>
            </h2>
            <p className="font-sans text-lg text-white/80 mb-10 max-w-lg leading-relaxed">
              Experience the intersection of high-performance fabric technology and football heritage. Our latest collection is now live.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onViewChange('shop')}
                className="bg-secondary-container text-on-secondary-container px-8 py-4 font-display font-bold uppercase tracking-wider hover:bg-secondary-fixed transition-all shadow-xl active:scale-95"
              >
                SHOP THE COLLECTION
              </button>
              <button 
                onClick={() => onViewChange('shop')}
                className="border border-white text-white px-8 py-4 font-display font-bold uppercase tracking-wider hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                VIEW NEW ARRIVALS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Leagues Browse */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h3 className="font-display text-2xl font-black uppercase text-primary">SHOP BY LEAGUE</h3>
            <p className="text-on-surface-variant mt-2">The world's elite divisions, all in one place.</p>
          </div>
          <button onClick={() => onViewChange('shop')} className="font-display text-sm text-secondary hover:underline uppercase tracking-wider">
            Explore All Leagues
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {['PREMIER LEAGUE', 'LA LIGA', 'SERIE A', 'BUNDESLIGA', 'LIGUE 1'].map((league) => (
            <button 
              key={league}
              onClick={() => onViewChange('shop')}
              className="group relative aspect-square bg-surface-container-low flex items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 mesh-texture opacity-20"></div>
              <span className="relative z-10 font-display text-xs font-bold text-on-surface-variant group-hover:text-primary transition-colors text-center px-4">
                {league}
              </span>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            </button>
          ))}
        </div>
      </section>

      {/* Trending Kits - Bento */}
      <section className="bg-primary-container py-24 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="font-display text-3xl font-black uppercase mb-12">TRENDING KITS</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[700px]">
            <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden bg-surface-container-low">
              <img 
                src="https://lh3.googleusercontent.com/aida/ADBb0ugtk7EsxhG-y2tIHW_Y8mVlZqTyxS4z47Bkduqvc10bFFVQp7BMFeWqhMsV_htuy_ZNckn9J1A5z5fMA_mr2WiG1F_NTNkc24dECst9u3D-B-QydTJ30r11IFAe6jK0l-gkV_PY0bw3Rme3SCNtLSTjZs0RsXKOAusztWM67_29LXWrKfoA5UnLsFAu5Q8SEMlGtumG4DTjBTj2m2e-EbBhEMPYVh8tv2qnLnr89MTMWrTk4Pq1Hyv1zrTC--HXdrB6GsUazQvZzQ" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Feature kit"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="absolute bottom-10 left-10 p-4">
                <span className="bg-secondary text-on-primary px-3 py-1 font-display text-[10px] uppercase font-bold mb-4 inline-block">Best Seller</span>
                <h4 className="font-display text-3xl font-black mb-4">CHAMPIONS LEAGUE SPECIAL</h4>
                <p className="text-white/70 mb-6">Limited edition commemorative match-day kit.</p>
                <button 
                  onClick={() => onViewChange('shop')}
                  className="font-display text-sm uppercase border-b-2 border-white pb-1 hover:text-secondary-fixed hover:border-secondary-fixed transition-colors"
                >
                  Shop Now
                </button>
              </div>
            </div>
            
            <div className="relative group overflow-hidden bg-surface-container-low">
              <img 
                src="https://lh3.googleusercontent.com/aida/ADBb0ugtk7EsxhG-y2tIHW_Y8mVlZqTyxS4z47Bkduqvc10bFFVQp7BMFeWqhMsV_htuy_ZNckn9J1A5z5fMA_mr2WiG1F_NTNkc24dECst9u3D-B-QydTJ30r11IFAe6jK0l-gkV_PY0bw3Rme3SCNtLSTjZs0RsXKOAusztWM67_29LXWrKfoA5UnLsFAu5Q8SEMlGtumG4DTjBTj2m2e-EbBhEMPYVh8tv2qnLnr89MTMWrTk4Pq1Hyv1zrTC--HXdrB6GsUazQvZzQ" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="London home"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:opacity-40 transition-opacity"></div>
              <div className="absolute top-4 right-4 bg-secondary-fixed text-on-secondary-fixed px-3 py-1 font-display text-[10px] font-bold">£85.00</div>
              <div className="absolute bottom-4 left-4">
                <h4 className="font-display text-sm uppercase font-bold tracking-wider">London Home 24/25</h4>
              </div>
            </div>

            <div className="relative group overflow-hidden bg-surface-container-low">
              <img 
                src="https://lh3.googleusercontent.com/aida/ADBb0ugtk7EsxhG-y2tIHW_Y8mVlZqTyxS4z47Bkduqvc10bFFVQp7BMFeWqhMsV_htuy_ZNckn9J1A5z5fMA_mr2WiG1F_NTNkc24dECst9u3D-B-QydTJ30r11IFAe6jK0l-gkV_PY0bw3Rme3SCNtLSTjZs0RsXKOAusztWM67_29LXWrKfoA5UnLsFAu5Q8SEMlGtumG4DTjBTj2m2e-EbBhEMPYVh8tv2qnLnr89MTMWrTk4Pq1Hyv1zrTC--HXdrB6GsUazQvZzQ" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Catalan third"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:opacity-40 transition-opacity"></div>
              <div className="absolute top-4 right-4 bg-secondary-fixed text-on-secondary-fixed px-3 py-1 font-display text-[10px] font-bold">£90.00</div>
              <div className="absolute bottom-4 left-4">
                <h4 className="font-display text-sm uppercase font-bold tracking-wider">Catalan Third Kit</h4>
              </div>
            </div>

            <div className="md:col-span-2 relative group overflow-hidden bg-surface-container-low h-full">
              <img 
                src="https://lh3.googleusercontent.com/aida/ADBb0ugtk7EsxhG-y2tIHW_Y8mVlZqTyxS4z47Bkduqvc10bFFVQp7BMFeWqhMsV_htuy_ZNckn9J1A5z5fMA_mr2WiG1F_NTNkc24dECst9u3D-B-QydTJ30r11IFAe6jK0l-gkV_PY0bw3Rme3SCNtLSTjZs0RsXKOAusztWM67_29LXWrKfoA5UnLsFAu5Q8SEMlGtumG4DTjBTj2m2e-EbBhEMPYVh8tv2qnLnr89MTMWrTk4Pq1Hyv1zrTC--HXdrB6GsUazQvZzQ" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Boutique"
              />
              <div className="absolute inset-0 bg-primary/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                <button 
                  onClick={() => onViewChange('shop')}
                  className="bg-white text-primary px-8 py-4 font-display font-bold uppercase tracking-widest text-xs"
                >
                  Discover All Training Wear
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
