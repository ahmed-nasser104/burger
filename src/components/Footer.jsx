import { Link } from 'react-router-dom';
import { Facebook, Flame, Instagram, Twitter, Youtube } from 'lucide-react';
import { LOCATIONS } from '../data/locations.js';

const EXPLORE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About Us' },
  { to: '/locations', label: 'Our Locations' },
  { to: '/contact', label: 'Contact' },
];

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
];

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red text-white">
              <Flame size={20} strokeWidth={2.5} />
            </span>
            <span className="font-display text-xl uppercase tracking-wide">
              Crunch<span className="text-brand-gold">Broast</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm text-white/55">
            Egypt&rsquo;s crispiest broast — freshly prepared, boldly seasoned and
            fried to golden perfection since day one.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="rounded-full bg-white/10 p-2.5 text-white/70 transition hover:bg-brand-red hover:text-white"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg uppercase tracking-wide text-brand-gold">Explore</h3>
          <ul className="mt-5 space-y-3">
            {EXPLORE_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg uppercase tracking-wide text-brand-gold">Branches</h3>
          <ul className="mt-5 space-y-3">
            {LOCATIONS.map((branch) => (
              <li key={branch.id} className="text-sm text-white/60">
                <span className="block font-semibold text-white/80">{branch.name}</span>
                {branch.address}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg uppercase tracking-wide text-brand-gold">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            <li>Hotline: +20 100 000 0000</li>
            <li>Email: hello@crunchbroast.example</li>
            <li>Open daily from 11:00 AM</li>
          </ul>
          <p className="mt-5 rounded-2xl border border-white/10 p-4 text-xs leading-relaxed text-white/40">
            Demo website — contact details and branch information are sample
            placeholders, not verified current data.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        &copy; {new Date().getFullYear()} Crunch Broast. All rights reserved. Built as a frontend demo.
      </div>
    </footer>
  );
}
