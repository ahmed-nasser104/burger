import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { REVIEWS } from '../data/reviews.js';

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const paginate = (dir) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + REVIEWS.length) % REVIEWS.length);
  };

  const review = REVIEWS[index];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Testimonials" title="What the Crunch Crowd Says" />

        <div className="relative mt-14">
          <Quote className="absolute -top-6 left-1/2 h-16 w-16 -translate-x-1/2 text-brand-red/10" />
          <div className="relative min-h-[16rem] sm:min-h-[13rem]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={review.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex gap-1 text-brand-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      fill={i < review.rating ? 'currentColor' : 'none'}
                      strokeWidth={i < review.rating ? 0 : 1.5}
                      className={i < review.rating ? '' : 'text-brand-charcoal/25'}
                    />
                  ))}
                </div>
                <blockquote className="mt-6 max-w-2xl text-xl font-medium leading-relaxed text-brand-charcoal">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red font-display text-lg text-white">
                    {review.name.charAt(0)}
                  </span>
                  <span className="text-left">
                    <span className="block font-bold text-brand-charcoal">{review.name}</span>
                    <span className="block text-sm text-brand-charcoal/50">{review.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={() => paginate(-1)}
              aria-label="Previous review"
              className="rounded-full border border-brand-charcoal/15 p-3 text-brand-charcoal transition hover:border-brand-red hover:text-brand-red"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((r, i) => (
                <button
                  key={r.id}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? 'w-8 bg-brand-red' : 'w-2.5 bg-brand-charcoal/15 hover:bg-brand-charcoal/30'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => paginate(1)}
              aria-label="Next review"
              className="rounded-full border border-brand-charcoal/15 p-3 text-brand-charcoal transition hover:border-brand-red hover:text-brand-red"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <p className="mt-8 text-center text-xs text-brand-charcoal/40">
            Sample reviews shown for demonstration purposes.
          </p>
        </div>
      </div>
    </section>
  );
}
