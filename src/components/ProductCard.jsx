import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Star, Sparkles, Check } from 'lucide-react';

export default function ProductCard({ product, onAddToCart, onQuickView }) {
  const [isHovered, setIsHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative rounded-3xl glass-luxury border border-amber-200/50 p-4 transition-all duration-500 hover:shadow-2xl hover:border-amber-300 hover:scale-[1.02] flex flex-col justify-between"
    >
      {/* Product Image Container */}
      <div className="relative h-72 w-full rounded-2xl overflow-hidden bg-stone-100 mb-4 cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={isHovered && product.secondaryImage ? product.secondaryImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
        />

        {/* Tag Badge */}
        {product.tag && (
          <div className="absolute top-3 left-3 bg-amber-900/90 backdrop-blur-md text-amber-200 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md border border-amber-500/30 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>{product.tag}</span>
          </div>
        )}

        {/* Quick View Floating Button */}
        <div className="absolute inset-0 bg-stone-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="p-3 bg-white/90 backdrop-blur-md text-stone-900 rounded-full hover:bg-amber-500 hover:text-white shadow-xl transition-all duration-200 transform translate-y-4 group-hover:translate-y-0"
            title="Espiadinha Rápida"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="space-y-2 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
            <span className="uppercase tracking-wider font-semibold text-amber-800">{product.category}</span>
            <span>{product.volume}</span>
          </div>

          <h3 
            onClick={() => onQuickView(product)}
            className="font-serif-luxury text-xl font-bold text-[#2C261E] hover:text-amber-700 transition-colors line-clamp-2 cursor-pointer leading-snug"
          >
            {product.name}
          </h3>
        </div>

        <div>
          {/* Rating */}
          <div className="flex items-center gap-1 my-2">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <span className="text-xs text-stone-600 font-medium">
              {product.rating} <span className="text-stone-400">({product.reviewsCount})</span>
            </span>
          </div>

          {/* Price & Add to Cart */}
          <div className="pt-3 border-t border-stone-200/60 flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-400 block font-light">Preço</span>
              <span className="font-serif-luxury text-2xl font-bold text-stone-900">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
            </div>

            <button
              onClick={handleAdd}
              className={`px-4 py-2.5 rounded-full font-semibold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                added
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-stone-900 text-amber-200 hover:bg-amber-600 hover:text-white shadow-md'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Adicionado</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Comprar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
