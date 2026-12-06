import React, { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppEnquiryUrl } from '../utils/fragranceUtils';
import { WhatsAppIcon } from './Icons';

interface NavbarProps {
  onSearchSubmit: (query: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Our Story', href: '#story' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar({ onSearchSubmit }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearchSubmit(searchValue);
    setSearchOpen(false);
    setMobileMenuOpen(false);
    const section = document.getElementById('collections');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  const whatsappUrl = buildWhatsAppEnquiryUrl();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileMenuOpen || searchOpen
          ? 'bg-[#1A110B]/95 backdrop-blur-md border-b border-[#C8A252]/15'
          : 'bg-gradient-to-b from-[#1A110B]/80 via-[#1A110B]/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:gap-8 lg:px-8">
        {/* Left: Single-line luxury wordmark */}
        <a
          href="#home"
          className="font-display text-lg font-semibold tracking-[0.18em] text-[#FAF6F0] transition-colors hover:text-[#DFC27E] whitespace-nowrap shrink-0 sm:text-xl"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Center: Primary Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium tracking-wide text-[#FAF6F0]/85 transition-colors hover:text-[#DFC27E] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#C8A252] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Right: Search Icon, WhatsApp Icon, Shop Collection CTA & Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            aria-label="Search fragrances"
            aria-expanded={searchOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#FAF6F0]/85 transition-colors hover:bg-[#FAF6F0]/10 hover:text-[#DFC27E]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Raj Sugandhalay on WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#FAF6F0]/85 transition-colors hover:bg-[#FAF6F0]/10 hover:text-[#DFC27E]"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>

          <a
            href="#collections"
            className="hidden items-center justify-center border border-[#C8A252] bg-[#C8A252] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#1A110B] transition-colors duration-200 hover:bg-[#DFC27E] hover:border-[#DFC27E] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Shop Collection
          </a>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-md text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0]/10 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Slide-down Fragrance Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#C8A252]/15 bg-[#1A110B]/98 px-4 py-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSearchFormSubmit}
            className="mx-auto flex max-w-3xl items-center gap-3"
            role="search"
          >
            <label htmlFor="navbar-fragrance-search" className="sr-only">
              Search Raj Sugandhalay fragrances
            </label>
            <Search className="h-4 w-4 shrink-0 text-[#C8A252]" aria-hidden="true" />
            <input
              id="navbar-fragrance-search"
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search Sandalwood, Mogra, Rose, Dhoop, or Puja Essentials..."
              autoFocus
              className="w-full bg-transparent py-2 text-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/45 focus:outline-none"
            />
            <button
              type="submit"
              className="border border-[#C8A252] bg-[#C8A252] px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#1A110B] transition-colors hover:bg-[#DFC27E] whitespace-nowrap shrink-0"
            >
              Find
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="flex h-9 w-9 items-center justify-center text-[#FAF6F0]/70 hover:text-[#FAF6F0]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#C8A252]/15 bg-[#1A110B] px-6 py-6 lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-[#FAF6F0]/10 py-3.5 text-base font-medium text-[#FAF6F0] transition-colors hover:text-[#DFC27E]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href="#collections"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-12 items-center justify-center bg-[#C8A252] px-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#1A110B] transition-colors hover:bg-[#DFC27E]"
            >
              Shop Collection
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2 border border-[#C8A252]/40 px-6 text-xs font-semibold tracking-[0.12em] uppercase text-[#FAF6F0] transition-colors hover:border-[#C8A252] hover:text-[#DFC27E]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Order on WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
