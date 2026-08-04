import React from 'react';
import { Sun, Share2, PhoneCall, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1C1814] text-stone-300 pt-16 pb-12 border-t border-amber-900/30 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-stone-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <Sun className="w-7 h-7 text-amber-400" />
              <span className="font-serif-luxury text-3xl font-bold tracking-[0.25em] text-white">
                ALUZ
              </span>
            </div>

            <p className="text-stone-400 text-sm leading-relaxed max-w-sm font-light">
              Cosméticos de alta performance formulados para nutrir, proteger e iluminar a pele com o poder restaurador da luz solar e dos bioativos da flora brasileira.
            </p>

            {/* Social Icons (Clean Inline SVGs) */}
            <div className="flex items-center gap-3 pt-2">
              {/* Instagram */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-stone-800/80 hover:bg-amber-500 hover:text-stone-950 transition-colors flex items-center justify-center text-amber-400 border border-stone-700"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-stone-800/80 hover:bg-amber-500 hover:text-stone-950 transition-colors flex items-center justify-center text-amber-400 border border-stone-700"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/>
                </svg>
              </a>

              {/* Pinterest */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-stone-800/80 hover:bg-amber-500 hover:text-stone-950 transition-colors flex items-center justify-center text-amber-400 border border-stone-700"
                aria-label="Pinterest"
              >
                <Share2 className="w-5 h-5" />
              </a>

              {/* WhatsApp */}
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-stone-800/80 hover:bg-amber-500 hover:text-stone-950 transition-colors flex items-center justify-center text-amber-400 border border-stone-700"
                aria-label="WhatsApp"
              >
                <PhoneCall className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="font-serif-luxury text-lg font-bold text-amber-300 mb-4">Navegação</h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><a href="#colecao" className="hover:text-amber-400 transition-colors">Sobre a ALUZ</a></li>
              <li><a href="#destaques" className="hover:text-amber-400 transition-colors">Produtos de Sol</a></li>
              <li><a href="#rituais" className="hover:text-amber-400 transition-colors">Rituais & Guias</a></li>
              <li><a href="#beneficios" className="hover:text-amber-400 transition-colors">Fórmulas Limpas</a></li>
              <li><a href="#avaliacoes" className="hover:text-amber-400 transition-colors">Depoimentos</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="font-serif-luxury text-lg font-bold text-amber-300 mb-4">Atendimento</h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Perguntas Frequentes (FAQ)</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Central de Ajuda</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Rastreie seu Pedido</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Fale Conosco</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Trocas e Devoluções</a></li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div>
            <h4 className="font-serif-luxury text-lg font-bold text-amber-300 mb-4">Políticas & Transparência</h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Política de Envio</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Sustentabilidade</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Compromisso Cruelty-Free</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} ALUZ Cosméticos de Sol. Todos os direitos reservados.</p>
          <div className="flex items-center gap-1">
            <span>Desenvolvido com</span>
            <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>e alta tecnologia de luz para o seu bem-estar.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
