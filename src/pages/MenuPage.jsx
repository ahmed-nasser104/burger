import { motion } from 'framer-motion';
import MenuGrid from '../components/MenuGrid.jsx';

export default function MenuPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-charcoal pb-20 pt-36">
        <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-brand-red/25 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-brand-gold/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl uppercase text-white sm:text-7xl"
          >
            The Full <span className="text-brand-gold">Menu</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-xl text-white/65"
          >
            Everything we fry, stack and sauce — filter by category or search for
            exactly what you are craving.
          </motion.p>
        </div>
      </section>

      <section className="bg-brand-cream pb-24 pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MenuGrid />
        </div>
      </section>
    </>
  );
}
