import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Info, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { onImageError } from '../lib/images.js';

export default function CartDrawer() {
  const { items, isCartOpen, setCartOpen, updateQty, removeItem, subtotal, count, clearCart } =
    useCart();
  const [checkoutNote, setCheckoutNote] = useState(false);

  const close = () => {
    setCartOpen(false);
    setCheckoutNote(false);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-brand-cream shadow-2xl"
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-brand-charcoal/10 px-6 py-5">
              <h2 className="font-display text-2xl uppercase text-brand-charcoal">
                Your Cart <span className="text-brand-red">({count})</span>
              </h2>
              <button
                onClick={close}
                aria-label="Close cart"
                className="rounded-full bg-brand-charcoal/5 p-2 text-brand-charcoal transition hover:bg-brand-charcoal/10"
              >
                <X size={18} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <span className="rounded-full bg-brand-charcoal/5 p-6 text-brand-charcoal/30">
                  <ShoppingBag size={36} />
                </span>
                <p className="font-display text-xl uppercase text-brand-charcoal">
                  Your cart is craving something crispy
                </p>
                <p className="text-sm text-brand-charcoal/55">
                  Add some golden broast and it will show up here.
                </p>
                <Link
                  to="/menu"
                  onClick={close}
                  className="mt-3 rounded-full bg-brand-red px-7 py-3 text-sm font-bold text-white transition hover:bg-brand-darkred"
                >
                  Browse the Menu
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-brand-charcoal/10 overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-4 py-5"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          onError={onImageError}
                          className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                        />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-bold leading-tight text-brand-charcoal">
                              {item.name}
                            </h3>
                            <button
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-brand-charcoal/35 transition hover:text-brand-red"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <span className="mt-1 text-sm font-extrabold text-brand-red">
                            {item.price} EGP
                          </span>
                          <div className="mt-2 flex items-center gap-3">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="rounded-full border border-brand-charcoal/15 p-1.5 text-brand-charcoal transition hover:border-brand-red hover:text-brand-red"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="min-w-6 text-center text-sm font-bold">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              aria-label="Increase quantity"
                              className="rounded-full border border-brand-charcoal/15 p-1.5 text-brand-charcoal transition hover:border-brand-red hover:text-brand-red"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="border-t border-brand-charcoal/10 bg-white px-6 py-5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-brand-charcoal/70">Subtotal</span>
                    <span className="font-display text-2xl text-brand-charcoal">
                      {subtotal} <span className="text-sm text-brand-charcoal/50">EGP</span>
                    </span>
                  </div>
                  <p className="mt-2 flex items-start gap-1.5 text-xs text-brand-charcoal/45">
                    <Info size={13} className="mt-0.5 shrink-0" />
                    Demo cart — no real orders or payments are processed.
                  </p>
                  <button
                    onClick={() => setCheckoutNote(true)}
                    className="mt-4 w-full rounded-full bg-brand-red py-4 font-bold text-white transition hover:bg-brand-darkred"
                  >
                    Checkout
                  </button>
                  {checkoutNote && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 rounded-xl bg-brand-gold/15 px-4 py-2.5 text-center text-xs font-semibold text-brand-charcoal/70"
                    >
                      Checkout is disabled in this frontend demo.
                    </motion.p>
                  )}
                  <button
                    onClick={clearCart}
                    className="mt-3 w-full text-center text-xs font-bold text-brand-charcoal/40 transition hover:text-brand-red"
                  >
                    Clear cart
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
