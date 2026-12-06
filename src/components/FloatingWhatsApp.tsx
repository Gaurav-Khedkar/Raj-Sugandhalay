import React, { useEffect, useState } from 'react';
import { buildWhatsAppEnquiryUrl } from '../utils/fragranceUtils';
import { WhatsAppIcon } from './Icons';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const url = buildWhatsAppEnquiryUrl();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or chat with Raj Sugandhalay on WhatsApp"
      className={`fixed right-4 bottom-4 z-30 inline-flex h-12 items-center gap-2.5 border border-[#C8A252]/50 bg-[#1A110B]/95 px-4 text-xs font-semibold tracking-[0.1em] uppercase text-[#DFC27E] shadow-[0_12px_30px_rgba(20,12,8,0.4)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#DFC27E] hover:text-[#FAF6F0] sm:right-6 sm:bottom-6 sm:px-5 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">Order on WhatsApp</span>
    </a>
  );
}
