import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Sparkles, Send, CheckCircle2 } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  return (
    <section className="py-20 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-14 glass-dark-luxury text-amber-100 shadow-2xl border border-amber-400/40 relative overflow-hidden text-center space-y-6">
          
          {/* Background Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold uppercase tracking-widest border border-amber-400/30">
              <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
              <span>Clube Sol VIP ALUZ</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Receba Nossas <span className="gold-gradient-text">Promoções & Rituais</span>
            </h2>

            <p className="text-stone-300 text-sm sm:text-base font-light">
              Assine nossa newsletter para receber convites exclusivos, lançamentos em primeira mão e um cupom de 15% OFF na sua primeira compra.
            </p>

            {/* Newsletter Form */}
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-900/60 border border-emerald-400/40 text-emerald-200 p-4 rounded-2xl flex items-center justify-center gap-3 font-semibold text-sm"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Bem-vindo(a) ao Clube ALUZ! Verifique seu e-mail para seu cupom de 15% OFF.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 pt-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu melhor e-mail..."
                  required
                  className="flex-1 px-6 py-4 rounded-full bg-stone-900/80 border border-amber-400/40 text-white placeholder-stone-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 text-sm"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-stone-950 font-bold rounded-full hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/20 uppercase tracking-wider text-xs flex items-center justify-center gap-2"
                >
                  <span>Cadastrar</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

            <p className="text-[11px] text-stone-400 pt-2 font-light">
              Respeitamos sua privacidade. Cancele sua inscrição a qualquer momento.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
