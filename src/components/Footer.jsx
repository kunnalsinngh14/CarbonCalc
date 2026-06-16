import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const quickLinks = [
  { label: 'Calculator', path: '/calculators', icon: 'calculate' },

  { label: 'AI Assistant', path: '/chatbot', icon: 'smart_toy' },
];

const resources = [
  { label: 'About Carbon', path: '/about', icon: 'menu_book' },
  { label: 'Tips & Guides', path: '/tips', icon: 'tips_and_updates' },
];

const socialLinks = [
  { icon: 'public', label: 'Website', href: '#' },
  { icon: 'mail', label: 'Email', href: 'mailto:hello@ecobalance.app' },
  { icon: 'share', label: 'Share', href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'linear-gradient(175deg, #1B4332 0%, #14342a 100%)',
        color: '#fff',
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      {/* ── Top wave divider ── */}
      <div
        className="h-2 w-full"
        style={{
          background: 'linear-gradient(90deg, #2D6A4F, #52796F, #2D6A4F)',
        }}
      />

      {/* ── Main grid ── */}
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          {/* ─ Column 1: About ─ */}
          <div className="flex flex-col gap-5">
            <Link to="/" className="flex items-center gap-2 group">
              <span
                className="material-symbols-outlined text-3xl transition-transform duration-300 group-hover:rotate-12"
                style={{ color: '#52B788' }}
              >
                eco
              </span>
              <span
                className="text-2xl font-bold tracking-tight"
                style={{ fontFamily: "'Bitter', serif", color: '#fff' }}
              >
                Eco<span style={{ color: '#52B788' }}>Balance</span>
              </span>
            </Link>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.7)' }}
            >
              Track, understand, and reduce your carbon footprint with
              intelligent tools powered by data science and AI. Small
              changes today create a greener tomorrow.
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span
                className="material-symbols-outlined text-[18px]"
                style={{ color: '#52B788' }}
              >
                nature
              </span>
              <span
                className="text-xs font-medium tracking-wide uppercase"
                style={{ color: 'rgba(255,255,255,0.5)' }}
              >
                For a sustainable future
              </span>
            </div>
          </div>

          {/* ─ Column 2: Quick Links ─ */}
          <div className="flex flex-col gap-5">
            <h4
              className="text-base font-bold tracking-wide"
              style={{ fontFamily: "'Bitter', serif", color: '#fff' }}
            >
              Quick Links
            </h4>
            <div className="h-0.5 w-10 rounded-full" style={{ background: '#52B788' }} />
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2.5 text-sm font-medium transition-colors duration-200 group"
                    style={{ color: 'rgba(255,255,255,0.7)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#52B788')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
                  >
                    <span
                      className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:translate-x-0.5"
                      style={{ color: '#52B788' }}
                    >
                      {link.icon}
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ─ Column 3: Resources ─ */}
          <div className="flex flex-col gap-5">
            <h4
              className="text-base font-bold tracking-wide"
              style={{ fontFamily: "'Bitter', serif", color: '#fff' }}
            >
              Resources
            </h4>
            <div className="h-0.5 w-10 rounded-full" style={{ background: '#52B788' }} />
            <ul className="flex flex-col gap-3">
              {resources.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2.5 text-sm font-medium transition-colors duration-200 group"
                    style={{ color: 'rgba(255,255,255,0.7)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#52B788')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
                  >
                    <span
                      className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:translate-x-0.5"
                      style={{ color: '#52B788' }}
                    >
                      {link.icon}
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ─ Column 4: Newsletter ─ */}
          <div className="flex flex-col gap-5">
            <h4
              className="text-base font-bold tracking-wide"
              style={{ fontFamily: "'Bitter', serif", color: '#fff' }}
            >
              Newsletter
            </h4>
            <div className="h-0.5 w-10 rounded-full" style={{ background: '#52B788' }} />
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.7)' }}
            >
              Get weekly eco-tips, feature updates, and carbon reduction
              insights delivered to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[20px]"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  mail
                </span>
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-full py-3 pl-10 pr-4 text-sm font-medium outline-none transition-all duration-200 placeholder:text-white/40 focus:ring-2"
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#fff',
                    fontFamily: "'Manrope', sans-serif",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#52B788';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(82,183,136,0.2)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition-all duration-200 cursor-pointer"
                style={{
                  background: '#2D6A4F',
                  color: '#fff',
                  fontFamily: "'Manrope', sans-serif",
                  boxShadow: '0 4px 14px rgba(45,106,79,0.3)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#52B788';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(82,183,136,0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#2D6A4F';
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(45,106,79,0.3)';
                }}
              >
                <span className="material-symbols-outlined text-[18px]">send</span>
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
            {subscribed && (
              <p
                className="flex items-center gap-1.5 text-xs font-medium"
                style={{ color: '#52B788' }}
              >
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                Thank you for subscribing!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(255,255,255,0.1)' }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row lg:px-10">
          <p
            className="text-xs font-medium"
            style={{ color: 'rgba(255,255,255,0.5)' }}
          >
            © {currentYear} EcoBalance. All rights reserved. Built with{' '}
            <span className="material-symbols-outlined align-middle text-[14px]" style={{ color: '#52B788' }}>
              favorite
            </span>{' '}
            for our planet.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex items-center justify-center rounded-full p-2.5 transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: 'rgba(255,255,255,0.6)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#2D6A4F';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                }}
              >
                <span className="material-symbols-outlined text-[18px]">{social.icon}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
