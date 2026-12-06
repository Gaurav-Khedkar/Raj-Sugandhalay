/**
 * Centralized Business & Integration Configuration for Raj Sugandhalay.
 * Update WHATSAPP_NUMBER, GOOGLE_MAPS_EMBED_URL, and BUSINESS_ADDRESS below
 * before going live—every button, order link, and location block reads from here.
 */

export const WHATSAPP_NUMBER = '91XXXXXXXXXX';
export const GOOGLE_MAPS_EMBED_URL = 'YOUR_MAPS_EMBED_URL';
export const BUSINESS_ADDRESS = 'YOUR_BUSINESS_ADDRESS';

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
    BUSINESS_ADDRESS !== 'YOUR_BUSINESS_ADDRESS'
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
