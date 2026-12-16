import { site, categories, seoFor, siteUrl } from '../lib/site.js';

export function GET() {
  const out = ['# Dish House — full product list', '', `> ${site.description}`, '', `Contact: ${site.contact.person}, ${site.contact.phone} (phone/WhatsApp). Website: ${siteUrl}`, ''];
  for (const c of categories) {
    out.push(`## ${seoFor(c).h1} (${c.group})`, `URL: ${siteUrl}/collections/${c.slug}/`, '', c.intro, '');
    for (const s of c.series) {
      out.push(`### ${s.name}`);
      for (const i of s.items) out.push(`- ${i.code}: ${i.name}, ${i.size}`);
      out.push('');
    }
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
