import React, { useState } from 'react';
import Navbar from './components/Navbar';
import FloatingSpheres from './components/FloatingSpheres';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import RitualsSection from './components/RitualsSection';
import ProductHotspots from './components/ProductHotspots';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import QuickViewModal from './components/QuickViewModal';
import { PRODUCTS } from './data/products';

export default function App() {
  const [cart, setCart] = useState([
    {
      ...PRODUCTS[1], // Pre-loaded with Sérum Facial for immediate interactivity
      quantity: 1
    }
  ]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Cart operations
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const scrollToCollection = () => {
    const el = document.getElementById('colecao');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-[#2C261E]">
      {/* Scroll-Driven Floating Golden Orbs Background */}
      <FloatingSpheres />

      {/* Glassmorphism Header */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Main Page Content */}
      <main className="relative z-10">
        <Hero onExploreClick={scrollToCollection} />

        <div id="destaques">
          <ProductShowcase
            products={PRODUCTS}
            onAddToCart={handleAddToCart}
            onQuickView={(prod) => setQuickViewProduct(prod)}
          />
        </div>

        <RitualsSection />

        <ProductHotspots />

        <Testimonials />

        <Newsletter />
      </main>

      {/* Luxury Footer */}
      <Footer />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}
