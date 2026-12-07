import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { onImageError } from '../lib/images.js';

const FEATURES = [
  {
    title: 'Signature Crispy Chicken',
    copy: 'Our secret double-breading locks in the juices and builds a crust that shatters just right. Marinated overnight, fried to order.',
    image:
      'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=1100&q=80',
    alt: 'Signature crispy fried chicken pieces on a plate',
    stat: '18h',
    statLabel: 'marinade',
    word: 'CRUNCH',
  },
  {
    title: 'Chicken Sandwiches',
    copy: 'Crunchy fillets stacked in toasted brioche with house-made sauces and crunchy pickles. Built to be messy, worth every napkin.',
    image:
      'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1100&q=80',
    alt: 'Crispy chicken burger with fries',
    stat: '9',
    statLabel: 'signature builds',
    word: 'STACKED',
  },
  {
    title: 'Family Meal Boxes',
    copy: 'Generous boxes made for sharing — piles of broast, sides, buns and sauces. The easiest way to make the whole table happy.',
    image:
      'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1100&q=80',
    alt: 'Family meal box filled with fried chicken and sides',
    stat: '6+',
    statLabel: 'people fed',
    word: 'FEAST',
  },
  {
    title: 'Sides Worth the Trip',
    copy: 'Golden fries, spicy wedges, fresh slaw and loaded cheese fries — the supporting cast that steals the show.',
    image:
      'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1100&q=80',
    alt: 'Golden crispy french fries',
    stat: '12',
    statLabel: 'side options',
    word: 'GOLDEN',
  },
];

function FeatureRow({ feature, index }) {
  const reversed = index % 2 === 1;
  return (
    <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <span className="text-outline-dark pointer-events-none absolute -top-10 left-0 select-none font-display text-[7rem] uppercase leading-none opacity-70 lg:text-[11rem]">
        {feature.word}
      </span>

      <motion.div
        initial={{ opacity: 0, x: reversed ? 48 : -48 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`relative ${reversed ? 'lg:order-2' : ''}`}
      >
        <div className="overflow-hidden rounded-[2.5rem] shadow-card">
          <motion.img
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            src={feature.image}
            alt={feature.alt}
            loading="lazy"
            onError={onImageError}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div className="absolute -bottom-6 right-6 rounded-2xl bg-brand-red px-6 py-4 text-white shadow-card">
          <p className="font-display text-3xl">{feature.stat}</p>
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
            {feature.statLabel}
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`relative ${reversed ? 'lg:order-1 lg:text-right' : ''}`}
      >
        <span className="text-sm font-extrabold uppercase tracking-[0.3em] text-brand-red">
          0{index + 1}
        </span>
        <h3 className="mt-3 font-display text-4xl uppercase text-brand-charcoal sm:text-5xl">
          {feature.title}
        </h3>
        <p className="mt-5 max-w-md text-brand-charcoal/65 lg:max-w-none lg:inline-block lg:text-left">
          {feature.copy}
        </p>
        <div className={`mt-7 ${reversed ? 'lg:flex lg:justify-end' : ''}`}>
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 font-bold text-brand-red"
          >
            Try it on the menu
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function FeaturedShowcase() {
  return (
    <section className="overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-7xl space-y-28 px-4 sm:px-6 lg:space-y-36 lg:px-8">
        {FEATURES.map((feature, index) => (
          <FeatureRow key={feature.title} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
}
