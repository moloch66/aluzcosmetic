import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Sparkles, Check } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem }) {
  const [checkoutStep, setCheckoutStep] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 250.00;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleCheckout = () => {
    setCheckoutStep(true);
    setTimeout(() => {
      setCheckoutStep(false);
      onClose();
    }, 3500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-stone-900/60 backdrop-blur-xs"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-[#FAF8F5] shadow-2xl flex flex-col justify-between border-l border-amber-300/40 relative z-10"
          >
            {/* Header */}
            <div className="p-6 border-b border-stone-200/70 flex items-center justify-between glass-luxury">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-700" />
                <h3 className="font-serif-luxury text-2xl font-bold text-stone-900">Sua Sacola de Sol</h3>
                <span className="text-xs bg-amber-200 text-amber-900 font-bold px-2 py-0.5 rounded-full">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-stone-500 hover:text-stone-900 rounded-full hover:bg-stone-200/50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="bg-amber-100/60 p-4 border-b border-amber-200/60 text-xs">
              {remainingForFreeShipping > 0 ? (
                <p className="text-stone-700 mb-1.5 font-medium">
                  Faltam apenas <strong className="text-amber-900">R$ {remainingForFreeShipping.toFixed(2).replace('.', ',')}</strong> para Frete Grátis! 🚚
                </p>
              ) : (
                <p className="text-emerald-800 font-bold flex items-center gap-1 mb-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>Parabéns! Você ganhou Frete Grátis para todo o Brasil! 🎉</span>
                </p>
              )}
              <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 transition-all duration-500 rounded-full"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-stone-400 space-y-4 my-12">
                  <ShoppingBag className="w-16 h-16 text-amber-300 stroke-1" />
                  <p className="font-serif-luxury text-xl font-bold text-stone-700">Sua sacola está vazia</p>
                  <p className="text-xs text-stone-500 max-w-xs font-light">
                    Explore nossa coleção inspirada no sol e encontre o produto ideal para a sua pele.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3.5 rounded-2xl glass-luxury border border-amber-200/40 shadow-xs items-center"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-xl border border-stone-200 shrink-0"
                    />

                    <div className="flex-1 space-y-1">
                      <h4 className="font-serif-luxury text-sm font-bold text-stone-900 line-clamp-1">
                        {item.name}
                      </h4>
                      <div className="text-xs text-amber-800 font-semibold">
                        R$ {item.price.toFixed(2).replace('.', ',')}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 pt-1">
                        <div className="flex items-center border border-stone-300 rounded-full bg-white px-2 py-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-stone-600 hover:text-stone-900"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold px-2">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-stone-600 hover:text-stone-900"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-stone-400 hover:text-rose-600 p-1 transition-colors"
                          title="Remover item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-stone-200/70 glass-luxury space-y-4">
                <div className="space-y-1.5 text-xs text-stone-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-stone-900">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frete</span>
                    <span className="font-semibold text-amber-800">
                      {remainingForFreeShipping === 0 ? 'GRÁTIS' : 'Calculado no checkout'}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-stone-900 pt-2 border-t border-stone-200 font-serif-luxury">
                    <span>Total Estimado</span>
                    <span className="text-amber-800">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>

                {checkoutStep ? (
                  <div className="bg-stone-900 text-amber-200 p-4 rounded-full text-center text-xs font-bold flex items-center justify-center gap-2 animate-pulse">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Redirecionando para o Checkout Seguro...</span>
                  </div>
                ) : (
                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-stone-950 font-bold rounded-full shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all uppercase tracking-wider text-xs flex items-center justify-center gap-2"
                  >
                    <span>Finalizar Pedido de Sol</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <div className="flex items-center justify-center gap-2 text-[10px] text-stone-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Pagamento 100% Criptografado & Garantia de 30 Dias</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
