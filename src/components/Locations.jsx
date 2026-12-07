import { motion } from 'framer-motion';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { LOCATIONS } from '../data/locations.js';

export default function Locations() {
  return (
    <section id="locations" className="bg-brand-cream py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Find us"
          title="Our Locations"
          description="Sample branch listings for this demo — always confirm current hours before you head out."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LOCATIONS.map((branch, index) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="flex flex-col rounded-3xl bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-red/10 text-brand-red">
                <MapPin size={20} />
              </span>
              <h3 className="mt-4 font-display text-xl uppercase text-brand-charcoal">
                {branch.name}
              </h3>
              <p className="mt-2 text-sm text-brand-charcoal/60">{branch.address}</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-brand-charcoal/60">
                <Clock size={15} className="text-brand-golddeep" /> {branch.hours}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-brand-charcoal/60">
                <Phone size={15} className="text-brand-golddeep" /> {branch.phone}
              </p>
              <a
                href={branch.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-red hover:underline underline-offset-4"
              >
                View on Map <ExternalLink size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
