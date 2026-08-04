import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RITUALLS } from '../data/products';
import { Sun, Sunset, Moon, Sparkles, CheckCircle2, Clock } from 'lucide-react';

export default function RitualsSection() {
  const [activeRitualId, setActiveRitualId] = useState('morning');

  const activeRitual = RITUALLS.find(r => r.id === activeRitualId) || RITUALLS[0];

  const getIcon = (id) => {
    switch (id) {
      case 'morning':
        return <Sun className="w-5 h-5" />;
      case 'midday':
        return <Sparkles className="w-5 h-5" />;
      case 'evening':
        return <Moon className="w-5 h-5" />;
      default:
        return <Sun className="w-5 h-5" />;
    }
  };

  return (
    <section id="rituais" className="py-24 relative z-10 transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-200/50 text-amber-900 text-xs font-semibold uppercase tracking-widest">
            <Clock className="w-3.5 h-3.5 text-amber-700" />
            <span>Harmonia Solar & Bem-Estar</span>
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#2C261E]">
            Rituais de <span className="gold-gradient-text">Iluminação Diária</span>
          </h2>

          <p className="text-stone-600 text-base font-light">
            Acompanhe o ciclo natural do sol para nutrir a pele nos momentos exatos de renovação e proteção celular.
          </p>
        </div>

        {/* Ritual Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-full glass-luxury border border-amber-300/40 shadow-inner">
            {RITUALLS.map(ritual => (
              <button
                key={ritual.id}
                onClick={() => setActiveRitualId(ritual.id)}
                className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeRitualId === ritual.id
                    ? 'bg-[#2C261E] text-amber-300 shadow-md scale-105'
                    : 'text-stone-700 hover:text-amber-800'
                }`}
              >
                {getIcon(ritual.id)}
                <span>{ritual.time} - {ritual.subtitle.split('&')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Ritual Display Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRitual.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className={`rounded-3xl p-8 sm:p-12 glass-luxury border border-amber-300/50 shadow-2xl relative overflow-hidden bg-gradient-to-br ${activeRitual.bgColor}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="p-3 bg-amber-500/20 rounded-2xl text-amber-800">
                    {getIcon(activeRitual.id)}
                  </span>
                  <div>
                    <span className="text-xs uppercase font-bold text-amber-800 tracking-widest">{activeRitual.subtitle}</span>
                    <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">{activeRitual.title}</h3>
                  </div>
                </div>

                <p className="text-stone-700 text-base leading-relaxed font-light">
                  {activeRitual.description}
                </p>

                {/* Ritual Steps */}
                <div className="space-y-4 pt-4 border-t border-amber-300/40">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">Passos do Ritual:</h4>
                  {activeRitual.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-stone-800 font-medium bg-white/60 backdrop-blur-xs p-3.5 rounded-2xl border border-amber-200/50">
                      <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visual Decorative Imagery */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative">
                  <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-amber-400/30 to-yellow-200/40 blur-xl animate-pulse" />
                  <img
                    src={
                      activeRitual.id === 'morning'
                        ? 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=600&auto=format&fit=crop'
                        : activeRitual.id === 'midday'
                        ? 'https://images.unsplash.com/photo-1608248597263-00079e9603f9?q=80&w=600&auto=format&fit=crop'
                        : 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600&auto=format&fit=crop'
                    }
                    alt={activeRitual.title}
                    className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-3xl shadow-2xl border-2 border-white/60"
                  />
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
