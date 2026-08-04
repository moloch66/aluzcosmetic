import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ShoppingBag, Sun, Search, Menu, X, Sparkles, Heart } from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar at Top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Top Announcement Bar */}
      <div className="bg-[#2C261E] text-[#F3E5AB] text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
        <span>Frete Grátis para todo o Brasil acima de R$ 250 | Ganhe 1 Mini Gua Sha de Quartzo de Presente</span>
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-luxury py-3 shadow-sm border-b border-amber-200/40'
            : 'bg-[#FAF8F5]/80 backdrop-blur-md py-5 border-b border-stone-200/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-stone-700 hover:text-amber-700 focus:outline-none"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-[#333] space-x-8 text-sm font-medium tracking-wider text-stone-700 uppercase">
            <a href="#colecao" className="hover:text-amber-600 transition-colors duration-200">
              Coleção
            </a>
            <a href="#destaques" className="hover:text-amber-600 transition-colors duration-200">
              Destaques
            </a>
            <a href="#rituais" className="hover:text-amber-600 transition-colors duration-200">
              Rituais
            </a>
            <a href="#beneficios" className="hover:text-amber-600 transition-colors duration-200">
              Benefícios
            </a>
          </nav>

          {/* Brand Logo */}
          <a href="#" className="flex flex-col items-center group">
            <div className="flex items-center gap-1.5">
              <Sun className="w-6 h-6 text-amber-500 group-hover:rotate-45 transition-transform duration-500 fill-amber-400/20" />
              <span className="font-serif-luxury text-3xl font-bold tracking-[0.25em] text-[#2C261E] group-hover:text-amber-700 transition-colors">
                ALUZ
              </span>
            </div>
            <span className="text-[9px] uppercase tracking-[0.3em] text-amber-700 font-semibold mt-[-2px]">
              Cosméticos de Sol
            </span>
          </a>

          {/* Action Icons */}
          <div className="flex items-center space-x-5">
            <button 
              className="p-2 text-stone-700 hover:text-amber-600 transition-colors"
              aria-label="Buscar produtos"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={onOpenCart}
              className="relative p-2 text-stone-700 hover:text-amber-600 transition-colors flex items-center gap-1.5 group"
              aria-label="Carrinho de compras"
            >
              <div className="relative">
                <ShoppingBag className="w-6 h-6 text-[#2C261E] group-hover:text-amber-600 transition-colors" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-md border border-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </div>
              <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider text-stone-600 group-hover:text-amber-600">
                Sacola
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-luxury border-b border-amber-200/50 px-6 py-5"
          >
            <div className="flex flex-col space-y-4 font-medium uppercase text-sm text-stone-800 tracking-wider">
              <a 
                href="#colecao" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-amber-600 py-1 border-b border-stone-200/50"
              >
                Coleção de Sol
              </a>
              <a 
                href="#destaques" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-amber-600 py-1 border-b border-stone-200/50"
              >
                Destaques & Balmos
              </a>
              <a 
                href="#rituais" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-amber-600 py-1 border-b border-stone-200/50"
              >
                Rituais de Bem-Estar
              </a>
              <a 
                href="#beneficios" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-amber-600 py-1 border-b border-stone-200/50"
              >
                Fórmula Clean & Natural
              </a>
              <a 
                href="#avaliacoes" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-amber-600 py-1"
              >
                Avaliações
              </a>
            </div>
          </motion.div>
        )}
      </header>
    </>
  );
}
