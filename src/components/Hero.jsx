import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Flame, Star } from 'lucide-react';
import { onImageError } from '../lib/images.js';

const HERO_IMG =
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85';

const MARQUEE_WORDS = ['CRISPY', 'JUICY', 'FRESH', 'GOLDEN', 'SPICY', 'TENDER'];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-brand-charcoal pb-20 pt-32 md:pt-40">
      {/* warm glows */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-red/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-24 h-[28rem] w-[28rem] rounded-full bg-brand-gold/20 blur-3xl" />

      {/* floating decorations */}
      {!reduce && (
        <>
          <motion.div
            className="pointer-events-none absolute left-[8%] top-[22%] hidden md:block"
            animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=200&q=70"
              alt=""
              onError={onImageError}
              className="h-20 w-20 rotate-12 rounded-2xl object-cover shadow-glow"
            />
          </motion.div>
          <motion.div
            className="pointer-events-none absolute right-[10%] top-[18%] hidden md:block"
            animate={{ y: [0, 12, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-red text-white shadow-glow">
              <Flame size={28} />
            </span>
          </motion.div>
        </>
      )}

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-brand-gold/40 bg-brand-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-gold"
          >
            <Flame size={14} /> Cairo&rsquo;s crispiest broast
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-6 font-display text-6xl uppercase leading-[0.95] text-white sm:text-7xl lg:text-8xl"
          >
            Crunch
            <br />
            Into <span className="text-brand-gold">Happiness</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-md text-lg text-white/70"
          >
            Freshly prepared, double-breaded and fried to golden perfection.
            One bite and you will hear the crunch from across the room.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-gold px-8 py-4 font-bold text-brand-charcoal transition hover:bg-brand-golddeep"
            >
              Explore Our Menu
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand-red bg-brand-red px-8 py-4 font-bold text-white transition hover:bg-brand-darkred hover:border-brand-darkred"
            >
              Order Now
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex items-center gap-3 text-sm text-white/60"
          >
            <span className="flex text-brand-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            Loved by 50,000+ happy customers
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="absolute inset-0 -rotate-6 rounded-[3rem] bg-brand-red/30" />
          <div className="relative overflow-hidden rounded-[3rem] border-4 border-brand-gold shadow-glow">
            <img
              src={HERO_IMG}
              alt="Crispy golden fried chicken burger with fresh toppings"
              onError={onImageError}
              className="aspect-square w-full object-cover"
              fetchpriority="high"
            />
          </div>

          {!reduce && (
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-4 rounded-2xl bg-white px-5 py-4 shadow-card sm:-left-10"
            >
              <p className="font-display text-2xl text-brand-red">100%</p>
              <p className="text-xs font-semibold text-brand-charcoal/70">Fresh, never frozen</p>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* marquee */}
      <div className="mt-20 -rotate-1 border-y-2 border-brand-gold/30 bg-brand-smoke py-3">
        <div className="flex overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-8 pr-8">
            {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, i) => (
              <span
                key={i}
                className="flex items-center gap-8 font-display text-xl uppercase tracking-widest text-white/70"
              >
                {word}
                <Flame size={16} className="text-brand-red" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
