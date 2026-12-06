import { SITE_CONFIG } from '../data/siteConfig';
import type { Product, ProductCategory } from '../data/catalog';

export interface ContactFormInput {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

/**
 * Formats an INR currency value cleanly for display with tabular numerals.
 */
export function formatInr(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) {
    return '₹0';
  }
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

/**
 * Normalizes a WhatsApp phone number string for wa.me URLs.
 * Preserves placeholder patterns like "91XXXXXXXXXX" safely when unconfigured.
 */
export function sanitizeWhatsAppNumber(raw: string): string {
  const cleaned = raw.trim().replace(/[^\dX]/gi, '');
  return cleaned || '91XXXXXXXXXX';
}

/**
 * Builds the official WhatsApp click-to-chat URL for ordering a specific product.
 */
export function buildWhatsAppOrderUrl(
  productName: string,
  variantLabel?: string,
  phoneNumber: string = SITE_CONFIG.whatsappNumber
): string {
  const safeNumber = sanitizeWhatsAppNumber(phoneNumber);
  const itemText = variantLabel ? `${productName} (${variantLabel})` : productName;
  const message = `Hello Raj Sugandhalay, I am interested in ordering ${itemText}. Please share the details and availability.`;
  return `https://wa.me/${safeNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds the official WhatsApp click-to-chat URL for general enquiries or special offers.
 */
export function buildWhatsAppEnquiryUrl(
  customMessage?: string,
  phoneNumber: string = SITE_CONFIG.whatsappNumber
): string {
  const safeNumber = sanitizeWhatsAppNumber(phoneNumber);
  const message =
    customMessage?.trim() ||
    'Hello Raj Sugandhalay, I would like to explore your fragrance collection and enquire about placing an order.';
  return `https://wa.me/${safeNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Filters products by selected category and free-text query across name, category, description, and fragrance notes.
 */
export function filterProducts(
  products: readonly Product[],
  category: 'All' | ProductCategory,
  searchQuery: string
): Product[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      product.name,
      product.category,
      product.shortDescription,
      product.fullDescription,
      product.notes.top,
      product.notes.heart,
      product.notes.base,
      product.ritualUse,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

/**
 * Validates whether a Google Maps embed URL is a genuine HTTPS Google Maps embed URL
 * (rejecting placeholder strings like "YOUR_MAPS_EMBED_URL" or unsafe schemes).
 */
export function isValidMapsEmbedUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed === 'YOUR_MAPS_EMBED_URL') {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return false;
    }
    const allowedHosts = new Set(['www.google.com', 'maps.google.com', 'google.com']);
    if (!allowedHosts.has(parsed.hostname)) {
      return false;
    }
    return parsed.pathname.startsWith('/maps');
  } catch {
    return false;
  }
}

/**
 * Builds a safe Google Maps directions search URL for the business address.
 */
export function buildMapsDirectionsUrl(address: string = SITE_CONFIG.mapsDirectionsQuery): string {
  const query =
    address.trim() && address.trim() !== 'YOUR_BUSINESS_ADDRESS'
      ? address.trim()
      : 'Raj Sugandhalay Agarbatti Store India';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/**
 * Pure validation function shared by the Contact Form UI and unit tests.
 */
export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const name = input.name.trim();
  const phone = input.phone.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.name = 'Name must be under 100 characters.';
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone or WhatsApp number.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address.';
  } else if (email.length > 160) {
    errors.email = 'Email address is too long.';
  }

  if (message.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  } else if (message.length > 1500) {
    errors.message = 'Message must be under 1,500 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
