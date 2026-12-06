import React from 'react';
import { MapPin } from 'lucide-react';
import { CATEGORIES, type ProductCategory } from '../data/catalog';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildMapsDirectionsUrl, buildWhatsAppEnquiryUrl } from '../utils/fragranceUtils';
import { BrandCrestIcon, WhatsAppIcon } from './Icons';

interface FooterProps {
  onSelectCategoryFromFooter: (category: ProductCategory) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Our Story', href: '#story' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer({ onSelectCategoryFromFooter }: FooterProps) {
  const productCategories = CATEGORIES.filter(
    (cat): cat is ProductCategory => cat !== 'All'
  );
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#C8A252]/20 bg-[#140C08] text-[#FAF6F0]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-2xl font-semibold tracking-[0.16em] text-[#FAF6F0]"
            >
              <BrandCrestIcon className="h-6 w-6 text-[#C8A252]" />
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF6F0]/70">
              Handcrafted Indian agarbatti, temple dhoop sticks, and sacred puja essentials created
              to fill homes and sanctuaries with peace, purity, and timeless aroma.
            </p>
            <div className="mt-6 flex items-center gap-4 text-xs text-[#DFC27E]">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-[#FAF6F0] hover:underline"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#DFC27E]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF6F0]/75">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#DFC27E]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#DFC27E]">
              Fragrance Categories
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#FAF6F0]/75">
              {productCategories.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategoryFromFooter(category)}
                    className="text-left transition-colors hover:text-[#DFC27E]"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp & Location */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#DFC27E]">
              Direct Concierge
            </h2>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-[#FAF6F0]/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A252]" aria-hidden="true" />
              <span>
                {SITE_CONFIG.businessAddress === 'YOUR_BUSINESS_ADDRESS'
                  ? SITE_CONFIG.locationNote
                  : SITE_CONFIG.businessAddress}
              </span>
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={buildWhatsAppEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#C8A252]/50 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#DFC27E] transition-colors hover:border-[#C8A252] hover:bg-[#C8A252] hover:text-[#1A110B]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Order on WhatsApp
              </a>
              <a
                href={buildMapsDirectionsUrl(SITE_CONFIG.businessAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#FAF6F0]/65 underline underline-offset-4 transition-colors hover:text-[#DFC27E]"
              >
                Open Store Directions in Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#FAF6F0]/10 pt-8 text-xs text-[#FAF6F0]/55 sm:flex-row">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p>Crafted in India · {SITE_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
