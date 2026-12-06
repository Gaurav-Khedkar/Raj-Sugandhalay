import React, { useRef, useState } from 'react';
import { Eye } from 'lucide-react';
import type { Product } from '../data/catalog';
import { buildWhatsAppOrderUrl, formatInr } from '../utils/fragranceUtils';
import { BrandCrestIcon, WhatsAppIcon } from './Icons';

interface TiltProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

export function TiltProductCard({ product, onSelectProduct }: TiltProductCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [transformStyle, setTransformStyle] = useState('rotateX(0deg) rotateY(0deg)');
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, visible: false });
  const [imgFailed, setImgFailed] = useState(false);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 7.5;
    const rotateX = (0.5 - py) * 7.5;
    setTransformStyle(`rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`);
    setGlarePosition({ x: px * 100, y: py * 100, visible: true });
  };

  const handlePointerLeave = () => {
    setTransformStyle('rotateX(0deg) rotateY(0deg) translateY(0px)');
    setGlarePosition((prev) => ({ ...prev, visible: false }));
  };

  const whatsappOrderUrl = buildWhatsAppOrderUrl(product.name);

  return (
    <div className="perspective-card h-full">
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: transformStyle,
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 220ms ease',
        }}
        className="group relative flex h-full flex-col overflow-hidden border border-[#1E1916]/10 bg-[#FAF6F0] shadow-[0_6px_28px_rgba(26,17,11,0.05)] hover:border-[#C8A252]/45 hover:shadow-[0_18px_42px_rgba(26,17,11,0.12)]"
      >
        {/* Subtle Champagne 3D Specular Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: glarePosition.visible ? 1 : 0,
            background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(200, 162, 82, 0.14) 0%, transparent 58%)`,
          }}
        />

        {/* Uniform 4:3 Product Image Frame */}
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          aria-label={`View details for ${product.name}`}
          className="relative aspect-[4/3] w-full overflow-hidden bg-[#261A12] text-left focus-visible:outline-none"
        >
          {!imgFailed ? (
            <img
              src={product.image}
              alt={product.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#261A12] to-[#1A110B] p-6 text-center text-[#DFC27E]">
              <BrandCrestIcon className="h-8 w-8 opacity-80" />
              <span className="font-display text-lg text-[#FAF6F0]">{product.name}</span>
            </div>
          )}

          {/* Subtle Bottom Scrim for Optional Quiet Editorial Tag */}
          {product.tag && (
            <span className="absolute bottom-3 left-4 bg-[#1A110B]/82 px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] uppercase text-[#DFC27E] backdrop-blur-sm">
              {product.tag}
            </span>
          )}
        </button>

        {/* Product Details Body */}
        <div className="flex flex-1 flex-col p-6">
          {/* Clean Unboxed Metadata */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#6B5A4B]">
            <span className="font-medium tracking-[0.12em] uppercase text-[#8C6820]">
              {product.category}
            </span>
            <span className="tabular-nums">{product.burnTime}</span>
          </div>

          <h3 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-[#1E1916] transition-colors group-hover:text-[#6B4A14]">
            {product.name}
          </h3>

          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#52463D]">
            {product.shortDescription}
          </p>

          {/* Price & Starting Pack */}
          <div className="mt-5 flex items-baseline justify-between border-t border-[#1E1916]/10 pt-4">
            <div>
              <span className="text-xs text-[#6B5A4B]">Starting at </span>
              <span className="text-lg font-semibold tabular-nums text-[#1A110B]">
                {formatInr(product.price)}
              </span>
            </div>
            <span className="text-xs text-[#6B5A4B]">{product.variants[0]?.weight}</span>
          </div>

          {/* Card Actions */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              aria-label={`View details for ${product.name}`}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 border border-[#1E1916]/20 bg-transparent px-3 py-2 text-xs font-semibold tracking-wider uppercase text-[#1E1916] transition-colors duration-200 hover:border-[#1A110B] hover:bg-[#1A110B] hover:text-[#FAF6F0] whitespace-nowrap"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              View Details
            </button>

            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Order ${product.name} on WhatsApp`}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 bg-[#1A110B] px-3 py-2 text-xs font-semibold tracking-wider uppercase text-[#DFC27E] transition-colors duration-200 hover:bg-[#2E1F14] hover:text-[#FAF6F0] whitespace-nowrap"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
