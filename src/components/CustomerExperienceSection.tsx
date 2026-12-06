import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, Info } from 'lucide-react';
import {
  FAQS,
  PRODUCTS,
  RITUAL_RECOMMENDATIONS,
  SAMPLE_TESTIMONIALS,
  SPECIAL_OFFERS,
  type Product,
} from '../data/catalog';
import { buildWhatsAppEnquiryUrl, formatInr } from '../utils/fragranceUtils';
import { WhatsAppIcon } from './Icons';

interface CustomerExperienceSectionProps {
  onSelectProduct: (product: Product) => void;
}

export function CustomerExperienceSection({
  onSelectProduct,
}: CustomerExperienceSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section
      aria-labelledby="experience-heading"
      className="bg-[#FAF6F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Curated Scent Recommendations by Ritual */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8C6820]">
            Curated Recommendations
          </p>
          <h2
            id="experience-heading"
            className="mt-3 font-display text-balance text-3xl font-medium leading-tight text-[#1A110B] sm:text-5xl"
          >
            Choose a Fragrance for Every Moment
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {RITUAL_RECOMMENDATIONS.map((ritual) => {
            const product = PRODUCTS.find((p) => p.id === ritual.productId);
            if (!product) return null;
            return (
              <div
                key={ritual.id}
                className="flex flex-col justify-between border border-[#1E1916]/12 bg-[#F2EAE0]/65 p-7 transition-colors hover:border-[#8C6820]/50"
              >
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6820]">
                    {ritual.timeOfDay}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#1A110B]">
                    {ritual.occasion}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#52463D]">
                    {ritual.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1E1916]/10 pt-5">
                  <p className="text-xs text-[#6B5A4B]">Recommended Pairing</p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="mt-1.5 flex w-full items-center justify-between gap-2 text-left text-sm font-semibold text-[#1A110B] transition-colors hover:text-[#8C6820]"
                  >
                    <span>
                      {product.name} ·{' '}
                      <span className="tabular-nums text-[#8C6820]">{formatInr(product.price)}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Part 2: Special Offers & Festive Bundles */}
        <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SPECIAL_OFFERS.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between bg-[#231710] p-8 text-[#FAF6F0] sm:p-10"
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#DFC27E]">
                  {offer.subtitle}
                </p>
                <h3 className="mt-2.5 font-display text-3xl font-medium text-[#FAF6F0]">
                  {offer.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF6F0]/78">
                  {offer.description}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#C8A252]/20 pt-5">
                <span className="text-xs font-medium text-[#DFC27E]">{offer.highlight}</span>
                <a
                  href={buildWhatsAppEnquiryUrl(offer.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-[#C8A252] bg-[#C8A252] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#1A110B] transition-colors hover:bg-[#DFC27E] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Part 3: Clearly Marked Sample Customer Testimonials */}
        <div className="mt-24 border-t border-[#1E1916]/12 pt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8C6820]">
                Patron Impressions
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-[#1A110B] sm:text-4xl">
                Customer Feedback Preview
              </h3>
            </div>
            <p className="flex items-center gap-2 text-xs text-[#6B5A4B]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#8C6820]" aria-hidden="true" />
              Sample placeholder testimonials shown until verified customer reviews are published.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between border border-[#1E1916]/10 bg-[#F2EAE0]/50 p-7"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8C6820]">
                    {item.role}
                  </p>
                  <blockquote className="mt-4 font-display text-xl leading-relaxed text-[#1A110B]">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-[#1E1916]/10 pt-4 text-xs text-[#52463D]">
                  <span className="font-semibold text-[#1A110B]">{item.author}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{item.city}</span>
                  <span className="mt-1 block text-[#6B5A4B]">
                    Selected: {item.favoriteProduct}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Part 4: Frequently Asked Questions */}
        <div className="mt-24 border-t border-[#1E1916]/12 pt-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8C6820]">
                Questions & Guidance
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-[#1A110B] sm:text-4xl">
                Frequently Asked Questions
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#52463D]">
                Everything you need to know about our natural blends, WhatsApp ordering, festive
                gifting, and nationwide dispatch.
              </p>
            </div>

            <div className="divide-y divide-[#1E1916]/12 border-y border-[#1E1916]/12 lg:col-span-8">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#8C6820]"
                    >
                      <span className="font-display text-xl font-semibold text-[#1A110B] sm:text-2xl">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#8C6820] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${faq.id}`}
                        className="pb-6 pr-8 text-sm leading-relaxed text-[#52463D]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
