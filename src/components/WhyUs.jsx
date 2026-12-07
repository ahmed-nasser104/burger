import { motion } from 'framer-motion';
import { Drumstick, Flame, Leaf, MapPin, HeartHandshake } from 'lucide-react';
import { onImageError } from '../lib/images.js';

const REASONS = [
  {
    icon: Flame,
    title: 'Delicious Recipes',
    copy: 'A secret marinade and signature sauces developed over years of frying.',
  },
  {
    icon: Drumstick,
    title: 'Crispy, Flavorful Chicken',
    copy: 'Double-breaded for a crunch that lasts from the first bite to the last.',
  },
  {
    icon: Leaf,
    title: 'Freshly Prepared',
    copy: 'Nothing sits under a heat lamp — your meal is fried the moment you order.',
  },
  {
    icon: HeartHandshake,
    title: 'Friendly Service',
    copy: 'A team that treats you like family, every single visit.',
  },
  {
    icon: MapPin,
    title: 'Convenient Pickup',
    copy: 'Multiple branches across Egypt with quick, easy pickup counters.',
  },
];

export default function WhyUs() {
  return (
    <section className="bg-brand-charcoal py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="rounded-full bg-brand-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-gold">
            Why Crunch Broast
          </span>
          <h2 className="mt-5 font-display text-4xl uppercase leading-tight text-white sm:text-5xl">
            Fried with obsession,
            <br />
            <span className="text-brand-gold">served with love</span>
          </h2>
          <p className="mt-5 max-w-md text-white/60">
            We do one thing and we do it loudly: the crispiest, juiciest broast in
            Egypt. Here is what keeps our customers coming back.
          </p>

          <div className="relative mt-10 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=700&q=80"
              alt="Crispy golden chicken strips with dipping sauce"
              loading="lazy"
              onError={onImageError}
              className="aspect-[4/5] w-full rounded-3xl object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"
              alt="Crispy chicken burger with fresh toppings"
              loading="lazy"
              onError={onImageError}
              className="mt-10 aspect-[4/5] w-full rounded-3xl object-cover"
            />
          </div>
        </motion.div>

        <div className="space-y-4">
          {REASONS.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="group flex items-start gap-5 rounded-3xl border border-white/10 bg-brand-smoke p-6 transition hover:border-brand-gold/40"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-red text-white transition group-hover:bg-brand-gold group-hover:text-brand-charcoal">
                <reason.icon size={22} />
              </span>
              <div>
                <h3 className="font-display text-lg uppercase tracking-wide text-white">
                  {reason.title}
                </h3>
                <p className="mt-1 text-sm text-white/55">{reason.copy}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
