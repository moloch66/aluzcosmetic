import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Leaf, Droplets, Heart, ShieldAlert, Sparkles, CheckCircle } from 'lucide-react';

export default function ProductHotspots() {
  const [activeHotspot, setActiveHotspot] = useState(0);

  const features = [
    {
      id: 0,
      title: "Proteção FPS 50+",
      subtitle: "Escudo solar e viço imediato",
      description: "Filtros minerais de espectro amplo que protegem contra radiações UVA/UVB e luz azul sem deixar resíduo esbranquiçado.",
      icon: <Sun className="w-5 h-5" />,
      position: "top-12 left-4 sm:-left-8"
    },
    {
      id: 1,
      title: "Ingredientes Naturais",
      subtitle: "Ativos prensados a frio",
      description: "99% de matérias-primas botânicas e orgânicas provenientes da bio-diversidade brasileira e óleos virgens sustentáveis.",
      icon: <Leaf className="w-5 h-5" />,
      position: "top-48 left-2 sm:-left-12"
    },
    {
      id: 2,
      title: "Hidratação Duradoura",
      subtitle: "24h de retenção hídrica",
      description: "Infusão de Ácido Hialurônico Multiativo que atrai a umidade do ar e restaura o viço aveludado da pele durante todo o dia.",
      icon: <Droplets className="w-5 h-5" />,
      position: "bottom-16 left-4 sm:-left-8"
    },
    {
      id: 3,
      title: "Cruelty Free & Vegano",
      subtitle: "Respeito total à natureza",
      description: "Selo PETA certificado. Nenhuma fórmula ou ingrediente foi testado em animais em nenhuma fase de produção.",
      icon: <Heart className="w-5 h-5" />,
      position: "top-20 right-4 sm:-right-8"
    },
    {
      id: 4,
      title: "Livre de Parabenos",
      subtitle: "Fórmula Clean & Pura",
      description: "Isento de sulfatos, derivados de petróleo, ftalatos, silicone oclusivo e fragrâncias sintéticas irritantes.",
      icon: <ShieldAlert className="w-5 h-5" />,
      position: "bottom-24 right-4 sm:-right-8"
    }
  ];

  return (
    <section id="beneficios" className="py-24 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200/50 text-amber-900 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Padrão Ouro de Cosmetologia</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#2C261E] leading-tight">
            Estar em Harmonia e Livre de Preocupações <br className="hidden md:inline" />
            <span className="gold-gradient-text italic font-normal">é a Escolha Natural.</span>
          </h2>

          <p className="text-stone-600 text-base font-light">
            Clique nos selos de bioativos abaixo para explorar a anatomia da nossa fórmula de alta pureza.
          </p>
        </div>

        {/* Central Interactive Bottle with Hotspots */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Feature Selector Cards */}
          <div className="lg:col-span-4 space-y-3">
            {features.slice(0, 3).map((item) => (
              <motion.div
                key={item.id}
                onClick={() => setActiveHotspot(item.id)}
                whileHover={{ scale: 1.02 }}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 ${
                  activeHotspot === item.id
                    ? 'glass-luxury border-2 border-amber-400 shadow-xl bg-amber-100/40'
                    : 'bg-white/40 border border-stone-200/60 hover:bg-white/80'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`p-3 rounded-xl ${activeHotspot === item.id ? 'bg-stone-900 text-amber-300' : 'bg-amber-100 text-amber-800'}`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-lg font-bold text-stone-900">{item.title}</h3>
                    <p className="text-xs text-stone-500 font-medium">{item.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center Column: Animated Central Serum Bottle */}
          <div className="lg:col-span-4 flex justify-center relative my-8 lg:my-0">
            <div className="relative">
              {/* Golden Sun Glow Behind Bottle */}
              <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-amber-400/40 via-yellow-300/30 to-amber-200/20 blur-2xl animate-halo" />
              
              <motion.img
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                src="https://images.unsplash.com/photo-1608248597263-00079e9603f9?q=80&w=600&auto=format&fit=crop"
                alt="ALUZ Sérum Bottle Showcase"
                className="relative z-10 w-64 sm:w-72 rounded-3xl shadow-2xl border-2 border-white/60 object-cover"
              />

              {/* Glowing Rays indicator */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                <div className="w-80 h-80 rounded-full border border-amber-300/30 animate-ping opacity-25" />
              </div>
            </div>
          </div>

          {/* Right Column: Feature Selector Cards */}
          <div className="lg:col-span-4 space-y-3">
            {features.slice(3, 5).map((item) => (
              <motion.div
                key={item.id}
                onClick={() => setActiveHotspot(item.id)}
                whileHover={{ scale: 1.02 }}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 ${
                  activeHotspot === item.id
                    ? 'glass-luxury border-2 border-amber-400 shadow-xl bg-amber-100/40'
                    : 'bg-white/40 border border-stone-200/60 hover:bg-white/80'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className={`p-3 rounded-xl ${activeHotspot === item.id ? 'bg-stone-900 text-amber-300' : 'bg-amber-100 text-amber-800'}`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-lg font-bold text-stone-900">{item.title}</h3>
                    <p className="text-xs text-stone-500 font-medium">{item.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Active Description Box */}
            <div className="p-5 rounded-2xl glass-dark-luxury text-amber-100 shadow-xl mt-4 space-y-2 border border-amber-400/40">
              <div className="flex items-center gap-2 text-amber-400 text-xs uppercase font-bold tracking-wider">
                <CheckCircle className="w-4 h-4" />
                <span>{features[activeHotspot].title}</span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed font-light">
                {features[activeHotspot].description}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
