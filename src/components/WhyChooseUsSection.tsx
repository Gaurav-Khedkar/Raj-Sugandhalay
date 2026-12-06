import React from 'react';
import { Award, Clock, Crown, Flame, HeartHandshake, Leaf } from 'lucide-react';
import { motion } from 'motion/react';

const FEATURES = [
  {
    icon: Leaf,
    title: 'Premium Quality Ingredients',
    description:
      'Pure botanical oils, aromatic heartwood powders, and sacred natural resins carefully selected for clean diffusion.',
  },
  {
    icon: Clock,
    title: 'Long-Lasting Fragrance',
    description:
      'Slow, even 45 to 60 minute burns that leave a serene aromatic presence lingering gracefully for hours.',
  },
  {
    icon: Flame,
    title: 'Carefully Crafted Products',
    description:
      'Small-batch blending and attentive curing ensure uniform thickness, effortless lighting, and balanced smoke.',
  },
  {
    icon: Crown,
    title: 'Traditional Indian Fragrance',
    description:
      'Timeless olfactory signatures rooted in Mysore sandalwood, Kannauj rose, twilight mogra, and Vedic sambrani.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction',
    description:
      'Personal WhatsApp guidance for daily home orders, festive hampers, and bulk temple or retail requirements.',
  },
  {
    icon: Award,
    title: 'Affordable Luxury',
    description:
      'Direct-from-house pricing delivers fine perfumery presentation and devotional purity for everyday rituals.',
  },
] as const;

export function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="relative overflow-hidden bg-[#1A110B] py-20 text-[#FAF6F0] sm:py-28"
    >
      {/* Subtle Ambient Gold Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(200, 162, 82, 0.11) 0%, transparent 62%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DFC27E]">
            The Raj Sugandhalay Standard
          </p>
          <h2
            id="why-choose-heading"
            className="mt-3 font-display text-balance text-3xl font-medium leading-tight text-[#FAF6F0] sm:text-5xl"
          >
            Crafted for Purity, Devotion & Quiet Luxury
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#FAF6F0]/75">
            Every stick carries the discipline of Indian artisanal perfumery—thoughtfully refined
            for modern sanctuaries.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px bg-[#C8A252]/18 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-[#1A110B] p-8 transition-colors duration-300 hover:bg-[#22160F] sm:p-9"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center border border-[#C8A252]/30 text-[#DFC27E] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:border-[#DFC27E]">
                  <IconComponent className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-display text-2xl font-medium text-[#FAF6F0]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#FAF6F0]/72">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
