import React, { useEffect, useState } from 'react';
import { Flame, Sparkles, X } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/catalog';
import { buildWhatsAppOrderUrl, formatInr } from '../utils/fragranceUtils';
import { BrandCrestIcon, WhatsAppIcon } from './Icons';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onSelectProduct,
}: ProductDetailModalProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setImgFailed(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const whatsappUrl = buildWhatsAppOrderUrl(product.name, activeVariant?.label);
  const recommendations = product.recommendedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/78 p-4 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#C8A252]/30 bg-[#FAF6F0] shadow-2xl">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center bg-[#1A110B]/85 text-[#FAF6F0] transition-colors hover:bg-[#C8A252] hover:text-[#1A110B]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Visual Column */}
          <div className="relative bg-[#261A12] lg:col-span-5">
            <div className="aspect-[4/3] h-full w-full lg:aspect-auto">
              {!imgFailed ? (
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 p-8 text-center text-[#DFC27E]">
                  <BrandCrestIcon className="h-10 w-10" />
                  <span className="font-display text-2xl text-[#FAF6F0]">{product.name}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Contiguous Purchase & Scent Profile Column */}
          <div className="flex flex-col p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5A4B]">
              <span className="font-semibold tracking-[0.14em] uppercase text-[#8C6820]">
                {product.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>Intensity: {product.intensity}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.burnTime}</span>
            </div>

            <h2
              id="product-modal-title"
              className="mt-2 font-display text-3xl font-semibold leading-tight text-[#1A110B] sm:text-4xl"
            >
              {product.name}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#52463D]">
              {product.fullDescription}
            </p>

            {/* Fragrance Pyramid */}
            <div className="mt-6 grid grid-cols-1 gap-3 border-y border-[#1E1916]/12 py-4 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8C6820]">
                  Top Notes
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#1E1916]">{product.notes.top}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8C6820]">
                  Heart Notes
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#1E1916]">{product.notes.heart}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8C6820]">
                  Base Notes
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#1E1916]">{product.notes.base}</p>
              </div>
            </div>

            {/* Ritual Guidance */}
            <div className="mt-4 flex items-center gap-2 text-xs text-[#52463D]">
              <Flame className="h-3.5 w-3.5 shrink-0 text-[#C86D2A]" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-[#1E1916]">Ideal Ritual:</strong>{' '}
                {product.ritualUse}
              </span>
            </div>

            {/* Pack Size Variant Selector */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#52463D]">
                Select Pack Size
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {product.variants.map((variant, idx) => {
                  const selected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      aria-pressed={selected}
                      className={`border px-3.5 py-2.5 text-left transition-colors ${
                        selected
                          ? 'border-[#1A110B] bg-[#1A110B] text-[#FAF6F0]'
                          : 'border-[#1E1916]/15 bg-[#F2EAE0]/60 text-[#1E1916] hover:border-[#8C6820]'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{variant.label}</span>
                      <span
                        className={`mt-0.5 block text-[11px] ${
                          selected ? 'text-[#DFC27E]' : 'text-[#6B5A4B]'
                        }`}
                      >
                        {variant.weight} · {variant.stickCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contiguous Price + Primary WhatsApp Order CTA */}
            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#1E1916]/12 pt-5 sm:flex-row sm:items-center">
              <div>
                <span className="block text-xs text-[#6B5A4B]">Selected Pack Price</span>
                <span
                  data-testid="modal-selected-price"
                  className="font-display text-3xl font-semibold tabular-nums text-[#1A110B]"
                >
                  {formatInr(activeVariant?.price ?? product.price)}
                </span>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="modal-whatsapp-cta"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#1A110B] px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#DFC27E] transition-colors hover:bg-[#2E1F14] hover:text-[#FAF6F0] whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Order on WhatsApp
              </a>
            </div>

            {/* Recommended Pairings */}
            {recommendations.length > 0 && (
              <div className="mt-7 border-t border-[#1E1916]/10 pt-5">
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#8C6820]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Pairs Beautifully With
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {recommendations.map((rec) => (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() => onSelectProduct(rec)}
                      className="flex items-center justify-between border border-[#1E1916]/12 bg-[#F2EAE0]/50 px-3.5 py-2.5 text-left transition-colors hover:border-[#8C6820] hover:bg-[#F2EAE0]"
                    >
                      <span className="truncate pr-2 text-xs font-semibold text-[#1A110B]">
                        {rec.name}
                      </span>
                      <span className="shrink-0 text-xs font-semibold tabular-nums text-[#8C6820]">
                        {formatInr(rec.price)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
