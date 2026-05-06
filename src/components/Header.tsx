import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icons } from './Icons';
import { ViewState } from '../types';

interface HeaderProps {
  onViewChange: (view: ViewState) => void;
  currentView: ViewState;
  cartCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onViewChange, currentView, cartCount }) => {
  return (
    <header className="bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-12">
          <button 
            onClick={() => onViewChange('home')}
            className="font-display text-2xl font-black tracking-tighter text-primary"
          >
            ELITE KIT CO.
          </button>
          <nav className="hidden md:flex gap-8">
            {['SHOP ALL', 'LEAGUES', 'TEAMS', 'NEW ARRIVALS', 'LIFESTYLE'].map((item) => (
              <button
                key={item}
                onClick={() => onViewChange(item === 'SHOP ALL' ? 'shop' : 'home')}
                className={`font-display text-sm uppercase tracking-wider transition-colors ${
                  (item === 'SHOP ALL' && currentView === 'shop') 
                    ? 'text-secondary border-b-2 border-secondary font-bold pb-1' 
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-surface-container-low rounded-full transition-colors">
            <Icons.Search className="w-5 h-5" />
          </button>
          <button 
            onClick={() => onViewChange('checkout')}
            className="p-2 hover:bg-surface-container-low rounded-full transition-colors relative"
          >
            <Icons.ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-secondary text-on-secondary text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <button className="p-2 hover:bg-surface-container-low rounded-full transition-colors">
            <Icons.User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
