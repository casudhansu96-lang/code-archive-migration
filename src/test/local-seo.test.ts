import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { allPages, BUSINESS, businessSchema, SITE } from '@/content/local-seo';
import { buildWhatsAppMessage } from '@/routes/index';

describe('Local business launch rules', () => {
  it('uses the owner’s HTTPS www origin for all ten public sitemap URLs', () => {
    expect(SITE).toBe('https://www.sambhranta.com');
    const xml = readFileSync('public/sitemap.xml', 'utf8');
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
    expect(urls).toEqual(['/', ...allPages.map(p => p.path), '/clients'].map(p => SITE + p));
    expect(urls).toHaveLength(10);
  });
  it('retains the exact owner contact number', () => {
    expect(BUSINESS.telephone).toBe('+91 63709 63093');
    expect(BUSINESS.whatsapp).toBe('916370963093');
  });
  it('uses the supplied Bengaluru address, not an invented Chennai office', () => {
    expect(businessSchema.address).toEqual({ '@type': 'PostalAddress', streetAddress: '2nd Cross, Rajanukunte, near Rajanukunte Railway Station, Yelahanka', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', postalCode: '560064', addressCountry: 'IN' });
  });
  it('keeps every quote field in the WhatsApp enquiry', () => {
    const message = buildWhatsAppMessage({ name: 'Test Visitor', phone: '9000000000', service: 'Interior Design', budget: '₹5–10 lakh', location: 'Adyar', details: 'Kitchen and living room' });
    expect(message).toContain('Name: Test Visitor');
    expect(message).toContain('Phone: 9000000000');
    expect(message).toContain('Service: Interior Design');
    expect(message).toContain('Budget: ₹5–10 lakh');
    expect(message).toContain('Project location: Adyar');
    expect(message).toContain('Project details: Kitchen and living room');
  });
  it('redirects only the apex host permanently to www, preserving the path', () => {
    const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
    expect(config.redirects).toContainEqual({ source: '/:path*', has: [{ type: 'host', value: 'sambhranta.com' }], destination: 'https://www.sambhranta.com/:path*', statusCode: 301 });
  });
});