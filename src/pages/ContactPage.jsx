import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INFO = [
  { icon: Phone, label: 'Hotline', value: '+20 100 000 0000' },
  { icon: Mail, label: 'Email', value: 'hello@crunchbroast.example' },
  { icon: MapPin, label: 'Head Office', value: 'Road 9, Maadi, Cairo' },
  { icon: Clock, label: 'Hours', value: 'Daily 11:00 AM – 1:00 AM' },
];

const inputClass =
  'w-full rounded-2xl border border-brand-charcoal/15 bg-white px-5 py-3.5 text-sm outline-none transition placeholder:text-brand-charcoal/40 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const update = (field) => (event) => {
    setForm({ ...form, [field]: event.target.value });
    if (status !== 'idle') setStatus('idle');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Please fill in your name and message.');
      return;
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setFeedback('Message received — thank you! (Demo — nothing was actually sent.)');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <section className="relative overflow-hidden bg-brand-charcoal pb-20 pt-36">
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-brand-red/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl uppercase text-white sm:text-7xl"
          >
            Say <span className="text-brand-gold">Hello</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-xl text-white/65"
          >
            Feedback, catering, franchise questions or just craving advice — drop
            us a line.
          </motion.p>
        </div>
      </section>

      <section className="bg-brand-cream py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="space-y-4 lg:col-span-2">
            {INFO.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.07, ease: 'easeOut' }}
                className="flex items-center gap-4 rounded-3xl bg-white p-6 shadow-card"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-red/10 text-brand-red">
                  <item.icon size={20} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-charcoal/45">
                    {item.label}
                  </p>
                  <p className="mt-0.5 font-semibold text-brand-charcoal">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="rounded-[2.5rem] bg-white p-8 shadow-card lg:col-span-3"
          >
            <h2 className="font-display text-2xl uppercase text-brand-charcoal">Send a message</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={form.name}
                onChange={update('name')}
                placeholder="Your name"
                aria-label="Your name"
                className={inputClass}
              />
              <input
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder="Your email"
                aria-label="Your email"
                className={inputClass}
              />
            </div>
            <textarea
              value={form.message}
              onChange={update('message')}
              placeholder="Your message…"
              aria-label="Your message"
              rows={6}
              className={`${inputClass} mt-4 resize-none`}
            />
            {status !== 'idle' && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role={status === 'error' ? 'alert' : 'status'}
                className={`mt-4 rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  status === 'success'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-red-50 text-brand-red'
                }`}
              >
                {feedback}
              </motion.p>
            )}
            <button
              type="submit"
              className="mt-6 rounded-full bg-brand-red px-9 py-4 font-bold text-white transition hover:bg-brand-darkred"
            >
              Send Message
            </button>
            <p className="mt-4 text-xs text-brand-charcoal/40">
              Frontend demo — the form validates locally and does not send data anywhere.
            </p>
          </motion.form>
        </div>
      </section>
    </>
  );
}
