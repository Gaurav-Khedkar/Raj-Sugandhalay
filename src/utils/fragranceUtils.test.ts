import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  buildWhatsAppOrderUrl,
  buildWhatsAppEnquiryUrl,
  filterProducts,
  isValidMapsEmbedUrl,
  validateContactForm,
  formatInr,
} from './fragranceUtils';

test('buildWhatsAppOrderUrl creates official click-to-chat URL with exact product message', () => {
  const url = buildWhatsAppOrderUrl('Sandalwood Agarbatti', undefined, '91XXXXXXXXXX');
  assert.ok(url.startsWith('https://wa.me/91XXXXXXXXXX?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.equal(
    decoded,
    'Hello Raj Sugandhalay, I am interested in ordering Sandalwood Agarbatti. Please share the details and availability.'
  );
});

test('buildWhatsAppOrderUrl includes pack variant when selected', () => {
  const url = buildWhatsAppOrderUrl('Royal Mysore Sandalwood Agarbatti', 'Family Jar', '919876543210');
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.equal(
    decoded,
    'Hello Raj Sugandhalay, I am interested in ordering Royal Mysore Sandalwood Agarbatti (Family Jar). Please share the details and availability.'
  );
});

test('buildWhatsAppEnquiryUrl encodes custom messages safely', () => {
  const url = buildWhatsAppEnquiryUrl('Bulk Diwali order & pricing', '91XXXXXXXXXX');
  assert.ok(url.includes('Bulk%20Diwali%20order%20%26%20pricing'));
});

test('filterProducts filters by category and case-insensitive search across notes', () => {
  const sandalwoodOnly = filterProducts(PRODUCTS, 'Sandalwood', '');
  assert.ok(sandalwoodOnly.length >= 2);
  assert.ok(sandalwoodOnly.every((p) => p.category === 'Sandalwood'));

  const byNote = filterProducts(PRODUCTS, 'All', 'saffron');
  assert.ok(byNote.some((p) => p.id === 'imperial-oud-kesar'));

  const combinedMiss = filterProducts(PRODUCTS, 'Lavender', 'sandalwood');
  assert.equal(combinedMiss.length, 0);
});

test('isValidMapsEmbedUrl rejects placeholders and unsafe schemes while accepting valid Google Maps embeds', () => {
  assert.equal(isValidMapsEmbedUrl('YOUR_MAPS_EMBED_URL'), false);
  assert.equal(isValidMapsEmbedUrl('javascript:alert(1)'), false);
  assert.equal(isValidMapsEmbedUrl('http://www.google.com/maps/embed?pb=123'), false);
  assert.equal(isValidMapsEmbedUrl('https://evil.example/maps/embed'), false);
  assert.equal(isValidMapsEmbedUrl('https://www.google.com/maps/embed?pb=!1m18!1m12'), true);
});

test('validateContactForm catches invalid inputs and passes valid enquiries', () => {
  const emptyResult = validateContactForm({
    name: '',
    phone: '123',
    email: 'invalid-email',
    message: 'hi',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const validResult = validateContactForm({
    name: 'Aarav Kulkarni',
    phone: '+91 98765 43210',
    email: 'aarav@example.com',
    message: 'I would like to order 10 boxes of Mysore Sandalwood Agarbatti.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('formatInr formats Indian rupee values cleanly', () => {
  assert.equal(formatInr(240), '₹240');
  assert.equal(formatInr(1650), '₹1,650');
  assert.equal(formatInr(-10), '₹0');
});
