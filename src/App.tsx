/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ViewState, Product, CartItem } from './types';
import { PRODUCTS } from './constants';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Shop } from './components/Shop';
import { ProductDetail } from './components/ProductDetail';
import { Checkout } from './components/Checkout';

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleProductSelect = (id: string) => {
    setSelectedProductId(id);
    setView('product');
    window.scrollTo(0, 0);
  };

  const handleAddToCart = (product: Product, options?: { size?: string; name?: string; number?: string }) => {
    setCart(prev => {
      const existing = prev.find(item => 
        item.id === product.id && 
        item.selectedSize === options?.size &&
        item.personalizedName === options?.name &&
        item.personalizedNumber === options?.number
      );

      if (existing) {
        return prev.map(item => 
          item === existing ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...prev, { 
        ...product, 
        quantity: 1, 
        selectedSize: options?.size,
        personalizedName: options?.name,
        personalizedNumber: options?.number
      }];
    });
    setView('checkout');
    window.scrollTo(0, 0);
  };

  const removeFromCart = (itemId: string, options?: { size?: string; name?: string; number?: string }) => {
    setCart(prev => prev.filter(item => 
      !(item.id === itemId && 
        item.selectedSize === options?.size &&
        item.personalizedName === options?.name &&
        item.personalizedNumber === options?.number)
    ));
  };

  const updateQuantity = (itemId: string, delta: number, options?: { size?: string; name?: string; number?: string }) => {
    setCart(prev => prev.map(item => {
      if (item.id === itemId && 
          item.selectedSize === options?.size &&
          item.personalizedName === options?.name &&
          item.personalizedNumber === options?.number) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const selectedProduct = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col selection:bg-secondary-container selection:text-on-secondary-container">
      <Header 
        onViewChange={(v) => { setView(v); window.scrollTo(0, 0); }} 
        currentView={view} 
        cartCount={cartCount}
      />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {view === 'home' && <Home key="home" onViewChange={setView} />}
          {view === 'shop' && <Shop key="shop" onProductSelect={handleProductSelect} />}
          {view === 'product' && (
            <ProductDetail 
              key="product"
              product={selectedProduct} 
              onBack={() => setView('shop')}
              onAddToCart={(options) => handleAddToCart(selectedProduct, options)}
            />
          )}
          {view === 'checkout' && (
            <Checkout 
              key="checkout" 
              cart={cart}
              onRemove={removeFromCart}
              onUpdateQuantity={updateQuantity}
              onContinueShopping={() => setView('shop')}
            />
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
