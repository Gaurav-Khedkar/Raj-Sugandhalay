import React, { useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_IMAGES } from '../data/catalog';
import { buildWhatsAppEnquiryUrl } from '../utils/fragranceUtils';
import { SmokeCanvas } from './SmokeCanvas';
import { WhatsAppIcon } from './Icons';

export function HeroSection() {
  const [parallaxY, setParallaxY] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      const y = Math.min(window.scrollY, 900);
      setParallaxY(y * 0.16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = buildWhatsAppEnquiryUrl(
    'Hello Raj Sugandhalay, I would like to explore your luxury agarbatti and fragrance collection.'
  );

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#1A110B] pt-20 text-[#FAF6F0]"
    >
      {/* Full-bleed Campaign Photography with Subtle Scroll Parallax */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {!imageError ? (
          <img
            src={BRAND_IMAGES.hero}
            alt="Burning handcrafted Raj Sugandhalay agarbatti incense sticks in an antique hammered brass vessel with delicate golden smoke"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            style={{ transform: `translate3d(6%, ${parallaxY}px, 0) scale(1.1)` }}
            className="h-full w-full object-cover object-center will-change-transform"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#2B1B10] via-[#1A110B] to-[#0F0906]" />
        )}

        {/* Measured Chiaroscuro Contrast Scrims (Preserves Burning Incense Focal Point) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A110B]/95 via-[#1A110B]/68 to-[#1A110B]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A110B] via-transparent to-[#1A110B]/45" />
        {/* Warm Champagne & Saffron Ambient Rim Glow */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 66% 46%, rgba(200, 109, 42, 0.18) 0%, rgba(200, 162, 82, 0.08) 32%, transparent 65%)',
          }}
        />
      </div>

      {/* Live Realistic Incense Smoke & Floating Golden Dust Canvas */}
      <SmokeCanvas />

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-[#DFC27E] uppercase"
          >
            <span className="inline-block h-px w-8 bg-[#C8A252]" aria-hidden="true" />
            Artisanal Indian Fragrance House
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-balance text-4xl font-medium leading-[1.06] tracking-[0.03em] text-[#FAF6F0] sm:text-5xl lg:text-[3.85rem]"
          >
            LET YOUR SPACE BREATHE DIVINITY
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#FAF6F0]/82 sm:text-lg"
          >
            Discover the timeless art of fragrance with Raj Sugandhalay. Bringing peace, purity and
            beautiful aromas into every moment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#collections"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#C8A252] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#1A110B] transition-all duration-200 hover:bg-[#DFC27E] whitespace-nowrap"
            >
              Explore Collection
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 border border-[#DFC27E]/45 bg-[#1A110B]/55 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF6F0] backdrop-blur-sm transition-all duration-200 hover:border-[#DFC27E] hover:bg-[#C8A252]/15 hover:text-[#DFC27E] whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#DFC27E]" />
              Order on WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Quiet Editorial Heritage Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mt-16 border-t border-[#C8A252]/20 pt-6 lg:mt-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs tracking-wide text-[#FAF6F0]/65">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span>Hand-Rolled Masala Craft</span>
              <span aria-hidden="true" className="text-[#C8A252]">
                ·
              </span>
              <span>Natural Resins & Pure Essential Oils</span>
              <span aria-hidden="true" className="text-[#C8A252]">
                ·
              </span>
              <span>45–60 Min Slow Aromatic Burn</span>
            </div>
            <a
              href="#collections"
              className="text-[#DFC27E] underline-offset-4 transition-colors hover:text-[#FAF6F0] hover:underline whitespace-nowrap"
            >
              Scroll to Fragrances
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
