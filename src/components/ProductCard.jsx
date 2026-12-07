import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Heart, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { onImageError } from '../lib/images.js';

const BADGE_STYLES = {
  'BEST SELLER': 'bg-brand-gold text-brand-charcoal',
  NEW: 'bg-emerald-500 text-white',
  SPICY: 'bg-brand-red text-white',
};

export default function ProductCard({ product, index = 0 }) {
  const { addItem, toggleWishlist, isWishlisted } = useCart();
  const [added, setAdded] = useState(false);
  const wishlisted = isWishlisted(product.id);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.07, ease: 'easeOut' }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card transition-shadow hover:shadow-xl"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={onImageError}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${BADGE_STYLES[product.badge]}`}
          >
            {product.badge}
          </span>
        )}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-3 top-3 rounded-full p-2 shadow transition ${
            wishlisted ? 'bg-brand-red text-white' : 'bg-white/90 text-brand-charcoal hover:bg-white'
          }`}
        >
          <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl uppercase tracking-wide text-brand-charcoal">
          {product.name}
        </h3>
        <p className="mt-2 flex-1 text-sm text-brand-charcoal/60">{product.description}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-lg font-extrabold text-brand-red">
            {product.price} <span className="text-xs font-bold text-brand-charcoal/50">EGP</span>
          </span>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-white transition ${
              added ? 'bg-emerald-500' : 'bg-brand-charcoal hover:bg-brand-red'
            }`}
          >
            {added ? <Check size={15} /> : <Plus size={15} />}
            {added ? 'Added' : 'Add'}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
