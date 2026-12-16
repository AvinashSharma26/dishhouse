import { site, categories, nav, faqs, seoFor, siteUrl } from '../lib/site.js';

export function GET() {
  const lines = [
    '# Dish House',
    '',
    `> ${site.description} Tagline: "Bringing warmth to the table".`,
    '',
    `Dish House supplies ceramic hotelware, decorative crockery, stoneware, crested mess crockery and dinner/gift sets. Custom logo, crest and colour decoration is available. Enquiries: ${site.contact.person}, phone/WhatsApp ${site.contact.phone}.`,
    '',
    '## Main pages',
    `- [Home](${siteUrl}/): overview, materials, custom decoration process, FAQs`,
    ...nav.map((n) => `- [${n.label}](${siteUrl}${n.href})`),
    '',
    '## Collections',
    ...categories.map((c) => `- [${seoFor(c).h1}](${siteUrl}/collections/${c.slug}/): ${c.tagline} ${c.intro}`),
    '',
    '## Optional',
    `- [Full product list](${siteUrl}/llms-full.txt): every product with code and size`,
    `- [Sitemap](${siteUrl}/sitemap-index.xml)`,
    '',
    '## FAQ',
    ...faqs.map((f) => `- **${f.q}** ${f.a}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
