import { useState } from 'react';
import { motion } from 'framer-motion';
import { MailCheck, Send } from 'lucide-react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | error | success
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage(`You're on the list, ${value}! (Demo — no email was actually sent.)`);
    setEmail('');
  };

  return (
    <section className="relative overflow-hidden bg-brand-red py-24">
      <span className="text-outline pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[9rem] uppercase opacity-60 lg:text-[13rem]">
        Hot Deals
      </span>

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
            <MailCheck size={14} /> Special offers
          </span>
          <h2 className="mt-5 font-display text-4xl uppercase leading-tight text-white sm:text-5xl">
            Get the crunch before everyone else
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Join the Crunch Club for new menu drops, secret deals and a birthday
            surprise. Frontend demo — nothing is sent to a server.
          </p>

          <form onSubmit={handleSubmit} className="mx-auto mt-9 max-w-md" noValidate>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="your@email.com"
                aria-label="Email address"
                className="flex-1 rounded-full border-2 border-transparent bg-white px-6 py-4 text-sm font-semibold text-brand-charcoal outline-none transition placeholder:text-brand-charcoal/40 focus:border-brand-gold"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-charcoal px-8 py-4 text-sm font-bold text-white transition hover:bg-black"
              >
                Subscribe <Send size={15} />
              </button>
            </div>
            {status !== 'idle' && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-4 text-sm font-semibold ${
                  status === 'success' ? 'text-white' : 'text-yellow-200'
                }`}
                role={status === 'error' ? 'alert' : 'status'}
              >
                {message}
              </motion.p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
