import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, ShieldCheck, Sparkles, Check } from 'lucide-react';

export default function QuickViewModal({ product, onClose, onAddToCart }) {
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20 flex items-center justify-center">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#FAF8F5] rounded-3xl shadow-2xl border border-amber-300/40 overflow-hidden z-10 grid grid-cols-1 md:grid-cols-12"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 text-stone-500 hover:text-stone-900 bg-white/80 rounded-full backdrop-blur-md border border-stone-200"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Product Image Column */}
          <div className="md:col-span-6 relative bg-stone-100 min-h-[320px] md:min-h-[480px]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.tag && (
              <div className="absolute top-4 left-4 bg-amber-900/90 text-amber-200 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{product.tag}</span>
              </div>
            )}
          </div>

          {/* Product Details Column */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-amber-800">
                  {product.category} • {product.volume}
                </span>
                <h2 className="font-serif-luxury text-3xl font-bold text-stone-900 mt-1">
                  {product.name}
                </h2>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-stone-600 font-medium">
                  {product.rating} <span className="text-stone-400">({product.reviewsCount} avaliações)</span>
                </span>
              </div>

              {/* Price */}
              <div className="text-3xl font-serif-luxury font-bold text-stone-900 border-b border-stone-200 pb-4">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </div>

              {/* Description */}
              <p className="text-stone-600 text-sm leading-relaxed font-light">
                {product.description}
              </p>

              {/* Ingredients List */}
              {product.ingredients && (
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">Ingredientes em Destaque:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {product.ingredients.map((ing, i) => (
                      <span key={i} className="text-[11px] bg-amber-100/70 text-amber-900 px-2.5 py-1 rounded-lg font-medium">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-stone-200">
              <button
                onClick={handleAdd}
                className={`w-full py-4 rounded-full font-bold uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
                  added
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'bg-stone-900 text-amber-200 hover:bg-amber-600 hover:text-white shadow-lg'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Adicionado à Sacola!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Adicionar à Sacola de Sol</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-stone-500 font-light">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Pronta entrega • Envio para todo o Brasil em 24h</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
