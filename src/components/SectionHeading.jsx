import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, description, dark = false, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center';
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-4 ${alignment}`}
    >
      {eyebrow && (
        <span className="rounded-full bg-brand-red/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-red">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-4xl uppercase leading-tight sm:text-5xl lg:text-6xl ${
          dark ? 'text-white' : 'text-brand-charcoal'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`max-w-xl ${dark ? 'text-white/65' : 'text-brand-charcoal/65'}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
