import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const navLinks = [
  { label: 'Home', path: '/', icon: 'home' },
  { label: 'Calculator', path: '/calculators', icon: 'calculate' },
  { label: 'AI Assistant', path: '/chatbot', icon: 'smart_toy' },
  { label: 'Learn', path: '/about', icon: 'menu_book' },
  { label: 'Tips', path: '/tips', icon: 'tips_and_updates' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: 'rgba(254, 254, 245, 0.72)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom: '1px solid #C2CDBA',
        boxShadow: '0 2px 16px 0 rgba(45,106,79,0.06)',
      }}
    >
      {/* ── Desktop / Tablet bar ── */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setMobileOpen(false)}>
          <span
            className="material-symbols-outlined text-3xl transition-transform duration-300 group-hover:rotate-12"
            style={{ color: '#2D6A4F' }}
          >
            eco
          </span>
          <span
            className="text-2xl font-bold tracking-tight select-none"
            style={{ fontFamily: "'Bitter', serif", color: '#1A2E1A' }}
          >
            Eco<span style={{ color: '#2D6A4F' }}>Balance</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200"
              style={{
                fontFamily: "'Manrope', sans-serif",
                color: '#4A5568',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(45,106,79,0.08)';
                e.currentTarget.style.color = '#2D6A4F';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#4A5568';
              }}
            >
              <span className="material-symbols-outlined text-[18px]">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right‑side actions (desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/calculators"
            className="flex items-center gap-1.5 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200"
            style={{
              fontFamily: "'Manrope', sans-serif",
              background: '#2D6A4F',
              boxShadow: '0 4px 14px rgba(45,106,79,0.25)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#1B4332';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(27,67,50,0.35)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#2D6A4F';
              e.currentTarget.style.boxShadow = '0 4px 14px rgba(45,106,79,0.25)';
            }}
          >
            <span className="material-symbols-outlined text-[18px]">rocket_launch</span>
            Get Started
          </Link>
        </div>

        {/* Hamburger (mobile only) */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex md:hidden items-center justify-center rounded-xl p-2 transition-colors duration-200 cursor-pointer"
          style={{ color: '#1A2E1A' }}
          aria-label="Toggle navigation menu"
        >
          <span className="material-symbols-outlined text-[28px]">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: mobileOpen ? '600px' : '0px',
          opacity: mobileOpen ? 1 : 0,
          borderTop: mobileOpen ? '1px solid #C2CDBA' : 'none',
        }}
      >
        <nav className="flex flex-col gap-1 px-5 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-colors duration-200"
              style={{
                fontFamily: "'Manrope', sans-serif",
                color: '#1A2E1A',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(45,106,79,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <span className="material-symbols-outlined text-[22px]" style={{ color: '#2D6A4F' }}>
                {link.icon}
              </span>
              {link.label}
            </Link>
          ))}

          {/* Divider */}
          <div className="my-2 h-px w-full" style={{ background: '#C2CDBA' }} />

          {/* Auth section (mobile) */}
          <Link
            to="/calculators"
            onClick={() => setMobileOpen(false)}
            className="mx-4 mb-2 flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200"
            style={{
              fontFamily: "'Manrope', sans-serif",
              background: '#2D6A4F',
              boxShadow: '0 4px 14px rgba(45,106,79,0.25)',
            }}
          >
            <span className="material-symbols-outlined text-[18px]">rocket_launch</span>
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}
