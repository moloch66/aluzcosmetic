import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { Sparkles, Sun } from 'lucide-react';

export default function ProductShowcase({ products, onAddToCart, onQuickView }) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Hidratação & Brilho', 'Tratamento Noturno & Rejuvenescimento', 'Proteção Solar & Glow', 'Kit Completo de Tratamento'];

  const filteredProducts = selectedCategory === 'Todos'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <section id="colecao" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-200/40 text-amber-900 text-xs font-semibold uppercase tracking-widest">
            <Sun className="w-3.5 h-3.5 text-amber-600" />
            <span>Fórmulas Botanicas Exclusivas</span>
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#2C261E]">
            A Coleção <span className="gold-gradient-text">ALUZ</span>
          </h2>

          <p className="text-stone-600 text-base font-light">
            Texturas aveludadas, óleos virgens prensados a frio e fragrâncias botânicas delicadas que infundem viço e nutrição profunda em cada gota.
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 uppercase ${
                selectedCategory === category
                  ? 'bg-[#2C261E] text-amber-300 shadow-lg shadow-stone-900/10 scale-105'
                  : 'glass-luxury text-stone-700 border border-amber-200/50 hover:border-amber-400'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
