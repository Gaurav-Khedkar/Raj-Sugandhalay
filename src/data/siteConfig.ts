/**
 * Centralized Business & Integration Configuration for Raj Sugandhalay.
 * Update WHATSAPP_NUMBER, GOOGLE_MAPS_EMBED_URL, and BUSINESS_ADDRESS below
 * before going live—every button, order link, and location block reads from here.
 */

export const WHATSAPP_NUMBER = '91XXXXXXXXXX';
export const GOOGLE_MAPS_EMBED_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3715.6041285006445!2d74.23931767504128!3d21.36610458036889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdf0900455b87e7%3A0x843a0350e7d94b83!2sRaj%20sugandhalay!5e0!3m2!1sen!2sin!4v1796597501284!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin';
export const BUSINESS_ADDRESS = 'Juni Bhoi Galli, Nandurbar';

export const SITE_CONFIG = {
  brandName: 'RAJ SUGANDHALAY',
  tagline: 'Fine Indian Agarbatti & Sacred Fragrances',
  whatsappNumber: WHATSAPP_NUMBER,
  displayPhone: '+91 XX XXXX XXXX',
  email: 'care@rajsugandhalay.com',
  businessAddress: BUSINESS_ADDRESS,
  locationNote: 'Flagship Fragrance House & Wholesale Counter',
  mapsEmbedUrl: GOOGLE_MAPS_EMBED_URL,
  mapsDirectionsQuery:
    BUSINESS_ADDRESS !== 'Juni Bhoi Galli, Nandurbar'
      ? BUSINESS_ADDRESS
      : 'Raj Sugandhalay Agarbatti Store India',
  openingHours: [
    { days: 'Monday – Saturday', hours: '10:00 AM – 8:30 PM' },
    { days: 'Sunday', hours: '11:00 AM – 6:00 PM' },
  ],
  socialLinks: [
    {
      label: 'Instagram',
      href: 'https://instagram.com/rajsugandhalay',
      handle: '@rajsugandhalay',
    },
    {
      label: 'Facebook',
      href: 'https://facebook.com/rajsugandhalay',
      handle: '/rajsugandhalay',
    },
    {
      label: 'YouTube',
      href: 'https://youtube.com/@rajsugandhalay',
      handle: '@rajsugandhalay',
    },
  ],
} as const;
