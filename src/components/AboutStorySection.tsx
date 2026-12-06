import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BRAND_IMAGES } from '../data/catalog';
import { BrandCrestIcon } from './Icons';

const STORY_PILLARS = [
  {
    number: '01',
    title: 'Brand Story',
    body: 'Born from a reverence for India’s living temple traditions, Raj Sugandhalay transforms heirloom masala incense craft into an elevated modern luxury experience for homes and sacred sanctuaries.',
  },
  {
    number: '02',
    title: 'Our Mission',
    body: 'To bring calm, devotion, and unmistakable purity into everyday spaces—crafting honest fragrances that elevate quiet morning prayers as effortlessly as festive family gatherings.',
  },
  {
    number: '03',
    title: 'Quality Commitment',
    body: 'Every batch is rolled in small runs using fine wood powders, natural plant resins, and pure aromatic oils, carefully cured for a clean, balanced burn and lingering bouquet.',
  },
  {
    number: '04',
    title: 'Traditional Inspiration',
    body: 'From Mysore sandalwood forests and Kannauj rose fields to sacred Vedic loban rituals, our blends honor centuries-old Indian perfumery while welcoming contemporary sensibility.',
  },
] as const;

export function AboutStorySection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAF6F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Craftsmanship Photography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#261A12] lg:aspect-auto lg:h-full lg:min-h-[540px]">
              {!imgFailed ? (
                <img
                  src={BRAND_IMAGES.craftsmanship}
                  alt="Artisanal Raj Sugandhalay fragrance atelier with hand-rolled masala incense sticks, sandalwood powder, natural resins, and dried flower petals"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#261A12] p-8 text-[#DFC27E]">
                  <BrandCrestIcon className="h-10 w-10" />
                  <span className="font-display text-2xl text-[#FAF6F0]">Raj Sugandhalay Atelier</span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A110B]/85 via-[#1A110B]/30 to-transparent p-6">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#DFC27E]">
                  Hand-Rolled Heritage
                </p>
                <p className="mt-1 font-display text-xl text-[#FAF6F0]">
                  Slow-cured botanicals, resins & fine Indian woods
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Brand Story Narrative */}
          <div id="story" className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8C6820]">
              About Raj Sugandhalay
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-balance text-3xl font-medium leading-[1.12] text-[#1A110B] sm:text-5xl"
            >
              More Than Fragrance. It’s an Experience.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#52463D]">
              In Indian homes, lighting an agarbatti marks the gentle shift from ordinary noise to
              sacred stillness. At Raj Sugandhalay, we craft each fragrance as an invitation to
              pause, breathe deeply, and fill your surroundings with devotion, warmth, and refined
              beauty.
            </p>

            {/* Editorial Four-Part Story Grid */}
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 border-t border-[#1E1916]/12 pt-8 sm:grid-cols-2">
              {STORY_PILLARS.map((pillar) => (
                <div key={pillar.number} className="flex flex-col">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xs font-semibold tabular-nums tracking-wider text-[#8C6820]">
                      {pillar.number}.
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#1A110B]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52463D]">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
