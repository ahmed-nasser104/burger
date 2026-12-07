import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SearchX } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products.js';
import ProductCard from './ProductCard.jsx';

export default function MenuGrid({ showSearch = true }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory;
      const matchesQuery = product.name
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <div>
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition ${
                activeCategory === category.id
                  ? 'text-white'
                  : 'bg-brand-charcoal/5 text-brand-charcoal/70 hover:bg-brand-charcoal/10'
              }`}
            >
              {activeCategory === category.id && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-brand-red"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{category.label}</span>
            </button>
          ))}
        </div>

        {showSearch && (
          <div className="relative w-full max-w-md">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-charcoal/40"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the menu — try “zinger” or “shrimp”…"
              className="w-full rounded-full border border-brand-charcoal/10 bg-white py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-brand-charcoal/40 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20"
              aria-label="Search products"
            />
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-16 flex flex-col items-center gap-3 text-center"
        >
          <span className="rounded-full bg-brand-charcoal/5 p-4 text-brand-charcoal/40">
            <SearchX size={28} />
          </span>
          <p className="font-semibold text-brand-charcoal">No dishes match your search.</p>
          <button
            onClick={() => {
              setQuery('');
              setActiveCategory('all');
            }}
            className="text-sm font-bold text-brand-red underline underline-offset-4"
          >
            Clear filters
          </button>
        </motion.div>
      ) : (
        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
