'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SUPPORT_GMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=' +
  encodeURIComponent('support@pinaxalabs.com');

function openSupportGmail() {
  window.open(SUPPORT_GMAIL_COMPOSE_URL, '_blank', 'noopener,noreferrer');
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/platform', label: 'Platform' },
    { href: '/why-pinaxa', label: 'Why Pinaxa' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy/90 backdrop-blur-xl border-b border-navy-border'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="max-w-content mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-18"
        aria-label="Main navigation"
      >
        {/* Wordmark */}
        <Link
          href="/"
          suppressHydrationWarning
          className="flex items-center gap-1 font-sans font-bold text-lg tracking-[-0.03em] text-cream hover:text-green transition-colors"
        >
          Pinaxa<span className="text-green">Labs</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              suppressHydrationWarning
              className={`text-sm font-medium transition-colors ${
                pathname === href
                  ? 'text-cream'
                  : 'text-muted hover:text-cream'
              }`}
            >
              {label}
            </Link>
          ))}
          <button type="button" onClick={openSupportGmail} className="btn-primary text-sm">
            Get in touch
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-0.5 bg-cream transition-all duration-200 ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-cream transition-all duration-200 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-cream transition-all duration-200 ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-navy-card border-b border-navy-border px-6 pb-6 pt-2 flex flex-col gap-4">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              suppressHydrationWarning
              onClick={() => setMenuOpen(false)}
              className={`text-base font-medium py-2 border-b border-navy-border ${
                pathname === href ? 'text-cream' : 'text-muted'
              }`}
            >
              {label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openSupportGmail();
            }}
            className="btn-primary w-full mt-2 justify-center"
          >
            Get in touch
          </button>
        </div>
      )}
    </header>
  );
}
