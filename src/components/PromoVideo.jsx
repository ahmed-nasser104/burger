import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { onImageError, VIDEO_POSTER } from '../lib/images.js';

const VIDEO_SRC =
  'https://videos.pexels.com/video-files/853865/853865-hd_1920_1080_25fps.mp4';

export default function PromoVideo() {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      {!videoFailed ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={VIDEO_SRC}
          poster={VIDEO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          onError={() => setVideoFailed(true)}
        />
      ) : (
        <img
          src={VIDEO_POSTER}
          alt="Golden crispy fried chicken sizzling fresh from the fryer"
          onError={onImageError}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-brand-charcoal/65" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-red px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
            <Play size={12} fill="currentColor" /> Fresh from the fryer
          </span>
          <h2 className="mt-6 font-display text-5xl uppercase leading-[0.95] text-white sm:text-6xl lg:text-7xl">
            Fried <span className="text-brand-gold">fresh</span> for every single order
          </h2>
          <p className="mt-6 max-w-lg text-lg text-white/75">
            No heat lamps. No shortcuts. Every piece is breaded by hand and fried
            the moment you order — that is the crunch you can hear.
          </p>
          <Link
            to="/menu"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand-gold px-8 py-4 font-bold text-brand-charcoal transition hover:bg-brand-golddeep"
          >
            See the Full Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
