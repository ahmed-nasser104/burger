import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Flame, HandPlatter, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { onImageError } from '../lib/images.js';

const MILESTONES = [
  { icon: Flame, title: 'The Secret Marinade', copy: 'It started with one recipe, perfected over hundreds of test batches in a tiny family kitchen.' },
  { icon: HandPlatter, title: 'First Branch', copy: 'One counter, four tables and a line out the door. The crunch did all the marketing.' },
  { icon: Sparkles, title: 'Growing the Family', copy: 'Today we serve thousands of meals a week across multiple branches — same recipe, same obsession.' },
  { icon: Award, title: 'The Promise', copy: 'Fresh oil daily, never-frozen chicken, and a crunch guarantee on every single piece.' },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-charcoal pb-24 pt-36">
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-brand-red/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl uppercase leading-[0.95] text-white sm:text-7xl"
          >
            Our <span className="text-brand-gold">Story</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-lg text-white/65"
          >
            Crunch Broast began with a simple belief: fried chicken should be an
            event. Loud, golden, juicy — and impossible to eat quietly.
          </motion.p>
        </div>
      </section>

      <section className="bg-brand-cream py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[2.5rem] shadow-card">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=80"
                alt="Chefs preparing fresh food in a restaurant kitchen"
                loading="lazy"
                onError={onImageError}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 rounded-2xl bg-brand-gold px-6 py-4 text-brand-charcoal shadow-card">
              <p className="font-display text-3xl">Since 2015</p>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/70">
                frying with love
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeading
              align="left"
              eyebrow="What we stand for"
              title="Big flavor, zero shortcuts"
            />
            <p className="mt-6 text-brand-charcoal/65">
              Every piece starts with fresh, never-frozen chicken, takes an
              overnight bath in our secret marinade, gets a double coat of
              seasoned breading, and hits the fryer only after you order. That is
              why the crunch survives the ride home.
            </p>
            <Link
              to="/menu"
              className="mt-8 inline-block rounded-full bg-brand-red px-8 py-4 font-bold text-white transition hover:bg-brand-darkred"
            >
              Taste the Difference
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The journey"
            title="From one counter to a crunch empire"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((milestone, index) => (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
                className="rounded-3xl border border-brand-charcoal/10 bg-brand-cream p-7 transition hover:border-brand-red/40 hover:shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red text-white">
                  <milestone.icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-lg uppercase text-brand-charcoal">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm text-brand-charcoal/60">{milestone.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
