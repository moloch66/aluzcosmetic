import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Sparkles, ArrowRight, ShieldCheck, Award, HeartHandshake } from 'lucide-react';

export default function Hero({ onExploreClick }) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-8 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Copy & Value Proposition */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 text-center lg:text-left space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-semibold uppercase tracking-widest shadow-xs">
              <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
              <span>Alta Botânica & Luz Solar</span>
            </div>

            <h1 className="font-serif-luxury text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#2C261E] leading-[1.1]">
              Beleza Inspirada <br className="hidden sm:inline" />
              pelo <span className="gold-gradient-text italic font-normal">Sol.</span>
            </h1>

            <p className="text-stone-600 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
              Fórmulas limpas, elixir de Rosa Mosqueta e bioativos iluminadores criados para resgatar o brilho natural e o bem-estar da sua pele.
            </p>

            {/* Micro badges */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-stone-700 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                <span>100% Ingredientes Naturais</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-600" />
                <span>Dermatologicamente Testado</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-amber-600" />
                <span>Cruelty-Free & Vegano</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#B89228] text-stone-900 font-bold rounded-full shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 group text-sm uppercase tracking-wider"
              >
                <span>Explorar Coleção de Luz</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#rituais"
                className="w-full sm:w-auto px-8 py-4 glass-luxury text-stone-800 font-semibold rounded-full border border-amber-300/50 hover:bg-amber-100/50 transition-all duration-300 text-center text-sm uppercase tracking-wider"
              >
                Conhecer Rituais
              </a>
            </div>
          </motion.div>

          {/* Right Column - Hero Visual Interactive Bottle Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-6 relative flex justify-center items-center"
          >
            {/* Luminous Sunburst Backdrop */}
            <div className="absolute w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] rounded-full bg-gradient-to-tr from-amber-300/40 via-yellow-200/50 to-amber-500/20 blur-2xl animate-halo" />

            {/* Floating Specular Card Overlay */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="relative z-10 p-4 sm:p-6 rounded-3xl glass-luxury border border-amber-300/40 shadow-2xl max-w-md w-full"
            >
              <div className="relative rounded-2xl overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop"
                  alt="ALUZ Sérum Facial Restaurador"
                  className="w-full h-[420px] object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                />

                {/* Golden Sun Badge */}
                <div className="absolute top-4 left-4 glass-dark-luxury px-3.5 py-1.5 rounded-full flex items-center gap-2 text-amber-300 text-xs font-semibold shadow-lg">
                  <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
                  <span>Elixir de Sol & Rosa Mosqueta</span>
                </div>

                {/* Floating Price Tag */}
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl border border-amber-200 text-stone-900">
                  <div className="text-[10px] uppercase font-bold text-amber-700 tracking-wider">A partir de</div>
                  <div className="text-lg font-serif-luxury font-bold text-stone-900">R$ 134,00</div>
                </div>
              </div>

              {/* Product Sub-caption */}
              <div className="mt-4 flex items-center justify-between text-stone-700 px-1">
                <div>
                  <h3 className="font-serif-luxury text-xl font-bold">ALUZ Sérum Facial</h3>
                  <p className="text-xs text-stone-500">Restaurador de Rosa Mosqueta & Açaí</p>
                </div>
                <div className="flex items-center gap-1 text-amber-500 text-sm font-bold">
                  ★ 5.0 <span className="text-stone-400 font-normal text-xs">(242)</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
