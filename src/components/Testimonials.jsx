import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../data/products';
import { Star, ShieldCheck, ThumbsUp, MessageSquare } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="avaliacoes" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-200/50 text-amber-900 text-xs font-semibold uppercase tracking-widest">
            <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
            <span>Voz dos Nossos Clientes</span>
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#2C261E]">
            Avaliações & <span className="gold-gradient-text">Recomendações</span>
          </h2>

          {/* Aggregate Rating Score */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400" />
              ))}
            </div>
            <span className="text-xl font-bold text-stone-900 font-serif-luxury">4.9 / 5.0</span>
            <span className="text-xs text-stone-500 uppercase tracking-wider font-semibold">
              (Mais de 1.400 clientes satisfeitos)
            </span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass-luxury border border-amber-200/60 shadow-xl space-y-4 relative flex flex-col justify-between hover:border-amber-400 transition-colors"
            >
              <div>
                {/* Header: User Info */}
                <div className="flex items-center justify-between border-b border-stone-200/50 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-amber-300 shadow-md"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif-luxury text-lg font-bold text-stone-900">{review.name}</h4>
                        {review.verified && (
                          <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                            <ShieldCheck className="w-3 h-3 text-emerald-600" />
                            Compra Verificada
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-stone-400">{review.date}</span>
                    </div>
                  </div>

                  <div className="flex text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Review Content */}
                <p className="text-stone-700 text-sm leading-relaxed italic font-light">
                  "{review.text}"
                </p>
              </div>

              {/* Purchased Product Tag */}
              <div className="pt-4 flex items-center justify-between text-xs text-stone-500 font-medium">
                <span className="text-amber-800 bg-amber-100/60 px-3 py-1 rounded-full font-semibold">
                  Produto: {review.boughtProduct}
                </span>
                <button className="flex items-center gap-1 hover:text-amber-700 transition-colors">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Útil (14)</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
